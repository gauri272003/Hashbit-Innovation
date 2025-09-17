function sumOfProducts(n1, n2) {
    
    const digits1 = n1.toString().split('').reverse();
    const digits2 = n2.toString().split('').reverse();

    const minLength = Math.min(digits1.length, digits2.length);
    let sum = 0;

    for (let i = 0; i < minLength; i++) {
        sum += parseInt(digits1[i]) * parseInt(digits2[i]);
    }

    console.log(`Sum of product of corresponding digits: ${sum}`);
    return sum;
}

sumOfProducts(6, 34);       // Output: 24  => (6*4 + 0*3)
sumOfProducts(123, 456);    // Output: 32  => (3*6 + 2*5 + 1*4)
sumOfProducts(52, 12345);   // Output: 10  => (2*5 + 5*4)