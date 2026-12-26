#include <iostream>
#include <vector>
#include <unordered_set>

bool hasSubarrayWithSum(const std::vector<int>& arr, long long target) {
    std::unordered_set<long long> seen{0};
    long long sum = 0;
    for (int value : arr) {
        sum += value;
        // A previous prefix sum equal to sum - target identifies a non-empty range.
        // Avoid signed overflow for extreme targets.
        if ((target >= 0 || sum <= 9223372036854775807LL + target) &&
            (target <= 0 || sum >= (-9223372036854775807LL - 1) + target) &&
            seen.count(sum - target)) return true;
        seen.insert(sum);
    }
    return false;
}

int main() {
    int n;
    long long target;
    std::cout << "Enter number of elements in the array: ";
    if (!(std::cin >> n) || n < 1 || n > 1000000) {
        std::cerr << "Enter an array size between 1 and 1000000.\n";
        return 1;
    }
    std::vector<int> arr(n);
    std::cout << "Enter " << n << " integers:\n";
    for (int& value : arr) {
        if (!(std::cin >> value)) { std::cerr << "Invalid integer.\n"; return 1; }
    }
    std::cout << "Enter target sum: ";
    if (!(std::cin >> target)) { std::cerr << "Invalid target.\n"; return 1; }
    std::cout << (hasSubarrayWithSum(arr, target) ? "Yes, subarray with target sum exists.\n" : "No, such subarray does not exist.\n");
}
