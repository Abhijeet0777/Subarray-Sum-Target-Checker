# Subarray Sum Target Checker

Find a non-empty contiguous range whose sum equals the target, including negative numbers and zero. Both implementations use prefix sums and a hash lookup (O(n) expected time, O(n) space). The original ZIP is retained for reference; use the extracted source.

- Website: open `SubarrayChecker/index.html`.
- JavaScript regression tests: `node --test SubarrayChecker/checker.test.js`.
- C++: `g++ -std=c++17 SubarrayChecker/main.cpp -o checker && ./checker`.
