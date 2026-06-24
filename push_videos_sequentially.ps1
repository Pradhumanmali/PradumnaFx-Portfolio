$videosDir = "C:\Users\Pradhuman Mali\Desktop\PradumnaFxPortfoilio\Videos"

Write-Host "Undoing the large commit..."
git reset HEAD~1

$videos = Get-ChildItem -Path $videosDir -Filter "*.mp4" -File

foreach ($video in $videos) {
    Write-Host "Adding $($video.Name)..."
    git add $video.FullName
    git commit -m "Add optimized video: $($video.Name)"
    Write-Host "Pushing $($video.Name)..."
    git push origin main
}

Write-Host "All videos pushed successfully!"
