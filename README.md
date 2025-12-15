# Polynomial Constant Finder

## Problem Statement
The roots of a polynomial equation are provided in a JSON file. Each root is encoded
using a base and a value. The task is to decode the roots using logarithms and find
only the constant term c of the polynomial.

## Input Format
- Input is provided in JSON format
- Each root contains:
  - base: the base of the number
  - value: the value in that base
- k determines the degree of the polynomial (degree = k - 1)

## Approach
1. Read input from the JSON file
2. Convert each value from its base to decimal using BigInt
3. Decode the root using logarithm
4. Select the first k roots
5. Apply Vieta’s formula to compute the constant term c

## Technology Used
- JavaScript (Node.js)
- JSON
- GitHub

## How to Run
```bash
node index.js