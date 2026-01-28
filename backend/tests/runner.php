<?php
// backend/tests/runner.php

require_once __DIR__ . '/bootstrap.php';
require_once __DIR__ . '/Unit/UuidTest.php';
require_once __DIR__ . '/Integration/ApiTest.php';

try {
    $uuidTest = new UuidTest();
    $uuidTest->run();

    $apiTest = new ApiTest();
    $apiTest->run();

    echo "ALL TESTS PASSED.\n";
} catch (Exception $e) {
    echo "TEST FAILED: " . $e->getMessage() . "\n";
    exit(1);
}
