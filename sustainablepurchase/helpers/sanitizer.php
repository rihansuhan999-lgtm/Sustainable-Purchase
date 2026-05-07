<?php
// helpers/sanitizer.php

function sanitizeString($input) {
    return htmlspecialchars(strip_tags(trim($input)), ENT_QUOTES, 'UTF-8');
}

function sanitizeEmail($email) {
    return filter_var(trim($email), FILTER_SANITIZE_EMAIL);
}

function sanitizeUrl($url) {
    return filter_var(trim($url), FILTER_SANITIZE_URL);
}

function sanitizeInteger($input) {
    return filter_var($input, FILTER_SANITIZE_NUMBER_INT);
}

function sanitizeFloat($input) {
    return filter_var($input, FILTER_SANITIZE_NUMBER_FLOAT, FILTER_FLAG_ALLOW_FRACTION);
}

function sanitizeArray($array) {
    $sanitized = [];
    foreach($array as $key => $value) {
        if(is_array($value)) {
            $sanitized[$key] = sanitizeArray($value);
        } else {
            $sanitized[$key] = sanitizeString($value);
        }
    }
    return $sanitized;
}

function sanitizeInput($input, $type = 'string') {
    switch($type) {
        case 'email':
            return sanitizeEmail($input);
        case 'url':
            return sanitizeUrl($input);
        case 'int':
            return sanitizeInteger($input);
        case 'float':
            return sanitizeFloat($input);
        default:
            return sanitizeString($input);
    }
}