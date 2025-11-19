import * as tf from '@tensorflow/tfjs';
import * as bodySegmentation from '@tensorflow-models/body-segmentation';

class BackgroundRemover {
  private segmenter: bodySegmentation.BodySegmenter | null = null;
  private modelLoaded: boolean = false;

  async loadModel(): Promise<void> {
    if (this.modelLoaded) {
      return;
    }

    try {
      // Set backend to WebGL for better performance
      await tf.setBackend('webgl');
      await tf.ready();

      // Load the MediaPipe SelfieSegmentation model
      const model = bodySegmentation.SupportedModels.MediaPipeSelfieSegmentation;
      const segmenterConfig: bodySegmentation.MediaPipeSelfieSegmentationMediaPipeModelConfig = {
        runtime: 'mediapipe',
        solutionPath: 'https://cdn.jsdelivr.net/npm/@mediapipe/selfie_segmentation',
        modelType: 'general'
      };

      this.segmenter = await bodySegmentation.createSegmenter(model, segmenterConfig);
      this.modelLoaded = true;
      console.log('Background removal model loaded successfully');
    } catch (error) {
      console.error('Error loading model:', error);
      throw new Error('Failed to load AI model');
    }
  }

  async removeBackground(
    imageDataUrl: string,
    backgroundType: 'transparent' | 'white' | 'black' = 'transparent'
  ): Promise<string> {
    if (!this.segmenter || !this.modelLoaded) {
      throw new Error('Model not loaded');
    }

    return new Promise((resolve, reject) => {
      const img = new Image();

      img.onload = async () => {
        try {
          // Create canvas for processing
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            throw new Error('Could not get canvas context');
          }

          canvas.width = img.width;
          canvas.height = img.height;

          // Draw original image
          ctx.drawImage(img, 0, 0);

          // Perform segmentation
          const segmentation = await this.segmenter!.segmentPeople(canvas, {
            multiSegmentation: false,
            segmentBodyParts: false
          });

          if (segmentation.length === 0) {
            throw new Error('No person detected in image');
          }

          // Get image data
          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const data = imageData.data;
          const mask = segmentation[0].mask.toCanvasImageSource() as ImageData;

          // Create output canvas
          const outputCanvas = document.createElement('canvas');
          outputCanvas.width = canvas.width;
          outputCanvas.height = canvas.height;
          const outputCtx = outputCanvas.getContext('2d');
          if (!outputCtx) {
            throw new Error('Could not get output canvas context');
          }

          // Fill background color if not transparent
          if (backgroundType === 'white') {
            outputCtx.fillStyle = '#FFFFFF';
            outputCtx.fillRect(0, 0, outputCanvas.width, outputCanvas.height);
          } else if (backgroundType === 'black') {
            outputCtx.fillStyle = '#000000';
            outputCtx.fillRect(0, 0, outputCanvas.width, outputCanvas.height);
          }

          // Create a temporary canvas for the mask
          const maskCanvas = document.createElement('canvas');
          maskCanvas.width = canvas.width;
          maskCanvas.height = canvas.height;
          const maskCtx = maskCanvas.getContext('2d');
          if (!maskCtx) {
            throw new Error('Could not get mask canvas context');
          }

          // Draw the mask
          maskCtx.putImageData(mask, 0, 0);
          const maskData = maskCtx.getImageData(0, 0, maskCanvas.width, maskCanvas.height);

          // Apply mask to original image
          const outputData = outputCtx.getImageData(0, 0, outputCanvas.width, outputCanvas.height);

          for (let i = 0; i < data.length; i += 4) {
            const maskValue = maskData.data[i]; // R channel contains mask (0-255)
            const alpha = maskValue / 255;

            if (alpha > 0.5) {
              // Keep foreground pixel
              outputData.data[i] = data[i];     // R
              outputData.data[i + 1] = data[i + 1]; // G
              outputData.data[i + 2] = data[i + 2]; // B
              outputData.data[i + 3] = data[i + 3]; // A
            } else if (backgroundType === 'transparent') {
              // Make background transparent
              outputData.data[i + 3] = 0;
            }
            // For white/black backgrounds, we already filled the canvas
          }

          outputCtx.putImageData(outputData, 0, 0);

          // Convert to data URL
          const resultDataUrl = outputCanvas.toDataURL('image/png');
          resolve(resultDataUrl);

          // Cleanup
          tf.dispose(segmentation[0].mask);
        } catch (error) {
          console.error('Error removing background:', error);
          reject(error);
        }
      };

      img.onerror = () => {
        reject(new Error('Failed to load image'));
      };

      img.src = imageDataUrl;
    });
  }

  dispose(): void {
    if (this.segmenter) {
      this.segmenter.dispose();
      this.segmenter = null;
      this.modelLoaded = false;
    }
  }
}

export default BackgroundRemover;
