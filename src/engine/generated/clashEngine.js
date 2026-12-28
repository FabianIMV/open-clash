/* eslint-disable */
// @ts-nocheck
// ============================================================================
// GENERATED FILE — do not edit by hand.
// Open Clash Rust engine (rust/clash-engine) compiled to JS with wasm32 +
// wasm2js for Expo Go (Hermes). Regenerate with: npm run engine:build
// ============================================================================

  var bufferView;
  var base64ReverseLookup = new Uint8Array(123/*'z'+1*/);
  for (var i = 25; i >= 0; --i) {
    base64ReverseLookup[48+i] = 52+i; // '0-9'
    base64ReverseLookup[65+i] = i; // 'A-Z'
    base64ReverseLookup[97+i] = 26+i; // 'a-z'
  }
  base64ReverseLookup[43] = 62; // '+'
  base64ReverseLookup[47] = 63; // '/'
  /** @noinline Inlining this function would mean expanding the base64 string 4x times in the source code, which Closure seems to be happy to do. */
  function base64DecodeToExistingUint8Array(uint8Array, offset, b64) {
    var b1, b2, i = 0, j = offset, bLength = b64.length, end = offset + (bLength*3>>2) - (b64[bLength-2] == '=') - (b64[bLength-1] == '=');
    for (; i < bLength; i += 4) {
      b1 = base64ReverseLookup[b64.charCodeAt(i+1)];
      b2 = base64ReverseLookup[b64.charCodeAt(i+2)];
      uint8Array[j++] = base64ReverseLookup[b64.charCodeAt(i)] << 2 | b1 >> 4;
      if (j < end) uint8Array[j++] = b1 << 4 | b2 >> 2;
      if (j < end) uint8Array[j++] = b2 << 6 | base64ReverseLookup[b64.charCodeAt(i+3)];
    }
  }
function initActiveSegments(imports) {
  base64DecodeToExistingUint8Array(bufferView, 1048576, "wAEuwAAgaW5kZXggb3V0IG9mIGJvdW5kczogdGhlIGxlbiBpcyDAEiBidXQgdGhlIGluZGV4IGlzIMAABlJPVU5EIMAAEW1pbiA+IG1heC4gbWluID0gwAgsIG1heCA9IMAASGNhbm5vdCBhY2Nlc3MgYSBUaHJlYWQgTG9jYWwgU3RvcmFnZSB2YWx1ZSBkdXJpbmcgb3IgYWZ0ZXIgZGVzdHJ1Y3Rpb246IMAAwAI6IMAAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9hbGxvYy9zcmMvZm10LnJzAC9ydXN0Yy8yZDgxNDRiNzg4MDU5N2I2ZTZkM2RmZDYzYTlhOWVmYWUzZjUzM2QzL2xpYnJhcnkvc3RkL3NyYy9zeXMvdGhyZWFkX2xvY2FsL25vX3RocmVhZHMucnMAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9zdGQvc3JjL3N5cy9zeW5jL3J3bG9jay9ub190aHJlYWRzLnJzAHNyYy9zaW0ucnMAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9zdGQvc3JjL3RocmVhZC9sb2NhbC5ycwBzcmMvYWkucnMAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9hbGxvYy9zcmMvcmF3X3ZlYy9tb2QucnMAL3J1c3QvZGVwcy9kbG1hbGxvYy0wLjIuMTMvc3JjL2RsbWFsbG9jLnJzAHNyYy9saWIucnMAAADFARAATwAAAKwBAAAZAAAAQXR0ZW1wdGVkIHRvIGluaXRpYWxpemUgdGhyZWFkLWxvY2FsIHdoaWxlIGl0IGlzIGJlaW5nIGRyb3BwZWQAAP0AEABeAAAAawAAAA0AAAB7fQAAmwIQAAoAAABXAAAAGQAAAJsCEAAKAAAALwAAABgAAACbAhAACgAAAGQAAAAVAAAAmwIQAAoAAACYAAAAGQAAAJsCEAAKAAAAdwAAABkAAACbAhAACgAAAEUAAAAZAAAAmwIQAAoAAACJAAAAGQAAAJsCEAAKAAAAiwAAAC8AAACbAhAACgAAACYAAAAZAAAABAAAAAoAAAAaAAAALAAAADoAAABGAAAATgAAAFUAAABaAAAAXgAAABUCEAAJAAAAXQAAABgAAAAWABMAEAAOAAwACgAJAAgABwAAABUCEAAJAAAAcgAAAF8AAAAWAAAAIAAAACwAAAA2AAAAPgAAAEYAAABMAAAAUgAAAFYAAAAAAAAAAQAAAAIAAAADAAAABQAAAAcAAAAJAAAACwAAAA0AAAAVAhAACQAAAIoAAAAYAAAABQAAAA4AAAAaAAAAJgAAADIAAAA8AAAARAAAAEwAAABSAAAAFQIQAAkAAACkAAAAFAAAAAwAAAAYAAAAKAAAADYAAABCAAAATAAAAFQAAABaAAAAXgAAABUCEAAJAAAAvQAAABQAAAAVAhAACQAAAFAAAAA4AAAAIgAAABoAAAATAAAADwAAAAwAAAAJAAAABwAAAAYAAAAFAAAAFQIQAAkAAAAAAQAAFQAAALoBEAAKAAAAegEAABEAAAByb3VuZF9iZWxsRklHSFQhZmlnaHRfc3RhcnR0ZWNoALoBEAAKAAAA8QMAABsAAABGSU5BTCBST1VORHByb2plY3RpbGVzcGVjaWFsX2Nhc3RzdXBlcl9mbGFzaFRJTUUgT1ZFUiAtIENQVVRJTUUgT1ZFUiAtIFAxa29LLk8uIVBFUkZFQ1QgSy5PLiFET1VCTEUgSy5PLiF3aG9vc2hfbGlnaHR3aG9vc2hfaGVhdnlST1VORCAxd2FycGRyaWxsdGhyb3doaXRfaGVhdnlERUZFQVRkZWZlYXR2aWN0b3J5AAC6ARAACgAAAPgEAAAaAAAAugEQAAoAAACLBAAAIAAAALoBEAAKAAAAjwQAABsAAAC6ARAACgAAALAEAAAgAAAAYnVyc3QAAAC6ARAACgAAAH4EAAAuAAAAY2xhc2gAAAC6ARAACgAAAGMEAAAwAAAAugEQAAoAAABjBAAARgAAALoBEAAKAAAAbgQAACkAAAC6ARAACgAAAMIEAAAhAAAAugEQAAoAAADEBAAAFAAAALoBEAAKAAAA6wQAAB0AAABwYXJyeV9zdGFuY2VkYXNoanVtcLoBEAAKAAAAkAUAAB8AAABhcm1vcmhpdF9saWdodGhpdF9zdXBlcmNvdW50ZXJibG9ja3BhcnJ5ugEQAAoAAAAHBQAAFgAAAGxhbmR0aHVka2Fpcm9icmFtdmVzcGVyY29yYXNvbGlzdW1icmFydW1ib3NreV9wYWdvZGFtb2x0ZW5fYW52aWxjeWJlcl9yb29mdG9wY29yYWxfaGFyYm9yYW1iZXJfb2JzZXJ2YXRvcnljbG9ja3dvcmtfc2FuY3R1bXJvb3RfdmlsbGFnZWlkbGV3YWxrY3JvdWNobGlnaHRoZWF2eXNwZWNpYWxzdXBlcmhpdHN0dW5rbm9ja2Rvd25sb3dzd2VlcGFpcl9saWdodGFpcl9oZWF2eXNraWxsdGhyb3duZ2V0dXBzdGFnZ2VycG93ZXJpbnRyb2ZpZ2h0cm91bmRfZW5kbWF0Y2hfZW5ke2ZyYW1lbW9kZXN0YWdlcGhhc2VwaGFzZVRpbWVycm91bmR0aW1lclNlY2hpdHN0b3BzbG93bW9zaGFrZXN1cGVyRnJlZXplc3VwZXJPd25lcmJhbm5lcndpbm5lcnNjb3JlZmlnaHRlcnNbXSxwcm9qZWN0aWxlc3NwYXJrc2V2ZW50c119LGtpbmR4eWxpZmVtYXhMaWZlfW93bmVydnh3aGFnZWRlbGF5dnlmYWNpbmdocG1heEhwbWV0ZXJzcGlyaXRwb3dlclRpbWVycG93ZXJUb3RhbGFjdGlvbmFjdGlvbkZyYW1lYWN0aW9uVG90YWxjb21ib0hpdHNjb21ib0RtZ2NvbWJvVGltZXJsYXN0SGl0RG1nd2luc2ZsYXNoaW52dWxuZG93bnN0dW50aHJvd0Rpcm5vdGVub3RlVGltZXJwb3dlcl9kb3ducG93ZXJfdXAAAAAFAAAADAAAAAQAAAAGAAAABwAAAAgAAABvcGVuLWNsYXNoLXJ1c3QgMi4xLjAAggCBAH4AfgB6AIEAewDNzBxBmpn5QAAAMEEzMxNBzcwMQTMzI0EAACBBmpmZQM3MbEBmZqZAzcyMQJqZiUAzM5NAZmaWQJqZWcFmZkbBMzNjwTMzU8EAAFDBmplZwQAAYMEAAJBCAACOQgAAjkIAAKxCAACIQgAAkkIAAIxCNAAAACgAAAAwAAAALAAAACgAAAAsAAAAMgAAABoEAABCBAAA3gMAAPwDAADKAwAAGgQAAN4DAAAKAAAADAAAAA0AAAAMAAAAEQAAABEAAAAMAAAANgcQAEAHEABMBxAAWQcQAGUHEAB2BxAAhwcQAAUAAAAEAAAABgAAAAQAAAAFAAAABQAAAAUAAAAUBxAAGQcQAB0HEAAjBxAAJwcQACwHEAAxBxAABQAAAAUAAAAJAAAACQAAAP0HEAACCBAABwgQABAIEAAEAAAABAAAAAYAAAAEAAAABAAAAAUAAAAFAAAABQAAAAUAAAAHAAAABQAAAAcAAAAJAAAABwAAAAYAAAADAAAABQAAAAkAAAAJAAAABQAAAAUAAAAGAAAABQAAAAcAAAAFAAAAkwcQAJcHEACbBxAAwAYQALwGEADyBhAA9wYQAKEHEACmBxAAqwcQALIHEAC3BxAAvgcQAOcFEADhBRAAxwcQAMoHEADPBxAA2AcQAOEHEADNBRAA5gcQAOwHEADxBxAA+AcQACIAIgAgACIAIAAgACAAKgAoACQAJgAiACIALgALAAAADAAAAAQAAAAMAAAADQAAAA4AAAAAAAAACAAAAAQAAAAPAAAAEAAAABEAAAASAAAAEwAAABAAAAAEAAAAFAAAABUAAAAWAAAAFwAAAFz26V/cAva58cFwbPJhwSRK/gw0cU/3X9845Hkl/hx0YXNzZXJ0aW9uIGZhaWxlZDogcHNpemUgPj0gc2l6ZSArIG1pbl9vdmVyaGVhZAAAcAIQACoAAACxBAAACQAAAGFzc2VydGlvbiBmYWlsZWQ6IHBzaXplIDw9IHNpemUgKyBtYXhfb3ZlcmhlYWQAAHACEAAqAAAAtwQAAA0AAAByd2xvY2sgb3ZlcmZsb3dlZCByZWFkIGxvY2tzXAEQAF0AAAAVAAAALAAAAAAAAAAIAAAABAAAABgAAABBY2Nlc3NFcnJvcgALAAAADAAAAAQAAAAZAAAAcndsb2NrIGhhcyBub3QgYmVlbiBsb2NrZWQgZm9yIHJlYWRpbmcAAFwBEABdAAAAPgAAAAkAAABjYXBhY2l0eSBvdmVyZmxvdwAAAB8CEABQAAAAHAAAAAUAAAAaAAAADAAAAAQAAAAbAAAAHAAAAB0=");
  base64DecodeToExistingUint8Array(bufferView, 1052048, "AQAAAB4AAABhIGZvcm1hdHRpbmcgdHJhaXQgaW1wbGVtZW50YXRpb24gcmV0dXJuZWQgYW4gZXJyb3Igd2hlbiB0aGUgdW5kZXJseWluZyBzdHJlYW0gZGlkIG5vdAAAtAAQAEgAAACPAgAADgAAAEVycm9yMDEyMzQ1Njc4OWFiY2RlZn0gfTAwMDEwMjAzMDQwNTA2MDcwODA5MTAxMTEyMTMxNDE1MTYxNzE4MTkyMDIxMjIyMzI0MjUyNjI3MjgyOTMwMzEzMjMzMzQzNTM2MzczODM5NDA0MTQyNDM0NDQ1NDY0NzQ4NDk1MDUxNTI1MzU0NTU1NjU3NTg1OTYwNjE2MjYzNjQ2NTY2Njc2ODY5NzA3MTcyNzM3NDc1NzY3Nzc4Nzk4MDgxODI4Mzg0ODU4Njg3ODg4OTkwOTE5MjkzOTQ5NTk2OTc5ODk5MHgwMTIzNDU2Nzg5QUJDREVGUmVmQ2VsbCBhbHJlYWR5IG11dGFibHkgYm9ycm93ZWRSZWZDZWxsIGFscmVhZHkgYm9ycm93ZWQ=");
}

  var scratchBuffer = new ArrayBuffer(16);
  var i32ScratchView = new Int32Array(scratchBuffer);
  var f32ScratchView = new Float32Array(scratchBuffer);
  var f64ScratchView = new Float64Array(scratchBuffer);
  function wasm2js_trap() { throw new Error('abort'); }

  function wasm2js_scratch_store_i32(index, value) {
    i32ScratchView[index] = value;
  }
      
  function wasm2js_scratch_load_f32() {
    return f32ScratchView[2];
  }
      
  function wasm2js_scratch_store_f32(value) {
    f32ScratchView[2] = value;
  }
      
  function wasm2js_scratch_load_i32(index) {
    return i32ScratchView[index];
  }
      
function asmFunc(imports) {
 var buffer = new ArrayBuffer(1114112);
 var HEAP8 = new Int8Array(buffer);
 var HEAP16 = new Int16Array(buffer);
 var HEAP32 = new Int32Array(buffer);
 var HEAPU8 = new Uint8Array(buffer);
 var HEAPU16 = new Uint16Array(buffer);
 var HEAPU32 = new Uint32Array(buffer);
 var HEAPF32 = new Float32Array(buffer);
 var HEAPF64 = new Float64Array(buffer);
 var Math_imul = Math.imul;
 var Math_fround = Math.fround;
 var Math_abs = Math.abs;
 var Math_clz32 = Math.clz32;
 var Math_min = Math.min;
 var Math_max = Math.max;
 var Math_floor = Math.floor;
 var Math_ceil = Math.ceil;
 var Math_trunc = Math.trunc;
 var Math_sqrt = Math.sqrt;
 var global$0 = 1048576;
 var i64toi32_i32$HIGH_BITS = 0;
 function $0($0_1) {
  $4($0_1, 4, 36);
  $4($0_1 + 12 | 0, 4, 12);
  $4($0_1 + 24 | 0, 1, 1);
  $4($0_1 + 36 | 0, 4, 8);
 }
 
 function $1($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  $5_1 = global$0 - 16 | 0;
  global$0 = $5_1;
  block5 : {
   $2_1 = $53(1536, 1);
   if ($2_1) {
    HEAP32[$5_1 + 12 >> 2] = 0;
    HEAP32[$5_1 + 8 >> 2] = $2_1;
    HEAP32[$5_1 + 4 >> 2] = 1536;
    $3_1 = $5_1 + 4 | 0;
    $33($3_1, 1050649, 1);
    $34($3_1, 1050650, 5, HEAP32[$1_1 + 324 >> 2], 0);
    $34($3_1, 1050655, 4, HEAPU8[$1_1 + 342 | 0], 0);
    $2_1 = HEAPU8[$1_1 + 344 | 0] << 2;
    $35($3_1, 1050659, 5, HEAP32[$2_1 + 1051252 >> 2], HEAP32[$2_1 + 1051224 >> 2]);
    $2_1 = HEAPU8[$1_1 + 343 | 0] << 2;
    $35($3_1, 1050664, 5, HEAP32[$2_1 + 1051352 >> 2], HEAP32[$2_1 + 1051336 >> 2]);
    $34($3_1, 1050669, 10, HEAPU16[$1_1 + 336 >> 1], 0);
    $34($3_1, 1050679, 5, HEAPU8[$1_1 + 348 | 0], 0);
    $34($3_1, 1050684, 8, (HEAP32[$1_1 + 320 >> 2] + 59 >>> 0) / 60 | 0, 0);
    $34($3_1, 1050692, 7, HEAPU8[$1_1 + 349 | 0], 0);
    $34($3_1, 1050699, 6, HEAPU8[$1_1 + 350 | 0], 0);
    $34($3_1, 1050705, 5, HEAPU8[$1_1 + 351 | 0], 0);
    $34($3_1, 1050710, 11, HEAPU8[$1_1 + 352 | 0], 0);
    $34($3_1, 1050721, 10, HEAPU8[$1_1 + 353 | 0], 0);
    $35($3_1, 1050731, 6, HEAP32[$1_1 + 28 >> 2], HEAP32[$1_1 + 32 >> 2]);
    $2_1 = HEAP8[$1_1 + 354 | 0];
    $34($3_1, 1050737, 6, $2_1, $2_1 >> 31);
    $34($3_1, 1050743, 5, HEAP32[$1_1 + 328 >> 2], 0);
    $31($3_1, 1050748, 8);
    $33($3_1, 1050756, 1);
    $8_1 = -200;
    while (1) {
     if (($8_1 | 0) != -200) {
      $33($5_1 + 4 | 0, 1050784, 1)
     }
     $6_1 = $5_1 + 4 | 0;
     $33($6_1, 1050649, 1);
     $4_1 = $1_1 + $8_1 | 0;
     $2_1 = HEAPU8[$4_1 + 411 | 0] << 2;
     $35($6_1, 1050785, 4, HEAP32[$2_1 + 1051308 >> 2], HEAP32[$2_1 + 1051280 >> 2]);
     $32($6_1, 1050789, 1, HEAPF32[$4_1 + 320 >> 2]);
     $32($6_1, 1050790, 1, HEAPF32[$4_1 + 324 >> 2]);
     $32($6_1, 1050808, 2, HEAPF32[$4_1 + 328 >> 2]);
     $32($6_1, 1050820, 2, HEAPF32[$4_1 + 332 >> 2]);
     $2_1 = HEAP8[$4_1 + 388 | 0];
     $34($6_1, 1050822, 6, $2_1, $2_1 >> 31);
     $2_1 = HEAP32[$4_1 + 336 >> 2];
     $34($6_1, 1050828, 2, $2_1, $2_1 >> 31);
     $2_1 = HEAP32[$4_1 + 340 >> 2];
     $34($6_1, 1050830, 5, $2_1, $2_1 >> 31);
     $2_1 = HEAP32[$4_1 + 344 >> 2];
     $34($6_1, 1050835, 5, $2_1, $2_1 >> 31);
     $2_1 = HEAP32[$4_1 + 348 >> 2] / 10 | 0;
     $34($6_1, 1050840, 6, $2_1, $2_1 >> 31);
     $3_1 = HEAPU8[$4_1 + 389 | 0];
     $34($6_1, 1050616, 5, $3_1, 0);
     $34($6_1, 1050846, 10, HEAPU16[$4_1 + 368 >> 1], 0);
     $2_1 = 1;
     $34($6_1, 1050856, 10, ($3_1 | 0) == 1 ? 600 : 0, 0);
     $7_1 = HEAPU8[$4_1 + 410 | 0];
     $3_1 = $7_1 << 2;
     $35($6_1, 1050866, 6, HEAP32[$3_1 + 1051468 >> 2], HEAP32[$3_1 + 1051368 >> 2]);
     $34($6_1, 1050872, 11, HEAPU16[$4_1 + 370 >> 1], 0);
     $34($6_1, 1050883, 11, HEAPU16[$4_1 + 372 >> 1], 0);
     $34($6_1, 1050894, 9, HEAPU16[$4_1 + 384 >> 1], 0);
     $3_1 = HEAP32[$4_1 + 356 >> 2];
     $34($6_1, 1050903, 8, $3_1, $3_1 >> 31);
     $34($6_1, 1050911, 10, HEAPU16[$4_1 + 386 >> 1], 0);
     $3_1 = HEAP32[$4_1 + 360 >> 2];
     $34($6_1, 1050921, 10, $3_1, $3_1 >> 31);
     $34($6_1, 1050931, 4, HEAPU8[$4_1 + 395 | 0], 0);
     $34($6_1, 1050935, 5, HEAPU8[$4_1 + 396 | 0], 0);
     $34($6_1, 1050940, 6, HEAPU16[$4_1 + 376 >> 1], 0);
     $34($6_1, 1050324, 5, HEAPU8[$4_1 + 393 | 0], 0);
     block : {
      block2 : {
       switch ($7_1 - 2 | 0) {
       default:
        if ($7_1 - 15 >>> 0 < 2) {
         break block
        }
       case 1:
       case 2:
        $2_1 = 0;
        break block;
       case 0:
        break block;
       case 3:
        break block2;
       };
      }
      $2_1 = HEAPU8[$4_1 + 417 | 0];
     }
     $7_1 = $5_1 + 4 | 0;
     $34($7_1, 1050567, 3, $2_1, 0);
     $34($7_1, 1050946, 4, HEAPU8[$4_1 + 416 | 0], 0);
     $34($7_1, 1050950, 4, HEAPU16[$4_1 + 374 >> 1], 0);
     $2_1 = HEAP8[$4_1 + 394 | 0];
     $34($7_1, 1050954, 8, $2_1, $2_1 >> 31);
     $3_1 = HEAPU8[$4_1 + 398 | 0];
     $34($7_1, 1050962, 4, $3_1 ? HEAPU8[$4_1 + 397 | 0] : 0, 0);
     $34($7_1, 1050966, 9, $3_1, 0);
     $2_1 = HEAP32[$5_1 + 12 >> 2];
     block4 : {
      if (!$2_1) {
       break block4
      }
      if (HEAPU8[($2_1 + HEAP32[$5_1 + 8 >> 2] | 0) - 1 | 0] != 44) {
       break block4
      }
      HEAP32[$5_1 + 12 >> 2] = $2_1 - 1;
     }
     $33($5_1 + 4 | 0, 1050802, 1);
     $8_1 = $8_1 + 100 | 0;
     if ($8_1) {
      continue
     }
     break;
    };
    break block5;
   }
   $76(1, 1536);
   wasm2js_trap();
  }
  $2_1 = $5_1 + 4 | 0;
  $33($2_1, 1050757, 2);
  $31($2_1, 1050759, 11);
  $33($2_1, 1050756, 1);
  $2_1 = HEAP32[$1_1 + 8 >> 2];
  if ($2_1) {
   $7_1 = Math_imul($2_1, 36);
   $3_1 = HEAP32[$1_1 + 4 >> 2];
   $8_1 = 0;
   $6_1 = 0;
   while (1) {
    if ($6_1) {
     $33($5_1 + 4 | 0, 1050784, 1)
    }
    $2_1 = $5_1 + 4 | 0;
    $33($2_1, 1050649, 1);
    $4_1 = $3_1 + $8_1 | 0;
    $34($2_1, 1050803, 5, HEAPU8[$4_1 + 30 | 0], 0);
    $34($2_1, 1050785, 4, HEAPU8[$4_1 + 31 | 0], 0);
    $32($2_1, 1050789, 1, HEAPF32[$4_1 >> 2]);
    $32($2_1, 1050790, 1, HEAPF32[$4_1 + 4 >> 2]);
    $32($2_1, 1050808, 2, HEAPF32[$4_1 + 8 >> 2]);
    $32($2_1, 1050810, 1, HEAPF32[$4_1 + 12 >> 2]);
    $32($2_1, 1050811, 1, HEAPF32[$4_1 + 16 >> 2]);
    $34($2_1, 1050812, 3, HEAPU16[$4_1 + 26 >> 1], 0);
    $34($2_1, 1050815, 5, HEAPU16[$4_1 + 28 >> 1], 0);
    $34($2_1, 1050791, 4, HEAPU16[$4_1 + 24 >> 1], 0);
    $34($2_1, 1050546, 5, HEAPU8[$4_1 + 34 | 0], 0);
    $2_1 = HEAP32[$5_1 + 12 >> 2];
    block6 : {
     if (!$2_1) {
      break block6
     }
     if (HEAPU8[($2_1 + HEAP32[$5_1 + 8 >> 2] | 0) - 1 | 0] != 44) {
      break block6
     }
     HEAP32[$5_1 + 12 >> 2] = $2_1 - 1;
    }
    $33($5_1 + 4 | 0, 1050802, 1);
    $6_1 = $6_1 - 1 | 0;
    $8_1 = $8_1 + 36 | 0;
    if (($7_1 | 0) != ($8_1 | 0)) {
     continue
    }
    break;
   };
  }
  $2_1 = $5_1 + 4 | 0;
  $33($2_1, 1050757, 2);
  $31($2_1, 1050770, 6);
  $33($2_1, 1050756, 1);
  $2_1 = HEAP32[$1_1 + 20 >> 2];
  if ($2_1) {
   $6_1 = Math_imul($2_1, 12);
   $7_1 = HEAP32[$1_1 + 16 >> 2];
   $8_1 = 0;
   while (1) {
    if ($8_1) {
     $33($5_1 + 4 | 0, 1050784, 1)
    }
    $3_1 = $5_1 + 4 | 0;
    $33($3_1, 1050649, 1);
    $34($3_1, 1050785, 4, HEAPU8[$7_1 + 8 | 0], 0);
    $32($3_1, 1050789, 1, HEAPF32[$7_1 >> 2]);
    $32($3_1, 1050790, 1, HEAPF32[$7_1 + 4 >> 2]);
    $34($3_1, 1050791, 4, HEAPU8[$7_1 + 9 | 0], 0);
    $34($3_1, 1050795, 7, HEAPU8[$7_1 + 10 | 0], 0);
    $2_1 = HEAP32[$5_1 + 12 >> 2];
    block7 : {
     if (!$2_1) {
      break block7
     }
     if (HEAPU8[($2_1 + HEAP32[$5_1 + 8 >> 2] | 0) - 1 | 0] != 44) {
      break block7
     }
     HEAP32[$5_1 + 12 >> 2] = $2_1 - 1;
    }
    $7_1 = $7_1 + 12 | 0;
    $33($5_1 + 4 | 0, 1050802, 1);
    $8_1 = $8_1 - 1 | 0;
    $6_1 = $6_1 - 12 | 0;
    if ($6_1) {
     continue
    }
    break;
   };
  }
  $2_1 = $5_1 + 4 | 0;
  $33($2_1, 1050757, 2);
  $31($2_1, 1050776, 6);
  $33($2_1, 1050756, 1);
  $2_1 = HEAP32[$1_1 + 44 >> 2];
  if ($2_1) {
   $7_1 = HEAP32[$1_1 + 40 >> 2];
   $1_1 = $7_1 + ($2_1 << 3) | 0;
   $8_1 = 0;
   while (1) {
    if ($8_1) {
     $33($5_1 + 4 | 0, 1050784, 1)
    }
    $36($5_1 + 4 | 0, HEAP32[$7_1 >> 2], HEAP32[$7_1 + 4 >> 2]);
    $8_1 = $8_1 - 1 | 0;
    $7_1 = $7_1 + 8 | 0;
    if (($1_1 | 0) != ($7_1 | 0)) {
     continue
    }
    break;
   };
  }
  $33($5_1 + 4 | 0, 1050782, 2);
  HEAP32[$0_1 + 8 >> 2] = HEAP32[$5_1 + 12 >> 2];
  $1_1 = HEAP32[$5_1 + 8 >> 2];
  HEAP32[$0_1 >> 2] = HEAP32[$5_1 + 4 >> 2];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $5_1 + 16 | 0;
 }
 
 function $2($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0;
  $3_1 = HEAP32[$1_1 + 8 >> 2];
  if (!($3_1 & 33554432)) {
   if (!($3_1 & 67108864)) {
    $6_1 = global$0 - 16 | 0;
    global$0 = $6_1;
    $2_1 = 10;
    $8_1 = HEAP32[$0_1 >> 2];
    $0_1 = $8_1 >> 31;
    $0_1 = ($0_1 ^ $8_1) - $0_1 | 0;
    if ($0_1 >>> 0 >= 1e3) {
     while (1) {
      $4_1 = ($6_1 + 6 | 0) + $2_1 | 0;
      $5_1 = $4_1 - 4 | 0;
      $3_1 = $0_1;
      $0_1 = ($0_1 >>> 0) / 1e4 | 0;
      $9_1 = $3_1 - Math_imul($0_1, 1e4) | 0;
      $10_1 = (($9_1 & 65535) >>> 0) / 100 | 0;
      $7_1 = $10_1 << 1;
      $7_1 = HEAPU8[$7_1 + 1052184 | 0] | HEAPU8[$7_1 + 1052185 | 0] << 8;
      HEAP8[$5_1 | 0] = $7_1;
      HEAP8[$5_1 + 1 | 0] = $7_1 >>> 8;
      $4_1 = $4_1 - 2 | 0;
      $5_1 = ($9_1 - Math_imul($10_1, 100) & 65535) << 1;
      $5_1 = HEAPU8[$5_1 + 1052184 | 0] | HEAPU8[$5_1 + 1052185 | 0] << 8;
      HEAP8[$4_1 | 0] = $5_1;
      HEAP8[$4_1 + 1 | 0] = $5_1 >>> 8;
      $2_1 = $2_1 - 4 | 0;
      if ($3_1 >>> 0 > 9999999) {
       continue
      }
      break;
     }
    }
    if ($0_1 >>> 0 > 9) {
     $2_1 = $2_1 - 2 | 0;
     $3_1 = $2_1 + ($6_1 + 6 | 0) | 0;
     $4_1 = $0_1;
     $0_1 = (($0_1 & 65535) >>> 0) / 100 | 0;
     $4_1 = ($4_1 - Math_imul($0_1, 100) & 65535) << 1;
     $4_1 = HEAPU8[$4_1 + 1052184 | 0] | HEAPU8[$4_1 + 1052185 | 0] << 8;
     HEAP8[$3_1 | 0] = $4_1;
     HEAP8[$3_1 + 1 | 0] = $4_1 >>> 8;
    }
    if (!($0_1 ? 0 : $8_1)) {
     $2_1 = $2_1 - 1 | 0;
     HEAP8[$2_1 + ($6_1 + 6 | 0) | 0] = HEAPU8[($0_1 << 1) + 1052185 | 0];
    }
    $0_1 = $87($1_1, ($8_1 ^ -1) >>> 31 | 0, 1, 0, ($6_1 + 6 | 0) + $2_1 | 0, 10 - $2_1 | 0);
    global$0 = $6_1 + 16 | 0;
    return $0_1 | 0;
   }
   $3_1 = global$0 - 16 | 0;
   global$0 = $3_1;
   $2_1 = HEAP32[$0_1 >> 2];
   $0_1 = 0;
   while (1) {
    HEAP8[($0_1 + $3_1 | 0) + 15 | 0] = HEAPU8[($2_1 & 15) + 1052386 | 0];
    $0_1 = $0_1 - 1 | 0;
    $2_1 = $2_1 >>> 4 | 0;
    if ($2_1) {
     continue
    }
    break;
   };
   $0_1 = $87($1_1, 1, 1052384, 2, ($0_1 + $3_1 | 0) + 16 | 0, 0 - $0_1 | 0);
   global$0 = $3_1 + 16 | 0;
   return $0_1 | 0;
  }
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $2_1 = HEAP32[$0_1 >> 2];
  $0_1 = 0;
  while (1) {
   HEAP8[($0_1 + $3_1 | 0) + 15 | 0] = HEAPU8[($2_1 & 15) + 1052165 | 0];
   $0_1 = $0_1 - 1 | 0;
   $2_1 = $2_1 >>> 4 | 0;
   if ($2_1) {
    continue
   }
   break;
  };
  $0_1 = $87($1_1, 1, 1052384, 2, ($0_1 + $3_1 | 0) + 16 | 0, 0 - $0_1 | 0);
  global$0 = $3_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $3($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  block : {
   $2_1 = FUNCTION_TABLE[HEAP32[262375]](0) | 0;
   if ($2_1) {
    if (!HEAP32[$2_1 >> 2]) {
     break block
    }
    $92(1049484);
    wasm2js_trap();
   }
   $60();
   wasm2js_trap();
  }
  HEAP32[$2_1 + 24 >> 2] = 0;
  HEAP32[$2_1 >> 2] = -1;
  $3_1 = $2_1 + 16 | 0;
  $4_1 = HEAP32[$3_1 + 8 >> 2];
  $5_1 = $0_1 + $1_1 | 0;
  $1_1 = $5_1 - $0_1 | 0;
  block2 : {
   block1 : {
    if ($1_1 >>> 0 > HEAP32[$3_1 >> 2] - $4_1 >>> 0) {
     $6($3_1, $4_1, $1_1);
     $4_1 = HEAP32[$3_1 + 8 >> 2];
     break block1;
    }
    if (($0_1 | 0) == ($5_1 | 0)) {
     break block2
    }
   }
   if (!$1_1) {
    break block2
   }
   $99(HEAP32[$3_1 + 4 >> 2] + $4_1 | 0, $0_1, $1_1);
  }
  HEAP32[$3_1 + 8 >> 2] = $1_1 + $4_1;
  HEAP32[$2_1 >> 2] = HEAP32[$2_1 >> 2] + 1;
  return HEAP32[$2_1 + 24 >> 2];
 }
 
 function $4($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $4_1 = global$0 - 16 | 0;
  global$0 = $4_1;
  $3_1 = $4_1 + 12 | 0;
  block : {
   if (!$2_1) {
    break block
   }
   $5_1 = HEAP32[$0_1 >> 2];
   if (!$5_1) {
    break block
   }
   HEAP32[$4_1 + 12 >> 2] = $1_1;
   $6_1 = Math_imul($2_1, $5_1);
   $2_1 = HEAP32[$0_1 + 4 >> 2];
   $3_1 = $4_1 + 8 | 0;
  }
  HEAP32[$3_1 >> 2] = $6_1;
  block1 : {
   if (!HEAP32[$4_1 + 12 >> 2]) {
    break block1
   }
   $0_1 = HEAP32[$4_1 + 8 >> 2];
   if (!$0_1) {
    break block1
   }
   $3_1 = HEAP32[$2_1 - 4 >> 2];
   $1_1 = $3_1 & -8;
   block3 : {
    block2 : {
     $3_1 = $3_1 & 3;
     if ($1_1 >>> 0 >= $0_1 + ($3_1 ? 4 : 8) >>> 0) {
      if ($1_1 >>> 0 > $0_1 + 39 >>> 0 ? $3_1 : 0) {
       break block2
      }
      $56($2_1);
      break block3;
     }
     $82(1051708, 1051756);
     wasm2js_trap();
    }
    $82(1051772, 1051820);
    wasm2js_trap();
   }
  }
  global$0 = $4_1 + 16 | 0;
 }
 
 function $5($0_1) {
  $0_1 = $0_1 | 0;
  wasm2js_trap();
 }
 
 function $6($0_1, $1_1, $2_1) {
  var $3_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $7($3_1 + 8 | 0, $0_1, $1_1, $2_1, 1, 1);
  $0_1 = HEAP32[$3_1 + 8 >> 2];
  if (($0_1 | 0) != -1) {
   $76($0_1, HEAP32[$3_1 + 12 >> 2]);
   wasm2js_trap();
  }
  global$0 = $3_1 + 16 | 0;
 }
 
 function $7($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
  var $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0;
  $7_1 = global$0 - 16 | 0;
  global$0 = $7_1;
  $12_1 = !$5_1;
  block : {
   if ($12_1) {
    break block
   }
   $8_1 = $2_1 + $3_1 | 0;
   if ($3_1 >>> 0 > $8_1 >>> 0) {
    break block
   }
   $9_1 = $7_1 + 4 | 0;
   $2_1 = global$0 - 16 | 0;
   global$0 = $2_1;
   $13_1 = 1;
   $6_1 = 4;
   $11_1 = HEAP32[$1_1 >> 2];
   $3_1 = $11_1 << 1;
   $3_1 = $3_1 >>> 0 < $8_1 >>> 0 ? $8_1 : $3_1;
   $10_1 = ($5_1 | 0) == 1 ? 8 : $5_1 >>> 0 < 1025 ? 4 : 1;
   $14_1 = $3_1 >>> 0 > $10_1 >>> 0 ? $3_1 : $10_1;
   $3_1 = _ZN17compiler_builtins3int3mul3Mul3mul17h070e9a1c69faec5bE($5_1, 0, $14_1);
   block7 : {
    block1 : {
     if (i64toi32_i32$HIGH_BITS) {
      break block1
     }
     if (-2147483648 - $4_1 >>> 0 < $3_1 >>> 0) {
      break block1
     }
     $6_1 = 0;
     $8_1 = $2_1 + 12 | 0;
     block2 : {
      if ($12_1) {
       break block2
      }
      if (!$11_1) {
       break block2
      }
      HEAP32[$2_1 + 12 >> 2] = $4_1;
      $6_1 = Math_imul($5_1, $11_1);
      $5_1 = HEAP32[$1_1 + 4 >> 2];
      $8_1 = $2_1 + 8 | 0;
     }
     HEAP32[$8_1 >> 2] = $6_1;
     block6 : {
      block5 : {
       block4 : {
        block3 : {
         if (HEAP32[$2_1 + 12 >> 2]) {
          $6_1 = HEAP32[$2_1 + 8 >> 2];
          if (!$6_1) {
           if ($3_1) {
            break block3
           }
           $5_1 = $4_1;
           break block4;
          }
          $5_1 = $49($5_1, $6_1, $4_1, $3_1);
          break block4;
         }
         if ($3_1) {
          break block3
         }
         $5_1 = $4_1;
         break block5;
        }
        $5_1 = $53($3_1, $4_1);
       }
       if ($5_1) {
        break block5
       }
       HEAP32[$9_1 + 4 >> 2] = $4_1;
       break block6;
      }
      HEAP32[$9_1 + 4 >> 2] = $5_1;
      $13_1 = 0;
     }
     $6_1 = 8;
     break block7;
    }
    $3_1 = 0;
   }
   HEAP32[$6_1 + $9_1 >> 2] = $3_1;
   HEAP32[$9_1 >> 2] = $13_1;
   global$0 = $2_1 + 16 | 0;
   if (HEAP32[$7_1 + 4 >> 2] == 1) {
    $10_1 = HEAP32[$7_1 + 12 >> 2];
    $6_1 = HEAP32[$7_1 + 8 >> 2];
    break block;
   }
   $2_1 = HEAP32[$7_1 + 8 >> 2];
   HEAP32[$1_1 >> 2] = $14_1;
   HEAP32[$1_1 + 4 >> 2] = $2_1;
   $6_1 = -1;
  }
  HEAP32[$0_1 + 4 >> 2] = $10_1;
  HEAP32[$0_1 >> 2] = $6_1;
  global$0 = $7_1 + 16 | 0;
 }
 
 function $8($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $3_1 = global$0 + -64 | 0;
  global$0 = $3_1;
  $0_1 = Math_imul($1_1, 100) + $0_1 | 0;
  $5_1 = HEAP32[$0_1 + 164 >> 2];
  HEAP32[$0_1 + 164 >> 2] = $2_1;
  $1_1 = 0;
  $4_1 = HEAPU8[$0_1 + 207 | 0];
  HEAP8[$0_1 + 207 | 0] = $4_1 - (($4_1 | 0) != 0);
  HEAP32[$3_1 + 56 >> 2] = 5;
  HEAP32[$3_1 + 60 >> 2] = 4;
  HEAP32[$3_1 + 48 >> 2] = 6;
  HEAP32[$3_1 + 52 >> 2] = 512;
  HEAP32[$3_1 + 40 >> 2] = 4;
  HEAP32[$3_1 + 44 >> 2] = 256;
  HEAP32[$3_1 + 32 >> 2] = 3;
  HEAP32[$3_1 + 36 >> 2] = 128;
  HEAP32[$3_1 + 24 >> 2] = 2;
  HEAP32[$3_1 + 28 >> 2] = 64;
  HEAP32[$3_1 + 16 >> 2] = 1;
  HEAP32[$3_1 + 20 >> 2] = 32;
  HEAP32[$3_1 + 8 >> 2] = 0;
  HEAP32[$3_1 + 12 >> 2] = 16;
  $6_1 = $0_1 + 199 | 0;
  $0_1 = $0_1 + 120 | 0;
  $5_1 = ($5_1 ^ -1) & $2_1;
  block : {
   while (1) {
    $4_1 = $1_1 + $3_1 | 0;
    $7_1 = HEAP32[$4_1 + 12 >> 2];
    if ($5_1 & $7_1) {
     $4_1 = HEAP32[$4_1 + 8 >> 2];
     if ($4_1 >>> 0 >= 7) {
      break block
     }
     HEAP8[$4_1 + $6_1 | 0] = ($7_1 | 0) == 4 ? 5 : 9;
    }
    $1_1 = $1_1 + 8 | 0;
    if (($1_1 | 0) != 56) {
     continue
    }
    break;
   };
   HEAP8[$3_1 + 20 | 0] = 1;
   HEAP32[$3_1 + 16 >> 2] = 2;
   HEAP8[$3_1 + 12 | 0] = 255;
   HEAP32[$3_1 + 8 >> 2] = 1;
   $4_1 = $2_1 & 8;
   $6_1 = $3_1 + 8 | 0;
   $1_1 = 0;
   while (1) {
    $2_1 = $1_1;
    block1 : {
     if ($4_1) {
      break block1
     }
     $1_1 = $6_1 + ($1_1 << 3) | 0;
     if (!($5_1 & HEAP32[$1_1 >> 2])) {
      break block1
     }
     $1_1 = HEAPU8[$1_1 + 4 | 0];
     block3 : {
      if (!(HEAPU8[$0_1 + 87 | 0] ? ($1_1 | 0) == HEAPU8[$0_1 + 86 | 0] : 0)) {
       HEAP8[$0_1 + 86 | 0] = $1_1;
       $1_1 = 13;
       break block3;
      }
      HEAP8[$0_1 + 89 | 0] = 6;
      HEAP8[$0_1 + 88 | 0] = $1_1;
      $1_1 = 0;
     }
     HEAP8[$0_1 + 87 | 0] = $1_1;
    }
    $1_1 = 1;
    if (!($2_1 & 1)) {
     continue
    }
    break;
   };
   global$0 = $3_1 - -64 | 0;
   return;
  }
  $86($4_1, 7, 1049852);
  wasm2js_trap();
 }
 
 function $9($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $2_1 = Math_imul($1_1, 100) + $0_1 | 0;
  $3_1 = HEAPU8[$2_1 + 211 | 0];
  $6_1 = HEAPU8[$2_1 + 189 | 0] ? (($3_1 | 0) == 6 ? 2 : 1) : 1;
  if (1 << $3_1 & 116) {
   $5_1 = HEAP32[$0_1 + 8 >> 2];
   block : {
    if (!$5_1) {
     $2_1 = 0;
     break block;
    }
    $0_1 = HEAP32[$0_1 + 4 >> 2] + 34 | 0;
    $2_1 = 0;
    while (1) {
     $4_1 = 0;
     block1 : {
      if (HEAPU8[$0_1 - 4 | 0] != ($1_1 | 0)) {
       break block1
      }
      $3_1 = HEAPU8[$0_1 - 3 | 0];
      if ($3_1 >>> 0 <= 8) {
       $4_1 = 0;
       if (1 << $3_1 & 352) {
        break block1
       }
      }
      $4_1 = HEAPU8[$0_1 | 0] ^ 1;
     }
     $3_1 = $4_1;
     $0_1 = $0_1 + 36 | 0;
     $2_1 = $2_1 + $3_1 | 0;
     $5_1 = $5_1 - 1 | 0;
     if ($5_1) {
      continue
     }
     break;
    };
   }
   $0_1 = $2_1 >>> 0 < $6_1 >>> 0;
  } else {
   $0_1 = 1
  }
  return $0_1;
 }
 
 function $10($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $7_1 = HEAP32[$0_1 + 20 >> 2];
  if ($7_1 >>> 0 <= 23) {
   $5_1 = $0_1 + 12 | 0;
   if (HEAP32[$5_1 >> 2] == ($7_1 | 0)) {
    $6_1 = global$0 - 16 | 0;
    global$0 = $6_1;
    $7($6_1 + 8 | 0, $5_1, HEAP32[$5_1 >> 2], 1, 4, 12);
    $5_1 = HEAP32[$6_1 + 8 >> 2];
    if (($5_1 | 0) != -1) {
     $76($5_1, HEAP32[$6_1 + 12 >> 2]);
     wasm2js_trap();
    }
    global$0 = $6_1 + 16 | 0;
   }
   HEAP32[$0_1 + 20 >> 2] = $7_1 + 1;
   $0_1 = HEAP32[$0_1 + 16 >> 2] + Math_imul($7_1, 12) | 0;
   HEAP8[$0_1 + 10 | 0] = $4_1;
   HEAP8[$0_1 + 9 | 0] = $4_1;
   HEAP8[$0_1 + 8 | 0] = $1_1;
   HEAPF32[$0_1 + 4 >> 2] = $3_1;
   HEAPF32[$0_1 >> 2] = $2_1;
  }
 }
 
 function $11($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0;
  $6_1 = global$0 - 16 | 0;
  global$0 = $6_1;
  HEAP32[$6_1 + 12 >> 2] = $2_1;
  HEAP32[$6_1 + 8 >> 2] = $1_1;
  $5_1 = HEAP32[$0_1 + 44 >> 2];
  block : {
   if ($5_1 >>> 0 > 15) {
    break block
   }
   $8_1 = HEAP32[$0_1 + 40 >> 2];
   $7_1 = $8_1;
   block3 : {
    if ($5_1) {
     $9_1 = $5_1 << 3;
     $3_1 = $6_1 + 8 | 0;
     $15_1 = HEAP32[$3_1 >> 2];
     $3_1 = HEAP32[$3_1 + 4 >> 2];
     while (1) {
      block1 : {
       if (($3_1 | 0) != HEAP32[$7_1 + 4 >> 2]) {
        break block1
       }
       $10_1 = HEAP32[$7_1 >> 2];
       $4_1 = $15_1;
       $12_1 = 0;
       $11_1 = $3_1;
       block2 : {
        if (!$3_1) {
         break block2
        }
        while (1) {
         $13_1 = HEAPU8[$10_1 | 0];
         $14_1 = HEAPU8[$4_1 | 0];
         if (($13_1 | 0) == ($14_1 | 0)) {
          $10_1 = $10_1 + 1 | 0;
          $4_1 = $4_1 + 1 | 0;
          $11_1 = $11_1 - 1 | 0;
          if ($11_1) {
           continue
          }
          break block2;
         }
         break;
        };
        $12_1 = $13_1 - $14_1 | 0;
       }
       if ($12_1) {
        break block1
       }
       $3_1 = 1;
       break block3;
      }
      $7_1 = $7_1 + 8 | 0;
      $9_1 = $9_1 - 8 | 0;
      if ($9_1) {
       continue
      }
      break;
     };
    }
    $3_1 = 0;
   }
   if ($3_1) {
    break block
   }
   $4_1 = $0_1 + 36 | 0;
   if (HEAP32[$4_1 >> 2] == ($5_1 | 0)) {
    $3_1 = global$0 - 16 | 0;
    global$0 = $3_1;
    $7($3_1 + 8 | 0, $4_1, HEAP32[$4_1 >> 2], 1, 4, 8);
    $4_1 = HEAP32[$3_1 + 8 >> 2];
    if (($4_1 | 0) != -1) {
     $76($4_1, HEAP32[$3_1 + 12 >> 2]);
     wasm2js_trap();
    }
    global$0 = $3_1 + 16 | 0;
    $8_1 = HEAP32[$0_1 + 40 >> 2];
   }
   HEAP32[$0_1 + 44 >> 2] = $5_1 + 1;
   $0_1 = ($5_1 << 3) + $8_1 | 0;
   HEAP32[$0_1 + 4 >> 2] = $2_1;
   HEAP32[$0_1 >> 2] = $1_1;
  }
  global$0 = $6_1 + 16 | 0;
 }
 
 function $12($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = Math_fround(0);
  $1_1 = Math_imul($1_1, 100) + $0_1 | 0;
  HEAP8[$1_1 + 210 | 0] = 19;
  HEAP16[$1_1 + 212 >> 1] = 0;
  HEAP8[$1_1 + 190 | 0] = 0;
  HEAP16[$1_1 + 170 >> 1] = 0;
  HEAP8[$1_1 + 193 | 0] = 0;
  HEAP8[$1_1 + 201 | 0] = 0;
  HEAP16[$1_1 + 182 >> 1] = 34;
  HEAP32[$1_1 + 128 >> 2] = 0;
  HEAP32[$1_1 + 152 >> 2] = HEAP32[$1_1 + 152 >> 2] + 1;
  $3_1 = HEAPU8[$1_1 + 211 | 0];
  HEAP16[$1_1 + 172 >> 1] = HEAPU16[($3_1 << 1) + 1051582 >> 1];
  $2_1 = HEAP32[$1_1 + 144 >> 2] + 3 | 0;
  $2_1 = ($2_1 | 0) > 0 ? $2_1 : 0;
  HEAP32[$1_1 + 144 >> 2] = ($2_1 | 0) >= 100 ? 100 : $2_1;
  $1_1 = $1_1 + 120 | 0;
  block1 : {
   block2 : {
    switch ($3_1 | 0) {
    case 0:
     HEAP16[$1_1 + 56 >> 1] = 9;
     $4_1 = Math_fround(HEAP8[$1_1 + 68 | 0]);
     HEAPF32[$1_1 + 8 >> 2] = $4_1 + $4_1;
     break block1;
    case 3:
     break block2;
    default:
     break block1;
    };
   }
   HEAPF32[$1_1 + 8 >> 2] = Math_fround(HEAP8[$1_1 + 68 | 0]) * Math_fround(2.5999999046325684);
  }
  $11($0_1, 1049937, 12);
 }
 
 function $13($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $3_1 = Math_imul($1_1, 100) + $0_1 | 0;
  $2_1 = $3_1 + 120 | 0;
  $4_1 = HEAPU8[$3_1 + 211 | 0];
  block : {
   if (($4_1 - 3 & 255) >>> 0 < 2) {
    $3_1 = 44;
    break block;
   }
   $3_1 = 52;
   $5_1 = 10;
   $6_1 = 27;
   block3 : {
    block1 : {
     switch ($4_1 | 0) {
     case 2:
      $5_1 = 9;
      $6_1 = 28;
      break block3;
     case 6:
      $5_1 = 8;
      break;
     case 1:
      break block;
     case 0:
      break block1;
     default:
      break block3;
     };
    }
    $6_1 = 30;
   }
   $3_1 = $5_1 + $6_1 | 16;
  }
  HEAP16[$2_1 + 92 >> 1] = 0;
  HEAP8[$2_1 + 70 | 0] = 0;
  HEAP16[$2_1 + 52 >> 1] = $3_1;
  HEAP16[$2_1 + 50 >> 1] = 0;
  HEAP8[$2_1 + 90 | 0] = 10;
  HEAP8[$2_1 + 73 | 0] = 0;
  HEAP8[$2_1 + 79 | 0] = 0;
  HEAP8[$2_1 + 80 | 0] = 0;
  HEAP8[$2_1 + 81 | 0] = 0;
  HEAP8[$2_1 + 82 | 0] = 0;
  HEAP32[$2_1 + 24 >> 2] = 0;
  HEAP8[$2_1 + 82 | 0] = 0;
  HEAP8[$2_1 + 83 | 0] = 0;
  HEAP8[$2_1 + 84 | 0] = 0;
  HEAP8[$2_1 + 85 | 0] = 0;
  HEAP32[$2_1 + 8 >> 2] = 0;
  HEAP8[$0_1 + 353 | 0] = $1_1;
  HEAP8[$0_1 + 351 | 0] = 8;
  HEAP8[$0_1 + 352 | 0] = 34;
  HEAP32[$2_1 + 32 >> 2] = HEAP32[$2_1 + 32 >> 2] + 1;
  HEAP16[$2_1 + 56 >> 1] = ($4_1 | 0) == 6 ? 38 : 16;
  $10($0_1, 5, HEAPF32[$2_1 >> 2], Math_fround(HEAPF32[$2_1 + 4 >> 2] + Math_fround(-42.0)), 24);
  $11($0_1, 1049949, 11);
 }
 
 function $14($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  $4_1 = Math_imul($1_1, 100) + $0_1 | 0;
  $3_1 = $4_1 + 120 | 0;
  $5_1 = HEAPU8[$4_1 + 211 | 0];
  block1 : {
   block7 : {
    block5 : {
     block3 : {
      block2 : {
       if (!(HEAPF32[$4_1 + 124 >> 2] >= Math_fround(295.5) & HEAPF32[$4_1 + 132 >> 2] >= Math_fround(0.0))) {
        $4_1 = 0;
        if (HEAPU8[$3_1 + 94 | 0]) {
         break block1
        }
        if (HEAPU8[$3_1 + 80 | 0]) {
         break block2
        }
        if (HEAPU8[$3_1 + 79 | 0]) {
         break block3
        }
        if (!HEAPU8[$3_1 + 81 | 0]) {
         break block1
        }
        if (HEAPU16[$3_1 + 62 >> 1]) {
         break block1
        }
        if (!(1 << $5_1 & 116)) {
         break block1
        }
        if (!$9($0_1, $1_1)) {
         break block1
        }
        HEAP8[$3_1 + 94 | 0] = 1;
        $15($0_1, $1_1);
        return 1;
       }
       $5_1 = $2_1 & 8;
       block6 : {
        if (HEAP32[$3_1 + 24 >> 2] >= 100) {
         block4 : {
          if (HEAPU8[$3_1 + 83 | 0]) {
           break block4
          }
          if (!HEAPU8[$3_1 + 81 | 0]) {
           $6_1 = $3_1 + 79 | 0;
           break block5;
          }
          if (HEAPU8[$3_1 + 82 | 0]) {
           break block4
          }
          $6_1 = $3_1 + 79 | 0;
          break block6;
         }
         $13($0_1, $1_1);
         break block7;
        }
        $6_1 = $3_1 + 79 | 0;
        if (!HEAPU8[$3_1 + 81 | 0]) {
         break block5
        }
       }
       if (HEAPU16[$3_1 + 62 >> 1]) {
        break block5
       }
       if (!$5_1) {
        if (!$9($0_1, $1_1)) {
         break block5
        }
        $15($0_1, $1_1);
        break block7;
       }
       $4_1 = HEAP32[$0_1 + 8 >> 2];
       if ($4_1) {
        $7_1 = Math_imul($4_1, 36);
        $4_1 = HEAP32[$0_1 + 4 >> 2] + 31 | 0;
        while (1) {
         block8 : {
          if (HEAPU8[$4_1 - 1 | 0] != ($1_1 | 0)) {
           break block8
          }
          $8_1 = HEAPU8[$4_1 | 0];
          if ($8_1 >>> 0 > 8) {
           break block8
          }
          if (1 << $8_1 & 352) {
           break block5
          }
         }
         $4_1 = $4_1 + 36 | 0;
         $7_1 = $7_1 - 36 | 0;
         if ($7_1) {
          continue
         }
         break;
        };
       }
       $12($0_1, $1_1);
       break block7;
      }
      $16($0_1, $1_1, 18);
      break block7;
     }
     $16($0_1, $1_1, 17);
     break block7;
    }
    if (!HEAPU8[$3_1 + 80 | 0]) {
     if (!HEAPU8[$6_1 | 0]) {
      return 0
     }
     HEAP8[$3_1 + 71 | 0] = 1;
     $16($0_1, $1_1, $5_1 ? 15 : 7);
     return 1;
    }
    block11 : {
     block9 : {
      block10 : {
       if ($2_1 & 3) {
        if ($5_1) {
         break block9
        }
        if (!$17($0_1, $1_1)) {
         break block10
        }
        HEAP8[$3_1 + 90 | 0] = 20;
        HEAP8[$3_1 + 80 | 0] = 0;
        HEAP16[$3_1 + 92 >> 1] = 0;
        HEAP8[$3_1 + 70 | 0] = 0;
        HEAP16[$3_1 + 50 >> 1] = 0;
        HEAP16[$3_1 + 52 >> 1] = 30;
        HEAP8[$3_1 + 73 | 0] = 0;
        HEAP32[$3_1 + 8 >> 2] = 0;
        HEAP32[$3_1 + 32 >> 2] = HEAP32[$3_1 + 32 >> 2] + 1;
        HEAP8[$3_1 + 74 | 0] = $2_1 & 2 ? 1 : -1;
        $11($0_1, 1050021, 12);
        return 1;
       }
       if ($5_1) {
        break block9
       }
      }
      $2_1 = 8;
      break block11;
     }
     $2_1 = 16;
    }
    $16($0_1, $1_1, $2_1);
   }
   $4_1 = 1;
  }
  return $4_1;
 }
 
 function $15($0_1, $1_1) {
  var $2_1 = 0, $3_1 = Math_fround(0), $4_1 = 0, $5_1 = 0;
  $4_1 = Math_imul($1_1, 100) + $0_1 | 0;
  $1_1 = $4_1 + 120 | 0;
  $2_1 = 34;
  $3_1 = Math_fround(6.800000190734863);
  block4 : {
   block3 : {
    block2 : {
     block1 : {
      block : {
       $4_1 = HEAPU8[$4_1 + 211 | 0];
       switch ($4_1 - 1 | 0) {
       case 0:
        break block;
       case 1:
       case 3:
       case 5:
        break block1;
       case 2:
        break block2;
       case 4:
        break block3;
       default:
        break block4;
       };
      }
      $3_1 = Math_fround(5.199999809265137);
      break block4;
     }
     $2_1 = 32;
     $5_1 = 1;
     $3_1 = Math_fround(0.0);
     break block4;
    }
    $3_1 = Math_fround(7.400000095367432);
    break block4;
   }
   $2_1 = 32;
   $5_1 = 1;
   $3_1 = Math_fround(3.5);
  }
  HEAP16[$1_1 + 92 >> 1] = 0;
  HEAP8[$1_1 + 70 | 0] = 0;
  HEAP16[$1_1 + 52 >> 1] = $2_1;
  HEAP16[$1_1 + 50 >> 1] = 0;
  HEAP8[$1_1 + 90 | 0] = 9;
  HEAP8[$1_1 + 73 | 0] = 0;
  HEAP8[$1_1 + 81 | 0] = 0;
  HEAP16[$1_1 + 62 >> 1] = 28;
  HEAP32[$1_1 + 32 >> 2] = HEAP32[$1_1 + 32 >> 2] + 1;
  $2_1 = HEAP32[$1_1 + 24 >> 2] + 3 | 0;
  $2_1 = ($2_1 | 0) > 0 ? $2_1 : 0;
  HEAP32[$1_1 + 24 >> 2] = ($2_1 | 0) >= 100 ? 100 : $2_1;
  block5 : {
   if (!(!$5_1 & $3_1 > Math_fround(0.0))) {
    if (!(HEAPF32[$1_1 + 4 >> 2] >= Math_fround(295.5))) {
     break block5
    }
    if (!(HEAPF32[$1_1 + 12 >> 2] >= Math_fround(0.0))) {
     break block5
    }
    HEAPF32[$1_1 + 8 >> 2] = HEAPF32[$1_1 + 8 >> 2] * Math_fround(.20000000298023224);
    break block5;
   }
   HEAPF32[$1_1 + 8 >> 2] = $3_1 * Math_fround(HEAP8[$1_1 + 68 | 0]);
   if ($4_1) {
    break block5
   }
   HEAP32[$1_1 + 12 >> 2] = -1063256064;
  }
  $11($0_1, 1049937, 12);
 }
 
 function $16($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $1_1 = Math_imul($1_1, 100) + $0_1 | 0;
  $3_1 = HEAPU8[$1_1 + 211 | 0];
  HEAP16[$1_1 + 212 >> 1] = 0;
  HEAP8[$1_1 + 190 | 0] = 0;
  HEAP16[$1_1 + 170 >> 1] = 0;
  HEAP8[$1_1 + 210 | 0] = $2_1;
  HEAP8[$1_1 + 193 | 0] = 0;
  (wasm2js_i32$0 = $1_1, wasm2js_i32$1 = $18($3_1, $2_1)), HEAP16[wasm2js_i32$0 + 172 >> 1] = wasm2js_i32$1;
  HEAP32[$1_1 + 152 >> 2] = HEAP32[$1_1 + 152 >> 2] + 1;
  $1_1 = $1_1 + 120 | 0;
  $3_1 = 1050021;
  block1 : {
   block : {
    block2 : {
     $2_1 = $2_1 & 255;
     switch ($2_1 - 16 | 0) {
     case 0:
     case 2:
      break block;
     case 1:
      break block1;
     default:
      break block2;
     };
    }
    if (($2_1 | 0) != 8) {
     break block1
    }
   }
   $3_1 = 1050033;
   $4_1 = 1;
  }
  HEAP8[($1_1 + $4_1 | 0) + 79 | 0] = 0;
  block8 : {
   block7 : {
    switch ($2_1 - 7 | 0) {
    default:
     HEAP8[$1_1 + 94 | 0] = 1;
     break block8;
    case 0:
     HEAPF32[$1_1 + 8 >> 2] = Math_fround(HEAP8[$1_1 + 68 | 0]) * Math_fround(2.200000047683716);
     break block8;
    case 1:
     HEAPF32[$1_1 + 8 >> 2] = Math_fround(HEAP8[$1_1 + 68 | 0]) * Math_fround(3.4000000953674316);
     break block8;
    case 8:
     HEAPF32[$1_1 + 8 >> 2] = Math_fround(HEAP8[$1_1 + 68 | 0]) * Math_fround(1.399999976158142);
     break block8;
    case 9:
     break block7;
    };
   }
   HEAPF32[$1_1 + 8 >> 2] = Math_fround(HEAP8[$1_1 + 68 | 0]) * Math_fround(1.7999999523162842);
  }
  $11($0_1, $3_1, 12);
 }
 
 function $17($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0;
  block1 : {
   $2_1 = $0_1 + 120 | 0;
   $0_1 = $2_1 + Math_imul($1_1 ^ 1, 100) | 0;
   block : {
    if (!(HEAPF32[$0_1 + 4 >> 2] >= Math_fround(295.5))) {
     break block
    }
    if (!(HEAPF32[$0_1 + 12 >> 2] >= Math_fround(0.0))) {
     break block
    }
    if (HEAPU16[$0_1 + 56 >> 1]) {
     break block
    }
    $3_1 = HEAPU8[$0_1 + 90 | 0] - 5 & 255;
    if ($3_1 >>> 0 >= 19) {
     break block1
    }
    if (!(459745 >>> $3_1 & 1)) {
     break block1
    }
   }
   return 0;
  }
  return Math_fround(Math_abs(Math_fround(HEAPF32[Math_imul($1_1, 100) + $2_1 >> 2] - HEAPF32[$0_1 >> 2]))) <= Math_fround(66.0);
 }
 
 function $18($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0;
  block4 : {
   block10 : {
    block8 : {
     switch (($1_1 & 255) - 7 | 0) {
     case 0:
     case 8:
      return 15;
     case 1:
      return $0_1 & 5 ? 27 : 24;
     case 3:
      if (($0_1 - 3 & 255) >>> 0 >= 2) {
       break block10
      }
      return 44;
     case 9:
      return 34;
     case 10:
      return 28;
     case 11:
      return 32;
     case 13:
      return 30;
     case 2:
      return HEAPU16[(($0_1 & 255) << 1) + 1051568 >> 1];
     case 12:
      break block8;
     default:
      break block4;
     };
    }
    $3_1 = HEAPU16[(($0_1 & 255) << 1) + 1051582 >> 1];
    break block4;
   }
   $3_1 = 52;
   $2_1 = 10;
   $1_1 = 27;
   block13 : {
    block11 : {
     switch ($0_1 & 255) {
     case 2:
      $2_1 = 9;
      $1_1 = 28;
      break block13;
     case 6:
      $2_1 = 8;
      break;
     case 0:
      break block11;
     case 1:
      break block4;
     default:
      break block13;
     };
    }
    $1_1 = 30;
   }
   return $1_1 + $2_1 | 16;
  }
  return $3_1;
 }
 
 function $19($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = Math_fround(0), $6_1 = 0, $7_1 = Math_fround(0), $8_1 = 0, $9_1 = 0, $10_1 = Math_fround(0), $11_1 = 0, $12_1 = Math_fround(0), $13_1 = Math_fround(0), $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = Math_fround(0), $19_1 = Math_fround(0), $20_1 = 0, $21_1 = 0;
  $17_1 = global$0 - 32 | 0;
  global$0 = $17_1;
  $8_1 = $0_1 + 120 | 0;
  $3_1 = $8_1 + Math_imul($1_1, 100) | 0;
  block : {
   if (!HEAPU8[$3_1 + 69 | 0]) {
    break block
   }
   $4_1 = HEAPU16[$3_1 + 48 >> 1];
   HEAP16[$3_1 + 48 >> 1] = $4_1 - (($4_1 | 0) != 0);
   if ($4_1 >>> 0 > 1) {
    break block
   }
   HEAP8[$3_1 + 69 | 0] = 0;
   $11($0_1, 1050975, 10);
  }
  HEAP8[$3_1 + 97 | 0] = $2_1 >>> 3 & 1;
  $4_1 = HEAPU16[$3_1 + 56 >> 1];
  HEAP16[$3_1 + 56 >> 1] = $4_1 - (($4_1 | 0) != 0);
  $4_1 = HEAPU16[$3_1 + 58 >> 1];
  HEAP16[$3_1 + 58 >> 1] = $4_1 - (($4_1 | 0) != 0);
  $4_1 = HEAPU16[$3_1 + 60 >> 1];
  HEAP16[$3_1 + 60 >> 1] = $4_1 - (($4_1 | 0) != 0);
  $4_1 = HEAPU16[$3_1 + 62 >> 1];
  HEAP16[$3_1 + 62 >> 1] = $4_1 - (($4_1 | 0) != 0);
  $4_1 = HEAPU8[$3_1 + 76 | 0];
  HEAP8[$3_1 + 76 | 0] = $4_1 - (($4_1 | 0) != 0);
  $4_1 = HEAPU16[$3_1 + 66 >> 1];
  HEAP16[$3_1 + 66 >> 1] = $4_1 - (($4_1 | 0) != 0);
  block5 : {
   block6 : {
    block24 : {
     block15 : {
      block9 : {
       block22 : {
        block21 : {
         block19 : {
          block7 : {
           block8 : {
            block10 : {
             block29 : {
              block31 : {
               block30 : {
                block27 : {
                 block26 : {
                  block16 : {
                   block14 : {
                    block4 : {
                     block2 : {
                      block3 : {
                       block1 : {
                        $14_1 = HEAPU8[$3_1 + 90 | 0];
                        switch ($14_1 - 4 | 0) {
                        case 0:
                        case 2:
                        case 3:
                        case 4:
                        case 5:
                        case 6:
                        case 11:
                        case 12:
                        case 13:
                        case 14:
                        case 15:
                        case 16:
                        case 20:
                         break block1;
                        case 1:
                        case 18:
                         break block2;
                        case 7:
                        case 19:
                         break block3;
                        case 8:
                         break block4;
                        case 9:
                        case 10:
                        case 17:
                         break block5;
                        default:
                         break block6;
                        };
                       }
                       $6_1 = HEAPU16[$3_1 + 50 >> 1];
                       $11_1 = $6_1 + 1 | 0;
                       HEAP16[$3_1 + 50 >> 1] = $11_1;
                       block11 : {
                        switch ($14_1 - 19 | 0) {
                        case 5:
                         break block10;
                        case 0:
                         break block7;
                        case 1:
                         break block8;
                        case 2:
                        case 3:
                        case 4:
                         break block9;
                        default:
                         break block11;
                        };
                       }
                       block13 : {
                        switch ($14_1 - 9 | 0) {
                        case 0:
                         if (($6_1 | 0) == 10) {
                          break block14
                         }
                         if (($6_1 | 0) != 17) {
                          break block15
                         }
                         if (!HEAPU8[$3_1 + 69 | 0]) {
                          break block15
                         }
                         $4_1 = 70;
                         if (HEAPU8[$3_1 + 91 | 0] == 2) {
                          break block16
                         }
                         break block15;
                        case 1:
                         break block13;
                        default:
                         break block9;
                        };
                       }
                       block17 : {
                        block18 : {
                         block20 : {
                          $9_1 = HEAPU8[$3_1 + 91 | 0];
                          switch ($9_1 - 1 | 0) {
                          case 0:
                           break block17;
                          case 2:
                           break block19;
                          case 3:
                           break block20;
                          default:
                           break block18;
                          };
                         }
                         if (($11_1 & 65535) != 14) {
                          break block15
                         }
                         $12_1 = Math_fround(HEAPF32[$3_1 + 4 >> 2] + Math_fround(-46.0));
                         $8_1 = 81;
                         $10_1 = Math_fround(56.0);
                         $5_1 = Math_fround(HEAP8[$3_1 + 68 | 0]);
                         $7_1 = Math_fround($5_1 * Math_fround(7.0));
                         break block21;
                        }
                        $5_1 = Math_fround(HEAP8[$3_1 + 68 | 0]);
                        $4_1 = $20($9_1, 10);
                        $9_1 = $11_1 & 65535;
                        if (($9_1 | 0) == 3) {
                         break block22
                        }
                        if ($9_1 >>> 0 < 8) {
                         break block15
                        }
                        if (($6_1 + 6 & 65535) >>> 0 >= ($4_1 & 65535) >>> 0) {
                         break block15
                        }
                        $7_1 = Math_fround(Math_abs(HEAPF32[$3_1 + 8 >> 2]));
                        $7_1 = $7_1 != $7_1 ? Math_fround(3.5999999046325684) : $7_1;
                        HEAPF32[$3_1 + 8 >> 2] = ($7_1 > Math_fround(3.5999999046325684) ? $7_1 : Math_fround(3.5999999046325684)) * $5_1;
                        break block15;
                       }
                       $5_1 = Math_fround(HEAP8[$3_1 + 68 | 0]);
                       $6_1 = $11_1 & 65535;
                       if (($6_1 | 0) == 6) {
                        HEAPF32[$3_1 + 8 >> 2] = $5_1 * Math_fround(7.0)
                       }
                       $10_1 = HEAPF32[$3_1 >> 2];
                       $4_1 = 0;
                       HEAP32[$17_1 + 28 >> 2] = 0;
                       HEAP16[$17_1 + 24 >> 1] = 30;
                       HEAP32[$17_1 + 20 >> 2] = 1441806;
                       $9_1 = $17_1 + 20 | 0;
                       while (1) {
                        block23 : {
                         if (($6_1 | 0) != HEAPU16[$9_1 >> 1]) {
                          break block23
                         }
                         $7_1 = Math_fround($10_1 + Math_fround(Math_fround(Math_fround(Math_fround($4_1 >>> 0) * Math_fround(78.0)) + Math_fround(84.0)) * $5_1));
                         if (!($7_1 >= Math_fround(24.0))) {
                          break block23
                         }
                         if (!($7_1 <= Math_fround(1056.0))) {
                          break block23
                         }
                         $21($0_1, $1_1, 8, $7_1, Math_fround(44.0), Math_fround(120.0), 113, 3);
                         HEAP8[$0_1 + 351 | 0] = 9;
                        }
                        $9_1 = $9_1 + 2 | 0;
                        $4_1 = $4_1 + 1 | 0;
                        if (($4_1 | 0) != 3) {
                         continue
                        }
                        break;
                       };
                       break block9;
                      }
                      $4_1 = HEAPU16[$3_1 + 50 >> 1] + 1 | 0;
                      HEAP16[$3_1 + 50 >> 1] = $4_1 >>> 0 >= 65535 ? 65535 : $4_1;
                      $4_1 = HEAPU16[$3_1 + 54 >> 1];
                      if (!$4_1) {
                       break block24
                      }
                      HEAP16[$3_1 + 54 >> 1] = $4_1 - 1;
                      break block5;
                     }
                     $4_1 = HEAPU16[$3_1 + 50 >> 1] + 1 | 0;
                     HEAP16[$3_1 + 50 >> 1] = $4_1;
                     if (HEAPU16[$3_1 + 52 >> 1] > ($4_1 & 65535) >>> 0) {
                      break block5
                     }
                     break block24;
                    }
                    $2_1 = HEAPU16[$3_1 + 50 >> 1] + 1 | 0;
                    HEAP16[$3_1 + 50 >> 1] = $2_1 >>> 0 >= 65535 ? 65535 : $2_1;
                    if (HEAPU8[$3_1 + 96 | 0] != 1) {
                     break block5
                    }
                    $2_1 = HEAPU16[$3_1 + 54 >> 1];
                    if (!$2_1) {
                     HEAP8[$3_1 + 90 | 0] = 22;
                     HEAP8[$3_1 + 96 | 0] = 0;
                     HEAP16[$3_1 + 92 >> 1] = 0;
                     HEAP8[$3_1 + 70 | 0] = 0;
                     HEAP16[$3_1 + 50 >> 1] = 0;
                     HEAP16[$3_1 + 52 >> 1] = 16;
                     HEAP16[$3_1 + 72 >> 1] = 0;
                     HEAP16[$3_1 + 56 >> 1] = 22;
                     HEAP32[$3_1 + 32 >> 2] = HEAP32[$3_1 + 32 >> 2] + 1;
                     break block5;
                    }
                    HEAP16[$3_1 + 54 >> 1] = $2_1 - 1;
                    break block5;
                   }
                   block25 : {
                    switch (HEAPU8[$3_1 + 91 | 0] - 2 | 0) {
                    case 4:
                     $8_1 = HEAPU8[$3_1 + 68 | 0];
                     $4_1 = 72;
                     $16_1 = 7;
                     $12_1 = Math_fround(12.0);
                     $5_1 = Math_fround(24.0);
                     $10_1 = Math_fround(16.0);
                     $15_1 = 120;
                     $9_1 = 2;
                     break block29;
                    case 0:
                     break block25;
                    case 2:
                     break block26;
                    case 3:
                     break block27;
                    default:
                     break block15;
                    };
                   }
                   $4_1 = HEAPU8[$3_1 + 69 | 0] ? 70 : 94;
                  }
                  $8_1 = HEAPU8[$3_1 + 68 | 0];
                  $12_1 = Math_fround(10.5);
                  $10_1 = Math_fround(14.0);
                  $15_1 = 62;
                  $5_1 = Math_fround(24.0);
                  break block30;
                 }
                 $8_1 = HEAPU8[$3_1 + 68 | 0];
                 $12_1 = Math_fround(6.400000095367432);
                 $15_1 = 100;
                 $16_1 = 1;
                 if (HEAPU8[$3_1 + 69 | 0]) {
                  break block31
                 }
                 $4_1 = 90;
                 $10_1 = Math_fround(24.0);
                 $5_1 = Math_fround(24.0);
                 $9_1 = 1;
                 break block29;
                }
                $8_1 = HEAPU8[$3_1 + 68 | 0];
                $4_1 = 110;
                $16_1 = 2;
                $12_1 = Math_fround(8.0);
                $10_1 = Math_fround(24.0);
                $15_1 = 76;
                $5_1 = Math_fround(26.0);
               }
               $9_1 = 1;
               break block29;
              }
              $4_1 = 63;
              $10_1 = Math_fround(42.0);
              $5_1 = Math_fround(42.0);
              $9_1 = 2;
             }
             $7_1 = HEAPF32[$3_1 + 4 >> 2];
             $13_1 = HEAPF32[$3_1 >> 2];
             $6_1 = HEAP32[$0_1 + 8 >> 2];
             if (($6_1 | 0) == HEAP32[$0_1 >> 2]) {
              $22($0_1)
             }
             HEAP32[$0_1 + 8 >> 2] = $6_1 + 1;
             $6_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($6_1, 36) | 0;
             HEAP8[$6_1 + 33 | 0] = 0;
             HEAP8[$6_1 + 34 | 0] = 0;
             HEAP8[$6_1 + 32 | 0] = $9_1;
             HEAP8[$6_1 + 31 | 0] = $16_1;
             HEAP8[$6_1 + 30 | 0] = $1_1;
             HEAP16[$6_1 + 26 >> 1] = 0;
             HEAP16[$6_1 + 28 >> 1] = 0;
             HEAP16[$6_1 + 24 >> 1] = $15_1;
             HEAP32[$6_1 + 20 >> 2] = $4_1;
             HEAPF32[$6_1 + 16 >> 2] = $10_1;
             HEAPF32[$6_1 + 12 >> 2] = $5_1;
             HEAPF32[$6_1 + 4 >> 2] = $7_1 + Math_fround(-44.0);
             $5_1 = Math_fround($8_1 << 24 >> 24);
             HEAPF32[$6_1 + 8 >> 2] = $12_1 * $5_1;
             HEAPF32[$6_1 >> 2] = Math_fround($5_1 * Math_fround(32.0)) + $13_1;
             $11($0_1, 1049927, 10);
             break block15;
            }
            if (($11_1 & 65535) != 20) {
             break block15
            }
            HEAP32[$3_1 + 28 >> 2] = 0;
            $4_1 = HEAPU8[$3_1 + 69 | 0];
            HEAP16[$3_1 + 48 >> 1] = $4_1 ? 0 : 600;
            HEAP8[$3_1 + 69 | 0] = $4_1 + 1;
            $5_1 = HEAPF32[$3_1 >> 2];
            $7_1 = HEAPF32[$3_1 + 4 >> 2];
            $10($0_1, 5, $5_1, Math_fround($7_1 + Math_fround(-42.0)), 24);
            $10($0_1, 4, $5_1, Math_fround($7_1 + Math_fround(-6.0)), 14);
            HEAP8[$0_1 + 351 | 0] = 13;
            HEAP8[$0_1 + 349 | 0] = 9;
            $4_1 = $8_1 + Math_imul($1_1 ^ 1, 100) | 0;
            $7_1 = HEAPF32[$4_1 >> 2];
            if (Math_fround(Math_abs(Math_fround($7_1 - $5_1))) > Math_fround(150.0)) {
             break block15
            }
            if (HEAPU16[$4_1 + 56 >> 1]) {
             break block15
            }
            $9_1 = HEAPU8[$4_1 + 90 | 0];
            block32 : {
             if ($9_1 >>> 0 > 22) {
              break block32
             }
             if (1 << $9_1 & 6316032) {
              break block15
             }
             if (($9_1 | 0) != 12) {
              break block32
             }
             if (HEAPU8[$4_1 + 96 | 0]) {
              break block15
             }
             if (HEAPU8[$4_1 + 72 | 0] > 3) {
              break block15
             }
            }
            $5_1 = $5_1 <= $7_1 ? Math_fround(10.0) : Math_fround(-10.0);
            block33 : {
             if (!(HEAPF32[$4_1 + 4 >> 2] >= Math_fround(295.5))) {
              break block33
             }
             if (!(HEAPF32[$4_1 + 12 >> 2] >= Math_fround(0.0))) {
              break block33
             }
             HEAP16[$4_1 + 92 >> 1] = 0;
             HEAP8[$4_1 + 70 | 0] = 0;
             HEAP16[$4_1 + 50 >> 1] = 0;
             HEAP16[$4_1 + 52 >> 1] = 0;
             HEAP8[$4_1 + 90 | 0] = 11;
             HEAP8[$4_1 + 73 | 0] = 0;
             HEAP16[$4_1 + 64 >> 1] = 0;
             HEAP16[$4_1 + 54 >> 1] = 12;
             HEAP32[$4_1 + 32 >> 2] = HEAP32[$4_1 + 32 >> 2] + 1;
            }
            HEAPF32[$4_1 + 8 >> 2] = $5_1;
            HEAP16[$4_1 + 58 >> 1] = 0;
            break block15;
           }
           $9_1 = $1_1 ^ 1;
           block35 : {
            block37 : {
             block36 : {
              block34 : {
               if (($11_1 & 65535) == 4) {
                $4_1 = $8_1 + Math_imul($9_1, 100) | 0;
                if (HEAPU8[$4_1 + 90 | 0] == 20) {
                 break block34
                }
                if (!$17($0_1, $1_1)) {
                 break block35
                }
                if (HEAPU8[$4_1 + 80 | 0]) {
                 break block34
                }
                HEAP16[$4_1 + 92 >> 1] = 0;
                HEAP8[$4_1 + 70 | 0] = 0;
                HEAP16[$4_1 + 50 >> 1] = 0;
                HEAP16[$4_1 + 52 >> 1] = 0;
                HEAP8[$4_1 + 90 | 0] = 21;
                HEAP8[$4_1 + 73 | 0] = 0;
                HEAP32[$4_1 + 8 >> 2] = 0;
                HEAP8[$3_1 + 93 | 0] = 1;
                HEAP16[$3_1 + 52 >> 1] = 38;
                HEAP32[$4_1 + 32 >> 2] = HEAP32[$4_1 + 32 >> 2] + 1;
                $11($0_1, 1050061, 5);
               }
               if (HEAPU8[$3_1 + 93 | 0] != 1) {
                break block35
               }
               if (($6_1 - 4 & 65535) >>> 0 > 6) {
                break block36
               }
               if (HEAPU8[($8_1 + Math_imul($9_1, 100) | 0) + 80 | 0]) {
                break block34
               }
               $10_1 = HEAPF32[$3_1 >> 2];
               $5_1 = Math_fround(HEAP8[$3_1 + 74 | 0]);
               break block37;
              }
              $4_1 = 0;
              $8_1 = global$0 - 16 | 0;
              global$0 = $8_1;
              HEAP32[$8_1 + 8 >> 2] = $1_1;
              HEAP32[$8_1 + 12 >> 2] = $9_1;
              $15_1 = $0_1 + 120 | 0;
              $20_1 = $8_1 + 8 | 0;
              block39 : {
               block38 : {
                while (1) {
                 $16_1 = HEAP32[($21_1 << 2) + $20_1 >> 2];
                 if ($16_1 >>> 0 >= 2) {
                  break block38
                 }
                 $6_1 = $15_1 + Math_imul($16_1, 100) | 0;
                 HEAP8[$6_1 + 90 | 0] = 11;
                 HEAP16[$6_1 + 92 >> 1] = 0;
                 HEAP8[$6_1 + 70 | 0] = 0;
                 HEAP8[$6_1 + 73 | 0] = 0;
                 HEAP16[$6_1 + 64 >> 1] = 0;
                 HEAP8[$6_1 + 79 | 0] = 0;
                 HEAP8[$6_1 + 80 | 0] = 0;
                 HEAP8[$6_1 + 81 | 0] = 0;
                 HEAP8[$6_1 + 82 | 0] = 0;
                 HEAP16[$6_1 + 50 >> 1] = 0;
                 HEAP16[$6_1 + 52 >> 1] = 0;
                 HEAP16[$6_1 + 54 >> 1] = 10;
                 HEAP16[$6_1 + 56 >> 1] = 10;
                 HEAP8[$6_1 + 82 | 0] = 0;
                 HEAP8[$6_1 + 83 | 0] = 0;
                 HEAP8[$6_1 + 84 | 0] = 0;
                 HEAP8[$6_1 + 85 | 0] = 0;
                 HEAP8[$6_1 + 77 | 0] = 3;
                 HEAP8[$6_1 + 78 | 0] = 54;
                 $21_1 = 1;
                 HEAP32[$6_1 + 32 >> 2] = HEAP32[$6_1 + 32 >> 2] + 1;
                 HEAPF32[$6_1 + 8 >> 2] = HEAPF32[$6_1 >> 2] >= HEAPF32[$15_1 + Math_imul(1 - $16_1 | 0, 100) >> 2] ? Math_fround(7.0) : Math_fround(-7.0);
                 $6_1 = $4_1;
                 $4_1 = 1;
                 if (!$6_1) {
                  continue
                 }
                 break;
                };
                HEAP8[$0_1 + 349 | 0] = 6;
                $10($0_1, 2, Math_fround(Math_fround(HEAPF32[$15_1 + Math_imul($1_1, 100) >> 2] + HEAPF32[$15_1 + Math_imul($9_1, 100) >> 2]) * Math_fround(.5)), Math_fround(250.0), 14);
                $11($0_1, 1049895, 4);
                global$0 = $8_1 + 16 | 0;
                break block39;
               }
               $86($16_1, 2, 1049900);
               wasm2js_trap();
              }
              break block35;
             }
             $10_1 = HEAPF32[$3_1 >> 2];
             $5_1 = Math_fround(HEAP8[$3_1 + 74 | 0]);
             $4_1 = $11_1 & 65535;
             if ($4_1 >>> 0 < 18) {
              break block37
             }
             if (($4_1 | 0) != 18) {
              break block35
             }
             $4_1 = $8_1 + Math_imul($9_1, 100) | 0;
             HEAP16[$4_1 + 64 >> 1] = 1;
             HEAP8[$4_1 + 90 | 0] = 12;
             HEAP8[$4_1 + 76 | 0] = 8;
             HEAP16[$4_1 + 92 >> 1] = 0;
             HEAP8[$4_1 + 70 | 0] = 0;
             HEAP16[$4_1 + 50 >> 1] = 0;
             HEAP16[$4_1 + 52 >> 1] = 0;
             HEAP8[$4_1 + 96 | 0] = 0;
             HEAP16[$4_1 + 72 >> 1] = 4;
             HEAP32[$4_1 + 12 >> 2] = -1060320051;
             HEAPF32[$4_1 + 8 >> 2] = $5_1 * Math_fround(6.0);
             HEAP32[$4_1 + 32 >> 2] = HEAP32[$4_1 + 32 >> 2] + 1;
             $5_1 = Math_fround($10_1 + Math_fround($5_1 * Math_fround(44.0)));
             $5_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
             $5_1 = $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1;
             HEAPF32[$4_1 >> 2] = $5_1;
             $6_1 = ((Math_imul(HEAPU16[(HEAPU8[$3_1 + 91 | 0] << 1) + 1051042 >> 1], HEAPU8[$3_1 + 69 | 0] == 1 ? 125 : 100) & 65535) >>> 0) / 100 | 0;
             HEAP32[$4_1 + 40 >> 2] = $6_1;
             HEAP32[$4_1 + 36 >> 2] = $6_1;
             $8_1 = HEAP32[$4_1 + 16 >> 2] - $6_1 | 0;
             HEAP32[$4_1 + 16 >> 2] = ($8_1 | 0) > 0 ? $8_1 : 0;
             $8_1 = HEAP32[$4_1 + 24 >> 2] + 8 | 0;
             $8_1 = ($8_1 | 0) > 0 ? $8_1 : 0;
             HEAP32[$4_1 + 24 >> 2] = ($8_1 | 0) >= 100 ? 100 : $8_1;
             $8_1 = HEAP32[$3_1 + 24 >> 2] + 10 | 0;
             $8_1 = ($8_1 | 0) > 0 ? $8_1 : 0;
             HEAP32[$3_1 + 24 >> 2] = ($8_1 | 0) >= 100 ? 100 : $8_1;
             $7_1 = HEAPF32[$4_1 + 4 >> 2];
             $23($0_1, $1_1, $9_1, $6_1);
             if (!$1_1) {
              HEAP32[$0_1 + 328 >> 2] = $6_1 + HEAP32[$0_1 + 328 >> 2]
             }
             HEAP8[$0_1 + 351 | 0] = 9;
             HEAP8[$0_1 + 349 | 0] = 7;
             $10($0_1, 1, $5_1, Math_fround($7_1 + Math_fround(-40.0)), 16);
             $11($0_1, 1050066, 9);
             break block35;
            }
            $4_1 = $8_1 + Math_imul($9_1, 100) | 0;
            $7_1 = Math_fround(HEAP8[$3_1 + 68 | 0]);
            if (Math_fround(Math_abs($7_1)) < Math_fround(2147483648.0)) {
             $6_1 = ~~$7_1
            } else {
             $6_1 = -2147483648
            }
            HEAP8[$4_1 + 68 | 0] = 0 - ($7_1 == $7_1 ? ($7_1 > Math_fround(127.0) ? 127 : $7_1 >= Math_fround(-128.0) ? $6_1 : -128) : 0);
            $12_1 = HEAPF32[$4_1 >> 2];
            $5_1 = Math_fround($10_1 + Math_fround((($11_1 & 65535) >>> 0 < 12 ? $7_1 : $5_1) * Math_fround(30.0)));
            $5_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
            HEAPF32[$4_1 >> 2] = $12_1 + Math_fround(Math_fround(($5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1) - $12_1) * Math_fround(.3499999940395355));
           }
           if (HEAPU8[$3_1 + 90 | 0] == 20) {
            break block15
           }
           break block5;
          }
          $5_1 = HEAPF32[$8_1 + Math_imul($1_1 ^ 1, 100) >> 2];
          $12_1 = HEAPF32[$3_1 + 4 >> 2];
          $10_1 = HEAPF32[$3_1 >> 2];
          $7_1 = Math_fround(HEAP8[$3_1 + 68 | 0]);
          block49 : {
           block48 : {
            block44 : {
             block43 : {
              block42 : {
               block47 : {
                block40 : {
                 switch (HEAPU8[$3_1 + 91 | 0] - 1 | 0) {
                 case 1:
                  if (($6_1 | 0) == 6) {
                   break block47
                  }
                  if (($6_1 | 0) != 12) {
                   break block15
                  }
                  $13_1 = $5_1 >= $10_1 ? Math_fround(50.0) : Math_fround(-50.0);
                  $7_1 = Math_fround($5_1 + $13_1);
                  $13_1 = Math_fround($5_1 - $13_1);
                  $7_1 = $7_1 >= Math_fround(44.0) ? ($7_1 <= Math_fround(1036.0) ? $7_1 : $13_1) : $13_1;
                  HEAPF32[$3_1 >> 2] = $7_1;
                  HEAP8[$3_1 + 68 | 0] = $5_1 >= $7_1 ? 1 : -1;
                  $5_1 = Math_fround($12_1 + Math_fround(-42.0));
                  $10($0_1, 5, $10_1, $5_1, 14);
                  $10($0_1, 5, $7_1, $5_1, 14);
                  $11($0_1, 1050052, 4);
                  break block15;
                 case 5:
                  if (!$6_1) {
                   break block48
                  }
                  if (($6_1 | 0) != 14) {
                   break block15
                  }
                  HEAP32[$3_1 + 12 >> 2] = 1091567616;
                  HEAPF32[$3_1 + 8 >> 2] = $7_1 * Math_fround(5.400000095367432);
                  $11($0_1, 1050056, 5);
                  break block15;
                 default:
                  if (($11_1 & 65535) != 4) {
                   break block15
                  }
                  HEAP32[$3_1 + 12 >> 2] = -1052770304;
                  $11($0_1, 1050033, 12);
                  break block15;
                 case 0:
                  break block40;
                 case 2:
                  break block42;
                 case 3:
                  break block43;
                 case 4:
                  break block44;
                 };
                }
                $4_1 = $11_1 & 65535;
                if (($4_1 | 0) == 3) {
                 break block49
                }
                if ($4_1 >>> 0 < 4) {
                 break block15
                }
                if ($4_1 >>> 0 <= 20) {
                 HEAPF32[$3_1 + 8 >> 2] = $7_1 * Math_fround(7.599999904632568);
                 if ((($11_1 & 255) >>> 0) % 6 | 0) {
                  break block15
                 }
                 $10($0_1, 4, Math_fround($10_1 + Math_fround($7_1 * Math_fround(-18.0))), Math_fround($12_1 + Math_fround(-4.0)), 12);
                 break block15;
                }
                if (($4_1 | 0) != 21) {
                 break block15
                }
                HEAP8[$3_1 + 73 | 0] = 0;
                break block15;
               }
               HEAP16[$3_1 + 56 >> 1] = 9;
               break block15;
              }
              if (($11_1 & 65535) != 5) {
               break block15
              }
              $11($0_1, 1050033, 12);
              break block15;
             }
             if (($11_1 & 65535) != 8) {
              break block15
             }
             $5_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
             $21($0_1, $1_1, 5, $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1, Math_fround(40.0), Math_fround(112.0), 96, 20);
             break block15;
            }
            if (($11_1 & 65535) != 10) {
             break block15
            }
            $5_1 = Math_fround($10_1 + Math_fround($7_1 * Math_fround(150.0)));
            $5_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
            $21($0_1, $1_1, 6, $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1, Math_fround(46.0), Math_fround(70.0), 74, 34);
            break block15;
           }
           HEAP32[$3_1 + 12 >> 2] = -1054238310;
           HEAPF32[$3_1 + 8 >> 2] = $7_1 * Math_fround(3.200000047683716);
           break block15;
          }
          HEAP8[$3_1 + 73 | 0] = 1;
          break block15;
         }
         if (($11_1 & 65535) != 14) {
          break block15
         }
         $8_1 = 80;
         $10_1 = Math_fround(88.0);
         $12_1 = Math_fround(252.0);
         $5_1 = Math_fround(HEAP8[$3_1 + 68 | 0]);
         $7_1 = Math_fround($5_1 * Math_fround(8.0));
        }
        $13_1 = HEAPF32[$3_1 >> 2];
        $4_1 = HEAP32[$0_1 + 8 >> 2];
        if (($4_1 | 0) == HEAP32[$0_1 >> 2]) {
         $22($0_1)
        }
        HEAP8[$0_1 + 351 | 0] = 9;
        HEAP32[$0_1 + 8 >> 2] = $4_1 + 1;
        $4_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($4_1, 36) | 0;
        HEAP8[$4_1 + 34 | 0] = 1;
        HEAP16[$4_1 + 32 >> 1] = 3;
        HEAP8[$4_1 + 31 | 0] = $9_1;
        HEAP8[$4_1 + 30 | 0] = $1_1;
        HEAP16[$4_1 + 28 >> 1] = 0;
        HEAP32[$4_1 + 24 >> 2] = 110;
        HEAP32[$4_1 + 20 >> 2] = $8_1;
        HEAPF32[$4_1 + 16 >> 2] = $10_1;
        HEAP32[$4_1 + 12 >> 2] = 1112539136;
        HEAPF32[$4_1 + 8 >> 2] = $7_1;
        HEAPF32[$4_1 + 4 >> 2] = $12_1;
        HEAPF32[$4_1 >> 2] = Math_fround($5_1 * Math_fround(44.0)) + $13_1;
        $11($0_1, 1049927, 10);
        break block15;
       }
       HEAPF32[$3_1 + 8 >> 2] = $5_1 * Math_fround(9.5);
       break block15;
      }
      if (($14_1 | 0) != 4) {
       break block15
      }
      if (($11_1 & 65535) >>> 0 <= 7) {
       break block15
      }
      $5_1 = Math_fround(HEAPF32[$3_1 + 8 >> 2] * Math_fround(.800000011920929));
      HEAPF32[$3_1 + 8 >> 2] = $5_1;
      if (!(Math_fround($5_1 * Math_fround(HEAP8[$3_1 + 68 | 0])) > Math_fround(0.0))) {
       break block15
      }
      if ($14($0_1, $1_1, $2_1)) {
       break block5
      }
     }
     block56 : {
      block60 : {
       block50 : {
        if (HEAPU8[$3_1 + 92 | 0] != 1) {
         break block50
        }
        $4_1 = HEAPF32[$3_1 + 4 >> 2] >= Math_fround(295.5) & HEAPF32[$3_1 + 12 >> 2] >= Math_fround(0.0);
        block57 : {
         block54 : {
          block53 : {
           block58 : {
            block55 : {
             block52 : {
              switch ($14_1 - 7 | 0) {
              case 0:
              case 1:
              case 8:
               if (!$4_1) {
                break block50
               }
               $9_1 = $2_1 & 8;
               if (HEAP32[$3_1 + 24 >> 2] < 100) {
                break block55
               }
               if (HEAPU8[$3_1 + 83 | 0]) {
                break block56
               }
               if (!HEAPU8[$3_1 + 81 | 0]) {
                $8_1 = $3_1 + 79 | 0;
                break block57;
               }
               if (HEAPU8[$3_1 + 82 | 0]) {
                break block56
               }
               $8_1 = $3_1 + 79 | 0;
               break block58;
              case 2:
               break block52;
              case 10:
               break block53;
              case 12:
               break block54;
              default:
               break block50;
              };
             }
             if (!$4_1) {
              break block50
             }
             if (HEAPU8[$3_1 + 93 | 0] != 1) {
              break block50
             }
             if (HEAP32[$3_1 + 24 >> 2] < 100) {
              break block50
             }
             if (HEAPU8[$3_1 + 83 | 0]) {
              break block56
             }
             if (!HEAPU8[$3_1 + 81 | 0]) {
              break block50
             }
             if (!HEAPU8[$3_1 + 82 | 0]) {
              break block50
             }
             break block56;
            }
            $8_1 = $3_1 + 79 | 0;
            if (!HEAPU8[$3_1 + 81 | 0]) {
             break block57
            }
           }
           if (HEAPU16[$3_1 + 62 >> 1]) {
            break block57
           }
           if ($9_1) {
            $2_1 = HEAP32[$0_1 + 8 >> 2];
            if ($2_1) {
             $4_1 = Math_imul($2_1, 36);
             $2_1 = HEAP32[$0_1 + 4 >> 2] + 31 | 0;
             while (1) {
              block59 : {
               if (HEAPU8[$2_1 - 1 | 0] != ($1_1 | 0)) {
                break block59
               }
               $6_1 = HEAPU8[$2_1 | 0];
               if ($6_1 >>> 0 > 8) {
                break block59
               }
               if (1 << $6_1 & 352) {
                break block57
               }
              }
              $2_1 = $2_1 + 36 | 0;
              $4_1 = $4_1 - 36 | 0;
              if ($4_1) {
               continue
              }
              break;
             };
            }
            $12($0_1, $1_1);
            break block5;
           }
           if (!$9($0_1, $1_1)) {
            break block57
           }
           $15($0_1, $1_1);
           break block5;
          }
          if (!HEAPU8[$3_1 + 80 | 0]) {
           break block50
          }
          $16($0_1, $1_1, 18);
          break block5;
         }
         if (!$4_1) {
          break block50
         }
         if (HEAPU8[$3_1 + 93 | 0] != 1) {
          break block50
         }
         if (HEAP32[$3_1 + 24 >> 2] < 100) {
          break block50
         }
         if (HEAPU8[$3_1 + 83 | 0]) {
          break block56
         }
         if (!HEAPU8[$3_1 + 81 | 0]) {
          break block50
         }
         if (HEAPU8[$3_1 + 82 | 0]) {
          break block56
         }
         break block50;
        }
        if (($14_1 | 0) == 8) {
         break block50
        }
        if (HEAPU8[$3_1 + 80 | 0]) {
         break block60
        }
        if (!HEAPU8[$8_1 | 0]) {
         break block50
        }
        if (($11_1 & 65535) >>> 0 < 7) {
         break block50
        }
        $2_1 = HEAPU8[$3_1 + 71 | 0];
        if ($2_1 >>> 0 > 2) {
         break block50
        }
        HEAP8[$3_1 + 71 | 0] = $2_1 + 1;
        $16($0_1, $1_1, $9_1 ? 15 : 7);
        break block5;
       }
       if (HEAPU16[$3_1 + 50 >> 1] < HEAPU16[$3_1 + 52 >> 1]) {
        break block5
       }
       HEAP16[$3_1 + 92 >> 1] = 0;
       HEAP8[$3_1 + 70 | 0] = 0;
       HEAP16[$3_1 + 50 >> 1] = 0;
       HEAP16[$3_1 + 52 >> 1] = 0;
       HEAP8[$3_1 + 73 | 0] = 0;
       HEAP32[$3_1 + 32 >> 2] = HEAP32[$3_1 + 32 >> 2] + 1;
       HEAP8[$3_1 + 90 | 0] = HEAPF32[$3_1 + 4 >> 2] >= Math_fround(295.5) ? (HEAPF32[$3_1 + 12 >> 2] >= Math_fround(0.0) ? 0 : 3) : 3;
       break block5;
      }
      $16($0_1, $1_1, $9_1 ? 16 : 8);
      break block5;
     }
     $13($0_1, $1_1);
     break block5;
    }
    HEAP16[$3_1 + 50 >> 1] = 0;
    HEAP16[$3_1 + 52 >> 1] = 0;
    HEAP8[$3_1 + 90 | 0] = 0;
    HEAP16[$3_1 + 92 >> 1] = 0;
    HEAP8[$3_1 + 70 | 0] = 0;
    HEAP8[$3_1 + 73 | 0] = 0;
    HEAP32[$3_1 + 32 >> 2] = HEAP32[$3_1 + 32 >> 2] + 1;
   }
   block61 : {
    if (!HEAPU8[$3_1 + 85 | 0]) {
     break block61
    }
    if (HEAP32[$3_1 + 28 >> 2] < 1e3) {
     break block61
    }
    if (HEAPU8[$3_1 + 69 | 0]) {
     break block61
    }
    if (!(HEAPF32[$3_1 + 4 >> 2] >= Math_fround(295.5))) {
     break block61
    }
    if (!(HEAPF32[$3_1 + 12 >> 2] >= Math_fround(0.0))) {
     break block61
    }
    $2_1 = $3_1 + 79 | 0;
    HEAP8[$2_1 + 3 | 0] = 0;
    HEAP8[$2_1 + 4 | 0] = 0;
    HEAP8[$2_1 + 5 | 0] = 0;
    HEAP8[$2_1 + 6 | 0] = 0;
    HEAP8[$2_1 | 0] = 0;
    HEAP8[$2_1 + 1 | 0] = 0;
    HEAP8[$2_1 + 2 | 0] = 0;
    HEAP8[$2_1 + 3 | 0] = 0;
    HEAP8[$3_1 + 90 | 0] = 24;
    HEAP16[$3_1 + 92 >> 1] = 0;
    HEAP8[$3_1 + 70 | 0] = 0;
    HEAP16[$3_1 + 50 >> 1] = 0;
    HEAP16[$3_1 + 52 >> 1] = 42;
    HEAP8[$3_1 + 73 | 0] = 0;
    HEAP16[$3_1 + 56 >> 1] = 46;
    HEAP32[$3_1 + 8 >> 2] = 0;
    HEAP32[$3_1 + 32 >> 2] = HEAP32[$3_1 + 32 >> 2] + 1;
    $11($0_1, 1050985, 8);
    break block5;
   }
   if ($14($0_1, $1_1, $2_1)) {
    break block5
   }
   block62 : {
    if (HEAPU16[$3_1 + 60 >> 1]) {
     break block62
    }
    $5_1 = HEAPF32[$3_1 + 4 >> 2];
    if (!($5_1 >= Math_fround(295.5))) {
     break block62
    }
    if (!(HEAPF32[$3_1 + 12 >> 2] >= Math_fround(0.0))) {
     break block62
    }
    block63 : {
     if (!HEAPU8[$3_1 + 89 | 0]) {
      if (!HEAPU8[$3_1 + 82 | 0]) {
       break block62
      }
      $2_1 = $2_1 & 1 ? -1 : $2_1 >>> 1 & 1;
      break block63;
     }
     $2_1 = HEAPU8[$3_1 + 88 | 0];
    }
    HEAP8[$3_1 + 89 | 0] = 0;
    HEAP8[$3_1 + 82 | 0] = 0;
    $4_1 = $2_1 & 255;
    if (!$4_1) {
     HEAP16[$3_1 + 92 >> 1] = 0;
     HEAP8[$3_1 + 70 | 0] = 0;
     HEAP16[$3_1 + 50 >> 1] = 0;
     HEAP16[$3_1 + 52 >> 1] = 20;
     HEAP8[$3_1 + 90 | 0] = 6;
     HEAP8[$3_1 + 73 | 0] = 0;
     HEAP16[$3_1 + 58 >> 1] = 10;
     HEAP16[$3_1 + 60 >> 1] = 24;
     HEAP32[$3_1 + 32 >> 2] = HEAP32[$3_1 + 32 >> 2] + 1;
     HEAPF32[$3_1 + 8 >> 2] = HEAPF32[$3_1 + 8 >> 2] * Math_fround(.30000001192092896);
     $11($0_1, 1050288, 12);
     break block5;
    }
    $7_1 = HEAPF32[(HEAPU8[$3_1 + 91 | 0] << 2) + 1051056 >> 2];
    $10_1 = HEAPF32[$3_1 >> 2];
    HEAP8[$3_1 + 90 | 0] = 4;
    HEAP16[$3_1 + 92 >> 1] = 0;
    HEAP8[$3_1 + 70 | 0] = 0;
    HEAP16[$3_1 + 50 >> 1] = 0;
    HEAP8[$3_1 + 73 | 0] = 0;
    HEAP16[$3_1 + 60 >> 1] = 24;
    HEAP32[$3_1 + 32 >> 2] = HEAP32[$3_1 + 32 >> 2] + 1;
    $4_1 = ($4_1 | 0) == HEAPU8[$3_1 + 68 | 0];
    HEAP16[$3_1 + 52 >> 1] = $4_1 ? 13 : 15;
    HEAP16[$3_1 + 56 >> 1] = $4_1 ? 5 : 9;
    $7_1 = Math_fround(Math_fround($7_1 * Math_fround($2_1 << 24 >> 24)) * (HEAPU8[$3_1 + 69 | 0] == 1 ? Math_fround(1.1399999856948853) : Math_fround(1.0)));
    HEAPF32[$3_1 + 8 >> 2] = $4_1 ? $7_1 : Math_fround($7_1 * Math_fround(.8199999928474426));
    $10($0_1, 4, $10_1, Math_fround($5_1 + Math_fround(-6.0)), 12);
    $11($0_1, 1050300, 4);
    break block5;
   }
   HEAP16[$3_1 + 50 >> 1] = HEAPU16[$3_1 + 50 >> 1] + 1;
   $9_1 = $2_1 >>> 1 & 1;
   $6_1 = $2_1 & 1;
   $4_1 = $9_1 - $6_1 | 0;
   $11_1 = HEAPU8[$3_1 + 91 | 0];
   $8_1 = $11_1 << 2;
   $14_1 = HEAPU8[$3_1 + 69 | 0];
   $5_1 = Math_fround(HEAPF32[$8_1 + 1051084 >> 2] * (($14_1 | 0) == 1 ? Math_fround(1.1399999856948853) : Math_fround(1.0)));
   $7_1 = HEAPF32[$8_1 + 1051112 >> 2];
   $13_1 = HEAPF32[$3_1 + 4 >> 2];
   if (!($13_1 >= Math_fround(295.5) & HEAPF32[$3_1 + 12 >> 2] >= Math_fround(0.0))) {
    HEAP8[$3_1 + 90 | 0] = 3;
    $10_1 = Math_fround($5_1 * Math_fround(1.149999976158142));
    $12_1 = Math_fround(-$10_1);
    $18_1 = Math_fround($4_1 | 0);
    $19_1 = Math_fround(Math_fround($18_1 * Math_fround(.18000000715255737)) + HEAPF32[$3_1 + 8 >> 2]);
    $12_1 = $12_1 > $19_1 ? $12_1 : $19_1;
    HEAPF32[$3_1 + 8 >> 2] = $10_1 < $12_1 ? $10_1 : $12_1;
    if (!HEAPU8[$3_1 + 84 | 0]) {
     break block5
    }
    if (HEAPU8[$3_1 + 95 | 0]) {
     break block5
    }
    if ($11_1) {
     break block5
    }
    if (!$14_1) {
     break block5
    }
    HEAP8[$3_1 + 95 | 0] = 1;
    HEAP8[$3_1 + 84 | 0] = 0;
    HEAPF32[$3_1 + 12 >> 2] = $7_1 * Math_fround(.8600000143051147);
    HEAPF32[$3_1 + 8 >> 2] = $5_1 * $18_1;
    $10($0_1, 5, HEAPF32[$3_1 >> 2], Math_fround($13_1 + Math_fround(-6.0)), 12);
    $11($0_1, 1050304, 4);
    break block5;
   }
   HEAP16[$3_1 + 94 >> 1] = 0;
   if (HEAPU8[$3_1 + 84 | 0]) {
    HEAP8[$3_1 + 90 | 0] = 3;
    HEAP8[$3_1 + 84 | 0] = 0;
    HEAP16[$3_1 + 92 >> 1] = 0;
    HEAP8[$3_1 + 70 | 0] = 0;
    HEAP16[$3_1 + 50 >> 1] = 0;
    HEAP16[$3_1 + 52 >> 1] = 0;
    HEAP8[$3_1 + 73 | 0] = 0;
    HEAPF32[$3_1 + 12 >> 2] = $7_1;
    HEAP32[$3_1 + 32 >> 2] = HEAP32[$3_1 + 32 >> 2] + 1;
    HEAPF32[$3_1 + 8 >> 2] = Math_fround($5_1 * Math_fround($4_1 | 0)) * Math_fround(.949999988079071);
    $11($0_1, 1050304, 4);
    break block5;
   }
   block65 : {
    if ($2_1 & 8) {
     HEAPF32[$3_1 + 8 >> 2] = HEAPF32[$3_1 + 8 >> 2] * Math_fround(.5);
     $2_1 = 2;
     break block65;
    }
    if (($6_1 | 0) != ($9_1 | 0)) {
     HEAPF32[$3_1 + 8 >> 2] = Math_fround($5_1 * Math_fround($4_1 | 0)) * (HEAPU8[$3_1 + 68 | 0] == ($4_1 & 255) ? Math_fround(1.0) : Math_fround(.800000011920929));
     $2_1 = 1;
     break block65;
    }
    HEAPF32[$3_1 + 8 >> 2] = HEAPF32[$3_1 + 8 >> 2] * Math_fround(.550000011920929);
    $2_1 = 0;
   }
   if (($2_1 | 0) == HEAPU8[$3_1 + 90 | 0]) {
    break block5
   }
   HEAP16[$3_1 + 50 >> 1] = 0;
   HEAP8[$3_1 + 90 | 0] = $2_1;
  }
  $2_1 = (Math_imul($1_1, 100) + $0_1 | 0) + 199 | 0;
  $0_1 = 0;
  while (1) {
   $4_1 = $0_1 + $2_1 | 0;
   $1_1 = HEAPU8[$4_1 | 0];
   HEAP8[$4_1 | 0] = $1_1 - (($1_1 | 0) != 0);
   $0_1 = $0_1 + 1 | 0;
   if (($0_1 | 0) != 7) {
    continue
   }
   break;
  };
  $0_1 = HEAPU8[$3_1 + 89 | 0];
  HEAP8[$3_1 + 89 | 0] = $0_1 - (($0_1 | 0) != 0);
  global$0 = $17_1 + 32 | 0;
 }
 
 function $20($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $3_1 = global$0 - 48 | 0;
  global$0 = $3_1;
  $4_1 = $18($0_1, $1_1) & 65535;
  while (1) {
   block : {
    $26($3_1 + 4 | 0, $0_1, $1_1, $2_1);
    $5_1 = HEAPU8[$3_1 + 44 | 0] == 2 ? $5_1 : $2_1;
    $6_1 = $2_1 & 65535;
    if ($6_1 >>> 0 >= $4_1 >>> 0) {
     break block
    }
    $2_1 = ($4_1 >>> 0 > $6_1 >>> 0) + $2_1 | 0;
    if (($2_1 & 65535) >>> 0 <= $4_1 >>> 0) {
     continue
    }
   }
   break;
  };
  global$0 = $3_1 + 48 | 0;
  return $5_1 & 65535 ? $5_1 : 14;
 }
 
 function $21($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1) {
  var $8_1 = 0;
  $8_1 = HEAP32[$0_1 + 8 >> 2];
  if (($8_1 | 0) == HEAP32[$0_1 >> 2]) {
   $22($0_1)
  }
  HEAP32[$0_1 + 8 >> 2] = $8_1 + 1;
  $8_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($8_1, 36) | 0;
  HEAP8[$8_1 + 34 | 0] = ($2_1 & 255) == 8;
  HEAP16[$8_1 + 32 >> 1] = 1;
  HEAP8[$8_1 + 31 | 0] = $2_1;
  HEAP8[$8_1 + 30 | 0] = $1_1;
  HEAP16[$8_1 + 28 >> 1] = $7_1;
  HEAP16[$8_1 + 26 >> 1] = 0;
  HEAP16[$8_1 + 24 >> 1] = $7_1 + 16;
  HEAP32[$8_1 + 20 >> 2] = $6_1;
  HEAPF32[$8_1 + 16 >> 2] = $5_1;
  HEAPF32[$8_1 + 12 >> 2] = $4_1;
  HEAP32[$8_1 + 8 >> 2] = 0;
  HEAPF32[$8_1 + 4 >> 2] = Math_fround($5_1 * Math_fround(-.5)) + Math_fround(296.0);
  HEAPF32[$8_1 >> 2] = $3_1;
  $11($0_1, 1049927, 10);
 }
 
 function $22($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $7($1_1 + 8 | 0, $0_1, HEAP32[$0_1 >> 2], 1, 4, 36);
  $0_1 = HEAP32[$1_1 + 8 >> 2];
  if (($0_1 | 0) != -1) {
   $76($0_1, HEAP32[$1_1 + 12 >> 2]);
   wasm2js_trap();
  }
  global$0 = $1_1 + 16 | 0;
 }
 
 function $23($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0;
  $4_1 = $0_1 + 120 | 0;
  $0_1 = $4_1 + Math_imul($1_1, 100) | 0;
  $5_1 = HEAPU8[$0_1 + 69 | 0];
  if (!$5_1) {
   $1_1 = HEAP32[$0_1 + 28 >> 2] + (($3_1 << 3) / 10 | 0) | 0;
   $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
   HEAP32[$0_1 + 28 >> 2] = ($1_1 | 0) >= 1e3 ? 1e3 : $1_1;
  }
  $1_1 = Math_imul($2_1, 100) + $4_1 | 0;
  if (!HEAPU8[$1_1 + 69 | 0]) {
   $2_1 = $1_1;
   $1_1 = HEAP32[$1_1 + 28 >> 2] + ((Math_imul($3_1, 12) | 0) / 10 | 0) | 0;
   $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
   HEAP32[$2_1 + 28 >> 2] = ($1_1 | 0) >= 1e3 ? 1e3 : $1_1;
  }
  block : {
   if (!$5_1) {
    break block
   }
   if (HEAPU8[$0_1 + 91 | 0] != 5) {
    break block
   }
   $1_1 = HEAP32[$0_1 + 16 >> 2];
   if (($1_1 | 0) <= 0) {
    break block
   }
   $2_1 = $0_1;
   $0_1 = HEAP32[$0_1 + 20 >> 2];
   $1_1 = $1_1 + ((Math_imul($3_1, 10) | 0) / 100 | 0) | 0;
   HEAP32[$2_1 + 16 >> 2] = ($0_1 | 0) < ($1_1 | 0) ? $0_1 : $1_1;
  }
 }
 
 function $24($0_1) {
  var $1_1 = Math_fround(0), $2_1 = Math_fround(0), $3_1 = Math_fround(0), $4_1 = Math_fround(0), $5_1 = Math_fround(0);
  $4_1 = HEAPF32[$0_1 + 220 >> 2];
  $5_1 = HEAPF32[$0_1 + 120 >> 2];
  $1_1 = Math_fround($4_1 - $5_1);
  $3_1 = Math_fround(Math_fround(Math_abs($1_1)) + Math_fround(-600.0));
  if (!($3_1 <= Math_fround(0.0))) {
   $1_1 = $1_1 != $1_1 ? Math_fround(NaN) : (wasm2js_scratch_store_i32(2, (wasm2js_scratch_store_f32($1_1), wasm2js_scratch_load_i32(2)) & -2147483648 | 1065353216), wasm2js_scratch_load_f32());
   $3_1 = Math_fround($1_1 * $3_1);
   $2_1 = Math_fround(HEAPF32[$0_1 + 128 >> 2] * Math_fround(-$1_1));
   $2_1 = $2_1 != $2_1 ? Math_fround(0.0) : $2_1;
   $2_1 = $2_1 > Math_fround(0.0) ? $2_1 : Math_fround(0.0);
   $1_1 = Math_fround($1_1 * HEAPF32[$0_1 + 228 >> 2]);
   $1_1 = $1_1 != $1_1 ? Math_fround(0.0) : $1_1;
   $1_1 = Math_fround($2_1 + ($1_1 > Math_fround(0.0) ? $1_1 : Math_fround(0.0)));
   $1_1 = $1_1 > Math_fround(0.0) ? Math_fround($2_1 / $1_1) : Math_fround(.5);
   HEAPF32[$0_1 + 120 >> 2] = $5_1 + Math_fround($3_1 * $1_1);
   HEAPF32[$0_1 + 220 >> 2] = $4_1 - Math_fround($3_1 * Math_fround(Math_fround(1.0) - $1_1));
  }
 }
 
 function $25($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = Math_fround(0), $8_1 = Math_fround(0), $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = Math_fround(0), $16_1 = Math_fround(0), $17_1 = Math_fround(0);
  $3_1 = global$0 - 80 | 0;
  global$0 = $3_1;
  $6_1 = $1_1 + 120 | 0;
  $4_1 = $6_1 + Math_imul($2_1, 100) | 0;
  $1_1 = HEAPU8[$4_1 + 90 | 0];
  block : {
   if (!(1 << $1_1 & 1017728 ? $1_1 >>> 0 <= 19 : 0)) {
    HEAP8[$0_1 + 40 | 0] = 2;
    break block;
   }
   $10_1 = HEAPU8[$4_1 + 91 | 0];
   $26($3_1 + 12 | 0, $10_1, $1_1, HEAPU16[$4_1 + 50 >> 1]);
   $11_1 = HEAPU8[$3_1 + 52 | 0];
   if (($11_1 | 0) == 2) {
    HEAP8[$0_1 + 40 | 0] = 2;
    break block;
   }
   $1_1 = HEAP32[$3_1 + 36 >> 2];
   HEAP32[$3_1 + 64 >> 2] = 0 | HEAP32[$3_1 + 32 >> 2];
   HEAP32[$3_1 + 68 >> 2] = $1_1;
   $1_1 = HEAP32[$3_1 + 44 >> 2];
   HEAP32[$3_1 + 72 >> 2] = HEAP32[$3_1 + 40 >> 2];
   HEAP32[$3_1 + 76 >> 2] = $1_1;
   HEAP16[$3_1 + 60 >> 1] = HEAPU8[$3_1 + 49 | 0] | HEAPU8[$3_1 + 50 | 0] << 8;
   HEAP8[$3_1 + 62 | 0] = HEAPU8[$3_1 + 51 | 0];
   HEAP16[$3_1 + 56 >> 1] = HEAPU8[$3_1 + 53 | 0] | HEAPU8[$3_1 + 54 | 0] << 8;
   HEAP8[$3_1 + 58 | 0] = HEAPU8[$3_1 + 55 | 0];
   block2 : {
    $12_1 = HEAPU8[$4_1 + 70 | 0];
    $9_1 = HEAPU8[$3_1 + 48 | 0];
    block1 : {
     if ($12_1 & $9_1) {
      break block1
     }
     $5_1 = $6_1 + Math_imul($2_1 ^ 1, 100) | 0;
     if (HEAPU16[$5_1 + 56 >> 1]) {
      break block1
     }
     $7_1 = HEAPF32[$3_1 + 16 >> 2];
     $13_1 = HEAPF32[$3_1 + 28 >> 2];
     $14_1 = HEAPF32[$3_1 + 24 >> 2];
     $15_1 = HEAPF32[$3_1 + 20 >> 2];
     $2_1 = HEAP32[$3_1 + 12 >> 2];
     $1_1 = HEAPU8[$4_1 + 69 | 0];
     $6_1 = HEAPU8[$5_1 + 90 | 0];
     if ($6_1 >>> 0 > 22) {
      break block2
     }
     if (1 << $6_1 & 6316032) {
      break block1
     }
     if (($6_1 | 0) != 12) {
      break block2
     }
     if (HEAPU8[$5_1 + 96 | 0]) {
      break block1
     }
     if (HEAPU8[$5_1 + 72 | 0] < 4) {
      break block2
     }
    }
    HEAP8[$0_1 + 40 | 0] = 2;
    break block;
   }
   block3 : {
    $16_1 = ($10_1 | 0) == 3 ? ($1_1 ? Math_fround($7_1 * Math_fround(1.2999999523162842)) : $7_1) : $7_1;
    $8_1 = Math_fround(Math_fround(HEAPF32[$5_1 >> 2] - HEAPF32[$4_1 >> 2]) * Math_fround(HEAP8[$4_1 + 68 | 0]));
    if ($16_1 < Math_fround($8_1 + Math_fround(-20.0))) {
     break block3
    }
    if (Math_fround(-$15_1) > Math_fround($8_1 + Math_fround(20.0))) {
     break block3
    }
    $17_1 = $27($5_1);
    $7_1 = HEAPF32[$5_1 + 4 >> 2];
    $8_1 = HEAPF32[$4_1 + 4 >> 2];
    if ($7_1 < Math_fround($8_1 - $14_1) | Math_fround($8_1 - $13_1) < Math_fround($7_1 - $17_1)) {
     HEAP8[$0_1 + 40 | 0] = 2;
     break block;
    }
    HEAPF32[$0_1 + 16 >> 2] = $13_1;
    HEAPF32[$0_1 + 12 >> 2] = $14_1;
    HEAPF32[$0_1 + 8 >> 2] = $15_1;
    HEAPF32[$0_1 + 4 >> 2] = $16_1;
    HEAP32[$0_1 >> 2] = $2_1;
    $2_1 = HEAP32[$3_1 + 68 >> 2];
    $1_1 = HEAP32[$3_1 + 64 >> 2];
    HEAP32[$0_1 + 20 >> 2] = $1_1;
    HEAP32[$0_1 + 24 >> 2] = $2_1;
    $2_1 = HEAP32[$3_1 + 76 >> 2];
    $1_1 = HEAP32[$3_1 + 72 >> 2];
    HEAP32[$0_1 + 28 >> 2] = $1_1;
    HEAP32[$0_1 + 32 >> 2] = $2_1;
    HEAP8[$0_1 + 36 | 0] = $9_1;
    $1_1 = HEAPU16[$3_1 + 60 >> 1];
    HEAP8[$0_1 + 37 | 0] = $1_1;
    HEAP8[$0_1 + 38 | 0] = $1_1 >>> 8;
    HEAP8[$0_1 + 39 | 0] = HEAPU8[$3_1 + 62 | 0];
    HEAP8[$0_1 + 40 | 0] = $11_1;
    $1_1 = HEAPU16[$3_1 + 56 >> 1];
    HEAP8[$0_1 + 41 | 0] = $1_1;
    HEAP8[$0_1 + 42 | 0] = $1_1 >>> 8;
    HEAP8[$0_1 + 43 | 0] = HEAPU8[$3_1 + 58 | 0];
    HEAP8[$4_1 + 70 | 0] = $9_1 | $12_1;
    break block;
   }
   HEAP8[$0_1 + 40 | 0] = 2;
  }
  global$0 = $3_1 + 80 | 0;
 }
 
 function $26($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = Math_fround(0), $7_1 = 0, $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = 0, $11_1 = 0, $12_1 = Math_fround(0), $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = Math_fround(0), $17_1 = Math_fround(0), $18_1 = 0, $19_1 = 0, $20_1 = 0, $21_1 = 0, $22_1 = 0;
  $9_1 = Math_fround(86.0999984741211);
  $4_1 = 140;
  $6_1 = Math_fround(72.0);
  $13_1 = 120;
  $8_1 = Math_fround(58.0);
  $7_1 = 60;
  block6 : {
   block7 : {
    block5 : {
     switch (($1_1 & 255) - 1 | 0) {
     case 0:
      $9_1 = Math_fround(88.19999694824219);
      $4_1 = 145;
      $6_1 = Math_fround(71.0);
      $13_1 = 118;
      $8_1 = Math_fround(56.0);
      $7_1 = 59;
      break block6;
     case 1:
      $5_1 = 1;
      $9_1 = Math_fround(52.499996185302734);
      $4_1 = 94;
      $6_1 = Math_fround(71.0);
      $13_1 = 112;
      $8_1 = Math_fround(57.0);
      $7_1 = 54;
      break block6;
     case 2:
      $4_1 = 125;
      $6_1 = Math_fround(86.0);
      $13_1 = 112;
      $8_1 = Math_fround(66.0);
      $7_1 = 54;
      break block6;
     case 3:
      $5_1 = 1;
      $9_1 = Math_fround(52.499996185302734);
      $4_1 = 90;
      $6_1 = Math_fround(68.0);
      $13_1 = 104;
      break block7;
     case 4:
      $5_1 = 1;
      $9_1 = Math_fround(62.999996185302734);
      $4_1 = 110;
      $6_1 = Math_fround(73.0);
      $13_1 = 118;
      $8_1 = Math_fround(62.0);
      $7_1 = 58;
      break block6;
     case 5:
      break block5;
     default:
      break block6;
     };
    }
    $5_1 = 1;
    $9_1 = Math_fround(52.499996185302734);
    $4_1 = 72;
    $6_1 = Math_fround(70.0);
    $13_1 = 106;
   }
   $8_1 = Math_fround(54.0);
   $7_1 = 50;
  }
  $22_1 = 2;
  block12 : {
   block19 : {
    block28 : {
     block18 : {
      block10 : {
       switch (($2_1 & 255) - 7 | 0) {
       case 0:
        $9_1 = Math_fround($8_1 * Math_fround(1.0499999523162842));
        $6_1 = Math_fround(6.0);
        $8_1 = Math_fround(66.0);
        $16_1 = Math_fround(34.0);
        $12_1 = Math_fround(2.799999952316284);
        $2_1 = 4;
        $4_1 = 8;
        $14_1 = 15;
        $15_1 = 10;
        $10_1 = 1;
        $1_1 = 0;
        $5_1 = 0;
        break block18;
       case 1:
        $9_1 = Math_fround($6_1 * Math_fround(1.0499999523162842));
        $6_1 = Math_fround(6.0);
        $8_1 = Math_fround(74.0);
        $16_1 = Math_fround(26.0);
        $12_1 = Math_fround(5.599999904632568);
        $2_1 = 8;
        $4_1 = 13;
        $14_1 = 23;
        $15_1 = 15;
        $1_1 = 1;
        $5_1 = 0;
        $10_1 = 1;
        $7_1 = $13_1;
        break block19;
       case 3:
        $19_1 = 9;
        $13_1 = 10;
        $20_1 = 3;
        $21_1 = 260;
        $7_1 = 135;
        $9_1 = Math_fround(92.0);
        $6_1 = Math_fround(6.0);
        $8_1 = Math_fround(86.0);
        $12_1 = Math_fround(6.599999904632568);
        $17_1 = Math_fround(-8.399999618530273);
        $2_1 = 12;
        $4_1 = 16;
        $14_1 = 23;
        $15_1 = 18;
        $5_1 = 1;
        $11_1 = $1_1;
        $10_1 = $11_1;
        block21 : {
         block22 : {
          switch (($11_1 & 255) - 1 | 0) {
          default:
           $19_1 = 6;
           $20_1 = 5;
           $21_1 = 230;
           break block21;
          case 1:
           $19_1 = 7;
           $13_1 = 9;
           $20_1 = 4;
           $21_1 = 225;
           break block21;
          case 2:
          case 3:
           break block12;
          case 0:
           break block19;
          case 4:
           break block21;
          case 5:
           break block22;
          };
         }
         $19_1 = 6;
         $13_1 = 8;
         $20_1 = 5;
         $21_1 = 235;
        }
        if (($3_1 & 65535) >>> 0 < $13_1 >>> 0) {
         break block12
        }
        $11_1 = $20_1 - 1 | 0;
        $2_1 = $11_1 & 65535;
        $10_1 = (($3_1 - $13_1 & 65535) >>> 0) / ($19_1 >>> 0) | 0;
        $5_1 = $2_1 >>> 0 <= $10_1 >>> 0;
        $7_1 = $11_1;
        $11_1 = ($21_1 >>> 0) / ($20_1 >>> 0) | 0;
        $7_1 = $5_1 ? $21_1 - Math_imul($7_1, $11_1) | 0 : $11_1;
        $17_1 = $5_1 ? Math_fround(-8.199999809265137) : Math_fround(0.0);
        $12_1 = $5_1 ? Math_fround(9.600000381469727) : Math_fround(2.4000000953674316);
        $11_1 = 1;
        $2_1 = $2_1 >>> 0 < $10_1 >>> 0 ? $2_1 : $10_1;
        $10_1 = 1 << $2_1;
        $2_1 = Math_imul($2_1, $19_1) + $13_1 | 0;
        $4_1 = ($19_1 + $2_1 | 0) - 2 | 0;
        $6_1 = $1_1 & 255 ? Math_fround(20.0) : Math_fround(70.0);
        $8_1 = Math_fround(92.0);
        $14_1 = 26;
        $15_1 = 16;
        $1_1 = 1;
        break block19;
       case 8:
        $9_1 = Math_fround($8_1 * Math_fround(1.0800000429153442));
        $15_1 = 10;
        $7_1 = ($7_1 << 3 >>> 0) / 10 | 0;
        $6_1 = Math_fround(6.0);
        $8_1 = Math_fround(24.0);
        $12_1 = Math_fround(2.799999952316284);
        $2_1 = 5;
        $4_1 = 8;
        $14_1 = 15;
        $18_1 = 1;
        $1_1 = 0;
        $5_1 = 0;
        $10_1 = 1;
        break block19;
       case 9:
        $9_1 = Math_fround($6_1 * Math_fround(1.0499999523162842));
        $7_1 = (Math_imul($13_1, 85) >>> 0) / 100 | 0;
        $6_1 = Math_fround(6.0);
        $8_1 = Math_fround(22.0);
        $12_1 = Math_fround(3.4000000953674316);
        $17_1 = Math_fround(-5.0);
        $2_1 = 9;
        $4_1 = 13;
        $14_1 = 23;
        $15_1 = 15;
        $1_1 = 1;
        $5_1 = 1;
        $18_1 = 1;
        $10_1 = 1;
        break block19;
       case 10:
        $9_1 = Math_fround($8_1 * Math_fround(.949999988079071));
        $15_1 = 10;
        $7_1 = (Math_imul($7_1, 9) >>> 0) / 10 | 0;
        $6_1 = Math_fround(6.0);
        $8_1 = Math_fround(48.0);
        $16_1 = Math_fround(-12.0);
        $12_1 = Math_fround(2.799999952316284);
        $2_1 = 4;
        $4_1 = 18;
        $14_1 = 17;
        $10_1 = 1;
        $18_1 = 2;
        $1_1 = 0;
        $5_1 = 0;
        break block19;
       case 11:
        $9_1 = Math_fround($6_1 * Math_fround(.9200000166893005));
        $7_1 = (Math_imul($13_1, 85) >>> 0) / 100 | 0;
        $6_1 = Math_fround(6.0);
        $8_1 = Math_fround(48.0);
        $16_1 = Math_fround(-18.0);
        $12_1 = Math_fround(4.599999904632568);
        $2_1 = 7;
        $4_1 = 18;
        $14_1 = 23;
        $15_1 = 15;
        $18_1 = 2;
        $1_1 = 1;
        $5_1 = 0;
        $10_1 = 1;
        break block19;
       case 12:
        $7_1 = 122;
        $9_1 = Math_fround(54.0);
        $6_1 = Math_fround(16.0);
        $8_1 = Math_fround(100.0);
        $16_1 = Math_fround(14.0);
        $12_1 = Math_fround(3.200000047683716);
        $17_1 = Math_fround(-9.199999809265137);
        $2_1 = 4;
        $14_1 = 23;
        $15_1 = 15;
        $5_1 = 1;
        $11_1 = $1_1;
        $1_1 = 1;
        $10_1 = 1;
        $4_1 = 15;
        $18_1 = $11_1;
        block29 : {
         block27 : {
          switch (($11_1 & 255) - 1 | 0) {
          case 0:
           $7_1 = 128;
           $9_1 = Math_fround(56.0);
           $6_1 = Math_fround(6.0);
           $8_1 = Math_fround(74.0);
           $16_1 = Math_fround(26.0);
           $12_1 = Math_fround(8.0);
           $17_1 = Math_fround(-5.599999904632568);
           $2_1 = 11;
           $4_1 = 20;
           $15_1 = 16;
           $11_1 = 0;
           $1_1 = $18_1;
           $18_1 = 0;
           $10_1 = $1_1;
           break block19;
          case 1:
           $7_1 = 78;
           $9_1 = Math_fround(71.0);
           $6_1 = Math_fround(6.0);
           $8_1 = Math_fround(74.0);
           $16_1 = Math_fround(26.0);
           $12_1 = Math_fround(4.0);
           $17_1 = Math_fround(0.0);
           $2_1 = 18;
           $4_1 = 22;
           $14_1 = 24;
           break block28;
          case 2:
           $9_1 = Math_fround(66.0);
           $6_1 = Math_fround(58.0);
           $8_1 = Math_fround(92.0);
           $14_1 = 18;
           $2_1 = $3_1 & 65535;
           if ($2_1 >>> 0 >= 10) {
            break block29
           }
           $7_1 = 32;
           $12_1 = Math_fround(1.2000000476837158);
           $17_1 = Math_fround(0.0);
           $2_1 = 5;
           $4_1 = 8;
           break block28;
          case 3:
          case 4:
           break block12;
          case 5:
           break block27;
          default:
           break block19;
          };
         }
         $7_1 = 108;
         $9_1 = Math_fround(38.0);
         $6_1 = Math_fround(24.0);
         $8_1 = Math_fround(40.0);
         $16_1 = Math_fround(-14.0);
         $12_1 = Math_fround(4.400000095367432);
         $17_1 = Math_fround(-5.400000095367432);
         $4_1 = 40;
         $18_1 = 2;
         $11_1 = 0;
         $2_1 = 15;
         break block19;
        }
        $5_1 = $2_1 >>> 0 > 15;
        $10_1 = $5_1 ? 4 : 2;
        $4_1 = $5_1 ? 21 : 14;
        $2_1 = $5_1 ? 17 : 11;
        $17_1 = $5_1 ? Math_fround(-6.800000190734863) : Math_fround(0.0);
        $12_1 = $5_1 ? Math_fround(6.400000095367432) : Math_fround(1.2000000476837158);
        $7_1 = $5_1 ? 48 : 32;
        $11_1 = 0;
        break block18;
       case 2:
        break block10;
       default:
        break block12;
       };
      }
      if ($5_1) {
       break block12
      }
      $15_1 = 15;
      if (($3_1 & 65535) >>> 0 >= 15) {
       $9_1 = Math_fround($9_1 + Math_fround(8.0));
       $1_1 = 1;
       $7_1 = ($4_1 + 1 & 254) >>> 1 | 0;
       $6_1 = Math_fround(6.0);
       $8_1 = Math_fround(74.0);
       $16_1 = Math_fround(26.0);
       $12_1 = Math_fround(7.0);
       $17_1 = Math_fround(-6.0);
       $2_1 = 16;
       $4_1 = 21;
       $14_1 = 23;
       $10_1 = 2;
       $5_1 = 1;
       break block18;
      }
      $1_1 = 1;
      $7_1 = $4_1 >>> 1 | 0;
      $6_1 = Math_fround(6.0);
      $8_1 = Math_fround(74.0);
      $16_1 = Math_fround(26.0);
      $12_1 = Math_fround(3.5999999046325684);
      $2_1 = 9;
      $4_1 = 13;
      $14_1 = 20;
      break block28;
     }
     $18_1 = 0;
     break block19;
    }
    $11_1 = 0;
    $5_1 = 0;
    $18_1 = 0;
    $10_1 = 1;
   }
   $3_1 = $3_1 & 65535;
   if ($3_1 >>> 0 < ($2_1 & 65535) >>> 0) {
    break block12
   }
   if ($3_1 >>> 0 > ($4_1 & 65535) >>> 0) {
    break block12
   }
   HEAP8[$0_1 + 39 | 0] = $1_1;
   HEAP8[$0_1 + 38 | 0] = $5_1;
   HEAP8[$0_1 + 37 | 0] = $18_1;
   HEAP8[$0_1 + 36 | 0] = $10_1;
   HEAP16[$0_1 + 34 >> 1] = $15_1;
   HEAP16[$0_1 + 32 >> 1] = $14_1;
   HEAP16[$0_1 + 30 >> 1] = $4_1;
   HEAP16[$0_1 + 28 >> 1] = $2_1;
   HEAPF32[$0_1 + 24 >> 2] = $17_1;
   HEAPF32[$0_1 + 20 >> 2] = $12_1;
   HEAPF32[$0_1 + 16 >> 2] = $16_1;
   HEAPF32[$0_1 + 12 >> 2] = $8_1;
   HEAPF32[$0_1 + 8 >> 2] = $6_1;
   HEAPF32[$0_1 + 4 >> 2] = $9_1;
   HEAP32[$0_1 >> 2] = $7_1;
   $22_1 = $11_1;
  }
  HEAP8[$0_1 + 40 | 0] = $22_1;
 }
 
 function $27($0_1) {
  var $1_1 = Math_fround(0), $2_1 = 0;
  $1_1 = Math_fround(62.0);
  block : {
   if (!(HEAPF32[$0_1 + 4 >> 2] >= Math_fround(295.5))) {
    break block
   }
   if (!(HEAPF32[$0_1 + 12 >> 2] >= Math_fround(0.0))) {
    break block
   }
   $1_1 = Math_fround(76.0);
   block1 : {
    block2 : {
     block3 : {
      $2_1 = HEAPU8[$0_1 + 90 | 0];
      switch ($2_1 - 2 | 0) {
      case 1:
      case 2:
       break block;
      case 0:
       break block1;
      case 3:
       break block2;
      default:
       break block3;
      };
     }
     if ($2_1 - 15 >>> 0 < 2) {
      break block1
     }
     break block;
    }
    if (HEAPU8[$0_1 + 97 | 0] != 1) {
     break block
    }
   }
   $1_1 = Math_fround(50.0);
  }
  return $1_1;
 }
 
 function $28($0_1, $1_1) {
  var $2_1 = Math_fround(0), $3_1 = 0, $4_1 = 0, $5_1 = Math_fround(0), $6_1 = Math_fround(0), $7_1 = Math_fround(0), $8_1 = Math_fround(0);
  block2 : {
   block4 : {
    if ($1_1 >>> 0 <= 1) {
     $1_1 = Math_imul($1_1, 100) + $0_1 | 0;
     $7_1 = HEAPF32[$1_1 + 124 >> 2];
     $5_1 = HEAPF32[$1_1 + 132 >> 2];
     $8_1 = Math_fround($7_1 + $5_1);
     HEAPF32[$1_1 + 124 >> 2] = $8_1;
     $2_1 = HEAPF32[$1_1 + 128 >> 2];
     $6_1 = Math_fround($2_1 + HEAPF32[$1_1 + 120 >> 2]);
     HEAPF32[$1_1 + 120 >> 2] = $6_1;
     $1_1 = $1_1 + 120 | 0;
     block : {
      block1 : {
       if (!($8_1 < Math_fround(296.0))) {
        $4_1 = $7_1 >= Math_fround(295.5) & $5_1 >= Math_fround(0.0);
        HEAP32[$1_1 + 12 >> 2] = 0;
        HEAP32[$1_1 + 4 >> 2] = 1133772800;
        $3_1 = HEAPU8[$1_1 + 90 | 0];
        switch ($3_1 - 1 | 0) {
        case 0:
        case 3:
         break block;
        default:
         break block1;
        };
       }
       HEAPF32[$1_1 + 12 >> 2] = $5_1 + Math_fround(.6800000071525574);
       break block2;
      }
      $2_1 = Math_fround($2_1 * Math_fround(.8399999737739563));
      HEAPF32[$1_1 + 8 >> 2] = $2_1;
     }
     if ($4_1) {
      break block2
     }
     HEAP8[$1_1 + 94 | 0] = 0;
     block3 : {
      switch ($3_1 - 12 | 0) {
      default:
       if (($3_1 | 0) != 3) {
        break block4
       }
      case 5:
      case 6:
       HEAP16[$1_1 + 92 >> 1] = 0;
       HEAP8[$1_1 + 70 | 0] = 0;
       HEAP16[$1_1 + 50 >> 1] = 0;
       HEAP16[$1_1 + 52 >> 1] = 0;
       HEAP8[$1_1 + 90 | 0] = 0;
       HEAP8[$1_1 + 73 | 0] = 0;
       HEAP32[$1_1 + 32 >> 2] = HEAP32[$1_1 + 32 >> 2] + 1;
       $3_1 = 0;
       break block4;
      case 0:
       break block3;
      case 1:
      case 2:
      case 3:
      case 4:
       break block4;
      };
     }
     HEAP16[$1_1 + 54 >> 1] = 24;
     HEAP8[$1_1 + 96 | 0] = 1;
     HEAPF32[$1_1 + 8 >> 2] = $2_1 * Math_fround(.5);
     $3_1 = 12;
     break block4;
    }
    $86($1_1, 2, 1050364);
    wasm2js_trap();
   }
   $4_1 = HEAPU8[$1_1 + 96 | 0];
   block8 : {
    block7 : {
     if (HEAPU8[$1_1 + 91 | 0] != 6) {
      $10($0_1, 4, $6_1, Math_fround(292.0), 12);
      if ($4_1 & 1) {
       break block7
      }
      break block8;
     }
     $10($0_1, 4, $6_1, Math_fround(292.0), 12);
     if (($3_1 | 0) == 19) {
      break block7
     }
     if (!($4_1 & 1)) {
      break block8
     }
    }
    $3_1 = HEAPU8[$0_1 + 351 | 0];
    HEAP8[$0_1 + 351 | 0] = $3_1 >>> 0 <= 5 ? 5 : $3_1;
    $11($0_1, 1050384, 4);
    break block2;
   }
   $11($0_1, 1050380, 4);
  }
  $2_1 = HEAPF32[$1_1 >> 2];
  $2_1 = $2_1 < Math_fround(44.0) ? Math_fround(44.0) : $2_1;
  HEAPF32[$1_1 >> 2] = $2_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $2_1;
 }
 
 function $29($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $2_1 = global$0 - 48 | 0;
  global$0 = $2_1;
  $1_1 = HEAPU16[$0_1 + 50 >> 1];
  $3_1 = HEAPU16[$0_1 + 52 >> 1];
  block : {
   if ($1_1 >>> 0 > $3_1 >>> 0) {
    break block
   }
   $5_1 = HEAPU8[$0_1 + 90 | 0];
   $0_1 = HEAPU8[$0_1 + 91 | 0];
   while (1) {
    $26($2_1 + 4 | 0, $0_1, $5_1, $1_1);
    if (HEAPU8[$2_1 + 44 | 0] != 2) {
     $6_1 = HEAPU8[$2_1 + 41 | 0];
     break block;
    }
    $4_1 = $1_1 & 65535;
    if ($4_1 >>> 0 >= $3_1 >>> 0) {
     break block
    }
    $1_1 = ($3_1 >>> 0 > $4_1 >>> 0) + $1_1 | 0;
    if (($1_1 & 65535) >>> 0 <= $3_1 >>> 0) {
     continue
    }
    break;
   };
  }
  global$0 = $2_1 + 48 | 0;
  return $6_1;
 }
 
 function $30($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
  var $6_1 = 0, $7_1 = 0, $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = Math_fround(0), $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = Math_fround(0), $20_1 = 0, $21_1 = 0, $22_1 = 0, $23_1 = 0;
  block3 : {
   block4 : {
    block1 : {
     block2 : {
      block : {
       if ($1_1 >>> 0 <= 1) {
        $6_1 = $0_1 + 120 | 0;
        $7_1 = $6_1 + Math_imul($1_1, 100) | 0;
        $11_1 = HEAPU8[$7_1 + 69 | 0];
        $10_1 = Math_imul(HEAP32[$3_1 >> 2], ($11_1 | 0) == 1 ? 125 : 100);
        $12_1 = ($10_1 | 0) / 100 | 0;
        $6_1 = $6_1 + Math_imul($2_1, 100) | 0;
        $8_1 = HEAPF32[$6_1 >> 2];
        $15_1 = HEAPF32[$7_1 >> 2];
        $16_1 = HEAPU8[$3_1 + 37 | 0];
        $17_1 = HEAP32[$5_1 + 4 >> 2];
        switch ($17_1 + 1 | 0) {
        case 0:
         break block;
        case 1:
         break block1;
        default:
         break block2;
        };
       }
       $86($1_1, 2, 1050308);
       wasm2js_trap();
      }
      $9_1 = Math_fround($8_1 - $15_1);
      $13_1 = Math_fround(Math_abs($9_1)) > Math_fround(8.0) ? ($9_1 != $9_1 ? Math_fround(NaN) : (wasm2js_scratch_store_i32(2, (wasm2js_scratch_store_f32($9_1), wasm2js_scratch_load_i32(2)) & -2147483648 | 1065353216), wasm2js_scratch_load_f32())) : Math_fround(HEAP8[$7_1 + 68 | 0]);
      $9_1 = Math_fround($8_1 + Math_fround($13_1 * Math_fround(-16.0)));
      break block3;
     }
     $9_1 = HEAPF32[$5_1 + 8 >> 2];
     $13_1 = $9_1 != $9_1 ? Math_fround(NaN) : (wasm2js_scratch_store_i32(2, HEAP32[$5_1 + 8 >> 2] & -2147483648 | 1065353216), wasm2js_scratch_load_f32());
     $15_1 = Math_fround($8_1 - $13_1);
     $9_1 = HEAPF32[$5_1 >> 2];
     break block4;
    }
    $9_1 = HEAPF32[$5_1 >> 2];
    $13_1 = $8_1 >= $9_1 ? Math_fround(1.0) : Math_fround(-1.0);
   }
   $9_1 = Math_fround(Math_fround($8_1 + $9_1) * Math_fround(.5));
  }
  $19_1 = HEAPF32[$6_1 + 4 >> 2];
  if (($16_1 | 0) == 1) {
   $14_1 = Math_fround($19_1 + Math_fround(-14.0))
  } else {
   $14_1 = Math_fround($19_1 + Math_fround($27($6_1) * Math_fround(-.6200000047683716)))
  }
  block8 : {
   block6 : {
    block7 : {
     block5 : {
      $20_1 = HEAPU16[$6_1 + 58 >> 1];
      if (!$20_1) {
       $5_1 = HEAPU8[$6_1 + 73 | 0];
       $18_1 = HEAPU8[$3_1 + 40 | 0];
       if ($18_1 & 1 ? 0 : $5_1) {
        break block5
       }
       if (($17_1 | 0) != -1) {
        break block6
       }
       HEAP8[$7_1 + 92 | 0] = 1;
       break block6;
      }
      HEAP8[$6_1 + 90 | 0] = 0;
      HEAP32[$6_1 + 56 >> 2] = 14;
      HEAP16[$6_1 + 92 >> 1] = 0;
      HEAP8[$6_1 + 70 | 0] = 0;
      HEAP16[$6_1 + 50 >> 1] = 0;
      HEAP16[$6_1 + 52 >> 1] = 0;
      HEAP8[$6_1 + 73 | 0] = 0;
      HEAP16[$6_1 + 60 >> 1] = 0;
      HEAP32[$6_1 + 32 >> 2] = HEAP32[$6_1 + 32 >> 2] + 1;
      $1_1 = HEAP32[$6_1 + 24 >> 2] + 22 | 0;
      $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
      HEAP32[$6_1 + 24 >> 2] = ($1_1 | 0) >= 100 ? 100 : $1_1;
      if (!HEAPU8[$6_1 + 69 | 0]) {
       $1_1 = HEAP32[$6_1 + 28 >> 2] + 70 | 0;
       $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
       HEAP32[$6_1 + 28 >> 2] = ($1_1 | 0) >= 1e3 ? 1e3 : $1_1;
      }
      HEAP8[$6_1 + 77 | 0] = 2;
      HEAP8[$6_1 + 78 | 0] = 54;
      if (($17_1 | 0) != -1) {
       break block7
      }
      HEAP16[$7_1 + 92 >> 1] = 0;
      HEAP8[$7_1 + 70 | 0] = 0;
      HEAP16[$7_1 + 50 >> 1] = 0;
      HEAP16[$7_1 + 52 >> 1] = 0;
      HEAP8[$7_1 + 90 | 0] = 23;
      HEAP8[$7_1 + 73 | 0] = 0;
      HEAP16[$7_1 + 54 >> 1] = 26;
      HEAPF32[$7_1 + 8 >> 2] = $13_1 * Math_fround(-3.0);
      HEAP32[$7_1 + 32 >> 2] = HEAP32[$7_1 + 32 >> 2] + 1;
      break block7;
     }
     HEAP8[$6_1 + 78 | 0] = 54;
     HEAP16[$6_1 + 76 >> 1] = 1286;
     HEAP8[$0_1 + 349 | 0] = 5;
     HEAP8[$6_1 + 73 | 0] = $5_1 - 1;
     $1_1 = HEAP32[$6_1 + 16 >> 2] + (($10_1 | 0) / -200 | 0) | 0;
     HEAP32[$6_1 + 16 >> 2] = ($1_1 | 0) <= 1 ? 1 : $1_1;
     $10($0_1, 2, $9_1, $14_1, 14);
     $11($0_1, 1050324, 5);
     break block8;
    }
    HEAP8[$0_1 + 351 | 0] = 5;
    HEAP8[$0_1 + 349 | 0] = 11;
    $10($0_1, 3, $9_1, $14_1, 20);
    $11($0_1, 1050359, 5);
    break block8;
   }
   $5_1 = HEAPU8[$6_1 + 90 | 0];
   block10 : {
    $21_1 = $19_1 >= Math_fround(295.5) & HEAPF32[$6_1 + 12 >> 2] >= Math_fround(0.0);
    block9 : {
     if (!$21_1) {
      break block9
     }
     if (($5_1 | 0) != 5) {
      if ($5_1 >>> 0 > 2) {
       break block9
      }
      if (!(($8_1 <= $15_1 ? 1 : 2) & $4_1)) {
       break block9
      }
     }
     if (!($2_1 | HEAPU8[$0_1 + 345 | 0])) {
      break block10
     }
     block11 : {
      switch ($16_1 - 1 | 0) {
      case 1:
       if ($4_1 & 8) {
        break block9
       }
       break block10;
      case 0:
       break block11;
      default:
       break block10;
      };
     }
     if ($4_1 & 8) {
      break block10
     }
    }
    $10_1 = 0;
    $4_1 = $5_1 >>> 0 > 19;
    block13 : {
     if ($4_1) {
      break block13
     }
     if (!(1 << $5_1 & 1017728)) {
      break block13
     }
     $10_1 = HEAPU16[$6_1 + 50 >> 1] <= ($20(HEAPU8[$6_1 + 91 | 0], $5_1) & 65535) >>> 0;
    }
    block15 : {
     block14 : {
      if ($4_1) {
       break block14
      }
      $16_1 = 1;
      if (!(1 << $5_1 & 1017728)) {
       break block14
      }
      if (!$10_1) {
       break block15
      }
     }
     $16_1 = ($5_1 | 0) == 23;
    }
    $23_1 = $12_1;
    $12_1 = $18_1 & 1 ? 55 : 35;
    $11_1 = 1;
    block16 : {
     if ($5_1 >>> 0 > 21) {
      break block16
     }
     $11_1 = 1;
     if (!(1 << $5_1 & 2103296)) {
      break block16
     }
     $11_1 = HEAPU16[$6_1 + 64 >> 1] + 1 | 0;
    }
    $22_1 = $11_1 & 65535;
    $4_1 = Math_imul($22_1, -11) + 111 | 0;
    $4_1 = (Math_imul($23_1, ($4_1 | 0) < ($12_1 | 0) ? $12_1 : $4_1) | 0) / 100 | 0;
    if ($10_1) {
     $4_1 = (Math_imul($4_1, 120) | 0) / 100 | 0
    }
    $5_1 = ($4_1 | 0) <= 6 ? 6 : $4_1;
    $12_1 = HEAP32[$6_1 + 16 >> 2] - $5_1 | 0;
    HEAP32[$6_1 + 16 >> 2] = ($12_1 | 0) > 0 ? $12_1 : 0;
    $4_1 = $22_1 >>> 0 > 1 ? $5_1 + HEAP32[$6_1 + 36 >> 2] | 0 : $5_1;
    HEAP16[$6_1 + 66 >> 1] = 60;
    HEAP16[$6_1 + 64 >> 1] = $11_1;
    HEAP32[$6_1 + 36 >> 2] = $4_1;
    HEAP8[$6_1 + 76 | 0] = 8;
    HEAP32[$6_1 + 40 >> 2] = $5_1;
    HEAP16[$6_1 + 58 >> 1] = 0;
    HEAPF32[$6_1 + 8 >> 2] = $13_1 * HEAPF32[$3_1 + 20 >> 2];
    block19 : {
     block21 : {
      block20 : {
       block18 : {
        block17 : {
         if (!HEAPU8[$3_1 + 38 | 0]) {
          if (!$21_1) {
           break block17
          }
          if (($12_1 | 0) <= 0) {
           break block18
          }
          HEAP16[$6_1 + 92 >> 1] = 0;
          HEAP8[$6_1 + 70 | 0] = 0;
          HEAP16[$6_1 + 50 >> 1] = 0;
          HEAP16[$6_1 + 52 >> 1] = 0;
          HEAP8[$6_1 + 90 | 0] = 11;
          HEAP16[$6_1 + 72 >> 1] = 0;
          HEAP32[$6_1 + 32 >> 2] = HEAP32[$6_1 + 32 >> 2] + 1;
          HEAP16[$6_1 + 54 >> 1] = HEAPU16[$3_1 + 32 >> 1] + ($10_1 ? 5 : 0);
          break block19;
         }
         HEAP8[$6_1 + 90 | 0] = 12;
         HEAP16[$6_1 + 92 >> 1] = 0;
         HEAP8[$6_1 + 70 | 0] = 0;
         HEAP16[$6_1 + 50 >> 1] = 0;
         HEAP16[$6_1 + 52 >> 1] = 0;
         HEAP8[$6_1 + 73 | 0] = 0;
         HEAP8[$6_1 + 96 | 0] = 0;
         HEAP32[$6_1 + 32 >> 2] = HEAP32[$6_1 + 32 >> 2] + 1;
         HEAP8[$6_1 + 72 | 0] = HEAPU8[$6_1 + 72 | 0] + 1;
         if (($12_1 | 0) <= 0) {
          break block20
         }
         $8_1 = HEAPF32[$3_1 + 24 >> 2];
         break block21;
        }
        HEAP8[$6_1 + 90 | 0] = 12;
        HEAP16[$6_1 + 92 >> 1] = 0;
        HEAP8[$6_1 + 70 | 0] = 0;
        HEAP16[$6_1 + 50 >> 1] = 0;
        HEAP16[$6_1 + 52 >> 1] = 0;
        HEAP8[$6_1 + 73 | 0] = 0;
        HEAP8[$6_1 + 96 | 0] = 0;
        HEAP32[$6_1 + 32 >> 2] = HEAP32[$6_1 + 32 >> 2] + 1;
        HEAP8[$6_1 + 72 | 0] = HEAPU8[$6_1 + 72 | 0] + 1;
        $8_1 = Math_fround(-4.599999904632568);
        if (($12_1 | 0) <= 0) {
         break block20
        }
        break block21;
       }
       HEAP8[$6_1 + 90 | 0] = 12;
       HEAP16[$6_1 + 92 >> 1] = 0;
       HEAP8[$6_1 + 70 | 0] = 0;
       HEAP16[$6_1 + 50 >> 1] = 0;
       HEAP16[$6_1 + 52 >> 1] = 0;
       HEAP8[$6_1 + 73 | 0] = 0;
       HEAP8[$6_1 + 96 | 0] = 0;
       HEAP32[$6_1 + 32 >> 2] = HEAP32[$6_1 + 32 >> 2] + 1;
       HEAP8[$6_1 + 72 | 0] = HEAPU8[$6_1 + 72 | 0] + 1;
      }
      $8_1 = HEAPF32[$3_1 + 24 >> 2];
      $8_1 = $8_1 != $8_1 ? Math_fround(-6.400000095367432) : $8_1;
      $8_1 = $8_1 < Math_fround(-6.400000095367432) ? $8_1 : Math_fround(-6.400000095367432);
     }
     HEAPF32[$6_1 + 12 >> 2] = $8_1;
    }
    $3_1 = HEAPU8[$3_1 + 39 | 0];
    $4_1 = HEAP32[$6_1 + 24 >> 2] + ($3_1 ? 9 : 5) | 0;
    $4_1 = ($4_1 | 0) > 0 ? $4_1 : 0;
    HEAP32[$6_1 + 24 >> 2] = ($4_1 | 0) >= 100 ? 100 : $4_1;
    $4_1 = HEAP32[$7_1 + 24 >> 2] + ($18_1 & 1 ? 0 : $3_1 ? 13 : 8) | 0;
    $4_1 = ($4_1 | 0) > 0 ? $4_1 : 0;
    HEAP32[$7_1 + 24 >> 2] = ($4_1 | 0) >= 100 ? 100 : $4_1;
    $23($0_1, $1_1, $2_1, $5_1);
    HEAP8[$7_1 + 93 | 0] = 1;
    block22 : {
     if (($17_1 | 0) != -1) {
      break block22
     }
     $8_1 = HEAPF32[$6_1 >> 2];
     if (($13_1 > Math_fround(0.0) ? $8_1 >= Math_fround(1034.0) : $8_1 <= Math_fround(46.0)) ^ 1) {
      break block22
     }
     if (HEAPU8[$7_1 + 90 | 0] == 10) {
      break block22
     }
     HEAPF32[$7_1 + 8 >> 2] = HEAPF32[$6_1 + 8 >> 2] * Math_fround(-.800000011920929);
    }
    if (!$1_1) {
     $1_1 = $11_1 & 65535;
     HEAP32[$0_1 + 328 >> 2] = HEAP32[$0_1 + 328 >> 2] + Math_imul($5_1, $1_1 >>> 0 >= 8 ? 8 : $1_1);
    }
    block24 : {
     block25 : {
      if (!(!HEAPU8[$0_1 + 341 | 0] & HEAPU8[$0_1 + 342 | 0] != 3)) {
       if (!($10_1 | $16_1)) {
        break block24
       }
       $1_1 = $10_1 ? 1 : 4;
       break block25;
      }
      HEAP8[$0_1 + 341 | 0] = 1;
      $1_1 = 6;
     }
     HEAP8[$7_1 + 78 | 0] = 54;
     HEAP8[$7_1 + 77 | 0] = $1_1;
    }
    $1_1 = $18_1 & 1;
    HEAP8[$0_1 + 351 | 0] = $1_1 ? 10 : $3_1 ? 7 : 2;
    HEAP8[$0_1 + 349 | 0] = ($1_1 ? 7 : $3_1 ? 8 : 5) + ($10_1 ? 3 : 0);
    block27 : {
     block26 : {
      if (!$10_1) {
       if ($1_1) {
        break block26
       }
       if (!$3_1) {
        $10($0_1, 0, $9_1, $14_1, 12);
        $1_1 = 1050329;
        break block27;
       }
       $10($0_1, 1, $9_1, $14_1, 16);
       $11($0_1, 1050066, 9);
       break block8;
      }
      $10($0_1, 6, $9_1, $14_1, 18);
      $11($0_1, $1_1 ? 1050338 : $3_1 ? 1050066 : 1050329, 9);
      $11($0_1, 1050347, 7);
      break block8;
     }
     $10($0_1, 5, $9_1, $14_1, 16);
     $1_1 = 1050338;
    }
    $11($0_1, $1_1, 9);
    break block8;
   }
   block28 : {
    if (!($18_1 & 1)) {
     $1_1 = 0;
     if (!HEAPU8[$3_1 + 39 | 0]) {
      break block28
     }
     $1_1 = ($12_1 | 0) / (($11_1 ? (HEAPU8[$7_1 + 91 | 0] == 1 ? 2 : 9) : 9) | 0) | 0;
     $1_1 = ($1_1 | 0) <= 3 ? 3 : $1_1;
     break block28;
    }
    $1_1 = ($10_1 | 0) / 500 | 0;
    $1_1 = ($1_1 | 0) <= 4 ? 4 : $1_1;
   }
   HEAP8[$6_1 + 90 | 0] = 5;
   HEAP16[$6_1 + 92 >> 1] = 0;
   HEAP8[$6_1 + 70 | 0] = 0;
   HEAP16[$6_1 + 50 >> 1] = 0;
   HEAP8[$6_1 + 73 | 0] = 0;
   HEAP16[$6_1 + 52 >> 1] = HEAPU16[$3_1 + 34 >> 1];
   HEAP32[$6_1 + 32 >> 2] = HEAP32[$6_1 + 32 >> 2] + 1;
   HEAP8[$6_1 + 97 | 0] = $4_1 >>> 3 & 1;
   $1_1 = HEAP32[$6_1 + 16 >> 2] - $1_1 | 0;
   HEAP32[$6_1 + 16 >> 2] = ($1_1 | 0) <= 1 ? 1 : $1_1;
   $15_1 = Math_fround($13_1 * Math_fround(Math_fround(HEAPF32[$3_1 + 20 >> 2] * Math_fround(.699999988079071)) + Math_fround(1.2000000476837158)));
   HEAPF32[$6_1 + 8 >> 2] = $15_1;
   $1_1 = HEAP32[$6_1 + 24 >> 2] + 4 | 0;
   $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
   HEAP32[$6_1 + 24 >> 2] = ($1_1 | 0) >= 100 ? 100 : $1_1;
   if (!HEAPU8[$6_1 + 69 | 0]) {
    $1_1 = HEAP32[$6_1 + 28 >> 2] + 16 | 0;
    $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
    HEAP32[$6_1 + 28 >> 2] = ($1_1 | 0) >= 1e3 ? 1e3 : $1_1;
   }
   $1_1 = HEAP32[$7_1 + 24 >> 2] + 4 | 0;
   $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
   HEAP32[$7_1 + 24 >> 2] = ($1_1 | 0) >= 100 ? 100 : $1_1;
   if (!$11_1) {
    $1_1 = HEAP32[$7_1 + 28 >> 2] + 10 | 0;
    $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
    HEAP32[$7_1 + 28 >> 2] = ($1_1 | 0) >= 1e3 ? 1e3 : $1_1;
   }
   block29 : {
    if (($17_1 | 0) != -1) {
     break block29
    }
    if (($13_1 > Math_fround(0.0) ? $8_1 >= Math_fround(1034.0) : $8_1 <= Math_fround(46.0)) ^ 1) {
     break block29
    }
    if (HEAPU8[$7_1 + 90 | 0] == 10) {
     break block29
    }
    HEAPF32[$7_1 + 8 >> 2] = $15_1 * Math_fround(-.800000011920929);
   }
   HEAP8[$0_1 + 351 | 0] = 2;
   HEAP8[$0_1 + 349 | 0] = HEAPU8[$3_1 + 39 | 0] ? 6 : 4;
   $10($0_1, 2, $9_1, $14_1, 12);
   $11($0_1, 1050354, 5);
  }
  return ($20_1 | 0) != 0;
 }
 
 function $31($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $4_1 = HEAP32[$0_1 >> 2];
  $6_1 = HEAP32[$0_1 + 8 >> 2];
  if (($4_1 | 0) == ($6_1 | 0)) {
   $6($0_1, $6_1, 1);
   $4_1 = HEAP32[$0_1 >> 2];
  }
  $3_1 = $6_1 + 1 | 0;
  HEAP32[$0_1 + 8 >> 2] = $3_1;
  $5_1 = HEAP32[$0_1 + 4 >> 2];
  HEAP8[$6_1 + $5_1 | 0] = 34;
  if ($4_1 - $3_1 >>> 0 < $2_1 >>> 0) {
   $6($0_1, $3_1, $2_1);
   $4_1 = HEAP32[$0_1 >> 2];
   $5_1 = HEAP32[$0_1 + 4 >> 2];
   $3_1 = HEAP32[$0_1 + 8 >> 2];
  }
  if ($2_1) {
   $99($3_1 + $5_1 | 0, $1_1, $2_1)
  }
  $2_1 = $2_1 + $3_1 | 0;
  HEAP32[$0_1 + 8 >> 2] = $2_1;
  if ($4_1 - $2_1 >>> 0 <= 1) {
   $6($0_1, $2_1, 2);
   $5_1 = HEAP32[$0_1 + 4 >> 2];
   $2_1 = HEAP32[$0_1 + 8 >> 2];
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + 2;
  $0_1 = $2_1 + $5_1 | 0;
  HEAP8[$0_1 | 0] = 34;
  HEAP8[$0_1 + 1 | 0] = 58;
 }
 
 function $32($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = Math_fround(0);
  $4_1 = global$0 - 32 | 0;
  global$0 = $4_1;
  $31($0_1, $1_1, $2_1);
  $3_1 = Math_fround($3_1 * Math_fround(10.0));
  $3_1 = Math_fround($3_1 + (wasm2js_scratch_store_i32(2, (wasm2js_scratch_store_f32($3_1), wasm2js_scratch_load_i32(2)) & -2147483648 | 1056964607), wasm2js_scratch_load_f32()));
  $2_1 = (wasm2js_scratch_store_f32($3_1), wasm2js_scratch_load_i32(2));
  $1_1 = $2_1 >>> 23 & 255;
  if ($1_1 >>> 0 <= 149) {
   $3_1 = (wasm2js_scratch_store_i32(2, $2_1 & ($1_1 >>> 0 < 127 ? -2147483648 : -8388608 >> $1_1 - 127)), wasm2js_scratch_load_f32())
  }
  $8_1 = Math_fround(Math_abs($3_1));
  if ($8_1 < Math_fround(9223372036854775808.0)) {
   $2_1 = ~~$3_1 >>> 0;
   if ($8_1 >= Math_fround(1.0)) {
    if ($3_1 > Math_fround(0.0)) {
     $3_1 = Math_fround(Math_min(Math_fround(Math_floor(Math_fround($3_1 * Math_fround(2.3283064365386963e-10)))), Math_fround(4294967296.0)))
    } else {
     $3_1 = Math_fround(Math_ceil(Math_fround(Math_fround($3_1 - Math_fround(~~$3_1 >>> 0 >>> 0)) * Math_fround(2.3283064365386963e-10))))
    }
    $5_1 = ~~$3_1 >>> 0;
   } else {
    $5_1 = 0
   }
  } else {
   $2_1 = 0;
   $5_1 = -2147483648;
  }
  if (($5_1 | 0) < 0) {
   $1_1 = HEAP32[$0_1 + 8 >> 2];
   if (($1_1 | 0) == HEAP32[$0_1 >> 2]) {
    $6($0_1, $1_1, 1)
   }
   HEAP32[$0_1 + 8 >> 2] = $1_1 + 1;
   HEAP8[$1_1 + HEAP32[$0_1 + 4 >> 2] | 0] = 45;
  }
  $1_1 = $5_1 >> 31;
  $6_1 = $2_1 ^ $1_1;
  $2_1 = $6_1 - $1_1 | 0;
  $6_1 = ($1_1 ^ $5_1) - (($1_1 >>> 0 > $6_1 >>> 0) + $1_1 | 0) | 0;
  $5_1 = $6_1;
  $1_1 = $5_1 >> 31;
  $7_1 = $1_1 ^ $2_1;
  $7_1 = $1_1 ^ _ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E($7_1 - $1_1 | 0, ($1_1 ^ $5_1) - (($1_1 >>> 0 > $7_1 >>> 0) + $1_1 | 0) | 0, 10);
  $5_1 = $7_1 - $1_1 | 0;
  i64toi32_i32$HIGH_BITS = (i64toi32_i32$HIGH_BITS ^ $1_1) - (($1_1 >>> 0 > $7_1 >>> 0) + $1_1 | 0) | 0;
  HEAP32[$4_1 >> 2] = $5_1;
  $1_1 = i64toi32_i32$HIGH_BITS;
  HEAP32[$4_1 + 4 >> 2] = $1_1;
  $1_1 = _ZN17compiler_builtins3int3mul3Mul3mul17h070e9a1c69faec5bE($5_1, $1_1, 10);
  HEAP32[$4_1 + 8 >> 2] = $2_1 - $1_1;
  HEAP32[$4_1 + 12 >> 2] = $6_1 - (i64toi32_i32$HIGH_BITS + ($1_1 >>> 0 > $2_1 >>> 0) | 0);
  HEAP32[$4_1 + 28 >> 2] = 3;
  HEAP32[$4_1 + 20 >> 2] = 3;
  HEAP32[$4_1 + 24 >> 2] = $4_1 + 8;
  HEAP32[$4_1 + 16 >> 2] = $4_1;
  $85($0_1, 1050996, 1048576, $4_1 + 16 | 0);
  $1_1 = HEAP32[$0_1 + 8 >> 2];
  if (($1_1 | 0) == HEAP32[$0_1 >> 2]) {
   $6($0_1, $1_1, 1)
  }
  HEAP32[$0_1 + 8 >> 2] = $1_1 + 1;
  HEAP8[$1_1 + HEAP32[$0_1 + 4 >> 2] | 0] = 44;
  global$0 = $4_1 + 32 | 0;
 }
 
 function $33($0_1, $1_1, $2_1) {
  var $3_1 = 0;
  $3_1 = HEAP32[$0_1 + 8 >> 2];
  if (HEAP32[$0_1 >> 2] - $3_1 >>> 0 < $2_1 >>> 0) {
   $6($0_1, $3_1, $2_1);
   $3_1 = HEAP32[$0_1 + 8 >> 2];
  }
  if ($2_1) {
   $99(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1)
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
 }
 
 function $34($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0;
  $5_1 = global$0 - 16 | 0;
  global$0 = $5_1;
  HEAP32[$5_1 >> 2] = $3_1;
  HEAP32[$5_1 + 4 >> 2] = $4_1;
  $31($0_1, $1_1, $2_1);
  HEAP32[$5_1 + 12 >> 2] = 3;
  HEAP32[$5_1 + 8 >> 2] = $5_1;
  $85($0_1, 1050996, 1048754, $5_1 + 8 | 0);
  $1_1 = HEAP32[$0_1 + 8 >> 2];
  if (($1_1 | 0) == HEAP32[$0_1 >> 2]) {
   $6($0_1, $1_1, 1)
  }
  HEAP32[$0_1 + 8 >> 2] = $1_1 + 1;
  HEAP8[$1_1 + HEAP32[$0_1 + 4 >> 2] | 0] = 44;
  global$0 = $5_1 + 16 | 0;
 }
 
 function $35($0_1, $1_1, $2_1, $3_1, $4_1) {
  $31($0_1, $1_1, $2_1);
  $36($0_1, $3_1, $4_1);
  $1_1 = HEAP32[$0_1 + 8 >> 2];
  if (($1_1 | 0) == HEAP32[$0_1 >> 2]) {
   $6($0_1, $1_1, 1)
  }
  HEAP32[$0_1 + 8 >> 2] = $1_1 + 1;
  HEAP8[$1_1 + HEAP32[$0_1 + 4 >> 2] | 0] = 44;
 }
 
 function $36($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0;
  $4_1 = HEAP32[$0_1 + 8 >> 2];
  if (($4_1 | 0) == HEAP32[$0_1 >> 2]) {
   $6($0_1, $4_1, 1)
  }
  $3_1 = $4_1 + 1 | 0;
  HEAP32[$0_1 + 8 >> 2] = $3_1;
  $6_1 = HEAP32[$0_1 + 4 >> 2];
  HEAP8[$4_1 + $6_1 | 0] = 34;
  if ($2_1) {
   $10_1 = $1_1 + $2_1 | 0;
   while (1) {
    $2_1 = HEAP8[$1_1 | 0];
    block : {
     if (($2_1 | 0) >= 0) {
      $2_1 = $2_1 & 255;
      $1_1 = $1_1 + 1 | 0;
      break block;
     }
     $5_1 = HEAPU8[$1_1 + 1 | 0] & 63;
     $4_1 = $2_1 & 31;
     if ($2_1 >>> 0 <= 4294967263) {
      $2_1 = $5_1 | $4_1 << 6;
      $1_1 = $1_1 + 2 | 0;
      break block;
     }
     $5_1 = HEAPU8[$1_1 + 2 | 0] & 63 | $5_1 << 6;
     if ($2_1 >>> 0 < 4294967280) {
      $2_1 = $5_1 | $4_1 << 12;
      $1_1 = $1_1 + 3 | 0;
      break block;
     }
     $2_1 = $4_1 << 18 & 1835008 | (HEAPU8[$1_1 + 3 | 0] & 63 | $5_1 << 6);
     $1_1 = $1_1 + 4 | 0;
    }
    block6 : {
     block4 : {
      block3 : {
       block5 : {
        block1 : {
         if (($2_1 | 0) != 34) {
          if (($2_1 | 0) == 92) {
           break block1
          }
          $7_1 = $2_1 >>> 0 < 128;
          $4_1 = 1;
          block2 : {
           if ($7_1) {
            break block2
           }
           $4_1 = 2;
           if ($2_1 >>> 0 < 2048) {
            break block2
           }
           $4_1 = $2_1 >>> 0 < 65536 ? 3 : 4;
          }
          if ($4_1 >>> 0 > HEAP32[$0_1 >> 2] - $3_1 >>> 0) {
           $6($0_1, $3_1, $4_1)
          }
          $6_1 = HEAP32[$0_1 + 4 >> 2];
          $5_1 = $6_1 + $3_1 | 0;
          if ($7_1) {
           break block3
          }
          $7_1 = $2_1 & 63 | -128;
          $8_1 = $2_1 >>> 6 | 0;
          if ($2_1 >>> 0 < 2048) {
           HEAP8[$5_1 + 1 | 0] = $7_1;
           HEAP8[$5_1 | 0] = $8_1 | 192;
           break block4;
          }
          $9_1 = $2_1 >>> 12 | 0;
          $8_1 = $8_1 & 63 | -128;
          if ($2_1 >>> 0 <= 65535) {
           HEAP8[$5_1 + 2 | 0] = $7_1;
           HEAP8[$5_1 + 1 | 0] = $8_1;
           HEAP8[$5_1 | 0] = $9_1 | 224;
           break block4;
          }
          HEAP8[$5_1 + 3 | 0] = $7_1;
          HEAP8[$5_1 + 2 | 0] = $8_1;
          HEAP8[$5_1 + 1 | 0] = $9_1 & 63 | -128;
          HEAP8[$5_1 | 0] = $2_1 >>> 18 | -16;
          break block4;
         }
         if (HEAP32[$0_1 >> 2] - $3_1 >>> 0 <= 1) {
          $6($0_1, $3_1, 2);
          $6_1 = HEAP32[$0_1 + 4 >> 2];
          $3_1 = HEAP32[$0_1 + 8 >> 2];
         }
         $2_1 = $3_1 + $6_1 | 0;
         HEAP8[$2_1 | 0] = 92;
         HEAP8[$2_1 + 1 | 0] = 34;
         break block5;
        }
        if (HEAP32[$0_1 >> 2] - $3_1 >>> 0 <= 1) {
         $6($0_1, $3_1, 2);
         $3_1 = HEAP32[$0_1 + 8 >> 2];
        }
        $6_1 = HEAP32[$0_1 + 4 >> 2];
        $2_1 = $6_1 + $3_1 | 0;
        HEAP8[$2_1 | 0] = 92;
        HEAP8[$2_1 + 1 | 0] = 92;
       }
       $3_1 = $3_1 + 2 | 0;
       break block6;
      }
      HEAP8[$5_1 | 0] = $2_1;
     }
     $3_1 = $3_1 + $4_1 | 0;
    }
    HEAP32[$0_1 + 8 >> 2] = $3_1;
    if (($1_1 | 0) != ($10_1 | 0)) {
     continue
    }
    break;
   };
  }
  if (HEAP32[$0_1 >> 2] == ($3_1 | 0)) {
   $6($0_1, $3_1, 1)
  }
  HEAP32[$0_1 + 8 >> 2] = $3_1 + 1;
  HEAP8[HEAP32[$0_1 + 4 >> 2] + $3_1 | 0] = 34;
 }
 
 function $37($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $5_1 = HEAP32[$0_1 + 8 >> 2];
  $3_1 = 1;
  block : {
   if ($1_1 >>> 0 < 128) {
    break block
   }
   $3_1 = 2;
   if ($1_1 >>> 0 < 2048) {
    break block
   }
   $3_1 = $1_1 >>> 0 < 65536 ? 3 : 4;
  }
  if ($3_1 >>> 0 > HEAP32[$0_1 >> 2] - $5_1 >>> 0) {
   $6($0_1, $5_1, $3_1)
  }
  $2_1 = HEAP32[$0_1 + 4 >> 2] + $5_1 | 0;
  block1 : {
   if ($1_1 >>> 0 >= 128) {
    $6_1 = $1_1 & 63 | -128;
    $4_1 = $1_1 >>> 6 | 0;
    if ($1_1 >>> 0 < 2048) {
     HEAP8[$2_1 + 1 | 0] = $6_1;
     HEAP8[$2_1 | 0] = $4_1 | 192;
     break block1;
    }
    $7_1 = $1_1 >>> 12 | 0;
    $4_1 = $4_1 & 63 | -128;
    if ($1_1 >>> 0 <= 65535) {
     HEAP8[$2_1 + 2 | 0] = $6_1;
     HEAP8[$2_1 + 1 | 0] = $4_1;
     HEAP8[$2_1 | 0] = $7_1 | 224;
     break block1;
    }
    HEAP8[$2_1 + 3 | 0] = $6_1;
    HEAP8[$2_1 + 2 | 0] = $4_1;
    HEAP8[$2_1 + 1 | 0] = $7_1 & 63 | -128;
    HEAP8[$2_1 | 0] = $1_1 >>> 18 | -16;
    break block1;
   }
   HEAP8[$2_1 | 0] = $1_1;
  }
  HEAP32[$0_1 + 8 >> 2] = $5_1 + $3_1;
  return 0;
 }
 
 function $38($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0;
  $3_1 = HEAP32[$0_1 + 8 >> 2];
  block1 : {
   block : {
    if (HEAP32[$0_1 >> 2] - $3_1 >>> 0 < $2_1 >>> 0) {
     $6($0_1, $3_1, $2_1);
     $3_1 = HEAP32[$0_1 + 8 >> 2];
     break block;
    }
    if (!$2_1) {
     break block1
    }
   }
   if (!$2_1) {
    break block1
   }
   $99(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1);
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
  return 0;
 }
 
 function $39($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  if (HEAPU8[1052488] != 1) {
   block6 : {
    block2 : {
     block1 : {
      block : {
       if (!$0_1) {
        break block
       }
       $1_1 = HEAP32[$0_1 >> 2];
       HEAP32[$0_1 >> 2] = 0;
       if (!($1_1 & 1)) {
        break block
       }
       $6_1 = HEAP32[$0_1 + 28 >> 2];
       $3_1 = HEAP32[$0_1 + 24 >> 2];
       $4_1 = HEAP32[$0_1 + 20 >> 2];
       $7_1 = HEAP32[$0_1 + 16 >> 2];
       $5_1 = HEAP32[$0_1 + 12 >> 2];
       $8_1 = HEAP32[$0_1 + 8 >> 2];
       $1_1 = HEAP32[$0_1 + 4 >> 2];
       break block1;
      }
      $4_1 = 4096;
      $3_1 = $53(4096, 1);
      if (!$3_1) {
       break block2
      }
      $5_1 = 4;
      $1_1 = 0;
     }
     block5 : {
      switch (HEAPU8[1052488] - 1 | 0) {
      case 1:
       $83(1049272, 125, 1049336);
       wasm2js_trap();
      case 0:
       HEAP8[1052488] = 2;
       $2_1 = HEAP32[263118];
       if ($2_1) {
        $0_1 = HEAP32[263117];
        while (1) {
         if (HEAP32[$0_1 >> 2] != -1) {
          $0($0_1)
         }
         $0_1 = $0_1 + 356 | 0;
         $2_1 = $2_1 - 1 | 0;
         if ($2_1) {
          continue
         }
         break;
        };
       }
       $4(1052464, 4, 356);
       $4(1052476, 1, 1);
       break;
      default:
       break block5;
      };
     }
     HEAP8[1052488] = 1;
     HEAP32[263121] = $6_1;
     HEAP32[263120] = $3_1;
     HEAP32[263119] = $4_1;
     HEAP32[263118] = $7_1;
     HEAP32[263117] = $5_1;
     HEAP32[263116] = $8_1;
     HEAP32[263115] = $1_1;
     break block6;
    }
    $76(1, 4096);
    wasm2js_trap();
   }
  }
  return 1052460;
 }
 
 function $40($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $85($0_1, 1050996, $1_1, $2_1) | 0;
 }
 
 function $41($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0;
  $10_1 = global$0 - 368 | 0;
  global$0 = $10_1;
  $2_1 = $10_1 + 12 | 0;
  $7_1 = (($0_1 >>> 16 & 255) >>> 0) % 7 | 0;
  $4_1 = $0_1 >>> 24 | 0;
  $5_1 = $4_1 >>> 0 >= 3 ? 3 : $4_1;
  $6_1 = $1_1 >>> 8 | 0;
  $17_1 = $1_1 >>> 16 | 0;
  $4_1 = global$0 - 80 | 0;
  global$0 = $4_1;
  $8_1 = (($0_1 >>> 8 & 255) >>> 0) % 7 | 0;
  $9_1 = HEAP32[($8_1 << 2) + 1051196 >> 2];
  $11_1 = (($0_1 & 255) >>> 0) % 7 | 0;
  $13_1 = HEAP32[($11_1 << 2) + 1051196 >> 2];
  block3 : {
   block2 : {
    block1 : {
     block : {
      $14_1 = $53(288, 4);
      if ($14_1) {
       $15_1 = $53(288, 4);
       if (!$15_1) {
        break block
       }
       $3_1 = 1;
       $12_1 = ($5_1 & 255) == 3;
       if (!$12_1) {
        $16_1 = 7;
        $3_1 = $53(7, 1);
        if (!$3_1) {
         break block1
        }
        $0_1 = HEAPU8[1050048] | HEAPU8[1050049] << 8 | (HEAPU8[1050050] << 16 | HEAPU8[1050051] << 24);
        HEAP8[$3_1 + 3 | 0] = $0_1;
        HEAP8[$3_1 + 4 | 0] = $0_1 >>> 8;
        HEAP8[$3_1 + 5 | 0] = $0_1 >>> 16;
        HEAP8[$3_1 + 6 | 0] = $0_1 >>> 24;
        $0_1 = HEAPU8[1050045] | HEAPU8[1050046] << 8 | (HEAPU8[1050047] << 16 | HEAPU8[1050048] << 24);
        HEAP8[$3_1 | 0] = $0_1;
        HEAP8[$3_1 + 1 | 0] = $0_1 >>> 8;
        HEAP8[$3_1 + 2 | 0] = $0_1 >>> 16;
        HEAP8[$3_1 + 3 | 0] = $0_1 >>> 24;
       }
       $0_1 = $4_1;
       HEAP32[$0_1 + 48 >> 2] = 0;
       HEAP32[$0_1 + 52 >> 2] = 0;
       HEAP32[$0_1 + 56 >> 2] = 0;
       HEAP32[$0_1 + 60 >> 2] = 0;
       HEAP32[$0_1 + 64 >> 2] = 0;
       HEAP32[$0_1 + 68 >> 2] = 0;
       HEAP32[$0_1 + 72 >> 2] = 0;
       HEAP32[$0_1 + 40 >> 2] = 0;
       HEAP16[$0_1 + 44 >> 1] = 0;
       HEAP32[$0_1 + 8 >> 2] = 0;
       HEAP32[$0_1 + 12 >> 2] = 0;
       HEAP32[$0_1 + 16 >> 2] = 0;
       HEAP32[$0_1 + 20 >> 2] = 0;
       HEAP32[$0_1 + 24 >> 2] = 0;
       HEAP32[$0_1 + 28 >> 2] = 0;
       HEAP32[$0_1 + 32 >> 2] = 0;
       HEAP32[$0_1 >> 2] = 0;
       HEAP16[$0_1 + 4 >> 1] = 0;
       $4_1 = $53(128, 4);
       if (!$4_1) {
        break block2
       }
       $1_1 = $1_1 & 255;
       $1_1 = $1_1 >>> 0 >= 2 ? 2 : $1_1;
       $6_1 = $6_1 & 255;
       $6_1 = ($1_1 << 1) + (($6_1 >>> 0 >= 16 ? 16 : $6_1) >>> 1 | 0) | 0;
       HEAP8[$2_1 + 346 | 0] = $6_1 >>> 0 >= 8 ? 8 : $6_1;
       HEAP8[$2_1 + 345 | 0] = $1_1;
       HEAP8[$2_1 + 344 | 0] = $7_1;
       HEAP8[$2_1 + 342 | 0] = $5_1;
       HEAP8[$2_1 + 347 | 0] = 0;
       HEAP8[$2_1 + 338 | 0] = 0;
       HEAP32[$2_1 + 140 >> 2] = $13_1;
       HEAP32[$2_1 + 136 >> 2] = $13_1;
       HEAP32[$2_1 + 128 >> 2] = 0;
       HEAP32[$2_1 + 132 >> 2] = 0;
       HEAP32[$2_1 + 120 >> 2] = 1137836032;
       HEAP32[$2_1 + 124 >> 2] = 1133772800;
       $100($2_1 + 144 | 0);
       HEAP8[$2_1 + 189 | 0] = 0;
       HEAP8[$2_1 + 190 | 0] = 0;
       HEAP8[$2_1 + 191 | 0] = 0;
       HEAP8[$2_1 + 192 | 0] = 0;
       HEAP8[$2_1 + 193 | 0] = 0;
       HEAP8[$2_1 + 194 | 0] = 0;
       HEAP8[$2_1 + 195 | 0] = 0;
       HEAP8[$2_1 + 196 | 0] = 0;
       HEAP8[$2_1 + 188 | 0] = 1;
       HEAP8[$2_1 + 197 | 0] = 0;
       HEAP8[$2_1 + 198 | 0] = 0;
       HEAP8[$2_1 + 199 | 0] = 0;
       HEAP8[$2_1 + 200 | 0] = 0;
       HEAP8[$2_1 + 201 | 0] = 0;
       HEAP8[$2_1 + 202 | 0] = 0;
       HEAP8[$2_1 + 203 | 0] = 0;
       HEAP8[$2_1 + 204 | 0] = 0;
       HEAP8[$2_1 + 203 | 0] = 0;
       HEAP8[$2_1 + 204 | 0] = 0;
       HEAP8[$2_1 + 205 | 0] = 0;
       HEAP8[$2_1 + 206 | 0] = 0;
       HEAP8[$2_1 + 207 | 0] = 0;
       HEAP8[$2_1 + 208 | 0] = 0;
       HEAP8[$2_1 + 209 | 0] = 0;
       HEAP8[$2_1 + 210 | 0] = 0;
       HEAP32[$2_1 + 212 >> 2] = 0;
       HEAP8[$2_1 + 211 | 0] = $11_1;
       HEAP16[$2_1 + 216 >> 1] = 0;
       HEAP32[$2_1 + 240 >> 2] = $9_1;
       HEAP32[$2_1 + 236 >> 2] = $9_1;
       HEAP32[$2_1 + 228 >> 2] = 0;
       HEAP32[$2_1 + 232 >> 2] = 0;
       HEAP32[$2_1 + 220 >> 2] = 1143275520;
       HEAP32[$2_1 + 224 >> 2] = 1133772800;
       $100($2_1 + 244 | 0);
       HEAP8[$2_1 + 289 | 0] = 0;
       HEAP8[$2_1 + 290 | 0] = 0;
       HEAP8[$2_1 + 291 | 0] = 0;
       HEAP8[$2_1 + 292 | 0] = 0;
       HEAP8[$2_1 + 293 | 0] = 0;
       HEAP8[$2_1 + 294 | 0] = 0;
       HEAP8[$2_1 + 295 | 0] = 0;
       HEAP8[$2_1 + 296 | 0] = 0;
       HEAP8[$2_1 + 288 | 0] = 255;
       HEAP8[$2_1 + 297 | 0] = 0;
       HEAP8[$2_1 + 298 | 0] = 0;
       HEAP8[$2_1 + 299 | 0] = 0;
       HEAP8[$2_1 + 300 | 0] = 0;
       HEAP8[$2_1 + 301 | 0] = 0;
       HEAP8[$2_1 + 302 | 0] = 0;
       HEAP8[$2_1 + 303 | 0] = 0;
       HEAP8[$2_1 + 304 | 0] = 0;
       HEAP8[$2_1 + 303 | 0] = 0;
       HEAP8[$2_1 + 304 | 0] = 0;
       HEAP8[$2_1 + 305 | 0] = 0;
       HEAP8[$2_1 + 306 | 0] = 0;
       HEAP8[$2_1 + 307 | 0] = 0;
       HEAP8[$2_1 + 308 | 0] = 0;
       HEAP8[$2_1 + 309 | 0] = 0;
       HEAP8[$2_1 + 310 | 0] = 0;
       HEAP32[$2_1 + 312 >> 2] = 0;
       HEAP8[$2_1 + 311 | 0] = $8_1;
       HEAP16[$2_1 + 316 >> 1] = 0;
       HEAP8[$2_1 + 343 | 0] = $12_1;
       HEAP32[$2_1 + 20 >> 2] = 0;
       HEAP32[$2_1 + 16 >> 2] = $15_1;
       HEAP32[$2_1 + 8 >> 2] = 0;
       HEAP32[$2_1 + 12 >> 2] = 24;
       HEAP32[$2_1 + 4 >> 2] = $14_1;
       HEAP32[$2_1 >> 2] = 8;
       HEAP8[$2_1 + 348 | 0] = 1;
       HEAP16[$2_1 + 336 >> 1] = $12_1 ? 0 : 112;
       HEAP8[$2_1 + 341 | 0] = 0;
       HEAP32[$2_1 + 320 >> 2] = 5940;
       HEAP32[$2_1 + 324 >> 2] = 0;
       HEAP8[$2_1 + 349 | 0] = 0;
       HEAP8[$2_1 + 350 | 0] = 0;
       HEAP8[$2_1 + 351 | 0] = 0;
       HEAP8[$2_1 + 352 | 0] = 0;
       HEAP8[$2_1 + 353 | 0] = 0;
       HEAP8[$2_1 + 354 | 0] = 255;
       HEAP32[$2_1 + 32 >> 2] = $16_1;
       HEAP32[$2_1 + 28 >> 2] = $3_1;
       HEAP32[$2_1 + 24 >> 2] = $16_1;
       HEAP32[$2_1 + 328 >> 2] = 0;
       HEAP16[$2_1 + 76 >> 1] = 20;
       $1_1 = HEAP32[$0_1 + 52 >> 2];
       $3_1 = HEAP32[$0_1 + 48 >> 2];
       HEAP32[$2_1 + 48 >> 2] = $3_1;
       HEAP32[$2_1 + 52 >> 2] = $1_1;
       $1_1 = HEAP32[$0_1 + 60 >> 2];
       $3_1 = HEAP32[$0_1 + 56 >> 2];
       HEAP32[$2_1 + 56 >> 2] = $3_1;
       HEAP32[$2_1 + 60 >> 2] = $1_1;
       $1_1 = HEAP32[$0_1 + 68 >> 2];
       $3_1 = HEAP32[$0_1 + 64 >> 2];
       HEAP32[$2_1 + 64 >> 2] = $3_1;
       HEAP32[$2_1 + 68 >> 2] = $1_1;
       HEAP32[$2_1 + 72 >> 2] = HEAP32[$0_1 + 72 >> 2];
       $1_1 = HEAP32[$0_1 + 40 >> 2];
       HEAP16[$2_1 + 78 >> 1] = $1_1;
       HEAP16[$2_1 + 80 >> 1] = $1_1 >>> 16;
       HEAP16[$2_1 + 82 >> 1] = HEAPU16[$0_1 + 44 >> 1];
       $1_1 = Math_imul($17_1, -1640531535) ^ (($8_1 << 4 & 240 | ($11_1 & 143) << 8 | -1046122495) ^ $7_1);
       HEAP32[$2_1 + 332 >> 2] = $1_1 >>> 0 <= 1 ? 1 : $1_1;
       HEAP16[$2_1 + 112 >> 1] = 20;
       HEAP32[$2_1 + 44 >> 2] = 0;
       HEAP32[$2_1 + 40 >> 2] = $4_1;
       HEAP32[$2_1 + 36 >> 2] = 16;
       HEAP32[$2_1 + 108 >> 2] = HEAP32[$0_1 + 32 >> 2];
       $1_1 = HEAP32[$0_1 + 28 >> 2];
       $4_1 = HEAP32[$0_1 + 24 >> 2];
       HEAP32[$2_1 + 100 >> 2] = $4_1;
       HEAP32[$2_1 + 104 >> 2] = $1_1;
       $1_1 = HEAP32[$0_1 + 20 >> 2];
       $4_1 = HEAP32[$0_1 + 16 >> 2];
       HEAP32[$2_1 + 92 >> 2] = $4_1;
       HEAP32[$2_1 + 96 >> 2] = $1_1;
       $1_1 = HEAP32[$0_1 + 12 >> 2];
       $4_1 = HEAP32[$0_1 + 8 >> 2];
       HEAP32[$2_1 + 84 >> 2] = $4_1;
       HEAP32[$2_1 + 88 >> 2] = $1_1;
       $1_1 = HEAP32[$0_1 >> 2];
       HEAP16[$2_1 + 114 >> 1] = $1_1;
       HEAP16[$2_1 + 116 >> 1] = $1_1 >>> 16;
       HEAP16[$2_1 + 118 >> 1] = HEAPU16[$0_1 + 4 >> 1];
       if (($5_1 & 255) == 3) {
        HEAP32[$2_1 + 144 >> 2] = 100;
        HEAP32[$2_1 + 148 >> 2] = 1e3;
       }
       global$0 = $0_1 + 80 | 0;
       break block3;
      }
      $76(4, 288);
      wasm2js_trap();
     }
     $76(4, 288);
     wasm2js_trap();
    }
    $76(1, 7);
    wasm2js_trap();
   }
   $76(4, 128);
   wasm2js_trap();
  }
  $3_1 = 0;
  $0_1 = 0;
  block6 : {
   $4_1 = FUNCTION_TABLE[HEAP32[262375]](0) | 0;
   if ($4_1) {
    if (!HEAP32[$4_1 >> 2]) {
     HEAP32[$4_1 >> 2] = -1;
     $7_1 = $4_1 + 4 | 0;
     $5_1 = HEAP32[$4_1 + 12 >> 2];
     $8_1 = Math_imul($5_1, 356);
     $1_1 = HEAP32[$4_1 + 8 >> 2];
     block5 : {
      block4 : {
       while (1) {
        if (($3_1 | 0) == ($8_1 | 0)) {
         break block4
        }
        $9_1 = $1_1 + $3_1 | 0;
        $3_1 = $3_1 + 356 | 0;
        $0_1 = $0_1 + 1 | 0;
        if (HEAP32[$9_1 >> 2] != -1) {
         continue
        }
        break;
       };
       $99(($1_1 + $3_1 | 0) - 356 | 0, $2_1, 356);
       break block5;
      }
      $3_1 = HEAP32[$7_1 >> 2];
      if (($3_1 | 0) == ($5_1 | 0)) {
       $0_1 = global$0 - 16 | 0;
       global$0 = $0_1;
       $7($0_1 + 8 | 0, $7_1, $3_1, 1, 4, 356);
       $1_1 = HEAP32[$0_1 + 8 >> 2];
       if (($1_1 | 0) != -1) {
        $76($1_1, HEAP32[$0_1 + 12 >> 2]);
        wasm2js_trap();
       }
       global$0 = $0_1 + 16 | 0;
       $1_1 = HEAP32[$4_1 + 8 >> 2];
      }
      $99(Math_imul($5_1, 356) + $1_1 | 0, $2_1, 356);
      $0_1 = $5_1 + 1 | 0;
      HEAP32[$4_1 + 12 >> 2] = $0_1;
     }
     HEAP32[$4_1 >> 2] = HEAP32[$4_1 >> 2] + 1;
     break block6;
    }
    $92(1049436);
    wasm2js_trap();
   }
   $0($2_1);
   $60();
   wasm2js_trap();
  }
  global$0 = $10_1 + 368 | 0;
  return $0_1 | 0;
 }
 
 function $42($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 + 12 >> 2] = $0_1;
  if ($0_1) {
   block : {
    $1_1 = $2_1 + 12 | 0;
    $0_1 = FUNCTION_TABLE[HEAP32[262375]](0) | 0;
    if ($0_1) {
     if (!HEAP32[$0_1 >> 2]) {
      HEAP32[$0_1 >> 2] = -1;
      $1_1 = HEAP32[$1_1 >> 2] - 1 | 0;
      if ($1_1 >>> 0 < HEAPU32[$0_1 + 12 >> 2]) {
       $1_1 = HEAP32[$0_1 + 8 >> 2] + Math_imul($1_1, 356) | 0;
       if (HEAP32[$1_1 >> 2] != -1) {
        $0($1_1)
       }
       HEAP32[$1_1 >> 2] = -1;
       $1_1 = HEAP32[$0_1 >> 2] + 1 | 0;
      } else {
       $1_1 = 0
      }
      HEAP32[$0_1 >> 2] = $1_1;
      break block;
     }
     $92(1049356);
     wasm2js_trap();
    }
    $60();
    wasm2js_trap();
   }
  }
  global$0 = $2_1 + 16 | 0;
 }
 
 function $43() {
  var $0_1 = 0;
  block : {
   $0_1 = FUNCTION_TABLE[HEAP32[262375]](0) | 0;
   if ($0_1) {
    if (HEAPU32[$0_1 >> 2] < 2147483647) {
     break block
    }
    $94(1049372);
    wasm2js_trap();
   }
   $60();
   wasm2js_trap();
  }
  return HEAP32[$0_1 + 20 >> 2];
 }
 
 function $44($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  HEAP32[$3_1 + 12 >> 2] = $1_1;
  HEAP32[$3_1 + 8 >> 2] = $0_1;
  if ($0_1) {
   block1 : {
    $2_1 = $3_1 + 8 | 0;
    $4_1 = $3_1 + 12 | 0;
    $1_1 = 0;
    $0_1 = FUNCTION_TABLE[HEAP32[262375]](0) | 0;
    if ($0_1) {
     if (!HEAP32[$0_1 >> 2]) {
      HEAP32[$0_1 >> 2] = -1;
      $2_1 = HEAP32[$2_1 >> 2] - 1 | 0;
      block : {
       if ($2_1 >>> 0 >= HEAPU32[$0_1 + 12 >> 2]) {
        break block
       }
       $2_1 = HEAP32[$0_1 + 8 >> 2] + Math_imul($2_1, 356) | 0;
       if (HEAP32[$2_1 >> 2] == -1) {
        break block
       }
       $1_1 = HEAP32[$4_1 >> 2];
       HEAP8[$2_1 + 347 | 0] = $1_1 >>> 0 >= 4 ? 4 : $1_1;
       $1_1 = HEAP32[$0_1 >> 2] + 1 | 0;
      }
      HEAP32[$0_1 >> 2] = $1_1;
      break block1;
     }
     $92(1049404);
     wasm2js_trap();
    }
    $60();
    wasm2js_trap();
   }
  }
  global$0 = $3_1 + 16 | 0;
 }
 
 function $45($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $4_1 = global$0 - 16 | 0;
  global$0 = $4_1;
  HEAP32[$4_1 + 12 >> 2] = $1_1;
  HEAP32[$4_1 + 8 >> 2] = $0_1;
  if ($0_1) {
   block2 : {
    $0_1 = $4_1 + 8 | 0;
    $1_1 = $4_1 + 12 | 0;
    $2_1 = global$0 - 32 | 0;
    global$0 = $2_1;
    $3_1 = FUNCTION_TABLE[HEAP32[262375]](0) | 0;
    if ($3_1) {
     block1 : {
      if (!HEAP32[$3_1 >> 2]) {
       HEAP32[$3_1 >> 2] = -1;
       $0_1 = HEAP32[$0_1 >> 2] - 1 | 0;
       block : {
        if ($0_1 >>> 0 >= HEAPU32[$3_1 + 12 >> 2]) {
         break block
        }
        $0_1 = HEAP32[$3_1 + 8 >> 2] + Math_imul($0_1, 356) | 0;
        if (HEAP32[$0_1 >> 2] == -1) {
         break block
        }
        $5_1 = HEAP32[$0_1 + 140 >> 2];
        if (($5_1 | 0) <= 0) {
         break block1
        }
        $6_1 = $0_1;
        $0_1 = HEAP32[$1_1 >> 2];
        HEAP32[$6_1 + 136 >> 2] = ($0_1 | 0) <= 0 ? 1 : $0_1 >>> 0 < $5_1 >>> 0 ? $0_1 : $5_1;
        $5_1 = HEAP32[$3_1 >> 2] + 1 | 0;
       }
       HEAP32[$3_1 >> 2] = $5_1;
       global$0 = $2_1 + 32 | 0;
       break block2;
      }
      $92(1049452);
      wasm2js_trap();
     }
     HEAP32[$2_1 + 8 >> 2] = 1;
     HEAP32[$2_1 + 12 >> 2] = $5_1;
     HEAP32[$2_1 + 24 >> 2] = $2_1 + 12;
     HEAP32[$2_1 + 28 >> 2] = 2;
     HEAP32[$2_1 + 16 >> 2] = $2_1 + 8;
     HEAP32[$2_1 + 20 >> 2] = 2;
     $83(1048645, $2_1 + 16 | 0, 1049468);
     wasm2js_trap();
    }
    $60();
    wasm2js_trap();
   }
  }
  global$0 = $4_1 + 16 | 0;
 }
 
 function $46($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 >> 2] = $0_1;
  block : {
   if (!$0_1) {
    $0_1 = $3(1049352, 2);
    break block;
   }
   $4_1 = $2_1 + 4 | 0;
   $3_1 = global$0 - 16 | 0;
   global$0 = $3_1;
   block4 : {
    $0_1 = FUNCTION_TABLE[HEAP32[262375]](0) | 0;
    if ($0_1) {
     block3 : {
      $1_1 = HEAP32[$0_1 >> 2];
      if ($1_1 >>> 0 < 2147483647) {
       HEAP32[$0_1 >> 2] = $1_1 + 1;
       block2 : {
        block1 : {
         $1_1 = HEAP32[$2_1 >> 2] - 1 | 0;
         if ($1_1 >>> 0 >= HEAPU32[$0_1 + 12 >> 2]) {
          break block1
         }
         $1_1 = HEAP32[$0_1 + 8 >> 2] + Math_imul($1_1, 356) | 0;
         if (HEAP32[$1_1 >> 2] == -1) {
          break block1
         }
         $1($3_1 + 4 | 0, $1_1);
         $5_1 = HEAP32[$3_1 + 4 >> 2];
         if (($5_1 | 0) == -1) {
          break block1
         }
         $6_1 = HEAP32[$3_1 + 12 >> 2];
         $1_1 = HEAP32[$3_1 + 8 >> 2];
         break block2;
        }
        $6_1 = 2;
        $1_1 = $53(2, 1);
        if (!$1_1) {
         break block3
        }
        HEAP8[$1_1 | 0] = 123;
        HEAP8[$1_1 + 1 | 0] = 125;
        $5_1 = 2;
       }
       HEAP32[$4_1 + 8 >> 2] = $6_1;
       HEAP32[$4_1 + 4 >> 2] = $1_1;
       HEAP32[$4_1 >> 2] = $5_1;
       HEAP32[$0_1 >> 2] = HEAP32[$0_1 >> 2] - 1;
       global$0 = $3_1 + 16 | 0;
       break block4;
      }
      $94(1049388);
      wasm2js_trap();
     }
     $76(1, 2);
     wasm2js_trap();
    }
    $60();
    wasm2js_trap();
   }
   $0_1 = $3(HEAP32[$2_1 + 8 >> 2], HEAP32[$2_1 + 12 >> 2]);
   $4($4_1, 1, 1);
  }
  global$0 = $2_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $47($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0, $4_1 = 0, $5_1 = Math_fround(0), $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = Math_fround(0), $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = Math_fround(0), $21_1 = Math_fround(0), $22_1 = 0, $23_1 = 0, $24_1 = 0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28_1 = 0, $29_1 = 0, $30_1 = 0, $31_1 = 0, $32_1 = 0, $33_1 = 0, $34_1 = 0, $35_1 = 0, $36_1 = 0, $37_1 = 0, $38_1 = 0, $39_1 = 0, $40_1 = 0, $41_1 = 0, $42_1 = 0, $43_1 = Math_fround(0), $44_1 = Math_fround(0), $45_1 = 0, $46_1 = 0, $47_1 = 0, $48_1 = 0, $49_1 = 0, $50_1 = 0, $51_1 = 0, $52_1 = Math_fround(0), $53_1 = 0, $54_1 = 0, $55_1 = 0, $56_1 = 0, $57_1 = 0, $58_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $23_1 = global$0 - 48 | 0;
  global$0 = $23_1;
  HEAP32[$23_1 + 8 >> 2] = $1_1;
  HEAP32[$23_1 + 4 >> 2] = $0_1;
  HEAP32[$23_1 + 12 >> 2] = $2_1;
  block : {
   if (!$0_1) {
    $0_1 = $3(1049352, 2);
    break block;
   }
   HEAP32[$23_1 + 40 >> 2] = $23_1 + 12;
   HEAP32[$23_1 + 36 >> 2] = $23_1 + 8;
   HEAP32[$23_1 + 32 >> 2] = $23_1 + 47;
   HEAP32[$23_1 + 28 >> 2] = $23_1 + 4;
   $46_1 = $23_1 + 16 | 0;
   $0_1 = $23_1 + 28 | 0;
   $33_1 = global$0 - 16 | 0;
   global$0 = $33_1;
   block175 : {
    block1 : {
     $31_1 = FUNCTION_TABLE[HEAP32[262375]](0) | 0;
     if (!$31_1) {
      break block1
     }
     block3 : {
      if (!HEAP32[$31_1 >> 2]) {
       HEAP32[$31_1 >> 2] = -1;
       block4 : {
        block2 : {
         $1_1 = HEAP32[HEAP32[$0_1 >> 2] >> 2] - 1 | 0;
         if ($1_1 >>> 0 < HEAPU32[$31_1 + 12 >> 2]) {
          $3_1 = HEAP32[$31_1 + 8 >> 2] + Math_imul($1_1, 356) | 0;
          if (HEAP32[$3_1 >> 2] != -1) {
           break block2
          }
         }
         $0_1 = 2;
         $1_1 = $53(2, 1);
         if (!$1_1) {
          break block3
         }
         HEAP8[$1_1 | 0] = 123;
         HEAP8[$1_1 + 1 | 0] = 125;
         HEAP32[$31_1 >> 2] = HEAP32[$31_1 >> 2] + 1;
         HEAP32[$33_1 + 12 >> 2] = 2;
         HEAP32[$33_1 + 8 >> 2] = $1_1;
         break block4;
        }
        $6_1 = HEAP32[HEAP32[$0_1 + 8 >> 2] >> 2];
        $11_1 = ($6_1 | 0) != -1;
        $14_1 = HEAP32[HEAP32[$0_1 + 12 >> 2] >> 2];
        $9_1 = ($14_1 | 0) != -1;
        $2_1 = global$0 - 416 | 0;
        global$0 = $2_1;
        HEAP32[$3_1 + 44 >> 2] = 0;
        HEAP32[$3_1 + 324 >> 2] = HEAP32[$3_1 + 324 >> 2] + 1;
        $0_1 = HEAPU8[$3_1 + 351 | 0];
        HEAP8[$3_1 + 351 | 0] = $0_1 - (($0_1 | 0) != 0);
        $0_1 = HEAP32[$3_1 + 20 >> 2];
        if ($0_1) {
         $7_1 = Math_imul($0_1, 12);
         $0_1 = HEAP32[$3_1 + 16 >> 2] + 9 | 0;
         while (1) {
          $1_1 = HEAPU8[$0_1 | 0];
          HEAP8[$0_1 | 0] = $1_1 - (($1_1 | 0) != 0);
          $0_1 = $0_1 + 12 | 0;
          $7_1 = $7_1 - 12 | 0;
          if ($7_1) {
           continue
          }
          break;
         };
        }
        $0_1 = 0;
        $8_1 = $3_1 + 12 | 0;
        $1_1 = HEAP32[$8_1 + 8 >> 2];
        if ($1_1) {
         block5 : {
          $13_1 = HEAP32[$8_1 + 4 >> 2];
          $4_1 = $13_1 + 21 | 0;
          while (1) {
           if (!HEAPU8[$4_1 - 12 | 0]) {
            if ($1_1 >>> 0 > $0_1 + 1 >>> 0) {
             $7_1 = $1_1 + ($0_1 ^ -1) | 0;
             while (1) {
              if (HEAPU8[$4_1 | 0]) {
               $1_1 = $13_1 + Math_imul($0_1, 12) | 0;
               $18_1 = $4_1 - 9 | 0;
               HEAP32[$1_1 + 8 >> 2] = HEAP32[$18_1 + 8 >> 2];
               $15_1 = HEAP32[$18_1 + 4 >> 2];
               HEAP32[$1_1 >> 2] = HEAP32[$18_1 >> 2];
               HEAP32[$1_1 + 4 >> 2] = $15_1;
               $0_1 = $0_1 + 1 | 0;
              }
              $4_1 = $4_1 + 12 | 0;
              $7_1 = $7_1 - 1 | 0;
              if ($7_1) {
               continue
              }
              break;
             };
            }
            HEAP32[$8_1 + 8 >> 2] = $0_1;
            break block5;
           }
           $4_1 = $4_1 + 12 | 0;
           $0_1 = $0_1 + 1 | 0;
           if (($1_1 | 0) != ($0_1 | 0)) {
            continue
           }
           break;
          };
         }
        }
        $8_1 = $2_1 + 8 | 0;
        $13_1 = $2_1 + 16 | 4;
        $0_1 = 198;
        while (1) {
         $4_1 = $0_1 + $3_1 | 0;
         $1_1 = HEAPU8[$4_1 | 0];
         HEAP8[$4_1 | 0] = $1_1 - (($1_1 | 0) != 0);
         $0_1 = $0_1 + 100 | 0;
         if (($0_1 | 0) != 398) {
          continue
         }
         break;
        };
        HEAP32[$2_1 + 12 >> 2] = $14_1;
        HEAP32[$2_1 + 8 >> 2] = $9_1;
        HEAP32[$2_1 + 4 >> 2] = $6_1;
        HEAP32[$2_1 >> 2] = $11_1;
        $0_1 = $2_1;
        $7_1 = 1;
        while (1) {
         if (HEAP32[$0_1 >> 2] == 1) {
          $8($3_1, $26_1, HEAP32[$0_1 + 4 >> 2])
         }
         $26_1 = 1;
         $1_1 = $7_1 & 1;
         $7_1 = 0;
         $0_1 = $8_1;
         if ($1_1) {
          continue
         }
         break;
        };
        block174 : {
         block173 : {
          block10 : {
           block11 : {
            block14 : {
             block8 : {
              block6 : {
               $0_1 = HEAPU8[$3_1 + 352 | 0];
               if (!$0_1) {
                block12 : {
                 block7 : {
                  block9 : {
                   $0_1 = HEAPU8[$3_1 + 349 | 0];
                   if (!$0_1) {
                    $25_1 = $3_1 + 120 | 0;
                    switch (HEAPU8[$3_1 + 343 | 0] - 1 | 0) {
                    case 0:
                     break block6;
                    case 1:
                     break block7;
                    case 2:
                     break block8;
                    default:
                     break block9;
                    };
                   }
                   HEAP8[$3_1 + 349 | 0] = $0_1 - 1;
                   break block10;
                  }
                  $0_1 = HEAPU16[$3_1 + 336 >> 1];
                  $1_1 = HEAPU8[$3_1 + 348 | 0];
                  if (($1_1 | 0) != 1) {
                   break block11
                  }
                  if (($0_1 & 65535) == ((($1_1 | 0) == 1 ? 111 : 95) | 0)) {
                   break block12
                  }
                  break block11;
                 }
                 $0_1 = HEAPU8[$3_1 + 350 | 0];
                 block13 : {
                  if ($0_1) {
                   $0_1 = $0_1 - 1 | 0;
                   HEAP8[$3_1 + 350 | 0] = $0_1;
                   if ((($0_1 & 255) >>> 0) % 3 | 0) {
                    break block13
                   }
                  }
                  $28($3_1, 0);
                  $28($3_1, 1);
                  $24($3_1);
                 }
                 if (HEAPU16[$3_1 + 336 >> 1] != 62) {
                  break block14
                 }
                 $18_1 = 1;
                 while (1) {
                  $0_1 = Math_imul($7_1, 100) + $25_1 | 0;
                  block15 : {
                   if (HEAP32[$0_1 + 16 >> 2] <= 0) {
                    break block15
                   }
                   if (HEAPU8[$0_1 + 90 | 0] == 14) {
                    break block15
                   }
                   $1_1 = HEAPU8[$3_1 + 310 | 0] != 14;
                   if (((HEAPU8[$3_1 + 210 | 0] == 14 ? ($1_1 ? 1 : -1) : $1_1 ? -1 : 0) & 255) != ($7_1 & 255)) {
                    break block15
                   }
                   HEAP16[$0_1 + 92 >> 1] = 0;
                   HEAP8[$0_1 + 70 | 0] = 0;
                   HEAP16[$0_1 + 50 >> 1] = 0;
                   HEAP16[$0_1 + 52 >> 1] = 0;
                   HEAP8[$0_1 + 90 | 0] = 13;
                   HEAP8[$0_1 + 73 | 0] = 0;
                   HEAP32[$0_1 + 32 >> 2] = HEAP32[$0_1 + 32 >> 2] + 1;
                  }
                  $7_1 = 1;
                  $0_1 = $18_1 & 1;
                  $18_1 = 0;
                  if ($0_1) {
                   continue
                  }
                  break;
                 };
                 break block14;
                }
                $11($3_1, 1049868, 10);
                $0_1 = HEAPU16[$3_1 + 336 >> 1];
                break block11;
               }
               HEAP8[$3_1 + 352 | 0] = $0_1 - 1;
               break block10;
              }
              HEAP32[$2_1 + 16 >> 2] = 0;
              HEAP32[$2_1 + 20 >> 2] = 0;
              $53_1 = $3_1 + 48 | 0;
              $34_1 = $2_1 + 393 | 0;
              $35_1 = $2_1 + 409 | 0;
              $36_1 = $2_1 + 295 | 0;
              $37_1 = $2_1 + 195 | 0;
              $4_1 = $2_1 + 216 | 0;
              $18_1 = $2_1 + 16 | 0;
              $0_1 = $2_1;
              while (1) {
               block16 : {
                if (HEAP32[$0_1 >> 2] == 1) {
                 $0_1 = HEAP32[$0_1 + 4 >> 2];
                 break block16;
                }
                block24 : {
                 block18 : {
                  block20 : {
                   block28 : {
                    block19 : {
                     block17 : {
                      $0_1 = HEAPU8[$3_1 + 342 | 0];
                      if (($0_1 | 0) == 3) {
                       $1_1 = HEAPU8[$3_1 + 347 | 0];
                       if (($1_1 | 0) != 4) {
                        break block17
                       }
                      }
                      if (HEAPU8[$3_1 + 338 | 0] == 1) {
                       HEAP8[$2_1 + 216 | 0] = HEAPU8[$3_1 + 339 | 0];
                       HEAP8[$2_1 + 116 | 0] = HEAPU8[$3_1 + 340 | 0];
                       $11_1 = HEAPU8[$4_1 | 0];
                       break block18;
                      }
                      $4_1 = 0;
                      if (!$0_1) {
                       break block19
                      }
                      break block20;
                     }
                     $0_1 = 0;
                     block23 : {
                      switch ($1_1 - 1 | 0) {
                      case 0:
                       $0_1 = 8;
                       break block24;
                      case 1:
                       $0_1 = HEAPU32[$3_1 + 324 >> 2] % 70 >>> 0 < 2 ? 4 : 0;
                       break block24;
                      case 2:
                       break block23;
                      default:
                       break block24;
                      };
                     }
                     $5_1 = HEAPF32[Math_imul($7_1, 100) + $25_1 >> 2];
                     $6_1 = Math_imul($7_1 ^ 1, 100) + $25_1 | 0;
                     $1_1 = 0;
                     $0_1 = HEAP32[$3_1 + 8 >> 2];
                     block25 : {
                      if (!$0_1) {
                       break block25
                      }
                      $4_1 = Math_imul($0_1, 36);
                      $0_1 = HEAP32[$3_1 + 4 >> 2];
                      while (1) {
                       block26 : {
                        if (HEAPU8[$0_1 + 30 | 0] == ($7_1 | 0)) {
                         break block26
                        }
                        if (!(Math_fround(Math_abs(Math_fround(HEAPF32[$0_1 >> 2] - $5_1))) < Math_fround(120.0))) {
                         break block26
                        }
                        $1_1 = 1;
                        break block25;
                       }
                       $0_1 = $0_1 + 36 | 0;
                       $4_1 = $4_1 - 36 | 0;
                       if ($4_1) {
                        continue
                       }
                       break;
                      };
                     }
                     $12_1 = HEAPF32[$6_1 >> 2];
                     $0_1 = HEAPU8[$6_1 + 90 | 0];
                     block27 : {
                      if (!(1 << $0_1 & 1017728 ? $0_1 >>> 0 <= 19 : 0)) {
                       if ($1_1) {
                        break block27
                       }
                       break block28;
                      }
                      if ((Math_fround(Math_abs(Math_fround($12_1 - $5_1))) < Math_fround(170.0) ^ -1) & ($1_1 ^ 1)) {
                       break block28
                      }
                     }
                     $0_1 = (($29($6_1) & 255) != 2 ? 8 : 0) | ($5_1 <= $12_1 ? 1 : 2);
                     break block24;
                    }
                    $4_1 = HEAPU8[(Math_imul($7_1, 100) + $3_1 | 0) + 211 | 0] == 5;
                    break block20;
                   }
                   $0_1 = 0;
                   break block24;
                  }
                  $0_1 = HEAPU8[$3_1 + 346 | 0] + $4_1 | 0;
                  $11_1 = $0_1 >>> 0 >= 8 ? 8 : $0_1;
                 }
                 $19_1 = $7_1 ^ 1;
                 HEAP32[$2_1 + 112 >> 2] = $19_1;
                 $1_1 = Math_imul($7_1, 100) + $25_1 | 0;
                 $17_1 = HEAP32[$1_1 + 44 >> 2];
                 $24_1 = HEAPU8[$1_1 + 97 | 0];
                 $22_1 = HEAP32[$1_1 + 36 >> 2];
                 $32_1 = HEAP32[$1_1 + 40 >> 2];
                 $29_1 = HEAP32[$1_1 + 64 >> 2];
                 $47_1 = HEAP32[$1_1 + 56 >> 2];
                 $16_1 = HEAPU16[$1_1 + 60 >> 1];
                 $48_1 = HEAPU16[$1_1 + 62 >> 1];
                 $49_1 = HEAPU16[$1_1 + 54 >> 1];
                 $9_1 = HEAPU8[$1_1 + 95 | 0] | HEAPU8[$1_1 + 96 | 0] << 8;
                 $0_1 = HEAPU8[$1_1 + 71 | 0] | HEAPU8[$1_1 + 72 | 0] << 8 | (HEAPU8[$1_1 + 73 | 0] << 16 | HEAPU8[$1_1 + 74 | 0] << 24);
                 $6_1 = HEAPU8[$1_1 + 75 | 0] | HEAPU8[$1_1 + 76 | 0] << 8 | (HEAPU8[$1_1 + 77 | 0] << 16 | HEAPU8[$1_1 + 78 | 0] << 24);
                 $27_1 = HEAPU8[$1_1 + 94 | 0];
                 $40_1 = HEAPU8[$1_1 + 93 | 0];
                 $38_1 = HEAPU8[$1_1 + 92 | 0];
                 $41_1 = HEAPU8[$1_1 + 70 | 0];
                 $15_1 = HEAP32[$1_1 + 32 >> 2];
                 $10_1 = HEAPU16[$1_1 + 50 >> 1] | HEAPU16[$1_1 + 52 >> 1] << 16;
                 $30_1 = HEAPU16[$1_1 + 48 >> 1];
                 $4_1 = HEAPU8[$1_1 + 90 | 0];
                 $39_1 = HEAP32[$1_1 + 20 >> 2];
                 $42_1 = HEAP32[$1_1 + 16 >> 2];
                 $45_1 = HEAP32[$1_1 + 24 >> 2];
                 $50_1 = HEAP32[$1_1 + 28 >> 2];
                 $51_1 = HEAPU16[$1_1 + 68 >> 1];
                 $5_1 = HEAPF32[$1_1 >> 2];
                 $20_1 = HEAPF32[$1_1 + 4 >> 2];
                 $12_1 = HEAPF32[$1_1 + 8 >> 2];
                 $21_1 = HEAPF32[$1_1 + 12 >> 2];
                 $28_1 = HEAPU8[$1_1 + 91 | 0];
                 $14_1 = HEAPU8[$1_1 + 82 | 0] | HEAPU8[$1_1 + 83 | 0] << 8 | (HEAPU8[$1_1 + 84 | 0] << 16 | HEAPU8[$1_1 + 85 | 0] << 24);
                 HEAP8[$37_1 + 3 | 0] = $14_1;
                 HEAP8[$37_1 + 4 | 0] = $14_1 >>> 8;
                 HEAP8[$37_1 + 5 | 0] = $14_1 >>> 16;
                 HEAP8[$37_1 + 6 | 0] = $14_1 >>> 24;
                 $14_1 = HEAPU8[$1_1 + 79 | 0] | HEAPU8[$1_1 + 80 | 0] << 8 | (HEAPU8[$1_1 + 81 | 0] << 16 | HEAPU8[$1_1 + 82 | 0] << 24);
                 HEAP8[$37_1 | 0] = $14_1;
                 HEAP8[$37_1 + 1 | 0] = $14_1 >>> 8;
                 HEAP8[$37_1 + 2 | 0] = $14_1 >>> 16;
                 HEAP8[$37_1 + 3 | 0] = $14_1 >>> 24;
                 HEAP8[$2_1 + 207 | 0] = $28_1;
                 HEAPF32[$2_1 + 128 >> 2] = $21_1;
                 HEAPF32[$2_1 + 124 >> 2] = $12_1;
                 HEAPF32[$2_1 + 120 >> 2] = $20_1;
                 HEAPF32[$2_1 + 116 >> 2] = $5_1;
                 HEAP16[$2_1 + 184 >> 1] = $51_1;
                 HEAP32[$2_1 + 140 >> 2] = $45_1;
                 HEAP32[$2_1 + 144 >> 2] = $50_1;
                 HEAP32[$2_1 + 132 >> 2] = $42_1;
                 HEAP32[$2_1 + 136 >> 2] = $39_1;
                 HEAP8[$2_1 + 206 | 0] = $4_1;
                 HEAP16[$2_1 + 164 >> 1] = $30_1;
                 HEAP16[$2_1 + 166 >> 1] = $10_1;
                 HEAP16[$2_1 + 168 >> 1] = $10_1 >>> 16;
                 HEAP32[$2_1 + 148 >> 2] = $15_1;
                 HEAP8[$2_1 + 186 | 0] = $41_1;
                 HEAP8[$2_1 + 208 | 0] = $38_1;
                 HEAP8[$2_1 + 209 | 0] = $40_1;
                 $1_1 = HEAPU16[$1_1 + 86 >> 1] | HEAPU16[$1_1 + 88 >> 1] << 16;
                 HEAP8[$2_1 + 210 | 0] = $27_1;
                 HEAP8[$2_1 + 187 | 0] = $0_1;
                 HEAP8[$2_1 + 188 | 0] = $0_1 >>> 8;
                 HEAP8[$2_1 + 189 | 0] = $0_1 >>> 16;
                 HEAP8[$2_1 + 190 | 0] = $0_1 >>> 24;
                 HEAP8[$2_1 + 191 | 0] = $6_1;
                 HEAP8[$2_1 + 192 | 0] = $6_1 >>> 8;
                 HEAP8[$2_1 + 193 | 0] = $6_1 >>> 16;
                 HEAP8[$2_1 + 194 | 0] = $6_1 >>> 24;
                 HEAP8[$2_1 + 211 | 0] = $9_1;
                 HEAP8[$2_1 + 212 | 0] = $9_1 >>> 8;
                 HEAP16[$2_1 + 170 >> 1] = $49_1;
                 HEAP16[$2_1 + 178 >> 1] = $48_1;
                 HEAP16[$2_1 + 176 >> 1] = $16_1;
                 HEAP32[$2_1 + 172 >> 2] = $47_1;
                 HEAP32[$2_1 + 180 >> 2] = $29_1;
                 HEAP32[$2_1 + 152 >> 2] = $22_1;
                 HEAP32[$2_1 + 156 >> 2] = $32_1;
                 HEAP8[$2_1 + 213 | 0] = $24_1;
                 HEAP32[$2_1 + 160 >> 2] = $17_1;
                 HEAP16[$2_1 + 202 >> 1] = $1_1;
                 HEAP16[$2_1 + 204 >> 1] = $1_1 >>> 16;
                 $0_1 = Math_imul($19_1, 100) + $25_1 | 0;
                 $29_1 = HEAP32[$0_1 + 40 >> 2];
                 $40_1 = HEAP32[$0_1 + 44 >> 2];
                 $1_1 = HEAPU8[$0_1 + 75 | 0] | HEAPU8[$0_1 + 76 | 0] << 8 | (HEAPU8[$0_1 + 77 | 0] << 16 | HEAPU8[$0_1 + 78 | 0] << 24);
                 $41_1 = HEAPU16[$0_1 + 66 >> 1];
                 $30_1 = HEAP32[$0_1 + 36 >> 2];
                 $14_1 = HEAPU16[$0_1 + 58 >> 1] | HEAPU16[$0_1 + 60 >> 1] << 16;
                 $9_1 = HEAPU16[$0_1 + 62 >> 1] | HEAPU16[$0_1 + 64 >> 1] << 16;
                 $39_1 = HEAPU16[$0_1 + 56 >> 1];
                 $19_1 = HEAPU8[$0_1 + 73 | 0] | HEAPU8[$0_1 + 74 | 0] << 8;
                 $42_1 = HEAPU8[$0_1 + 72 | 0];
                 $17_1 = HEAPU16[$0_1 + 94 >> 1] | HEAPU16[$0_1 + 96 >> 1] << 16;
                 $47_1 = HEAPU16[$0_1 + 54 >> 1];
                 $22_1 = HEAP32[$0_1 + 32 >> 2];
                 $45_1 = HEAPU16[$0_1 + 70 >> 1];
                 $50_1 = HEAPU8[$0_1 + 92 | 0];
                 $48_1 = HEAPU8[$0_1 + 93 | 0];
                 $49_1 = HEAPU16[$0_1 + 52 >> 1];
                 $24_1 = HEAPU16[$0_1 + 50 >> 1];
                 $51_1 = HEAPU16[$0_1 + 48 >> 1];
                 $10_1 = HEAPU8[$0_1 + 90 | 0];
                 $54_1 = HEAP32[$0_1 + 20 >> 2];
                 $55_1 = HEAP32[$0_1 + 16 >> 2];
                 $56_1 = HEAP32[$0_1 + 24 >> 2];
                 $57_1 = HEAP32[$0_1 + 28 >> 2];
                 $58_1 = HEAPU16[$0_1 + 68 >> 1];
                 $43_1 = HEAPF32[$0_1 >> 2];
                 $52_1 = HEAPF32[$0_1 + 4 >> 2];
                 $44_1 = HEAPF32[$0_1 + 8 >> 2];
                 $12_1 = HEAPF32[$0_1 + 12 >> 2];
                 $32_1 = HEAPU8[$0_1 + 91 | 0];
                 $6_1 = HEAPU8[$0_1 + 82 | 0] | HEAPU8[$0_1 + 83 | 0] << 8 | (HEAPU8[$0_1 + 84 | 0] << 16 | HEAPU8[$0_1 + 85 | 0] << 24);
                 HEAP8[$36_1 + 3 | 0] = $6_1;
                 HEAP8[$36_1 + 4 | 0] = $6_1 >>> 8;
                 HEAP8[$36_1 + 5 | 0] = $6_1 >>> 16;
                 HEAP8[$36_1 + 6 | 0] = $6_1 >>> 24;
                 $6_1 = HEAPU8[$0_1 + 79 | 0] | HEAPU8[$0_1 + 80 | 0] << 8 | (HEAPU8[$0_1 + 81 | 0] << 16 | HEAPU8[$0_1 + 82 | 0] << 24);
                 HEAP8[$36_1 | 0] = $6_1;
                 HEAP8[$36_1 + 1 | 0] = $6_1 >>> 8;
                 HEAP8[$36_1 + 2 | 0] = $6_1 >>> 16;
                 HEAP8[$36_1 + 3 | 0] = $6_1 >>> 24;
                 HEAP8[$2_1 + 307 | 0] = $32_1;
                 HEAPF32[$2_1 + 228 >> 2] = $12_1;
                 HEAPF32[$2_1 + 224 >> 2] = $44_1;
                 HEAPF32[$2_1 + 220 >> 2] = $52_1;
                 HEAPF32[$2_1 + 216 >> 2] = $43_1;
                 HEAP16[$2_1 + 284 >> 1] = $58_1;
                 HEAP32[$2_1 + 240 >> 2] = $56_1;
                 HEAP32[$2_1 + 244 >> 2] = $57_1;
                 HEAP32[$2_1 + 232 >> 2] = $55_1;
                 HEAP32[$2_1 + 236 >> 2] = $54_1;
                 HEAP8[$2_1 + 306 | 0] = $10_1;
                 HEAP16[$2_1 + 264 >> 1] = $51_1;
                 HEAP16[$2_1 + 266 >> 1] = $24_1;
                 HEAP16[$2_1 + 268 >> 1] = $49_1;
                 $0_1 = HEAPU16[$0_1 + 86 >> 1] | HEAPU16[$0_1 + 88 >> 1] << 16;
                 HEAP8[$2_1 + 309 | 0] = $48_1;
                 HEAP8[$2_1 + 308 | 0] = $50_1;
                 HEAP16[$2_1 + 286 >> 1] = $45_1;
                 HEAP32[$2_1 + 248 >> 2] = $22_1;
                 HEAP16[$2_1 + 270 >> 1] = $47_1;
                 HEAP16[$2_1 + 310 >> 1] = $17_1;
                 HEAP16[$2_1 + 312 >> 1] = $17_1 >>> 16;
                 HEAP8[$2_1 + 288 | 0] = $42_1;
                 HEAP8[$2_1 + 289 | 0] = $19_1;
                 HEAP8[$2_1 + 290 | 0] = $19_1 >>> 8;
                 HEAP16[$2_1 + 272 >> 1] = $39_1;
                 HEAP16[$2_1 + 274 >> 1] = $14_1;
                 HEAP16[$2_1 + 276 >> 1] = $14_1 >>> 16;
                 HEAP16[$2_1 + 278 >> 1] = $9_1;
                 HEAP16[$2_1 + 280 >> 1] = $9_1 >>> 16;
                 HEAP32[$2_1 + 252 >> 2] = $30_1;
                 HEAP16[$2_1 + 282 >> 1] = $41_1;
                 HEAP8[$2_1 + 291 | 0] = $1_1;
                 HEAP8[$2_1 + 292 | 0] = $1_1 >>> 8;
                 HEAP8[$2_1 + 293 | 0] = $1_1 >>> 16;
                 HEAP8[$2_1 + 294 | 0] = $1_1 >>> 24;
                 HEAP32[$2_1 + 256 >> 2] = $29_1;
                 HEAP32[$2_1 + 260 >> 2] = $40_1;
                 HEAP16[$2_1 + 302 >> 1] = $0_1;
                 HEAP16[$2_1 + 304 >> 1] = $0_1 >>> 16;
                 $19_1 = $53_1 + Math_imul($7_1, 36) | 0;
                 $99($2_1 + 316 | 0, $19_1, 36);
                 $0_1 = HEAP32[$3_1 + 332 >> 2];
                 $0_1 = $0_1 << 13 ^ $0_1;
                 $0_1 = $0_1 >>> 17 ^ $0_1;
                 $0_1 = $0_1 << 5 ^ $0_1;
                 $1_1 = $0_1 << 13 ^ $0_1;
                 $1_1 = $1_1 >>> 17 ^ $1_1;
                 $1_1 = $1_1 << 5 ^ $1_1;
                 HEAP32[$3_1 + 332 >> 2] = $1_1;
                 $29_1 = HEAPU16[$2_1 + 344 >> 1];
                 HEAP16[$2_1 + 344 >> 1] = $29_1 - (($29_1 | 0) != 0);
                 $6_1 = HEAPU16[$2_1 + 348 >> 1];
                 $14_1 = $6_1 - (($6_1 | 0) != 0) | 0;
                 HEAP16[$2_1 + 348 >> 1] = $14_1;
                 $6_1 = HEAPU16[$2_1 + 346 >> 1];
                 $40_1 = $6_1 - (($6_1 | 0) != 0) | 0;
                 HEAP16[$2_1 + 346 >> 1] = $40_1;
                 $9_1 = ($1_1 >>> 8 >>> 0) % 100 | 0;
                 $17_1 = ($0_1 >>> 8 >>> 0) % 100 | 0;
                 block50 : {
                  block30 : {
                   block47 : {
                    block55 : {
                     block54 : {
                      block53 : {
                       block52 : {
                        block51 : {
                         block31 : {
                          block29 : {
                           if (($4_1 | 0) != 21) {
                            $5_1 = Math_fround($43_1 - $5_1);
                            $1_1 = $5_1 >= Math_fround(0.0);
                            $6_1 = $1_1 ? 1 : 2;
                            if ($4_1 >>> 0 >= 4) {
                             if (($4_1 | 0) == 5) {
                              break block29
                             }
                             $0_1 = 0;
                             if (!($38_1 & 1)) {
                              break block30
                             }
                             if (HEAP32[$2_1 + 340 >> 2] == ($15_1 | 0)) {
                              break block30
                             }
                             HEAP32[$2_1 + 340 >> 2] = $15_1;
                             if ($11_1 >>> 0 > 8) {
                              break block31
                             }
                             if ($17_1 >>> 0 >= HEAPU32[($11_1 << 2) + 1049504 >> 2]) {
                              break block30
                             }
                             $1_1 = 0;
                             $0_1 = $2_1 + 116 | 0;
                             $4_1 = HEAPU8[$0_1 + 93 | 0];
                             block43 : {
                              block44 : {
                               block45 : {
                                block32 : {
                                 block38 : {
                                  block35 : {
                                   block37 : {
                                    block36 : {
                                     if (HEAP32[$0_1 + 24 >> 2] <= 99) {
                                      block33 : {
                                       block34 : {
                                        $6_1 = HEAPU8[$0_1 + 90 | 0];
                                        switch ($6_1 - 7 | 0) {
                                        case 0:
                                         break block32;
                                        case 1:
                                         break block33;
                                        default:
                                         break block34;
                                        };
                                       }
                                       switch ($6_1 - 15 | 0) {
                                       case 0:
                                        break block35;
                                       case 2:
                                        break block37;
                                       default:
                                        break block36;
                                       };
                                      }
                                      if (HEAPU16[$0_1 + 62 >> 1]) {
                                       break block36
                                      }
                                      if (!(($4_1 | $9_1 >>> 0 < 40) & 1)) {
                                       break block36
                                      }
                                      break block38;
                                     }
                                     block41 : {
                                      block42 : {
                                       block39 : {
                                        if (!($4_1 & 1)) {
                                         block40 : {
                                          $4_1 = HEAPU8[$0_1 + 90 | 0];
                                          switch ($4_1 - 7 | 0) {
                                          case 0:
                                           break block32;
                                          case 1:
                                           break block39;
                                          default:
                                           break block40;
                                          };
                                         }
                                         switch ($4_1 - 15 | 0) {
                                         case 0:
                                          break block35;
                                         case 2:
                                          break block37;
                                         default:
                                          break block36;
                                         };
                                        }
                                        $4_1 = HEAPU8[$0_1 + 90 | 0];
                                        if ($9_1 >>> 0 < ($11_1 << 3) + 25 >>> 0) {
                                         $1_1 = 256;
                                         if (($4_1 | 0) != 15) {
                                          break block36
                                         }
                                        }
                                        $1_1 = 0;
                                        switch ($4_1 - 7 | 0) {
                                        case 0:
                                         break block32;
                                        case 1:
                                         break block41;
                                        default:
                                         break block42;
                                        };
                                       }
                                       if (HEAPU16[$0_1 + 62 >> 1]) {
                                        break block36
                                       }
                                       if ($9_1 >>> 0 < 40) {
                                        break block38
                                       }
                                       break block36;
                                      }
                                      switch ($4_1 - 15 | 0) {
                                      case 0:
                                       break block35;
                                      case 2:
                                       break block37;
                                      default:
                                       break block36;
                                      };
                                     }
                                     if (!HEAPU16[$0_1 + 62 >> 1]) {
                                      break block38
                                     }
                                    }
                                    $0_1 = $1_1;
                                    break block43;
                                   }
                                   $0_1 = 32;
                                   break block43;
                                  }
                                  if ($9_1 >>> 0 > 44) {
                                   break block44
                                  }
                                  if (HEAPU8[$0_1 + 71 | 0] < 2) {
                                   break block45
                                  }
                                  break block44;
                                 }
                                 $0_1 = HEAPU8[$0_1 + 91 | 0] >= 4 ? 64 : ($9_1 >>> 0) % 5 >>> 0 < 2 ? 72 : 64;
                                 break block43;
                                }
                                if ($9_1 >>> 0 > 44) {
                                 break block44
                                }
                                if (HEAPU8[$0_1 + 71 | 0] >= 2) {
                                 break block44
                                }
                               }
                               $0_1 = ($9_1 >>> 0) % 3 | 0 ? 16 : 24;
                               break block43;
                              }
                              $0_1 = $9_1 >>> 0 < 85 ? 32 : $11_1 >>> 0 < 2 ? 32 : 40;
                             }
                             break block30;
                            }
                            $5_1 = Math_fround(Math_abs($5_1));
                            $38_1 = $28_1 << 2;
                            $43_1 = HEAPF32[$38_1 + 1051140 >> 2];
                            block48 : {
                             block46 : {
                              if (($4_1 | 0) != 3) {
                               if ($5_1 < Math_fround(150.0)) {
                                break block46
                               }
                               if (!($5_1 < Math_fround(260.0))) {
                                break block47
                               }
                               if (($10_1 | 0) != 10) {
                                break block47
                               }
                               break block48;
                              }
                              $0_1 = 0;
                              block49 : {
                               if (!($21_1 > Math_fround(1.0))) {
                                break block49
                               }
                               if (!(HEAP8[$2_1 + 351 | 0] & 1)) {
                                break block49
                               }
                               if ($27_1 & 1) {
                                break block49
                               }
                               if (!($20_1 > Math_fround(204.0))) {
                                break block49
                               }
                               if (!(Math_fround($43_1 + Math_fround(24.0)) > $5_1)) {
                                break block49
                               }
                               HEAP8[$2_1 + 351 | 0] = 0;
                               $0_1 = $17_1 >>> 0 < 65 ? 32 : 16;
                              }
                              $99($19_1, $2_1 + 316 | 0, 36);
                              break block50;
                             }
                             if ($10_1 >>> 0 > 19) {
                              break block47
                             }
                             if (!(1 << $10_1 & 1017728)) {
                              break block47
                             }
                            }
                            if (HEAP32[$2_1 + 324 >> 2] == ($22_1 | 0)) {
                             break block47
                            }
                            if ($11_1 >>> 0 > 8) {
                             break block51
                            }
                            if (HEAPU16[($11_1 << 1) + 1049556 >> 1] >>> 1 >>> 0 > $24_1 >>> 0) {
                             break block47
                            }
                            HEAP32[$2_1 + 324 >> 2] = $22_1;
                            $0_1 = $20($32_1, $10_1) & 65535;
                            if ($0_1 >>> 0 <= $24_1 >>> 0) {
                             break block47
                            }
                            $4_1 = $0_1 - $24_1 | 0;
                            $0_1 = $0_1 >>> 0 >= $4_1 >>> 0 ? $4_1 : 0;
                            $4_1 = $11_1 << 2;
                            $15_1 = HEAP32[$4_1 + 1049592 >> 2];
                            if ($15_1 >>> 0 > $17_1 >>> 0) {
                             break block52
                            }
                            if (($0_1 & 65535) >>> 0 >= 12) {
                             break block47
                            }
                            if ($16_1) {
                             break block47
                            }
                            if ($17_1 >>> 0 >= $15_1 + HEAP32[$4_1 + 1049628 >> 2] >>> 0) {
                             break block47
                            }
                            $99($19_1, $2_1 + 316 | 0, 36);
                            $0_1 = 128;
                            break block50;
                           }
                           if (($24_1 | 0) == 6) {
                            break block53
                           }
                           break block54;
                          }
                          $0_1 = $14_1 & 65535;
                          HEAP16[$2_1 + 348 >> 1] = $0_1 >>> 0 <= 8 ? 8 : $0_1;
                          $0_1 = $6_1 | HEAPU8[$2_1 + 350 | 0] << 3 & 8;
                          break block30;
                         }
                         $86($11_1, 9, 1049540);
                         wasm2js_trap();
                        }
                        $86($11_1, 9, 1049576);
                        wasm2js_trap();
                       }
                       $14_1 = $0_1 + 6 | 0;
                       HEAP16[$2_1 + 348 >> 1] = $14_1;
                       (wasm2js_i32$0 = $2_1, wasm2js_i32$1 = ($29($2_1 + 216 | 0) & 255) != 2 ^ $9_1 >>> 0 >= Math_imul($11_1, 6) + 45 >>> 0), HEAP8[wasm2js_i32$0 + 350 | 0] = wasm2js_i32$1;
                       break block47;
                      }
                      if ($11_1 >>> 0 <= 8) {
                       $0_1 = 32;
                       if ($17_1 >>> 0 >= HEAP32[($11_1 << 2) + 1049592 >> 2] >>> 1 >>> 0) {
                        break block54
                       }
                       break block55;
                      }
                      $86($11_1, 9, 1049784);
                      wasm2js_trap();
                     }
                     $0_1 = 0;
                    }
                    $99($19_1, $2_1 + 316 | 0, 36);
                    break block50;
                   }
                   $4_1 = $1_1 ? 2 : 1;
                   $0_1 = HEAP32[$3_1 + 4 >> 2];
                   HEAP32[$2_1 + 368 >> 2] = $0_1;
                   HEAP32[$2_1 + 372 >> 2] = $0_1 + Math_imul(HEAP32[$3_1 + 8 >> 2], 36);
                   HEAP32[$2_1 + 380 >> 2] = $2_1 + 116;
                   HEAP32[$2_1 + 376 >> 2] = $2_1 + 112;
                   $0_1 = $2_1 + 400 | 0;
                   block58 : {
                    block57 : {
                     $16_1 = $2_1 + 368 | 0;
                     $1_1 = HEAP32[$16_1 >> 2];
                     $15_1 = HEAP32[$16_1 + 4 >> 2];
                     if (($1_1 | 0) != ($15_1 | 0)) {
                      $27_1 = HEAP32[$16_1 + 12 >> 2];
                      $41_1 = HEAP32[HEAP32[$16_1 + 8 >> 2] >> 2];
                      while (1) {
                       block56 : {
                        if (($41_1 | 0) != HEAPU8[$1_1 + 30 | 0]) {
                         break block56
                        }
                        if (!HEAPU8[$1_1 + 32 | 0]) {
                         break block56
                        }
                        $20_1 = Math_fround(Math_abs(Math_fround(HEAPF32[$1_1 >> 2] - HEAPF32[$27_1 >> 2])));
                        $21_1 = Math_fround(Math_abs(HEAPF32[$1_1 + 8 >> 2]));
                        $30_1 = HEAPU8[$1_1 + 31 | 0];
                        $30_1 = $30_1 >>> 0 > 8 | 159 >>> $30_1;
                        if ($20_1 < ($30_1 & 1 ? Math_fround(Math_fround($21_1 * Math_fround(15.0)) + Math_fround(20.0)) : Math_fround(46.0))) {
                         break block57
                        }
                       }
                       $1_1 = $1_1 + 36 | 0;
                       if (($15_1 | 0) != ($1_1 | 0)) {
                        continue
                       }
                       break;
                      };
                      HEAP32[$16_1 >> 2] = $1_1;
                     }
                     HEAP8[$0_1 + 8 | 0] = 2;
                     break block58;
                    }
                    HEAPF32[$0_1 + 12 >> 2] = $21_1;
                    HEAP32[$16_1 >> 2] = $1_1 + 36;
                    HEAP8[$0_1 + 8 | 0] = $30_1 & 1;
                    $1_1 = $1_1 + 26 | 0;
                    $1_1 = HEAPU16[$1_1 >> 1] | HEAPU16[$1_1 + 2 >> 1] << 16;
                    HEAPF32[$0_1 >> 2] = $20_1;
                    HEAP32[$0_1 + 4 >> 2] = $1_1;
                   }
                   block64 : {
                    block63 : {
                     block59 : {
                      $1_1 = HEAPU8[$2_1 + 408 | 0];
                      if (($1_1 | 0) == 2) {
                       break block59
                      }
                      $0_1 = HEAPU8[$35_1 | 0] | HEAPU8[$35_1 + 1 | 0] << 8 | (HEAPU8[$35_1 + 2 | 0] << 16 | HEAPU8[$35_1 + 3 | 0] << 24);
                      HEAP8[$34_1 | 0] = $0_1;
                      HEAP8[$34_1 + 1 | 0] = $0_1 >>> 8;
                      HEAP8[$34_1 + 2 | 0] = $0_1 >>> 16;
                      HEAP8[$34_1 + 3 | 0] = $0_1 >>> 24;
                      $0_1 = HEAPU8[$35_1 + 3 | 0] | HEAPU8[$35_1 + 4 | 0] << 8 | (HEAPU8[$35_1 + 5 | 0] << 16 | HEAPU8[$35_1 + 6 | 0] << 24);
                      HEAP8[$34_1 + 3 | 0] = $0_1;
                      HEAP8[$34_1 + 4 | 0] = $0_1 >>> 8;
                      HEAP8[$34_1 + 5 | 0] = $0_1 >>> 16;
                      HEAP8[$34_1 + 6 | 0] = $0_1 >>> 24;
                      HEAP8[$2_1 + 392 | 0] = $1_1;
                      $0_1 = HEAP32[$2_1 + 404 >> 2];
                      HEAP32[$2_1 + 384 >> 2] = HEAP32[$2_1 + 400 >> 2];
                      HEAP32[$2_1 + 388 >> 2] = $0_1;
                      $0_1 = $2_1 + 384 | 0;
                      $15_1 = HEAP32[$16_1 >> 2];
                      $1_1 = HEAP32[$16_1 + 4 >> 2];
                      if (($15_1 | 0) != ($1_1 | 0)) {
                       $27_1 = ($1_1 - $15_1 >>> 0) / 36 | 0;
                       $1_1 = global$0 - 32 | 0;
                       $41_1 = $1_1 + 16 | 0;
                       $21_1 = HEAPF32[HEAP32[$16_1 + 12 >> 2] >> 2];
                       $30_1 = HEAP32[HEAP32[$16_1 + 8 >> 2] >> 2];
                       while (1) {
                        block60 : {
                         if (($30_1 | 0) != HEAPU8[$15_1 + 30 | 0]) {
                          break block60
                         }
                         if (!HEAPU8[$15_1 + 32 | 0]) {
                          break block60
                         }
                         $20_1 = Math_fround(Math_abs(Math_fround(HEAPF32[$15_1 >> 2] - $21_1)));
                         $44_1 = Math_fround(Math_abs(HEAPF32[$15_1 + 8 >> 2]));
                         $16_1 = HEAPU8[$15_1 + 31 | 0];
                         $39_1 = ($16_1 >>> 0 > 8 | 159 >>> $16_1) & 1;
                         if (!($20_1 < ($39_1 ? Math_fround(Math_fround($44_1 * Math_fround(15.0)) + Math_fround(20.0)) : Math_fround(46.0)))) {
                          break block60
                         }
                         $16_1 = $15_1 + 26 | 0;
                         HEAP32[$1_1 + 20 >> 2] = HEAPU16[$16_1 >> 1] | HEAPU16[$16_1 + 2 >> 1] << 16;
                         $16_1 = HEAP32[$0_1 + 12 >> 2];
                         HEAP32[$1_1 + 8 >> 2] = HEAP32[$0_1 + 8 >> 2];
                         HEAP32[$1_1 + 12 >> 2] = $16_1;
                         $42_1 = HEAP32[$0_1 + 4 >> 2];
                         $16_1 = HEAP32[$0_1 >> 2];
                         HEAP32[$1_1 >> 2] = $16_1;
                         HEAP32[$1_1 + 4 >> 2] = $42_1;
                         HEAPF32[$1_1 + 16 >> 2] = $20_1;
                         $16_1 = ((wasm2js_scratch_store_f32($20_1), wasm2js_scratch_load_i32(2)) | 0) < ($16_1 ^ $16_1 >> 31 >>> 1) ? $41_1 : $1_1;
                         $42_1 = HEAP32[$16_1 >> 2];
                         $45_1 = HEAP32[$16_1 + 4 >> 2];
                         HEAP32[$0_1 >> 2] = $42_1;
                         HEAP32[$0_1 + 4 >> 2] = $45_1;
                         HEAPF32[$1_1 + 28 >> 2] = $44_1;
                         HEAP8[$1_1 + 24 | 0] = $39_1;
                         $39_1 = HEAP32[$16_1 + 12 >> 2];
                         HEAP32[$0_1 + 8 >> 2] = HEAP32[$16_1 + 8 >> 2];
                         HEAP32[$0_1 + 12 >> 2] = $39_1;
                        }
                        $15_1 = $15_1 + 36 | 0;
                        $27_1 = $27_1 - 1 | 0;
                        if ($27_1) {
                         continue
                        }
                        break;
                       };
                      }
                      $15_1 = HEAP32[$0_1 + 12 >> 2];
                      $1_1 = $2_1 + 352 | 0;
                      HEAP32[$1_1 + 8 >> 2] = HEAP32[$0_1 + 8 >> 2];
                      HEAP32[$1_1 + 12 >> 2] = $15_1;
                      $15_1 = HEAP32[$0_1 + 4 >> 2];
                      HEAP32[$1_1 >> 2] = HEAP32[$0_1 >> 2];
                      HEAP32[$1_1 + 4 >> 2] = $15_1;
                      $0_1 = HEAPU8[$2_1 + 360 | 0];
                      if (($0_1 | 0) == 2) {
                       break block59
                      }
                      $1_1 = HEAP32[$3_1 + 324 >> 2] - HEAPU16[$2_1 + 356 >> 1] | 0;
                      if (($1_1 | 0) == HEAP32[$2_1 + 336 >> 2]) {
                       break block59
                      }
                      $15_1 = HEAPU16[$2_1 + 358 >> 1];
                      HEAP32[$2_1 + 336 >> 2] = $1_1;
                      block62 : {
                       if ($11_1 >>> 0 <= 8) {
                        block61 : {
                         $1_1 = $11_1 << 2;
                         $16_1 = HEAP32[$1_1 + 1049592 >> 2];
                         if ($16_1 >>> 0 > $17_1 >>> 0) {
                          if ($0_1 & 1) {
                           break block61
                          }
                          if ($15_1 >>> 0 <= 6) {
                           break block62
                          }
                          $40_1 = 14;
                          HEAP16[$2_1 + 346 >> 1] = 14;
                          HEAP32[$2_1 + 320 >> 2] = $9_1 >>> 0 < 50 ? $6_1 : $4_1;
                          break block59;
                         }
                         if ($17_1 >>> 0 >= $16_1 + HEAP32[$1_1 + 1049628 >> 2] >>> 0) {
                          break block59
                         }
                         if (HEAPU16[$2_1 + 176 >> 1]) {
                          break block59
                         }
                         $99($19_1, $2_1 + 316 | 0, 36);
                         $0_1 = 128;
                         break block50;
                        }
                        if (!($5_1 > Math_fround(190.0))) {
                         break block62
                        }
                        if ($9_1 >>> 0 >= HEAPU32[$38_1 + 1051168 >> 2]) {
                         break block62
                        }
                        $99($19_1, $2_1 + 316 | 0, 36);
                        $0_1 = $4_1 | 4;
                        break block50;
                       }
                       $86($11_1, 9, 1049664);
                       wasm2js_trap();
                      }
                      HEAP16[$2_1 + 348 >> 1] = 18;
                      $4_1 = ($9_1 ^ -1) & 1;
                      HEAP8[$2_1 + 350 | 0] = $4_1;
                      break block63;
                     }
                     if (!($14_1 & 65535)) {
                      break block64
                     }
                     $4_1 = HEAPU8[$2_1 + 350 | 0];
                    }
                    $99($19_1, $2_1 + 316 | 0, 36);
                    $0_1 = $6_1 | $4_1 << 3 & 248;
                    break block50;
                   }
                   block74 : {
                    block66 : {
                     block73 : {
                      block71 : {
                       block72 : {
                        block68 : {
                         block65 : {
                          if ($52_1 >= Math_fround(295.5) & $12_1 >= Math_fround(0.0)) {
                           break block65
                          }
                          if (!($5_1 < Math_fround(120.0))) {
                           break block65
                          }
                          if (!($12_1 > Math_fround(-3.0))) {
                           break block65
                          }
                          if (HEAP32[$2_1 + 328 >> 2] == ($22_1 | 0)) {
                           break block65
                          }
                          if ($10_1 - 11 >>> 0 < 2) {
                           break block66
                          }
                          block67 : {
                           switch ($10_1 - 21 | 0) {
                           case 0:
                            break block66;
                           case 2:
                            break block68;
                           default:
                            break block67;
                           };
                          }
                          HEAP32[$2_1 + 328 >> 2] = $22_1;
                          if ($11_1 >>> 0 <= 8) {
                           if ($17_1 >>> 0 >= HEAPU32[($11_1 << 2) + 1049680 >> 2]) {
                            break block65
                           }
                           block70 : {
                            block69 : {
                             switch ($28_1 | 0) {
                             case 0:
                             case 3:
                              break block69;
                             default:
                              break block70;
                             };
                            }
                            if (HEAPU16[$2_1 + 178 >> 1]) {
                             break block70
                            }
                            $99($19_1, $2_1 + 316 | 0, 36);
                            $0_1 = 72;
                            break block50;
                           }
                           if ($9_1 >>> 0 >= 35) {
                            HEAP8[$2_1 + 350 | 0] = 0;
                            HEAP16[$2_1 + 348 >> 1] = 20;
                            break block65;
                           }
                           $99($19_1, $2_1 + 316 | 0, 36);
                           $0_1 = 32;
                           break block50;
                          }
                          $86($11_1, 9, 1049716);
                          wasm2js_trap();
                         }
                         if ($10_1 >>> 0 > 23) {
                          break block66
                         }
                         if (1 << $10_1 & 1017728) {
                          break block71
                         }
                         if (($10_1 | 0) == 20) {
                          break block72
                         }
                         if (($10_1 | 0) != 23) {
                          break block66
                         }
                        }
                        if ($47_1 >>> 0 <= 6) {
                         break block66
                        }
                        break block73;
                       }
                       if ($24_1 >>> 0 < 7) {
                        break block66
                       }
                       if (!($48_1 & 1)) {
                        break block73
                       }
                       break block66;
                      }
                      $0_1 = $20($32_1, $10_1);
                      if ($49_1 >>> 0 <= ($24_1 + 8 & 65535) >>> 0) {
                       break block66
                      }
                      if (($0_1 & 65535) >>> 0 >= $24_1 >>> 0) {
                       break block66
                      }
                     }
                     if (!(Math_fround($43_1 + Math_fround(26.0)) > $5_1)) {
                      break block66
                     }
                     if (HEAP32[$2_1 + 332 >> 2] == ($22_1 | 0)) {
                      break block66
                     }
                     HEAP32[$2_1 + 332 >> 2] = $22_1;
                     if ($11_1 >>> 0 > 8) {
                      break block74
                     }
                     if ($17_1 >>> 0 >= HEAPU32[($11_1 << 2) + 1049732 >> 2]) {
                      break block66
                     }
                     $99($19_1, $2_1 + 316 | 0, 36);
                     if (HEAP32[$2_1 + 140 >> 2] > 99) {
                      $0_1 = 256;
                      if ($9_1 >>> 0 < Math_imul($11_1, 6) + 40 >>> 0) {
                       break block50
                      }
                     }
                     $0_1 = $9_1 >>> 0 < 60 ? 32 : 16;
                     break block50;
                    }
                    block77 : {
                     block76 : {
                      block75 : {
                       if ($29_1 >>> 0 > 1) {
                        break block75
                       }
                       if (!($5_1 > Math_fround(70.0))) {
                        break block75
                       }
                       if ($40_1 & 65535) {
                        break block76
                       }
                      }
                      if ($29_1 >>> 0 >= 2) {
                       break block77
                      }
                      $9_1 = $2_1 + 316 | 0;
                      $16_1 = $2_1 + 216 | 0;
                      $24_1 = 0;
                      $27_1 = 0;
                      $12_1 = Math_fround(86.0);
                      $1_1 = 62;
                      $14_1 = 22;
                      $0_1 = 14;
                      $22_1 = $2_1 + 116 | 0;
                      $32_1 = HEAPU8[$22_1 + 91 | 0];
                      $15_1 = $32_1;
                      block84 : {
                       block83 : {
                        switch ($15_1 - 1 | 0) {
                        case 0:
                         $15_1 = 0;
                         $12_1 = Math_fround(85.0);
                         $1_1 = 58;
                         $14_1 = 10;
                         $0_1 = 26;
                         break block84;
                        case 1:
                         $24_1 = 1;
                         $12_1 = Math_fround(85.0);
                         $1_1 = 44;
                         $15_1 = 34;
                         $14_1 = 18;
                         $0_1 = 10;
                         break block84;
                        case 2:
                         $27_1 = 1;
                         $15_1 = 0;
                         $12_1 = Math_fround(100.0);
                         $1_1 = 48;
                         $14_1 = 14;
                         $0_1 = 10;
                         break block84;
                        case 3:
                         $24_1 = 1;
                         $12_1 = Math_fround(82.0);
                         $1_1 = 26;
                         $15_1 = 52;
                         $14_1 = 10;
                         $0_1 = 8;
                         $27_1 = 1;
                         break block84;
                        case 4:
                         $24_1 = 1;
                         $12_1 = Math_fround(87.0);
                         $1_1 = 46;
                         $15_1 = 36;
                         $14_1 = 14;
                         $0_1 = 16;
                         break block84;
                        case 5:
                         break block83;
                        default:
                         break block84;
                        };
                       }
                       $24_1 = 1;
                       $12_1 = Math_fround(84.0);
                       $1_1 = 48;
                       $15_1 = 34;
                       $14_1 = 20;
                       $0_1 = 12;
                      }
                      block88 : {
                       block85 : {
                        block86 : {
                         if ($11_1 >>> 0 < 9) {
                          HEAP32[$9_1 + 4 >> 2] = 0;
                          $10_1 = HEAP32[$3_1 + 332 >> 2];
                          $10_1 = $10_1 << 13 ^ $10_1;
                          $10_1 = $10_1 >>> 17 ^ $10_1;
                          $17_1 = $10_1 << 5 ^ $10_1;
                          $10_1 = $17_1 << 13 ^ $17_1;
                          $10_1 = $10_1 >>> 17 ^ $10_1;
                          $10_1 = $10_1 << 5 ^ $10_1;
                          HEAP32[$3_1 + 332 >> 2] = $10_1;
                          $10_1 = ($10_1 >>> 8 >>> 0) % 100 | 0;
                          $28_1 = HEAP32[($11_1 << 2) + 1049800 >> 2];
                          HEAP16[$9_1 + 28 >> 1] = ($10_1 >>> 0) % (($28_1 >>> 0 <= 1 ? 1 : $28_1) >>> 0) + ($28_1 >>> 1);
                          $17_1 = ($17_1 >>> 8 >>> 0) % 100 | 0;
                          $29_1 = $11_1 << 3;
                          $28_1 = HEAPU16[$22_1 + 62 >> 1];
                          if (HEAP32[$22_1 + 28 >> 2] < 1e3) {
                           break block85
                          }
                          if (HEAPU8[$22_1 + 69 | 0]) {
                           break block85
                          }
                          if (!($5_1 > Math_fround(160.0))) {
                           block87 : {
                            $38_1 = HEAPU8[$16_1 + 90 | 0];
                            switch ($38_1 - 21 | 0) {
                            case 1:
                             break block85;
                            case 0:
                            case 2:
                             break block86;
                            default:
                             break block87;
                            };
                           }
                           if ($38_1 - 11 >>> 0 >= 2) {
                            break block85
                           }
                           break block86;
                          }
                          break block86;
                         }
                         $86($11_1, 9, 1049836);
                         wasm2js_trap();
                        }
                        if ($10_1 >>> 0 >= $29_1 + 16 >>> 0) {
                         break block85
                        }
                        $0_1 = 512;
                        break block88;
                       }
                       block89 : {
                        if (HEAP32[$22_1 + 24 >> 2] <= 99) {
                         break block89
                        }
                        block90 : {
                         block91 : {
                          $22_1 = HEAPU8[$16_1 + 90 | 0];
                          switch ($22_1 - 21 | 0) {
                          case 0:
                          case 2:
                           break block89;
                          case 1:
                           break block90;
                          default:
                           break block91;
                          };
                         }
                         if ($22_1 - 11 >>> 0 < 2) {
                          break block89
                         }
                        }
                        if (!$27_1 & ($5_1 < Math_fround(150.0) ^ -1)) {
                         break block89
                        }
                        if ($17_1 >>> 0 >= Math_imul($11_1, 3) + 10 >>> 0) {
                         break block89
                        }
                        $0_1 = 256;
                        break block88;
                       }
                       block97 : {
                        block109 : {
                         block98 : {
                          block94 : {
                           block107 : {
                            block96 : {
                             block95 : {
                              block92 : {
                               block93 : {
                                if (!($5_1 > Math_fround(250.0))) {
                                 if ($5_1 > $12_1) {
                                  break block92
                                 }
                                 $1_1 = 1;
                                 if (HEAPU8[$16_1 + 44 | 0] & 8) {
                                  $1_1 = !(HEAPF32[$16_1 + 4 >> 2] >= Math_fround(295.5)) | !(HEAPF32[$16_1 + 12 >> 2] >= Math_fround(0.0))
                                 }
                                 if ($5_1 < Math_fround(62.0)) {
                                  break block93
                                 }
                                 break block94;
                                }
                                if (!$28_1 & $15_1 >>> 0 > $17_1 >>> 0) {
                                 break block95
                                }
                                if ($10_1 >>> 0 < 18) {
                                 break block96
                                }
                                if ($10_1 >>> 0 < ($14_1 >>> 1 | 0) + 18 >>> 0) {
                                 break block97
                                }
                                HEAP32[$9_1 + 4 >> 2] = $4_1;
                                HEAP16[$9_1 + 28 >> 1] = 0;
                                HEAP16[$9_1 + 30 >> 1] = (($17_1 >>> 0) % 20 | 0) + 14;
                                $0_1 = $4_1;
                                break block88;
                               }
                               if ($17_1 >>> 0 >= (HEAPU8[$16_1 + 90 | 0] == 2 ? 12 : 0) + $0_1 >>> 0) {
                                break block94
                               }
                               $0_1 = ($10_1 >>> 0 < 65 ? $4_1 : $6_1) | 32;
                               break block88;
                              }
                              block104 : {
                               block106 : {
                                block105 : {
                                 block103 : {
                                  block102 : {
                                   block101 : {
                                    block100 : {
                                     block99 : {
                                      if ($1_1 >>> 0 <= $17_1 >>> 0) {
                                       if ($17_1 >>> 0 < $1_1 + $14_1 >>> 0) {
                                        break block97
                                       }
                                       if (!$28_1 & ($10_1 >>> 0 < 60 & $24_1)) {
                                        break block98
                                       }
                                       if ($10_1 >>> 0 < 30) {
                                        break block99
                                       }
                                       HEAP32[$9_1 + 28 >> 2] = 655360;
                                       $0_1 = $6_1 | 8;
                                       HEAP32[$9_1 + 4 >> 2] = $0_1;
                                       break block88;
                                      }
                                      if (!$28_1) {
                                       if ($10_1 >>> 0 < (($29_1 + 30 & 255) >>> 0) / 3 >>> 0) {
                                        break block100
                                       }
                                      }
                                      if ($10_1 >>> 0 > 82) {
                                       break block101
                                      }
                                      HEAP32[$9_1 + 4 >> 2] = $4_1;
                                      HEAP16[$9_1 + 28 >> 1] = 0;
                                      HEAP16[$9_1 + 30 >> 1] = (($10_1 >>> 0) % 14 | 0) + 8;
                                      $0_1 = $4_1;
                                      break block88;
                                     }
                                     HEAP32[$9_1 + 4 >> 2] = $6_1;
                                     HEAP16[$9_1 + 28 >> 1] = 0;
                                     HEAP16[$9_1 + 30 >> 1] = (($17_1 >>> 0) % 12 | 0) + 8;
                                     $0_1 = $6_1;
                                     break block88;
                                    }
                                    switch ($32_1 - 1 | 0) {
                                    case 0:
                                     break block102;
                                    case 1:
                                     break block103;
                                    case 4:
                                     break block105;
                                    case 5:
                                     break block106;
                                    default:
                                     break block104;
                                    };
                                   }
                                   $0_1 = $4_1 | 128;
                                   break block88;
                                  }
                                  if ($17_1 & 1) {
                                   break block104
                                  }
                                  break block107;
                                 }
                                 if (!($17_1 & 1)) {
                                  break block107
                                 }
                                 break block104;
                                }
                                if (!($17_1 & 1)) {
                                 break block107
                                }
                                break block104;
                               }
                               if (!($5_1 < Math_fround(150.0))) {
                                break block104
                               }
                               if (!(($17_1 >>> 0) % 3 | 0)) {
                                break block107
                               }
                              }
                              $0_1 = $5_1 > Math_fround(175.0) ? ($24_1 ? 64 : $4_1) : 64;
                              break block88;
                             }
                             $0_1 = ($32_1 | 0) != 4 ? 64 : $10_1 >>> 0 < 40 ? 72 : 64;
                             break block88;
                            }
                            $0_1 = $4_1 | 128;
                            break block88;
                           }
                           $0_1 = 72;
                           break block88;
                          }
                          $0_1 = 16;
                          if ($10_1 >>> 0 < 34) {
                           break block88
                          }
                          $0_1 = 24;
                          if ($10_1 >>> 0 < 46) {
                           break block88
                          }
                          $0_1 = 32;
                          if ($10_1 >>> 0 < 61) {
                           break block88
                          }
                          block108 : {
                           if ($10_1 >>> 0 > 68) {
                            break block108
                           }
                           if (!($11_1 >>> 0 < 3 | $1_1)) {
                            break block108
                           }
                           $0_1 = 40;
                           break block88;
                          }
                          if ($10_1 >>> 0 <= 75) {
                           break block97
                          }
                          if ($28_1) {
                           break block109
                          }
                          if ($10_1 >>> 0 >= 82) {
                           break block109
                          }
                         }
                         $0_1 = 64;
                         break block88;
                        }
                        $0_1 = $6_1 | 128;
                        if ($10_1 >>> 0 <= 86) {
                         break block88
                        }
                        HEAP16[$9_1 + 28 >> 1] = 0;
                        HEAP16[$9_1 + 30 >> 1] = (($17_1 >>> 0) % 12 | 0) + 10;
                        $0_1 = $17_1 >>> 0 < 50 ? $6_1 : $6_1 | 8;
                        HEAP32[$9_1 + 4 >> 2] = $0_1;
                        break block88;
                       }
                       HEAP8[$9_1 + 35 | 0] = 1;
                       $0_1 = $4_1 | 4;
                      }
                      $99($19_1, $9_1, 36);
                      break block50;
                     }
                     $0_1 = HEAP32[$2_1 + 320 >> 2];
                     $99($19_1, $2_1 + 316 | 0, 36);
                     break block50;
                    }
                    $0_1 = HEAP32[$2_1 + 320 >> 2];
                    $99($19_1, $2_1 + 316 | 0, 36);
                    $0_1 = $5_1 > Math_fround(300.0) ? $4_1 : $0_1 & 11;
                    break block50;
                   }
                   $86($11_1, 9, 1049768);
                   wasm2js_trap();
                  }
                  $99($19_1, $2_1 + 316 | 0, 36);
                 }
                 $0_1 = (HEAP32[$19_1 >> 2] ^ -1 | -1009) & $0_1;
                 HEAP32[$19_1 >> 2] = $0_1;
                }
                $8($3_1, $7_1, $0_1);
               }
               HEAP32[$18_1 >> 2] = $0_1;
               $7_1 = 1;
               $1_1 = $26_1 & 1;
               $4_1 = $2_1 + 116 | 0;
               $26_1 = 0;
               $0_1 = $8_1;
               $18_1 = $13_1;
               if ($1_1) {
                continue
               }
               break;
              };
              $4_1 = HEAP32[$2_1 + 16 >> 2];
              $19($3_1, 0, $4_1);
              $8_1 = HEAP32[$2_1 + 20 >> 2];
              $19($3_1, 1, $8_1);
              $18_1 = 1;
              $7_1 = 0;
              while (1) {
               $0_1 = Math_imul($7_1, 100) + $25_1 | 0;
               block110 : {
                if (HEAPU8[$0_1 + 90 | 0] != 21) {
                 break block110
                }
                if (HEAPU8[(Math_imul($7_1 ^ 1, 100) + $25_1 | 0) + 90 | 0] == 20) {
                 break block110
                }
                HEAP16[$0_1 + 92 >> 1] = 0;
                HEAP8[$0_1 + 70 | 0] = 0;
                HEAP16[$0_1 + 50 >> 1] = 0;
                HEAP16[$0_1 + 52 >> 1] = 0;
                HEAP8[$0_1 + 90 | 0] = 0;
                HEAP8[$0_1 + 73 | 0] = 0;
                HEAP32[$0_1 + 32 >> 2] = HEAP32[$0_1 + 32 >> 2] + 1;
               }
               $7_1 = 1;
               $0_1 = $18_1 & 1;
               $18_1 = 0;
               if ($0_1) {
                continue
               }
               break;
              };
              $5_1 = Math_fround(HEAPF32[$3_1 + 220 >> 2] - HEAPF32[$3_1 + 120 >> 2]);
              if (!(Math_fround(Math_abs($5_1)) <= Math_fround(4.0))) {
               $0_1 = 0;
               HEAP32[$2_1 + 224 >> 2] = 0;
               HEAP32[$2_1 + 232 >> 2] = 1;
               $1_1 = $5_1 >= Math_fround(0.0);
               HEAP8[$2_1 + 236 | 0] = $1_1 ? -1 : 1;
               HEAP8[$2_1 + 228 | 0] = $1_1 ? 1 : -1;
               $6_1 = $2_1 + 224 | 0;
               while (1) {
                block111 : {
                 block112 : {
                  $1_1 = $0_1;
                  $13_1 = $6_1 + ($0_1 << 3) | 0;
                  $0_1 = HEAP32[$13_1 >> 2];
                  if ($0_1 >>> 0 < 2) {
                   $0_1 = Math_imul($0_1, 100) + $25_1 | 0;
                   if (!(HEAPF32[$0_1 + 4 >> 2] >= Math_fround(295.5))) {
                    break block111
                   }
                   if (!(HEAPF32[$0_1 + 12 >> 2] >= Math_fround(0.0))) {
                    break block111
                   }
                   $11_1 = HEAPU8[$0_1 + 90 | 0];
                   if ($11_1 >>> 0 > 22) {
                    break block111
                   }
                   if (1 << $11_1 & 4194351) {
                    break block112
                   }
                   break block111;
                  }
                  $86($0_1, 2, 1050096);
                  wasm2js_trap();
                 }
                 HEAP8[$0_1 + 68 | 0] = HEAPU8[$13_1 + 4 | 0];
                }
                $0_1 = 1;
                if (!($1_1 & 1)) {
                 continue
                }
                break;
               };
              }
              $28($3_1, 0);
              $28($3_1, 1);
              $24($3_1);
              $0_1 = HEAPU8[$3_1 + 210 | 0];
              block113 : {
               if (($0_1 | 0) == 21) {
                break block113
               }
               if (HEAPU8[$3_1 + 216 | 0] ? ($0_1 | 0) == 12 : 0) {
                break block113
               }
               $0_1 = HEAPU8[$3_1 + 310 | 0];
               if (($0_1 | 0) == 21) {
                break block113
               }
               if (HEAPU8[$3_1 + 316 | 0] ? ($0_1 | 0) == 12 : 0) {
                break block113
               }
               if (Math_fround(Math_abs(Math_fround(HEAPF32[$3_1 + 124 >> 2] - HEAPF32[$3_1 + 224 >> 2]))) >= Math_fround(54.0)) {
                break block113
               }
               $12_1 = HEAPF32[$3_1 + 220 >> 2];
               $20_1 = HEAPF32[$3_1 + 120 >> 2];
               $5_1 = Math_fround($12_1 - $20_1);
               $21_1 = Math_fround(Math_abs($5_1));
               if ($21_1 >= Math_fround(44.0)) {
                break block113
               }
               $21_1 = Math_fround(Math_fround(Math_fround(44.0) - $21_1) * Math_fround(.5));
               if ($5_1 > Math_fround(0.0)) {
                $5_1 = Math_fround(1.0)
               } else {
                $5_1 = $5_1 == Math_fround(0.0) ? (HEAP8[$3_1 + 188 | 0] > 0 ? Math_fround(1.0) : Math_fround(-1.0)) : Math_fround(-1.0)
               }
               $5_1 = Math_fround($21_1 * $5_1);
               HEAPF32[$3_1 + 220 >> 2] = $12_1 + $5_1;
               HEAPF32[$3_1 + 120 >> 2] = $20_1 - $5_1;
               $0_1 = 0;
               while (1) {
                $1_1 = Math_imul($0_1, 100) + $25_1 | 0;
                $5_1 = HEAPF32[$1_1 >> 2];
                $12_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
                $12_1 = $12_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $12_1;
                if ($5_1 != $12_1) {
                 HEAPF32[$1_1 >> 2] = $12_1;
                 $0_1 = Math_imul($0_1 ^ 1, 100) + $25_1 | 0;
                 $5_1 = Math_fround(Math_fround($12_1 + HEAPF32[$0_1 >> 2]) - $5_1);
                 $5_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
                 HEAPF32[$0_1 >> 2] = $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1;
                }
                $0_1 = 1;
                $1_1 = $7_1 & 1;
                $7_1 = 0;
                if ($1_1) {
                 continue
                }
                break;
               };
              }
              $0_1 = $2_1 + 24 | 0;
              $25($0_1, $3_1, 0);
              $25($2_1 + 68 | 0, $3_1, 1);
              if (HEAPU8[$2_1 + 64 | 0] != 2) {
               HEAP32[$2_1 + 220 >> 2] = -1;
               $30($3_1, 0, 1, $0_1, $8_1, $2_1 + 216 | 0);
              }
              if (HEAPU8[$2_1 + 108 | 0] != 2) {
               HEAP32[$2_1 + 220 >> 2] = -1;
               $30($3_1, 1, 0, $2_1 + 68 | 0, $4_1, $2_1 + 216 | 0);
              }
              $11_1 = HEAP32[$3_1 + 8 >> 2];
              if ($11_1) {
               $1_1 = 0;
               $4_1 = 0;
               while (1) {
                $7_1 = $1_1;
                $8_1 = $4_1;
                $4_1 = $4_1 + 1 | 0;
                $0_1 = $4_1;
                $14_1 = HEAP32[$3_1 + 8 >> 2];
                if ($0_1 >>> 0 < $14_1 >>> 0) {
                 while (1) {
                  block115 : {
                   block119 : {
                    block118 : {
                     block117 : {
                      block116 : {
                       block114 : {
                        $6_1 = HEAP32[$3_1 + 8 >> 2];
                        if ($6_1 >>> 0 > $8_1 >>> 0) {
                         if ($0_1 >>> 0 >= $6_1 >>> 0) {
                          break block114
                         }
                         $13_1 = HEAP32[$3_1 + 4 >> 2];
                         $6_1 = $13_1 + Math_imul($8_1, 36) | 0;
                         $13_1 = $7_1 + $13_1 | 0;
                         if (HEAPU8[$6_1 + 30 | 0] == HEAPU8[$13_1 + 66 | 0]) {
                          break block115
                         }
                         $9_1 = HEAPU8[$6_1 + 31 | 0];
                         if (1 << $9_1 & 352 ? $9_1 >>> 0 <= 8 : 0) {
                          break block115
                         }
                         $9_1 = HEAPU8[$13_1 + 67 | 0];
                         if (1 << $9_1 & 352 ? $9_1 >>> 0 <= 8 : 0) {
                          break block115
                         }
                         if (!HEAPU16[$6_1 + 24 >> 1]) {
                          break block115
                         }
                         if (!HEAPU16[$13_1 + 60 >> 1]) {
                          break block115
                         }
                         $5_1 = HEAPF32[$6_1 >> 2];
                         $12_1 = HEAPF32[$13_1 + 36 >> 2];
                         if (!(Math_fround(Math_abs(Math_fround($5_1 - $12_1))) < Math_fround(Math_fround(HEAPF32[$6_1 + 12 >> 2] + HEAPF32[$13_1 + 48 >> 2]) * Math_fround(.5)))) {
                          break block115
                         }
                         $20_1 = HEAPF32[$6_1 + 4 >> 2];
                         $21_1 = HEAPF32[$13_1 + 40 >> 2];
                         if (!(Math_fround(Math_abs(Math_fround($20_1 - $21_1))) < Math_fround(Math_fround(HEAPF32[$6_1 + 16 >> 2] + HEAPF32[$13_1 + 52 >> 2]) * Math_fround(.5)))) {
                          break block115
                         }
                         $9_1 = HEAPU8[$6_1 + 34 | 0];
                         $13_1 = HEAPU8[$13_1 + 70 | 0];
                         if (($9_1 | 0) != ($13_1 | 0)) {
                          if ($13_1) {
                           break block116
                          }
                          break block117;
                         }
                         HEAP16[$6_1 + 24 >> 1] = 0;
                         break block118;
                        }
                        $86($8_1, $6_1, 1050192);
                        wasm2js_trap();
                       }
                       $86($0_1, $6_1, 1050208);
                       wasm2js_trap();
                      }
                      HEAP16[$6_1 + 24 >> 1] = 0;
                     }
                     if (!$9_1) {
                      break block119
                     }
                    }
                    $6_1 = HEAP32[$3_1 + 8 >> 2];
                    if ($6_1 >>> 0 > $0_1 >>> 0) {
                     HEAP16[(HEAP32[$3_1 + 4 >> 2] + $7_1 | 0) + 60 >> 1] = 0;
                     break block119;
                    }
                    $86($0_1, $6_1, 1050224);
                    wasm2js_trap();
                   }
                   $10($3_1, 2, Math_fround(Math_fround($5_1 + $12_1) * Math_fround(.5)), Math_fround(Math_fround($20_1 + $21_1) * Math_fround(.5)), 14);
                   $11($3_1, 1050184, 5);
                  }
                  $7_1 = $7_1 + 36 | 0;
                  $0_1 = $0_1 + 1 | 0;
                  if (($14_1 | 0) != ($0_1 | 0)) {
                   continue
                  }
                  break;
                 }
                }
                $1_1 = $1_1 + 36 | 0;
                if (($4_1 | 0) != ($11_1 | 0)) {
                 continue
                }
                break;
               };
              }
              $4_1 = 1;
              while (1) {
               $0_1 = Math_imul($18_1, 100) + $25_1 | 0;
               block120 : {
                if (HEAPU8[$0_1 + 91 | 0] != 3) {
                 break block120
                }
                if (HEAPU8[$0_1 + 90 | 0] != 19) {
                 break block120
                }
                if ((HEAPU16[$0_1 + 50 >> 1] - 4 & 65535) >>> 0 > 18) {
                 break block120
                }
                $8_1 = HEAP32[$3_1 + 8 >> 2];
                if (!$8_1) {
                 break block120
                }
                $5_1 = Math_fround(HEAPF32[$0_1 + 4 >> 2] + Math_fround(-46.0));
                $12_1 = HEAPF32[$0_1 >> 2];
                $7_1 = 0;
                $0_1 = 0;
                while (1) {
                 block121 : {
                  $1_1 = HEAP32[$3_1 + 8 >> 2];
                  if ($1_1 >>> 0 > $0_1 >>> 0) {
                   $1_1 = HEAP32[$3_1 + 4 >> 2] + $7_1 | 0;
                   if (HEAPU8[$1_1 + 30 | 0] == ($18_1 | 0)) {
                    break block121
                   }
                   $6_1 = HEAPU8[$1_1 + 31 | 0];
                   if (1 << $6_1 & 352 ? $6_1 >>> 0 <= 8 : 0) {
                    break block121
                   }
                   if (HEAPU8[$1_1 + 34 | 0]) {
                    break block121
                   }
                   $6_1 = $1_1 + 24 | 0;
                   if (!HEAPU16[$6_1 >> 1]) {
                    break block121
                   }
                   $20_1 = HEAPF32[$1_1 >> 2];
                   if (!(Math_fround(Math_abs(Math_fround($20_1 - $12_1))) < Math_fround(78.0))) {
                    break block121
                   }
                   $21_1 = HEAPF32[$1_1 + 4 >> 2];
                   if (!(Math_fround(Math_abs(Math_fround($21_1 - $5_1))) < Math_fround(60.0))) {
                    break block121
                   }
                   HEAP16[$6_1 >> 1] = 0;
                   $10($3_1, 2, $20_1, $21_1, 14);
                   $11($3_1, 1050184, 5);
                   break block121;
                  }
                  $86($0_1, $1_1, 1050168);
                  wasm2js_trap();
                 }
                 $7_1 = $7_1 + 36 | 0;
                 $0_1 = $0_1 + 1 | 0;
                 if (($8_1 | 0) != ($0_1 | 0)) {
                  continue
                 }
                 break;
                };
               }
               $18_1 = 1;
               $0_1 = $4_1 & 1;
               $4_1 = 0;
               if ($0_1) {
                continue
               }
               break;
              };
              $15_1 = HEAP32[$3_1 + 8 >> 2];
              if ($15_1) {
               $8_1 = $2_1 + 220 | 0;
               $18_1 = 0;
               $7_1 = 0;
               while (1) {
                block122 : {
                 block127 : {
                  block129 : {
                   block128 : {
                    block123 : {
                     $0_1 = HEAP32[$3_1 + 8 >> 2];
                     if ($0_1 >>> 0 > $7_1 >>> 0) {
                      $0_1 = HEAP32[$3_1 + 4 >> 2] + $18_1 | 0;
                      $6_1 = $0_1 + 24 | 0;
                      $13_1 = HEAPU16[$6_1 >> 1];
                      if (!$13_1) {
                       break block122
                      }
                      $1_1 = HEAPU8[$0_1 + 30 | 0];
                      if ($1_1 >>> 0 > 1) {
                       break block123
                      }
                      $11_1 = Math_imul($1_1, 100) + $25_1 | 0;
                      $14_1 = 0;
                      $1_1 = Math_imul(1 - $1_1 | 0, 100) + $25_1 | 0;
                      block124 : {
                       if (HEAPU16[$1_1 + 56 >> 1]) {
                        break block124
                       }
                       $4_1 = HEAPU8[$1_1 + 90 | 0];
                       block125 : {
                        if ($4_1 >>> 0 > 22) {
                         break block125
                        }
                        if (1 << $4_1 & 6316032) {
                         break block124
                        }
                        if (($4_1 | 0) != 12) {
                         break block125
                        }
                        if (HEAPU8[$1_1 + 96 | 0]) {
                         break block124
                        }
                        if (HEAPU8[$1_1 + 72 | 0] >= 4) {
                         break block124
                        }
                       }
                       $14_1 = HEAPF32[$1_1 + 4 >> 2] >= Math_fround(295.5) & HEAPF32[$1_1 + 12 >> 2] >= Math_fround(0.0);
                      }
                      $12_1 = HEAPF32[$11_1 >> 2];
                      $20_1 = HEAPF32[$1_1 >> 2];
                      HEAP16[$6_1 >> 1] = $13_1 - 1;
                      $4_1 = $0_1 + 26 | 0;
                      $13_1 = HEAPU16[$4_1 >> 1] + 1 | 0;
                      HEAP16[$4_1 >> 1] = $13_1;
                      $11_1 = $0_1 + 33 | 0;
                      $4_1 = HEAPU8[$11_1 | 0];
                      HEAP8[$11_1 | 0] = $4_1 - (($4_1 | 0) != 0);
                      $10_1 = $0_1 + 28 | 0;
                      $9_1 = HEAPU16[$10_1 >> 1];
                      HEAP16[$10_1 >> 1] = $9_1 - (($9_1 | 0) != 0);
                      $9_1 = HEAPU8[$0_1 + 31 | 0];
                      block126 : {
                       if (($9_1 | 0) != 7) {
                        $5_1 = HEAPF32[$0_1 + 8 >> 2];
                        break block126;
                       }
                       $13_1 = $13_1 & 65535;
                       if ($13_1 >>> 0 >= 35) {
                        $13_1 = $0_1 + 8 | 0;
                        $21_1 = HEAPF32[$0_1 >> 2];
                        $5_1 = Math_fround(HEAPF32[$13_1 >> 2] + ($21_1 <= $12_1 ? Math_fround(.699999988079071) : Math_fround(-.699999988079071)));
                        $5_1 = $5_1 < Math_fround(-10.0) ? Math_fround(-10.0) : $5_1;
                        $5_1 = $5_1 > Math_fround(10.0) ? Math_fround(10.0) : $5_1;
                        HEAPF32[$13_1 >> 2] = $5_1;
                        if (!(Math_fround(Math_abs(Math_fround($21_1 - $12_1))) < Math_fround(16.0))) {
                         break block126
                        }
                        break block127;
                       }
                       $10_1 = $0_1 + 8 | 0;
                       $5_1 = Math_fround(HEAPF32[$10_1 >> 2] * Math_fround(.9549999833106995));
                       HEAPF32[$10_1 >> 2] = $5_1;
                       if (($13_1 | 0) == 34) {
                        break block128
                       }
                      }
                      block130 : {
                       if (!HEAPU8[$0_1 + 34 | 0]) {
                        if ($4_1 >>> 0 < 2) {
                         break block129
                        }
                        if (($9_1 | 0) == 1) {
                         break block130
                        }
                        break block129;
                       }
                       if ($4_1 >>> 0 < 2) {
                        break block129
                       }
                      }
                      $5_1 = Math_fround($5_1 * Math_fround(.30000001192092896));
                      break block129;
                     }
                     $86($7_1, $0_1, 1050112);
                     wasm2js_trap();
                    }
                    $86($1_1, 2, 1050128);
                    wasm2js_trap();
                   }
                   HEAP8[$11_1 | 0] = 0;
                   HEAP8[$0_1 + 32 | 0] = 1;
                  }
                  $5_1 = Math_fround($5_1 + HEAPF32[$0_1 >> 2]);
                  HEAPF32[$0_1 >> 2] = $5_1;
                  if ($5_1 < Math_fround(-16.0)) {
                   break block127
                  }
                  if ($5_1 > Math_fround(1096.0)) {
                   break block127
                  }
                  block131 : {
                   $26_1 = HEAP32[$3_1 + 8 >> 2];
                   if ($26_1 >>> 0 > $7_1 >>> 0) {
                    $0_1 = HEAP32[$3_1 + 4 >> 2] + $18_1 | 0;
                    if (HEAPU8[$0_1 + 31 | 0] != 6) {
                     break block131
                    }
                    if (!(HEAPU16[$0_1 + 28 >> 1] != 0 & $14_1)) {
                     break block131
                    }
                    $5_1 = Math_fround(HEAPF32[$0_1 >> 2] - $20_1);
                    $12_1 = Math_fround(Math_abs($5_1));
                    if (!($12_1 < Math_fround(170.0))) {
                     break block131
                    }
                    if (!($12_1 > Math_fround(6.0))) {
                     break block131
                    }
                    $5_1 = Math_fround(Math_fround((wasm2js_scratch_store_i32(2, (wasm2js_scratch_store_f32($5_1), wasm2js_scratch_load_i32(2)) & -2147483648 | 1065353216), wasm2js_scratch_load_f32()) * Math_fround(1.899999976158142)) + HEAPF32[$1_1 >> 2]);
                    $5_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
                    HEAPF32[$1_1 >> 2] = $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1;
                    break block131;
                   }
                   $86($7_1, $26_1, 1050144);
                   wasm2js_trap();
                  }
                  if (HEAPU16[$0_1 + 28 >> 1] == 1) {
                   $11($3_1, 1050160, 5);
                   $0_1 = HEAPU8[$3_1 + 351 | 0];
                   HEAP8[$3_1 + 351 | 0] = $0_1 >>> 0 <= 4 ? 4 : $0_1;
                   $26_1 = HEAP32[$3_1 + 8 >> 2];
                  }
                  block139 : {
                   block138 : {
                    block132 : {
                     if ($7_1 >>> 0 < $26_1 >>> 0) {
                      $0_1 = HEAP32[$3_1 + 4 >> 2] + $18_1 | 0;
                      $10_1 = HEAPU8[$0_1 + 30 | 0];
                      $6_1 = 1 - $10_1 | 0;
                      if ($6_1 >>> 0 > 1) {
                       break block132
                      }
                      if (HEAPU16[$0_1 + 28 >> 1]) {
                       break block122
                      }
                      $19_1 = $0_1 + 33 | 0;
                      if (HEAPU8[$19_1 | 0]) {
                       break block122
                      }
                      $9_1 = $0_1 + 32 | 0;
                      $17_1 = HEAPU8[$9_1 | 0];
                      $14_1 = $17_1;
                      if (!$17_1) {
                       break block122
                      }
                      $1_1 = Math_imul($6_1, 100) + $25_1 | 0;
                      if (HEAPU16[$1_1 + 56 >> 1]) {
                       break block122
                      }
                      $20_1 = HEAPF32[$0_1 >> 2];
                      $13_1 = HEAPU8[$0_1 + 34 | 0];
                      $11_1 = HEAPU8[$0_1 + 31 | 0];
                      $26_1 = HEAP32[$0_1 + 20 >> 2];
                      $5_1 = HEAPF32[$0_1 + 16 >> 2];
                      $12_1 = HEAPF32[$0_1 + 12 >> 2];
                      $21_1 = HEAPF32[$0_1 + 8 >> 2];
                      $43_1 = HEAPF32[$0_1 + 4 >> 2];
                      $4_1 = HEAPU8[$1_1 + 90 | 0];
                      block133 : {
                       if ($4_1 >>> 0 > 22) {
                        break block133
                       }
                       if (1 << $4_1 & 6316032) {
                        break block122
                       }
                       if (($4_1 | 0) != 12) {
                        break block133
                       }
                       if (HEAPU8[$1_1 + 96 | 0]) {
                        break block122
                       }
                       if (HEAPU8[$1_1 + 72 | 0] > 3) {
                        break block122
                       }
                      }
                      if (Math_fround(Math_abs(Math_fround($20_1 - HEAPF32[$1_1 >> 2]))) > Math_fround(Math_fround($12_1 * Math_fround(.5)) + Math_fround(20.0))) {
                       break block122
                      }
                      $44_1 = HEAPF32[$1_1 + 4 >> 2];
                      $12_1 = $27($1_1);
                      if (Math_fround(Math_abs(Math_fround($43_1 - Math_fround($44_1 - Math_fround($12_1 * Math_fround(.5)))))) > Math_fround(Math_fround($5_1 + $12_1) * Math_fround(.5))) {
                       break block122
                      }
                      block135 : {
                       block134 : {
                        if ($11_1 >>> 0 > 8) {
                         break block134
                        }
                        if (!(1 << $11_1 & 352)) {
                         break block134
                        }
                        $4_1 = 1;
                        $14_1 = $13_1 & 1 ? 30 : 21;
                        $12_1 = Math_fround(1.7999999523162842);
                        $5_1 = Math_fround(-8.399999618530273);
                        $1_1 = 0;
                        break block135;
                       }
                       $1_1 = ($14_1 | 0) == 1;
                       $4_1 = $13_1 & 1;
                       $12_1 = $4_1 ? ($1_1 ? Math_fround(8.600000381469727) : Math_fround(2.5999999046325684)) : Math_fround(4.599999904632568);
                       $14_1 = $4_1 ? 30 : 21;
                       $4_1 = $1_1 & $13_1;
                       $5_1 = Math_fround(-7.0);
                       $1_1 = 1;
                      }
                      HEAP32[$8_1 >> 2] = 0;
                      HEAP32[$8_1 + 4 >> 2] = 0;
                      HEAP32[$8_1 + 8 >> 2] = 0;
                      HEAP32[$8_1 + 12 >> 2] = 0;
                      $17_1 = $17_1 - 1 | 0;
                      HEAP8[$9_1 | 0] = $17_1;
                      HEAP8[$19_1 | 0] = 9;
                      HEAP32[$2_1 + 244 >> 2] = 0;
                      HEAP32[$2_1 + 216 >> 2] = $26_1;
                      HEAP8[$2_1 + 256 | 0] = $13_1;
                      HEAP8[$2_1 + 255 | 0] = 1;
                      HEAP8[$2_1 + 254 | 0] = $4_1;
                      HEAP16[$2_1 + 250 >> 1] = 15;
                      HEAP16[$2_1 + 252 >> 1] = 0;
                      HEAP16[$2_1 + 248 >> 1] = $14_1;
                      HEAPF32[$2_1 + 240 >> 2] = $5_1;
                      HEAPF32[$2_1 + 236 >> 2] = $12_1;
                      block137 : {
                       block136 : {
                        if ($17_1 & 255) {
                         break block136
                        }
                        if (($11_1 | 0) == 7) {
                         break block136
                        }
                        if (!$1_1) {
                         break block137
                        }
                        HEAP16[$0_1 + 24 >> 1] = 0;
                        break block138;
                       }
                       if (($11_1 | 0) == 7) {
                        HEAP8[$9_1 | 0] = 0
                       }
                       if ($1_1) {
                        break block138
                       }
                      }
                      $0_1 = 0;
                      break block139;
                     }
                     $86($7_1, $26_1, 1050240);
                     wasm2js_trap();
                    }
                    $86($6_1, 2, 1050256);
                    wasm2js_trap();
                   }
                   $0_1 = 1;
                  }
                  $1_1 = HEAP32[($2_1 + 16 | 0) + ($6_1 << 2) >> 2];
                  HEAPF32[$2_1 + 124 >> 2] = $21_1;
                  HEAP32[$2_1 + 120 >> 2] = $0_1;
                  HEAPF32[$2_1 + 116 >> 2] = $20_1;
                  if (!$30($3_1, $10_1, $6_1, $2_1 + 216 | 0, $1_1, $2_1 + 116 | 0)) {
                   break block122
                  }
                  $0_1 = HEAP32[$3_1 + 8 >> 2];
                  if ($0_1 >>> 0 > $7_1 >>> 0) {
                   HEAP16[(HEAP32[$3_1 + 4 >> 2] + $18_1 | 0) + 24 >> 1] = 0;
                   break block122;
                  }
                  $86($7_1, $0_1, 1050272);
                  wasm2js_trap();
                 }
                 HEAP16[$6_1 >> 1] = 0;
                }
                $18_1 = $18_1 + 36 | 0;
                $7_1 = $7_1 + 1 | 0;
                if (($15_1 | 0) != ($7_1 | 0)) {
                 continue
                }
                break;
               };
              }
              $0_1 = 0;
              $1_1 = HEAP32[$3_1 + 8 >> 2];
              if ($1_1) {
               block140 : {
                $8_1 = HEAP32[$3_1 + 4 >> 2];
                $4_1 = $8_1 + 60 | 0;
                while (1) {
                 if (!HEAPU16[$4_1 - 36 >> 1]) {
                  if ($1_1 >>> 0 > $0_1 + 1 >>> 0) {
                   $1_1 = $1_1 + ($0_1 ^ -1) | 0;
                   while (1) {
                    if (HEAPU16[$4_1 >> 1]) {
                     $99($8_1 + Math_imul($0_1, 36) | 0, $4_1 - 24 | 0, 36);
                     $0_1 = $0_1 + 1 | 0;
                    }
                    $4_1 = $4_1 + 36 | 0;
                    $1_1 = $1_1 - 1 | 0;
                    if ($1_1) {
                     continue
                    }
                    break;
                   };
                  }
                  HEAP32[$3_1 + 8 >> 2] = $0_1;
                  break block140;
                 }
                 $4_1 = $4_1 + 36 | 0;
                 $0_1 = $0_1 + 1 | 0;
                 if (($1_1 | 0) != ($0_1 | 0)) {
                  continue
                 }
                 break;
                };
               }
              }
              if (HEAPU8[$3_1 + 342 | 0] != 3) {
               $0_1 = HEAP32[$3_1 + 320 >> 2];
               HEAP32[$3_1 + 320 >> 2] = $0_1 - (($0_1 | 0) != 0);
               $1_1 = HEAP32[$3_1 + 236 >> 2];
               $4_1 = HEAP32[$3_1 + 136 >> 2];
               block141 : {
                if ($0_1 >>> 0 < 2) {
                 break block141
                }
                if (($4_1 | 0) <= 0) {
                 break block141
                }
                if (($1_1 | 0) > 0) {
                 break block10
                }
               }
               $18_1 = ($4_1 | 0) <= 0;
               $8_1 = ($1_1 | 0) <= 0;
               $0_1 = 0;
               $4_1 = global$0 - 16 | 0;
               global$0 = $4_1;
               HEAP16[$3_1 + 336 >> 1] = 130;
               HEAP8[$3_1 + 343 | 0] = 2;
               HEAP32[$3_1 + 8 >> 2] = 0;
               $7_1 = 176;
               while (1) {
                HEAP16[$3_1 + $7_1 >> 1] = 0;
                $7_1 = $7_1 + 100 | 0;
                if (($7_1 | 0) != 376) {
                 continue
                }
                break;
               };
               block156 : {
                block155 : {
                 block152 : {
                  block154 : {
                   block147 : {
                    if ($8_1 | $18_1) {
                     $6_1 = $3_1 + 120 | 0;
                     HEAP8[$3_1 + 351 | 0] = 16;
                     HEAP8[$3_1 + 349 | 0] = 14;
                     HEAP8[$3_1 + 350 | 0] = 48;
                     $11($3_1, 1049989, 2);
                     HEAP16[$4_1 + 8 >> 1] = $18_1 | ($8_1 ? 256 : 0);
                     $13_1 = $4_1 + 8 | 0;
                     $7_1 = 0;
                     while (1) {
                      if (HEAPU8[$7_1 + $13_1 | 0]) {
                       $1_1 = $6_1 + Math_imul($7_1, 100) | 0;
                       HEAP16[$1_1 + 92 >> 1] = 0;
                       HEAP8[$1_1 + 70 | 0] = 0;
                       HEAP16[$1_1 + 50 >> 1] = 0;
                       HEAP16[$1_1 + 52 >> 1] = 0;
                       HEAP8[$1_1 + 90 | 0] = 14;
                       HEAP8[$1_1 + 73 | 0] = 0;
                       HEAP32[$1_1 + 32 >> 2] = HEAP32[$1_1 + 32 >> 2] + 1;
                      }
                      $7_1 = 1;
                      $1_1 = $0_1;
                      $0_1 = 1;
                      if (!$1_1) {
                       continue
                      }
                      break;
                     };
                     block150 : {
                      block146 : {
                       block149 : {
                        block148 : {
                         block142 : {
                          if (!$18_1) {
                           if (!$8_1) {
                            break block142
                           }
                           HEAP8[$3_1 + 195 | 0] = HEAPU8[$3_1 + 195 | 0] + 1;
                           block144 : {
                            block145 : {
                             block143 : {
                              $1_1 = HEAP32[$3_1 + 136 >> 2] == HEAP32[$3_1 + 140 >> 2];
                              $0_1 = $1_1 ? 13 : 5;
                              if ($0_1 >>> 0 <= 2147483647) {
                               if ($0_1) {
                                break block143
                               }
                               HEAP32[$4_1 + 8 >> 2] = 1;
                               HEAP32[$4_1 + 4 >> 2] = 0;
                               $8_1 = 0;
                               break block144;
                              }
                              HEAP32[$4_1 + 4 >> 2] = 0;
                              break block145;
                             }
                             $8_1 = $53($0_1, 1);
                             if (!$8_1) {
                              HEAP32[$4_1 + 8 >> 2] = $0_1;
                              HEAP32[$4_1 + 4 >> 2] = 1;
                              break block145;
                             }
                             HEAP32[$4_1 + 8 >> 2] = $8_1;
                             HEAP32[$4_1 + 4 >> 2] = $0_1;
                             $8_1 = 0;
                             break block144;
                            }
                            $8_1 = 1;
                           }
                           HEAP32[$4_1 >> 2] = $8_1;
                           $8_1 = HEAP32[$4_1 + 4 >> 2];
                           if (HEAP32[$4_1 >> 2] == 1) {
                            break block146
                           }
                           $7_1 = HEAP32[$4_1 + 8 >> 2];
                           if ($0_1) {
                            $99($7_1, $1_1 ? 1049996 : 1049991, $0_1)
                           }
                           $4($3_1 + 24 | 0, 1, 1);
                           HEAP32[$3_1 + 32 >> 2] = $0_1;
                           HEAP32[$3_1 + 28 >> 2] = $7_1;
                           HEAP32[$3_1 + 24 >> 2] = $8_1;
                           HEAP32[$3_1 + 328 >> 2] = (HEAP32[$3_1 + 328 >> 2] + (HEAP32[$3_1 + 136 >> 2] + ($1_1 ? 2500 : 1e3) | 0) | 0) + Math_imul(HEAPU32[$3_1 + 320 >> 2] / 60 | 0, 10);
                           break block147;
                          }
                          if ($8_1) {
                           break block148
                          }
                         }
                         HEAP8[$3_1 + 295 | 0] = HEAPU8[$3_1 + 295 | 0] + 1;
                         $0_1 = $53(5, 1);
                         if (!$0_1) {
                          break block149
                         }
                         HEAP8[$0_1 + 4 | 0] = HEAPU8[1049995];
                         $1_1 = HEAPU8[1049991] | HEAPU8[1049992] << 8 | (HEAPU8[1049993] << 16 | HEAPU8[1049994] << 24);
                         HEAP8[$0_1 | 0] = $1_1;
                         HEAP8[$0_1 + 1 | 0] = $1_1 >>> 8;
                         HEAP8[$0_1 + 2 | 0] = $1_1 >>> 16;
                         HEAP8[$0_1 + 3 | 0] = $1_1 >>> 24;
                         $4($3_1 + 24 | 0, 1, 1);
                         HEAP32[$3_1 + 32 >> 2] = 5;
                         HEAP32[$3_1 + 28 >> 2] = $0_1;
                         HEAP32[$3_1 + 24 >> 2] = 5;
                         break block147;
                        }
                        $0_1 = $53(12, 1);
                        if (!$0_1) {
                         break block150
                        }
                        $1_1 = HEAPU8[1050017] | HEAPU8[1050018] << 8 | (HEAPU8[1050019] << 16 | HEAPU8[1050020] << 24);
                        HEAP8[$0_1 + 8 | 0] = $1_1;
                        HEAP8[$0_1 + 9 | 0] = $1_1 >>> 8;
                        HEAP8[$0_1 + 10 | 0] = $1_1 >>> 16;
                        HEAP8[$0_1 + 11 | 0] = $1_1 >>> 24;
                        $1_1 = HEAPU8[1050013] | HEAPU8[1050014] << 8 | (HEAPU8[1050015] << 16 | HEAPU8[1050016] << 24);
                        $8_1 = HEAPU8[1050009] | HEAPU8[1050010] << 8 | (HEAPU8[1050011] << 16 | HEAPU8[1050012] << 24);
                        HEAP8[$0_1 | 0] = $8_1;
                        HEAP8[$0_1 + 1 | 0] = $8_1 >>> 8;
                        HEAP8[$0_1 + 2 | 0] = $8_1 >>> 16;
                        HEAP8[$0_1 + 3 | 0] = $8_1 >>> 24;
                        HEAP8[$0_1 + 4 | 0] = $1_1;
                        HEAP8[$0_1 + 5 | 0] = $1_1 >>> 8;
                        HEAP8[$0_1 + 6 | 0] = $1_1 >>> 16;
                        HEAP8[$0_1 + 7 | 0] = $1_1 >>> 24;
                        $4($3_1 + 24 | 0, 1, 1);
                        HEAP32[$3_1 + 32 >> 2] = 12;
                        HEAP32[$3_1 + 28 >> 2] = $0_1;
                        HEAP32[$3_1 + 24 >> 2] = 12;
                        break block147;
                       }
                       $76(1, 5);
                       wasm2js_trap();
                      }
                      $76($8_1, HEAP32[$4_1 + 8 >> 2]);
                      wasm2js_trap();
                     }
                     $76(1, 12);
                     wasm2js_trap();
                    }
                    block153 : {
                     block151 : {
                      $0_1 = HEAP32[$3_1 + 140 >> 2];
                      $0_1 = (Math_imul(HEAP32[$3_1 + 136 >> 2], 1e3) | 0) / ((($0_1 | 0) <= 1 ? 1 : $0_1) | 0) | 0;
                      $1_1 = HEAP32[$3_1 + 240 >> 2];
                      $1_1 = (Math_imul(HEAP32[$3_1 + 236 >> 2], 1e3) | 0) / ((($1_1 | 0) <= 1 ? 1 : $1_1) | 0) | 0;
                      if (($0_1 | 0) <= ($1_1 | 0)) {
                       if (($0_1 | 0) < ($1_1 | 0)) {
                        break block151
                       }
                       $0_1 = $53(4, 1);
                       if (!$0_1) {
                        break block152
                       }
                       HEAP8[$0_1 | 0] = 68;
                       HEAP8[$0_1 + 1 | 0] = 82;
                       HEAP8[$0_1 + 2 | 0] = 65;
                       HEAP8[$0_1 + 3 | 0] = 87;
                       $4($3_1 + 24 | 0, 1, 1);
                       HEAP32[$3_1 + 32 >> 2] = 4;
                       HEAP32[$3_1 + 28 >> 2] = $0_1;
                       HEAP32[$3_1 + 24 >> 2] = 4;
                       break block153;
                      }
                      HEAP8[$3_1 + 310 | 0] = 14;
                      HEAP16[$3_1 + 312 >> 1] = 0;
                      HEAP8[$3_1 + 290 | 0] = 0;
                      HEAP16[$3_1 + 270 >> 1] = 0;
                      HEAP16[$3_1 + 272 >> 1] = 0;
                      HEAP8[$3_1 + 293 | 0] = 0;
                      HEAP8[$3_1 + 195 | 0] = HEAPU8[$3_1 + 195 | 0] + 1;
                      HEAP32[$3_1 + 252 >> 2] = HEAP32[$3_1 + 252 >> 2] + 1;
                      $0_1 = $53(14, 1);
                      if (!$0_1) {
                       break block154
                      }
                      $1_1 = HEAPU8[1049985] | HEAPU8[1049986] << 8 | (HEAPU8[1049987] << 16 | HEAPU8[1049988] << 24);
                      $8_1 = HEAPU8[1049981] | HEAPU8[1049982] << 8 | (HEAPU8[1049983] << 16 | HEAPU8[1049984] << 24);
                      HEAP8[$0_1 + 6 | 0] = $8_1;
                      HEAP8[$0_1 + 7 | 0] = $8_1 >>> 8;
                      HEAP8[$0_1 + 8 | 0] = $8_1 >>> 16;
                      HEAP8[$0_1 + 9 | 0] = $8_1 >>> 24;
                      HEAP8[$0_1 + 10 | 0] = $1_1;
                      HEAP8[$0_1 + 11 | 0] = $1_1 >>> 8;
                      HEAP8[$0_1 + 12 | 0] = $1_1 >>> 16;
                      HEAP8[$0_1 + 13 | 0] = $1_1 >>> 24;
                      $1_1 = HEAPU8[1049979] | HEAPU8[1049980] << 8 | (HEAPU8[1049981] << 16 | HEAPU8[1049982] << 24);
                      $8_1 = HEAPU8[1049975] | HEAPU8[1049976] << 8 | (HEAPU8[1049977] << 16 | HEAPU8[1049978] << 24);
                      HEAP8[$0_1 | 0] = $8_1;
                      HEAP8[$0_1 + 1 | 0] = $8_1 >>> 8;
                      HEAP8[$0_1 + 2 | 0] = $8_1 >>> 16;
                      HEAP8[$0_1 + 3 | 0] = $8_1 >>> 24;
                      HEAP8[$0_1 + 4 | 0] = $1_1;
                      HEAP8[$0_1 + 5 | 0] = $1_1 >>> 8;
                      HEAP8[$0_1 + 6 | 0] = $1_1 >>> 16;
                      HEAP8[$0_1 + 7 | 0] = $1_1 >>> 24;
                      $4($3_1 + 24 | 0, 1, 1);
                      HEAP32[$3_1 + 32 >> 2] = 14;
                      HEAP32[$3_1 + 28 >> 2] = $0_1;
                      HEAP32[$3_1 + 24 >> 2] = 14;
                      HEAP32[$3_1 + 328 >> 2] = HEAP32[$3_1 + 328 >> 2] + 800;
                      break block153;
                     }
                     HEAP8[$3_1 + 210 | 0] = 14;
                     HEAP16[$3_1 + 212 >> 1] = 0;
                     HEAP8[$3_1 + 190 | 0] = 0;
                     HEAP16[$3_1 + 170 >> 1] = 0;
                     HEAP16[$3_1 + 172 >> 1] = 0;
                     HEAP8[$3_1 + 193 | 0] = 0;
                     HEAP8[$3_1 + 295 | 0] = HEAPU8[$3_1 + 295 | 0] + 1;
                     HEAP32[$3_1 + 152 >> 2] = HEAP32[$3_1 + 152 >> 2] + 1;
                     $0_1 = $53(15, 1);
                     if (!$0_1) {
                      break block155
                     }
                     $1_1 = HEAPU8[1049971] | HEAPU8[1049972] << 8 | (HEAPU8[1049973] << 16 | HEAPU8[1049974] << 24);
                     $8_1 = HEAPU8[1049967] | HEAPU8[1049968] << 8 | (HEAPU8[1049969] << 16 | HEAPU8[1049970] << 24);
                     HEAP8[$0_1 + 7 | 0] = $8_1;
                     HEAP8[$0_1 + 8 | 0] = $8_1 >>> 8;
                     HEAP8[$0_1 + 9 | 0] = $8_1 >>> 16;
                     HEAP8[$0_1 + 10 | 0] = $8_1 >>> 24;
                     HEAP8[$0_1 + 11 | 0] = $1_1;
                     HEAP8[$0_1 + 12 | 0] = $1_1 >>> 8;
                     HEAP8[$0_1 + 13 | 0] = $1_1 >>> 16;
                     HEAP8[$0_1 + 14 | 0] = $1_1 >>> 24;
                     $1_1 = HEAPU8[1049964] | HEAPU8[1049965] << 8 | (HEAPU8[1049966] << 16 | HEAPU8[1049967] << 24);
                     $8_1 = HEAPU8[1049960] | HEAPU8[1049961] << 8 | (HEAPU8[1049962] << 16 | HEAPU8[1049963] << 24);
                     HEAP8[$0_1 | 0] = $8_1;
                     HEAP8[$0_1 + 1 | 0] = $8_1 >>> 8;
                     HEAP8[$0_1 + 2 | 0] = $8_1 >>> 16;
                     HEAP8[$0_1 + 3 | 0] = $8_1 >>> 24;
                     HEAP8[$0_1 + 4 | 0] = $1_1;
                     HEAP8[$0_1 + 5 | 0] = $1_1 >>> 8;
                     HEAP8[$0_1 + 6 | 0] = $1_1 >>> 16;
                     HEAP8[$0_1 + 7 | 0] = $1_1 >>> 24;
                     $4($3_1 + 24 | 0, 1, 1);
                     HEAP32[$3_1 + 32 >> 2] = 15;
                     HEAP32[$3_1 + 28 >> 2] = $0_1;
                     HEAP32[$3_1 + 24 >> 2] = 15;
                    }
                    $11($3_1, 1049868, 10);
                   }
                   global$0 = $4_1 + 16 | 0;
                   break block156;
                  }
                  $76(1, 14);
                  wasm2js_trap();
                 }
                 $76(1, 4);
                 wasm2js_trap();
                }
                $76(1, 15);
                wasm2js_trap();
               }
               break block10;
              }
              $1_1 = 0;
              $8_1 = $3_1 + 120 | 0;
              $0_1 = 1;
              while (1) {
               $1_1 = $8_1 + Math_imul($1_1, 100) | 0;
               block157 : {
                if (HEAPU16[$1_1 + 66 >> 1]) {
                 break block157
                }
                $4_1 = HEAPU8[$1_1 + 90 | 0];
                if ($4_1 - 11 >>> 0 < 2) {
                 break block157
                }
                block158 : {
                 switch ($4_1 - 21 | 0) {
                 case 0:
                 case 2:
                  break block157;
                 default:
                  break block158;
                 };
                }
                $7_1 = HEAP32[$1_1 + 16 >> 2];
                $4_1 = HEAP32[$1_1 + 20 >> 2];
                if (($7_1 | 0) >= ($4_1 | 0)) {
                 break block157
                }
                $7_1 = $7_1 + 12 | 0;
                HEAP32[$1_1 + 16 >> 2] = ($4_1 | 0) < ($7_1 | 0) ? $4_1 : $7_1;
               }
               if (HEAP32[$1_1 + 16 >> 2] <= 0) {
                HEAP32[$1_1 + 16 >> 2] = 1
               }
               $1_1 = 1;
               $4_1 = $0_1;
               $0_1 = 0;
               if ($4_1) {
                continue
               }
               break;
              };
              block159 : {
               if (HEAPU32[$3_1 + 324 >> 2] % 6 | 0) {
                break block159
               }
               $0_1 = HEAP32[$3_1 + 144 >> 2] + 1 | 0;
               $0_1 = ($0_1 | 0) > 0 ? $0_1 : 0;
               HEAP32[$3_1 + 144 >> 2] = ($0_1 | 0) >= 100 ? 100 : $0_1;
               if (HEAPU8[$3_1 + 189 | 0]) {
                break block159
               }
               $0_1 = HEAP32[$3_1 + 148 >> 2] + 20 | 0;
               $0_1 = ($0_1 | 0) > 0 ? $0_1 : 0;
               HEAP32[$3_1 + 148 >> 2] = ($0_1 | 0) >= 1e3 ? 1e3 : $0_1;
              }
              break block10;
             }
             $28($3_1, 0);
             $28($3_1, 1);
             $24($3_1);
             break block10;
            }
            $0_1 = 170;
            while (1) {
             $4_1 = $0_1 + $3_1 | 0;
             $1_1 = HEAPU16[$4_1 >> 1] + 1 | 0;
             HEAP16[$4_1 >> 1] = $1_1 >>> 0 >= 65535 ? 65535 : $1_1;
             $0_1 = $0_1 + 100 | 0;
             if (($0_1 | 0) != 370) {
              continue
             }
             break;
            };
            $0_1 = HEAPU16[$3_1 + 336 >> 1];
            HEAP16[$3_1 + 336 >> 1] = $0_1 - (($0_1 | 0) != 0);
            if ($0_1 >>> 0 > 1) {
             break block10
            }
            block172 : {
             block171 : {
              block170 : {
               block160 : {
                block169 : {
                 block161 : {
                  $0_1 = HEAPU8[$3_1 + 342 | 0] == 2 ? 1 : 2;
                  if ($0_1 >>> 0 > HEAPU8[$3_1 + 195 | 0]) {
                   if ($0_1 >>> 0 <= HEAPU8[$3_1 + 295 | 0]) {
                    break block160
                   }
                   $0_1 = HEAPU8[$3_1 + 348 | 0] + 1 | 0;
                   $4_1 = $0_1 >>> 0 >= 255 ? 255 : $0_1;
                   HEAP8[$3_1 + 348 | 0] = $4_1;
                   $8_1 = $3_1 + 48 | 0;
                   $7_1 = 0;
                   while (1) {
                    $0_1 = Math_imul($7_1, 100) + $25_1 | 0;
                    HEAP32[$0_1 + 32 >> 2] = 0;
                    HEAP32[$0_1 + 36 >> 2] = 0;
                    HEAP32[$0_1 + 12 >> 2] = 0;
                    HEAP32[$0_1 + 4 >> 2] = 1133772800;
                    HEAP32[$0_1 + 8 >> 2] = 0;
                    $1_1 = $26_1 & 1;
                    HEAPF32[$0_1 >> 2] = $1_1 ? Math_fround(420.0) : Math_fround(660.0);
                    HEAP32[$0_1 + 40 >> 2] = 0;
                    HEAP16[$0_1 + 50 >> 1] = 0;
                    HEAP16[$0_1 + 52 >> 1] = 0;
                    HEAP16[$0_1 + 54 >> 1] = 0;
                    HEAP16[$0_1 + 56 >> 1] = 0;
                    HEAP16[$0_1 + 58 >> 1] = 0;
                    HEAP16[$0_1 + 60 >> 1] = 0;
                    HEAP16[$0_1 + 62 >> 1] = 0;
                    HEAP16[$0_1 + 64 >> 1] = 0;
                    HEAP16[$0_1 + 66 >> 1] = 0;
                    HEAP16[$0_1 + 70 >> 1] = 0;
                    HEAP16[$0_1 + 72 >> 1] = 0;
                    HEAP8[$0_1 + 68 | 0] = $1_1 ? 1 : -1;
                    HEAP8[$0_1 + 74 | 0] = 0;
                    HEAP32[$0_1 + 92 >> 2] = 0;
                    HEAP16[$0_1 + 96 >> 1] = 0;
                    HEAP32[$0_1 + 76 >> 2] = 0;
                    HEAP32[$0_1 + 80 >> 2] = 0;
                    HEAP8[$0_1 + 83 | 0] = 0;
                    HEAP8[$0_1 + 84 | 0] = 0;
                    HEAP8[$0_1 + 85 | 0] = 0;
                    HEAP8[$0_1 + 86 | 0] = 0;
                    HEAP8[$0_1 + 87 | 0] = 0;
                    HEAP8[$0_1 + 88 | 0] = 0;
                    HEAP8[$0_1 + 89 | 0] = 0;
                    HEAP8[$0_1 + 90 | 0] = 0;
                    $18_1 = HEAP32[(HEAPU8[$0_1 + 91 | 0] << 2) + 1051196 >> 2];
                    HEAP32[$0_1 + 20 >> 2] = $18_1;
                    HEAP32[$0_1 + 16 >> 2] = $18_1;
                    $0_1 = $8_1 + Math_imul($7_1, 36) | 0;
                    HEAP32[$0_1 + 24 >> 2] = 0;
                    HEAP32[$0_1 + 16 >> 2] = 0;
                    HEAP32[$0_1 + 20 >> 2] = 0;
                    HEAP32[$0_1 + 8 >> 2] = 0;
                    HEAP32[$0_1 + 12 >> 2] = 0;
                    HEAP32[$0_1 >> 2] = 0;
                    HEAP32[$0_1 + 4 >> 2] = 0;
                    HEAP16[$0_1 + 28 >> 1] = 14;
                    HEAP16[$0_1 + 30 >> 1] = 0;
                    HEAP16[$0_1 + 32 >> 1] = 0;
                    HEAP16[$0_1 + 34 >> 1] = 0;
                    $26_1 = 0;
                    $7_1 = 1;
                    if ($1_1) {
                     continue
                    }
                    break;
                   };
                   HEAP8[$3_1 + 341 | 0] = 0;
                   HEAP32[$3_1 + 20 >> 2] = 0;
                   HEAP32[$3_1 + 8 >> 2] = 0;
                   HEAP8[$3_1 + 343 | 0] = 0;
                   HEAP32[$3_1 + 320 >> 2] = 5940;
                   HEAP16[$3_1 + 336 >> 1] = 96;
                   if (($4_1 & 255) >>> 0 > 2) {
                    break block161
                   }
                   HEAP32[$2_1 + 120 >> 2] = 1;
                   HEAP32[$2_1 + 116 >> 2] = $3_1 + 348;
                   $8_1 = $2_1 + 216 | 0;
                   $7_1 = 0;
                   $18_1 = 0;
                   $4_1 = global$0 - 16 | 0;
                   global$0 = $4_1;
                   block168 : {
                    block165 : {
                     block167 : {
                      block166 : {
                       $6_1 = $2_1 + 116 | 0;
                       block163 : {
                        block162 : {
                         if ($6_1 & 1) {
                          $0_1 = $6_1 >>> 1 | 0;
                          break block162;
                         }
                         $0_1 = HEAPU8[1048636];
                         if (!$0_1) {
                          break block163
                         }
                         $1_1 = 1048636;
                         while (1) {
                          $1_1 = $1_1 + 1 | 0;
                          block164 : {
                           if ($0_1 << 24 >> 24 < 0) {
                            if (($0_1 & 255) == 128) {
                             $0_1 = HEAPU8[$1_1 | 0] | HEAPU8[$1_1 + 1 | 0] << 8;
                             $7_1 = $0_1 + $7_1 | 0;
                             $1_1 = ($0_1 + $1_1 | 0) + 2 | 0;
                             break block164;
                            }
                            $13_1 = ($0_1 & 3) << 24;
                            $1_1 = (($1_1 + (($13_1 << 5 & 1073741824 | $13_1 << 7) >>> 29 | 0) | 0) + ($0_1 >>> 1 & 2) | 0) + ($0_1 >>> 2 & 2) | 0;
                            $18_1 = !$7_1 | $18_1;
                            break block164;
                           }
                           $0_1 = $0_1 & 255;
                           $1_1 = $0_1 + $1_1 | 0;
                           $7_1 = $0_1 + $7_1 | 0;
                          }
                          $0_1 = HEAPU8[$1_1 | 0];
                          if ($0_1) {
                           continue
                          }
                          break;
                         };
                         $0_1 = 0;
                         if ($7_1 >>> 0 < 16 & $18_1) {
                          break block162
                         }
                         $18_1 = 0;
                         $0_1 = $7_1 << 1;
                         if (($0_1 | 0) < 0) {
                          break block165
                         }
                        }
                        if ($0_1) {
                         break block166
                        }
                       }
                       $1_1 = 1;
                       $0_1 = 0;
                       break block167;
                      }
                      $18_1 = 1;
                      $1_1 = $53($0_1, 1);
                      if (!$1_1) {
                       break block165
                      }
                     }
                     HEAP32[$4_1 + 8 >> 2] = 0;
                     HEAP32[$4_1 + 4 >> 2] = $1_1;
                     HEAP32[$4_1 >> 2] = $0_1;
                     if (!$85($4_1, 1052016, 1048636, $6_1)) {
                      break block168
                     }
                     $0_1 = global$0 - 32 | 0;
                     global$0 = $0_1;
                     HEAP32[$0_1 + 4 >> 2] = 86;
                     HEAP32[$0_1 >> 2] = 1052056;
                     HEAP32[$0_1 + 12 >> 2] = 1052040;
                     HEAP32[$0_1 + 8 >> 2] = $4_1 + 15;
                     HEAP32[$0_1 + 24 >> 2] = $0_1 + 8;
                     HEAP32[$0_1 + 28 >> 2] = 35;
                     HEAP32[$0_1 + 16 >> 2] = $0_1;
                     HEAP32[$0_1 + 20 >> 2] = 34;
                     $83(1048750, $0_1 + 16 | 0, 1052144);
                     wasm2js_trap();
                    }
                    $76($18_1, $0_1);
                    wasm2js_trap();
                   }
                   HEAP32[$8_1 + 8 >> 2] = HEAP32[$4_1 + 8 >> 2];
                   $0_1 = HEAP32[$4_1 + 4 >> 2];
                   HEAP32[$8_1 >> 2] = HEAP32[$4_1 >> 2];
                   HEAP32[$8_1 + 4 >> 2] = $0_1;
                   global$0 = $4_1 + 16 | 0;
                   $7_1 = HEAP32[$2_1 + 216 >> 2];
                   $0_1 = HEAP32[$2_1 + 220 >> 2];
                   $1_1 = HEAP32[$2_1 + 224 >> 2];
                   break block169;
                  }
                  HEAP8[$3_1 + 354 | 0] = 0;
                  HEAP8[$3_1 + 343 | 0] = 3;
                  $0_1 = $53(8, 1);
                  if (!$0_1) {
                   break block170
                  }
                  HEAP8[$0_1 | 0] = 89;
                  HEAP8[$0_1 + 1 | 0] = 79;
                  HEAP8[$0_1 + 2 | 0] = 85;
                  HEAP8[$0_1 + 3 | 0] = 32;
                  HEAP8[$0_1 + 4 | 0] = 87;
                  HEAP8[$0_1 + 5 | 0] = 73;
                  HEAP8[$0_1 + 6 | 0] = 78;
                  HEAP8[$0_1 + 7 | 0] = 33;
                  $4($3_1 + 24 | 0, 1, 1);
                  HEAP32[$3_1 + 32 >> 2] = 8;
                  HEAP32[$3_1 + 28 >> 2] = $0_1;
                  HEAP32[$3_1 + 24 >> 2] = 8;
                  $11($3_1, 1050087, 7);
                  break block10;
                 }
                 $7_1 = 11;
                 $0_1 = $53(11, 1);
                 if (!$0_1) {
                  break block171
                 }
                 $1_1 = HEAPU8[1049923] | HEAPU8[1049924] << 8 | (HEAPU8[1049925] << 16 | HEAPU8[1049926] << 24);
                 HEAP8[$0_1 + 7 | 0] = $1_1;
                 HEAP8[$0_1 + 8 | 0] = $1_1 >>> 8;
                 HEAP8[$0_1 + 9 | 0] = $1_1 >>> 16;
                 HEAP8[$0_1 + 10 | 0] = $1_1 >>> 24;
                 $1_1 = HEAPU8[1049920] | HEAPU8[1049921] << 8 | (HEAPU8[1049922] << 16 | HEAPU8[1049923] << 24);
                 $4_1 = HEAPU8[1049916] | HEAPU8[1049917] << 8 | (HEAPU8[1049918] << 16 | HEAPU8[1049919] << 24);
                 HEAP8[$0_1 | 0] = $4_1;
                 HEAP8[$0_1 + 1 | 0] = $4_1 >>> 8;
                 HEAP8[$0_1 + 2 | 0] = $4_1 >>> 16;
                 HEAP8[$0_1 + 3 | 0] = $4_1 >>> 24;
                 HEAP8[$0_1 + 4 | 0] = $1_1;
                 HEAP8[$0_1 + 5 | 0] = $1_1 >>> 8;
                 HEAP8[$0_1 + 6 | 0] = $1_1 >>> 16;
                 HEAP8[$0_1 + 7 | 0] = $1_1 >>> 24;
                 $1_1 = 11;
                }
                $4($3_1 + 24 | 0, 1, 1);
                HEAP32[$3_1 + 32 >> 2] = $1_1;
                HEAP32[$3_1 + 28 >> 2] = $0_1;
                HEAP32[$3_1 + 24 >> 2] = $7_1;
                $11($3_1, 1049868, 10);
                break block10;
               }
               HEAP8[$3_1 + 354 | 0] = 1;
               HEAP8[$3_1 + 343 | 0] = 3;
               $0_1 = $53(6, 1);
               if (!$0_1) {
                break block172
               }
               $1_1 = HEAPU8[1050079] | HEAPU8[1050080] << 8;
               HEAP8[$0_1 + 4 | 0] = $1_1;
               HEAP8[$0_1 + 5 | 0] = $1_1 >>> 8;
               $1_1 = HEAPU8[1050075] | HEAPU8[1050076] << 8 | (HEAPU8[1050077] << 16 | HEAPU8[1050078] << 24);
               HEAP8[$0_1 | 0] = $1_1;
               HEAP8[$0_1 + 1 | 0] = $1_1 >>> 8;
               HEAP8[$0_1 + 2 | 0] = $1_1 >>> 16;
               HEAP8[$0_1 + 3 | 0] = $1_1 >>> 24;
               $4($3_1 + 24 | 0, 1, 1);
               HEAP32[$3_1 + 32 >> 2] = 6;
               HEAP32[$3_1 + 28 >> 2] = $0_1;
               HEAP32[$3_1 + 24 >> 2] = 6;
               $11($3_1, 1050081, 6);
               break block10;
              }
              $76(1, 8);
              wasm2js_trap();
             }
             $76(1, 11);
             wasm2js_trap();
            }
            $76(1, 6);
            wasm2js_trap();
           }
           if (($0_1 & 65535) == 36) {
            $0_1 = $53(6, 1);
            if (!$0_1) {
             break block173
            }
            $1_1 = HEAPU8[1049882] | HEAPU8[1049883] << 8;
            HEAP8[$0_1 + 4 | 0] = $1_1;
            HEAP8[$0_1 + 5 | 0] = $1_1 >>> 8;
            $1_1 = HEAPU8[1049878] | HEAPU8[1049879] << 8 | (HEAPU8[1049880] << 16 | HEAPU8[1049881] << 24);
            HEAP8[$0_1 | 0] = $1_1;
            HEAP8[$0_1 + 1 | 0] = $1_1 >>> 8;
            HEAP8[$0_1 + 2 | 0] = $1_1 >>> 16;
            HEAP8[$0_1 + 3 | 0] = $1_1 >>> 24;
            $4($3_1 + 24 | 0, 1, 1);
            HEAP32[$3_1 + 32 >> 2] = 6;
            HEAP32[$3_1 + 28 >> 2] = $0_1;
            HEAP32[$3_1 + 24 >> 2] = 6;
            $11($3_1, 1049884, 11);
            $0_1 = HEAPU16[$3_1 + 336 >> 1];
           }
           $1_1 = $0_1;
           $0_1 = $0_1 & 65535;
           HEAP16[$3_1 + 336 >> 1] = $1_1 - (($0_1 | 0) != 0);
           if ($0_1 >>> 0 > 1) {
            break block10
           }
           HEAP32[$3_1 + 32 >> 2] = 0;
           HEAP8[$3_1 + 343 | 0] = 1;
          }
          global$0 = $2_1 + 416 | 0;
          break block174;
         }
         $76(1, 6);
         wasm2js_trap();
        }
        $1($33_1 + 4 | 0, $3_1);
        HEAP32[$31_1 >> 2] = HEAP32[$31_1 >> 2] + 1;
        $0_1 = HEAP32[$33_1 + 4 >> 2];
        if (($0_1 | 0) == -1) {
         break block1
        }
       }
       $1_1 = HEAP32[$33_1 + 12 >> 2];
       HEAP32[$46_1 + 4 >> 2] = HEAP32[$33_1 + 8 >> 2];
       HEAP32[$46_1 + 8 >> 2] = $1_1;
       HEAP32[$46_1 >> 2] = $0_1;
       global$0 = $33_1 + 16 | 0;
       break block175;
      }
      $92(1049420);
      wasm2js_trap();
     }
     $76(1, 2);
     wasm2js_trap();
    }
    $60();
    wasm2js_trap();
   }
   $0_1 = $3(HEAP32[$23_1 + 20 >> 2], HEAP32[$23_1 + 24 >> 2]);
   $4($46_1, 1, 1);
  }
  global$0 = $23_1 + 48 | 0;
  return $0_1 | 0;
 }
 
 function $48() {
  return $3(1051020, 21) | 0;
 }
 
 function $49($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  $6_1 = $0_1 - 4 | 0;
  $8_1 = HEAP32[$6_1 >> 2];
  $4_1 = $8_1 & -8;
  block2 : {
   block3 : {
    block10 : {
     block4 : {
      block6 : {
       block8 : {
        block9 : {
         block : {
          $5_1 = $8_1 & 3;
          if ($4_1 >>> 0 >= ($5_1 ? 4 : 8) + $1_1 >>> 0) {
           $7_1 = $1_1 + 39 | 0;
           if ($7_1 >>> 0 < $4_1 >>> 0 ? $5_1 : 0) {
            break block
           }
           block1 : {
            if ($2_1 >>> 0 >= 9) {
             $2_1 = $54($2_1, $3_1);
             if ($2_1) {
              break block1
             }
             $0_1 = 0;
             break block2;
            }
            $2_1 = 0;
            if ($3_1 >>> 0 > 4294901708) {
             break block3
            }
            $1_1 = $3_1 >>> 0 < 11 ? 16 : $3_1 + 11 & -8;
            $7_1 = $0_1 - 8 | 0;
            if (!$5_1) {
             if ($1_1 >>> 0 < 256) {
              break block4
             }
             if (!$7_1) {
              break block4
             }
             if ($1_1 >>> 0 >= $4_1 >>> 0) {
              break block4
             }
             if ($4_1 - $1_1 >>> 0 > 131072) {
              break block4
             }
             break block2;
            }
            $5_1 = $4_1 + $7_1 | 0;
            block5 : {
             if ($1_1 >>> 0 > $4_1 >>> 0) {
              if (($5_1 | 0) == HEAP32[263237]) {
               break block5
              }
              if (($5_1 | 0) != HEAP32[263236]) {
               $8_1 = HEAP32[$5_1 + 4 >> 2];
               if ($8_1 & 2) {
                break block4
               }
               $8_1 = $8_1 & -8;
               $4_1 = $8_1 + $4_1 | 0;
               if ($4_1 >>> 0 < $1_1 >>> 0) {
                break block4
               }
               $57($5_1, $8_1);
               $5_1 = $4_1 - $1_1 | 0;
               if ($5_1 >>> 0 >= 16) {
                HEAP32[$6_1 >> 2] = $1_1 | HEAP32[$6_1 >> 2] & 1 | 2;
                $1_1 = $1_1 + $7_1 | 0;
                HEAP32[$1_1 + 4 >> 2] = $5_1 | 3;
                $4_1 = $4_1 + $7_1 | 0;
                HEAP32[$4_1 + 4 >> 2] = HEAP32[$4_1 + 4 >> 2] | 1;
                $58($1_1, $5_1);
                break block6;
               }
               HEAP32[$6_1 >> 2] = $4_1 | HEAP32[$6_1 >> 2] & 1 | 2;
               $1_1 = $4_1 + $7_1 | 0;
               HEAP32[$1_1 + 4 >> 2] = HEAP32[$1_1 + 4 >> 2] | 1;
               break block6;
              }
              $4_1 = $4_1 + HEAP32[263234] | 0;
              if ($4_1 >>> 0 < $1_1 >>> 0) {
               break block4
              }
              $5_1 = $4_1 - $1_1 | 0;
              block7 : {
               if ($5_1 >>> 0 <= 15) {
                HEAP32[$6_1 >> 2] = $4_1 | $8_1 & 1 | 2;
                $1_1 = $4_1 + $7_1 | 0;
                HEAP32[$1_1 + 4 >> 2] = HEAP32[$1_1 + 4 >> 2] | 1;
                $5_1 = 0;
                $1_1 = 0;
                break block7;
               }
               HEAP32[$6_1 >> 2] = $1_1 | $8_1 & 1 | 2;
               $1_1 = $1_1 + $7_1 | 0;
               HEAP32[$1_1 + 4 >> 2] = $5_1 | 1;
               $4_1 = $4_1 + $7_1 | 0;
               HEAP32[$4_1 >> 2] = $5_1;
               HEAP32[$4_1 + 4 >> 2] = HEAP32[$4_1 + 4 >> 2] & -2;
              }
              HEAP32[263236] = $1_1;
              HEAP32[263234] = $5_1;
              break block6;
             }
             $4_1 = $4_1 - $1_1 | 0;
             if ($4_1 >>> 0 <= 15) {
              break block6
             }
             HEAP32[$6_1 >> 2] = $1_1 | $8_1 & 1 | 2;
             $1_1 = $1_1 + $7_1 | 0;
             HEAP32[$1_1 + 4 >> 2] = $4_1 | 3;
             HEAP32[$5_1 + 4 >> 2] = HEAP32[$5_1 + 4 >> 2] | 1;
             $58($1_1, $4_1);
             break block6;
            }
            $4_1 = $4_1 + HEAP32[263235] | 0;
            if ($4_1 >>> 0 > $1_1 >>> 0) {
             break block8
            }
            break block4;
           }
           $3_1 = $1_1 >>> 0 > $3_1 >>> 0 ? $3_1 : $1_1;
           if ($3_1) {
            $99($2_1, $0_1, $3_1)
           }
           $6_1 = HEAP32[$6_1 >> 2];
           $3_1 = $6_1 & -8;
           $4_1 = $1_1;
           $1_1 = $6_1 & 3;
           if ($3_1 >>> 0 < $4_1 + ($1_1 ? 4 : 8) >>> 0) {
            break block9
           }
           if (!$1_1) {
            break block10
           }
           if ($3_1 >>> 0 <= $7_1 >>> 0) {
            break block10
           }
           $82(1051772, 1051820);
           wasm2js_trap();
          }
          $82(1051708, 1051756);
          wasm2js_trap();
         }
         $82(1051772, 1051820);
         wasm2js_trap();
        }
        $82(1051708, 1051756);
        wasm2js_trap();
       }
       HEAP32[$6_1 >> 2] = $1_1 | $8_1 & 1 | 2;
       $5_1 = $1_1 + $7_1 | 0;
       $1_1 = $4_1 - $1_1 | 0;
       HEAP32[$5_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[263235] = $1_1;
       HEAP32[263237] = $5_1;
      }
      if (!$7_1) {
       break block4
      }
      break block2;
     }
     $1_1 = $55($3_1);
     if (!$1_1) {
      break block3
     }
     $2_1 = HEAP32[$6_1 >> 2];
     $2_1 = ($2_1 & 3 ? -4 : -8) + ($2_1 & -8) | 0;
     $2_1 = $2_1 >>> 0 > $3_1 >>> 0 ? $3_1 : $2_1;
     if ($2_1) {
      $99($1_1, $0_1, $2_1)
     }
     $2_1 = $1_1;
    }
    $56($0_1);
   }
   $0_1 = $2_1;
  }
  return $0_1;
 }
 
 function $50($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $4_1 = $2_1;
  $2_1 = $1_1 + $2_1 | 0;
  if ($4_1 >>> 0 > $2_1 >>> 0) {
   $76(0, 0);
   wasm2js_trap();
  }
  $5_1 = $3_1 + 4 | 0;
  $8_1 = HEAP32[$0_1 + 4 >> 2];
  $7_1 = 1;
  $1_1 = 4;
  $6_1 = HEAP32[$0_1 >> 2];
  $4_1 = $6_1 << 1;
  $2_1 = $2_1 >>> 0 > $4_1 >>> 0 ? $2_1 : $4_1;
  $4_1 = $2_1 >>> 0 <= 8 ? 8 : $2_1;
  $2_1 = $4_1;
  block : {
   if ($2_1 >>> 0 > 2147483647) {
    $2_1 = 0;
    break block;
   }
   block3 : {
    block2 : {
     block1 : {
      if ($6_1) {
       $1_1 = $49($8_1, $6_1, 1, $2_1);
       break block1;
      }
      if (!$2_1) {
       $1_1 = 1;
       break block2;
      }
      $1_1 = $53($2_1, 1);
     }
     if ($1_1) {
      break block2
     }
     HEAP32[$5_1 + 4 >> 2] = 1;
     break block3;
    }
    HEAP32[$5_1 + 4 >> 2] = $1_1;
    $7_1 = 0;
   }
   $1_1 = 8;
  }
  HEAP32[$1_1 + $5_1 >> 2] = $2_1;
  HEAP32[$5_1 >> 2] = $7_1;
  if (HEAP32[$3_1 + 4 >> 2] == 1) {
   $76(HEAP32[$3_1 + 8 >> 2], HEAP32[$3_1 + 12 >> 2]);
   wasm2js_trap();
  }
  $1_1 = HEAP32[$3_1 + 8 >> 2];
  HEAP32[$0_1 >> 2] = $4_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $3_1 + 16 | 0;
 }
 
 function $51($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $5_1 = global$0 - 32 | 0;
  global$0 = $5_1;
  $7_1 = HEAP32[263129];
  HEAP32[263129] = $7_1 + 1;
  block7 : {
   block6 : {
    block4 : {
     block1 : {
      block5 : {
       block2 : {
        block3 : {
         $6_1 = 0;
         block : {
          if (($7_1 | 0) < 0) {
           break block
          }
          $6_1 = 1;
          if (HEAPU8[1052496]) {
           break block
          }
          HEAP8[1052496] = 1;
          HEAP32[263123] = HEAP32[263123] + 1;
          $6_1 = 2;
         }
         switch ($6_1 | 0) {
         case 0:
          break block1;
         case 2:
          break block3;
         default:
          break block2;
         };
        }
        $6_1 = HEAP32[263126];
        if (($6_1 | 0) < 0) {
         break block1
        }
        $7_1 = $6_1 + 1 | 0;
        if (($6_1 | 0) > ($7_1 | 0)) {
         break block4
        }
        HEAP32[263126] = $7_1;
        if (!HEAP32[263127]) {
         break block5
        }
        FUNCTION_TABLE[HEAP32[$1_1 + 20 >> 2]]($5_1 + 8 | 0, $0_1);
        HEAP8[$5_1 + 29 | 0] = $4_1;
        HEAP8[$5_1 + 28 | 0] = $3_1;
        HEAP32[$5_1 + 24 >> 2] = $2_1;
        $0_1 = HEAP32[$5_1 + 12 >> 2];
        $1_1 = HEAP32[$5_1 + 8 >> 2];
        HEAP32[$5_1 + 16 >> 2] = $1_1;
        HEAP32[$5_1 + 20 >> 2] = $0_1;
        FUNCTION_TABLE[HEAP32[HEAP32[263128] + 20 >> 2]](HEAP32[263127], $5_1 + 16 | 0);
        break block5;
       }
       FUNCTION_TABLE[HEAP32[$1_1 + 24 >> 2]]($5_1, $0_1);
       wasm2js_trap();
      }
      $0_1 = HEAP32[263126];
      HEAP32[263126] = $0_1 - 1;
      if (($0_1 | 0) <= 0) {
       break block6
      }
      HEAP8[1052496] = 0;
      if ($3_1) {
       break block7
      }
     }
     wasm2js_trap();
    }
    $0_1 = global$0 - 16 | 0;
    global$0 = $0_1;
    HEAP32[$0_1 + 4 >> 2] = 28;
    HEAP32[$0_1 >> 2] = 1051836;
    HEAP32[$0_1 + 8 >> 2] = $0_1;
    HEAP32[$0_1 + 12 >> 2] = 34;
    $83(1048754, $0_1 + 8 | 0, 1051864);
    wasm2js_trap();
   }
   $83(1051924, 77, 1051964);
   wasm2js_trap();
  }
  wasm2js_trap();
 }
 
 function $52($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP8[1052972] = 1;
 }
 
 function $53($0_1, $1_1) {
  if ($1_1 >>> 0 >= 9) {
   return $54($1_1, $0_1)
  }
  return $55($0_1);
 }
 
 function $54($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $0_1 = $0_1 >>> 0 <= 16 ? 16 : $0_1;
  block : {
   if (-65587 - $0_1 >>> 0 <= $1_1 >>> 0) {
    break block
   }
   $4_1 = $1_1 >>> 0 < 11 ? 16 : $1_1 + 11 & -8;
   $2_1 = $55(($4_1 + $0_1 | 0) + 12 | 0);
   if (!$2_1) {
    break block
   }
   $1_1 = $2_1 - 8 | 0;
   $3_1 = $0_1 - 1 | 0;
   block1 : {
    if (!($3_1 & $2_1)) {
     $0_1 = $1_1;
     break block1;
    }
    $5_1 = $2_1 - 4 | 0;
    $6_1 = HEAP32[$5_1 >> 2];
    $7_1 = $0_1;
    $0_1 = ($2_1 + $3_1 & 0 - $0_1) - 8 | 0;
    $0_1 = ($0_1 - $1_1 >>> 0 <= 16 ? $7_1 : 0) + $0_1 | 0;
    $2_1 = $0_1 - $1_1 | 0;
    $3_1 = ($6_1 & -8) - $2_1 | 0;
    if ($6_1 & 3) {
     HEAP32[$0_1 + 4 >> 2] = $3_1 | HEAP32[$0_1 + 4 >> 2] & 1 | 2;
     $3_1 = $0_1 + $3_1 | 0;
     HEAP32[$3_1 + 4 >> 2] = HEAP32[$3_1 + 4 >> 2] | 1;
     HEAP32[$5_1 >> 2] = $2_1 | HEAP32[$5_1 >> 2] & 1 | 2;
     $3_1 = $1_1 + $2_1 | 0;
     HEAP32[$3_1 + 4 >> 2] = HEAP32[$3_1 + 4 >> 2] | 1;
     $58($1_1, $2_1);
     break block1;
    }
    $1_1 = HEAP32[$1_1 >> 2];
    HEAP32[$0_1 + 4 >> 2] = $3_1;
    HEAP32[$0_1 >> 2] = $1_1 + $2_1;
   }
   $1_1 = HEAP32[$0_1 + 4 >> 2];
   block2 : {
    if (!($1_1 & 3)) {
     break block2
    }
    $2_1 = $1_1 & -8;
    if ($2_1 >>> 0 <= $4_1 + 16 >>> 0) {
     break block2
    }
    HEAP32[$0_1 + 4 >> 2] = $4_1 | $1_1 & 1 | 2;
    $1_1 = $0_1 + $4_1 | 0;
    $4_1 = $2_1 - $4_1 | 0;
    HEAP32[$1_1 + 4 >> 2] = $4_1 | 3;
    $2_1 = $0_1 + $2_1 | 0;
    HEAP32[$2_1 + 4 >> 2] = HEAP32[$2_1 + 4 >> 2] | 1;
    $58($1_1, $4_1);
   }
   $3_1 = $0_1 + 8 | 0;
  }
  return $3_1;
 }
 
 function $55($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $9_1 = global$0 - 16 | 0;
  global$0 = $9_1;
  block : {
   block1 : {
    block2 : {
     if ($0_1 >>> 0 >= 245) {
      if ($0_1 >>> 0 > 4294901708) {
       $0_1 = 0;
       break block;
      }
      $1_1 = $0_1 + 11 | 0;
      $5_1 = $1_1 & -8;
      $8_1 = HEAP32[263233];
      if (!$8_1) {
       break block1
      }
      $7_1 = 31;
      if ($0_1 >>> 0 >= 16777205) {
       break block2
      }
      $0_1 = Math_clz32($1_1 >>> 8 | 0);
      $7_1 = (($5_1 >>> 38 - $0_1 & 1) - ($0_1 << 1) | 0) + 62 | 0;
      break block2;
     }
     block9 : {
      block11 : {
       block5 : {
        block4 : {
         block3 : {
          $4_1 = HEAP32[263232];
          $5_1 = $0_1 >>> 0 < 11 ? 16 : $0_1 + 11 & 504;
          $0_1 = $5_1 >>> 3 | 0;
          $1_1 = $4_1 >>> $0_1 | 0;
          if ($1_1 & 3) {
           $6_1 = $0_1 + (($1_1 ^ -1) & 1) | 0;
           $1_1 = $6_1 << 3;
           $0_1 = $1_1 + 1052664 | 0;
           $2_1 = HEAP32[$1_1 + 1052672 >> 2];
           $3_1 = HEAP32[$2_1 + 8 >> 2];
           if (($0_1 | 0) == ($3_1 | 0)) {
            break block3
           }
           HEAP32[$3_1 + 12 >> 2] = $0_1;
           HEAP32[$0_1 + 8 >> 2] = $3_1;
           break block4;
          }
          if (HEAPU32[263234] >= $5_1 >>> 0) {
           break block1
          }
          if ($1_1) {
           break block5
          }
          $0_1 = HEAP32[263233];
          if (!$0_1) {
           break block1
          }
          if ($0_1) {
           $0_1 = 31 - Math_clz32($0_1 - 1 ^ $0_1) | 0
          } else {
           $0_1 = 32
          }
          $1_1 = HEAP32[($0_1 << 2) + 1052520 >> 2];
          $3_1 = (HEAP32[$1_1 + 4 >> 2] & -8) - $5_1 | 0;
          $2_1 = $1_1;
          while (1) {
           block6 : {
            $0_1 = HEAP32[$1_1 + 16 >> 2];
            if ($0_1) {
             break block6
            }
            $0_1 = HEAP32[$1_1 + 20 >> 2];
            if ($0_1) {
             break block6
            }
            $7_1 = HEAP32[$2_1 + 24 >> 2];
            block8 : {
             block7 : {
              $0_1 = HEAP32[$2_1 + 12 >> 2];
              if (($2_1 | 0) == ($0_1 | 0)) {
               $0_1 = HEAP32[$2_1 + 20 >> 2];
               $1_1 = HEAP32[($0_1 ? 20 : 16) + $2_1 >> 2];
               if ($1_1) {
                break block7
               }
               $0_1 = 0;
               break block8;
              }
              $1_1 = HEAP32[$2_1 + 8 >> 2];
              HEAP32[$1_1 + 12 >> 2] = $0_1;
              HEAP32[$0_1 + 8 >> 2] = $1_1;
              break block8;
             }
             $4_1 = $0_1 ? $2_1 + 20 | 0 : $2_1 + 16 | 0;
             while (1) {
              $6_1 = $4_1;
              $0_1 = $1_1;
              $1_1 = HEAP32[$0_1 + 20 >> 2];
              $4_1 = $1_1 ? $0_1 + 20 | 0 : $0_1 + 16 | 0;
              $1_1 = HEAP32[($1_1 ? 20 : 16) + $0_1 >> 2];
              if ($1_1) {
               continue
              }
              break;
             };
             HEAP32[$6_1 >> 2] = 0;
            }
            if (!$7_1) {
             break block9
            }
            $1_1 = (HEAP32[$2_1 + 28 >> 2] << 2) + 1052520 | 0;
            block10 : {
             if (HEAP32[$1_1 >> 2] != ($2_1 | 0)) {
              if (HEAP32[$7_1 + 16 >> 2] != ($2_1 | 0)) {
               HEAP32[$7_1 + 20 >> 2] = $0_1;
               if ($0_1) {
                break block10
               }
               break block9;
              }
              HEAP32[$7_1 + 16 >> 2] = $0_1;
              if ($0_1) {
               break block10
              }
              break block9;
             }
             HEAP32[$1_1 >> 2] = $0_1;
             if (!$0_1) {
              break block11
             }
            }
            HEAP32[$0_1 + 24 >> 2] = $7_1;
            $1_1 = HEAP32[$2_1 + 16 >> 2];
            if ($1_1) {
             HEAP32[$0_1 + 16 >> 2] = $1_1;
             HEAP32[$1_1 + 24 >> 2] = $0_1;
            }
            $1_1 = HEAP32[$2_1 + 20 >> 2];
            if (!$1_1) {
             break block9
            }
            HEAP32[$0_1 + 20 >> 2] = $1_1;
            HEAP32[$1_1 + 24 >> 2] = $0_1;
            break block9;
           }
           $4_1 = (HEAP32[$0_1 + 4 >> 2] & -8) - $5_1 | 0;
           $1_1 = $4_1 >>> 0 < $3_1 >>> 0;
           $3_1 = $1_1 ? $4_1 : $3_1;
           $2_1 = $1_1 ? $0_1 : $2_1;
           $1_1 = $0_1;
           continue;
          };
         }
         (wasm2js_i32$0 = 1052928, wasm2js_i32$1 = __wasm_rotl_i32($6_1) & $4_1), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
        }
        $0_1 = $2_1 + 8 | 0;
        HEAP32[$2_1 + 4 >> 2] = $1_1 | 3;
        $1_1 = $1_1 + $2_1 | 0;
        HEAP32[$1_1 + 4 >> 2] = HEAP32[$1_1 + 4 >> 2] | 1;
        break block;
       }
       $2_1 = 2 << $0_1;
       $0_1 = (0 - $2_1 | $2_1) & $1_1 << $0_1;
       $6_1 = $0_1 ? 31 - Math_clz32($0_1 ^ $0_1 - 1) | 0 : 32;
       $1_1 = $6_1 << 3;
       $2_1 = $1_1 + 1052664 | 0;
       $0_1 = HEAP32[$1_1 + 1052672 >> 2];
       $3_1 = HEAP32[$0_1 + 8 >> 2];
       block12 : {
        if (($2_1 | 0) != ($3_1 | 0)) {
         HEAP32[$3_1 + 12 >> 2] = $2_1;
         HEAP32[$2_1 + 8 >> 2] = $3_1;
         break block12;
        }
        (wasm2js_i32$0 = 1052928, wasm2js_i32$1 = __wasm_rotl_i32($6_1) & $4_1), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
       }
       HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
       $7_1 = $0_1 + $5_1 | 0;
       $6_1 = $1_1 - $5_1 | 0;
       HEAP32[$7_1 + 4 >> 2] = $6_1 | 1;
       HEAP32[$0_1 + $1_1 >> 2] = $6_1;
       $2_1 = HEAP32[263234];
       if ($2_1) {
        $1_1 = HEAP32[263236];
        $4_1 = HEAP32[263232];
        $3_1 = 1 << ($2_1 >>> 3);
        block13 : {
         if (!($4_1 & $3_1)) {
          HEAP32[263232] = $3_1 | $4_1;
          $3_1 = ($2_1 & -8) + 1052664 | 0;
          $4_1 = $3_1;
          break block13;
         }
         $2_1 = $2_1 & -8;
         $4_1 = $2_1 + 1052664 | 0;
         $3_1 = HEAP32[$2_1 + 1052672 >> 2];
        }
        HEAP32[$4_1 + 8 >> 2] = $1_1;
        HEAP32[$3_1 + 12 >> 2] = $1_1;
        HEAP32[$1_1 + 12 >> 2] = $4_1;
        HEAP32[$1_1 + 8 >> 2] = $3_1;
       }
       $0_1 = $0_1 + 8 | 0;
       HEAP32[263236] = $7_1;
       HEAP32[263234] = $6_1;
       break block;
      }
      (wasm2js_i32$0 = 1052932, wasm2js_i32$1 = HEAP32[263233] & __wasm_rotl_i32(HEAP32[$2_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
     }
     block16 : {
      block14 : {
       if ($3_1 >>> 0 >= 16) {
        HEAP32[$2_1 + 4 >> 2] = $5_1 | 3;
        $6_1 = $2_1 + $5_1 | 0;
        HEAP32[$6_1 + 4 >> 2] = $3_1 | 1;
        HEAP32[$3_1 + $6_1 >> 2] = $3_1;
        $1_1 = HEAP32[263234];
        if (!$1_1) {
         break block14
        }
        $0_1 = HEAP32[263236];
        $4_1 = HEAP32[263232];
        $7_1 = 1 << ($1_1 >>> 3);
        block15 : {
         if (!($4_1 & $7_1)) {
          HEAP32[263232] = $4_1 | $7_1;
          $4_1 = ($1_1 & -8) + 1052664 | 0;
          $1_1 = $4_1;
          break block15;
         }
         $4_1 = $1_1 & -8;
         $1_1 = $4_1 + 1052664 | 0;
         $4_1 = HEAP32[$4_1 + 1052672 >> 2];
        }
        HEAP32[$1_1 + 8 >> 2] = $0_1;
        HEAP32[$4_1 + 12 >> 2] = $0_1;
        HEAP32[$0_1 + 12 >> 2] = $1_1;
        HEAP32[$0_1 + 8 >> 2] = $4_1;
        break block14;
       }
       $0_1 = $3_1 + $5_1 | 0;
       HEAP32[$2_1 + 4 >> 2] = $0_1 | 3;
       $0_1 = $0_1 + $2_1 | 0;
       HEAP32[$0_1 + 4 >> 2] = HEAP32[$0_1 + 4 >> 2] | 1;
       break block16;
      }
      HEAP32[263236] = $6_1;
      HEAP32[263234] = $3_1;
     }
     $0_1 = $2_1 + 8 | 0;
     if (!$0_1) {
      break block1
     }
     break block;
    }
    $3_1 = 0 - $5_1 | 0;
    $2_1 = HEAP32[($7_1 << 2) + 1052520 >> 2];
    block20 : {
     block19 : {
      block17 : {
       if (!$2_1) {
        $1_1 = 0;
        $0_1 = 0;
        break block17;
       }
       $1_1 = 0;
       $4_1 = $5_1 << (($7_1 | 0) != 31 ? 25 - ($7_1 >>> 1 | 0) | 0 : 0);
       $0_1 = 0;
       while (1) {
        block18 : {
         $6_1 = HEAP32[$2_1 + 4 >> 2] & -8;
         if ($6_1 >>> 0 < $5_1 >>> 0) {
          break block18
         }
         $6_1 = $6_1 - $5_1 | 0;
         if ($6_1 >>> 0 >= $3_1 >>> 0) {
          break block18
         }
         $1_1 = $2_1;
         $3_1 = $6_1;
         if ($3_1) {
          break block18
         }
         $3_1 = 0;
         $0_1 = $1_1;
         break block19;
        }
        $6_1 = HEAP32[$2_1 + 20 >> 2];
        $2_1 = HEAP32[(($4_1 >>> 29 & 4) + $2_1 | 0) + 16 >> 2];
        $0_1 = $6_1 ? (($6_1 | 0) != ($2_1 | 0) ? $6_1 : $0_1) : $0_1;
        $4_1 = $4_1 << 1;
        if ($2_1) {
         continue
        }
        break;
       };
      }
      if (!($0_1 | $1_1)) {
       $1_1 = 0;
       $0_1 = 2 << $7_1;
       $0_1 = $8_1 & (0 - $0_1 | $0_1);
       if (!$0_1) {
        break block1
       }
       if ($0_1) {
        $0_1 = 31 - Math_clz32($0_1 - 1 ^ $0_1) | 0
       } else {
        $0_1 = 32
       }
       $0_1 = HEAP32[($0_1 << 2) + 1052520 >> 2];
      }
      if (!$0_1) {
       break block20
      }
     }
     while (1) {
      $4_1 = HEAP32[$0_1 + 4 >> 2] & -8;
      $6_1 = $4_1 - $5_1 | 0;
      $2_1 = $6_1 >>> 0 < $3_1 >>> 0;
      $4_1 = $4_1 >>> 0 < $5_1 >>> 0;
      $3_1 = $4_1 ? $3_1 : $2_1 ? $6_1 : $3_1;
      $1_1 = $4_1 ? $1_1 : $2_1 ? $0_1 : $1_1;
      $2_1 = HEAP32[$0_1 + 16 >> 2];
      if ($2_1) {
       $0_1 = $2_1
      } else {
       $0_1 = HEAP32[$0_1 + 20 >> 2]
      }
      if ($0_1) {
       continue
      }
      break;
     };
    }
    if (!$1_1) {
     break block1
    }
    $0_1 = HEAP32[263234];
    if ($0_1 >>> 0 >= $5_1 >>> 0 & $0_1 - $5_1 >>> 0 <= $3_1 >>> 0) {
     break block1
    }
    $7_1 = HEAP32[$1_1 + 24 >> 2];
    block22 : {
     block21 : {
      $0_1 = HEAP32[$1_1 + 12 >> 2];
      if (($1_1 | 0) == ($0_1 | 0)) {
       $0_1 = HEAP32[$1_1 + 20 >> 2];
       $2_1 = HEAP32[($0_1 ? 20 : 16) + $1_1 >> 2];
       if ($2_1) {
        break block21
       }
       $0_1 = 0;
       break block22;
      }
      $2_1 = HEAP32[$1_1 + 8 >> 2];
      HEAP32[$2_1 + 12 >> 2] = $0_1;
      HEAP32[$0_1 + 8 >> 2] = $2_1;
      break block22;
     }
     $4_1 = $0_1 ? $1_1 + 20 | 0 : $1_1 + 16 | 0;
     while (1) {
      $6_1 = $4_1;
      $0_1 = $2_1;
      $2_1 = HEAP32[$0_1 + 20 >> 2];
      $4_1 = $2_1 ? $0_1 + 20 | 0 : $0_1 + 16 | 0;
      $2_1 = HEAP32[($2_1 ? 20 : 16) + $0_1 >> 2];
      if ($2_1) {
       continue
      }
      break;
     };
     HEAP32[$6_1 >> 2] = 0;
    }
    block23 : {
     if (!$7_1) {
      break block23
     }
     block25 : {
      $2_1 = (HEAP32[$1_1 + 28 >> 2] << 2) + 1052520 | 0;
      block24 : {
       if (HEAP32[$2_1 >> 2] != ($1_1 | 0)) {
        if (HEAP32[$7_1 + 16 >> 2] != ($1_1 | 0)) {
         HEAP32[$7_1 + 20 >> 2] = $0_1;
         if ($0_1) {
          break block24
         }
         break block23;
        }
        HEAP32[$7_1 + 16 >> 2] = $0_1;
        if ($0_1) {
         break block24
        }
        break block23;
       }
       HEAP32[$2_1 >> 2] = $0_1;
       if (!$0_1) {
        break block25
       }
      }
      HEAP32[$0_1 + 24 >> 2] = $7_1;
      $2_1 = HEAP32[$1_1 + 16 >> 2];
      if ($2_1) {
       HEAP32[$0_1 + 16 >> 2] = $2_1;
       HEAP32[$2_1 + 24 >> 2] = $0_1;
      }
      $2_1 = HEAP32[$1_1 + 20 >> 2];
      if (!$2_1) {
       break block23
      }
      HEAP32[$0_1 + 20 >> 2] = $2_1;
      HEAP32[$2_1 + 24 >> 2] = $0_1;
      break block23;
     }
     (wasm2js_i32$0 = 1052932, wasm2js_i32$1 = HEAP32[263233] & __wasm_rotl_i32(HEAP32[$1_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
    }
    block26 : {
     if ($3_1 >>> 0 >= 16) {
      HEAP32[$1_1 + 4 >> 2] = $5_1 | 3;
      $0_1 = $1_1 + $5_1 | 0;
      HEAP32[$0_1 + 4 >> 2] = $3_1 | 1;
      HEAP32[$0_1 + $3_1 >> 2] = $3_1;
      if ($3_1 >>> 0 >= 256) {
       $59($0_1, $3_1);
       break block26;
      }
      $2_1 = HEAP32[263232];
      $4_1 = 1 << ($3_1 >>> 3);
      block27 : {
       if (!($2_1 & $4_1)) {
        HEAP32[263232] = $2_1 | $4_1;
        $3_1 = ($3_1 & 248) + 1052664 | 0;
        $2_1 = $3_1;
        break block27;
       }
       $4_1 = $3_1 & 248;
       $2_1 = $4_1 + 1052664 | 0;
       $3_1 = HEAP32[$4_1 + 1052672 >> 2];
      }
      HEAP32[$2_1 + 8 >> 2] = $0_1;
      HEAP32[$3_1 + 12 >> 2] = $0_1;
      HEAP32[$0_1 + 12 >> 2] = $2_1;
      HEAP32[$0_1 + 8 >> 2] = $3_1;
      break block26;
     }
     $0_1 = $3_1 + $5_1 | 0;
     HEAP32[$1_1 + 4 >> 2] = $0_1 | 3;
     $0_1 = $0_1 + $1_1 | 0;
     HEAP32[$0_1 + 4 >> 2] = HEAP32[$0_1 + 4 >> 2] | 1;
    }
    $0_1 = $1_1 + 8 | 0;
    if ($0_1) {
     break block
    }
   }
   block32 : {
    block40 : {
     block39 : {
      block38 : {
       block33 : {
        $1_1 = HEAP32[263234];
        if ($1_1 >>> 0 < $5_1 >>> 0) {
         $0_1 = HEAP32[263235];
         if ($0_1 >>> 0 <= $5_1 >>> 0) {
          $0_1 = $9_1 + 4 | 0;
          block29 : {
           block28 : {
            $1_1 = $5_1 + 65583 & -65536;
            if (!$1_1) {
             break block28
            }
            $4_1 = HEAPU8[1052973];
            HEAP8[1052973] = 1;
            $2_1 = 1052976;
            if ($1_1 >>> 0 > 61136) {
             break block28
            }
            if ($4_1) {
             break block28
            }
            $3_1 = 61136;
            break block29;
           }
           $2_1 = 0;
           $1_1 = ($1_1 >>> 16 | 0) + (($1_1 & 65535) != 0) | 0;
           $4_1 = __wasm_memory_grow($1_1 | 0);
           $3_1 = 0;
           if (($4_1 | 0) == -1) {
            break block29
           }
           $1_1 = $1_1 << 16;
           $2_1 = $4_1 << 16;
           $3_1 = ($2_1 | 0) == (0 - $1_1 | 0) ? $1_1 - 16 | 0 : $1_1;
          }
          $1_1 = $3_1;
          HEAP32[$0_1 + 8 >> 2] = 0;
          HEAP32[$0_1 + 4 >> 2] = $1_1;
          HEAP32[$0_1 >> 2] = $2_1;
          $1_1 = HEAP32[$9_1 + 4 >> 2];
          if (!$1_1) {
           $0_1 = 0;
           break block;
          }
          $6_1 = HEAP32[$9_1 + 12 >> 2];
          $4_1 = HEAP32[$9_1 + 8 >> 2];
          $0_1 = $4_1 + HEAP32[263238] | 0;
          HEAP32[263238] = $0_1;
          $2_1 = HEAP32[263239];
          HEAP32[263239] = $0_1 >>> 0 > $2_1 >>> 0 ? $0_1 : $2_1;
          block31 : {
           block30 : {
            $2_1 = HEAP32[263237];
            if ($2_1) {
             $0_1 = 1052648;
             while (1) {
              $3_1 = HEAP32[$0_1 >> 2];
              $7_1 = HEAP32[$0_1 + 4 >> 2];
              if (($1_1 | 0) == ($3_1 + $7_1 | 0)) {
               break block30
              }
              $0_1 = HEAP32[$0_1 + 8 >> 2];
              if ($0_1) {
               continue
              }
              break;
             };
             break block31;
            }
            $0_1 = HEAP32[263241];
            if (!($0_1 >>> 0 <= $1_1 >>> 0 ? $0_1 : 0)) {
             HEAP32[263241] = $1_1
            }
            HEAP32[263242] = 4095;
            HEAP32[263165] = $6_1;
            HEAP32[263163] = $4_1;
            HEAP32[263162] = $1_1;
            HEAP32[263169] = 1052664;
            HEAP32[263171] = 1052672;
            HEAP32[263168] = 1052664;
            HEAP32[263173] = 1052680;
            HEAP32[263170] = 1052672;
            HEAP32[263175] = 1052688;
            HEAP32[263172] = 1052680;
            HEAP32[263177] = 1052696;
            HEAP32[263174] = 1052688;
            HEAP32[263179] = 1052704;
            HEAP32[263176] = 1052696;
            HEAP32[263181] = 1052712;
            HEAP32[263178] = 1052704;
            HEAP32[263183] = 1052720;
            HEAP32[263180] = 1052712;
            HEAP32[263185] = 1052728;
            HEAP32[263182] = 1052720;
            HEAP32[263184] = 1052728;
            HEAP32[263187] = 1052736;
            HEAP32[263186] = 1052736;
            HEAP32[263189] = 1052744;
            HEAP32[263188] = 1052744;
            HEAP32[263191] = 1052752;
            HEAP32[263190] = 1052752;
            HEAP32[263193] = 1052760;
            HEAP32[263192] = 1052760;
            HEAP32[263195] = 1052768;
            HEAP32[263194] = 1052768;
            HEAP32[263197] = 1052776;
            HEAP32[263196] = 1052776;
            HEAP32[263199] = 1052784;
            HEAP32[263198] = 1052784;
            HEAP32[263201] = 1052792;
            HEAP32[263203] = 1052800;
            HEAP32[263200] = 1052792;
            HEAP32[263205] = 1052808;
            HEAP32[263202] = 1052800;
            HEAP32[263207] = 1052816;
            HEAP32[263204] = 1052808;
            HEAP32[263209] = 1052824;
            HEAP32[263206] = 1052816;
            HEAP32[263211] = 1052832;
            HEAP32[263208] = 1052824;
            HEAP32[263213] = 1052840;
            HEAP32[263210] = 1052832;
            HEAP32[263215] = 1052848;
            HEAP32[263212] = 1052840;
            HEAP32[263217] = 1052856;
            HEAP32[263214] = 1052848;
            HEAP32[263219] = 1052864;
            HEAP32[263216] = 1052856;
            HEAP32[263221] = 1052872;
            HEAP32[263218] = 1052864;
            HEAP32[263223] = 1052880;
            HEAP32[263220] = 1052872;
            HEAP32[263225] = 1052888;
            HEAP32[263222] = 1052880;
            HEAP32[263227] = 1052896;
            HEAP32[263224] = 1052888;
            HEAP32[263229] = 1052904;
            HEAP32[263226] = 1052896;
            HEAP32[263231] = 1052912;
            HEAP32[263228] = 1052904;
            $0_1 = $1_1 + 15 & -8;
            $2_1 = $0_1 - 8 | 0;
            HEAP32[263237] = $2_1;
            HEAP32[263230] = 1052912;
            $4_1 = $4_1 - 40 | 0;
            $0_1 = ($4_1 + ($1_1 - $0_1 | 0) | 0) + 8 | 0;
            HEAP32[263235] = $0_1;
            HEAP32[$2_1 + 4 >> 2] = $0_1 | 1;
            HEAP32[($1_1 + $4_1 | 0) + 4 >> 2] = 40;
            HEAP32[263240] = 2097152;
            break block32;
           }
           if ($1_1 >>> 0 <= $2_1 >>> 0) {
            break block31
           }
           if ($2_1 >>> 0 < $3_1 >>> 0) {
            break block31
           }
           $3_1 = HEAP32[$0_1 + 12 >> 2];
           if ($3_1 & 1) {
            break block31
           }
           if (($6_1 | 0) == ($3_1 >>> 1 | 0)) {
            break block33
           }
          }
          $0_1 = HEAP32[263241];
          HEAP32[263241] = $0_1 >>> 0 < $1_1 >>> 0 ? $0_1 : $1_1;
          $3_1 = $1_1 + $4_1 | 0;
          $0_1 = 1052648;
          block35 : {
           block34 : {
            while (1) {
             $7_1 = HEAP32[$0_1 >> 2];
             if (($7_1 | 0) != ($3_1 | 0)) {
              $0_1 = HEAP32[$0_1 + 8 >> 2];
              if ($0_1) {
               continue
              }
              break block34;
             }
             break;
            };
            $3_1 = HEAP32[$0_1 + 12 >> 2];
            if ($3_1 & 1) {
             break block34
            }
            if (($6_1 | 0) == ($3_1 >>> 1 | 0)) {
             break block35
            }
           }
           $0_1 = 1052648;
           while (1) {
            block36 : {
             $3_1 = HEAP32[$0_1 >> 2];
             if ($3_1 >>> 0 <= $2_1 >>> 0) {
              $7_1 = $3_1 + HEAP32[$0_1 + 4 >> 2] | 0;
              if ($7_1 >>> 0 > $2_1 >>> 0) {
               break block36
              }
             }
             $0_1 = HEAP32[$0_1 + 8 >> 2];
             continue;
            }
            break;
           };
           $0_1 = $1_1 + 15 & -8;
           $3_1 = $0_1 - 8 | 0;
           HEAP32[263237] = $3_1;
           $8_1 = $4_1 - 40 | 0;
           $0_1 = ($8_1 + ($1_1 - $0_1 | 0) | 0) + 8 | 0;
           HEAP32[263235] = $0_1;
           HEAP32[$3_1 + 4 >> 2] = $0_1 | 1;
           HEAP32[($1_1 + $8_1 | 0) + 4 >> 2] = 40;
           HEAP32[263240] = 2097152;
           $0_1 = ($7_1 - 32 & -8) - 8 | 0;
           $3_1 = $0_1 >>> 0 < $2_1 + 16 >>> 0 ? $2_1 : $0_1;
           HEAP32[$3_1 + 4 >> 2] = 27;
           $8_1 = HEAP32[263163];
           $11_1 = HEAP32[263162];
           $0_1 = HEAP32[263165];
           $10_1 = $3_1 + 16 | 0;
           HEAP32[$10_1 >> 2] = HEAP32[263164];
           HEAP32[$10_1 + 4 >> 2] = $0_1;
           $0_1 = $3_1 + 8 | 0;
           HEAP32[$0_1 >> 2] = $11_1;
           HEAP32[$0_1 + 4 >> 2] = $8_1;
           HEAP32[263165] = $6_1;
           HEAP32[263163] = $4_1;
           HEAP32[263162] = $1_1;
           HEAP32[263164] = $0_1;
           $0_1 = $3_1 + 28 | 0;
           while (1) {
            HEAP32[$0_1 >> 2] = 7;
            $0_1 = $0_1 + 4 | 0;
            if ($7_1 >>> 0 > $0_1 >>> 0) {
             continue
            }
            break;
           };
           if (($2_1 | 0) == ($3_1 | 0)) {
            break block32
           }
           HEAP32[$3_1 + 4 >> 2] = HEAP32[$3_1 + 4 >> 2] & -2;
           $0_1 = $3_1 - $2_1 | 0;
           HEAP32[$2_1 + 4 >> 2] = $0_1 | 1;
           HEAP32[$3_1 >> 2] = $0_1;
           if ($0_1 >>> 0 >= 256) {
            $59($2_1, $0_1);
            break block32;
           }
           $1_1 = HEAP32[263232];
           $4_1 = 1 << ($0_1 >>> 3);
           block37 : {
            if (!($1_1 & $4_1)) {
             HEAP32[263232] = $1_1 | $4_1;
             $0_1 = ($0_1 & 248) + 1052664 | 0;
             $1_1 = $0_1;
             break block37;
            }
            $0_1 = $0_1 & 248;
            $1_1 = $0_1 + 1052664 | 0;
            $0_1 = HEAP32[$0_1 + 1052672 >> 2];
           }
           HEAP32[$1_1 + 8 >> 2] = $2_1;
           HEAP32[$0_1 + 12 >> 2] = $2_1;
           HEAP32[$2_1 + 12 >> 2] = $1_1;
           HEAP32[$2_1 + 8 >> 2] = $0_1;
           break block32;
          }
          HEAP32[$0_1 >> 2] = $1_1;
          HEAP32[$0_1 + 4 >> 2] = $4_1 + HEAP32[$0_1 + 4 >> 2];
          $4_1 = ($1_1 + 15 & -8) - 8 | 0;
          HEAP32[$4_1 + 4 >> 2] = $5_1 | 3;
          $3_1 = ($7_1 + 15 & -8) - 8 | 0;
          $0_1 = $4_1 + $5_1 | 0;
          $5_1 = $3_1 - $0_1 | 0;
          if (HEAP32[263237] == ($3_1 | 0)) {
           break block38
          }
          if (HEAP32[263236] == ($3_1 | 0)) {
           break block39
          }
          $2_1 = HEAP32[$3_1 + 4 >> 2];
          if (($2_1 & 3) == 1) {
           $1_1 = $2_1 & -8;
           $57($3_1, $1_1);
           $5_1 = $1_1 + $5_1 | 0;
           $3_1 = $1_1 + $3_1 | 0;
           $2_1 = HEAP32[$3_1 + 4 >> 2];
          }
          HEAP32[$3_1 + 4 >> 2] = $2_1 & -2;
          HEAP32[$0_1 + 4 >> 2] = $5_1 | 1;
          HEAP32[$0_1 + $5_1 >> 2] = $5_1;
          if ($5_1 >>> 0 >= 256) {
           $59($0_1, $5_1);
           break block40;
          }
          $1_1 = HEAP32[263232];
          $2_1 = 1 << ($5_1 >>> 3);
          block41 : {
           if (!($1_1 & $2_1)) {
            HEAP32[263232] = $1_1 | $2_1;
            $5_1 = ($5_1 & 248) + 1052664 | 0;
            $3_1 = $5_1;
            break block41;
           }
           $1_1 = $5_1 & 248;
           $3_1 = $1_1 + 1052664 | 0;
           $5_1 = HEAP32[$1_1 + 1052672 >> 2];
          }
          HEAP32[$3_1 + 8 >> 2] = $0_1;
          HEAP32[$5_1 + 12 >> 2] = $0_1;
          HEAP32[$0_1 + 12 >> 2] = $3_1;
          HEAP32[$0_1 + 8 >> 2] = $5_1;
          break block40;
         }
         $1_1 = $0_1 - $5_1 | 0;
         HEAP32[263235] = $1_1;
         $0_1 = HEAP32[263237];
         $2_1 = $0_1 + $5_1 | 0;
         HEAP32[263237] = $2_1;
         HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
         HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
         $0_1 = $0_1 + 8 | 0;
         break block;
        }
        $0_1 = HEAP32[263236];
        $2_1 = $1_1 - $5_1 | 0;
        block42 : {
         if ($2_1 >>> 0 <= 15) {
          HEAP32[263236] = 0;
          HEAP32[263234] = 0;
          HEAP32[$0_1 + 4 >> 2] = $1_1 | 3;
          $1_1 = $0_1 + $1_1 | 0;
          HEAP32[$1_1 + 4 >> 2] = HEAP32[$1_1 + 4 >> 2] | 1;
          break block42;
         }
         HEAP32[263234] = $2_1;
         $4_1 = $0_1 + $5_1 | 0;
         HEAP32[263236] = $4_1;
         HEAP32[$4_1 + 4 >> 2] = $2_1 | 1;
         HEAP32[$0_1 + $1_1 >> 2] = $2_1;
         HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
        }
        $0_1 = $0_1 + 8 | 0;
        break block;
       }
       HEAP32[$0_1 + 4 >> 2] = $4_1 + $7_1;
       $0_1 = HEAP32[263237];
       $1_1 = $0_1 + 15 & -8;
       $2_1 = $1_1 - 8 | 0;
       HEAP32[263237] = $2_1;
       $4_1 = $4_1 + HEAP32[263235] | 0;
       $1_1 = ($4_1 + ($0_1 - $1_1 | 0) | 0) + 8 | 0;
       HEAP32[263235] = $1_1;
       HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[($0_1 + $4_1 | 0) + 4 >> 2] = 40;
       HEAP32[263240] = 2097152;
       break block32;
      }
      HEAP32[263237] = $0_1;
      $1_1 = HEAP32[263235] + $5_1 | 0;
      HEAP32[263235] = $1_1;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      break block40;
     }
     HEAP32[263236] = $0_1;
     $1_1 = HEAP32[263234] + $5_1 | 0;
     HEAP32[263234] = $1_1;
     HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
     HEAP32[$0_1 + $1_1 >> 2] = $1_1;
    }
    $0_1 = $4_1 + 8 | 0;
    break block;
   }
   $0_1 = 0;
   $1_1 = HEAP32[263235];
   if ($1_1 >>> 0 <= $5_1 >>> 0) {
    break block
   }
   $1_1 = $1_1 - $5_1 | 0;
   HEAP32[263235] = $1_1;
   $0_1 = HEAP32[263237];
   $2_1 = $0_1 + $5_1 | 0;
   HEAP32[263237] = $2_1;
   HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
   HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
   $0_1 = $0_1 + 8 | 0;
  }
  global$0 = $9_1 + 16 | 0;
  return $0_1;
 }
 
 function $56($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0;
  $1_1 = $0_1 - 8 | 0;
  $3_1 = HEAP32[$0_1 - 4 >> 2];
  $0_1 = $3_1 & -8;
  $2_1 = $1_1 + $0_1 | 0;
  block1 : {
   block : {
    if ($3_1 & 1) {
     break block
    }
    if (!($3_1 & 2)) {
     break block1
    }
    $3_1 = HEAP32[$1_1 >> 2];
    $0_1 = $3_1 + $0_1 | 0;
    $1_1 = $1_1 - $3_1 | 0;
    if (($1_1 | 0) == HEAP32[263236]) {
     if ((HEAP32[$2_1 + 4 >> 2] & 3) != 3) {
      break block
     }
     HEAP32[263234] = $0_1;
     HEAP32[$2_1 + 4 >> 2] = HEAP32[$2_1 + 4 >> 2] & -2;
     HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
     HEAP32[$2_1 >> 2] = $0_1;
     return;
    }
    $57($1_1, $3_1);
   }
   block8 : {
    block5 : {
     block7 : {
      block6 : {
       block3 : {
        block2 : {
         $3_1 = HEAP32[$2_1 + 4 >> 2];
         block4 : {
          if (!($3_1 & 2)) {
           if (($2_1 | 0) == HEAP32[263237]) {
            break block2
           }
           if (($2_1 | 0) == HEAP32[263236]) {
            break block3
           }
           $4_1 = $2_1;
           $2_1 = $3_1 & -8;
           $57($4_1, $2_1);
           $0_1 = $0_1 + $2_1 | 0;
           HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
           HEAP32[$0_1 + $1_1 >> 2] = $0_1;
           if (HEAP32[263236] != ($1_1 | 0)) {
            break block4
           }
           HEAP32[263234] = $0_1;
           return;
          }
          HEAP32[$2_1 + 4 >> 2] = $3_1 & -2;
          HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
          HEAP32[$0_1 + $1_1 >> 2] = $0_1;
         }
         if ($0_1 >>> 0 < 256) {
          break block5
         }
         $59($1_1, $0_1);
         $0_1 = HEAP32[263242] - 1 | 0;
         HEAP32[263242] = $0_1;
         if ($0_1) {
          break block1
         }
         $0_1 = HEAP32[263164];
         if ($0_1) {
          break block6
         }
         $0_1 = 4095;
         break block7;
        }
        HEAP32[263237] = $1_1;
        $0_1 = HEAP32[263235] + $0_1 | 0;
        HEAP32[263235] = $0_1;
        HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
        if (HEAP32[263236] == ($1_1 | 0)) {
         HEAP32[263234] = 0;
         HEAP32[263236] = 0;
        }
        $2_1 = HEAP32[263240];
        if ($2_1 >>> 0 >= $0_1 >>> 0) {
         break block1
        }
        $0_1 = HEAP32[263237];
        if (!$0_1) {
         break block1
        }
        $3_1 = HEAP32[263235];
        if ($3_1 >>> 0 < 41) {
         break block8
        }
        $1_1 = 1052648;
        while (1) {
         $4_1 = HEAP32[$1_1 >> 2];
         if ($0_1 >>> 0 >= $4_1 >>> 0 & $0_1 >>> 0 < HEAP32[$1_1 + 4 >> 2] + $4_1 >>> 0) {
          break block8
         }
         $1_1 = HEAP32[$1_1 + 8 >> 2];
         continue;
        };
       }
       HEAP32[263236] = $1_1;
       $0_1 = HEAP32[263234] + $0_1 | 0;
       HEAP32[263234] = $0_1;
       HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
       HEAP32[$0_1 + $1_1 >> 2] = $0_1;
       return;
      }
      $1_1 = 0;
      while (1) {
       $1_1 = $1_1 + 1 | 0;
       $0_1 = HEAP32[$0_1 + 8 >> 2];
       if ($0_1) {
        continue
       }
       break;
      };
      $0_1 = $1_1 >>> 0 <= 4095 ? 4095 : $1_1;
     }
     HEAP32[263242] = $0_1;
     return;
    }
    $2_1 = HEAP32[263232];
    $3_1 = 1 << ($0_1 >>> 3);
    block9 : {
     if (!($2_1 & $3_1)) {
      HEAP32[263232] = $2_1 | $3_1;
      $0_1 = ($0_1 & 248) + 1052664 | 0;
      $2_1 = $0_1;
      break block9;
     }
     $0_1 = $0_1 & 248;
     $2_1 = $0_1 + 1052664 | 0;
     $0_1 = HEAP32[$0_1 + 1052672 >> 2];
    }
    HEAP32[$2_1 + 8 >> 2] = $1_1;
    HEAP32[$0_1 + 12 >> 2] = $1_1;
    HEAP32[$1_1 + 12 >> 2] = $2_1;
    HEAP32[$1_1 + 8 >> 2] = $0_1;
    return;
   }
   $0_1 = HEAP32[263164];
   if ($0_1) {
    $1_1 = 0;
    while (1) {
     $1_1 = $1_1 + 1 | 0;
     $0_1 = HEAP32[$0_1 + 8 >> 2];
     if ($0_1) {
      continue
     }
     break;
    };
    $0_1 = $1_1 >>> 0 <= 4095 ? 4095 : $1_1;
   } else {
    $0_1 = 4095
   }
   HEAP32[263242] = $0_1;
   if ($2_1 >>> 0 >= $3_1 >>> 0) {
    break block1
   }
   HEAP32[263240] = -1;
  }
 }
 
 function $57($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $2_1 = HEAP32[$0_1 + 12 >> 2];
  block5 : {
   block2 : {
    block4 : {
     if ($1_1 >>> 0 >= 256) {
      $3_1 = HEAP32[$0_1 + 24 >> 2];
      block1 : {
       block : {
        if (($0_1 | 0) == ($2_1 | 0)) {
         $2_1 = HEAP32[$0_1 + 20 >> 2];
         $1_1 = HEAP32[($2_1 ? 20 : 16) + $0_1 >> 2];
         if ($1_1) {
          break block
         }
         $2_1 = 0;
         break block1;
        }
        $1_1 = HEAP32[$0_1 + 8 >> 2];
        HEAP32[$1_1 + 12 >> 2] = $2_1;
        HEAP32[$2_1 + 8 >> 2] = $1_1;
        break block1;
       }
       $4_1 = $2_1 ? $0_1 + 20 | 0 : $0_1 + 16 | 0;
       while (1) {
        $5_1 = $4_1;
        $2_1 = $1_1;
        $1_1 = HEAP32[$2_1 + 20 >> 2];
        $4_1 = $1_1 ? $2_1 + 20 | 0 : $2_1 + 16 | 0;
        $1_1 = HEAP32[($1_1 ? 20 : 16) + $2_1 >> 2];
        if ($1_1) {
         continue
        }
        break;
       };
       HEAP32[$5_1 >> 2] = 0;
      }
      if (!$3_1) {
       break block2
      }
      block3 : {
       $1_1 = (HEAP32[$0_1 + 28 >> 2] << 2) + 1052520 | 0;
       if (HEAP32[$1_1 >> 2] != ($0_1 | 0)) {
        if (HEAP32[$3_1 + 16 >> 2] == ($0_1 | 0)) {
         break block3
        }
        HEAP32[$3_1 + 20 >> 2] = $2_1;
        if ($2_1) {
         break block4
        }
        break block2;
       }
       HEAP32[$1_1 >> 2] = $2_1;
       if (!$2_1) {
        break block5
       }
       break block4;
      }
      HEAP32[$3_1 + 16 >> 2] = $2_1;
      if ($2_1) {
       break block4
      }
      break block2;
     }
     $0_1 = HEAP32[$0_1 + 8 >> 2];
     if (($0_1 | 0) != ($2_1 | 0)) {
      HEAP32[$0_1 + 12 >> 2] = $2_1;
      HEAP32[$2_1 + 8 >> 2] = $0_1;
      return;
     }
     (wasm2js_i32$0 = 1052928, wasm2js_i32$1 = HEAP32[263232] & __wasm_rotl_i32($1_1 >>> 3 | 0)), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
     return;
    }
    HEAP32[$2_1 + 24 >> 2] = $3_1;
    $1_1 = HEAP32[$0_1 + 16 >> 2];
    if ($1_1) {
     HEAP32[$2_1 + 16 >> 2] = $1_1;
     HEAP32[$1_1 + 24 >> 2] = $2_1;
    }
    $0_1 = HEAP32[$0_1 + 20 >> 2];
    if (!$0_1) {
     break block2
    }
    HEAP32[$2_1 + 20 >> 2] = $0_1;
    HEAP32[$0_1 + 24 >> 2] = $2_1;
    return;
   }
   return;
  }
  (wasm2js_i32$0 = 1052932, wasm2js_i32$1 = HEAP32[263233] & __wasm_rotl_i32(HEAP32[$0_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
 }
 
 function $58($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0;
  $2_1 = $0_1 + $1_1 | 0;
  block3 : {
   $3_1 = HEAP32[$0_1 + 4 >> 2];
   block1 : {
    block : {
     if ($3_1 & 1) {
      break block
     }
     if (!($3_1 & 2)) {
      break block1
     }
     $3_1 = HEAP32[$0_1 >> 2];
     $1_1 = $3_1 + $1_1 | 0;
     $0_1 = $0_1 - $3_1 | 0;
     if (($0_1 | 0) == HEAP32[263236]) {
      if ((HEAP32[$2_1 + 4 >> 2] & 3) != 3) {
       break block
      }
      HEAP32[263234] = $1_1;
      HEAP32[$2_1 + 4 >> 2] = HEAP32[$2_1 + 4 >> 2] & -2;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      HEAP32[$2_1 >> 2] = $1_1;
      return;
     }
     $57($0_1, $3_1);
    }
    block2 : {
     $3_1 = HEAP32[$2_1 + 4 >> 2];
     block4 : {
      if (!($3_1 & 2)) {
       if (($2_1 | 0) == HEAP32[263237]) {
        break block2
       }
       if (($2_1 | 0) == HEAP32[263236]) {
        break block3
       }
       $4_1 = $2_1;
       $2_1 = $3_1 & -8;
       $57($4_1, $2_1);
       $1_1 = $1_1 + $2_1 | 0;
       HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[$0_1 + $1_1 >> 2] = $1_1;
       if (HEAP32[263236] != ($0_1 | 0)) {
        break block4
       }
       HEAP32[263234] = $1_1;
       return;
      }
      HEAP32[$2_1 + 4 >> 2] = $3_1 & -2;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      HEAP32[$0_1 + $1_1 >> 2] = $1_1;
     }
     if ($1_1 >>> 0 >= 256) {
      $59($0_1, $1_1);
      return;
     }
     $2_1 = HEAP32[263232];
     $3_1 = 1 << ($1_1 >>> 3);
     block5 : {
      if (!($2_1 & $3_1)) {
       HEAP32[263232] = $2_1 | $3_1;
       $1_1 = ($1_1 & 248) + 1052664 | 0;
       $2_1 = $1_1;
       break block5;
      }
      $1_1 = $1_1 & 248;
      $2_1 = $1_1 + 1052664 | 0;
      $1_1 = HEAP32[$1_1 + 1052672 >> 2];
     }
     HEAP32[$2_1 + 8 >> 2] = $0_1;
     HEAP32[$1_1 + 12 >> 2] = $0_1;
     HEAP32[$0_1 + 12 >> 2] = $2_1;
     HEAP32[$0_1 + 8 >> 2] = $1_1;
     return;
    }
    HEAP32[263237] = $0_1;
    $1_1 = HEAP32[263235] + $1_1 | 0;
    HEAP32[263235] = $1_1;
    HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
    if (HEAP32[263236] != ($0_1 | 0)) {
     break block1
    }
    HEAP32[263234] = 0;
    HEAP32[263236] = 0;
   }
   return;
  }
  HEAP32[263236] = $0_1;
  $1_1 = HEAP32[263234] + $1_1 | 0;
  HEAP32[263234] = $1_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
  HEAP32[$0_1 + $1_1 >> 2] = $1_1;
 }
 
 function $59($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  HEAP32[$0_1 + 16 >> 2] = 0;
  HEAP32[$0_1 + 20 >> 2] = 0;
  $2_1 = $0_1;
  $3_1 = $1_1 >>> 8 | 0;
  $0_1 = 0;
  block : {
   if (!$3_1) {
    break block
   }
   $0_1 = 31;
   if ($1_1 >>> 0 >= 16777216) {
    break block
   }
   $0_1 = Math_clz32($3_1);
   $0_1 = ($1_1 >>> 38 - $0_1 & 1 | $0_1 << 1) ^ 62;
  }
  HEAP32[$2_1 + 28 >> 2] = $0_1;
  $3_1 = ($0_1 << 2) + 1052520 | 0;
  $4_1 = 1 << $0_1;
  if (!($4_1 & HEAP32[263233])) {
   HEAP32[$3_1 >> 2] = $2_1;
   HEAP32[$2_1 + 24 >> 2] = $3_1;
   HEAP32[$2_1 + 12 >> 2] = $2_1;
   HEAP32[$2_1 + 8 >> 2] = $2_1;
   HEAP32[263233] = $4_1 | HEAP32[263233];
   return;
  }
  block2 : {
   $3_1 = HEAP32[$3_1 >> 2];
   block1 : {
    if ((HEAP32[$3_1 + 4 >> 2] & -8) == ($1_1 | 0)) {
     $0_1 = $3_1;
     break block1;
    }
    $4_1 = $1_1 << (($0_1 | 0) != 31 ? 25 - ($0_1 >>> 1 | 0) | 0 : 0);
    while (1) {
     $5_1 = ($4_1 >>> 29 & 4) + $3_1 | 0;
     $0_1 = HEAP32[$5_1 + 16 >> 2];
     if (!$0_1) {
      break block2
     }
     $4_1 = $4_1 << 1;
     $3_1 = $0_1;
     if ((HEAP32[$0_1 + 4 >> 2] & -8) != ($1_1 | 0)) {
      continue
     }
     break;
    };
   }
   $1_1 = HEAP32[$0_1 + 8 >> 2];
   HEAP32[$1_1 + 12 >> 2] = $2_1;
   HEAP32[$0_1 + 8 >> 2] = $2_1;
   HEAP32[$2_1 + 24 >> 2] = 0;
   HEAP32[$2_1 + 12 >> 2] = $0_1;
   HEAP32[$2_1 + 8 >> 2] = $1_1;
   return;
  }
  HEAP32[$5_1 + 16 >> 2] = $2_1;
  HEAP32[$2_1 + 24 >> 2] = $3_1;
  HEAP32[$2_1 + 12 >> 2] = $2_1;
  HEAP32[$2_1 + 8 >> 2] = $2_1;
 }
 
 function $60() {
  var $0_1 = 0;
  $0_1 = global$0 - 16 | 0;
  global$0 = $0_1;
  HEAP32[$0_1 >> 2] = $0_1 + 15;
  HEAP32[$0_1 + 4 >> 2] = 10;
  $83(1048675, $0_1, 1049256);
  wasm2js_trap();
 }
 
 function $61($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0;
  $0_1 = global$0 - 16 | 0;
  global$0 = $0_1;
  $3_1 = FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1051896, 11) | 0;
  $2_1 = $0_1 + 8 | 0;
  HEAP8[$2_1 + 5 | 0] = 0;
  HEAP8[$2_1 + 4 | 0] = $3_1;
  HEAP32[$2_1 >> 2] = $1_1;
  $1_1 = HEAPU8[$2_1 + 4 | 0];
  if (HEAPU8[$2_1 + 5 | 0]) {
   $3_1 = 1;
   block : {
    if ($1_1 & 1) {
     break block
    }
    $1_1 = HEAP32[$2_1 >> 2];
    if (!(HEAPU8[$1_1 + 10 | 0] & 128)) {
     $3_1 = FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1052182, 2) | 0;
     break block;
    }
    $3_1 = FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1052181, 1) | 0;
   }
   $1_1 = $3_1;
   HEAP8[$2_1 + 4 | 0] = $1_1;
  }
  global$0 = $0_1 + 16 | 0;
  return $1_1 & 1;
 }
 
 function $62($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $1_1 = HEAP32[262926];
  HEAP32[$0_1 + 8 >> 2] = 0 | HEAP32[262925];
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $1_1 = HEAP32[262924];
  HEAP32[$0_1 >> 2] = HEAP32[262923];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
 }
 
 function $63($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $1_1 = HEAP32[262922];
  HEAP32[$0_1 + 8 >> 2] = 0 | HEAP32[262921];
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $1_1 = HEAP32[262920];
  HEAP32[$0_1 >> 2] = HEAP32[262919];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
 }
 
 function $64($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  if (HEAP32[$0_1 >> 2] != -1) {
   return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], HEAP32[$0_1 + 4 >> 2], HEAP32[$0_1 + 8 >> 2]) | 0
  }
  $0_1 = HEAP32[HEAP32[$0_1 + 12 >> 2] >> 2];
  return $85(HEAP32[$1_1 >> 2], HEAP32[$1_1 + 4 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $65($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP32[$0_1 + 4 >> 2] = 1051880;
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $66($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0;
  $2_1 = $0_1;
  $0_1 = HEAP32[$1_1 + 4 >> 2];
  HEAP32[$2_1 >> 2] = HEAP32[$1_1 >> 2];
  HEAP32[$2_1 + 4 >> 2] = $0_1;
 }
 
 function $67($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0;
  $2_1 = HEAP32[$1_1 + 4 >> 2];
  $3_1 = HEAP32[$1_1 >> 2];
  $1_1 = $53(8, 4);
  if (!$1_1) {
   $77(4, 8);
   wasm2js_trap();
  }
  HEAP32[$1_1 + 4 >> 2] = $2_1;
  HEAP32[$1_1 >> 2] = $3_1;
  HEAP32[$0_1 + 4 >> 2] = 1051880;
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $68($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $69($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $5_1 = HEAP32[$0_1 + 8 >> 2];
  $3_1 = 1;
  block : {
   if ($1_1 >>> 0 < 128) {
    break block
   }
   $3_1 = 2;
   if ($1_1 >>> 0 < 2048) {
    break block
   }
   $3_1 = $1_1 >>> 0 < 65536 ? 3 : 4;
  }
  if ($3_1 >>> 0 > HEAP32[$0_1 >> 2] - $5_1 >>> 0) {
   $50($0_1, $5_1, $3_1)
  }
  $2_1 = HEAP32[$0_1 + 4 >> 2] + $5_1 | 0;
  block1 : {
   if ($1_1 >>> 0 >= 128) {
    $6_1 = $1_1 & 63 | -128;
    $4_1 = $1_1 >>> 6 | 0;
    if ($1_1 >>> 0 < 2048) {
     HEAP8[$2_1 + 1 | 0] = $6_1;
     HEAP8[$2_1 | 0] = $4_1 | 192;
     break block1;
    }
    $7_1 = $1_1 >>> 12 | 0;
    $4_1 = $4_1 & 63 | -128;
    if ($1_1 >>> 0 <= 65535) {
     HEAP8[$2_1 + 2 | 0] = $6_1;
     HEAP8[$2_1 + 1 | 0] = $4_1;
     HEAP8[$2_1 | 0] = $7_1 | 224;
     break block1;
    }
    HEAP8[$2_1 + 3 | 0] = $6_1;
    HEAP8[$2_1 + 2 | 0] = $4_1;
    HEAP8[$2_1 + 1 | 0] = $7_1 & 63 | -128;
    HEAP8[$2_1 | 0] = $1_1 >>> 18 | -16;
    break block1;
   }
   HEAP8[$2_1 | 0] = $1_1;
  }
  HEAP32[$0_1 + 8 >> 2] = $5_1 + $3_1;
  return 0;
 }
 
 function $70($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0;
  $3_1 = HEAP32[$0_1 + 8 >> 2];
  block1 : {
   block : {
    if (HEAP32[$0_1 >> 2] - $3_1 >>> 0 < $2_1 >>> 0) {
     $50($0_1, $3_1, $2_1);
     $3_1 = HEAP32[$0_1 + 8 >> 2];
     break block;
    }
    if (!$2_1) {
     break block1
    }
   }
   if (!$2_1) {
    break block1
   }
   $99(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1);
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
  return 0;
 }
 
 function $71($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $2_1 = global$0 - 32 | 0;
  global$0 = $2_1;
  if (HEAP32[$1_1 >> 2] == -1) {
   $3_1 = HEAP32[$1_1 + 12 >> 2];
   HEAP32[$2_1 + 28 >> 2] = 0;
   HEAP32[$2_1 + 20 >> 2] = 0;
   HEAP32[$2_1 + 24 >> 2] = 1;
   $3_1 = HEAP32[$3_1 >> 2];
   $85($2_1 + 20 | 0, 1051596, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
   $4_1 = HEAP32[$2_1 + 28 >> 2];
   HEAP32[$2_1 + 16 >> 2] = $4_1;
   $3_1 = HEAP32[$2_1 + 24 >> 2];
   $5_1 = HEAP32[$2_1 + 20 >> 2];
   HEAP32[$2_1 + 8 >> 2] = $5_1;
   HEAP32[$2_1 + 12 >> 2] = $3_1;
   HEAP32[$1_1 + 8 >> 2] = $4_1;
   HEAP32[$1_1 >> 2] = $5_1;
   HEAP32[$1_1 + 4 >> 2] = $3_1;
  }
  HEAP32[$0_1 + 4 >> 2] = 1051908;
  HEAP32[$0_1 >> 2] = $1_1;
  global$0 = $2_1 + 32 | 0;
 }
 
 function $72($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $2_1 = global$0 - 32 | 0;
  global$0 = $2_1;
  if (HEAP32[$1_1 >> 2] == -1) {
   $3_1 = HEAP32[$1_1 + 12 >> 2];
   HEAP32[$2_1 + 24 >> 2] = 0;
   HEAP32[$2_1 + 16 >> 2] = 0;
   HEAP32[$2_1 + 20 >> 2] = 1;
   $3_1 = HEAP32[$3_1 >> 2];
   $85($2_1 + 16 | 0, 1051596, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
   $4_1 = HEAP32[$2_1 + 24 >> 2];
   HEAP32[$2_1 + 8 >> 2] = $4_1;
   $3_1 = HEAP32[$2_1 + 20 >> 2];
   $5_1 = HEAP32[$2_1 + 16 >> 2];
   HEAP32[$2_1 >> 2] = $5_1;
   HEAP32[$2_1 + 4 >> 2] = $3_1;
   HEAP32[$1_1 + 8 >> 2] = $4_1;
   HEAP32[$1_1 >> 2] = $5_1;
   HEAP32[$1_1 + 4 >> 2] = $3_1;
  }
  $4_1 = HEAP32[$1_1 + 8 >> 2];
  HEAP32[$1_1 + 8 >> 2] = 0;
  $5_1 = HEAP32[$1_1 >> 2];
  $3_1 = HEAP32[$1_1 + 4 >> 2];
  HEAP32[$1_1 >> 2] = 0;
  HEAP32[$1_1 + 4 >> 2] = 1;
  HEAP32[$2_1 + 24 >> 2] = $4_1;
  HEAP32[$2_1 + 16 >> 2] = $5_1;
  HEAP32[$2_1 + 20 >> 2] = $3_1;
  $1_1 = $53(12, 4);
  if (!$1_1) {
   $77(4, 12);
   wasm2js_trap();
  }
  HEAP32[$1_1 + 8 >> 2] = HEAP32[$2_1 + 24 >> 2];
  $4_1 = HEAP32[$2_1 + 20 >> 2];
  HEAP32[$1_1 >> 2] = HEAP32[$2_1 + 16 >> 2];
  HEAP32[$1_1 + 4 >> 2] = $4_1;
  HEAP32[$0_1 + 4 >> 2] = 1051908;
  HEAP32[$0_1 >> 2] = $1_1;
  global$0 = $2_1 + 32 | 0;
 }
 
 function $73($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP32[$0_1 >> 2] = 0;
 }
 
 function $74($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $85($0_1, 1051596, $1_1, $2_1) | 0;
 }
 
 function $75($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $1_1 = $1_1 + $2_1 | 0;
  if ($1_1 >>> 0 < $2_1 >>> 0) {
   $76(0, 0);
   wasm2js_trap();
  }
  $5_1 = HEAP32[$0_1 + 4 >> 2];
  $6_1 = $3_1 + 4 | 0;
  $2_1 = HEAP32[$0_1 >> 2];
  $4_1 = $2_1 << 1;
  $1_1 = $1_1 >>> 0 > $4_1 >>> 0 ? $1_1 : $4_1;
  $4_1 = $1_1 >>> 0 <= 8 ? 8 : $1_1;
  $1_1 = $4_1;
  block : {
   if (($1_1 | 0) < 0) {
    $2_1 = 1;
    $1_1 = 0;
    $5_1 = 4;
    break block;
   }
   block3 : {
    block2 : {
     block1 : {
      if ($2_1) {
       $2_1 = $49($5_1, $2_1, 1, $1_1);
       break block1;
      }
      if (!$1_1) {
       $2_1 = 1;
       break block2;
      }
      $2_1 = $53($1_1, 1);
     }
     if ($2_1) {
      break block2
     }
     HEAP32[$6_1 + 4 >> 2] = 1;
     $2_1 = 1;
     break block3;
    }
    HEAP32[$6_1 + 4 >> 2] = $2_1;
    $2_1 = 0;
   }
   $5_1 = 8;
  }
  HEAP32[$6_1 + $5_1 >> 2] = $1_1;
  HEAP32[$6_1 >> 2] = $2_1;
  if (HEAP32[$3_1 + 4 >> 2] == 1) {
   $76(HEAP32[$3_1 + 8 >> 2], HEAP32[$3_1 + 12 >> 2]);
   wasm2js_trap();
  }
  $1_1 = HEAP32[$3_1 + 8 >> 2];
  HEAP32[$0_1 >> 2] = $4_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $3_1 + 16 | 0;
 }
 
 function $76($0_1, $1_1) {
  if ($0_1) {
   $77($0_1, $1_1);
   wasm2js_trap();
  }
  $83(1051980, 35, 1052e3);
  wasm2js_trap();
 }
 
 function $77($0_1, $1_1) {
  var $2_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 + 12 >> 2] = $1_1;
  HEAP32[$2_1 + 8 >> 2] = $0_1;
  $0_1 = $2_1 + 8 | 0;
  $1_1 = HEAP32[$0_1 >> 2];
  $2_1 = HEAP32[$0_1 + 4 >> 2];
  $0_1 = HEAP32[263125];
  FUNCTION_TABLE[($0_1 ? $0_1 : 9) | 0]($1_1, $2_1);
  wasm2js_trap();
 }
 
 function $78($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1052160, 5) | 0;
 }
 
 function $79($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $5_1 = HEAP32[$0_1 + 8 >> 2];
  $3_1 = 1;
  block : {
   if ($1_1 >>> 0 < 128) {
    break block
   }
   $3_1 = 2;
   if ($1_1 >>> 0 < 2048) {
    break block
   }
   $3_1 = $1_1 >>> 0 < 65536 ? 3 : 4;
  }
  if ($3_1 >>> 0 > HEAP32[$0_1 >> 2] - $5_1 >>> 0) {
   $75($0_1, $5_1, $3_1)
  }
  $2_1 = HEAP32[$0_1 + 4 >> 2] + $5_1 | 0;
  block1 : {
   if ($1_1 >>> 0 >= 128) {
    $6_1 = $1_1 & 63 | -128;
    $4_1 = $1_1 >>> 6 | 0;
    if ($1_1 >>> 0 < 2048) {
     HEAP8[$2_1 + 1 | 0] = $6_1;
     HEAP8[$2_1 | 0] = $4_1 | 192;
     break block1;
    }
    $7_1 = $1_1 >>> 12 | 0;
    $4_1 = $4_1 & 63 | -128;
    if ($1_1 >>> 0 <= 65535) {
     HEAP8[$2_1 + 2 | 0] = $6_1;
     HEAP8[$2_1 + 1 | 0] = $4_1;
     HEAP8[$2_1 | 0] = $7_1 | 224;
     break block1;
    }
    HEAP8[$2_1 + 3 | 0] = $6_1;
    HEAP8[$2_1 + 2 | 0] = $4_1;
    HEAP8[$2_1 + 1 | 0] = $7_1 & 63 | -128;
    HEAP8[$2_1 | 0] = $1_1 >>> 18 | -16;
    break block1;
   }
   HEAP8[$2_1 | 0] = $1_1;
  }
  HEAP32[$0_1 + 8 >> 2] = $5_1 + $3_1;
  return 0;
 }
 
 function $80($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0;
  $3_1 = HEAP32[$0_1 + 8 >> 2];
  block1 : {
   block : {
    if (HEAP32[$0_1 >> 2] - $3_1 >>> 0 < $2_1 >>> 0) {
     $75($0_1, $3_1, $2_1);
     $3_1 = HEAP32[$0_1 + 8 >> 2];
     break block;
    }
    if (!$2_1) {
     break block1
    }
   }
   if (!$2_1) {
    break block1
   }
   $99(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1);
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
  return 0;
 }
 
 function $81($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $85($0_1, 1052016, $1_1, $2_1) | 0;
 }
 
 function $82($0_1, $1_1) {
  $83($0_1, 93, $1_1);
  wasm2js_trap();
 }
 
 function $83($0_1, $1_1, $2_1) {
  var $3_1 = 0;
  $3_1 = global$0 - 32 | 0;
  global$0 = $3_1;
  HEAP32[$3_1 + 16 >> 2] = $1_1;
  HEAP32[$3_1 + 12 >> 2] = $0_1;
  HEAP16[$3_1 + 28 >> 1] = 1;
  HEAP32[$3_1 + 24 >> 2] = $2_1;
  HEAP32[$3_1 + 20 >> 2] = $3_1 + 12;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $2_1 = $3_1 + 20 | 0;
  $3_1 = HEAP32[$2_1 >> 2];
  $0_1 = HEAP32[$2_1 + 4 >> 2];
  HEAP32[$1_1 + 12 >> 2] = $2_1;
  HEAP32[$1_1 + 4 >> 2] = $3_1;
  HEAP32[$1_1 + 8 >> 2] = $0_1;
  $0_1 = global$0 - 16 | 0;
  global$0 = $0_1;
  $1_1 = $1_1 + 4 | 0;
  $2_1 = HEAP32[$1_1 >> 2];
  $3_1 = HEAP32[$2_1 + 4 >> 2];
  if ($3_1 & 1) {
   $2_1 = HEAP32[$2_1 >> 2];
   HEAP32[$0_1 + 4 >> 2] = $3_1 >>> 1;
   HEAP32[$0_1 >> 2] = $2_1;
   $2_1 = $0_1;
   $0_1 = HEAP32[$1_1 + 8 >> 2];
   $51($2_1, 1051620, HEAP32[$1_1 + 4 >> 2], HEAPU8[$0_1 + 8 | 0], HEAPU8[$0_1 + 9 | 0]);
   wasm2js_trap();
  }
  HEAP32[$0_1 >> 2] = -1;
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $2_1 = $0_1;
  $0_1 = HEAP32[$1_1 + 8 >> 2];
  $51($2_1, 1051648, HEAP32[$1_1 + 4 >> 2], HEAPU8[$0_1 + 8 | 0], HEAPU8[$0_1 + 9 | 0]);
  wasm2js_trap();
 }
 
 function $84($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return $90($1_1, HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $85($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0;
  $6_1 = global$0 - 16 | 0;
  global$0 = $6_1;
  block1 : {
   block : {
    if (!($3_1 & 1)) {
     $5_1 = HEAPU8[$2_1 | 0];
     if ($5_1) {
      break block
     }
     $4_1 = 0;
     break block1;
    }
    $4_1 = FUNCTION_TABLE[HEAP32[$1_1 + 12 >> 2]]($0_1, $2_1, $3_1 >>> 1 | 0) | 0;
    break block1;
   }
   $10_1 = HEAP32[$1_1 + 12 >> 2];
   while (1) {
    $4_1 = $2_1 + 1 | 0;
    block5 : {
     block3 : {
      block4 : {
       block2 : {
        if ($5_1 << 24 >> 24 < 0) {
         if (($5_1 | 0) == 128) {
          break block2
         }
         if (($5_1 | 0) != 192) {
          break block3
         }
         HEAP32[$6_1 + 4 >> 2] = $1_1;
         HEAP32[$6_1 >> 2] = $0_1;
         HEAP32[$6_1 + 8 >> 2] = 1610612768;
         HEAP32[$6_1 + 12 >> 2] = 0;
         $2_1 = ($8_1 << 3) + $3_1 | 0;
         if (!(FUNCTION_TABLE[HEAP32[$2_1 + 4 >> 2]](HEAP32[$2_1 >> 2], $6_1) | 0)) {
          break block4
         }
         $4_1 = 1;
         break block1;
        }
        if (!(FUNCTION_TABLE[$10_1 | 0]($0_1, $4_1, $5_1) | 0)) {
         $2_1 = $4_1 + $5_1 | 0;
         break block5;
        }
        $4_1 = 1;
        break block1;
       }
       $4_1 = $2_1 + 3 | 0;
       $2_1 = HEAPU8[$2_1 + 1 | 0] | HEAPU8[$2_1 + 2 | 0] << 8;
       if (!(FUNCTION_TABLE[$10_1 | 0]($0_1, $4_1, $2_1) | 0)) {
        $2_1 = $2_1 + $4_1 | 0;
        break block5;
       }
       $4_1 = 1;
       break block1;
      }
      $8_1 = $8_1 + 1 | 0;
      $2_1 = $4_1;
      break block5;
     }
     $11_1 = 1610612768;
     if ($5_1 & 1) {
      $11_1 = HEAPU8[$2_1 + 1 | 0] | HEAPU8[$2_1 + 2 | 0] << 8 | (HEAPU8[$2_1 + 3 | 0] << 16 | HEAPU8[$2_1 + 4 | 0] << 24);
      $4_1 = $2_1 + 5 | 0;
     }
     $7_1 = 0;
     block6 : {
      if (!($5_1 & 2)) {
       $9_1 = 0;
       $2_1 = $4_1;
       break block6;
      }
      $9_1 = HEAPU8[$4_1 | 0] | HEAPU8[$4_1 + 1 | 0] << 8;
      $2_1 = $4_1 + 2 | 0;
     }
     if ($5_1 & 4) {
      $7_1 = HEAPU8[$2_1 | 0] | HEAPU8[$2_1 + 1 | 0] << 8;
      $2_1 = $2_1 + 2 | 0;
     }
     if ($5_1 & 8) {
      $8_1 = HEAPU8[$2_1 | 0] | HEAPU8[$2_1 + 1 | 0] << 8;
      $2_1 = $2_1 + 2 | 0;
     }
     $9_1 = $5_1 & 16 ? HEAPU16[(($9_1 << 3) + $3_1 | 0) + 4 >> 1] : $9_1;
     if ($5_1 & 32) {
      $7_1 = HEAPU16[(($7_1 << 3) + $3_1 | 0) + 4 >> 1]
     }
     HEAP16[$6_1 + 14 >> 1] = $7_1;
     HEAP16[$6_1 + 12 >> 1] = $9_1;
     HEAP32[$6_1 + 8 >> 2] = $11_1;
     HEAP32[$6_1 + 4 >> 2] = $1_1;
     HEAP32[$6_1 >> 2] = $0_1;
     $7_1 = ($8_1 << 3) + $3_1 | 0;
     $4_1 = 1;
     if (FUNCTION_TABLE[HEAP32[$7_1 + 4 >> 2]](HEAP32[$7_1 >> 2], $6_1) | 0) {
      break block1
     }
     $8_1 = $8_1 + 1 | 0;
    }
    $5_1 = HEAPU8[$2_1 | 0];
    if ($5_1) {
     continue
    }
    break;
   };
   $4_1 = 0;
  }
  global$0 = $6_1 + 16 | 0;
  return $4_1;
 }
 
 function $86($0_1, $1_1, $2_1) {
  var $3_1 = 0;
  $3_1 = global$0 - 32 | 0;
  global$0 = $3_1;
  HEAP32[$3_1 + 12 >> 2] = $1_1;
  HEAP32[$3_1 + 8 >> 2] = $0_1;
  HEAP32[$3_1 + 24 >> 2] = $3_1 + 8;
  HEAP32[$3_1 + 28 >> 2] = 31;
  HEAP32[$3_1 + 16 >> 2] = $3_1 + 12;
  HEAP32[$3_1 + 20 >> 2] = 31;
  $83(1048581, $3_1 + 16 | 0, $2_1);
  wasm2js_trap();
 }
 
 function $87($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
  var $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0;
  $8_1 = HEAP32[$0_1 + 8 >> 2];
  $9_1 = $8_1 & 2097152;
  $10_1 = $9_1 ? 43 : -1;
  $9_1 = ($1_1 ? $9_1 >>> 21 | 0 : 1) + $5_1 | 0;
  block : {
   if (!($8_1 & 8388608)) {
    $2_1 = 0;
    break block;
   }
   block1 : {
    if ($3_1 >>> 0 >= 16) {
     $6_1 = $88($2_1, $3_1);
     break block1;
    }
    if (!$3_1) {
     break block1
    }
    $11_1 = $3_1 & 3;
    if ($3_1 >>> 0 >= 4) {
     $12_1 = $3_1 & 12;
     while (1) {
      $13_1 = $6_1;
      $6_1 = $2_1 + $7_1 | 0;
      $6_1 = ((($13_1 + (HEAP8[$6_1 | 0] > -65) | 0) + (HEAP8[$6_1 + 1 | 0] > -65) | 0) + (HEAP8[$6_1 + 2 | 0] > -65) | 0) + (HEAP8[$6_1 + 3 | 0] > -65) | 0;
      $7_1 = $7_1 + 4 | 0;
      if (($12_1 | 0) != ($7_1 | 0)) {
       continue
      }
      break;
     };
     if (!$11_1) {
      break block1
     }
    }
    $7_1 = $2_1 + $7_1 | 0;
    while (1) {
     $6_1 = (HEAP8[$7_1 | 0] > -65) + $6_1 | 0;
     $7_1 = $7_1 + 1 | 0;
     $11_1 = $11_1 - 1 | 0;
     if ($11_1) {
      continue
     }
     break;
    };
   }
   $9_1 = $6_1 + $9_1 | 0;
  }
  $11_1 = $1_1 ? $10_1 : 45;
  $10_1 = HEAPU16[$0_1 + 12 >> 1];
  block6 : {
   if ($10_1 >>> 0 > $9_1 >>> 0) {
    block7 : {
     block5 : {
      if (!($8_1 & 16777216)) {
       $9_1 = $10_1 - $9_1 | 0;
       $6_1 = 0;
       $1_1 = 0;
       block4 : {
        block3 : {
         switch (($8_1 >>> 29 & 3) - 1 | 0) {
         case 0:
         case 2:
          $1_1 = $9_1;
          break block4;
         case 1:
          break block3;
         default:
          break block4;
         };
        }
        $1_1 = ($9_1 & 65534) >>> 1 | 0;
       }
       $10_1 = $8_1 & 2097151;
       $8_1 = HEAP32[$0_1 + 4 >> 2];
       $0_1 = HEAP32[$0_1 >> 2];
       while (1) {
        if (($6_1 & 65535) >>> 0 >= ($1_1 & 65535) >>> 0) {
         break block5
        }
        $7_1 = 1;
        $6_1 = $6_1 + 1 | 0;
        if (!(FUNCTION_TABLE[HEAP32[$8_1 + 16 >> 2]]($0_1, $10_1) | 0)) {
         continue
        }
        break;
       };
       break block6;
      }
      $1_1 = $0_1;
      $0_1 = HEAP32[$1_1 + 12 >> 2];
      $8_1 = HEAP32[$1_1 + 8 >> 2];
      HEAP32[$1_1 + 8 >> 2] = $8_1 & -1612709888 | 536870960;
      $7_1 = 1;
      $12_1 = HEAP32[$1_1 >> 2];
      $13_1 = HEAP32[$1_1 + 4 >> 2];
      if ($89($12_1, $13_1, $11_1, $2_1, $3_1)) {
       break block6
      }
      $6_1 = 0;
      $2_1 = $10_1 - $9_1 & 65535;
      while (1) {
       if ($2_1 >>> 0 <= ($6_1 & 65535) >>> 0) {
        break block7
       }
       $6_1 = $6_1 + 1 | 0;
       if (!(FUNCTION_TABLE[HEAP32[$13_1 + 16 >> 2]]($12_1, 48) | 0)) {
        continue
       }
       break;
      };
      break block6;
     }
     $7_1 = 1;
     if ($89($0_1, $8_1, $11_1, $2_1, $3_1)) {
      break block6
     }
     if (FUNCTION_TABLE[HEAP32[$8_1 + 12 >> 2]]($0_1, $4_1, $5_1) | 0) {
      break block6
     }
     $6_1 = 0;
     $1_1 = $9_1 - $1_1 & 65535;
     while (1) {
      $2_1 = $6_1 & 65535;
      $7_1 = $2_1 >>> 0 < $1_1 >>> 0;
      if ($1_1 >>> 0 <= $2_1 >>> 0) {
       break block6
      }
      $6_1 = $6_1 + 1 | 0;
      if (!(FUNCTION_TABLE[HEAP32[$8_1 + 16 >> 2]]($0_1, $10_1) | 0)) {
       continue
      }
      break;
     };
     break block6;
    }
    if (FUNCTION_TABLE[HEAP32[$13_1 + 12 >> 2]]($12_1, $4_1, $5_1) | 0) {
     break block6
    }
    HEAP32[$1_1 + 8 >> 2] = $8_1;
    HEAP32[$1_1 + 12 >> 2] = $0_1;
    return 0;
   }
   $7_1 = 1;
   $1_1 = HEAP32[$0_1 >> 2];
   $0_1 = HEAP32[$0_1 + 4 >> 2];
   if ($89($1_1, $0_1, $11_1, $2_1, $3_1)) {
    break block6
   }
   $7_1 = FUNCTION_TABLE[HEAP32[$0_1 + 12 >> 2]]($1_1, $4_1, $5_1) | 0;
  }
  return $7_1;
 }
 
 function $88($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0;
  block2 : {
   block : {
    $3_1 = $0_1 + 3 & -4;
    $7_1 = $3_1 - $0_1 | 0;
    if ($7_1 >>> 0 > $1_1 >>> 0) {
     break block
    }
    $9_1 = $1_1 - $7_1 | 0;
    $6_1 = $9_1 >>> 2 | 0;
    if (!$6_1) {
     break block
    }
    $1_1 = 0;
    if (($0_1 | 0) != ($3_1 | 0)) {
     $3_1 = $0_1 - $3_1 | 0;
     if ($3_1 >>> 0 <= 4294967292) {
      while (1) {
       $2_1 = $1_1;
       $1_1 = $0_1 + $4_1 | 0;
       $1_1 = ((($2_1 + (HEAP8[$1_1 | 0] > -65) | 0) + (HEAP8[$1_1 + 1 | 0] > -65) | 0) + (HEAP8[$1_1 + 2 | 0] > -65) | 0) + (HEAP8[$1_1 + 3 | 0] > -65) | 0;
       $4_1 = $4_1 + 4 | 0;
       if ($4_1) {
        continue
       }
       break;
      }
     }
     $2_1 = $0_1 + $4_1 | 0;
     while (1) {
      $1_1 = (HEAP8[$2_1 | 0] > -65) + $1_1 | 0;
      $2_1 = $2_1 + 1 | 0;
      $3_1 = $3_1 + 1 | 0;
      if ($3_1) {
       continue
      }
      break;
     };
    }
    $3_1 = $0_1 + $7_1 | 0;
    $0_1 = $9_1 & 3;
    block1 : {
     if (!$0_1) {
      break block1
     }
     $4_1 = ($9_1 & 2147483644) + $3_1 | 0;
     $5_1 = HEAP8[$4_1 | 0] > -65;
     if (($0_1 | 0) == 1) {
      break block1
     }
     $5_1 = (HEAP8[$4_1 + 1 | 0] > -65) + $5_1 | 0;
     if (($0_1 | 0) == 2) {
      break block1
     }
     $5_1 = (HEAP8[$4_1 + 2 | 0] > -65) + $5_1 | 0;
    }
    $4_1 = $1_1 + $5_1 | 0;
    while (1) {
     $0_1 = $3_1;
     if (!$6_1) {
      break block2
     }
     $5_1 = $6_1 >>> 0 >= 192 ? 192 : $6_1;
     $7_1 = $5_1 & 3;
     $3_1 = $5_1 << 2;
     $1_1 = $3_1 & 1008;
     block3 : {
      if (!$1_1) {
       $2_1 = 0;
       break block3;
      }
      $9_1 = $0_1 + $1_1 | 0;
      $2_1 = 0;
      $1_1 = $0_1;
      while (1) {
       $8_1 = $2_1;
       $2_1 = HEAP32[$1_1 >> 2];
       $8_1 = $8_1 + ((($2_1 ^ -1) >>> 7 | $2_1 >>> 6) & 16843009) | 0;
       $2_1 = HEAP32[$1_1 + 4 >> 2];
       $8_1 = $8_1 + ((($2_1 ^ -1) >>> 7 | $2_1 >>> 6) & 16843009) | 0;
       $2_1 = HEAP32[$1_1 + 8 >> 2];
       $8_1 = $8_1 + ((($2_1 ^ -1) >>> 7 | $2_1 >>> 6) & 16843009) | 0;
       $2_1 = HEAP32[$1_1 + 12 >> 2];
       $2_1 = $8_1 + ((($2_1 ^ -1) >>> 7 | $2_1 >>> 6) & 16843009) | 0;
       $1_1 = $1_1 + 16 | 0;
       if (($9_1 | 0) != ($1_1 | 0)) {
        continue
       }
       break;
      };
     }
     $6_1 = $6_1 - $5_1 | 0;
     $3_1 = $0_1 + $3_1 | 0;
     $4_1 = (Math_imul(($2_1 >>> 8 & 16711935) + ($2_1 & 16711935) | 0, 65537) >>> 16 | 0) + $4_1 | 0;
     if (!$7_1) {
      continue
     }
     break;
    };
    $1_1 = $0_1 + (($5_1 & 252) << 2) | 0;
    $0_1 = HEAP32[$1_1 >> 2];
    $0_1 = (($0_1 ^ -1) >>> 7 | $0_1 >>> 6) & 16843009;
    $2_1 = $0_1;
    block4 : {
     if (($7_1 | 0) == 1) {
      break block4
     }
     $0_1 = HEAP32[$1_1 + 4 >> 2];
     $0_1 = $2_1 + ((($0_1 ^ -1) >>> 7 | $0_1 >>> 6) & 16843009) | 0;
     $2_1 = $0_1;
     if (($7_1 | 0) == 2) {
      break block4
     }
     $1_1 = HEAP32[$1_1 + 8 >> 2];
     $2_1 = $0_1 + ((($1_1 ^ -1) >>> 7 | $1_1 >>> 6) & 16843009) | 0;
    }
    $0_1 = $2_1;
    $4_1 = (Math_imul(($0_1 >>> 8 & 459007) + ($0_1 & 16711935) | 0, 65537) >>> 16 | 0) + $4_1 | 0;
    break block2;
   }
   if (!$1_1) {
    return 0
   }
   $2_1 = $1_1 & 3;
   $3_1 = 0;
   if ($1_1 >>> 0 >= 4) {
    $6_1 = $1_1 & -4;
    while (1) {
     $1_1 = $0_1 + $3_1 | 0;
     $4_1 = ((((HEAP8[$1_1 | 0] > -65) + $4_1 | 0) + (HEAP8[$1_1 + 1 | 0] > -65) | 0) + (HEAP8[$1_1 + 2 | 0] > -65) | 0) + (HEAP8[$1_1 + 3 | 0] > -65) | 0;
     $3_1 = $3_1 + 4 | 0;
     if (($6_1 | 0) != ($3_1 | 0)) {
      continue
     }
     break;
    };
    if (!$2_1) {
     break block2
    }
   }
   $1_1 = $0_1 + $3_1 | 0;
   while (1) {
    $4_1 = (HEAP8[$1_1 | 0] > -65) + $4_1 | 0;
    $1_1 = $1_1 + 1 | 0;
    $2_1 = $2_1 - 1 | 0;
    if ($2_1) {
     continue
    }
    break;
   };
  }
  return $4_1;
 }
 
 function $89($0_1, $1_1, $2_1, $3_1, $4_1) {
  block : {
   if (($2_1 | 0) == -1) {
    break block
   }
   if (!(FUNCTION_TABLE[HEAP32[$1_1 + 16 >> 2]]($0_1, $2_1) | 0)) {
    break block
   }
   return 1;
  }
  if (!$3_1) {
   return 0
  }
  return FUNCTION_TABLE[HEAP32[$1_1 + 12 >> 2]]($0_1, $3_1, $4_1) | 0;
 }
 
 function $90($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0;
  block9 : {
   block : {
    $7_1 = HEAP32[$0_1 + 8 >> 2];
    if (!($7_1 & 402653184)) {
     break block
    }
    block3 : {
     block4 : {
      block2 : {
       block1 : {
        if ($7_1 & 268435456) {
         $6_1 = HEAPU16[$0_1 + 14 >> 1];
         if ($6_1) {
          break block1
         }
         $2_1 = 0;
         break block2;
        }
        if ($2_1 >>> 0 >= 16) {
         $4_1 = $88($1_1, $2_1);
         break block3;
        }
        if (!$2_1) {
         break block3
        }
        $5_1 = $2_1 & 3;
        if ($2_1 >>> 0 >= 4) {
         $8_1 = $2_1 & 12;
         while (1) {
          $6_1 = $1_1 + $3_1 | 0;
          $4_1 = ((((HEAP8[$6_1 | 0] > -65) + $4_1 | 0) + (HEAP8[$6_1 + 1 | 0] > -65) | 0) + (HEAP8[$6_1 + 2 | 0] > -65) | 0) + (HEAP8[$6_1 + 3 | 0] > -65) | 0;
          $3_1 = $3_1 + 4 | 0;
          if (($8_1 | 0) != ($3_1 | 0)) {
           continue
          }
          break;
         };
         if (!$5_1) {
          break block3
         }
        }
        $3_1 = $1_1 + $3_1 | 0;
        while (1) {
         $4_1 = (HEAP8[$3_1 | 0] > -65) + $4_1 | 0;
         $3_1 = $3_1 + 1 | 0;
         $5_1 = $5_1 - 1 | 0;
         if ($5_1) {
          continue
         }
         break;
        };
        break block3;
       }
       $9_1 = $1_1 + $2_1 | 0;
       $2_1 = 0;
       $3_1 = $1_1;
       $5_1 = $6_1;
       while (1) {
        if (($3_1 | 0) == ($9_1 | 0)) {
         break block4
        }
        $4_1 = $3_1;
        $3_1 = $4_1 + 1 | 0;
        $8_1 = HEAP8[$4_1 | 0];
        block5 : {
         if (($8_1 | 0) >= 0) {
          break block5
         }
         $3_1 = $4_1 + 2 | 0;
         if ($8_1 >>> 0 < 4294967264) {
          break block5
         }
         $3_1 = $4_1 + ($8_1 >>> 0 > 4294967279 ? 4 : 3) | 0;
        }
        $2_1 = ($3_1 - $4_1 | 0) + $2_1 | 0;
        $5_1 = $5_1 - 1 | 0;
        if ($5_1) {
         continue
        }
        break;
       };
      }
      $5_1 = 0;
     }
     $4_1 = $6_1 - $5_1 | 0;
    }
    $3_1 = HEAPU16[$0_1 + 12 >> 1];
    if ($3_1 >>> 0 <= $4_1 >>> 0) {
     break block
    }
    $6_1 = $3_1 - $4_1 | 0;
    $4_1 = 0;
    $5_1 = 0;
    block8 : {
     block7 : {
      switch (($7_1 >>> 29 & 3) - 1 | 0) {
      case 0:
       $5_1 = $6_1;
       break block8;
      case 1:
       break block7;
      default:
       break block8;
      };
     }
     $5_1 = ($6_1 & 65534) >>> 1 | 0;
    }
    $8_1 = $7_1 & 2097151;
    $7_1 = HEAP32[$0_1 + 4 >> 2];
    $0_1 = HEAP32[$0_1 >> 2];
    while (1) {
     if (($4_1 & 65535) >>> 0 < ($5_1 & 65535) >>> 0) {
      $3_1 = 1;
      $4_1 = $4_1 + 1 | 0;
      if (!(FUNCTION_TABLE[HEAP32[$7_1 + 16 >> 2]]($0_1, $8_1) | 0)) {
       continue
      }
      break block9;
     }
     break;
    };
    $3_1 = 1;
    if (FUNCTION_TABLE[HEAP32[$7_1 + 12 >> 2]]($0_1, $1_1, $2_1) | 0) {
     break block9
    }
    $4_1 = 0;
    $1_1 = $6_1 - $5_1 & 65535;
    while (1) {
     $2_1 = $4_1 & 65535;
     $3_1 = $2_1 >>> 0 < $1_1 >>> 0;
     if ($1_1 >>> 0 <= $2_1 >>> 0) {
      break block9
     }
     $4_1 = $4_1 + 1 | 0;
     if (!(FUNCTION_TABLE[HEAP32[$7_1 + 16 >> 2]]($0_1, $8_1) | 0)) {
      continue
     }
     break;
    };
    break block9;
   }
   $3_1 = FUNCTION_TABLE[HEAP32[HEAP32[$0_1 + 4 >> 2] + 12 >> 2]](HEAP32[$0_1 >> 2], $1_1, $2_1) | 0;
  }
  return $3_1;
 }
 
 function $91($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0;
  $5_1 = global$0 - 16 | 0;
  global$0 = $5_1;
  $3_1 = 10;
  $8_1 = HEAP32[$0_1 >> 2];
  $0_1 = $8_1;
  if ($0_1 >>> 0 >= 1e3) {
   while (1) {
    $2_1 = ($5_1 + 6 | 0) + $3_1 | 0;
    $4_1 = $2_1 - 4 | 0;
    $6_1 = $0_1;
    $0_1 = ($0_1 >>> 0) / 1e4 | 0;
    $9_1 = $6_1 - Math_imul($0_1, 1e4) | 0;
    $10_1 = (($9_1 & 65535) >>> 0) / 100 | 0;
    $7_1 = $10_1 << 1;
    $7_1 = HEAPU8[$7_1 + 1052184 | 0] | HEAPU8[$7_1 + 1052185 | 0] << 8;
    HEAP8[$4_1 | 0] = $7_1;
    HEAP8[$4_1 + 1 | 0] = $7_1 >>> 8;
    $2_1 = $2_1 - 2 | 0;
    $4_1 = ($9_1 - Math_imul($10_1, 100) & 65535) << 1;
    $4_1 = HEAPU8[$4_1 + 1052184 | 0] | HEAPU8[$4_1 + 1052185 | 0] << 8;
    HEAP8[$2_1 | 0] = $4_1;
    HEAP8[$2_1 + 1 | 0] = $4_1 >>> 8;
    $3_1 = $3_1 - 4 | 0;
    if ($6_1 >>> 0 > 9999999) {
     continue
    }
    break;
   }
  }
  if ($0_1 >>> 0 > 9) {
   $3_1 = $3_1 - 2 | 0;
   $6_1 = $3_1 + ($5_1 + 6 | 0) | 0;
   $2_1 = $0_1;
   $0_1 = (($0_1 & 65535) >>> 0) / 100 | 0;
   $2_1 = ($2_1 - Math_imul($0_1, 100) & 65535) << 1;
   $2_1 = HEAPU8[$2_1 + 1052184 | 0] | HEAPU8[$2_1 + 1052185 | 0] << 8;
   HEAP8[$6_1 | 0] = $2_1;
   HEAP8[$6_1 + 1 | 0] = $2_1 >>> 8;
  }
  if (!($0_1 ? 0 : $8_1)) {
   $3_1 = $3_1 - 1 | 0;
   HEAP8[$3_1 + ($5_1 + 6 | 0) | 0] = HEAPU8[($0_1 << 1) + 1052185 | 0];
  }
  $0_1 = $87($1_1, 1, 1, 0, ($5_1 + 6 | 0) + $3_1 | 0, 10 - $3_1 | 0);
  global$0 = $5_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $92($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  HEAP32[$1_1 >> 2] = $1_1 + 15;
  HEAP32[$1_1 + 4 >> 2] = 32;
  $83(1048754, $1_1, $0_1);
  wasm2js_trap();
 }
 
 function $93($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return $90($1_1, 1052434, 24) | 0;
 }
 
 function $94($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  HEAP32[$1_1 >> 2] = $1_1 + 15;
  HEAP32[$1_1 + 4 >> 2] = 33;
  $83(1048754, $1_1, $0_1);
  wasm2js_trap();
 }
 
 function $95($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return $90($1_1, 1052402, 32) | 0;
 }
 
 function $96($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$0_1 + 4 >> 2] + 12 >> 2]](HEAP32[$0_1 >> 2], $1_1) | 0;
 }
 
 function $97($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $2_1 = 3;
  $0_1 = HEAPU8[$0_1 | 0];
  $4_1 = $0_1;
  if ($0_1 >>> 0 >= 10) {
   $4_1 = ($0_1 >>> 0) / 100 | 0;
   $2_1 = ($0_1 - Math_imul($4_1, 100) & 255) << 1;
   $2_1 = HEAPU8[$2_1 + 1052184 | 0] | HEAPU8[$2_1 + 1052185 | 0] << 8;
   HEAP8[$3_1 + 14 | 0] = $2_1;
   HEAP8[$3_1 + 15 | 0] = $2_1 >>> 8;
   $2_1 = 1;
  }
  if (!($4_1 ? 0 : $0_1)) {
   $2_1 = $2_1 - 1 | 0;
   HEAP8[$2_1 + ($3_1 + 13 | 0) | 0] = HEAPU8[($4_1 << 1) + 1052185 | 0];
  }
  $0_1 = $87($1_1, 1, 1, 0, ($3_1 + 13 | 0) + $2_1 | 0, 3 - $2_1 | 0);
  global$0 = $3_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $98($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0;
  $6_1 = global$0 - 32 | 0;
  global$0 = $6_1;
  $3_1 = 20;
  $7_1 = HEAP32[$0_1 + 4 >> 2];
  $2_1 = $7_1 >> 31;
  $11_1 = HEAP32[$0_1 >> 2];
  $4_1 = $2_1 ^ $11_1;
  $0_1 = $4_1 - $2_1 | 0;
  $2_1 = ($2_1 ^ $7_1) - (($2_1 >>> 0 > $4_1 >>> 0) + $2_1 | 0) | 0;
  if ($2_1 | !$2_1 & $0_1 >>> 0 >= 1e3) {
   while (1) {
    $8_1 = ($6_1 + 12 | 0) + $3_1 | 0;
    $5_1 = $8_1 - 4 | 0;
    $10_1 = $0_1;
    $4_1 = $2_1;
    $0_1 = _ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E($0_1, $2_1, 1e4);
    $2_1 = i64toi32_i32$HIGH_BITS;
    $12_1 = $10_1 - _ZN17compiler_builtins3int3mul3Mul3mul17h070e9a1c69faec5bE($0_1, $2_1, 1e4) | 0;
    $13_1 = (($12_1 & 65535) >>> 0) / 100 | 0;
    $9_1 = $13_1 << 1;
    $9_1 = HEAPU8[$9_1 + 1052184 | 0] | HEAPU8[$9_1 + 1052185 | 0] << 8;
    HEAP8[$5_1 | 0] = $9_1;
    HEAP8[$5_1 + 1 | 0] = $9_1 >>> 8;
    $8_1 = $8_1 - 2 | 0;
    $5_1 = ($12_1 - Math_imul($13_1, 100) & 65535) << 1;
    $5_1 = HEAPU8[$5_1 + 1052184 | 0] | HEAPU8[$5_1 + 1052185 | 0] << 8;
    HEAP8[$8_1 | 0] = $5_1;
    HEAP8[$8_1 + 1 | 0] = $5_1 >>> 8;
    $3_1 = $3_1 - 4 | 0;
    if (!$4_1 & $10_1 >>> 0 > 9999999 | $4_1) {
     continue
    }
    break;
   }
  }
  if (!$2_1 & $0_1 >>> 0 > 9 | $2_1) {
   $3_1 = $3_1 - 2 | 0;
   $2_1 = $3_1 + ($6_1 + 12 | 0) | 0;
   $10_1 = $0_1;
   $0_1 = (($0_1 & 65535) >>> 0) / 100 | 0;
   $4_1 = ($10_1 - Math_imul($0_1, 100) & 65535) << 1;
   $4_1 = HEAPU8[$4_1 + 1052184 | 0] | HEAPU8[$4_1 + 1052185 | 0] << 8;
   HEAP8[$2_1 | 0] = $4_1;
   HEAP8[$2_1 + 1 | 0] = $4_1 >>> 8;
   $2_1 = 0;
  }
  if (!(!($0_1 | $2_1) & ($7_1 | $11_1) != 0)) {
   $3_1 = $3_1 - 1 | 0;
   HEAP8[$3_1 + ($6_1 + 12 | 0) | 0] = HEAPU8[($0_1 << 1) + 1052185 | 0];
  }
  $0_1 = $87($1_1, ($7_1 | 0) > 0 | ($7_1 | 0) >= 0, 1, 0, ($6_1 + 12 | 0) + $3_1 | 0, 20 - $3_1 | 0);
  global$0 = $6_1 + 32 | 0;
  return $0_1 | 0;
 }
 
 function $99($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0;
  $3_1 = __wasm_memory_size() << 16;
  if ($3_1 >>> 0 < $0_1 + $2_1 >>> 0 | $3_1 >>> 0 < $1_1 + $2_1 >>> 0) {
   wasm2js_trap()
  }
  if ($0_1 >>> 0 > $1_1 >>> 0) {
   $4_1 = $2_1 - 1 | 0;
   $2_1 = -1;
   $3_1 = -1;
  } else {
   $3_1 = 1
  }
  while (1) {
   if (($2_1 | 0) != ($4_1 | 0)) {
    HEAP8[$0_1 + $4_1 | 0] = HEAPU8[$1_1 + $4_1 | 0];
    $4_1 = $4_1 + $3_1 | 0;
    continue;
   }
   break;
  };
 }
 
 function $100($0_1) {
  var $1_1 = 0;
  $1_1 = 44;
  if ($0_1 + 44 >>> 0 > __wasm_memory_size() << 16 >>> 0) {
   wasm2js_trap()
  }
  while (1) {
   if ($1_1) {
    $1_1 = $1_1 - 1 | 0;
    HEAP8[$1_1 + $0_1 | 0] = 0;
    continue;
   }
   break;
  };
 }
 
 function _ZN17compiler_builtins3int3mul3Mul3mul17h070e9a1c69faec5bE($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $4_1 = $2_1 >>> 16 | 0;
  $3_1 = $0_1 >>> 16 | 0;
  $7_1 = Math_imul($4_1, $3_1);
  $5_1 = $2_1 & 65535;
  $0_1 = $0_1 & 65535;
  $6_1 = Math_imul($5_1, $0_1);
  $3_1 = ($6_1 >>> 16 | 0) + Math_imul($3_1, $5_1) | 0;
  $0_1 = ($3_1 & 65535) + Math_imul($0_1, $4_1) | 0;
  i64toi32_i32$HIGH_BITS = $7_1 + Math_imul($1_1, $2_1) + ($3_1 >>> 16) + ($0_1 >>> 16) | 0;
  return $6_1 & 65535 | $0_1 << 16;
 }
 
 function _ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0;
  label$1 : {
   label$2 : {
    label$3 : {
     label$4 : {
      label$5 : {
       label$6 : {
        label$7 : {
         label$9 : {
          label$11 : {
           if ($1_1) {
            $3_1 = $2_1;
            if (!$3_1) {
             break label$11
            }
            break label$9;
           }
           i64toi32_i32$HIGH_BITS = 0;
           return ($0_1 >>> 0) / ($2_1 >>> 0) | 0;
          }
          if (!$0_1) {
           break label$7
          }
          break label$6;
         }
         if (!($3_1 - 1 & $3_1)) {
          break label$5
         }
         $6_1 = (Math_clz32($3_1) + 33 | 0) - Math_clz32($1_1) | 0;
         $5_1 = 0 - $6_1 | 0;
         break label$3;
        }
        i64toi32_i32$HIGH_BITS = 0;
        return ($1_1 >>> 0) / 0 | 0;
       }
       $2_1 = 32 - Math_clz32($1_1) | 0;
       if ($2_1 >>> 0 < 31) {
        break label$4
       }
       break label$2;
      }
      if (($3_1 | 0) == 1) {
       break label$1
      }
      if ($3_1) {
       $2_1 = 31 - Math_clz32($3_1 - 1 ^ $3_1) | 0
      } else {
       $2_1 = 32
      }
      $3_1 = $2_1 & 31;
      if (($2_1 & 63) >>> 0 >= 32) {
       $2_1 = 0;
       $0_1 = $1_1 >>> $3_1 | 0;
      } else {
       $2_1 = $1_1 >>> $3_1 | 0;
       $0_1 = ((1 << $3_1) - 1 & $1_1) << 32 - $3_1 | $0_1 >>> $3_1;
      }
      i64toi32_i32$HIGH_BITS = $2_1;
      return $0_1;
     }
     $6_1 = $2_1 + 1 | 0;
     $5_1 = 63 - $2_1 | 0;
    }
    $2_1 = $6_1 & 63;
    $4_1 = $2_1 & 31;
    if ($2_1 >>> 0 >= 32) {
     $2_1 = 0;
     $8_1 = $1_1 >>> $4_1 | 0;
    } else {
     $2_1 = $1_1 >>> $4_1 | 0;
     $8_1 = ((1 << $4_1) - 1 & $1_1) << 32 - $4_1 | $0_1 >>> $4_1;
    }
    $5_1 = $5_1 & 63;
    $4_1 = $5_1 & 31;
    if ($5_1 >>> 0 >= 32) {
     $1_1 = $0_1 << $4_1;
     $0_1 = 0;
    } else {
     $1_1 = (1 << $4_1) - 1 & $0_1 >>> 32 - $4_1 | $1_1 << $4_1;
     $0_1 = $0_1 << $4_1;
    }
    if ($6_1) {
     $5_1 = $3_1 - 1 | 0;
     $10_1 = ($5_1 | 0) == -1 ? -1 : 0;
     while (1) {
      $7_1 = $2_1 << 1 | $8_1 >>> 31;
      $2_1 = $8_1 << 1 | $1_1 >>> 31;
      $4_1 = $10_1 - ($7_1 + ($2_1 >>> 0 > $5_1 >>> 0) | 0) >> 31;
      $9_1 = $3_1 & $4_1;
      $8_1 = $2_1 - $9_1 | 0;
      $2_1 = $7_1 - ($2_1 >>> 0 < $9_1 >>> 0) | 0;
      $1_1 = $1_1 << 1 | $0_1 >>> 31;
      $0_1 = $11_1 | $0_1 << 1;
      $7_1 = $4_1 & 1;
      $11_1 = $7_1;
      $6_1 = $6_1 - 1 | 0;
      if ($6_1) {
       continue
      }
      break;
     };
    }
    i64toi32_i32$HIGH_BITS = $1_1 << 1 | $0_1 >>> 31;
    return $7_1 | $0_1 << 1;
   }
   $0_1 = 0;
   $1_1 = 0;
  }
  i64toi32_i32$HIGH_BITS = $1_1;
  return $0_1;
 }
 
 function __wasm_rotl_i32($0_1) {
  var $1_1 = 0;
  $1_1 = $0_1 & 31;
  $0_1 = 0 - $0_1 & 31;
  return (-1 >>> $1_1 & -2) << $1_1 | (-1 << $0_1 & -2) >>> $0_1;
 }
 
 bufferView = HEAPU8;
 initActiveSegments(imports);
 var FUNCTION_TABLE = [null, $97, $2, $98, $39, $5, $38, $37, $40, $52, $61, $5, $70, $69, $74, $68, $67, $65, $66, $5, $64, $72, $71, $73, $63, $62, $5, $80, $79, $81, $78, $91, $93, $95, $84, $96];
 function __wasm_memory_size() {
  return buffer.byteLength >> 16;
 }
 
 function __wasm_memory_grow(pagesToAdd) {
  pagesToAdd = pagesToAdd | 0;
  var oldPages = __wasm_memory_size() | 0;
  var newPages = oldPages + pagesToAdd | 0;
  if ((oldPages < newPages) && (newPages < 65536)) {
   var newBuffer = new ArrayBuffer(newPages << 16);
   var newHEAP8 = new Int8Array(newBuffer);
   newHEAP8.set(HEAP8);
   HEAP8 = new Int8Array(newBuffer);
   HEAP16 = new Int16Array(newBuffer);
   HEAP32 = new Int32Array(newBuffer);
   HEAPU8 = new Uint8Array(newBuffer);
   HEAPU16 = new Uint16Array(newBuffer);
   HEAPU32 = new Uint32Array(newBuffer);
   HEAPF32 = new Float32Array(newBuffer);
   HEAPF64 = new Float64Array(newBuffer);
   buffer = newBuffer;
   bufferView = HEAPU8;
  }
  return oldPages;
 }
 
 return {
  "memory": Object.create(Object.prototype, {
   "grow": {
    "value": __wasm_memory_grow
   }, 
   "buffer": {
    "get": function () {
     return buffer;
    }
    
   }
  }), 
  "ce_create": $41, 
  "ce_destroy": $42, 
  "ce_out_ptr": $43, 
  "ce_set_dummy": $44, 
  "ce_set_hp": $45, 
  "ce_snapshot": $46, 
  "ce_step": $47, 
  "ce_version": $48
 };
}

var retasmFunc = asmFunc({
});
export var memory = retasmFunc.memory;
export var ce_create = retasmFunc.ce_create;
export var ce_destroy = retasmFunc.ce_destroy;
export var ce_out_ptr = retasmFunc.ce_out_ptr;
export var ce_set_dummy = retasmFunc.ce_set_dummy;
export var ce_set_hp = retasmFunc.ce_set_hp;
export var ce_snapshot = retasmFunc.ce_snapshot;
export var ce_step = retasmFunc.ce_step;
export var ce_version = retasmFunc.ce_version;
