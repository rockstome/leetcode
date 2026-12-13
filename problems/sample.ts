import { deepStrictEqual } from "node:assert";

function countPairs(nums: number[], d: number): number {
    let result = 0;
    nums = nums.map(n => n.toString().split("").map(s => +s).reduce((p,c) => p + c));
    let map = new Map<number, number[]>();
    for(let i = 0; i < nums.length; i++){
        let indexes = (map.get(nums[i]) ?? [])
        indexes.push(i);
        map.set(nums[i], indexes);
    }

    for(let kvp of map){
        let r = 0;

        let indexes = kvp[1];
        for(let i = 0; i < indexes.length; i++){
            let idx = indexes.findIndex(p => p >= indexes[i] + d);
            if(idx !== -1)
                r += indexes.length - idx;
        }

        result += r;
    }

    return result;
};


deepStrictEqual(countPairs([12,21,30,3], 1), 6);
deepStrictEqual(countPairs([13,23,23,5,31], 2), 2);
deepStrictEqual(countPairs([5], 1), 0);
deepStrictEqual(countPairs([1,1,1], 1), 3);
console.log("OK");