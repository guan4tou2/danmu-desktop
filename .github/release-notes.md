## Desktop downloads

- Windows x64 portable EXE with a timestamped Authenticode signature
- macOS arm64 ZIP with a signed and notarized application
- Linux x86_64 AppImage and amd64 DEB

On macOS, quit the app and replace it with the extracted copy. Your profile is preserved.
Check the downloaded file against `SHA256SUMS` and the digest on this release.
Verify GitHub build provenance with `gh attestation verify SHA256SUMS --repo guan4tou2/danmu-desktop`, substituting the downloaded filename as needed.
