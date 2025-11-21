/*
    function f() {
//   //     let x;
//   //     delete x?.[y]?.a;
//   //     return y;
//   //     let y;
//   // }
//   // let hole = f();
//   // print(%StrictEqual(hole, %TheHole()));
//   // let map = new Map();
//   // map.delete(hole);
// 
`````````````````````````````````````````````````````````````````
function leak_hole() {
//     let x;
//     delete x?.[y]?.a;
//     return y;
//     let y;
// }
// function pwn() {
//     let hole = leak_hole();
//     // %DebugPrint(hole);
// }
// pwn();*/