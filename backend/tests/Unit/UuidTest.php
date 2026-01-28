<?php
// backend/tests/Unit/UuidTest.php

use App\Core\UuidGenerator;

class UuidTest
{
    public function run()
    {
        echo "Running UuidTest...\n";

        // Test 1: Generate returns a string
        $uuid = UuidGenerator::generate();
        $this->assert(is_string($uuid), "UUID should be a string");

        // Test 2: Length is 36
        $this->assert(strlen($uuid) === 36, "UUID length should be 36");

        // Test 3: Format regex
        $pattern = '/^[0-9a-f]{4}[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}[0-9a-f]{4}[0-9a-f]{4}$/';
        // Adjust regex for standard UUID structure 8-4-4-4-12
        $patternStandard = '/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/';

        $this->assert(preg_match($patternStandard, $uuid) === 1, "UUID should match standard format (got $uuid)");

        echo "UuidTest Passed!\n\n";
    }

    private function assert($condition, $message)
    {
        if (!$condition) {
            throw new Exception("Assertion Failed: $message");
        }
    }
}
