<?php
// helpers/validator.php

class Validator {
    
    public static function validateEmail($email) {
        return filter_var($email, FILTER_VALIDATE_EMAIL) !== false;
    }
    
    public static function validateRequired($field) {
        return !empty(trim($field));
    }
    
    public static function validateMinLength($field, $length) {
        return strlen(trim($field)) >= $length;
    }
    
    public static function validateMaxLength($field, $length) {
        return strlen(trim($field)) <= $length;
    }
    
    public static function validateNumeric($field) {
        return is_numeric($field);
    }
    
    public static function validateInteger($field) {
        return filter_var($field, FILTER_VALIDATE_INT) !== false;
    }
    
    public static function validateUrl($url) {
        return filter_var($url, FILTER_VALIDATE_URL) !== false;
    }
    
    public static function validatePhone($phone) {
        return preg_match('/^[0-9+\-\s()]{10,15}$/', $phone);
    }
    
    public static function validatePasswordStrength($password) {
        // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
        return preg_match('/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/', $password);
    }
    
    public static function validate($data, $rules) {
        $errors = [];
        
        foreach($rules as $field => $ruleSet) {
            $rules = explode('|', $ruleSet);
            $value = $data[$field] ?? null;
            
            foreach($rules as $rule) {
                if($rule === 'required' && !self::validateRequired($value)) {
                    $errors[$field][] = ucfirst($field) . ' is required';
                }
                
                if(strpos($rule, 'min:') === 0) {
                    $length = explode(':', $rule)[1];
                    if(!self::validateMinLength($value, $length)) {
                        $errors[$field][] = ucfirst($field) . ' must be at least ' . $length . ' characters';
                    }
                }
                
                if(strpos($rule, 'max:') === 0) {
                    $length = explode(':', $rule)[1];
                    if(!self::validateMaxLength($value, $length)) {
                        $errors[$field][] = ucfirst($field) . ' must not exceed ' . $length . ' characters';
                    }
                }
                
                if($rule === 'email' && !self::validateEmail($value)) {
                    $errors[$field][] = 'Valid email is required';
                }
                
                if($rule === 'numeric' && !self::validateNumeric($value)) {
                    $errors[$field][] = ucfirst($field) . ' must be a number';
                }
            }
        }
        
        return $errors;
    }
}