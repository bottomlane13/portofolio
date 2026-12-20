<?php
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate');

$baseDir = __DIR__ . '/assets';
$files = [];

if (is_dir($baseDir)) {
    $iterator = new RecursiveIteratorIterator(
        new RecursiveDirectoryIterator($baseDir, RecursiveDirectoryIterator::SKIP_DOTS)
    );
    foreach ($iterator as $info) {
        if (!$info->isFile()) continue;
        $name = $info->getFilename();
        if ($name === 'manifest.json') continue;
        if (!preg_match('/\.(jpe?g|png|webp|gif|mp4|webm|mov)$/i', $name)) continue;

        $fullPath = $info->getPathname();
        $relPath = str_replace(__DIR__ . DIRECTORY_SEPARATOR, '', $fullPath);
        $relPath = str_replace('\\', '/', $relPath);
        $relPath = ltrim($relPath, '/');
        if (strpos($relPath, 'assets/') !== 0) {
            $relPath = 'assets/' . $relPath;
        }

        $files[] = [
            'path' => $relPath,
            'date' => date('d M Y', $info->getMTime())
        ];
    }
    usort($files, function ($a, $b) {
        return strcmp($b['path'], $a['path']);
    });
}

echo json_encode(['files' => $files], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
