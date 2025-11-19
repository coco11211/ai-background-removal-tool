; Custom NSIS installer script for Windows 11
; This script customizes the installer appearance and behavior

!macro customHeader
  ; Windows 11 compatible installer
  Unicode true
!macroend

!macro customInstall
  ; Create additional shortcuts
  CreateShortcut "$DESKTOP\AI Background Removal.lnk" "$INSTDIR\AI Background Removal.exe"

  ; Register file associations
  WriteRegStr HKCU "Software\Classes\.png\OpenWithProgIds" "AIBackgroundRemoval.Image" ""
  WriteRegStr HKCU "Software\Classes\.jpg\OpenWithProgIds" "AIBackgroundRemoval.Image" ""
  WriteRegStr HKCU "Software\Classes\.jpeg\OpenWithProgIds" "AIBackgroundRemoval.Image" ""

  ; Create registry entries for Windows 11 integration
  WriteRegStr HKCU "Software\AIBackgroundRemoval" "InstallPath" "$INSTDIR"
  WriteRegStr HKCU "Software\AIBackgroundRemoval" "Version" "${VERSION}"
!macroend

!macro customUnInstall
  ; Remove file associations
  DeleteRegKey HKCU "Software\Classes\.png\OpenWithProgIds\AIBackgroundRemoval.Image"
  DeleteRegKey HKCU "Software\Classes\.jpg\OpenWithProgIds\AIBackgroundRemoval.Image"
  DeleteRegKey HKCU "Software\Classes\.jpeg\OpenWithProgIds\AIBackgroundRemoval.Image"

  ; Remove registry entries
  DeleteRegKey HKCU "Software\AIBackgroundRemoval"

  ; Remove shortcuts
  Delete "$DESKTOP\AI Background Removal.lnk"
!macroend
