<?php
// helpers/utils.php

function generateSlug($string) {
    $string = strtolower($string);
    $string = preg_replace('/[^a-z0-9-]/', '-', $string);
    $string = preg_replace('/-+/', '-', $string);
    return trim($string, '-');
}

function formatPrice($price) {
    return '$' . number_format($price, 2);
}

function formatDate($date, $format = 'F j, Y') {
    return date($format, strtotime($date));
}

function getTimeAgo($datetime) {
    $time = strtotime($datetime);
    $now = time();
    $diff = $now - $time;
    
    if($diff < 60) {
        return $diff . ' seconds ago';
    } elseif($diff < 3600) {
        return floor($diff / 60) . ' minutes ago';
    } elseif($diff < 86400) {
        return floor($diff / 3600) . ' hours ago';
    } elseif($diff < 604800) {
        return floor($diff / 86400) . ' days ago';
    } else {
        return date('F j, Y', $time);
    }
}

function generateRandomString($length = 10) {
    return substr(str_shuffle(str_repeat($x='0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ', ceil($length/strlen($x)))), 1, $length);
}

function getPagination($currentPage, $totalPages, $url) {
    $html = '<div class="pagination">';
    
    if($currentPage > 1) {
        $html .= '<a href="' . $url . '?page=' . ($currentPage - 1) . '">« Previous</a>';
    }
    
    for($i = 1; $i <= $totalPages; $i++) {
        if($i == $currentPage) {
            $html .= '<span class="active">' . $i . '</span>';
        } else {
            $html .= '<a href="' . $url . '?page=' . $i . '">' . $i . '</a>';
        }
    }
    
    if($currentPage < $totalPages) {
        $html .= '<a href="' . $url . '?page=' . ($currentPage + 1) . '">Next »</a>';
    }
    
    $html .= '</div>';
    return $html;
}

function uploadFile($file, $targetDir, $allowedTypes = ['jpg', 'jpeg', 'png', 'gif']) {
    $fileName = $file['name'];
    $fileTmpName = $file['tmp_name'];
    $fileError = $file['error'];
    $fileSize = $file['size'];
    
    $fileExt = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));
    
    if($fileError !== 0) {
        return ['success' => false, 'message' => 'Error uploading file'];
    }
    
    if(!in_array($fileExt, $allowedTypes)) {
        return ['success' => false, 'message' => 'File type not allowed'];
    }
    
    if($fileSize > 5000000) { // 5MB
        return ['success' => false, 'message' => 'File too large'];
    }
    
    $newFileName = uniqid() . '.' . $fileExt;
    $destination = $targetDir . '/' . $newFileName;
    
    if(move_uploaded_file($fileTmpName, $destination)) {
        return ['success' => true, 'filename' => $newFileName];
    }
    
    return ['success' => false, 'message' => 'Failed to upload file'];
}

function truncateText($text, $length = 100) {
    if(strlen($text) <= $length) {
        return $text;
    }
    return substr($text, 0, $length) . '...';
}

function getSustainabilityColor($score) {
    if($score >= 80) return '#28a745';
    if($score >= 60) return '#ffc107';
    if($score >= 40) return '#fd7e14';
    return '#dc3545';
}

function calculateCarbonSaved($product) {
    $averageCarbon = 10; // Average carbon footprint for non-eco products
    return $averageCarbon - $product['carbon_footprint'];
}