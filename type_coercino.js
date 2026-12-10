
/*
 * ANALYSIS OF TYPE COERCION IN JAVASCRIPT
 * Based on the ICIS 2026 research paper
 * Total: 46 experimental expressions
 */

function formatValue(value) {
    if (typeof value === "string") {
        return JSON.stringify(value);
    }

    if (typeof value === "number" && Number.isNaN(value)) {
        return "NaN";
    }

    if (typeof value === "undefined") {
        return "undefined";
    }

    if (typeof value === "bigint") {
        return value.toString() + "n";
    }

    if (Array.isArray(value)) {
        return JSON.stringify(value);
    }

    if (value === null) {
        return "null";
    }

    return String(value);
}

const experiments = [

    // =====================================
    // 1. ADDITION (+) - 11 EXPERIMENTS
    // =====================================

    { name: '"5" + 3', run: () => "5" + 3 },
    { name: 'true + 1', run: () => true + 1 },
    { name: 'true + true', run: () => true + true },
    { name: 'true + "1"', run: () => true + "1" },
    { name: 'null + 1', run: () => null + 1 },
    { name: 'undefined + 1', run: () => undefined + 1 },
    { name: '"" + 1', run: () => "" + 1 },
    { name: '[] + []', run: () => [] + [] },
    { name: '[] + {}', run: () => [] + {} },
    { name: '[1,2] + [3]', run: () => [1, 2] + [3] },
    { name: '"b"+"a"+ +"a"+"a"', run: () => "b" + "a" + +"a" + "a" },

    // =====================================
    // 2. ARITHMETIC (-, *, /) - 8 EXPERIMENTS
    // =====================================

    { name: '"5" - 3', run: () => "5" - 3 },
    { name: '"5" * "2"', run: () => "5" * "2" },
    { name: '"10" / "2"', run: () => "10" / "2" },
    { name: '"5" * true', run: () => "5" * true },
    { name: '"abc" - 1', run: () => "abc" - 1 },
    { name: '"" - 1', run: () => "" - 1 },
    { name: '[] * 2', run: () => [] * 2 },
    { name: '[5] * 2', run: () => [5] * 2 },

    // =====================================
    // 3. EQUALITY & COMPARISON - 13 EXPERIMENTS
    // =====================================

    { name: '"1" == 1', run: () => "1" == 1 },
    { name: '"1" === 1', run: () => "1" === 1 },
    { name: '"0" == false', run: () => "0" == false },
    { name: '"" == false', run: () => "" == false },
    { name: '"0" == ""', run: () => "0" == "" },
    { name: '[] == false', run: () => [] == false },
    { name: 'null == 0', run: () => null == 0 },
    { name: 'null >= 0', run: () => null >= 0 },
    { name: 'null > 0', run: () => null > 0 },
    { name: 'null == undefined', run: () => null == undefined },
    { name: 'NaN == NaN', run: () => NaN == NaN },
    { name: '"2" > "12"', run: () => "2" > "12" },
    { name: '2 > "12"', run: () => 2 > "12" },

    // =====================================
    // 4. BOOLEAN CONTEXT - 4 EXPERIMENTS
    // =====================================

    { name: '!!"false"', run: () => !!"false" },
    { name: '!!"0"', run: () => !!"0" },
    { name: '!!0', run: () => !!0 },
    { name: '!![]', run: () => !![] },

    // =====================================
    // 5. EXPLICIT CONVERSION & LIBRARY - 7
    // =====================================

    { name: 'Number("12px")', run: () => Number("12px") },
    { name: 'Number("     12   ")', run: () => Number("     12   ") },
    { name: 'Number(null)', run: () => Number(null) },
    { name: 'Number(undefined)', run: () => Number(undefined) },
    { name: 'Number([])', run: () => Number([]) },
    { name: 'parseInt("08abc")', run: () => parseInt("08abc") },
    { name: '[10, 9, 1].sort()', run: () => [10, 9, 1].sort() },

    // =====================================
    // 6. NEGATIVE CONTROLS - 3 EXPERIMENTS
    // =====================================

    { name: 'Symbol() + 1', run: () => Symbol() + 1 },
    { name: '1n + 1', run: () => 1n + 1 },
    { name: 'null.x', run: () => null.x }

];

// =====================================
// RUN ALL EXPERIMENTS
// =====================================

let successCount = 0;
let errorCount = 0;

console.log("==========================================");
console.log(" JAVASCRIPT TYPE COERCION EXPERIMENT");
console.log("==========================================\n");

experiments.forEach((experiment, index) => {

    try {
        const result = experiment.run();

        const resultType = Array.isArray(result)
            ? "array"
            : typeof result;

        console.log(
            `${index + 1}. ${experiment.name}`
        );

        console.log(
            `   Result : ${formatValue(result)}`
        );

        console.log(
            `   Type   : ${resultType}\n`
        );

        successCount++;

    } catch (error) {

        console.log(
            `${index + 1}. ${experiment.name}`
        );

        console.log(
            `   Result : ${error.name}`
        );

        console.log(
            `   Type   : Exception\n`
        );

        errorCount++;
    }

});

console.log("==========================================");
console.log(" EXPERIMENT SUMMARY");
console.log("==========================================");

console.log(`Total Experiments : ${experiments.length}`);
console.log(`Without Exception : ${successCount}`);
console.log(`With Exception    : ${errorCount}`);

console.log("==========================================");
