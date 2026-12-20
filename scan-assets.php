<?php
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

$baseDir = __DIR__ . '/assets';
$folders = ['dark-art', 'logo', 'graphic', 'animation'];
$exts = ['jpg', 'jpeg', 'png', 'webp', 'gif', 'mp4', 'webm', 'mov'];

$files = [];
foreach ($folders as $folder) {
    $dir = $baseDir . '/' . $folder;
    if (!is_dir($dir)) continue;
    $it = new RecursiveIteratorIterator(
        new RecursiveDirectoryIterator($dir, FilesystemIterator::SKIP_DOTS)
    );
    foreach ($it as $file) {
        if (!$file->isFile()) continue;
        $ext = strtolower($file->getExtension());
        if (!in_array($ext, $exts, true)) continue;
        $rel = 'assets/' . $folder . '/' . str_replace('\\', '/', $it->getSubPathname());
        $files[] = $rel;
    }
}
sort($files);

$meta = [];
$manifestFile = $baseDir . '/manifest.json';
if (is_file($manifestFile)) {
    $raw = json_decode(file_get_contents($manifestFile), true);
    if (is_array($raw)) {
        if (isset($raw['meta']) && is_array($raw['meta'])) $meta = array_merge($meta, $raw['meta']);
        if (isset($raw['items']) && is_array($raw['items'])) $meta = array_merge($meta, $raw['items']);
    }
}

$captionsFile = $baseDir . '/captions.json';
if (is_file($captionsFile)) {
    $cap = json_decode(file_get_contents($captionsFile), true);
    if (is_array($cap)) {
        foreach ($cap as $k => $v) {
            if (is_array($v)) $meta[$k] = array_merge($meta[$k] ?? [], $v);
        }
    }
}

echo json_encode(['files' => $files, 'meta' => $meta], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
