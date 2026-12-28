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
  base64DecodeToExistingUint8Array(bufferView, 1048576, "wAEuwAAgaW5kZXggb3V0IG9mIGJvdW5kczogdGhlIGxlbiBpcyDAEiBidXQgdGhlIGluZGV4IGlzIMAABlJPVU5EIMAAEW1pbiA+IG1heC4gbWluID0gwAgsIG1heCA9IMAASGNhbm5vdCBhY2Nlc3MgYSBUaHJlYWQgTG9jYWwgU3RvcmFnZSB2YWx1ZSBkdXJpbmcgb3IgYWZ0ZXIgZGVzdHJ1Y3Rpb246IMAAwAI6IMAAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9hbGxvYy9zcmMvZm10LnJzAC9ydXN0Yy8yZDgxNDRiNzg4MDU5N2I2ZTZkM2RmZDYzYTlhOWVmYWUzZjUzM2QzL2xpYnJhcnkvc3RkL3NyYy9zeXMvdGhyZWFkX2xvY2FsL25vX3RocmVhZHMucnMAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9zdGQvc3JjL3N5cy9zeW5jL3J3bG9jay9ub190aHJlYWRzLnJzAHNyYy9zaW0ucnMAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9zdGQvc3JjL3RocmVhZC9sb2NhbC5ycwBzcmMvYWkucnMAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9hbGxvYy9zcmMvcmF3X3ZlYy9tb2QucnMAL3J1c3QvZGVwcy9kbG1hbGxvYy0wLjIuMTMvc3JjL2RsbWFsbG9jLnJzAHNyYy9saWIucnMAAADFARAATwAAAKwBAAAZAAAAQXR0ZW1wdGVkIHRvIGluaXRpYWxpemUgdGhyZWFkLWxvY2FsIHdoaWxlIGl0IGlzIGJlaW5nIGRyb3BwZWQAAP0AEABeAAAAawAAAA0AAAB7fQAAmwIQAAoAAABWAAAAGQAAAJsCEAAKAAAALgAAABgAAACbAhAACgAAAGMAAAAVAAAAmwIQAAoAAACXAAAAGQAAAJsCEAAKAAAAdgAAABkAAACbAhAACgAAAEQAAAAZAAAAmwIQAAoAAACIAAAAGQAAAJsCEAAKAAAAigAAAC8AAACbAhAACgAAACUAAAAZAAAABAAAAAoAAAAaAAAALAAAADoAAABGAAAATgAAAFUAAABaAAAAXgAAABUCEAAJAAAAXQAAABgAAAAWABMAEAAOAAwACgAJAAgABwAAABUCEAAJAAAAcgAAAF8AAAAWAAAAIAAAACwAAAA2AAAAPgAAAEYAAABMAAAAUgAAAFYAAAAAAAAAAQAAAAIAAAADAAAABQAAAAcAAAAJAAAACwAAAA0AAAAVAhAACQAAAIoAAAAYAAAABQAAAA4AAAAaAAAAJgAAADIAAAA8AAAARAAAAEwAAABSAAAAFQIQAAkAAACkAAAAFAAAAAwAAAAYAAAAKAAAADYAAABCAAAATAAAAFQAAABaAAAAXgAAABUCEAAJAAAAvQAAABQAAAAVAhAACQAAAFAAAAA4AAAAIgAAABoAAAATAAAADwAAAAwAAAAJAAAABwAAAAYAAAAFAAAAFQIQAAkAAAAAAQAAFQAAALoBEAAKAAAAcgEAABEAAAByb3VuZF9iZWxsRklHSFQhZmlnaHRfc3RhcnR0ZWNoALoBEAAKAAAA0wMAABsAAABGSU5BTCBST1VORHByb2plY3RpbGVzcGVjaWFsX2Nhc3RzdXBlcl9mbGFzaFRJTUUgT1ZFUiAtIENQVVRJTUUgT1ZFUiAtIFAxa29LLk8uIVBFUkZFQ1QgSy5PLiFET1VCTEUgSy5PLiF3aG9vc2hfbGlnaHR3aG9vc2hfaGVhdnlST1VORCAxd2FycGRyaWxsdGhyb3doaXRfaGVhdnlERUZFQVRkZWZlYXR2aWN0b3J5AAC6ARAACgAAANIEAAAaAAAAugEQAAoAAABmBAAAIAAAALoBEAAKAAAAagQAABsAAAC6ARAACgAAAIoEAAAgAAAAYnVyc3QAAAC6ARAACgAAAFkEAAAuAAAAY2xhc2gAAAC6ARAACgAAAD4EAAAwAAAAugEQAAoAAAA+BAAARgAAALoBEAAKAAAASQQAACkAAAC6ARAACgAAAJwEAAAhAAAAugEQAAoAAACeBAAAFAAAALoBEAAKAAAAxQQAAB0AAABwYXJyeV9zdGFuY2VkYXNoanVtcLoBEAAKAAAAZwUAABUAAABhcm1vcmhpdF9saWdodGhpdF9zdXBlcmNvdW50ZXJibG9ja3BhcnJ5ugEQAAoAAADhBAAAFgAAAGxhbmR0aHVka2Fpcm9icmFtdmVzcGVyY29yYXNvbGlzdW1icmFydW1ib3NreV9wYWdvZGFtb2x0ZW5fYW52aWxjeWJlcl9yb29mdG9wY29yYWxfaGFyYm9yYW1iZXJfb2JzZXJ2YXRvcnljbG9ja3dvcmtfc2FuY3R1bXJvb3RfdmlsbGFnZWlkbGV3YWxrY3JvdWNobGlnaHRoZWF2eXNwZWNpYWxzdXBlcmhpdHN0dW5rbm9ja2Rvd25sb3dzd2VlcGFpcl9saWdodGFpcl9oZWF2eXNraWxsdGhyb3duZ2V0dXBzdGFnZ2VyaW50cm9maWdodHJvdW5kX2VuZG1hdGNoX2VuZHtmcmFtZW1vZGVzdGFnZXBoYXNlcGhhc2VUaW1lcnJvdW5kdGltZXJTZWNoaXRzdG9wc2xvd21vc2hha2VzdXBlckZyZWV6ZXN1cGVyT3duZXJiYW5uZXJ3aW5uZXJzY29yZWZpZ2h0ZXJzW10scHJvamVjdGlsZXNzcGFya3NldmVudHNdfSxraW5keHlsaWZlbWF4TGlmZX1vd25lcnZ4d2hhZ2VkZWxheXZ5ZmFjaW5naHBtYXhIcG1ldGVyYWN0aW9uYWN0aW9uRnJhbWVhY3Rpb25Ub3RhbGNvbWJvSGl0c2NvbWJvRG1nY29tYm9UaW1lcmxhc3RIaXREbWd3aW5zZmxhc2hpbnZ1bG5kb3duc3R1bnRocm93RGlybm90ZW5vdGVUaW1lcgUAAAAMAAAABAAAAAYAAAAHAAAACAAAAG9wZW4tY2xhc2gtcnVzdCAyLjAuMAAAAIIAAACBAAAAfgAAAH4AAAB6AAAAgQAAAHsAAADNzBxBmpn5QAAAMEEzMxNBzcwMQTMzI0EAACBBmpmZQM3MbEBmZqZAzcyMQJqZiUAzM5NAZmaWQJqZWcFmZkbBMzNjwTMzU8EAAFDBmplZwQAAYMEAAJBCAACOQgAAjkIAAKxCAACIQgAAkkIAAIxCNAAAACgAAAAwAAAALAAAACgAAAAsAAAAMgAAABoEAABCBAAA3gMAAPwDAADKAwAAGgQAAN4DAAAKAAAADAAAAA0AAAAMAAAAEQAAABEAAAAMAAAANgcQAEAHEABMBxAAWQcQAGUHEAB2BxAAhwcQAAUAAAAEAAAABgAAAAQAAAAFAAAABQAAAAUAAAAUBxAAGQcQAB0HEAAjBxAAJwcQACwHEAAxBxAABQAAAAUAAAAJAAAACQAAAPgHEAD9BxAAAggQAAsIEAAEAAAABAAAAAYAAAAEAAAABAAAAAUAAAAFAAAABQAAAAUAAAAHAAAABQAAAAcAAAAJAAAABwAAAAYAAAADAAAABQAAAAkAAAAJAAAABQAAAAUAAAAGAAAABQAAAAcAAACTBxAAlwcQAJsHEADABhAAvAYQAPIGEAD3BhAAoQcQAKYHEACrBxAAsgcQALcHEAC+BxAA5wUQAOEFEADHBxAAygcQAM8HEADYBxAA4QcQAM0FEADmBxAA7AcQAPEHEAAiACIAIAAiACAAIAAgACoAKAAkACYAIgAiAC4ACwAAAAwAAAAEAAAADAAAAA0AAAAOAAAAAAAAAAgAAAAEAAAADwAAABAAAAARAAAAEgAAABMAAAAQAAAABAAAABQAAAAVAAAAFgAAABcAAABc9ulf3AL2ufHBcGzyYcEkSv4MNHFP91/fOOR5Jf4cdGFzc2VydGlvbiBmYWlsZWQ6IHBzaXplID49IHNpemUgKyBtaW5fb3ZlcmhlYWQAAHACEAAqAAAAsQQAAAkAAABhc3NlcnRpb24gZmFpbGVkOiBwc2l6ZSA8PSBzaXplICsgbWF4X292ZXJoZWFkAABwAhAAKgAAALcEAAANAAAAcndsb2NrIG92ZXJmbG93ZWQgcmVhZCBsb2Nrc1wBEABdAAAAFQAAACwAAAAAAAAACAAAAAQAAAAYAAAAQWNjZXNzRXJyb3IACwAAAAwAAAAEAAAAGQAAAHJ3bG9jayBoYXMgbm90IGJlZW4gbG9ja2VkIGZvciByZWFkaW5nAABcARAAXQAAAD4AAAAJAAAAY2FwYWNpdHkgb3ZlcmZsb3cAAAAfAhAAUAAAABwAAAAFAAAAGgAAAAwAAAAEAAAAGwAAABwAAAAd");
  base64DecodeToExistingUint8Array(bufferView, 1052004, "AQAAAB4AAABhIGZvcm1hdHRpbmcgdHJhaXQgaW1wbGVtZW50YXRpb24gcmV0dXJuZWQgYW4gZXJyb3Igd2hlbiB0aGUgdW5kZXJseWluZyBzdHJlYW0gZGlkIG5vdAAAtAAQAEgAAACPAgAADgAAAEVycm9yMDEyMzQ1Njc4OWFiY2RlZn0gfTAwMDEwMjAzMDQwNTA2MDcwODA5MTAxMTEyMTMxNDE1MTYxNzE4MTkyMDIxMjIyMzI0MjUyNjI3MjgyOTMwMzEzMjMzMzQzNTM2MzczODM5NDA0MTQyNDM0NDQ1NDY0NzQ4NDk1MDUxNTI1MzU0NTU1NjU3NTg1OTYwNjE2MjYzNjQ2NTY2Njc2ODY5NzA3MTcyNzM3NDc1NzY3Nzc4Nzk4MDgxODI4Mzg0ODU4Njg3ODg4OTkwOTE5MjkzOTQ5NTk2OTc5ODk5MHgwMTIzNDU2Nzg5QUJDREVGUmVmQ2VsbCBhbHJlYWR5IG11dGFibHkgYm9ycm93ZWRSZWZDZWxsIGFscmVhZHkgYm9ycm93ZWQ=");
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
  $4_1 = global$0 - 16 | 0;
  global$0 = $4_1;
  block5 : {
   $3_1 = $52(1536, 1);
   if ($3_1) {
    HEAP32[$4_1 + 12 >> 2] = 0;
    HEAP32[$4_1 + 8 >> 2] = $3_1;
    HEAP32[$4_1 + 4 >> 2] = 1536;
    $3_1 = $4_1 + 4 | 0;
    $32($3_1, 1050644, 1);
    $6_1 = $1_1;
    $33($3_1, 1050645, 5, HEAP32[$1_1 + 308 >> 2], 0);
    $33($3_1, 1050650, 4, HEAPU8[$1_1 + 326 | 0], 0);
    $1_1 = HEAPU8[$1_1 + 328 | 0] << 2;
    $34($3_1, 1050654, 5, HEAP32[$1_1 + 1051216 >> 2], HEAP32[$1_1 + 1051188 >> 2]);
    $1_1 = HEAPU8[$6_1 + 327 | 0] << 2;
    $34($3_1, 1050659, 5, HEAP32[$1_1 + 1051316 >> 2], HEAP32[$1_1 + 1051300 >> 2]);
    $33($3_1, 1050664, 10, HEAPU16[$6_1 + 320 >> 1], 0);
    $33($3_1, 1050674, 5, HEAPU8[$6_1 + 332 | 0], 0);
    $33($3_1, 1050679, 8, (HEAP32[$6_1 + 304 >> 2] + 59 >>> 0) / 60 | 0, 0);
    $33($3_1, 1050687, 7, HEAPU8[$6_1 + 333 | 0], 0);
    $33($3_1, 1050694, 6, HEAPU8[$6_1 + 334 | 0], 0);
    $33($3_1, 1050700, 5, HEAPU8[$6_1 + 335 | 0], 0);
    $33($3_1, 1050705, 11, HEAPU8[$6_1 + 336 | 0], 0);
    $33($3_1, 1050716, 10, HEAPU8[$6_1 + 337 | 0], 0);
    $34($3_1, 1050726, 6, HEAP32[$6_1 + 28 >> 2], HEAP32[$6_1 + 32 >> 2]);
    $1_1 = HEAP8[$6_1 + 338 | 0];
    $33($3_1, 1050732, 6, $1_1, $1_1 >> 31);
    $33($3_1, 1050738, 5, HEAP32[$6_1 + 312 >> 2], 0);
    $30($3_1, 1050743, 8);
    $32($3_1, 1050751, 1);
    $7_1 = -184;
    while (1) {
     if (($7_1 | 0) != -184) {
      $32($4_1 + 4 | 0, 1050779, 1)
     }
     $2_1 = $4_1 + 4 | 0;
     $32($2_1, 1050644, 1);
     $5_1 = $6_1 + $7_1 | 0;
     $1_1 = HEAPU8[$5_1 + 387 | 0] << 2;
     $34($2_1, 1050780, 4, HEAP32[$1_1 + 1051272 >> 2], HEAP32[$1_1 + 1051244 >> 2]);
     $31($2_1, 1050784, 1, HEAPF32[$5_1 + 304 >> 2]);
     $31($2_1, 1050785, 1, HEAPF32[$5_1 + 308 >> 2]);
     $31($2_1, 1050803, 2, HEAPF32[$5_1 + 312 >> 2]);
     $31($2_1, 1050815, 2, HEAPF32[$5_1 + 316 >> 2]);
     $1_1 = HEAP8[$5_1 + 372 | 0];
     $33($2_1, 1050817, 6, $1_1, $1_1 >> 31);
     $1_1 = HEAP32[$5_1 + 320 >> 2];
     $33($2_1, 1050823, 2, $1_1, $1_1 >> 31);
     $1_1 = HEAP32[$5_1 + 324 >> 2];
     $33($2_1, 1050825, 5, $1_1, $1_1 >> 31);
     $1_1 = HEAP32[$5_1 + 328 >> 2];
     $33($2_1, 1050830, 5, $1_1, $1_1 >> 31);
     $3_1 = HEAPU8[$5_1 + 386 | 0];
     $1_1 = $3_1 << 2;
     $34($2_1, 1050835, 6, HEAP32[$1_1 + 1051428 >> 2], HEAP32[$1_1 + 1051332 >> 2]);
     $33($2_1, 1050841, 11, HEAPU16[$5_1 + 348 >> 1], 0);
     $33($2_1, 1050852, 11, HEAPU16[$5_1 + 350 >> 1], 0);
     $33($2_1, 1050863, 9, HEAPU16[$5_1 + 362 >> 1], 0);
     $1_1 = HEAP32[$5_1 + 336 >> 2];
     $33($2_1, 1050872, 8, $1_1, $1_1 >> 31);
     $33($2_1, 1050880, 10, HEAPU16[$5_1 + 364 >> 1], 0);
     $1_1 = HEAP32[$5_1 + 340 >> 2];
     $33($2_1, 1050890, 10, $1_1, $1_1 >> 31);
     $33($2_1, 1050900, 4, HEAPU8[$5_1 + 378 | 0], 0);
     $33($2_1, 1050904, 5, HEAPU8[$5_1 + 379 | 0], 0);
     $33($2_1, 1050909, 6, HEAPU16[$5_1 + 354 >> 1], 0);
     $33($2_1, 1050324, 5, HEAPU8[$5_1 + 376 | 0], 0);
     $1_1 = 1;
     block : {
      block2 : {
       switch ($3_1 - 2 | 0) {
       default:
        if ($3_1 - 15 >>> 0 < 2) {
         break block
        }
       case 1:
       case 2:
        $1_1 = 0;
        break block;
       case 0:
        break block;
       case 3:
        break block2;
       };
      }
      $1_1 = HEAPU8[$5_1 + 392 | 0];
     }
     $2_1 = $4_1 + 4 | 0;
     $33($2_1, 1050567, 3, $1_1, 0);
     $33($2_1, 1050915, 4, HEAPU8[$5_1 + 391 | 0], 0);
     $33($2_1, 1050919, 4, HEAPU16[$5_1 + 352 >> 1], 0);
     $1_1 = HEAP8[$5_1 + 377 | 0];
     $33($2_1, 1050923, 8, $1_1, $1_1 >> 31);
     $3_1 = HEAPU8[$5_1 + 381 | 0];
     $33($2_1, 1050931, 4, $3_1 ? HEAPU8[$5_1 + 380 | 0] : 0, 0);
     $33($2_1, 1050935, 9, $3_1, 0);
     $1_1 = HEAP32[$4_1 + 12 >> 2];
     block4 : {
      if (!$1_1) {
       break block4
      }
      if (HEAPU8[($1_1 + HEAP32[$4_1 + 8 >> 2] | 0) - 1 | 0] != 44) {
       break block4
      }
      HEAP32[$4_1 + 12 >> 2] = $1_1 - 1;
     }
     $32($4_1 + 4 | 0, 1050797, 1);
     $7_1 = $7_1 + 92 | 0;
     if ($7_1) {
      continue
     }
     break;
    };
    break block5;
   }
   $75(1, 1536);
   wasm2js_trap();
  }
  $1_1 = $4_1 + 4 | 0;
  $32($1_1, 1050752, 2);
  $30($1_1, 1050754, 11);
  $32($1_1, 1050751, 1);
  $1_1 = HEAP32[$6_1 + 8 >> 2];
  if ($1_1) {
   $2_1 = Math_imul($1_1, 36);
   $3_1 = HEAP32[$6_1 + 4 >> 2];
   $7_1 = 0;
   $5_1 = 0;
   while (1) {
    if ($5_1) {
     $32($4_1 + 4 | 0, 1050779, 1)
    }
    $1_1 = $4_1 + 4 | 0;
    $32($1_1, 1050644, 1);
    $8_1 = $3_1 + $7_1 | 0;
    $33($1_1, 1050798, 5, HEAPU8[$8_1 + 30 | 0], 0);
    $33($1_1, 1050780, 4, HEAPU8[$8_1 + 31 | 0], 0);
    $31($1_1, 1050784, 1, HEAPF32[$8_1 >> 2]);
    $31($1_1, 1050785, 1, HEAPF32[$8_1 + 4 >> 2]);
    $31($1_1, 1050803, 2, HEAPF32[$8_1 + 8 >> 2]);
    $31($1_1, 1050805, 1, HEAPF32[$8_1 + 12 >> 2]);
    $31($1_1, 1050806, 1, HEAPF32[$8_1 + 16 >> 2]);
    $33($1_1, 1050807, 3, HEAPU16[$8_1 + 26 >> 1], 0);
    $33($1_1, 1050810, 5, HEAPU16[$8_1 + 28 >> 1], 0);
    $33($1_1, 1050786, 4, HEAPU16[$8_1 + 24 >> 1], 0);
    $33($1_1, 1050546, 5, HEAPU8[$8_1 + 34 | 0], 0);
    $1_1 = HEAP32[$4_1 + 12 >> 2];
    block6 : {
     if (!$1_1) {
      break block6
     }
     if (HEAPU8[($1_1 + HEAP32[$4_1 + 8 >> 2] | 0) - 1 | 0] != 44) {
      break block6
     }
     HEAP32[$4_1 + 12 >> 2] = $1_1 - 1;
    }
    $32($4_1 + 4 | 0, 1050797, 1);
    $5_1 = $5_1 - 1 | 0;
    $7_1 = $7_1 + 36 | 0;
    if (($2_1 | 0) != ($7_1 | 0)) {
     continue
    }
    break;
   };
  }
  $1_1 = $4_1 + 4 | 0;
  $32($1_1, 1050752, 2);
  $30($1_1, 1050765, 6);
  $32($1_1, 1050751, 1);
  $1_1 = HEAP32[$6_1 + 20 >> 2];
  if ($1_1) {
   $5_1 = Math_imul($1_1, 12);
   $2_1 = HEAP32[$6_1 + 16 >> 2];
   $7_1 = 0;
   while (1) {
    if ($7_1) {
     $32($4_1 + 4 | 0, 1050779, 1)
    }
    $3_1 = $4_1 + 4 | 0;
    $32($3_1, 1050644, 1);
    $33($3_1, 1050780, 4, HEAPU8[$2_1 + 8 | 0], 0);
    $31($3_1, 1050784, 1, HEAPF32[$2_1 >> 2]);
    $31($3_1, 1050785, 1, HEAPF32[$2_1 + 4 >> 2]);
    $33($3_1, 1050786, 4, HEAPU8[$2_1 + 9 | 0], 0);
    $33($3_1, 1050790, 7, HEAPU8[$2_1 + 10 | 0], 0);
    $1_1 = HEAP32[$4_1 + 12 >> 2];
    block7 : {
     if (!$1_1) {
      break block7
     }
     if (HEAPU8[($1_1 + HEAP32[$4_1 + 8 >> 2] | 0) - 1 | 0] != 44) {
      break block7
     }
     HEAP32[$4_1 + 12 >> 2] = $1_1 - 1;
    }
    $2_1 = $2_1 + 12 | 0;
    $32($4_1 + 4 | 0, 1050797, 1);
    $7_1 = $7_1 - 1 | 0;
    $5_1 = $5_1 - 12 | 0;
    if ($5_1) {
     continue
    }
    break;
   };
  }
  $1_1 = $4_1 + 4 | 0;
  $32($1_1, 1050752, 2);
  $30($1_1, 1050771, 6);
  $32($1_1, 1050751, 1);
  $1_1 = HEAP32[$6_1 + 44 >> 2];
  if ($1_1) {
   $2_1 = HEAP32[$6_1 + 40 >> 2];
   $1_1 = $2_1 + ($1_1 << 3) | 0;
   $7_1 = 0;
   while (1) {
    if ($7_1) {
     $32($4_1 + 4 | 0, 1050779, 1)
    }
    $35($4_1 + 4 | 0, HEAP32[$2_1 >> 2], HEAP32[$2_1 + 4 >> 2]);
    $7_1 = $7_1 - 1 | 0;
    $2_1 = $2_1 + 8 | 0;
    if (($1_1 | 0) != ($2_1 | 0)) {
     continue
    }
    break;
   };
  }
  $32($4_1 + 4 | 0, 1050777, 2);
  HEAP32[$0_1 + 8 >> 2] = HEAP32[$4_1 + 12 >> 2];
  $1_1 = HEAP32[$4_1 + 8 >> 2];
  HEAP32[$0_1 >> 2] = HEAP32[$4_1 + 4 >> 2];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $4_1 + 16 | 0;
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
      $7_1 = HEAPU8[$7_1 + 1052140 | 0] | HEAPU8[$7_1 + 1052141 | 0] << 8;
      HEAP8[$5_1 | 0] = $7_1;
      HEAP8[$5_1 + 1 | 0] = $7_1 >>> 8;
      $4_1 = $4_1 - 2 | 0;
      $5_1 = ($9_1 - Math_imul($10_1, 100) & 65535) << 1;
      $5_1 = HEAPU8[$5_1 + 1052140 | 0] | HEAPU8[$5_1 + 1052141 | 0] << 8;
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
     $4_1 = HEAPU8[$4_1 + 1052140 | 0] | HEAPU8[$4_1 + 1052141 | 0] << 8;
     HEAP8[$3_1 | 0] = $4_1;
     HEAP8[$3_1 + 1 | 0] = $4_1 >>> 8;
    }
    if (!($0_1 ? 0 : $8_1)) {
     $2_1 = $2_1 - 1 | 0;
     HEAP8[$2_1 + ($6_1 + 6 | 0) | 0] = HEAPU8[($0_1 << 1) + 1052141 | 0];
    }
    $0_1 = $86($1_1, ($8_1 ^ -1) >>> 31 | 0, 1, 0, ($6_1 + 6 | 0) + $2_1 | 0, 10 - $2_1 | 0);
    global$0 = $6_1 + 16 | 0;
    return $0_1 | 0;
   }
   $3_1 = global$0 - 16 | 0;
   global$0 = $3_1;
   $2_1 = HEAP32[$0_1 >> 2];
   $0_1 = 0;
   while (1) {
    HEAP8[($0_1 + $3_1 | 0) + 15 | 0] = HEAPU8[($2_1 & 15) + 1052342 | 0];
    $0_1 = $0_1 - 1 | 0;
    $2_1 = $2_1 >>> 4 | 0;
    if ($2_1) {
     continue
    }
    break;
   };
   $0_1 = $86($1_1, 1, 1052340, 2, ($0_1 + $3_1 | 0) + 16 | 0, 0 - $0_1 | 0);
   global$0 = $3_1 + 16 | 0;
   return $0_1 | 0;
  }
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $2_1 = HEAP32[$0_1 >> 2];
  $0_1 = 0;
  while (1) {
   HEAP8[($0_1 + $3_1 | 0) + 15 | 0] = HEAPU8[($2_1 & 15) + 1052121 | 0];
   $0_1 = $0_1 - 1 | 0;
   $2_1 = $2_1 >>> 4 | 0;
   if ($2_1) {
    continue
   }
   break;
  };
  $0_1 = $86($1_1, 1, 1052340, 2, ($0_1 + $3_1 | 0) + 16 | 0, 0 - $0_1 | 0);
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
    $91(1049484);
    wasm2js_trap();
   }
   $59();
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
   $98(HEAP32[$3_1 + 4 >> 2] + $4_1 | 0, $0_1, $1_1);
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
      $55($2_1);
      break block3;
     }
     $81(1051664, 1051712);
     wasm2js_trap();
    }
    $81(1051728, 1051776);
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
   $75($0_1, HEAP32[$3_1 + 12 >> 2]);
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
          $5_1 = $48($5_1, $6_1, $4_1, $3_1);
          break block4;
         }
         if ($3_1) {
          break block3
         }
         $5_1 = $4_1;
         break block5;
        }
        $5_1 = $52($3_1, $4_1);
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
  $0_1 = Math_imul($1_1, 92) + $0_1 | 0;
  $5_1 = HEAP32[$0_1 + 160 >> 2];
  HEAP32[$0_1 + 160 >> 2] = $2_1;
  $1_1 = 0;
  $4_1 = HEAPU8[$0_1 + 199 | 0];
  HEAP8[$0_1 + 199 | 0] = $4_1 - (($4_1 | 0) != 0);
  HEAP32[$3_1 + 56 >> 2] = 5;
  HEAP32[$3_1 + 60 >> 2] = 4;
  HEAP32[$3_1 + 48 >> 2] = 4;
  HEAP32[$3_1 + 52 >> 2] = 256;
  HEAP32[$3_1 + 40 >> 2] = 3;
  HEAP32[$3_1 + 44 >> 2] = 128;
  HEAP32[$3_1 + 32 >> 2] = 2;
  HEAP32[$3_1 + 36 >> 2] = 64;
  HEAP32[$3_1 + 24 >> 2] = 1;
  HEAP32[$3_1 + 28 >> 2] = 32;
  HEAP32[$3_1 + 16 >> 2] = 0;
  HEAP32[$3_1 + 20 >> 2] = 16;
  $6_1 = $0_1 + 182 | 0;
  $0_1 = $0_1 + 120 | 0;
  $5_1 = ($5_1 ^ -1) & $2_1;
  block : {
   while (1) {
    $4_1 = ($3_1 + 8 | 0) + $1_1 | 0;
    $7_1 = HEAP32[$4_1 + 12 >> 2];
    if ($5_1 & $7_1) {
     $4_1 = HEAP32[$4_1 + 8 >> 2];
     if ($4_1 >>> 0 >= 6) {
      break block
     }
     HEAP8[$4_1 + $6_1 | 0] = ($7_1 | 0) == 4 ? 5 : 9;
    }
    $1_1 = $1_1 + 8 | 0;
    if (($1_1 | 0) != 48) {
     continue
    }
    break;
   };
   HEAP8[$3_1 + 28 | 0] = 1;
   HEAP32[$3_1 + 24 >> 2] = 2;
   HEAP8[$3_1 + 20 | 0] = 255;
   HEAP32[$3_1 + 16 >> 2] = 1;
   $4_1 = $2_1 & 8;
   $6_1 = $3_1 + 16 | 0;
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
      if (!(HEAPU8[$0_1 + 79 | 0] ? ($1_1 | 0) == HEAPU8[$0_1 + 78 | 0] : 0)) {
       HEAP8[$0_1 + 78 | 0] = $1_1;
       $1_1 = 13;
       break block3;
      }
      HEAP8[$0_1 + 81 | 0] = 6;
      HEAP8[$0_1 + 80 | 0] = $1_1;
      $1_1 = 0;
     }
     HEAP8[$0_1 + 79 | 0] = $1_1;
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
  $85($4_1, 6, 1049852);
  wasm2js_trap();
 }
 
 function $9($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0;
  block : {
   if (!(1 << HEAPU8[(Math_imul($1_1, 92) + $0_1 | 0) + 203 | 0] & 116)) {
    break block
   }
   $2_1 = HEAP32[$0_1 + 8 >> 2];
   if (!$2_1) {
    break block
   }
   $2_1 = Math_imul($2_1, 36);
   $0_1 = HEAP32[$0_1 + 4 >> 2] + 34 | 0;
   while (1) {
    block1 : {
     if (HEAPU8[$0_1 - 4 | 0] != ($1_1 | 0)) {
      break block1
     }
     $3_1 = HEAPU8[$0_1 - 3 | 0];
     if (1 << $3_1 & 352 ? $3_1 >>> 0 <= 8 : 0) {
      break block1
     }
     if (HEAPU8[$0_1 | 0] == 1) {
      break block1
     }
     return 0;
    }
    $0_1 = $0_1 + 36 | 0;
    $2_1 = $2_1 - 36 | 0;
    if ($2_1) {
     continue
    }
    break;
   };
  }
  return 1;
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
     $75($5_1, HEAP32[$6_1 + 12 >> 2]);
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
     $75($4_1, HEAP32[$3_1 + 12 >> 2]);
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
  $1_1 = Math_imul($1_1, 92) + $0_1 | 0;
  HEAP8[$1_1 + 202 | 0] = 19;
  HEAP16[$1_1 + 204 >> 1] = 0;
  HEAP8[$1_1 + 189 | 0] = 0;
  HEAP16[$1_1 + 164 >> 1] = 0;
  HEAP8[$1_1 + 192 | 0] = 0;
  HEAP8[$1_1 + 184 | 0] = 0;
  HEAP16[$1_1 + 176 >> 1] = 34;
  HEAP32[$1_1 + 128 >> 2] = 0;
  HEAP32[$1_1 + 148 >> 2] = HEAP32[$1_1 + 148 >> 2] + 1;
  $3_1 = HEAPU8[$1_1 + 203 | 0];
  HEAP16[$1_1 + 166 >> 1] = HEAPU16[($3_1 << 1) + 1051538 >> 1];
  $2_1 = HEAP32[$1_1 + 144 >> 2] + 3 | 0;
  $2_1 = ($2_1 | 0) > 0 ? $2_1 : 0;
  HEAP32[$1_1 + 144 >> 2] = ($2_1 | 0) >= 100 ? 100 : $2_1;
  $1_1 = $1_1 + 120 | 0;
  block1 : {
   block2 : {
    switch ($3_1 | 0) {
    case 0:
     HEAP16[$1_1 + 50 >> 1] = 9;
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
  $3_1 = Math_imul($1_1, 92) + $0_1 | 0;
  $2_1 = $3_1 + 120 | 0;
  $4_1 = HEAPU8[$3_1 + 203 | 0];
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
  HEAP16[$2_1 + 84 >> 1] = 0;
  HEAP8[$2_1 + 69 | 0] = 0;
  HEAP16[$2_1 + 46 >> 1] = $3_1;
  HEAP16[$2_1 + 44 >> 1] = 0;
  HEAP8[$2_1 + 82 | 0] = 10;
  HEAP8[$2_1 + 72 | 0] = 0;
  HEAP16[$2_1 + 62 >> 1] = 0;
  HEAP16[$2_1 + 64 >> 1] = 0;
  HEAP32[$2_1 + 24 >> 2] = 0;
  HEAP16[$2_1 + 66 >> 1] = 0;
  HEAP32[$2_1 + 8 >> 2] = 0;
  HEAP8[$0_1 + 337 | 0] = $1_1;
  HEAP8[$0_1 + 335 | 0] = 8;
  HEAP8[$0_1 + 336 | 0] = 34;
  HEAP32[$2_1 + 28 >> 2] = HEAP32[$2_1 + 28 >> 2] + 1;
  HEAP16[$2_1 + 50 >> 1] = ($4_1 | 0) == 6 ? 38 : 16;
  $10($0_1, 5, HEAPF32[$2_1 >> 2], Math_fround(HEAPF32[$2_1 + 4 >> 2] + Math_fround(-42.0)), 24);
  $11($0_1, 1049949, 11);
 }
 
 function $14($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  $4_1 = Math_imul($1_1, 92) + $0_1 | 0;
  $3_1 = $4_1 + 120 | 0;
  $5_1 = HEAPU8[$4_1 + 203 | 0];
  block1 : {
   block7 : {
    block5 : {
     block3 : {
      block2 : {
       if (!(HEAPF32[$4_1 + 124 >> 2] >= Math_fround(295.5) & HEAPF32[$4_1 + 132 >> 2] >= Math_fround(0.0))) {
        $4_1 = 0;
        if (HEAPU8[$3_1 + 86 | 0]) {
         break block1
        }
        if (HEAPU8[$3_1 + 63 | 0]) {
         break block2
        }
        if (HEAPU8[$3_1 + 62 | 0]) {
         break block3
        }
        if (!HEAPU8[$3_1 + 64 | 0]) {
         break block1
        }
        if (HEAPU16[$3_1 + 56 >> 1]) {
         break block1
        }
        if (!(1 << $5_1 & 116)) {
         break block1
        }
        if (!$9($0_1, $1_1)) {
         break block1
        }
        HEAP8[$3_1 + 86 | 0] = 1;
        $15($0_1, $1_1);
        return 1;
       }
       $5_1 = $2_1 & 8;
       block6 : {
        if (HEAP32[$3_1 + 24 >> 2] >= 100) {
         block4 : {
          if (HEAPU8[$3_1 + 66 | 0]) {
           break block4
          }
          if (!HEAPU8[$3_1 + 64 | 0]) {
           $6_1 = $3_1 + 62 | 0;
           break block5;
          }
          if (HEAPU8[$3_1 + 65 | 0]) {
           break block4
          }
          $6_1 = $3_1 + 62 | 0;
          break block6;
         }
         $13($0_1, $1_1);
         break block7;
        }
        $6_1 = $3_1 + 62 | 0;
        if (!HEAPU8[$3_1 + 64 | 0]) {
         break block5
        }
       }
       if (HEAPU16[$3_1 + 56 >> 1]) {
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
    if (!HEAPU8[$3_1 + 63 | 0]) {
     if (!HEAPU8[$6_1 | 0]) {
      return 0
     }
     HEAP8[$3_1 + 70 | 0] = 1;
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
        HEAP8[$3_1 + 82 | 0] = 20;
        HEAP8[$3_1 + 63 | 0] = 0;
        HEAP16[$3_1 + 84 >> 1] = 0;
        HEAP8[$3_1 + 69 | 0] = 0;
        HEAP32[$3_1 + 44 >> 2] = 1966080;
        HEAP8[$3_1 + 72 | 0] = 0;
        HEAP32[$3_1 + 8 >> 2] = 0;
        HEAP32[$3_1 + 28 >> 2] = HEAP32[$3_1 + 28 >> 2] + 1;
        HEAP8[$3_1 + 73 | 0] = $2_1 & 2 ? 1 : -1;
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
  $4_1 = Math_imul($1_1, 92) + $0_1 | 0;
  $1_1 = $4_1 + 120 | 0;
  $2_1 = 34;
  $3_1 = Math_fround(6.800000190734863);
  block4 : {
   block3 : {
    block2 : {
     block1 : {
      block : {
       $4_1 = HEAPU8[$4_1 + 203 | 0];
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
  HEAP16[$1_1 + 84 >> 1] = 0;
  HEAP8[$1_1 + 69 | 0] = 0;
  HEAP16[$1_1 + 46 >> 1] = $2_1;
  HEAP16[$1_1 + 44 >> 1] = 0;
  HEAP8[$1_1 + 82 | 0] = 9;
  HEAP8[$1_1 + 72 | 0] = 0;
  HEAP8[$1_1 + 64 | 0] = 0;
  HEAP16[$1_1 + 56 >> 1] = 28;
  HEAP32[$1_1 + 28 >> 2] = HEAP32[$1_1 + 28 >> 2] + 1;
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
  $1_1 = Math_imul($1_1, 92) + $0_1 | 0;
  $3_1 = HEAPU8[$1_1 + 203 | 0];
  HEAP16[$1_1 + 204 >> 1] = 0;
  HEAP8[$1_1 + 189 | 0] = 0;
  HEAP16[$1_1 + 164 >> 1] = 0;
  HEAP8[$1_1 + 202 | 0] = $2_1;
  HEAP8[$1_1 + 192 | 0] = 0;
  (wasm2js_i32$0 = $1_1, wasm2js_i32$1 = $18($3_1, $2_1)), HEAP16[wasm2js_i32$0 + 166 >> 1] = wasm2js_i32$1;
  HEAP32[$1_1 + 148 >> 2] = HEAP32[$1_1 + 148 >> 2] + 1;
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
  HEAP8[($1_1 + $4_1 | 0) + 62 | 0] = 0;
  block8 : {
   block7 : {
    switch ($2_1 - 7 | 0) {
    default:
     HEAP8[$1_1 + 86 | 0] = 1;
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
   $0_1 = $2_1 + Math_imul($1_1 ^ 1, 92) | 0;
   block : {
    if (!(HEAPF32[$0_1 + 4 >> 2] >= Math_fround(295.5))) {
     break block
    }
    if (!(HEAPF32[$0_1 + 12 >> 2] >= Math_fround(0.0))) {
     break block
    }
    if (HEAPU16[$0_1 + 50 >> 1]) {
     break block
    }
    $3_1 = HEAPU8[$0_1 + 82 | 0] - 5 & 255;
    if ($3_1 >>> 0 >= 19) {
     break block1
    }
    if (!(459745 >>> $3_1 & 1)) {
     break block1
    }
   }
   return 0;
  }
  return Math_fround(Math_abs(Math_fround(HEAPF32[Math_imul($1_1, 92) + $2_1 >> 2] - HEAPF32[$0_1 >> 2]))) <= Math_fround(66.0);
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
      return HEAPU16[(($0_1 & 255) << 1) + 1051524 >> 1];
     case 12:
      break block8;
     default:
      break block4;
     };
    }
    $3_1 = HEAPU16[(($0_1 & 255) << 1) + 1051538 >> 1];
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
  var $3_1 = 0, $4_1 = 0, $5_1 = Math_fround(0), $6_1 = 0, $7_1 = 0, $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = 0, $11_1 = 0, $12_1 = Math_fround(0), $13_1 = Math_fround(0), $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = Math_fround(0), $20_1 = 0, $21_1 = 0;
  $15_1 = global$0 - 32 | 0;
  global$0 = $15_1;
  $18_1 = Math_imul($1_1, 92);
  $10_1 = $0_1 + 120 | 0;
  $3_1 = $18_1 + $10_1 | 0;
  HEAP8[$3_1 + 88 | 0] = $2_1 >>> 3 & 1;
  $4_1 = HEAPU16[$3_1 + 50 >> 1];
  HEAP16[$3_1 + 50 >> 1] = $4_1 - (($4_1 | 0) != 0);
  $4_1 = HEAPU16[$3_1 + 52 >> 1];
  HEAP16[$3_1 + 52 >> 1] = $4_1 - (($4_1 | 0) != 0);
  $4_1 = HEAPU16[$3_1 + 54 >> 1];
  HEAP16[$3_1 + 54 >> 1] = $4_1 - (($4_1 | 0) != 0);
  $4_1 = HEAPU16[$3_1 + 56 >> 1];
  HEAP16[$3_1 + 56 >> 1] = $4_1 - (($4_1 | 0) != 0);
  $4_1 = HEAPU8[$3_1 + 75 | 0];
  HEAP8[$3_1 + 75 | 0] = $4_1 - (($4_1 | 0) != 0);
  $4_1 = HEAPU16[$3_1 + 60 >> 1];
  HEAP16[$3_1 + 60 >> 1] = $4_1 - (($4_1 | 0) != 0);
  block4 : {
   block5 : {
    block20 : {
     block16 : {
      block11 : {
       block18 : {
        block17 : {
         block14 : {
          block9 : {
           block10 : {
            block6 : {
             block3 : {
              block1 : {
               block2 : {
                block : {
                 $16_1 = HEAPU8[$3_1 + 82 | 0];
                 switch ($16_1 - 4 | 0) {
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
                  break block;
                 case 1:
                 case 18:
                  break block1;
                 case 7:
                 case 19:
                  break block2;
                 case 8:
                  break block3;
                 case 9:
                 case 10:
                 case 17:
                  break block4;
                 default:
                  break block5;
                 };
                }
                $7_1 = HEAPU16[$3_1 + 44 >> 1];
                $11_1 = $7_1 + 1 | 0;
                HEAP16[$3_1 + 44 >> 1] = $11_1;
                block7 : {
                 switch ($16_1 - 9 | 0) {
                 default:
                  switch ($16_1 - 19 | 0) {
                  case 1:
                   break block10;
                  case 0:
                   break block9;
                  default:
                   break block11;
                  };
                 case 0:
                  break block6;
                 case 1:
                  break block7;
                 };
                }
                block12 : {
                 block13 : {
                  block15 : {
                   $10_1 = HEAPU8[$3_1 + 83 | 0];
                   switch ($10_1 - 1 | 0) {
                   case 0:
                    break block12;
                   case 2:
                    break block14;
                   case 3:
                    break block15;
                   default:
                    break block13;
                   };
                  }
                  if (($11_1 & 65535) != 14) {
                   break block16
                  }
                  $9_1 = Math_fround(HEAPF32[$3_1 + 4 >> 2] + Math_fround(-46.0));
                  $5_1 = Math_fround(HEAP8[$3_1 + 68 | 0]);
                  $8_1 = Math_fround($5_1 * Math_fround(7.0));
                  $12_1 = Math_fround(56.0);
                  $4_1 = 81;
                  break block17;
                 }
                 $5_1 = Math_fround(HEAP8[$3_1 + 68 | 0]);
                 $4_1 = $20($10_1, 10);
                 $6_1 = $11_1 & 65535;
                 if (($6_1 | 0) == 3) {
                  break block18
                 }
                 if ($6_1 >>> 0 < 8) {
                  break block16
                 }
                 if (($7_1 + 6 & 65535) >>> 0 >= ($4_1 & 65535) >>> 0) {
                  break block16
                 }
                 $8_1 = Math_fround(Math_abs(HEAPF32[$3_1 + 8 >> 2]));
                 $8_1 = $8_1 != $8_1 ? Math_fround(3.5999999046325684) : $8_1;
                 HEAPF32[$3_1 + 8 >> 2] = ($8_1 > Math_fround(3.5999999046325684) ? $8_1 : Math_fround(3.5999999046325684)) * $5_1;
                 break block16;
                }
                $5_1 = Math_fround(HEAP8[$3_1 + 68 | 0]);
                $7_1 = $11_1 & 65535;
                if (($7_1 | 0) == 6) {
                 HEAPF32[$3_1 + 8 >> 2] = $5_1 * Math_fround(7.0)
                }
                $9_1 = HEAPF32[$3_1 >> 2];
                HEAP32[$15_1 + 28 >> 2] = 0;
                HEAP16[$15_1 + 24 >> 1] = 30;
                HEAP32[$15_1 + 20 >> 2] = 1441806;
                $4_1 = $15_1 + 20 | 0;
                while (1) {
                 block19 : {
                  if (($7_1 | 0) != HEAPU16[$4_1 >> 1]) {
                   break block19
                  }
                  $8_1 = Math_fround($9_1 + Math_fround(Math_fround(Math_fround(Math_fround($6_1 >>> 0) * Math_fround(78.0)) + Math_fround(84.0)) * $5_1));
                  if (!($8_1 >= Math_fround(24.0))) {
                   break block19
                  }
                  if (!($8_1 <= Math_fround(1056.0))) {
                   break block19
                  }
                  $21($0_1, $1_1, 8, $8_1, Math_fround(44.0), Math_fround(120.0), 113, 3);
                  HEAP8[$0_1 + 335 | 0] = 9;
                 }
                 $4_1 = $4_1 + 2 | 0;
                 $6_1 = $6_1 + 1 | 0;
                 if (($6_1 | 0) != 3) {
                  continue
                 }
                 break;
                };
                break block11;
               }
               $4_1 = HEAPU16[$3_1 + 44 >> 1] + 1 | 0;
               HEAP16[$3_1 + 44 >> 1] = $4_1 >>> 0 >= 65535 ? 65535 : $4_1;
               $4_1 = HEAPU16[$3_1 + 48 >> 1];
               if (!$4_1) {
                break block20
               }
               HEAP16[$3_1 + 48 >> 1] = $4_1 - 1;
               break block4;
              }
              $4_1 = HEAPU16[$3_1 + 44 >> 1] + 1 | 0;
              HEAP16[$3_1 + 44 >> 1] = $4_1;
              if (HEAPU16[$3_1 + 46 >> 1] > ($4_1 & 65535) >>> 0) {
               break block4
              }
              break block20;
             }
             $1_1 = HEAPU16[$3_1 + 44 >> 1] + 1 | 0;
             HEAP16[$3_1 + 44 >> 1] = $1_1 >>> 0 >= 65535 ? 65535 : $1_1;
             if (HEAPU8[$3_1 + 87 | 0] != 1) {
              break block4
             }
             $1_1 = HEAPU16[$3_1 + 48 >> 1];
             if (!$1_1) {
              HEAP8[$3_1 + 82 | 0] = 22;
              HEAP8[$3_1 + 87 | 0] = 0;
              HEAP16[$3_1 + 84 >> 1] = 0;
              HEAP8[$3_1 + 69 | 0] = 0;
              HEAP32[$3_1 + 44 >> 2] = 1048576;
              HEAP8[$3_1 + 71 | 0] = 0;
              HEAP8[$3_1 + 72 | 0] = 0;
              HEAP16[$3_1 + 50 >> 1] = 22;
              HEAP32[$3_1 + 28 >> 2] = HEAP32[$3_1 + 28 >> 2] + 1;
              break block4;
             }
             HEAP16[$3_1 + 48 >> 1] = $1_1 - 1;
             break block4;
            }
            if (($11_1 & 65535) != 11) {
             break block16
            }
            $6_1 = 94;
            $10_1 = 1;
            $7_1 = 62;
            $9_1 = Math_fround(14.0);
            $8_1 = Math_fround(24.0);
            $5_1 = Math_fround(10.5);
            block21 : {
             block23 : {
              switch (HEAPU8[$3_1 + 83 | 0] - 2 | 0) {
              case 2:
               $6_1 = 90;
               $7_1 = 100;
               $14_1 = 1;
               $5_1 = Math_fround(6.400000095367432);
               $9_1 = Math_fround(24.0);
               break block21;
              case 4:
               $6_1 = 72;
               $10_1 = 2;
               $7_1 = 120;
               $9_1 = Math_fround(16.0);
               $14_1 = 7;
               $5_1 = Math_fround(12.0);
               break block21;
              case 0:
               break block21;
              case 3:
               break block23;
              default:
               break block16;
              };
             }
             $6_1 = 110;
             $7_1 = 76;
             $9_1 = Math_fround(24.0);
             $8_1 = Math_fround(26.0);
             $14_1 = 2;
             $5_1 = Math_fround(8.0);
            }
            $12_1 = $5_1;
            $5_1 = Math_fround(HEAP8[$3_1 + 68 | 0]);
            $12_1 = Math_fround($12_1 * $5_1);
            $13_1 = HEAPF32[$3_1 + 4 >> 2];
            $19_1 = HEAPF32[$3_1 >> 2];
            $4_1 = HEAP32[$0_1 + 8 >> 2];
            if (($4_1 | 0) == HEAP32[$0_1 >> 2]) {
             $22($0_1)
            }
            HEAP32[$0_1 + 8 >> 2] = $4_1 + 1;
            $4_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($4_1, 36) | 0;
            HEAP8[$4_1 + 33 | 0] = 0;
            HEAP8[$4_1 + 34 | 0] = 0;
            HEAP8[$4_1 + 32 | 0] = $10_1;
            HEAP8[$4_1 + 31 | 0] = $14_1;
            HEAP8[$4_1 + 30 | 0] = $1_1;
            HEAP16[$4_1 + 26 >> 1] = 0;
            HEAP16[$4_1 + 28 >> 1] = 0;
            HEAP16[$4_1 + 24 >> 1] = $7_1;
            HEAP32[$4_1 + 20 >> 2] = $6_1;
            HEAPF32[$4_1 + 16 >> 2] = $9_1;
            HEAPF32[$4_1 + 12 >> 2] = $8_1;
            HEAPF32[$4_1 + 8 >> 2] = $12_1;
            HEAPF32[$4_1 + 4 >> 2] = $13_1 + Math_fround(-44.0);
            HEAPF32[$4_1 >> 2] = $19_1 + Math_fround($5_1 * Math_fround(32.0));
            $11($0_1, 1049927, 10);
            break block16;
           }
           $4_1 = $1_1 ^ 1;
           block26 : {
            block28 : {
             block27 : {
              block25 : {
               if (($11_1 & 65535) == 4) {
                $6_1 = $10_1 + Math_imul($4_1, 92) | 0;
                if (HEAPU8[$6_1 + 82 | 0] == 20) {
                 break block25
                }
                if (!$17($0_1, $1_1)) {
                 break block26
                }
                if (HEAPU8[$6_1 + 63 | 0]) {
                 break block25
                }
                HEAP16[$6_1 + 84 >> 1] = 0;
                HEAP8[$6_1 + 69 | 0] = 0;
                HEAP32[$6_1 + 44 >> 2] = 0;
                HEAP8[$6_1 + 82 | 0] = 21;
                HEAP8[$6_1 + 72 | 0] = 0;
                HEAP32[$6_1 + 8 >> 2] = 0;
                HEAP8[$3_1 + 85 | 0] = 1;
                HEAP16[$3_1 + 46 >> 1] = 38;
                HEAP32[$6_1 + 28 >> 2] = HEAP32[$6_1 + 28 >> 2] + 1;
                $11($0_1, 1050061, 5);
               }
               if (HEAPU8[$3_1 + 85 | 0] != 1) {
                break block26
               }
               if (($7_1 - 4 & 65535) >>> 0 > 6) {
                break block27
               }
               if (HEAPU8[($10_1 + Math_imul($4_1, 92) | 0) + 63 | 0]) {
                break block25
               }
               $8_1 = HEAPF32[$3_1 >> 2];
               $5_1 = Math_fround(HEAP8[$3_1 + 73 | 0]);
               break block28;
              }
              $6_1 = 0;
              $10_1 = global$0 - 16 | 0;
              global$0 = $10_1;
              HEAP32[$10_1 + 8 >> 2] = $1_1;
              HEAP32[$10_1 + 12 >> 2] = $4_1;
              $14_1 = $0_1 + 120 | 0;
              $20_1 = $10_1 + 8 | 0;
              block30 : {
               block29 : {
                while (1) {
                 $17_1 = HEAP32[($21_1 << 2) + $20_1 >> 2];
                 if ($17_1 >>> 0 >= 2) {
                  break block29
                 }
                 $7_1 = $14_1 + Math_imul($17_1, 92) | 0;
                 HEAP8[$7_1 + 82 | 0] = 11;
                 HEAP16[$7_1 + 84 >> 1] = 0;
                 HEAP8[$7_1 + 69 | 0] = 0;
                 HEAP8[$7_1 + 72 | 0] = 0;
                 HEAP16[$7_1 + 58 >> 1] = 0;
                 HEAP16[$7_1 + 62 >> 1] = 0;
                 HEAP16[$7_1 + 64 >> 1] = 0;
                 HEAP32[$7_1 + 44 >> 2] = 0;
                 HEAP32[$7_1 + 48 >> 2] = 655370;
                 HEAP16[$7_1 + 66 >> 1] = 0;
                 HEAP16[$7_1 + 76 >> 1] = 13827;
                 $21_1 = 1;
                 HEAP32[$7_1 + 28 >> 2] = HEAP32[$7_1 + 28 >> 2] + 1;
                 HEAPF32[$7_1 + 8 >> 2] = HEAPF32[$7_1 >> 2] >= HEAPF32[$14_1 + Math_imul(1 - $17_1 | 0, 92) >> 2] ? Math_fround(7.0) : Math_fround(-7.0);
                 $7_1 = $6_1;
                 $6_1 = 1;
                 if (!$7_1) {
                  continue
                 }
                 break;
                };
                HEAP8[$0_1 + 333 | 0] = 6;
                $10($0_1, 2, Math_fround(Math_fround(HEAPF32[$14_1 + Math_imul($1_1, 92) >> 2] + HEAPF32[$14_1 + Math_imul($4_1, 92) >> 2]) * Math_fround(.5)), Math_fround(250.0), 14);
                $11($0_1, 1049895, 4);
                global$0 = $10_1 + 16 | 0;
                break block30;
               }
               $85($17_1, 2, 1049900);
               wasm2js_trap();
              }
              break block26;
             }
             $8_1 = HEAPF32[$3_1 >> 2];
             $5_1 = Math_fround(HEAP8[$3_1 + 73 | 0]);
             $6_1 = $11_1 & 65535;
             if ($6_1 >>> 0 < 18) {
              break block28
             }
             if (($6_1 | 0) != 18) {
              break block26
             }
             $4_1 = $10_1 + Math_imul($4_1, 92) | 0;
             HEAP16[$4_1 + 58 >> 1] = 1;
             HEAP8[$4_1 + 82 | 0] = 12;
             HEAP8[$4_1 + 75 | 0] = 8;
             HEAP16[$4_1 + 84 >> 1] = 0;
             HEAP8[$4_1 + 69 | 0] = 0;
             HEAP32[$4_1 + 44 >> 2] = 0;
             HEAP8[$4_1 + 87 | 0] = 0;
             HEAP8[$4_1 + 71 | 0] = 4;
             HEAP8[$4_1 + 72 | 0] = 0;
             HEAP32[$4_1 + 12 >> 2] = -1060320051;
             HEAPF32[$4_1 + 8 >> 2] = $5_1 * Math_fround(6.0);
             $6_1 = HEAP32[(HEAPU8[$3_1 + 83 | 0] << 2) + 1050992 >> 2];
             HEAP32[$4_1 + 36 >> 2] = $6_1;
             HEAP32[$4_1 + 32 >> 2] = $6_1;
             HEAP32[$4_1 + 28 >> 2] = HEAP32[$4_1 + 28 >> 2] + 1;
             $5_1 = Math_fround($8_1 + Math_fround($5_1 * Math_fround(44.0)));
             $5_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
             $5_1 = $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1;
             HEAPF32[$4_1 >> 2] = $5_1;
             $7_1 = HEAP32[$4_1 + 16 >> 2] - $6_1 | 0;
             HEAP32[$4_1 + 16 >> 2] = ($7_1 | 0) > 0 ? $7_1 : 0;
             $7_1 = HEAP32[$4_1 + 24 >> 2] + 8 | 0;
             $7_1 = ($7_1 | 0) > 0 ? $7_1 : 0;
             HEAP32[$4_1 + 24 >> 2] = ($7_1 | 0) >= 100 ? 100 : $7_1;
             $8_1 = HEAPF32[$4_1 + 4 >> 2];
             $4_1 = HEAP32[$3_1 + 24 >> 2] + 10 | 0;
             $4_1 = ($4_1 | 0) > 0 ? $4_1 : 0;
             HEAP32[$3_1 + 24 >> 2] = ($4_1 | 0) >= 100 ? 100 : $4_1;
             if (!$1_1) {
              HEAP32[$0_1 + 312 >> 2] = $6_1 + HEAP32[$0_1 + 312 >> 2]
             }
             HEAP8[$0_1 + 335 | 0] = 9;
             HEAP8[$0_1 + 333 | 0] = 7;
             $10($0_1, 1, $5_1, Math_fround($8_1 + Math_fround(-40.0)), 16);
             $11($0_1, 1050066, 9);
             break block26;
            }
            $4_1 = $10_1 + Math_imul($4_1, 92) | 0;
            $9_1 = Math_fround(HEAP8[$3_1 + 68 | 0]);
            if (Math_fround(Math_abs($9_1)) < Math_fround(2147483648.0)) {
             $6_1 = ~~$9_1
            } else {
             $6_1 = -2147483648
            }
            HEAP8[$4_1 + 68 | 0] = 0 - ($9_1 == $9_1 ? ($9_1 > Math_fround(127.0) ? 127 : $9_1 >= Math_fround(-128.0) ? $6_1 : -128) : 0);
            $12_1 = HEAPF32[$4_1 >> 2];
            $5_1 = Math_fround($8_1 + Math_fround((($11_1 & 65535) >>> 0 < 12 ? $9_1 : $5_1) * Math_fround(30.0)));
            $5_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
            HEAPF32[$4_1 >> 2] = $12_1 + Math_fround(Math_fround(($5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1) - $12_1) * Math_fround(.3499999940395355));
           }
           if (HEAPU8[$3_1 + 82 | 0] == 20) {
            break block16
           }
           break block4;
          }
          $5_1 = HEAPF32[$10_1 + Math_imul($1_1 ^ 1, 92) >> 2];
          $12_1 = HEAPF32[$3_1 + 4 >> 2];
          $9_1 = HEAPF32[$3_1 >> 2];
          $8_1 = Math_fround(HEAP8[$3_1 + 68 | 0]);
          block40 : {
           block39 : {
            block35 : {
             block34 : {
              block33 : {
               block38 : {
                block31 : {
                 switch (HEAPU8[$3_1 + 83 | 0] - 1 | 0) {
                 case 1:
                  if (($7_1 | 0) == 6) {
                   break block38
                  }
                  if (($7_1 | 0) != 12) {
                   break block16
                  }
                  $13_1 = $5_1 >= $9_1 ? Math_fround(50.0) : Math_fround(-50.0);
                  $8_1 = Math_fround($5_1 + $13_1);
                  $13_1 = Math_fround($5_1 - $13_1);
                  $8_1 = $8_1 >= Math_fround(44.0) ? ($8_1 <= Math_fround(1036.0) ? $8_1 : $13_1) : $13_1;
                  HEAPF32[$3_1 >> 2] = $8_1;
                  HEAP8[$3_1 + 68 | 0] = $5_1 >= $8_1 ? 1 : -1;
                  $5_1 = Math_fround($12_1 + Math_fround(-42.0));
                  $10($0_1, 5, $9_1, $5_1, 14);
                  $10($0_1, 5, $8_1, $5_1, 14);
                  $11($0_1, 1050052, 4);
                  break block16;
                 case 5:
                  if (!$7_1) {
                   break block39
                  }
                  if (($7_1 | 0) != 14) {
                   break block16
                  }
                  HEAP32[$3_1 + 12 >> 2] = 1091567616;
                  HEAPF32[$3_1 + 8 >> 2] = $8_1 * Math_fround(5.400000095367432);
                  $11($0_1, 1050056, 5);
                  break block16;
                 default:
                  if (($11_1 & 65535) != 4) {
                   break block16
                  }
                  HEAP32[$3_1 + 12 >> 2] = -1052770304;
                  $11($0_1, 1050033, 12);
                  break block16;
                 case 0:
                  break block31;
                 case 2:
                  break block33;
                 case 3:
                  break block34;
                 case 4:
                  break block35;
                 };
                }
                $4_1 = $11_1 & 65535;
                if (($4_1 | 0) == 3) {
                 break block40
                }
                if ($4_1 >>> 0 < 4) {
                 break block16
                }
                if ($4_1 >>> 0 <= 20) {
                 HEAPF32[$3_1 + 8 >> 2] = $8_1 * Math_fround(7.599999904632568);
                 if ((($11_1 & 255) >>> 0) % 6 | 0) {
                  break block16
                 }
                 $10($0_1, 4, Math_fround($9_1 + Math_fround($8_1 * Math_fround(-18.0))), Math_fround($12_1 + Math_fround(-4.0)), 12);
                 break block16;
                }
                if (($4_1 | 0) != 21) {
                 break block16
                }
                HEAP8[$3_1 + 72 | 0] = 0;
                break block16;
               }
               HEAP16[$3_1 + 50 >> 1] = 9;
               break block16;
              }
              if (($11_1 & 65535) != 5) {
               break block16
              }
              $11($0_1, 1050033, 12);
              break block16;
             }
             if (($11_1 & 65535) != 8) {
              break block16
             }
             $5_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
             $21($0_1, $1_1, 5, $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1, Math_fround(40.0), Math_fround(112.0), 96, 20);
             break block16;
            }
            if (($11_1 & 65535) != 10) {
             break block16
            }
            $5_1 = Math_fround($9_1 + Math_fround($8_1 * Math_fround(150.0)));
            $5_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
            $21($0_1, $1_1, 6, $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1, Math_fround(46.0), Math_fround(70.0), 74, 34);
            break block16;
           }
           HEAP32[$3_1 + 12 >> 2] = -1054238310;
           HEAPF32[$3_1 + 8 >> 2] = $8_1 * Math_fround(3.200000047683716);
           break block16;
          }
          HEAP8[$3_1 + 72 | 0] = 1;
          break block16;
         }
         if (($11_1 & 65535) != 14) {
          break block16
         }
         $5_1 = Math_fround(HEAP8[$3_1 + 68 | 0]);
         $8_1 = Math_fround($5_1 * Math_fround(8.0));
         $12_1 = Math_fround(88.0);
         $9_1 = Math_fround(252.0);
         $4_1 = 80;
        }
        $13_1 = HEAPF32[$3_1 >> 2];
        $6_1 = HEAP32[$0_1 + 8 >> 2];
        if (($6_1 | 0) == HEAP32[$0_1 >> 2]) {
         $22($0_1)
        }
        HEAP8[$0_1 + 335 | 0] = 9;
        HEAP32[$0_1 + 8 >> 2] = $6_1 + 1;
        $6_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($6_1, 36) | 0;
        HEAP8[$6_1 + 34 | 0] = 1;
        HEAP16[$6_1 + 32 >> 1] = 3;
        HEAP8[$6_1 + 31 | 0] = $10_1;
        HEAP8[$6_1 + 30 | 0] = $1_1;
        HEAP16[$6_1 + 28 >> 1] = 0;
        HEAP32[$6_1 + 24 >> 2] = 110;
        HEAP32[$6_1 + 20 >> 2] = $4_1;
        HEAPF32[$6_1 + 16 >> 2] = $12_1;
        HEAP32[$6_1 + 12 >> 2] = 1112539136;
        HEAPF32[$6_1 + 8 >> 2] = $8_1;
        HEAPF32[$6_1 + 4 >> 2] = $9_1;
        HEAPF32[$6_1 >> 2] = Math_fround($5_1 * Math_fround(44.0)) + $13_1;
        $11($0_1, 1049927, 10);
        break block16;
       }
       HEAPF32[$3_1 + 8 >> 2] = $5_1 * Math_fround(9.5);
       break block16;
      }
      if (($16_1 | 0) != 4) {
       break block16
      }
      if (($11_1 & 65535) >>> 0 <= 7) {
       break block16
      }
      $5_1 = Math_fround(HEAPF32[$3_1 + 8 >> 2] * Math_fround(.800000011920929));
      HEAPF32[$3_1 + 8 >> 2] = $5_1;
      if (!(Math_fround($5_1 * Math_fround(HEAP8[$3_1 + 68 | 0])) > Math_fround(0.0))) {
       break block16
      }
      if ($14($0_1, $1_1, $2_1)) {
       break block4
      }
     }
     block47 : {
      block51 : {
       block41 : {
        if (HEAPU8[$3_1 + 84 | 0] != 1) {
         break block41
        }
        $4_1 = HEAPF32[$3_1 + 4 >> 2] >= Math_fround(295.5) & HEAPF32[$3_1 + 12 >> 2] >= Math_fround(0.0);
        block48 : {
         block45 : {
          block44 : {
           block49 : {
            block46 : {
             block43 : {
              switch ($16_1 - 7 | 0) {
              case 0:
              case 1:
              case 8:
               if (!$4_1) {
                break block41
               }
               $4_1 = $2_1 & 8;
               if (HEAP32[$3_1 + 24 >> 2] < 100) {
                break block46
               }
               if (HEAPU8[$3_1 + 66 | 0]) {
                break block47
               }
               if (!HEAPU8[$3_1 + 64 | 0]) {
                $7_1 = $3_1 + 62 | 0;
                break block48;
               }
               if (HEAPU8[$3_1 + 65 | 0]) {
                break block47
               }
               $7_1 = $3_1 + 62 | 0;
               break block49;
              case 2:
               break block43;
              case 10:
               break block44;
              case 12:
               break block45;
              default:
               break block41;
              };
             }
             if (!$4_1) {
              break block41
             }
             if (HEAPU8[$3_1 + 85 | 0] != 1) {
              break block41
             }
             if (HEAP32[$3_1 + 24 >> 2] < 100) {
              break block41
             }
             if (HEAPU8[$3_1 + 66 | 0]) {
              break block47
             }
             if (!HEAPU8[$3_1 + 64 | 0]) {
              break block41
             }
             if (!HEAPU8[$3_1 + 65 | 0]) {
              break block41
             }
             break block47;
            }
            $7_1 = $3_1 + 62 | 0;
            if (!HEAPU8[$3_1 + 64 | 0]) {
             break block48
            }
           }
           if (HEAPU16[$3_1 + 56 >> 1]) {
            break block48
           }
           if ($4_1) {
            $2_1 = HEAP32[$0_1 + 8 >> 2];
            if ($2_1) {
             $6_1 = Math_imul($2_1, 36);
             $2_1 = HEAP32[$0_1 + 4 >> 2] + 31 | 0;
             while (1) {
              block50 : {
               if (HEAPU8[$2_1 - 1 | 0] != ($1_1 | 0)) {
                break block50
               }
               $10_1 = HEAPU8[$2_1 | 0];
               if ($10_1 >>> 0 > 8) {
                break block50
               }
               if (1 << $10_1 & 352) {
                break block48
               }
              }
              $2_1 = $2_1 + 36 | 0;
              $6_1 = $6_1 - 36 | 0;
              if ($6_1) {
               continue
              }
              break;
             };
            }
            $12($0_1, $1_1);
            break block4;
           }
           if (!$9($0_1, $1_1)) {
            break block48
           }
           $15($0_1, $1_1);
           break block4;
          }
          if (!HEAPU8[$3_1 + 63 | 0]) {
           break block41
          }
          $16($0_1, $1_1, 18);
          break block4;
         }
         if (!$4_1) {
          break block41
         }
         if (HEAPU8[$3_1 + 85 | 0] != 1) {
          break block41
         }
         if (HEAP32[$3_1 + 24 >> 2] < 100) {
          break block41
         }
         if (HEAPU8[$3_1 + 66 | 0]) {
          break block47
         }
         if (!HEAPU8[$3_1 + 64 | 0]) {
          break block41
         }
         if (HEAPU8[$3_1 + 65 | 0]) {
          break block47
         }
         break block41;
        }
        if (($16_1 | 0) == 8) {
         break block41
        }
        if (HEAPU8[$3_1 + 63 | 0]) {
         break block51
        }
        if (!HEAPU8[$7_1 | 0]) {
         break block41
        }
        if (($11_1 & 65535) >>> 0 < 7) {
         break block41
        }
        $2_1 = HEAPU8[$3_1 + 70 | 0];
        if ($2_1 >>> 0 > 2) {
         break block41
        }
        HEAP8[$3_1 + 70 | 0] = $2_1 + 1;
        $16($0_1, $1_1, $4_1 ? 15 : 7);
        break block4;
       }
       if (HEAPU16[$3_1 + 44 >> 1] < HEAPU16[$3_1 + 46 >> 1]) {
        break block4
       }
       HEAP16[$3_1 + 84 >> 1] = 0;
       HEAP8[$3_1 + 69 | 0] = 0;
       HEAP32[$3_1 + 44 >> 2] = 0;
       HEAP8[$3_1 + 72 | 0] = 0;
       HEAP32[$3_1 + 28 >> 2] = HEAP32[$3_1 + 28 >> 2] + 1;
       HEAP8[$3_1 + 82 | 0] = HEAPF32[$3_1 + 4 >> 2] >= Math_fround(295.5) ? (HEAPF32[$3_1 + 12 >> 2] >= Math_fround(0.0) ? 0 : 3) : 3;
       break block4;
      }
      $16($0_1, $1_1, $4_1 ? 16 : 8);
      break block4;
     }
     $13($0_1, $1_1);
     break block4;
    }
    HEAP32[$3_1 + 44 >> 2] = 0;
    HEAP8[$3_1 + 82 | 0] = 0;
    HEAP16[$3_1 + 84 >> 1] = 0;
    HEAP8[$3_1 + 69 | 0] = 0;
    HEAP8[$3_1 + 72 | 0] = 0;
    HEAP32[$3_1 + 28 >> 2] = HEAP32[$3_1 + 28 >> 2] + 1;
   }
   if ($14($0_1, $1_1, $2_1)) {
    break block4
   }
   block52 : {
    if (HEAPU16[$3_1 + 54 >> 1]) {
     break block52
    }
    $5_1 = HEAPF32[$3_1 + 4 >> 2];
    if (!($5_1 >= Math_fround(295.5))) {
     break block52
    }
    if (!(HEAPF32[$3_1 + 12 >> 2] >= Math_fround(0.0))) {
     break block52
    }
    block53 : {
     if (!HEAPU8[$3_1 + 81 | 0]) {
      if (!HEAPU8[$3_1 + 65 | 0]) {
       break block52
      }
      $1_1 = $2_1 & 1 ? -1 : $2_1 >>> 1 & 1;
      break block53;
     }
     $1_1 = HEAPU8[$3_1 + 80 | 0];
    }
    HEAP8[$3_1 + 81 | 0] = 0;
    HEAP8[$3_1 + 65 | 0] = 0;
    $2_1 = $1_1 & 255;
    if (!$2_1) {
     HEAP16[$3_1 + 84 >> 1] = 0;
     HEAP8[$3_1 + 69 | 0] = 0;
     HEAP32[$3_1 + 44 >> 2] = 1310720;
     HEAP8[$3_1 + 82 | 0] = 6;
     HEAP8[$3_1 + 72 | 0] = 0;
     HEAP32[$3_1 + 52 >> 2] = 1572874;
     HEAP32[$3_1 + 28 >> 2] = HEAP32[$3_1 + 28 >> 2] + 1;
     HEAPF32[$3_1 + 8 >> 2] = HEAPF32[$3_1 + 8 >> 2] * Math_fround(.30000001192092896);
     $11($0_1, 1050288, 12);
     break block4;
    }
    $8_1 = HEAPF32[(HEAPU8[$3_1 + 83 | 0] << 2) + 1051020 >> 2];
    $9_1 = HEAPF32[$3_1 >> 2];
    HEAP8[$3_1 + 82 | 0] = 4;
    HEAP16[$3_1 + 44 >> 1] = 0;
    HEAP16[$3_1 + 84 >> 1] = 0;
    HEAP8[$3_1 + 69 | 0] = 0;
    HEAP8[$3_1 + 72 | 0] = 0;
    HEAP16[$3_1 + 54 >> 1] = 24;
    HEAP32[$3_1 + 28 >> 2] = HEAP32[$3_1 + 28 >> 2] + 1;
    $2_1 = ($2_1 | 0) == HEAPU8[$3_1 + 68 | 0];
    HEAP16[$3_1 + 46 >> 1] = $2_1 ? 13 : 15;
    HEAP16[$3_1 + 50 >> 1] = $2_1 ? 5 : 9;
    $8_1 = Math_fround($8_1 * Math_fround($1_1 << 24 >> 24));
    HEAPF32[$3_1 + 8 >> 2] = $2_1 ? $8_1 : Math_fround($8_1 * Math_fround(.8199999928474426));
    $10($0_1, 4, $9_1, Math_fround($5_1 + Math_fround(-6.0)), 12);
    $11($0_1, 1050300, 4);
    break block4;
   }
   HEAP16[$3_1 + 44 >> 1] = HEAPU16[$3_1 + 44 >> 1] + 1;
   $4_1 = $2_1 >>> 1 & 1;
   $6_1 = $2_1 & 1;
   $1_1 = $4_1 - $6_1 | 0;
   $7_1 = HEAPU8[$3_1 + 83 | 0] << 2;
   $5_1 = HEAPF32[$7_1 + 1051048 >> 2];
   if (!(HEAPF32[$3_1 + 4 >> 2] >= Math_fround(295.5) & HEAPF32[$3_1 + 12 >> 2] >= Math_fround(0.0))) {
    HEAP8[$3_1 + 82 | 0] = 3;
    $5_1 = Math_fround($5_1 * Math_fround(1.149999976158142));
    $8_1 = Math_fround(-$5_1);
    $9_1 = Math_fround(Math_fround(Math_fround($1_1 | 0) * Math_fround(.18000000715255737)) + HEAPF32[$3_1 + 8 >> 2]);
    $8_1 = $8_1 > $9_1 ? $8_1 : $9_1;
    HEAPF32[$3_1 + 8 >> 2] = $5_1 < $8_1 ? $5_1 : $8_1;
    break block4;
   }
   $8_1 = HEAPF32[$7_1 + 1051076 >> 2];
   HEAP8[$3_1 + 86 | 0] = 0;
   block56 : {
    block55 : {
     if (!HEAPU8[$3_1 + 67 | 0]) {
      if ($2_1 & 8) {
       break block55
      }
      if (($4_1 | 0) == ($6_1 | 0)) {
       HEAPF32[$3_1 + 8 >> 2] = HEAPF32[$3_1 + 8 >> 2] * Math_fround(.550000011920929);
       $1_1 = 0;
       break block56;
      }
      HEAPF32[$3_1 + 8 >> 2] = Math_fround($5_1 * Math_fround($1_1 | 0)) * (HEAPU8[$3_1 + 68 | 0] == ($1_1 & 255) ? Math_fround(1.0) : Math_fround(.800000011920929));
      $1_1 = 1;
      break block56;
     }
     HEAP8[$3_1 + 82 | 0] = 3;
     HEAP8[$3_1 + 67 | 0] = 0;
     HEAP16[$3_1 + 84 >> 1] = 0;
     HEAP8[$3_1 + 69 | 0] = 0;
     HEAP32[$3_1 + 44 >> 2] = 0;
     HEAP8[$3_1 + 72 | 0] = 0;
     HEAPF32[$3_1 + 12 >> 2] = $8_1;
     HEAP32[$3_1 + 28 >> 2] = HEAP32[$3_1 + 28 >> 2] + 1;
     HEAPF32[$3_1 + 8 >> 2] = Math_fround($5_1 * Math_fround($1_1 | 0)) * Math_fround(.949999988079071);
     $11($0_1, 1050304, 4);
     break block4;
    }
    HEAPF32[$3_1 + 8 >> 2] = HEAPF32[$3_1 + 8 >> 2] * Math_fround(.5);
    $1_1 = 2;
   }
   if (($1_1 | 0) == HEAPU8[$3_1 + 82 | 0]) {
    break block4
   }
   HEAP16[$3_1 + 44 >> 1] = 0;
   HEAP8[$3_1 + 82 | 0] = $1_1;
  }
  $2_1 = ($0_1 + $18_1 | 0) + 182 | 0;
  $0_1 = 0;
  while (1) {
   $4_1 = $0_1 + $2_1 | 0;
   $1_1 = HEAPU8[$4_1 | 0];
   HEAP8[$4_1 | 0] = $1_1 - (($1_1 | 0) != 0);
   $0_1 = $0_1 + 1 | 0;
   if (($0_1 | 0) != 6) {
    continue
   }
   break;
  };
  $0_1 = HEAPU8[$3_1 + 81 | 0];
  HEAP8[$3_1 + 81 | 0] = $0_1 - (($0_1 | 0) != 0);
  global$0 = $15_1 + 32 | 0;
 }
 
 function $20($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $3_1 = global$0 - 48 | 0;
  global$0 = $3_1;
  $4_1 = $18($0_1, $1_1) & 65535;
  while (1) {
   block : {
    $25($3_1 + 4 | 0, $0_1, $1_1, $2_1);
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
   $75($0_1, HEAP32[$1_1 + 12 >> 2]);
   wasm2js_trap();
  }
  global$0 = $1_1 + 16 | 0;
 }
 
 function $23($0_1) {
  var $1_1 = Math_fround(0), $2_1 = Math_fround(0), $3_1 = Math_fround(0), $4_1 = Math_fround(0), $5_1 = Math_fround(0);
  $4_1 = HEAPF32[$0_1 + 212 >> 2];
  $5_1 = HEAPF32[$0_1 + 120 >> 2];
  $1_1 = Math_fround($4_1 - $5_1);
  $3_1 = Math_fround(Math_fround(Math_abs($1_1)) + Math_fround(-600.0));
  if (!($3_1 <= Math_fround(0.0))) {
   $1_1 = $1_1 != $1_1 ? Math_fround(NaN) : (wasm2js_scratch_store_i32(2, (wasm2js_scratch_store_f32($1_1), wasm2js_scratch_load_i32(2)) & -2147483648 | 1065353216), wasm2js_scratch_load_f32());
   $3_1 = Math_fround($1_1 * $3_1);
   $2_1 = Math_fround(HEAPF32[$0_1 + 128 >> 2] * Math_fround(-$1_1));
   $2_1 = $2_1 != $2_1 ? Math_fround(0.0) : $2_1;
   $2_1 = $2_1 > Math_fround(0.0) ? $2_1 : Math_fround(0.0);
   $1_1 = Math_fround($1_1 * HEAPF32[$0_1 + 220 >> 2]);
   $1_1 = $1_1 != $1_1 ? Math_fround(0.0) : $1_1;
   $1_1 = Math_fround($2_1 + ($1_1 > Math_fround(0.0) ? $1_1 : Math_fround(0.0)));
   $1_1 = $1_1 > Math_fround(0.0) ? Math_fround($2_1 / $1_1) : Math_fround(.5);
   HEAPF32[$0_1 + 120 >> 2] = $5_1 + Math_fround($3_1 * $1_1);
   HEAPF32[$0_1 + 212 >> 2] = $4_1 - Math_fround($3_1 * Math_fround(Math_fround(1.0) - $1_1));
  }
 }
 
 function $24($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = Math_fround(0), $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = Math_fround(0), $11_1 = Math_fround(0), $12_1 = Math_fround(0), $13_1 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = Math_fround(0);
  $3_1 = global$0 - 80 | 0;
  global$0 = $3_1;
  $4_1 = $1_1 + 120 | 0;
  $5_1 = $4_1 + Math_imul($2_1, 92) | 0;
  $1_1 = HEAPU8[$5_1 + 82 | 0];
  block : {
   if (!(1 << $1_1 & 1017728 ? $1_1 >>> 0 <= 19 : 0)) {
    HEAP8[$0_1 + 40 | 0] = 2;
    break block;
   }
   $25($3_1 + 12 | 0, HEAPU8[$5_1 + 83 | 0], $1_1, HEAPU16[$5_1 + 44 >> 1]);
   $8_1 = HEAPU8[$3_1 + 52 | 0];
   if (($8_1 | 0) == 2) {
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
    $9_1 = HEAPU8[$5_1 + 69 | 0];
    $7_1 = HEAPU8[$3_1 + 48 | 0];
    block1 : {
     if ($9_1 & $7_1) {
      break block1
     }
     $4_1 = $4_1 + Math_imul($2_1 ^ 1, 92) | 0;
     if (HEAPU16[$4_1 + 50 >> 1]) {
      break block1
     }
     $10_1 = HEAPF32[$3_1 + 28 >> 2];
     $11_1 = HEAPF32[$3_1 + 24 >> 2];
     $12_1 = HEAPF32[$3_1 + 20 >> 2];
     $13_1 = HEAPF32[$3_1 + 16 >> 2];
     $1_1 = HEAP32[$3_1 + 12 >> 2];
     $2_1 = HEAPU8[$4_1 + 82 | 0];
     if ($2_1 >>> 0 > 22) {
      break block2
     }
     if (1 << $2_1 & 6316032) {
      break block1
     }
     if (($2_1 | 0) != 12) {
      break block2
     }
     if (HEAPU8[$4_1 + 87 | 0]) {
      break block1
     }
     if (HEAPU8[$4_1 + 71 | 0] < 4) {
      break block2
     }
    }
    HEAP8[$0_1 + 40 | 0] = 2;
    break block;
   }
   block3 : {
    $6_1 = Math_fround(Math_fround(HEAPF32[$4_1 >> 2] - HEAPF32[$5_1 >> 2]) * Math_fround(HEAP8[$5_1 + 68 | 0]));
    if (Math_fround($6_1 + Math_fround(-20.0)) > $13_1) {
     break block3
    }
    if (Math_fround(-$12_1) > Math_fround($6_1 + Math_fround(20.0))) {
     break block3
    }
    $15_1 = $26($4_1);
    $14_1 = HEAPF32[$4_1 + 4 >> 2];
    $6_1 = HEAPF32[$5_1 + 4 >> 2];
    if ($14_1 < Math_fround($6_1 - $11_1) | Math_fround($6_1 - $10_1) < Math_fround($14_1 - $15_1)) {
     HEAP8[$0_1 + 40 | 0] = 2;
     break block;
    }
    HEAPF32[$0_1 + 16 >> 2] = $10_1;
    HEAPF32[$0_1 + 12 >> 2] = $11_1;
    HEAPF32[$0_1 + 8 >> 2] = $12_1;
    HEAPF32[$0_1 + 4 >> 2] = $13_1;
    HEAP32[$0_1 >> 2] = $1_1;
    $2_1 = HEAP32[$3_1 + 68 >> 2];
    $1_1 = HEAP32[$3_1 + 64 >> 2];
    HEAP32[$0_1 + 20 >> 2] = $1_1;
    HEAP32[$0_1 + 24 >> 2] = $2_1;
    $2_1 = HEAP32[$3_1 + 76 >> 2];
    $1_1 = HEAP32[$3_1 + 72 >> 2];
    HEAP32[$0_1 + 28 >> 2] = $1_1;
    HEAP32[$0_1 + 32 >> 2] = $2_1;
    HEAP8[$0_1 + 36 | 0] = $7_1;
    $1_1 = HEAPU16[$3_1 + 60 >> 1];
    HEAP8[$0_1 + 37 | 0] = $1_1;
    HEAP8[$0_1 + 38 | 0] = $1_1 >>> 8;
    HEAP8[$0_1 + 39 | 0] = HEAPU8[$3_1 + 62 | 0];
    HEAP8[$0_1 + 40 | 0] = $8_1;
    $1_1 = HEAPU16[$3_1 + 56 >> 1];
    HEAP8[$0_1 + 41 | 0] = $1_1;
    HEAP8[$0_1 + 42 | 0] = $1_1 >>> 8;
    HEAP8[$0_1 + 43 | 0] = HEAPU8[$3_1 + 58 | 0];
    HEAP8[$5_1 + 69 | 0] = $7_1 | $9_1;
    break block;
   }
   HEAP8[$0_1 + 40 | 0] = 2;
  }
  global$0 = $3_1 + 80 | 0;
 }
 
 function $25($0_1, $1_1, $2_1, $3_1) {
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
 
 function $26($0_1) {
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
      $2_1 = HEAPU8[$0_1 + 82 | 0];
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
    if (HEAPU8[$0_1 + 88 | 0] != 1) {
     break block
    }
   }
   $1_1 = Math_fround(50.0);
  }
  return $1_1;
 }
 
 function $27($0_1, $1_1) {
  var $2_1 = Math_fround(0), $3_1 = 0, $4_1 = 0, $5_1 = Math_fround(0), $6_1 = Math_fround(0), $7_1 = Math_fround(0), $8_1 = Math_fround(0);
  block2 : {
   block4 : {
    if ($1_1 >>> 0 <= 1) {
     $1_1 = Math_imul($1_1, 92) + $0_1 | 0;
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
        $3_1 = HEAPU8[$1_1 + 82 | 0];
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
     HEAP8[$1_1 + 86 | 0] = 0;
     block3 : {
      switch ($3_1 - 12 | 0) {
      default:
       if (($3_1 | 0) != 3) {
        break block4
       }
      case 5:
      case 6:
       HEAP16[$1_1 + 84 >> 1] = 0;
       HEAP8[$1_1 + 69 | 0] = 0;
       HEAP32[$1_1 + 44 >> 2] = 0;
       HEAP8[$1_1 + 82 | 0] = 0;
       HEAP8[$1_1 + 72 | 0] = 0;
       HEAP32[$1_1 + 28 >> 2] = HEAP32[$1_1 + 28 >> 2] + 1;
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
     HEAP16[$1_1 + 48 >> 1] = 24;
     HEAP8[$1_1 + 87 | 0] = 1;
     HEAPF32[$1_1 + 8 >> 2] = $2_1 * Math_fround(.5);
     $3_1 = 12;
     break block4;
    }
    $85($1_1, 2, 1050364);
    wasm2js_trap();
   }
   $4_1 = HEAPU8[$1_1 + 87 | 0];
   block8 : {
    block7 : {
     if (HEAPU8[$1_1 + 83 | 0] != 6) {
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
    $3_1 = HEAPU8[$0_1 + 335 | 0];
    HEAP8[$0_1 + 335 | 0] = $3_1 >>> 0 <= 5 ? 5 : $3_1;
    $11($0_1, 1050384, 4);
    break block2;
   }
   $11($0_1, 1050380, 4);
  }
  $2_1 = HEAPF32[$1_1 >> 2];
  $2_1 = $2_1 < Math_fround(44.0) ? Math_fround(44.0) : $2_1;
  HEAPF32[$1_1 >> 2] = $2_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $2_1;
 }
 
 function $28($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $2_1 = global$0 - 48 | 0;
  global$0 = $2_1;
  $1_1 = HEAPU16[$0_1 + 44 >> 1];
  $3_1 = HEAPU16[$0_1 + 46 >> 1];
  block : {
   if ($1_1 >>> 0 > $3_1 >>> 0) {
    break block
   }
   $5_1 = HEAPU8[$0_1 + 82 | 0];
   $0_1 = HEAPU8[$0_1 + 83 | 0];
   while (1) {
    $25($2_1 + 4 | 0, $0_1, $5_1, $1_1);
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
 
 function $29($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
  var $6_1 = 0, $7_1 = 0, $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = Math_fround(0), $11_1 = Math_fround(0), $12_1 = 0, $13_1 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = 0, $21_1 = 0;
  block3 : {
   block4 : {
    block1 : {
     block2 : {
      block : {
       if ($1_1 >>> 0 <= 1) {
        $12_1 = $0_1 + 120 | 0;
        $6_1 = $12_1 + Math_imul($2_1, 92) | 0;
        $10_1 = HEAPF32[$6_1 >> 2];
        $7_1 = $12_1 + Math_imul($1_1, 92) | 0;
        $14_1 = HEAPF32[$7_1 >> 2];
        $15_1 = HEAP32[$5_1 + 4 >> 2];
        switch ($15_1 + 1 | 0) {
        case 0:
         break block;
        case 1:
         break block1;
        default:
         break block2;
        };
       }
       $85($1_1, 2, 1050308);
       wasm2js_trap();
      }
      $9_1 = Math_fround($10_1 - $14_1);
      $11_1 = Math_fround(Math_abs($9_1)) > Math_fround(8.0) ? ($9_1 != $9_1 ? Math_fround(NaN) : (wasm2js_scratch_store_i32(2, (wasm2js_scratch_store_f32($9_1), wasm2js_scratch_load_i32(2)) & -2147483648 | 1065353216), wasm2js_scratch_load_f32())) : Math_fround(HEAP8[$7_1 + 68 | 0]);
      $9_1 = Math_fround($10_1 + Math_fround($11_1 * Math_fround(-16.0)));
      break block3;
     }
     $9_1 = HEAPF32[$5_1 + 8 >> 2];
     $11_1 = $9_1 != $9_1 ? Math_fround(NaN) : (wasm2js_scratch_store_i32(2, HEAP32[$5_1 + 8 >> 2] & -2147483648 | 1065353216), wasm2js_scratch_load_f32());
     $14_1 = Math_fround($10_1 - $11_1);
     $8_1 = HEAPF32[$5_1 >> 2];
     break block4;
    }
    $8_1 = HEAPF32[$5_1 >> 2];
    $11_1 = $10_1 >= $8_1 ? Math_fround(1.0) : Math_fround(-1.0);
   }
   $9_1 = Math_fround(Math_fround($10_1 + $8_1) * Math_fround(.5));
  }
  $8_1 = HEAPF32[$6_1 + 4 >> 2];
  $12_1 = HEAPU8[$3_1 + 37 | 0];
  if (($12_1 | 0) == 1) {
   $13_1 = Math_fround($8_1 + Math_fround(-14.0))
  } else {
   $13_1 = Math_fround($8_1 + Math_fround($26($6_1) * Math_fround(-.6200000047683716)))
  }
  block8 : {
   block6 : {
    block7 : {
     block5 : {
      $18_1 = HEAPU16[$6_1 + 52 >> 1];
      if (!$18_1) {
       $5_1 = HEAPU8[$6_1 + 72 | 0];
       $16_1 = HEAPU8[$3_1 + 40 | 0];
       if ($16_1 & 1 ? 0 : $5_1) {
        break block5
       }
       if (($15_1 | 0) != -1) {
        break block6
       }
       HEAP8[$7_1 + 84 | 0] = 1;
       break block6;
      }
      HEAP8[$6_1 + 82 | 0] = 0;
      HEAP16[$6_1 + 50 >> 1] = 14;
      HEAP16[$6_1 + 52 >> 1] = 0;
      HEAP16[$6_1 + 84 >> 1] = 0;
      HEAP8[$6_1 + 69 | 0] = 0;
      HEAP32[$6_1 + 44 >> 2] = 0;
      HEAP8[$6_1 + 72 | 0] = 0;
      HEAP16[$6_1 + 54 >> 1] = 0;
      HEAP16[$6_1 + 76 >> 1] = 13826;
      HEAP32[$6_1 + 28 >> 2] = HEAP32[$6_1 + 28 >> 2] + 1;
      $1_1 = HEAP32[$6_1 + 24 >> 2] + 22 | 0;
      $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
      HEAP32[$6_1 + 24 >> 2] = ($1_1 | 0) >= 100 ? 100 : $1_1;
      if (($15_1 | 0) != -1) {
       break block7
      }
      HEAP16[$7_1 + 84 >> 1] = 0;
      HEAP8[$7_1 + 69 | 0] = 0;
      HEAP32[$7_1 + 44 >> 2] = 0;
      HEAP8[$7_1 + 82 | 0] = 23;
      HEAP8[$7_1 + 72 | 0] = 0;
      HEAP16[$7_1 + 48 >> 1] = 26;
      HEAPF32[$7_1 + 8 >> 2] = $11_1 * Math_fround(-3.0);
      HEAP32[$7_1 + 28 >> 2] = HEAP32[$7_1 + 28 >> 2] + 1;
      break block7;
     }
     HEAP8[$6_1 + 77 | 0] = 54;
     HEAP8[$6_1 + 75 | 0] = 6;
     HEAP8[$6_1 + 76 | 0] = 5;
     HEAP8[$0_1 + 333 | 0] = 5;
     HEAP8[$6_1 + 72 | 0] = $5_1 - 1;
     $1_1 = HEAP32[$6_1 + 16 >> 2] + (HEAP32[$3_1 >> 2] / -2 | 0) | 0;
     HEAP32[$6_1 + 16 >> 2] = ($1_1 | 0) <= 1 ? 1 : $1_1;
     $10($0_1, 2, $9_1, $13_1, 14);
     $11($0_1, 1050324, 5);
     break block8;
    }
    HEAP8[$0_1 + 335 | 0] = 5;
    HEAP8[$0_1 + 333 | 0] = 11;
    $10($0_1, 3, $9_1, $13_1, 20);
    $11($0_1, 1050359, 5);
    break block8;
   }
   $5_1 = HEAPU8[$6_1 + 82 | 0];
   block10 : {
    $19_1 = $8_1 >= Math_fround(295.5) & HEAPF32[$6_1 + 12 >> 2] >= Math_fround(0.0);
    block9 : {
     if (!$19_1) {
      break block9
     }
     if (($5_1 | 0) != 5) {
      if ($5_1 >>> 0 > 2) {
       break block9
      }
      if (!(($10_1 <= $14_1 ? 1 : 2) & $4_1)) {
       break block9
      }
     }
     if (!($2_1 | HEAPU8[$0_1 + 329 | 0])) {
      break block10
     }
     block11 : {
      switch ($12_1 - 1 | 0) {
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
    $2_1 = 0;
    $4_1 = $5_1 >>> 0 > 19;
    block13 : {
     if ($4_1) {
      break block13
     }
     if (!(1 << $5_1 & 1017728)) {
      break block13
     }
     $2_1 = HEAPU16[$6_1 + 44 >> 1] <= ($20(HEAPU8[$6_1 + 83 | 0], $5_1) & 65535) >>> 0;
    }
    block15 : {
     block14 : {
      if ($4_1) {
       break block14
      }
      $20_1 = 1;
      if (!(1 << $5_1 & 1017728)) {
       break block14
      }
      if (!$2_1) {
       break block15
      }
     }
     $20_1 = ($5_1 | 0) == 23;
    }
    $4_1 = 1;
    block16 : {
     if ($5_1 >>> 0 > 21) {
      break block16
     }
     $4_1 = 1;
     if (!(1 << $5_1 & 2103296)) {
      break block16
     }
     $4_1 = HEAPU16[$6_1 + 58 >> 1] + 1 | 0;
    }
    $5_1 = $16_1 & 1 ? 55 : 35;
    $12_1 = $4_1;
    $21_1 = $4_1 & 65535;
    $4_1 = Math_imul($21_1, -11) + 111 | 0;
    $5_1 = (Math_imul(HEAP32[$3_1 >> 2], ($4_1 | 0) < ($5_1 | 0) ? $5_1 : $4_1) | 0) / 100 | 0;
    if ($2_1) {
     $5_1 = (Math_imul($5_1, 120) | 0) / 100 | 0
    }
    $4_1 = ($5_1 | 0) <= 6 ? 6 : $5_1;
    $17_1 = HEAP32[$6_1 + 16 >> 2] - $4_1 | 0;
    HEAP32[$6_1 + 16 >> 2] = ($17_1 | 0) > 0 ? $17_1 : 0;
    $5_1 = $4_1;
    $5_1 = $21_1 >>> 0 > 1 ? $5_1 + HEAP32[$6_1 + 32 >> 2] | 0 : $5_1;
    HEAP16[$6_1 + 60 >> 1] = 60;
    HEAP16[$6_1 + 58 >> 1] = $12_1;
    HEAP32[$6_1 + 32 >> 2] = $5_1;
    HEAP8[$6_1 + 75 | 0] = 8;
    HEAP32[$6_1 + 36 >> 2] = $4_1;
    HEAP16[$6_1 + 52 >> 1] = 0;
    $14_1 = Math_fround($11_1 * HEAPF32[$3_1 + 20 >> 2]);
    HEAPF32[$6_1 + 8 >> 2] = $14_1;
    block19 : {
     block21 : {
      block20 : {
       block18 : {
        block17 : {
         if (!HEAPU8[$3_1 + 38 | 0]) {
          if (!$19_1) {
           break block17
          }
          if (($17_1 | 0) <= 0) {
           break block18
          }
          HEAP16[$6_1 + 84 >> 1] = 0;
          HEAP8[$6_1 + 69 | 0] = 0;
          HEAP32[$6_1 + 44 >> 2] = 0;
          HEAP8[$6_1 + 82 | 0] = 11;
          HEAP8[$6_1 + 71 | 0] = 0;
          HEAP8[$6_1 + 72 | 0] = 0;
          HEAP32[$6_1 + 28 >> 2] = HEAP32[$6_1 + 28 >> 2] + 1;
          HEAP16[$6_1 + 48 >> 1] = HEAPU16[$3_1 + 32 >> 1] + ($2_1 ? 5 : 0);
          break block19;
         }
         HEAP8[$6_1 + 82 | 0] = 12;
         HEAP16[$6_1 + 84 >> 1] = 0;
         HEAP8[$6_1 + 69 | 0] = 0;
         HEAP32[$6_1 + 44 >> 2] = 0;
         HEAP8[$6_1 + 72 | 0] = 0;
         HEAP8[$6_1 + 87 | 0] = 0;
         HEAP32[$6_1 + 28 >> 2] = HEAP32[$6_1 + 28 >> 2] + 1;
         HEAP8[$6_1 + 71 | 0] = HEAPU8[$6_1 + 71 | 0] + 1;
         if (($17_1 | 0) <= 0) {
          break block20
         }
         $8_1 = HEAPF32[$3_1 + 24 >> 2];
         break block21;
        }
        HEAP8[$6_1 + 82 | 0] = 12;
        HEAP16[$6_1 + 84 >> 1] = 0;
        HEAP8[$6_1 + 69 | 0] = 0;
        HEAP32[$6_1 + 44 >> 2] = 0;
        HEAP8[$6_1 + 72 | 0] = 0;
        HEAP8[$6_1 + 87 | 0] = 0;
        HEAP32[$6_1 + 28 >> 2] = HEAP32[$6_1 + 28 >> 2] + 1;
        HEAP8[$6_1 + 71 | 0] = HEAPU8[$6_1 + 71 | 0] + 1;
        $8_1 = Math_fround(-4.599999904632568);
        if (($17_1 | 0) <= 0) {
         break block20
        }
        break block21;
       }
       HEAP8[$6_1 + 82 | 0] = 12;
       HEAP16[$6_1 + 84 >> 1] = 0;
       HEAP8[$6_1 + 69 | 0] = 0;
       HEAP32[$6_1 + 44 >> 2] = 0;
       HEAP8[$6_1 + 72 | 0] = 0;
       HEAP8[$6_1 + 87 | 0] = 0;
       HEAP32[$6_1 + 28 >> 2] = HEAP32[$6_1 + 28 >> 2] + 1;
       HEAP8[$6_1 + 71 | 0] = HEAPU8[$6_1 + 71 | 0] + 1;
      }
      $8_1 = HEAPF32[$3_1 + 24 >> 2];
      $8_1 = $8_1 != $8_1 ? Math_fround(-6.400000095367432) : $8_1;
      $8_1 = $8_1 < Math_fround(-6.400000095367432) ? $8_1 : Math_fround(-6.400000095367432);
     }
     HEAPF32[$6_1 + 12 >> 2] = $8_1;
    }
    $3_1 = HEAPU8[$3_1 + 39 | 0];
    $5_1 = HEAP32[$6_1 + 24 >> 2] + ($3_1 ? 9 : 5) | 0;
    $5_1 = ($5_1 | 0) > 0 ? $5_1 : 0;
    HEAP32[$6_1 + 24 >> 2] = ($5_1 | 0) >= 100 ? 100 : $5_1;
    HEAP8[$7_1 + 85 | 0] = 1;
    $5_1 = HEAP32[$7_1 + 24 >> 2] + ($16_1 & 1 ? 0 : $3_1 ? 13 : 8) | 0;
    $5_1 = ($5_1 | 0) > 0 ? $5_1 : 0;
    HEAP32[$7_1 + 24 >> 2] = ($5_1 | 0) >= 100 ? 100 : $5_1;
    block22 : {
     if (($15_1 | 0) != -1) {
      break block22
     }
     if (($11_1 > Math_fround(0.0) ? $10_1 >= Math_fround(1034.0) : $10_1 <= Math_fround(46.0)) ^ 1) {
      break block22
     }
     if (HEAPU8[$7_1 + 82 | 0] == 10) {
      break block22
     }
     HEAPF32[$7_1 + 8 >> 2] = $14_1 * Math_fround(-.800000011920929);
    }
    if (!$1_1) {
     $1_1 = $12_1 & 65535;
     HEAP32[$0_1 + 312 >> 2] = HEAP32[$0_1 + 312 >> 2] + Math_imul($4_1, $1_1 >>> 0 >= 8 ? 8 : $1_1);
    }
    block24 : {
     block25 : {
      if (!(!HEAPU8[$0_1 + 325 | 0] & HEAPU8[$0_1 + 326 | 0] != 3)) {
       if (!($2_1 | $20_1)) {
        break block24
       }
       $1_1 = $2_1 ? 1 : 4;
       break block25;
      }
      HEAP8[$0_1 + 325 | 0] = 1;
      $1_1 = 6;
     }
     HEAP8[$7_1 + 77 | 0] = 54;
     HEAP8[$7_1 + 76 | 0] = $1_1;
    }
    $1_1 = $16_1 & 1;
    HEAP8[$0_1 + 335 | 0] = $1_1 ? 10 : $3_1 ? 7 : 2;
    HEAP8[$0_1 + 333 | 0] = ($1_1 ? 7 : $3_1 ? 8 : 5) + ($2_1 ? 3 : 0);
    block27 : {
     block26 : {
      if (!$2_1) {
       if ($1_1) {
        break block26
       }
       if (!$3_1) {
        $10($0_1, 0, $9_1, $13_1, 12);
        $1_1 = 1050329;
        break block27;
       }
       $10($0_1, 1, $9_1, $13_1, 16);
       $11($0_1, 1050066, 9);
       break block8;
      }
      $10($0_1, 6, $9_1, $13_1, 18);
      $11($0_1, $1_1 ? 1050338 : $3_1 ? 1050066 : 1050329, 9);
      $11($0_1, 1050347, 7);
      break block8;
     }
     $10($0_1, 5, $9_1, $13_1, 16);
     $1_1 = 1050338;
    }
    $11($0_1, $1_1, 9);
    break block8;
   }
   block28 : {
    if (!($16_1 & 1)) {
     $1_1 = 0;
     if (!HEAPU8[$3_1 + 39 | 0]) {
      break block28
     }
     $1_1 = HEAP32[$3_1 >> 2] / 9 | 0;
     $1_1 = ($1_1 | 0) <= 3 ? 3 : $1_1;
     break block28;
    }
    $1_1 = HEAP32[$3_1 >> 2] / 5 | 0;
    $1_1 = ($1_1 | 0) <= 4 ? 4 : $1_1;
   }
   $2_1 = HEAP32[$6_1 + 24 >> 2] + 4 | 0;
   $2_1 = ($2_1 | 0) > 0 ? $2_1 : 0;
   HEAP32[$6_1 + 24 >> 2] = ($2_1 | 0) >= 100 ? 100 : $2_1;
   HEAP8[$6_1 + 82 | 0] = 5;
   HEAP16[$6_1 + 84 >> 1] = 0;
   HEAP8[$6_1 + 69 | 0] = 0;
   HEAP16[$6_1 + 44 >> 1] = 0;
   HEAP8[$6_1 + 72 | 0] = 0;
   HEAP16[$6_1 + 46 >> 1] = HEAPU16[$3_1 + 34 >> 1];
   HEAP32[$6_1 + 28 >> 2] = HEAP32[$6_1 + 28 >> 2] + 1;
   HEAP8[$6_1 + 88 | 0] = $4_1 >>> 3 & 1;
   $1_1 = HEAP32[$6_1 + 16 >> 2] - $1_1 | 0;
   HEAP32[$6_1 + 16 >> 2] = ($1_1 | 0) <= 1 ? 1 : $1_1;
   $8_1 = Math_fround($11_1 * Math_fround(Math_fround(HEAPF32[$3_1 + 20 >> 2] * Math_fround(.699999988079071)) + Math_fround(1.2000000476837158)));
   HEAPF32[$6_1 + 8 >> 2] = $8_1;
   $1_1 = HEAP32[$7_1 + 24 >> 2] + 4 | 0;
   $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
   HEAP32[$7_1 + 24 >> 2] = ($1_1 | 0) >= 100 ? 100 : $1_1;
   block29 : {
    if (($15_1 | 0) != -1) {
     break block29
    }
    if (($11_1 > Math_fround(0.0) ? $10_1 >= Math_fround(1034.0) : $10_1 <= Math_fround(46.0)) ^ 1) {
     break block29
    }
    if (HEAPU8[$7_1 + 82 | 0] == 10) {
     break block29
    }
    HEAPF32[$7_1 + 8 >> 2] = $8_1 * Math_fround(-.800000011920929);
   }
   HEAP8[$0_1 + 335 | 0] = 2;
   HEAP8[$0_1 + 333 | 0] = HEAPU8[$3_1 + 39 | 0] ? 6 : 4;
   $10($0_1, 2, $9_1, $13_1, 12);
   $11($0_1, 1050354, 5);
  }
  return ($18_1 | 0) != 0;
 }
 
 function $30($0_1, $1_1, $2_1) {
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
   $98($3_1 + $5_1 | 0, $1_1, $2_1)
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
 
 function $31($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = Math_fround(0);
  $4_1 = global$0 - 32 | 0;
  global$0 = $4_1;
  $30($0_1, $1_1, $2_1);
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
  $84($0_1, 1050944, 1048576, $4_1 + 16 | 0);
  $1_1 = HEAP32[$0_1 + 8 >> 2];
  if (($1_1 | 0) == HEAP32[$0_1 >> 2]) {
   $6($0_1, $1_1, 1)
  }
  HEAP32[$0_1 + 8 >> 2] = $1_1 + 1;
  HEAP8[$1_1 + HEAP32[$0_1 + 4 >> 2] | 0] = 44;
  global$0 = $4_1 + 32 | 0;
 }
 
 function $32($0_1, $1_1, $2_1) {
  var $3_1 = 0;
  $3_1 = HEAP32[$0_1 + 8 >> 2];
  if (HEAP32[$0_1 >> 2] - $3_1 >>> 0 < $2_1 >>> 0) {
   $6($0_1, $3_1, $2_1);
   $3_1 = HEAP32[$0_1 + 8 >> 2];
  }
  if ($2_1) {
   $98(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1)
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
 }
 
 function $33($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0;
  $5_1 = global$0 - 16 | 0;
  global$0 = $5_1;
  HEAP32[$5_1 >> 2] = $3_1;
  HEAP32[$5_1 + 4 >> 2] = $4_1;
  $30($0_1, $1_1, $2_1);
  HEAP32[$5_1 + 12 >> 2] = 3;
  HEAP32[$5_1 + 8 >> 2] = $5_1;
  $84($0_1, 1050944, 1048754, $5_1 + 8 | 0);
  $1_1 = HEAP32[$0_1 + 8 >> 2];
  if (($1_1 | 0) == HEAP32[$0_1 >> 2]) {
   $6($0_1, $1_1, 1)
  }
  HEAP32[$0_1 + 8 >> 2] = $1_1 + 1;
  HEAP8[$1_1 + HEAP32[$0_1 + 4 >> 2] | 0] = 44;
  global$0 = $5_1 + 16 | 0;
 }
 
 function $34($0_1, $1_1, $2_1, $3_1, $4_1) {
  $30($0_1, $1_1, $2_1);
  $35($0_1, $3_1, $4_1);
  $1_1 = HEAP32[$0_1 + 8 >> 2];
  if (($1_1 | 0) == HEAP32[$0_1 >> 2]) {
   $6($0_1, $1_1, 1)
  }
  HEAP32[$0_1 + 8 >> 2] = $1_1 + 1;
  HEAP8[$1_1 + HEAP32[$0_1 + 4 >> 2] | 0] = 44;
 }
 
 function $35($0_1, $1_1, $2_1) {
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
 
 function $36($0_1, $1_1) {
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
 
 function $37($0_1, $1_1, $2_1) {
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
   $98(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1);
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
  return 0;
 }
 
 function $38($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  if (HEAPU8[1052444] != 1) {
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
      $3_1 = $52(4096, 1);
      if (!$3_1) {
       break block2
      }
      $5_1 = 4;
      $1_1 = 0;
     }
     block5 : {
      switch (HEAPU8[1052444] - 1 | 0) {
      case 1:
       $82(1049272, 125, 1049336);
       wasm2js_trap();
      case 0:
       HEAP8[1052444] = 2;
       $2_1 = HEAP32[263107];
       if ($2_1) {
        $0_1 = HEAP32[263106];
        while (1) {
         if (HEAP32[$0_1 >> 2] != -1) {
          $0($0_1)
         }
         $0_1 = $0_1 + 340 | 0;
         $2_1 = $2_1 - 1 | 0;
         if ($2_1) {
          continue
         }
         break;
        };
       }
       $4(1052420, 4, 340);
       $4(1052432, 1, 1);
       break;
      default:
       break block5;
      };
     }
     HEAP8[1052444] = 1;
     HEAP32[263110] = $6_1;
     HEAP32[263109] = $3_1;
     HEAP32[263108] = $4_1;
     HEAP32[263107] = $7_1;
     HEAP32[263106] = $5_1;
     HEAP32[263105] = $8_1;
     HEAP32[263104] = $1_1;
     break block6;
    }
    $75(1, 4096);
    wasm2js_trap();
   }
  }
  return 1052416;
 }
 
 function $39($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $84($0_1, 1050944, $1_1, $2_1) | 0;
 }
 
 function $40($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0;
  $10_1 = global$0 - 352 | 0;
  global$0 = $10_1;
  $2_1 = $10_1 + 12 | 0;
  $8_1 = (($0_1 >>> 16 & 255) >>> 0) % 7 | 0;
  $4_1 = $0_1 >>> 24 | 0;
  $6_1 = $4_1 >>> 0 >= 3 ? 3 : $4_1;
  $7_1 = $1_1 >>> 8 | 0;
  $17_1 = $1_1 >>> 16 | 0;
  $4_1 = global$0 - 80 | 0;
  global$0 = $4_1;
  $9_1 = (($0_1 >>> 8 & 255) >>> 0) % 7 | 0;
  $5_1 = HEAP32[($9_1 << 2) + 1051160 >> 2];
  $11_1 = (($0_1 & 255) >>> 0) % 7 | 0;
  $13_1 = HEAP32[($11_1 << 2) + 1051160 >> 2];
  block3 : {
   block2 : {
    block1 : {
     block : {
      $14_1 = $52(288, 4);
      if ($14_1) {
       $15_1 = $52(288, 4);
       if (!$15_1) {
        break block
       }
       $3_1 = 1;
       $12_1 = ($6_1 & 255) == 3;
       if (!$12_1) {
        $16_1 = 7;
        $3_1 = $52(7, 1);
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
       $4_1 = $52(128, 4);
       if (!$4_1) {
        break block2
       }
       $1_1 = $1_1 & 255;
       $1_1 = $1_1 >>> 0 >= 2 ? 2 : $1_1;
       $7_1 = $7_1 & 255;
       $7_1 = ($1_1 << 1) + (($7_1 >>> 0 >= 16 ? 16 : $7_1) >>> 1 | 0) | 0;
       HEAP8[$2_1 + 330 | 0] = $7_1 >>> 0 >= 8 ? 8 : $7_1;
       HEAP8[$2_1 + 329 | 0] = $1_1;
       HEAP8[$2_1 + 328 | 0] = $8_1;
       HEAP8[$2_1 + 326 | 0] = $6_1;
       HEAP8[$2_1 + 331 | 0] = 0;
       HEAP8[$2_1 + 322 | 0] = 0;
       HEAP32[$2_1 + 140 >> 2] = $13_1;
       HEAP32[$2_1 + 136 >> 2] = $13_1;
       HEAP32[$2_1 + 128 >> 2] = 0;
       HEAP32[$2_1 + 132 >> 2] = 0;
       HEAP32[$2_1 + 120 >> 2] = 1137836032;
       HEAP32[$2_1 + 124 >> 2] = 1133772800;
       $1_1 = $2_1 + 144 | 0;
       $99($1_1);
       HEAP8[$2_1 + 189 | 0] = 0;
       HEAP8[$2_1 + 190 | 0] = 0;
       HEAP8[$2_1 + 191 | 0] = 0;
       HEAP8[$2_1 + 192 | 0] = 0;
       HEAP8[$2_1 + 193 | 0] = 0;
       HEAP8[$2_1 + 194 | 0] = 0;
       HEAP8[$2_1 + 195 | 0] = 0;
       HEAP8[$2_1 + 196 | 0] = 0;
       HEAP8[$2_1 + 188 | 0] = 1;
       HEAP8[$2_1 + 195 | 0] = 0;
       HEAP8[$2_1 + 196 | 0] = 0;
       HEAP8[$2_1 + 197 | 0] = 0;
       HEAP8[$2_1 + 198 | 0] = 0;
       HEAP8[$2_1 + 199 | 0] = 0;
       HEAP8[$2_1 + 200 | 0] = 0;
       HEAP8[$2_1 + 201 | 0] = 0;
       HEAP8[$2_1 + 202 | 0] = 0;
       HEAP32[$2_1 + 204 >> 2] = 0;
       HEAP8[$2_1 + 203 | 0] = $11_1;
       HEAP8[$2_1 + 208 | 0] = 0;
       HEAP32[$2_1 + 232 >> 2] = $5_1;
       HEAP32[$2_1 + 228 >> 2] = $5_1;
       HEAP32[$2_1 + 220 >> 2] = 0;
       HEAP32[$2_1 + 224 >> 2] = 0;
       HEAP32[$2_1 + 212 >> 2] = 1143275520;
       HEAP32[$2_1 + 216 >> 2] = 1133772800;
       $99($2_1 + 236 | 0);
       HEAP8[$2_1 + 281 | 0] = 0;
       HEAP8[$2_1 + 282 | 0] = 0;
       HEAP8[$2_1 + 283 | 0] = 0;
       HEAP8[$2_1 + 284 | 0] = 0;
       HEAP8[$2_1 + 285 | 0] = 0;
       HEAP8[$2_1 + 286 | 0] = 0;
       HEAP8[$2_1 + 287 | 0] = 0;
       HEAP8[$2_1 + 288 | 0] = 0;
       HEAP8[$2_1 + 280 | 0] = 255;
       HEAP8[$2_1 + 287 | 0] = 0;
       HEAP8[$2_1 + 288 | 0] = 0;
       HEAP8[$2_1 + 289 | 0] = 0;
       HEAP8[$2_1 + 290 | 0] = 0;
       HEAP8[$2_1 + 291 | 0] = 0;
       HEAP8[$2_1 + 292 | 0] = 0;
       HEAP8[$2_1 + 293 | 0] = 0;
       HEAP8[$2_1 + 294 | 0] = 0;
       HEAP32[$2_1 + 296 >> 2] = 0;
       HEAP8[$2_1 + 295 | 0] = $9_1;
       HEAP8[$2_1 + 300 | 0] = 0;
       HEAP8[$2_1 + 327 | 0] = $12_1;
       HEAP32[$2_1 + 20 >> 2] = 0;
       HEAP32[$2_1 + 16 >> 2] = $15_1;
       HEAP32[$2_1 + 8 >> 2] = 0;
       HEAP32[$2_1 + 12 >> 2] = 24;
       HEAP32[$2_1 + 4 >> 2] = $14_1;
       HEAP32[$2_1 >> 2] = 8;
       HEAP8[$2_1 + 332 | 0] = 1;
       HEAP16[$2_1 + 320 >> 1] = $12_1 ? 0 : 112;
       HEAP8[$2_1 + 325 | 0] = 0;
       HEAP32[$2_1 + 304 >> 2] = 5940;
       HEAP32[$2_1 + 308 >> 2] = 0;
       HEAP8[$2_1 + 337 | 0] = 0;
       HEAP8[$2_1 + 333 | 0] = 0;
       HEAP8[$2_1 + 334 | 0] = 0;
       HEAP8[$2_1 + 335 | 0] = 0;
       HEAP8[$2_1 + 336 | 0] = 0;
       HEAP8[$2_1 + 338 | 0] = 255;
       HEAP32[$2_1 + 32 >> 2] = $16_1;
       HEAP32[$2_1 + 28 >> 2] = $3_1;
       HEAP32[$2_1 + 24 >> 2] = $16_1;
       HEAP32[$2_1 + 312 >> 2] = 0;
       HEAP16[$2_1 + 76 >> 1] = 20;
       $3_1 = HEAP32[$0_1 + 52 >> 2];
       $5_1 = HEAP32[$0_1 + 48 >> 2];
       HEAP32[$2_1 + 48 >> 2] = $5_1;
       HEAP32[$2_1 + 52 >> 2] = $3_1;
       $3_1 = HEAP32[$0_1 + 60 >> 2];
       $5_1 = HEAP32[$0_1 + 56 >> 2];
       HEAP32[$2_1 + 56 >> 2] = $5_1;
       HEAP32[$2_1 + 60 >> 2] = $3_1;
       $3_1 = HEAP32[$0_1 + 68 >> 2];
       $5_1 = HEAP32[$0_1 + 64 >> 2];
       HEAP32[$2_1 + 64 >> 2] = $5_1;
       HEAP32[$2_1 + 68 >> 2] = $3_1;
       HEAP32[$2_1 + 72 >> 2] = HEAP32[$0_1 + 72 >> 2];
       $3_1 = HEAP32[$0_1 + 40 >> 2];
       HEAP16[$2_1 + 78 >> 1] = $3_1;
       HEAP16[$2_1 + 80 >> 1] = $3_1 >>> 16;
       HEAP16[$2_1 + 82 >> 1] = HEAPU16[$0_1 + 44 >> 1];
       $3_1 = Math_imul($17_1, -1640531535) ^ (($9_1 << 4 & 240 | ($11_1 & 143) << 8 | -1046122495) ^ $8_1);
       HEAP32[$2_1 + 316 >> 2] = $3_1 >>> 0 <= 1 ? 1 : $3_1;
       HEAP16[$2_1 + 112 >> 1] = 20;
       HEAP32[$2_1 + 44 >> 2] = 0;
       HEAP32[$2_1 + 40 >> 2] = $4_1;
       HEAP32[$2_1 + 36 >> 2] = 16;
       HEAP32[$2_1 + 108 >> 2] = HEAP32[$0_1 + 32 >> 2];
       $4_1 = HEAP32[$0_1 + 28 >> 2];
       $3_1 = HEAP32[$0_1 + 24 >> 2];
       HEAP32[$2_1 + 100 >> 2] = $3_1;
       HEAP32[$2_1 + 104 >> 2] = $4_1;
       $4_1 = HEAP32[$0_1 + 20 >> 2];
       $3_1 = HEAP32[$0_1 + 16 >> 2];
       HEAP32[$2_1 + 92 >> 2] = $3_1;
       HEAP32[$2_1 + 96 >> 2] = $4_1;
       $4_1 = HEAP32[$0_1 + 12 >> 2];
       $3_1 = HEAP32[$0_1 + 8 >> 2];
       HEAP32[$2_1 + 84 >> 2] = $3_1;
       HEAP32[$2_1 + 88 >> 2] = $4_1;
       $4_1 = HEAP32[$0_1 >> 2];
       HEAP16[$2_1 + 114 >> 1] = $4_1;
       HEAP16[$2_1 + 116 >> 1] = $4_1 >>> 16;
       HEAP16[$2_1 + 118 >> 1] = HEAPU16[$0_1 + 4 >> 1];
       if (($6_1 & 255) == 3) {
        HEAP32[$1_1 >> 2] = 100
       }
       global$0 = $0_1 + 80 | 0;
       break block3;
      }
      $75(4, 288);
      wasm2js_trap();
     }
     $75(4, 288);
     wasm2js_trap();
    }
    $75(1, 7);
    wasm2js_trap();
   }
   $75(4, 128);
   wasm2js_trap();
  }
  $3_1 = 0;
  $0_1 = 0;
  block6 : {
   $4_1 = FUNCTION_TABLE[HEAP32[262375]](0) | 0;
   if ($4_1) {
    if (!HEAP32[$4_1 >> 2]) {
     HEAP32[$4_1 >> 2] = -1;
     $8_1 = $4_1 + 4 | 0;
     $6_1 = HEAP32[$4_1 + 12 >> 2];
     $9_1 = Math_imul($6_1, 340);
     $1_1 = HEAP32[$4_1 + 8 >> 2];
     block5 : {
      block4 : {
       while (1) {
        if (($3_1 | 0) == ($9_1 | 0)) {
         break block4
        }
        $5_1 = $1_1 + $3_1 | 0;
        $3_1 = $3_1 + 340 | 0;
        $0_1 = $0_1 + 1 | 0;
        if (HEAP32[$5_1 >> 2] != -1) {
         continue
        }
        break;
       };
       $98(($1_1 + $3_1 | 0) - 340 | 0, $2_1, 340);
       break block5;
      }
      $3_1 = HEAP32[$8_1 >> 2];
      if (($3_1 | 0) == ($6_1 | 0)) {
       $0_1 = global$0 - 16 | 0;
       global$0 = $0_1;
       $7($0_1 + 8 | 0, $8_1, $3_1, 1, 4, 340);
       $1_1 = HEAP32[$0_1 + 8 >> 2];
       if (($1_1 | 0) != -1) {
        $75($1_1, HEAP32[$0_1 + 12 >> 2]);
        wasm2js_trap();
       }
       global$0 = $0_1 + 16 | 0;
       $1_1 = HEAP32[$4_1 + 8 >> 2];
      }
      $98(Math_imul($6_1, 340) + $1_1 | 0, $2_1, 340);
      $0_1 = $6_1 + 1 | 0;
      HEAP32[$4_1 + 12 >> 2] = $0_1;
     }
     HEAP32[$4_1 >> 2] = HEAP32[$4_1 >> 2] + 1;
     break block6;
    }
    $91(1049436);
    wasm2js_trap();
   }
   $0($2_1);
   $59();
   wasm2js_trap();
  }
  global$0 = $10_1 + 352 | 0;
  return $0_1 | 0;
 }
 
 function $41($0_1) {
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
       $1_1 = HEAP32[$0_1 + 8 >> 2] + Math_imul($1_1, 340) | 0;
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
     $91(1049356);
     wasm2js_trap();
    }
    $59();
    wasm2js_trap();
   }
  }
  global$0 = $2_1 + 16 | 0;
 }
 
 function $42() {
  var $0_1 = 0;
  block : {
   $0_1 = FUNCTION_TABLE[HEAP32[262375]](0) | 0;
   if ($0_1) {
    if (HEAPU32[$0_1 >> 2] < 2147483647) {
     break block
    }
    $93(1049372);
    wasm2js_trap();
   }
   $59();
   wasm2js_trap();
  }
  return HEAP32[$0_1 + 20 >> 2];
 }
 
 function $43($0_1, $1_1) {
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
       $2_1 = HEAP32[$0_1 + 8 >> 2] + Math_imul($2_1, 340) | 0;
       if (HEAP32[$2_1 >> 2] == -1) {
        break block
       }
       $1_1 = HEAP32[$4_1 >> 2];
       HEAP8[$2_1 + 331 | 0] = $1_1 >>> 0 >= 4 ? 4 : $1_1;
       $1_1 = HEAP32[$0_1 >> 2] + 1 | 0;
      }
      HEAP32[$0_1 >> 2] = $1_1;
      break block1;
     }
     $91(1049404);
     wasm2js_trap();
    }
    $59();
    wasm2js_trap();
   }
  }
  global$0 = $3_1 + 16 | 0;
 }
 
 function $44($0_1, $1_1) {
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
        $0_1 = HEAP32[$3_1 + 8 >> 2] + Math_imul($0_1, 340) | 0;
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
      $91(1049452);
      wasm2js_trap();
     }
     HEAP32[$2_1 + 8 >> 2] = 1;
     HEAP32[$2_1 + 12 >> 2] = $5_1;
     HEAP32[$2_1 + 24 >> 2] = $2_1 + 12;
     HEAP32[$2_1 + 28 >> 2] = 2;
     HEAP32[$2_1 + 16 >> 2] = $2_1 + 8;
     HEAP32[$2_1 + 20 >> 2] = 2;
     $82(1048645, $2_1 + 16 | 0, 1049468);
     wasm2js_trap();
    }
    $59();
    wasm2js_trap();
   }
  }
  global$0 = $4_1 + 16 | 0;
 }
 
 function $45($0_1) {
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
         $1_1 = HEAP32[$0_1 + 8 >> 2] + Math_imul($1_1, 340) | 0;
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
        $1_1 = $52(2, 1);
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
      $93(1049388);
      wasm2js_trap();
     }
     $75(1, 2);
     wasm2js_trap();
    }
    $59();
    wasm2js_trap();
   }
   $0_1 = $3(HEAP32[$2_1 + 8 >> 2], HEAP32[$2_1 + 12 >> 2]);
   $4($4_1, 1, 1);
  }
  global$0 = $2_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $46($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0, $4_1 = 0, $5_1 = Math_fround(0), $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = Math_fround(0), $16_1 = 0, $17_1 = 0, $18_1 = Math_fround(0), $19_1 = 0, $20_1 = Math_fround(0), $21_1 = 0, $22_1 = 0, $23_1 = 0, $24_1 = 0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28_1 = 0, $29_1 = 0, $30_1 = 0, $31_1 = 0, $32_1 = 0, $33_1 = 0, $34_1 = 0, $35_1 = 0, $36_1 = 0, $37_1 = 0, $38_1 = 0, $39_1 = Math_fround(0), $40_1 = 0, $41_1 = Math_fround(0), $42_1 = 0, $43_1 = 0, $44_1 = 0, $45_1 = 0, $46_1 = 0, $47_1 = 0, $48_1 = 0, $49_1 = 0, $50_1 = Math_fround(0), $51_1 = 0, $52_1 = 0, $53_1 = 0, $54_1 = 0, $55_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $22_1 = global$0 - 48 | 0;
  global$0 = $22_1;
  HEAP32[$22_1 + 8 >> 2] = $1_1;
  HEAP32[$22_1 + 4 >> 2] = $0_1;
  HEAP32[$22_1 + 12 >> 2] = $2_1;
  block : {
   if (!$0_1) {
    $0_1 = $3(1049352, 2);
    break block;
   }
   HEAP32[$22_1 + 40 >> 2] = $22_1 + 12;
   HEAP32[$22_1 + 36 >> 2] = $22_1 + 8;
   HEAP32[$22_1 + 32 >> 2] = $22_1 + 47;
   HEAP32[$22_1 + 28 >> 2] = $22_1 + 4;
   $43_1 = $22_1 + 16 | 0;
   $0_1 = $22_1 + 28 | 0;
   $34_1 = global$0 - 16 | 0;
   global$0 = $34_1;
   block169 : {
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
          $3_1 = HEAP32[$31_1 + 8 >> 2] + Math_imul($1_1, 340) | 0;
          if (HEAP32[$3_1 >> 2] != -1) {
           break block2
          }
         }
         $0_1 = 2;
         $1_1 = $52(2, 1);
         if (!$1_1) {
          break block3
         }
         HEAP8[$1_1 | 0] = 123;
         HEAP8[$1_1 + 1 | 0] = 125;
         HEAP32[$31_1 >> 2] = HEAP32[$31_1 >> 2] + 1;
         HEAP32[$34_1 + 12 >> 2] = 2;
         HEAP32[$34_1 + 8 >> 2] = $1_1;
         break block4;
        }
        $6_1 = HEAP32[HEAP32[$0_1 + 8 >> 2] >> 2];
        $12_1 = ($6_1 | 0) != -1;
        $9_1 = HEAP32[HEAP32[$0_1 + 12 >> 2] >> 2];
        $13_1 = ($9_1 | 0) != -1;
        $2_1 = global$0 - 400 | 0;
        global$0 = $2_1;
        HEAP32[$3_1 + 44 >> 2] = 0;
        HEAP32[$3_1 + 308 >> 2] = HEAP32[$3_1 + 308 >> 2] + 1;
        $0_1 = HEAPU8[$3_1 + 335 | 0];
        HEAP8[$3_1 + 335 | 0] = $0_1 - (($0_1 | 0) != 0);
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
          $19_1 = HEAP32[$8_1 + 4 >> 2];
          $4_1 = $19_1 + 21 | 0;
          while (1) {
           if (!HEAPU8[$4_1 - 12 | 0]) {
            if ($1_1 >>> 0 > $0_1 + 1 >>> 0) {
             $7_1 = $1_1 + ($0_1 ^ -1) | 0;
             while (1) {
              if (HEAPU8[$4_1 | 0]) {
               $1_1 = $19_1 + Math_imul($0_1, 12) | 0;
               $10_1 = $4_1 - 9 | 0;
               HEAP32[$1_1 + 8 >> 2] = HEAP32[$10_1 + 8 >> 2];
               $11_1 = HEAP32[$10_1 + 4 >> 2];
               HEAP32[$1_1 >> 2] = HEAP32[$10_1 >> 2];
               HEAP32[$1_1 + 4 >> 2] = $11_1;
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
        $19_1 = $2_1 + 16 | 4;
        $0_1 = 197;
        while (1) {
         $4_1 = $0_1 + $3_1 | 0;
         $1_1 = HEAPU8[$4_1 | 0];
         HEAP8[$4_1 | 0] = $1_1 - (($1_1 | 0) != 0);
         $0_1 = $0_1 + 92 | 0;
         if (($0_1 | 0) != 381) {
          continue
         }
         break;
        };
        HEAP32[$2_1 + 12 >> 2] = $9_1;
        HEAP32[$2_1 + 8 >> 2] = $13_1;
        HEAP32[$2_1 + 4 >> 2] = $6_1;
        HEAP32[$2_1 >> 2] = $12_1;
        $0_1 = $2_1;
        $7_1 = 1;
        while (1) {
         if (HEAP32[$0_1 >> 2] == 1) {
          $8($3_1, $27_1, HEAP32[$0_1 + 4 >> 2])
         }
         $27_1 = 1;
         $1_1 = $7_1 & 1;
         $7_1 = 0;
         $0_1 = $8_1;
         if ($1_1) {
          continue
         }
         break;
        };
        block168 : {
         block167 : {
          block10 : {
           block11 : {
            block14 : {
             block8 : {
              block6 : {
               $0_1 = HEAPU8[$3_1 + 336 | 0];
               if (!$0_1) {
                block12 : {
                 block7 : {
                  block9 : {
                   $0_1 = HEAPU8[$3_1 + 333 | 0];
                   if (!$0_1) {
                    $24_1 = $3_1 + 120 | 0;
                    switch (HEAPU8[$3_1 + 327 | 0] - 1 | 0) {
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
                   HEAP8[$3_1 + 333 | 0] = $0_1 - 1;
                   break block10;
                  }
                  $0_1 = HEAPU16[$3_1 + 320 >> 1];
                  $1_1 = HEAPU8[$3_1 + 332 | 0];
                  if (($1_1 | 0) != 1) {
                   break block11
                  }
                  if (($0_1 & 65535) == ((($1_1 | 0) == 1 ? 111 : 95) | 0)) {
                   break block12
                  }
                  break block11;
                 }
                 $0_1 = HEAPU8[$3_1 + 334 | 0];
                 block13 : {
                  if ($0_1) {
                   $0_1 = $0_1 - 1 | 0;
                   HEAP8[$3_1 + 334 | 0] = $0_1;
                   if ((($0_1 & 255) >>> 0) % 3 | 0) {
                    break block13
                   }
                  }
                  $27($3_1, 0);
                  $27($3_1, 1);
                  $23($3_1);
                 }
                 if (HEAPU16[$3_1 + 320 >> 1] != 62) {
                  break block14
                 }
                 $10_1 = 1;
                 while (1) {
                  $0_1 = Math_imul($7_1, 92) + $24_1 | 0;
                  block15 : {
                   if (HEAP32[$0_1 + 16 >> 2] <= 0) {
                    break block15
                   }
                   if (HEAPU8[$0_1 + 82 | 0] == 14) {
                    break block15
                   }
                   $1_1 = HEAPU8[$3_1 + 294 | 0] != 14;
                   if (((HEAPU8[$3_1 + 202 | 0] == 14 ? ($1_1 ? 1 : -1) : $1_1 ? -1 : 0) & 255) != ($7_1 & 255)) {
                    break block15
                   }
                   HEAP16[$0_1 + 84 >> 1] = 0;
                   HEAP8[$0_1 + 69 | 0] = 0;
                   HEAP32[$0_1 + 44 >> 2] = 0;
                   HEAP8[$0_1 + 82 | 0] = 13;
                   HEAP8[$0_1 + 72 | 0] = 0;
                   HEAP32[$0_1 + 28 >> 2] = HEAP32[$0_1 + 28 >> 2] + 1;
                  }
                  $7_1 = 1;
                  $0_1 = $10_1 & 1;
                  $10_1 = 0;
                  if ($0_1) {
                   continue
                  }
                  break;
                 };
                 break block14;
                }
                $11($3_1, 1049868, 10);
                $0_1 = HEAPU16[$3_1 + 320 >> 1];
                break block11;
               }
               HEAP8[$3_1 + 336 | 0] = $0_1 - 1;
               break block10;
              }
              HEAP32[$2_1 + 16 >> 2] = 0;
              HEAP32[$2_1 + 20 >> 2] = 0;
              $52_1 = $3_1 + 48 | 0;
              $35_1 = $2_1 + 377 | 0;
              $36_1 = $2_1 + 393 | 0;
              $47_1 = $2_1 + 270 | 0;
              $48_1 = $2_1 + 178 | 0;
              $4_1 = $2_1 + 208 | 0;
              $10_1 = $2_1 + 16 | 0;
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
                      $0_1 = HEAPU8[$3_1 + 326 | 0];
                      if (($0_1 | 0) == 3) {
                       $1_1 = HEAPU8[$3_1 + 331 | 0];
                       if (($1_1 | 0) != 4) {
                        break block17
                       }
                      }
                      if (HEAPU8[$3_1 + 322 | 0] == 1) {
                       HEAP8[$2_1 + 208 | 0] = HEAPU8[$3_1 + 323 | 0];
                       HEAP8[$2_1 + 116 | 0] = HEAPU8[$3_1 + 324 | 0];
                       $12_1 = HEAPU8[$4_1 | 0];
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
                       $0_1 = HEAPU32[$3_1 + 308 >> 2] % 70 >>> 0 < 2 ? 4 : 0;
                       break block24;
                      case 2:
                       break block23;
                      default:
                       break block24;
                      };
                     }
                     $5_1 = HEAPF32[Math_imul($7_1, 92) + $24_1 >> 2];
                     $6_1 = Math_imul($7_1 ^ 1, 92) + $24_1 | 0;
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
                     $15_1 = HEAPF32[$6_1 >> 2];
                     $0_1 = HEAPU8[$6_1 + 82 | 0];
                     block27 : {
                      if (!(1 << $0_1 & 1017728 ? $0_1 >>> 0 <= 19 : 0)) {
                       if ($1_1) {
                        break block27
                       }
                       break block28;
                      }
                      if ((Math_fround(Math_abs(Math_fround($15_1 - $5_1))) < Math_fround(170.0) ^ -1) & ($1_1 ^ 1)) {
                       break block28
                      }
                     }
                     $0_1 = (($28($6_1) & 255) != 2 ? 8 : 0) | ($5_1 <= $15_1 ? 1 : 2);
                     break block24;
                    }
                    $4_1 = HEAPU8[(Math_imul($7_1, 92) + $3_1 | 0) + 203 | 0] == 5;
                    break block20;
                   }
                   $0_1 = 0;
                   break block24;
                  }
                  $0_1 = HEAPU8[$3_1 + 330 | 0] + $4_1 | 0;
                  $12_1 = $0_1 >>> 0 >= 8 ? 8 : $0_1;
                 }
                 $21_1 = $7_1 ^ 1;
                 HEAP32[$2_1 + 112 >> 2] = $21_1;
                 $0_1 = Math_imul($7_1, 92) + $24_1 | 0;
                 $23_1 = HEAP32[$0_1 + 32 >> 2];
                 $25_1 = HEAP32[$0_1 + 36 >> 2];
                 $32_1 = HEAP32[$0_1 + 40 >> 2];
                 $6_1 = HEAPU16[$0_1 + 58 >> 1] | HEAPU16[$0_1 + 60 >> 1] << 16;
                 $9_1 = HEAPU16[$0_1 + 50 >> 1] | HEAPU16[$0_1 + 52 >> 1] << 16;
                 $13_1 = HEAPU16[$0_1 + 54 >> 1];
                 $26_1 = HEAPU16[$0_1 + 56 >> 1];
                 $44_1 = HEAPU16[$0_1 + 48 >> 1];
                 $11_1 = HEAPU8[$0_1 + 87 | 0] | HEAPU8[$0_1 + 88 | 0] << 8;
                 $17_1 = HEAPU16[$0_1 + 74 >> 1] | HEAPU16[$0_1 + 76 >> 1] << 16;
                 $16_1 = HEAPU16[$0_1 + 70 >> 1] | HEAPU16[$0_1 + 72 >> 1] << 16;
                 $14_1 = HEAPU8[$0_1 + 86 | 0];
                 $4_1 = HEAP32[$0_1 + 28 >> 2];
                 $45_1 = HEAPU16[$0_1 + 68 >> 1];
                 $37_1 = HEAPU8[$0_1 + 84 | 0];
                 $46_1 = HEAPU8[$0_1 + 85 | 0];
                 $38_1 = HEAP32[$0_1 + 44 >> 2];
                 $30_1 = HEAP32[$0_1 + 16 >> 2];
                 $40_1 = HEAP32[$0_1 + 20 >> 2];
                 $29_1 = HEAP32[$0_1 + 24 >> 2];
                 $1_1 = HEAPU8[$0_1 + 82 | 0];
                 $5_1 = HEAPF32[$0_1 >> 2];
                 $18_1 = HEAPF32[$0_1 + 4 >> 2];
                 $15_1 = HEAPF32[$0_1 + 8 >> 2];
                 $20_1 = HEAPF32[$0_1 + 12 >> 2];
                 $28_1 = HEAPU8[$0_1 + 83 | 0];
                 HEAP16[$48_1 + 4 >> 1] = HEAPU16[$0_1 + 66 >> 1];
                 $33_1 = HEAPU16[$0_1 + 62 >> 1] | HEAPU16[$0_1 + 64 >> 1] << 16;
                 HEAP16[$48_1 >> 1] = $33_1;
                 HEAP16[$48_1 + 2 >> 1] = $33_1 >>> 16;
                 HEAP8[$2_1 + 199 | 0] = $28_1;
                 HEAPF32[$2_1 + 128 >> 2] = $20_1;
                 HEAPF32[$2_1 + 124 >> 2] = $15_1;
                 HEAPF32[$2_1 + 120 >> 2] = $18_1;
                 HEAPF32[$2_1 + 116 >> 2] = $5_1;
                 HEAP8[$2_1 + 198 | 0] = $1_1;
                 HEAP32[$2_1 + 140 >> 2] = $29_1;
                 HEAP32[$2_1 + 132 >> 2] = $30_1;
                 HEAP32[$2_1 + 136 >> 2] = $40_1;
                 HEAP32[$2_1 + 160 >> 2] = $38_1;
                 HEAP8[$2_1 + 201 | 0] = $46_1;
                 HEAP8[$2_1 + 200 | 0] = $37_1;
                 HEAP16[$2_1 + 184 >> 1] = $45_1;
                 HEAP32[$2_1 + 144 >> 2] = $4_1;
                 $0_1 = HEAPU16[$0_1 + 78 >> 1] | HEAPU16[$0_1 + 80 >> 1] << 16;
                 HEAP8[$2_1 + 202 | 0] = $14_1;
                 HEAP16[$2_1 + 186 >> 1] = $16_1;
                 HEAP16[$2_1 + 188 >> 1] = $16_1 >>> 16;
                 HEAP16[$2_1 + 190 >> 1] = $17_1;
                 HEAP16[$2_1 + 192 >> 1] = $17_1 >>> 16;
                 HEAP8[$2_1 + 203 | 0] = $11_1;
                 HEAP8[$2_1 + 204 | 0] = $11_1 >>> 8;
                 HEAP16[$2_1 + 164 >> 1] = $44_1;
                 HEAP16[$2_1 + 172 >> 1] = $26_1;
                 HEAP16[$2_1 + 170 >> 1] = $13_1;
                 HEAP16[$2_1 + 166 >> 1] = $9_1;
                 HEAP16[$2_1 + 168 >> 1] = $9_1 >>> 16;
                 HEAP16[$2_1 + 174 >> 1] = $6_1;
                 HEAP16[$2_1 + 176 >> 1] = $6_1 >>> 16;
                 HEAP32[$2_1 + 156 >> 2] = $32_1;
                 HEAP32[$2_1 + 148 >> 2] = $23_1;
                 HEAP32[$2_1 + 152 >> 2] = $25_1;
                 HEAP16[$2_1 + 194 >> 1] = $0_1;
                 HEAP16[$2_1 + 196 >> 1] = $0_1 >>> 16;
                 $0_1 = Math_imul($21_1, 92) + $24_1 | 0;
                 $16_1 = HEAP32[$0_1 + 40 >> 2];
                 $21_1 = HEAPU8[$0_1 + 88 | 0];
                 $26_1 = HEAP32[$0_1 + 32 >> 2];
                 $38_1 = HEAP32[$0_1 + 36 >> 2];
                 $6_1 = HEAPU16[$0_1 + 58 >> 1] | HEAPU16[$0_1 + 60 >> 1] << 16;
                 $30_1 = HEAPU16[$0_1 + 56 >> 1];
                 $40_1 = HEAP32[$0_1 + 52 >> 2];
                 $29_1 = HEAPU16[$0_1 + 50 >> 1];
                 $44_1 = HEAPU16[$0_1 + 48 >> 1];
                 $33_1 = HEAPU16[$0_1 + 86 >> 1];
                 $9_1 = HEAPU16[$0_1 + 74 >> 1] | HEAPU16[$0_1 + 76 >> 1] << 16;
                 $17_1 = HEAPU16[$0_1 + 70 >> 1] | HEAPU16[$0_1 + 72 >> 1] << 16;
                 $25_1 = HEAP32[$0_1 + 28 >> 2];
                 $42_1 = HEAPU16[$0_1 + 68 >> 1];
                 $49_1 = HEAPU8[$0_1 + 84 | 0];
                 $45_1 = HEAPU8[$0_1 + 85 | 0];
                 $23_1 = HEAPU16[$0_1 + 44 >> 1];
                 $46_1 = HEAPU16[$0_1 + 46 >> 1];
                 $53_1 = HEAP32[$0_1 + 16 >> 2];
                 $54_1 = HEAP32[$0_1 + 20 >> 2];
                 $55_1 = HEAP32[$0_1 + 24 >> 2];
                 $11_1 = HEAPU8[$0_1 + 82 | 0];
                 $39_1 = HEAPF32[$0_1 >> 2];
                 $50_1 = HEAPF32[$0_1 + 4 >> 2];
                 $41_1 = HEAPF32[$0_1 + 8 >> 2];
                 $15_1 = HEAPF32[$0_1 + 12 >> 2];
                 $32_1 = HEAPU8[$0_1 + 83 | 0];
                 HEAP16[$47_1 + 4 >> 1] = HEAPU16[$0_1 + 66 >> 1];
                 $51_1 = HEAPU16[$0_1 + 62 >> 1] | HEAPU16[$0_1 + 64 >> 1] << 16;
                 HEAP16[$47_1 >> 1] = $51_1;
                 HEAP16[$47_1 + 2 >> 1] = $51_1 >>> 16;
                 HEAP8[$2_1 + 291 | 0] = $32_1;
                 HEAPF32[$2_1 + 220 >> 2] = $15_1;
                 HEAPF32[$2_1 + 216 >> 2] = $41_1;
                 HEAPF32[$2_1 + 212 >> 2] = $50_1;
                 HEAPF32[$2_1 + 208 >> 2] = $39_1;
                 HEAP8[$2_1 + 290 | 0] = $11_1;
                 HEAP32[$2_1 + 232 >> 2] = $55_1;
                 HEAP32[$2_1 + 224 >> 2] = $53_1;
                 HEAP32[$2_1 + 228 >> 2] = $54_1;
                 HEAP16[$2_1 + 254 >> 1] = $46_1;
                 HEAP16[$2_1 + 252 >> 1] = $23_1;
                 HEAP8[$2_1 + 293 | 0] = $45_1;
                 HEAP8[$2_1 + 292 | 0] = $49_1;
                 HEAP16[$2_1 + 276 >> 1] = $42_1;
                 HEAP32[$2_1 + 236 >> 2] = $25_1;
                 $0_1 = HEAPU16[$0_1 + 78 >> 1] | HEAPU16[$0_1 + 80 >> 1] << 16;
                 HEAP16[$2_1 + 278 >> 1] = $17_1;
                 HEAP16[$2_1 + 280 >> 1] = $17_1 >>> 16;
                 HEAP16[$2_1 + 282 >> 1] = $9_1;
                 HEAP16[$2_1 + 284 >> 1] = $9_1 >>> 16;
                 HEAP16[$2_1 + 294 >> 1] = $33_1;
                 HEAP16[$2_1 + 256 >> 1] = $44_1;
                 HEAP16[$2_1 + 258 >> 1] = $29_1;
                 HEAP32[$2_1 + 260 >> 2] = $40_1;
                 HEAP16[$2_1 + 264 >> 1] = $30_1;
                 HEAP16[$2_1 + 266 >> 1] = $6_1;
                 HEAP16[$2_1 + 268 >> 1] = $6_1 >>> 16;
                 HEAP32[$2_1 + 240 >> 2] = $26_1;
                 HEAP32[$2_1 + 244 >> 2] = $38_1;
                 HEAP8[$2_1 + 296 | 0] = $21_1;
                 HEAP32[$2_1 + 248 >> 2] = $16_1;
                 HEAP16[$2_1 + 286 >> 1] = $0_1;
                 HEAP16[$2_1 + 288 >> 1] = $0_1 >>> 16;
                 $17_1 = $52_1 + Math_imul($7_1, 36) | 0;
                 $98($2_1 + 300 | 0, $17_1, 36);
                 $0_1 = HEAP32[$3_1 + 316 >> 2];
                 $0_1 = $0_1 << 13 ^ $0_1;
                 $0_1 = $0_1 >>> 17 ^ $0_1;
                 $0_1 = $0_1 << 5 ^ $0_1;
                 $6_1 = $0_1 << 13 ^ $0_1;
                 $6_1 = $6_1 >>> 17 ^ $6_1;
                 $6_1 = $6_1 << 5 ^ $6_1;
                 HEAP32[$3_1 + 316 >> 2] = $6_1;
                 $26_1 = HEAPU16[$2_1 + 328 >> 1];
                 HEAP16[$2_1 + 328 >> 1] = $26_1 - (($26_1 | 0) != 0);
                 $9_1 = HEAPU16[$2_1 + 332 >> 1];
                 $21_1 = $9_1 - (($9_1 | 0) != 0) | 0;
                 HEAP16[$2_1 + 332 >> 1] = $21_1;
                 $9_1 = HEAPU16[$2_1 + 330 >> 1];
                 $38_1 = $9_1 - (($9_1 | 0) != 0) | 0;
                 HEAP16[$2_1 + 330 >> 1] = $38_1;
                 $9_1 = ($6_1 >>> 8 >>> 0) % 100 | 0;
                 $16_1 = ($0_1 >>> 8 >>> 0) % 100 | 0;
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
                           if (($1_1 | 0) != 21) {
                            $5_1 = Math_fround($39_1 - $5_1);
                            $30_1 = $5_1 >= Math_fround(0.0);
                            $6_1 = $30_1 ? 1 : 2;
                            if ($1_1 >>> 0 >= 4) {
                             if (($1_1 | 0) == 5) {
                              break block29
                             }
                             $0_1 = 0;
                             if (!($37_1 & 1)) {
                              break block30
                             }
                             if (HEAP32[$2_1 + 324 >> 2] == ($4_1 | 0)) {
                              break block30
                             }
                             HEAP32[$2_1 + 324 >> 2] = $4_1;
                             if ($12_1 >>> 0 > 8) {
                              break block31
                             }
                             if ($16_1 >>> 0 >= HEAPU32[($12_1 << 2) + 1049504 >> 2]) {
                              break block30
                             }
                             $1_1 = 0;
                             $0_1 = $2_1 + 116 | 0;
                             $4_1 = HEAPU8[$0_1 + 85 | 0];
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
                                        $6_1 = HEAPU8[$0_1 + 82 | 0];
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
                                      if (HEAPU16[$0_1 + 56 >> 1]) {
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
                                          $4_1 = HEAPU8[$0_1 + 82 | 0];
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
                                        $4_1 = HEAPU8[$0_1 + 82 | 0];
                                        if (($12_1 << 3) + 25 >>> 0 > $9_1 >>> 0) {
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
                                       if (HEAPU16[$0_1 + 56 >> 1]) {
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
                                     if (!HEAPU16[$0_1 + 56 >> 1]) {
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
                                  if (HEAPU8[$0_1 + 70 | 0] < 2) {
                                   break block45
                                  }
                                  break block44;
                                 }
                                 $0_1 = HEAPU8[$0_1 + 83 | 0] >= 4 ? 64 : ($9_1 >>> 0) % 5 >>> 0 < 2 ? 72 : 64;
                                 break block43;
                                }
                                if ($9_1 >>> 0 > 44) {
                                 break block44
                                }
                                if (HEAPU8[$0_1 + 70 | 0] >= 2) {
                                 break block44
                                }
                               }
                               $0_1 = ($9_1 >>> 0) % 3 | 0 ? 16 : 24;
                               break block43;
                              }
                              $0_1 = $9_1 >>> 0 < 85 ? 32 : $12_1 >>> 0 < 2 ? 32 : 40;
                             }
                             break block30;
                            }
                            $5_1 = Math_fround(Math_abs($5_1));
                            $40_1 = $28_1 << 2;
                            $39_1 = HEAPF32[$40_1 + 1051104 >> 2];
                            block48 : {
                             block46 : {
                              if (($1_1 | 0) != 3) {
                               if ($5_1 < Math_fround(150.0)) {
                                break block46
                               }
                               if (!($5_1 < Math_fround(260.0))) {
                                break block47
                               }
                               if (($11_1 | 0) != 10) {
                                break block47
                               }
                               break block48;
                              }
                              $0_1 = 0;
                              block49 : {
                               if (!($20_1 > Math_fround(1.0))) {
                                break block49
                               }
                               if (!(HEAP8[$2_1 + 335 | 0] & 1)) {
                                break block49
                               }
                               if ($14_1 & 1) {
                                break block49
                               }
                               if (!($18_1 > Math_fround(204.0))) {
                                break block49
                               }
                               if (!(Math_fround($39_1 + Math_fround(24.0)) > $5_1)) {
                                break block49
                               }
                               HEAP8[$2_1 + 335 | 0] = 0;
                               $0_1 = $16_1 >>> 0 < 65 ? 32 : 16;
                              }
                              $98($17_1, $2_1 + 300 | 0, 36);
                              break block50;
                             }
                             if ($11_1 >>> 0 > 19) {
                              break block47
                             }
                             if (!(1 << $11_1 & 1017728)) {
                              break block47
                             }
                            }
                            if (HEAP32[$2_1 + 308 >> 2] == ($25_1 | 0)) {
                             break block47
                            }
                            if ($12_1 >>> 0 > 8) {
                             break block51
                            }
                            if (HEAPU16[($12_1 << 1) + 1049556 >> 1] >>> 1 >>> 0 > $23_1 >>> 0) {
                             break block47
                            }
                            HEAP32[$2_1 + 308 >> 2] = $25_1;
                            $0_1 = $20($32_1, $11_1) & 65535;
                            if ($0_1 >>> 0 <= $23_1 >>> 0) {
                             break block47
                            }
                            $1_1 = $0_1 - $23_1 | 0;
                            $0_1 = $0_1 >>> 0 >= $1_1 >>> 0 ? $1_1 : 0;
                            $1_1 = $12_1 << 2;
                            $4_1 = HEAP32[$1_1 + 1049592 >> 2];
                            if ($4_1 >>> 0 > $16_1 >>> 0) {
                             break block52
                            }
                            if (($0_1 & 65535) >>> 0 >= 12) {
                             break block47
                            }
                            if ($13_1) {
                             break block47
                            }
                            if ($16_1 >>> 0 >= $4_1 + HEAP32[$1_1 + 1049628 >> 2] >>> 0) {
                             break block47
                            }
                            $98($17_1, $2_1 + 300 | 0, 36);
                            $0_1 = 128;
                            break block50;
                           }
                           if (($23_1 | 0) == 6) {
                            break block53
                           }
                           break block54;
                          }
                          $0_1 = $21_1 & 65535;
                          HEAP16[$2_1 + 332 >> 1] = $0_1 >>> 0 <= 8 ? 8 : $0_1;
                          $0_1 = HEAPU8[$2_1 + 334 | 0] << 3 & 8 | $6_1;
                          break block30;
                         }
                         $85($12_1, 9, 1049540);
                         wasm2js_trap();
                        }
                        $85($12_1, 9, 1049576);
                        wasm2js_trap();
                       }
                       $21_1 = $0_1 + 6 | 0;
                       HEAP16[$2_1 + 332 >> 1] = $21_1;
                       (wasm2js_i32$0 = $2_1, wasm2js_i32$1 = ($28($2_1 + 208 | 0) & 255) != 2 ^ Math_imul($12_1, 6) + 45 >>> 0 <= $9_1 >>> 0), HEAP8[wasm2js_i32$0 + 334 | 0] = wasm2js_i32$1;
                       break block47;
                      }
                      if ($12_1 >>> 0 <= 8) {
                       $0_1 = 32;
                       if ($16_1 >>> 0 >= HEAP32[($12_1 << 2) + 1049592 >> 2] >>> 1 >>> 0) {
                        break block54
                       }
                       break block55;
                      }
                      $85($12_1, 9, 1049784);
                      wasm2js_trap();
                     }
                     $0_1 = 0;
                    }
                    $98($17_1, $2_1 + 300 | 0, 36);
                    break block50;
                   }
                   $4_1 = $30_1 ? 2 : 1;
                   $0_1 = HEAP32[$3_1 + 4 >> 2];
                   HEAP32[$2_1 + 352 >> 2] = $0_1;
                   HEAP32[$2_1 + 356 >> 2] = $0_1 + Math_imul(HEAP32[$3_1 + 8 >> 2], 36);
                   HEAP32[$2_1 + 364 >> 2] = $2_1 + 116;
                   HEAP32[$2_1 + 360 >> 2] = $2_1 + 112;
                   $0_1 = $2_1 + 384 | 0;
                   block58 : {
                    block57 : {
                     $14_1 = $2_1 + 352 | 0;
                     $1_1 = HEAP32[$14_1 >> 2];
                     $13_1 = HEAP32[$14_1 + 4 >> 2];
                     if (($1_1 | 0) != ($13_1 | 0)) {
                      $37_1 = HEAP32[$14_1 + 12 >> 2];
                      $30_1 = HEAP32[HEAP32[$14_1 + 8 >> 2] >> 2];
                      while (1) {
                       block56 : {
                        if (($30_1 | 0) != HEAPU8[$1_1 + 30 | 0]) {
                         break block56
                        }
                        if (!HEAPU8[$1_1 + 32 | 0]) {
                         break block56
                        }
                        $18_1 = Math_fround(Math_abs(Math_fround(HEAPF32[$1_1 >> 2] - HEAPF32[$37_1 >> 2])));
                        $20_1 = Math_fround(Math_abs(HEAPF32[$1_1 + 8 >> 2]));
                        $29_1 = HEAPU8[$1_1 + 31 | 0];
                        $29_1 = $29_1 >>> 0 > 8 | 159 >>> $29_1;
                        if ($18_1 < ($29_1 & 1 ? Math_fround(Math_fround($20_1 * Math_fround(15.0)) + Math_fround(20.0)) : Math_fround(46.0))) {
                         break block57
                        }
                       }
                       $1_1 = $1_1 + 36 | 0;
                       if (($13_1 | 0) != ($1_1 | 0)) {
                        continue
                       }
                       break;
                      };
                      HEAP32[$14_1 >> 2] = $1_1;
                     }
                     HEAP8[$0_1 + 8 | 0] = 2;
                     break block58;
                    }
                    HEAPF32[$0_1 + 12 >> 2] = $20_1;
                    HEAP32[$14_1 >> 2] = $1_1 + 36;
                    HEAP8[$0_1 + 8 | 0] = $29_1 & 1;
                    $1_1 = $1_1 + 26 | 0;
                    $1_1 = HEAPU16[$1_1 >> 1] | HEAPU16[$1_1 + 2 >> 1] << 16;
                    HEAPF32[$0_1 >> 2] = $18_1;
                    HEAP32[$0_1 + 4 >> 2] = $1_1;
                   }
                   block64 : {
                    block63 : {
                     block59 : {
                      $1_1 = HEAPU8[$2_1 + 392 | 0];
                      if (($1_1 | 0) == 2) {
                       break block59
                      }
                      $0_1 = HEAPU8[$36_1 | 0] | HEAPU8[$36_1 + 1 | 0] << 8 | (HEAPU8[$36_1 + 2 | 0] << 16 | HEAPU8[$36_1 + 3 | 0] << 24);
                      HEAP8[$35_1 | 0] = $0_1;
                      HEAP8[$35_1 + 1 | 0] = $0_1 >>> 8;
                      HEAP8[$35_1 + 2 | 0] = $0_1 >>> 16;
                      HEAP8[$35_1 + 3 | 0] = $0_1 >>> 24;
                      $0_1 = HEAPU8[$36_1 + 3 | 0] | HEAPU8[$36_1 + 4 | 0] << 8 | (HEAPU8[$36_1 + 5 | 0] << 16 | HEAPU8[$36_1 + 6 | 0] << 24);
                      HEAP8[$35_1 + 3 | 0] = $0_1;
                      HEAP8[$35_1 + 4 | 0] = $0_1 >>> 8;
                      HEAP8[$35_1 + 5 | 0] = $0_1 >>> 16;
                      HEAP8[$35_1 + 6 | 0] = $0_1 >>> 24;
                      HEAP8[$2_1 + 376 | 0] = $1_1;
                      $0_1 = HEAP32[$2_1 + 388 >> 2];
                      HEAP32[$2_1 + 368 >> 2] = HEAP32[$2_1 + 384 >> 2];
                      HEAP32[$2_1 + 372 >> 2] = $0_1;
                      $0_1 = $2_1 + 368 | 0;
                      $13_1 = HEAP32[$14_1 >> 2];
                      $1_1 = HEAP32[$14_1 + 4 >> 2];
                      if (($13_1 | 0) != ($1_1 | 0)) {
                       $37_1 = ($1_1 - $13_1 >>> 0) / 36 | 0;
                       $1_1 = global$0 - 32 | 0;
                       $30_1 = $1_1 + 16 | 0;
                       $20_1 = HEAPF32[HEAP32[$14_1 + 12 >> 2] >> 2];
                       $29_1 = HEAP32[HEAP32[$14_1 + 8 >> 2] >> 2];
                       while (1) {
                        block60 : {
                         if (($29_1 | 0) != HEAPU8[$13_1 + 30 | 0]) {
                          break block60
                         }
                         if (!HEAPU8[$13_1 + 32 | 0]) {
                          break block60
                         }
                         $18_1 = Math_fround(Math_abs(Math_fround(HEAPF32[$13_1 >> 2] - $20_1)));
                         $41_1 = Math_fround(Math_abs(HEAPF32[$13_1 + 8 >> 2]));
                         $14_1 = HEAPU8[$13_1 + 31 | 0];
                         $33_1 = ($14_1 >>> 0 > 8 | 159 >>> $14_1) & 1;
                         if (!($18_1 < ($33_1 ? Math_fround(Math_fround($41_1 * Math_fround(15.0)) + Math_fround(20.0)) : Math_fround(46.0)))) {
                          break block60
                         }
                         $14_1 = $13_1 + 26 | 0;
                         HEAP32[$1_1 + 20 >> 2] = HEAPU16[$14_1 >> 1] | HEAPU16[$14_1 + 2 >> 1] << 16;
                         $14_1 = HEAP32[$0_1 + 12 >> 2];
                         HEAP32[$1_1 + 8 >> 2] = HEAP32[$0_1 + 8 >> 2];
                         HEAP32[$1_1 + 12 >> 2] = $14_1;
                         $42_1 = HEAP32[$0_1 + 4 >> 2];
                         $14_1 = HEAP32[$0_1 >> 2];
                         HEAP32[$1_1 >> 2] = $14_1;
                         HEAP32[$1_1 + 4 >> 2] = $42_1;
                         HEAPF32[$1_1 + 16 >> 2] = $18_1;
                         $14_1 = ((wasm2js_scratch_store_f32($18_1), wasm2js_scratch_load_i32(2)) | 0) < ($14_1 ^ $14_1 >> 31 >>> 1) ? $30_1 : $1_1;
                         $42_1 = HEAP32[$14_1 >> 2];
                         $49_1 = HEAP32[$14_1 + 4 >> 2];
                         HEAP32[$0_1 >> 2] = $42_1;
                         HEAP32[$0_1 + 4 >> 2] = $49_1;
                         HEAPF32[$1_1 + 28 >> 2] = $41_1;
                         HEAP8[$1_1 + 24 | 0] = $33_1;
                         $33_1 = HEAP32[$14_1 + 12 >> 2];
                         HEAP32[$0_1 + 8 >> 2] = HEAP32[$14_1 + 8 >> 2];
                         HEAP32[$0_1 + 12 >> 2] = $33_1;
                        }
                        $13_1 = $13_1 + 36 | 0;
                        $37_1 = $37_1 - 1 | 0;
                        if ($37_1) {
                         continue
                        }
                        break;
                       };
                      }
                      $13_1 = HEAP32[$0_1 + 12 >> 2];
                      $1_1 = $2_1 + 336 | 0;
                      HEAP32[$1_1 + 8 >> 2] = HEAP32[$0_1 + 8 >> 2];
                      HEAP32[$1_1 + 12 >> 2] = $13_1;
                      $13_1 = HEAP32[$0_1 + 4 >> 2];
                      HEAP32[$1_1 >> 2] = HEAP32[$0_1 >> 2];
                      HEAP32[$1_1 + 4 >> 2] = $13_1;
                      $0_1 = HEAPU8[$2_1 + 344 | 0];
                      if (($0_1 | 0) == 2) {
                       break block59
                      }
                      $1_1 = HEAP32[$3_1 + 308 >> 2] - HEAPU16[$2_1 + 340 >> 1] | 0;
                      if (($1_1 | 0) == HEAP32[$2_1 + 320 >> 2]) {
                       break block59
                      }
                      $13_1 = HEAPU16[$2_1 + 342 >> 1];
                      HEAP32[$2_1 + 320 >> 2] = $1_1;
                      block62 : {
                       if ($12_1 >>> 0 <= 8) {
                        block61 : {
                         $1_1 = $12_1 << 2;
                         $14_1 = HEAP32[$1_1 + 1049592 >> 2];
                         if ($14_1 >>> 0 > $16_1 >>> 0) {
                          if ($0_1 & 1) {
                           break block61
                          }
                          if ($13_1 >>> 0 <= 6) {
                           break block62
                          }
                          $38_1 = 14;
                          HEAP16[$2_1 + 330 >> 1] = 14;
                          HEAP32[$2_1 + 304 >> 2] = $9_1 >>> 0 < 50 ? $6_1 : $4_1;
                          break block59;
                         }
                         if ($16_1 >>> 0 >= $14_1 + HEAP32[$1_1 + 1049628 >> 2] >>> 0) {
                          break block59
                         }
                         if (HEAPU16[$2_1 + 170 >> 1]) {
                          break block59
                         }
                         $98($17_1, $2_1 + 300 | 0, 36);
                         $0_1 = 128;
                         break block50;
                        }
                        if (!($5_1 > Math_fround(190.0))) {
                         break block62
                        }
                        if (HEAPU32[$40_1 + 1051132 >> 2] <= $9_1 >>> 0) {
                         break block62
                        }
                        $98($17_1, $2_1 + 300 | 0, 36);
                        $0_1 = $4_1 | 4;
                        break block50;
                       }
                       $85($12_1, 9, 1049664);
                       wasm2js_trap();
                      }
                      HEAP16[$2_1 + 332 >> 1] = 18;
                      $4_1 = ($9_1 ^ -1) & 1;
                      HEAP8[$2_1 + 334 | 0] = $4_1;
                      break block63;
                     }
                     if (!($21_1 & 65535)) {
                      break block64
                     }
                     $4_1 = HEAPU8[$2_1 + 334 | 0];
                    }
                    $98($17_1, $2_1 + 300 | 0, 36);
                    $0_1 = $4_1 << 3 & 248 | $6_1;
                    break block50;
                   }
                   block74 : {
                    block66 : {
                     block73 : {
                      block71 : {
                       block72 : {
                        block68 : {
                         block65 : {
                          if ($50_1 >= Math_fround(295.5) & $15_1 >= Math_fround(0.0)) {
                           break block65
                          }
                          if (!($5_1 < Math_fround(120.0))) {
                           break block65
                          }
                          if (!($15_1 > Math_fround(-3.0))) {
                           break block65
                          }
                          if (HEAP32[$2_1 + 312 >> 2] == ($25_1 | 0)) {
                           break block65
                          }
                          if ($11_1 - 11 >>> 0 < 2) {
                           break block66
                          }
                          block67 : {
                           switch ($11_1 - 21 | 0) {
                           case 0:
                            break block66;
                           case 2:
                            break block68;
                           default:
                            break block67;
                           };
                          }
                          HEAP32[$2_1 + 312 >> 2] = $25_1;
                          if ($12_1 >>> 0 <= 8) {
                           if ($16_1 >>> 0 >= HEAPU32[($12_1 << 2) + 1049680 >> 2]) {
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
                            if (HEAPU16[$2_1 + 172 >> 1]) {
                             break block70
                            }
                            $98($17_1, $2_1 + 300 | 0, 36);
                            $0_1 = 72;
                            break block50;
                           }
                           if ($9_1 >>> 0 >= 35) {
                            HEAP8[$2_1 + 334 | 0] = 0;
                            HEAP16[$2_1 + 332 >> 1] = 20;
                            break block65;
                           }
                           $98($17_1, $2_1 + 300 | 0, 36);
                           $0_1 = 32;
                           break block50;
                          }
                          $85($12_1, 9, 1049716);
                          wasm2js_trap();
                         }
                         if ($11_1 >>> 0 > 23) {
                          break block66
                         }
                         if (1 << $11_1 & 1017728) {
                          break block71
                         }
                         if (($11_1 | 0) == 20) {
                          break block72
                         }
                         if (($11_1 | 0) != 23) {
                          break block66
                         }
                        }
                        if ($44_1 >>> 0 <= 6) {
                         break block66
                        }
                        break block73;
                       }
                       if ($23_1 >>> 0 < 7) {
                        break block66
                       }
                       if (!($45_1 & 1)) {
                        break block73
                       }
                       break block66;
                      }
                      $0_1 = $20($32_1, $11_1);
                      if ($46_1 >>> 0 <= ($23_1 + 8 & 65535) >>> 0) {
                       break block66
                      }
                      if (($0_1 & 65535) >>> 0 >= $23_1 >>> 0) {
                       break block66
                      }
                     }
                     if (!(Math_fround($39_1 + Math_fround(26.0)) > $5_1)) {
                      break block66
                     }
                     if (HEAP32[$2_1 + 316 >> 2] == ($25_1 | 0)) {
                      break block66
                     }
                     HEAP32[$2_1 + 316 >> 2] = $25_1;
                     if ($12_1 >>> 0 > 8) {
                      break block74
                     }
                     if ($16_1 >>> 0 >= HEAPU32[($12_1 << 2) + 1049732 >> 2]) {
                      break block66
                     }
                     $98($17_1, $2_1 + 300 | 0, 36);
                     if (HEAP32[$2_1 + 140 >> 2] > 99) {
                      $0_1 = 256;
                      if (Math_imul($12_1, 6) + 40 >>> 0 > $9_1 >>> 0) {
                       break block50
                      }
                     }
                     $0_1 = $9_1 >>> 0 < 60 ? 32 : 16;
                     break block50;
                    }
                    block77 : {
                     block76 : {
                      block75 : {
                       if ($26_1 >>> 0 > 1) {
                        break block75
                       }
                       if (!($5_1 > Math_fround(70.0))) {
                        break block75
                       }
                       if ($38_1 & 65535) {
                        break block76
                       }
                      }
                      if ($26_1 >>> 0 >= 2) {
                       break block77
                      }
                      $9_1 = $2_1 + 300 | 0;
                      $25_1 = $2_1 + 208 | 0;
                      $23_1 = 0;
                      $21_1 = 0;
                      $15_1 = Math_fround(86.0);
                      $1_1 = 62;
                      $0_1 = 22;
                      $13_1 = 14;
                      $26_1 = $2_1 + 116 | 0;
                      $32_1 = HEAPU8[$26_1 + 83 | 0];
                      $14_1 = $32_1;
                      block84 : {
                       block83 : {
                        switch ($14_1 - 1 | 0) {
                        case 0:
                         $14_1 = 0;
                         $15_1 = Math_fround(85.0);
                         $1_1 = 58;
                         $0_1 = 10;
                         $13_1 = 26;
                         break block84;
                        case 1:
                         $23_1 = 1;
                         $15_1 = Math_fround(85.0);
                         $1_1 = 44;
                         $14_1 = 34;
                         $0_1 = 18;
                         $13_1 = 10;
                         break block84;
                        case 2:
                         $21_1 = 1;
                         $14_1 = 0;
                         $15_1 = Math_fround(100.0);
                         $1_1 = 48;
                         $0_1 = 14;
                         $13_1 = 10;
                         break block84;
                        case 3:
                         $23_1 = 1;
                         $15_1 = Math_fround(82.0);
                         $1_1 = 26;
                         $14_1 = 52;
                         $0_1 = 10;
                         $13_1 = 8;
                         $21_1 = 1;
                         break block84;
                        case 4:
                         $23_1 = 1;
                         $15_1 = Math_fround(87.0);
                         $1_1 = 46;
                         $14_1 = 36;
                         $0_1 = 14;
                         $13_1 = 16;
                         break block84;
                        case 5:
                         break block83;
                        default:
                         break block84;
                        };
                       }
                       $23_1 = 1;
                       $15_1 = Math_fround(84.0);
                       $1_1 = 48;
                       $14_1 = 34;
                       $0_1 = 20;
                       $13_1 = 12;
                      }
                      block88 : {
                       block85 : {
                        if ($12_1 >>> 0 < 9) {
                         HEAP32[$9_1 + 4 >> 2] = 0;
                         $11_1 = HEAP32[$3_1 + 316 >> 2];
                         $11_1 = $11_1 << 13 ^ $11_1;
                         $11_1 = $11_1 >>> 17 ^ $11_1;
                         $16_1 = $11_1 << 5 ^ $11_1;
                         $11_1 = $16_1 << 13 ^ $16_1;
                         $11_1 = $11_1 >>> 17 ^ $11_1;
                         $11_1 = $11_1 << 5 ^ $11_1;
                         HEAP32[$3_1 + 316 >> 2] = $11_1;
                         $11_1 = ($11_1 >>> 8 >>> 0) % 100 | 0;
                         $28_1 = HEAP32[($12_1 << 2) + 1049800 >> 2];
                         HEAP16[$9_1 + 28 >> 1] = ($11_1 >>> 0) % (($28_1 >>> 0 <= 1 ? 1 : $28_1) >>> 0) + ($28_1 >>> 1);
                         $16_1 = ($16_1 >>> 8 >>> 0) % 100 | 0;
                         $28_1 = HEAPU16[$26_1 + 56 >> 1];
                         if (HEAP32[$26_1 + 24 >> 2] < 100) {
                          break block85
                         }
                         block86 : {
                          block87 : {
                           $26_1 = HEAPU8[$25_1 + 82 | 0];
                           switch ($26_1 - 21 | 0) {
                           case 0:
                           case 2:
                            break block85;
                           case 1:
                            break block86;
                           default:
                            break block87;
                           };
                          }
                          if ($26_1 - 11 >>> 0 < 2) {
                           break block85
                          }
                         }
                         if (!$21_1 & ($5_1 < Math_fround(150.0) ^ -1)) {
                          break block85
                         }
                         if ($16_1 >>> 0 >= Math_imul($12_1, 3) + 10 >>> 0) {
                          break block85
                         }
                         $0_1 = 256;
                         break block88;
                        }
                        $85($12_1, 9, 1049836);
                        wasm2js_trap();
                       }
                       block94 : {
                        block106 : {
                         block95 : {
                          block91 : {
                           block104 : {
                            block93 : {
                             block92 : {
                              block89 : {
                               block90 : {
                                if (!($5_1 > Math_fround(250.0))) {
                                 if ($5_1 > $15_1) {
                                  break block89
                                 }
                                 $1_1 = 1;
                                 if (HEAPU8[$25_1 + 40 | 0] & 8) {
                                  $1_1 = !(HEAPF32[$25_1 + 4 >> 2] >= Math_fround(295.5)) | !(HEAPF32[$25_1 + 12 >> 2] >= Math_fround(0.0))
                                 }
                                 if ($5_1 < Math_fround(62.0)) {
                                  break block90
                                 }
                                 break block91;
                                }
                                if (!$28_1 & $14_1 >>> 0 > $16_1 >>> 0) {
                                 break block92
                                }
                                if ($11_1 >>> 0 < 18) {
                                 break block93
                                }
                                if ($11_1 >>> 0 < ($0_1 >>> 1 | 0) + 18 >>> 0) {
                                 break block94
                                }
                                HEAP32[$9_1 + 4 >> 2] = $4_1;
                                HEAP16[$9_1 + 28 >> 1] = 0;
                                HEAP16[$9_1 + 30 >> 1] = (($16_1 >>> 0) % 20 | 0) + 14;
                                $0_1 = $4_1;
                                break block88;
                               }
                               if ($16_1 >>> 0 >= (HEAPU8[$25_1 + 82 | 0] == 2 ? 12 : 0) + $13_1 >>> 0) {
                                break block91
                               }
                               $0_1 = ($11_1 >>> 0 < 65 ? $4_1 : $6_1) | 32;
                               break block88;
                              }
                              block101 : {
                               block103 : {
                                block102 : {
                                 block100 : {
                                  block99 : {
                                   block98 : {
                                    block97 : {
                                     block96 : {
                                      if ($1_1 >>> 0 <= $16_1 >>> 0) {
                                       if ($16_1 >>> 0 < $0_1 + $1_1 >>> 0) {
                                        break block94
                                       }
                                       if (!$28_1 & ($11_1 >>> 0 < 60 & $23_1)) {
                                        break block95
                                       }
                                       if ($11_1 >>> 0 < 30) {
                                        break block96
                                       }
                                       HEAP32[$9_1 + 28 >> 2] = 655360;
                                       $0_1 = $6_1 | 8;
                                       HEAP32[$9_1 + 4 >> 2] = $0_1;
                                       break block88;
                                      }
                                      if (!$28_1) {
                                       if ($11_1 >>> 0 < ((($12_1 << 3) + 30 & 254) >>> 0) / 3 >>> 0) {
                                        break block97
                                       }
                                      }
                                      if ($11_1 >>> 0 > 82) {
                                       break block98
                                      }
                                      HEAP32[$9_1 + 4 >> 2] = $4_1;
                                      HEAP16[$9_1 + 28 >> 1] = 0;
                                      HEAP16[$9_1 + 30 >> 1] = (($11_1 >>> 0) % 14 | 0) + 8;
                                      $0_1 = $4_1;
                                      break block88;
                                     }
                                     HEAP32[$9_1 + 4 >> 2] = $6_1;
                                     HEAP16[$9_1 + 28 >> 1] = 0;
                                     HEAP16[$9_1 + 30 >> 1] = (($16_1 >>> 0) % 12 | 0) + 8;
                                     $0_1 = $6_1;
                                     break block88;
                                    }
                                    switch ($32_1 - 1 | 0) {
                                    case 1:
                                     break block100;
                                    case 4:
                                     break block102;
                                    case 5:
                                     break block103;
                                    case 0:
                                     break block99;
                                    default:
                                     break block101;
                                    };
                                   }
                                   $0_1 = $4_1 | 128;
                                   break block88;
                                  }
                                  if ($16_1 & 1) {
                                   break block101
                                  }
                                  break block104;
                                 }
                                 if (!($16_1 & 1)) {
                                  break block104
                                 }
                                 break block101;
                                }
                                if (!($16_1 & 1)) {
                                 break block104
                                }
                                break block101;
                               }
                               if (!($5_1 < Math_fround(150.0))) {
                                break block101
                               }
                               if (!(($16_1 >>> 0) % 3 | 0)) {
                                break block104
                               }
                              }
                              $0_1 = $5_1 > Math_fround(175.0) ? ($23_1 ? 64 : $4_1) : 64;
                              break block88;
                             }
                             $0_1 = ($32_1 | 0) != 4 ? 64 : $11_1 >>> 0 < 40 ? 72 : 64;
                             break block88;
                            }
                            $0_1 = $4_1 | 128;
                            break block88;
                           }
                           $0_1 = 72;
                           break block88;
                          }
                          $0_1 = 16;
                          if ($11_1 >>> 0 < 34) {
                           break block88
                          }
                          $0_1 = 24;
                          if ($11_1 >>> 0 < 46) {
                           break block88
                          }
                          $0_1 = 32;
                          if ($11_1 >>> 0 < 61) {
                           break block88
                          }
                          block105 : {
                           if ($11_1 >>> 0 > 68) {
                            break block105
                           }
                           if (!($12_1 >>> 0 < 3 | $1_1)) {
                            break block105
                           }
                           $0_1 = 40;
                           break block88;
                          }
                          if ($11_1 >>> 0 <= 75) {
                           break block94
                          }
                          if ($28_1) {
                           break block106
                          }
                          if ($11_1 >>> 0 >= 82) {
                           break block106
                          }
                         }
                         $0_1 = 64;
                         break block88;
                        }
                        $0_1 = $6_1 | 128;
                        if ($11_1 >>> 0 <= 86) {
                         break block88
                        }
                        HEAP16[$9_1 + 28 >> 1] = 0;
                        HEAP16[$9_1 + 30 >> 1] = (($16_1 >>> 0) % 12 | 0) + 10;
                        $0_1 = $16_1 >>> 0 < 50 ? $6_1 : $6_1 | 8;
                        HEAP32[$9_1 + 4 >> 2] = $0_1;
                        break block88;
                       }
                       HEAP8[$9_1 + 35 | 0] = 1;
                       $0_1 = $4_1 | 4;
                      }
                      $98($17_1, $9_1, 36);
                      break block50;
                     }
                     $0_1 = HEAP32[$2_1 + 304 >> 2];
                     $98($17_1, $2_1 + 300 | 0, 36);
                     break block50;
                    }
                    $0_1 = HEAP32[$2_1 + 304 >> 2];
                    $98($17_1, $2_1 + 300 | 0, 36);
                    $0_1 = $5_1 > Math_fround(300.0) ? $4_1 : $0_1 & 11;
                    break block50;
                   }
                   $85($12_1, 9, 1049768);
                   wasm2js_trap();
                  }
                  $98($17_1, $2_1 + 300 | 0, 36);
                 }
                 $0_1 = (HEAP32[$17_1 >> 2] ^ -1 | -497) & $0_1;
                 HEAP32[$17_1 >> 2] = $0_1;
                }
                $8($3_1, $7_1, $0_1);
               }
               HEAP32[$10_1 >> 2] = $0_1;
               $7_1 = 1;
               $1_1 = $27_1 & 1;
               $4_1 = $2_1 + 116 | 0;
               $27_1 = 0;
               $0_1 = $8_1;
               $10_1 = $19_1;
               if ($1_1) {
                continue
               }
               break;
              };
              $4_1 = HEAP32[$2_1 + 16 >> 2];
              $19($3_1, 0, $4_1);
              $8_1 = HEAP32[$2_1 + 20 >> 2];
              $19($3_1, 1, $8_1);
              $10_1 = 1;
              $7_1 = 0;
              while (1) {
               $0_1 = Math_imul($7_1, 92) + $24_1 | 0;
               block107 : {
                if (HEAPU8[$0_1 + 82 | 0] != 21) {
                 break block107
                }
                if (HEAPU8[(Math_imul($7_1 ^ 1, 92) + $24_1 | 0) + 82 | 0] == 20) {
                 break block107
                }
                HEAP16[$0_1 + 84 >> 1] = 0;
                HEAP8[$0_1 + 69 | 0] = 0;
                HEAP32[$0_1 + 44 >> 2] = 0;
                HEAP8[$0_1 + 82 | 0] = 0;
                HEAP8[$0_1 + 72 | 0] = 0;
                HEAP32[$0_1 + 28 >> 2] = HEAP32[$0_1 + 28 >> 2] + 1;
               }
               $7_1 = 1;
               $0_1 = $10_1 & 1;
               $10_1 = 0;
               if ($0_1) {
                continue
               }
               break;
              };
              $5_1 = Math_fround(HEAPF32[$3_1 + 212 >> 2] - HEAPF32[$3_1 + 120 >> 2]);
              if (!(Math_fround(Math_abs($5_1)) <= Math_fround(4.0))) {
               $0_1 = 0;
               HEAP32[$2_1 + 216 >> 2] = 0;
               HEAP32[$2_1 + 224 >> 2] = 1;
               $1_1 = $5_1 >= Math_fround(0.0);
               HEAP8[$2_1 + 228 | 0] = $1_1 ? -1 : 1;
               HEAP8[$2_1 + 220 | 0] = $1_1 ? 1 : -1;
               $10_1 = $2_1 + 216 | 0;
               while (1) {
                block108 : {
                 block109 : {
                  $1_1 = $0_1;
                  $6_1 = $10_1 + ($0_1 << 3) | 0;
                  $0_1 = HEAP32[$6_1 >> 2];
                  if ($0_1 >>> 0 < 2) {
                   $0_1 = Math_imul($0_1, 92) + $24_1 | 0;
                   if (!(HEAPF32[$0_1 + 4 >> 2] >= Math_fround(295.5))) {
                    break block108
                   }
                   if (!(HEAPF32[$0_1 + 12 >> 2] >= Math_fround(0.0))) {
                    break block108
                   }
                   $19_1 = HEAPU8[$0_1 + 82 | 0];
                   if ($19_1 >>> 0 > 22) {
                    break block108
                   }
                   if (1 << $19_1 & 4194351) {
                    break block109
                   }
                   break block108;
                  }
                  $85($0_1, 2, 1050096);
                  wasm2js_trap();
                 }
                 HEAP8[$0_1 + 68 | 0] = HEAPU8[$6_1 + 4 | 0];
                }
                $0_1 = 1;
                if (!($1_1 & 1)) {
                 continue
                }
                break;
               };
              }
              $27($3_1, 0);
              $27($3_1, 1);
              $23($3_1);
              $0_1 = HEAPU8[$3_1 + 202 | 0];
              block110 : {
               if (($0_1 | 0) == 21) {
                break block110
               }
               if (HEAPU8[$3_1 + 207 | 0] ? ($0_1 | 0) == 12 : 0) {
                break block110
               }
               $0_1 = HEAPU8[$3_1 + 294 | 0];
               if (($0_1 | 0) == 21) {
                break block110
               }
               if (HEAPU8[$3_1 + 299 | 0] ? ($0_1 | 0) == 12 : 0) {
                break block110
               }
               if (Math_fround(Math_abs(Math_fround(HEAPF32[$3_1 + 124 >> 2] - HEAPF32[$3_1 + 216 >> 2]))) >= Math_fround(54.0)) {
                break block110
               }
               $15_1 = HEAPF32[$3_1 + 212 >> 2];
               $18_1 = HEAPF32[$3_1 + 120 >> 2];
               $5_1 = Math_fround($15_1 - $18_1);
               $20_1 = Math_fround(Math_abs($5_1));
               if ($20_1 >= Math_fround(44.0)) {
                break block110
               }
               $20_1 = Math_fround(Math_fround(Math_fround(44.0) - $20_1) * Math_fround(.5));
               if ($5_1 > Math_fround(0.0)) {
                $5_1 = Math_fround(1.0)
               } else {
                $5_1 = $5_1 == Math_fround(0.0) ? (HEAP8[$3_1 + 188 | 0] > 0 ? Math_fround(1.0) : Math_fround(-1.0)) : Math_fround(-1.0)
               }
               $5_1 = Math_fround($20_1 * $5_1);
               HEAPF32[$3_1 + 212 >> 2] = $15_1 + $5_1;
               HEAPF32[$3_1 + 120 >> 2] = $18_1 - $5_1;
               $0_1 = 0;
               while (1) {
                $1_1 = Math_imul($0_1, 92) + $24_1 | 0;
                $5_1 = HEAPF32[$1_1 >> 2];
                $15_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
                $15_1 = $15_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $15_1;
                if ($5_1 != $15_1) {
                 HEAPF32[$1_1 >> 2] = $15_1;
                 $0_1 = Math_imul($0_1 ^ 1, 92) + $24_1 | 0;
                 $5_1 = Math_fround(Math_fround($15_1 + HEAPF32[$0_1 >> 2]) - $5_1);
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
              $24($0_1, $3_1, 0);
              $24($2_1 + 68 | 0, $3_1, 1);
              if (HEAPU8[$2_1 + 64 | 0] != 2) {
               HEAP32[$2_1 + 212 >> 2] = -1;
               $29($3_1, 0, 1, $0_1, $8_1, $2_1 + 208 | 0);
              }
              if (HEAPU8[$2_1 + 108 | 0] != 2) {
               HEAP32[$2_1 + 212 >> 2] = -1;
               $29($3_1, 1, 0, $2_1 + 68 | 0, $4_1, $2_1 + 208 | 0);
              }
              $19_1 = HEAP32[$3_1 + 8 >> 2];
              if ($19_1) {
               $1_1 = 0;
               $4_1 = 0;
               while (1) {
                $7_1 = $1_1;
                $8_1 = $4_1;
                $4_1 = $4_1 + 1 | 0;
                $0_1 = $4_1;
                $12_1 = HEAP32[$3_1 + 8 >> 2];
                if ($0_1 >>> 0 < $12_1 >>> 0) {
                 while (1) {
                  block112 : {
                   block116 : {
                    block115 : {
                     block114 : {
                      block113 : {
                       block111 : {
                        $10_1 = HEAP32[$3_1 + 8 >> 2];
                        if ($10_1 >>> 0 > $8_1 >>> 0) {
                         if ($0_1 >>> 0 >= $10_1 >>> 0) {
                          break block111
                         }
                         $6_1 = HEAP32[$3_1 + 4 >> 2];
                         $10_1 = $6_1 + Math_imul($8_1, 36) | 0;
                         $6_1 = $7_1 + $6_1 | 0;
                         if (HEAPU8[$10_1 + 30 | 0] == HEAPU8[$6_1 + 66 | 0]) {
                          break block112
                         }
                         $9_1 = HEAPU8[$10_1 + 31 | 0];
                         if (1 << $9_1 & 352 ? $9_1 >>> 0 <= 8 : 0) {
                          break block112
                         }
                         $9_1 = HEAPU8[$6_1 + 67 | 0];
                         if (1 << $9_1 & 352 ? $9_1 >>> 0 <= 8 : 0) {
                          break block112
                         }
                         if (!HEAPU16[$10_1 + 24 >> 1]) {
                          break block112
                         }
                         if (!HEAPU16[$6_1 + 60 >> 1]) {
                          break block112
                         }
                         $5_1 = HEAPF32[$10_1 >> 2];
                         $15_1 = HEAPF32[$6_1 + 36 >> 2];
                         if (!(Math_fround(Math_abs(Math_fround($5_1 - $15_1))) < Math_fround(Math_fround(HEAPF32[$10_1 + 12 >> 2] + HEAPF32[$6_1 + 48 >> 2]) * Math_fround(.5)))) {
                          break block112
                         }
                         $18_1 = HEAPF32[$10_1 + 4 >> 2];
                         $20_1 = HEAPF32[$6_1 + 40 >> 2];
                         if (!(Math_fround(Math_abs(Math_fround($18_1 - $20_1))) < Math_fround(Math_fround(HEAPF32[$10_1 + 16 >> 2] + HEAPF32[$6_1 + 52 >> 2]) * Math_fround(.5)))) {
                          break block112
                         }
                         $9_1 = HEAPU8[$10_1 + 34 | 0];
                         $6_1 = HEAPU8[$6_1 + 70 | 0];
                         if (($9_1 | 0) != ($6_1 | 0)) {
                          if ($6_1) {
                           break block113
                          }
                          break block114;
                         }
                         HEAP16[$10_1 + 24 >> 1] = 0;
                         break block115;
                        }
                        $85($8_1, $10_1, 1050192);
                        wasm2js_trap();
                       }
                       $85($0_1, $10_1, 1050208);
                       wasm2js_trap();
                      }
                      HEAP16[$10_1 + 24 >> 1] = 0;
                     }
                     if (!$9_1) {
                      break block116
                     }
                    }
                    $10_1 = HEAP32[$3_1 + 8 >> 2];
                    if ($10_1 >>> 0 > $0_1 >>> 0) {
                     HEAP16[(HEAP32[$3_1 + 4 >> 2] + $7_1 | 0) + 60 >> 1] = 0;
                     break block116;
                    }
                    $85($0_1, $10_1, 1050224);
                    wasm2js_trap();
                   }
                   $10($3_1, 2, Math_fround(Math_fround($5_1 + $15_1) * Math_fround(.5)), Math_fround(Math_fround($18_1 + $20_1) * Math_fround(.5)), 14);
                   $11($3_1, 1050184, 5);
                  }
                  $7_1 = $7_1 + 36 | 0;
                  $0_1 = $0_1 + 1 | 0;
                  if (($12_1 | 0) != ($0_1 | 0)) {
                   continue
                  }
                  break;
                 }
                }
                $1_1 = $1_1 + 36 | 0;
                if (($4_1 | 0) != ($19_1 | 0)) {
                 continue
                }
                break;
               };
              }
              $4_1 = 1;
              $10_1 = 0;
              while (1) {
               $0_1 = Math_imul($10_1, 92) + $24_1 | 0;
               block117 : {
                if (HEAPU8[$0_1 + 83 | 0] != 3) {
                 break block117
                }
                if (HEAPU8[$0_1 + 82 | 0] != 19) {
                 break block117
                }
                if ((HEAPU16[$0_1 + 44 >> 1] - 4 & 65535) >>> 0 > 18) {
                 break block117
                }
                $8_1 = HEAP32[$3_1 + 8 >> 2];
                if (!$8_1) {
                 break block117
                }
                $5_1 = Math_fround(HEAPF32[$0_1 + 4 >> 2] + Math_fround(-46.0));
                $15_1 = HEAPF32[$0_1 >> 2];
                $7_1 = 0;
                $0_1 = 0;
                while (1) {
                 block118 : {
                  $1_1 = HEAP32[$3_1 + 8 >> 2];
                  if ($1_1 >>> 0 > $0_1 >>> 0) {
                   $1_1 = HEAP32[$3_1 + 4 >> 2] + $7_1 | 0;
                   if (HEAPU8[$1_1 + 30 | 0] == ($10_1 | 0)) {
                    break block118
                   }
                   $6_1 = HEAPU8[$1_1 + 31 | 0];
                   if (1 << $6_1 & 352 ? $6_1 >>> 0 <= 8 : 0) {
                    break block118
                   }
                   if (HEAPU8[$1_1 + 34 | 0]) {
                    break block118
                   }
                   $6_1 = $1_1 + 24 | 0;
                   if (!HEAPU16[$6_1 >> 1]) {
                    break block118
                   }
                   $18_1 = HEAPF32[$1_1 >> 2];
                   if (!(Math_fround(Math_abs(Math_fround($18_1 - $15_1))) < Math_fround(78.0))) {
                    break block118
                   }
                   $20_1 = HEAPF32[$1_1 + 4 >> 2];
                   if (!(Math_fround(Math_abs(Math_fround($20_1 - $5_1))) < Math_fround(60.0))) {
                    break block118
                   }
                   HEAP16[$6_1 >> 1] = 0;
                   $10($3_1, 2, $18_1, $20_1, 14);
                   $11($3_1, 1050184, 5);
                   break block118;
                  }
                  $85($0_1, $1_1, 1050168);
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
               $10_1 = 1;
               $0_1 = $4_1 & 1;
               $4_1 = 0;
               if ($0_1) {
                continue
               }
               break;
              };
              $11_1 = HEAP32[$3_1 + 8 >> 2];
              if ($11_1) {
               $8_1 = $2_1 + 212 | 0;
               $10_1 = 0;
               $7_1 = 0;
               while (1) {
                block119 : {
                 block124 : {
                  block125 : {
                   block123 : {
                    block120 : {
                     $0_1 = HEAP32[$3_1 + 8 >> 2];
                     if ($0_1 >>> 0 > $7_1 >>> 0) {
                      $0_1 = HEAP32[$3_1 + 4 >> 2] + $10_1 | 0;
                      $19_1 = $0_1 + 24 | 0;
                      $12_1 = HEAPU16[$19_1 >> 1];
                      if (!$12_1) {
                       break block119
                      }
                      $4_1 = HEAPU8[$0_1 + 30 | 0];
                      if ($4_1 >>> 0 > 1) {
                       break block120
                      }
                      $9_1 = Math_imul($4_1, 92) + $24_1 | 0;
                      $1_1 = 0;
                      $4_1 = Math_imul(1 - $4_1 | 0, 92) + $24_1 | 0;
                      block121 : {
                       if (HEAPU16[$4_1 + 50 >> 1]) {
                        break block121
                       }
                       $6_1 = HEAPU8[$4_1 + 82 | 0];
                       block122 : {
                        if ($6_1 >>> 0 > 22) {
                         break block122
                        }
                        if (1 << $6_1 & 6316032) {
                         break block121
                        }
                        if (($6_1 | 0) != 12) {
                         break block122
                        }
                        if (HEAPU8[$4_1 + 87 | 0]) {
                         break block121
                        }
                        if (HEAPU8[$4_1 + 71 | 0] >= 4) {
                         break block121
                        }
                       }
                       $1_1 = HEAPF32[$4_1 + 4 >> 2] >= Math_fround(295.5) & HEAPF32[$4_1 + 12 >> 2] >= Math_fround(0.0);
                      }
                      $15_1 = HEAPF32[$9_1 >> 2];
                      $18_1 = HEAPF32[$4_1 >> 2];
                      HEAP16[$19_1 >> 1] = $12_1 - 1;
                      $6_1 = $0_1 + 26 | 0;
                      $12_1 = HEAPU16[$6_1 >> 1] + 1 | 0;
                      HEAP16[$6_1 >> 1] = $12_1;
                      $9_1 = $0_1 + 33 | 0;
                      $6_1 = HEAPU8[$9_1 | 0];
                      HEAP8[$9_1 | 0] = $6_1 - (($6_1 | 0) != 0);
                      $17_1 = $0_1 + 28 | 0;
                      $13_1 = HEAPU16[$17_1 >> 1];
                      HEAP16[$17_1 >> 1] = $13_1 - (($13_1 | 0) != 0);
                      if (HEAPU8[$0_1 + 31 | 0] != 7) {
                       $5_1 = HEAPF32[$0_1 + 8 >> 2];
                       break block123;
                      }
                      $12_1 = $12_1 & 65535;
                      if ($12_1 >>> 0 >= 35) {
                       $12_1 = $0_1 + 8 | 0;
                       $20_1 = HEAPF32[$0_1 >> 2];
                       $5_1 = Math_fround(HEAPF32[$12_1 >> 2] + ($20_1 <= $15_1 ? Math_fround(.699999988079071) : Math_fround(-.699999988079071)));
                       $5_1 = $5_1 < Math_fround(-10.0) ? Math_fround(-10.0) : $5_1;
                       $5_1 = $5_1 > Math_fround(10.0) ? Math_fround(10.0) : $5_1;
                       HEAPF32[$12_1 >> 2] = $5_1;
                       if (!(Math_fround(Math_abs(Math_fround($20_1 - $15_1))) < Math_fround(16.0))) {
                        break block123
                       }
                       break block124;
                      }
                      $13_1 = $0_1 + 8 | 0;
                      $5_1 = Math_fround(HEAPF32[$13_1 >> 2] * Math_fround(.9549999833106995));
                      HEAPF32[$13_1 >> 2] = $5_1;
                      if (($12_1 | 0) != 34) {
                       break block123
                      }
                      HEAP8[$9_1 | 0] = 0;
                      HEAP8[$0_1 + 32 | 0] = 1;
                      break block125;
                     }
                     $85($7_1, $0_1, 1050112);
                     wasm2js_trap();
                    }
                    $85($4_1, 2, 1050128);
                    wasm2js_trap();
                   }
                   if ($6_1 >>> 0 < 2) {
                    break block125
                   }
                   $5_1 = Math_fround($5_1 * (HEAPU8[$0_1 + 34 | 0] ? Math_fround(.30000001192092896) : Math_fround(1.0)));
                  }
                  $5_1 = Math_fround($5_1 + HEAPF32[$0_1 >> 2]);
                  HEAPF32[$0_1 >> 2] = $5_1;
                  if ($5_1 < Math_fround(-16.0)) {
                   break block124
                  }
                  if ($5_1 > Math_fround(1096.0)) {
                   break block124
                  }
                  block126 : {
                   $27_1 = HEAP32[$3_1 + 8 >> 2];
                   if ($27_1 >>> 0 > $7_1 >>> 0) {
                    $0_1 = HEAP32[$3_1 + 4 >> 2] + $10_1 | 0;
                    if (HEAPU8[$0_1 + 31 | 0] != 6) {
                     break block126
                    }
                    if (!(HEAPU16[$0_1 + 28 >> 1] != 0 & $1_1)) {
                     break block126
                    }
                    $5_1 = Math_fround(HEAPF32[$0_1 >> 2] - $18_1);
                    $15_1 = Math_fround(Math_abs($5_1));
                    if (!($15_1 < Math_fround(170.0))) {
                     break block126
                    }
                    if (!($15_1 > Math_fround(6.0))) {
                     break block126
                    }
                    $5_1 = Math_fround(Math_fround((wasm2js_scratch_store_i32(2, (wasm2js_scratch_store_f32($5_1), wasm2js_scratch_load_i32(2)) & -2147483648 | 1065353216), wasm2js_scratch_load_f32()) * Math_fround(1.899999976158142)) + HEAPF32[$4_1 >> 2]);
                    $5_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
                    HEAPF32[$4_1 >> 2] = $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1;
                    break block126;
                   }
                   $85($7_1, $27_1, 1050144);
                   wasm2js_trap();
                  }
                  if (HEAPU16[$0_1 + 28 >> 1] == 1) {
                   $11($3_1, 1050160, 5);
                   $0_1 = HEAPU8[$3_1 + 335 | 0];
                   HEAP8[$3_1 + 335 | 0] = $0_1 >>> 0 <= 4 ? 4 : $0_1;
                   $27_1 = HEAP32[$3_1 + 8 >> 2];
                  }
                  block134 : {
                   block133 : {
                    block127 : {
                     if ($7_1 >>> 0 < $27_1 >>> 0) {
                      $0_1 = HEAP32[$3_1 + 4 >> 2] + $10_1 | 0;
                      $17_1 = HEAPU8[$0_1 + 30 | 0];
                      $6_1 = 1 - $17_1 | 0;
                      if ($6_1 >>> 0 > 1) {
                       break block127
                      }
                      if (HEAPU16[$0_1 + 28 >> 1]) {
                       break block119
                      }
                      $16_1 = $0_1 + 33 | 0;
                      if (HEAPU8[$16_1 | 0]) {
                       break block119
                      }
                      $9_1 = $0_1 + 32 | 0;
                      $13_1 = HEAPU8[$9_1 | 0];
                      if (!$13_1) {
                       break block119
                      }
                      $1_1 = Math_imul($6_1, 92) + $24_1 | 0;
                      if (HEAPU16[$1_1 + 50 >> 1]) {
                       break block119
                      }
                      $5_1 = HEAPF32[$0_1 >> 2];
                      $19_1 = HEAPU8[$0_1 + 34 | 0];
                      $12_1 = HEAPU8[$0_1 + 31 | 0];
                      $27_1 = HEAP32[$0_1 + 20 >> 2];
                      $15_1 = HEAPF32[$0_1 + 16 >> 2];
                      $18_1 = HEAPF32[$0_1 + 12 >> 2];
                      $20_1 = HEAPF32[$0_1 + 8 >> 2];
                      $39_1 = HEAPF32[$0_1 + 4 >> 2];
                      $4_1 = HEAPU8[$1_1 + 82 | 0];
                      block128 : {
                       if ($4_1 >>> 0 > 22) {
                        break block128
                       }
                       if (1 << $4_1 & 6316032) {
                        break block119
                       }
                       if (($4_1 | 0) != 12) {
                        break block128
                       }
                       if (HEAPU8[$1_1 + 87 | 0]) {
                        break block119
                       }
                       if (HEAPU8[$1_1 + 71 | 0] > 3) {
                        break block119
                       }
                      }
                      if (Math_fround(Math_abs(Math_fround($5_1 - HEAPF32[$1_1 >> 2]))) > Math_fround(Math_fround($18_1 * Math_fround(.5)) + Math_fround(20.0))) {
                       break block119
                      }
                      $41_1 = HEAPF32[$1_1 + 4 >> 2];
                      $18_1 = $26($1_1);
                      if (Math_fround(Math_abs(Math_fround($39_1 - Math_fround($41_1 - Math_fround($18_1 * Math_fround(.5)))))) > Math_fround(Math_fround($15_1 + $18_1) * Math_fround(.5))) {
                       break block119
                      }
                      block130 : {
                       block129 : {
                        if ($12_1 >>> 0 > 8) {
                         break block129
                        }
                        if (!(1 << $12_1 & 352)) {
                         break block129
                        }
                        $4_1 = 1;
                        $15_1 = Math_fround(1.7999999523162842);
                        $21_1 = 0;
                        $18_1 = Math_fround(-8.399999618530273);
                        $1_1 = $19_1 & 1 ? 30 : 21;
                        break block130;
                       }
                       $21_1 = 1;
                       $1_1 = ($13_1 | 0) == 1;
                       $14_1 = $19_1 & 1;
                       $15_1 = $14_1 ? ($1_1 ? Math_fround(8.600000381469727) : Math_fround(2.5999999046325684)) : Math_fround(4.599999904632568);
                       $4_1 = $1_1 & $19_1;
                       $18_1 = Math_fround(-7.0);
                       $1_1 = $14_1 ? 30 : 21;
                      }
                      HEAP32[$8_1 >> 2] = 0;
                      HEAP32[$8_1 + 4 >> 2] = 0;
                      HEAP32[$8_1 + 8 >> 2] = 0;
                      HEAP32[$8_1 + 12 >> 2] = 0;
                      $13_1 = $13_1 - 1 | 0;
                      HEAP8[$9_1 | 0] = $13_1;
                      HEAP8[$16_1 | 0] = 9;
                      HEAP32[$2_1 + 236 >> 2] = 0;
                      HEAP32[$2_1 + 208 >> 2] = $27_1;
                      HEAP8[$2_1 + 248 | 0] = $19_1;
                      HEAP8[$2_1 + 247 | 0] = 1;
                      HEAP8[$2_1 + 246 | 0] = $4_1;
                      HEAP16[$2_1 + 242 >> 1] = 15;
                      HEAP16[$2_1 + 244 >> 1] = 0;
                      HEAP16[$2_1 + 240 >> 1] = $1_1;
                      HEAPF32[$2_1 + 232 >> 2] = $18_1;
                      HEAPF32[$2_1 + 228 >> 2] = $15_1;
                      block132 : {
                       block131 : {
                        if ($13_1 & 255) {
                         break block131
                        }
                        if (($12_1 | 0) == 7) {
                         break block131
                        }
                        if (!$21_1) {
                         break block132
                        }
                        HEAP16[$0_1 + 24 >> 1] = 0;
                        break block133;
                       }
                       if (($12_1 | 0) == 7) {
                        HEAP8[$9_1 | 0] = 0
                       }
                       if ($21_1) {
                        break block133
                       }
                      }
                      $0_1 = 0;
                      break block134;
                     }
                     $85($7_1, $27_1, 1050240);
                     wasm2js_trap();
                    }
                    $85($6_1, 2, 1050256);
                    wasm2js_trap();
                   }
                   $0_1 = 1;
                  }
                  $1_1 = HEAP32[($2_1 + 16 | 0) + ($6_1 << 2) >> 2];
                  HEAPF32[$2_1 + 124 >> 2] = $20_1;
                  HEAP32[$2_1 + 120 >> 2] = $0_1;
                  HEAPF32[$2_1 + 116 >> 2] = $5_1;
                  if (!$29($3_1, $17_1, $6_1, $2_1 + 208 | 0, $1_1, $2_1 + 116 | 0)) {
                   break block119
                  }
                  $0_1 = HEAP32[$3_1 + 8 >> 2];
                  if ($0_1 >>> 0 > $7_1 >>> 0) {
                   HEAP16[(HEAP32[$3_1 + 4 >> 2] + $10_1 | 0) + 24 >> 1] = 0;
                   break block119;
                  }
                  $85($7_1, $0_1, 1050272);
                  wasm2js_trap();
                 }
                 HEAP16[$19_1 >> 1] = 0;
                }
                $10_1 = $10_1 + 36 | 0;
                $7_1 = $7_1 + 1 | 0;
                if (($11_1 | 0) != ($7_1 | 0)) {
                 continue
                }
                break;
               };
              }
              $0_1 = 0;
              $1_1 = HEAP32[$3_1 + 8 >> 2];
              if ($1_1) {
               block135 : {
                $8_1 = HEAP32[$3_1 + 4 >> 2];
                $4_1 = $8_1 + 60 | 0;
                while (1) {
                 if (!HEAPU16[$4_1 - 36 >> 1]) {
                  if ($1_1 >>> 0 > $0_1 + 1 >>> 0) {
                   $1_1 = $1_1 + ($0_1 ^ -1) | 0;
                   while (1) {
                    if (HEAPU16[$4_1 >> 1]) {
                     $98($8_1 + Math_imul($0_1, 36) | 0, $4_1 - 24 | 0, 36);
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
                  break block135;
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
              if (HEAPU8[$3_1 + 326 | 0] != 3) {
               $0_1 = HEAP32[$3_1 + 304 >> 2];
               HEAP32[$3_1 + 304 >> 2] = $0_1 - (($0_1 | 0) != 0);
               $1_1 = HEAP32[$3_1 + 228 >> 2];
               $4_1 = HEAP32[$3_1 + 136 >> 2];
               block136 : {
                if ($0_1 >>> 0 < 2) {
                 break block136
                }
                if (($4_1 | 0) <= 0) {
                 break block136
                }
                if (($1_1 | 0) > 0) {
                 break block10
                }
               }
               $10_1 = ($4_1 | 0) <= 0;
               $8_1 = ($1_1 | 0) <= 0;
               $0_1 = 0;
               $4_1 = global$0 - 16 | 0;
               global$0 = $4_1;
               HEAP16[$3_1 + 320 >> 1] = 130;
               HEAP8[$3_1 + 327 | 0] = 2;
               HEAP32[$3_1 + 8 >> 2] = 0;
               $7_1 = 170;
               while (1) {
                HEAP16[$3_1 + $7_1 >> 1] = 0;
                $7_1 = $7_1 + 92 | 0;
                if (($7_1 | 0) != 354) {
                 continue
                }
                break;
               };
               block151 : {
                block150 : {
                 block147 : {
                  block149 : {
                   block142 : {
                    if ($8_1 | $10_1) {
                     $6_1 = $3_1 + 120 | 0;
                     HEAP8[$3_1 + 335 | 0] = 16;
                     HEAP8[$3_1 + 333 | 0] = 14;
                     HEAP8[$3_1 + 334 | 0] = 48;
                     $11($3_1, 1049989, 2);
                     HEAP16[$4_1 + 8 >> 1] = $10_1 | ($8_1 ? 256 : 0);
                     $19_1 = $4_1 + 8 | 0;
                     $7_1 = 0;
                     while (1) {
                      if (HEAPU8[$7_1 + $19_1 | 0]) {
                       $1_1 = $6_1 + Math_imul($7_1, 92) | 0;
                       HEAP16[$1_1 + 84 >> 1] = 0;
                       HEAP8[$1_1 + 69 | 0] = 0;
                       HEAP32[$1_1 + 44 >> 2] = 0;
                       HEAP8[$1_1 + 82 | 0] = 14;
                       HEAP8[$1_1 + 72 | 0] = 0;
                       HEAP32[$1_1 + 28 >> 2] = HEAP32[$1_1 + 28 >> 2] + 1;
                      }
                      $7_1 = 1;
                      $1_1 = $0_1;
                      $0_1 = 1;
                      if (!$1_1) {
                       continue
                      }
                      break;
                     };
                     block145 : {
                      block141 : {
                       block144 : {
                        block143 : {
                         block137 : {
                          if (!$10_1) {
                           if (!$8_1) {
                            break block137
                           }
                           HEAP8[$3_1 + 194 | 0] = HEAPU8[$3_1 + 194 | 0] + 1;
                           block139 : {
                            block140 : {
                             block138 : {
                              $1_1 = HEAP32[$3_1 + 136 >> 2] == HEAP32[$3_1 + 140 >> 2];
                              $0_1 = $1_1 ? 13 : 5;
                              if ($0_1 >>> 0 <= 2147483647) {
                               if ($0_1) {
                                break block138
                               }
                               HEAP32[$4_1 + 8 >> 2] = 1;
                               HEAP32[$4_1 + 4 >> 2] = 0;
                               $8_1 = 0;
                               break block139;
                              }
                              HEAP32[$4_1 + 4 >> 2] = 0;
                              break block140;
                             }
                             $8_1 = $52($0_1, 1);
                             if (!$8_1) {
                              HEAP32[$4_1 + 8 >> 2] = $0_1;
                              HEAP32[$4_1 + 4 >> 2] = 1;
                              break block140;
                             }
                             HEAP32[$4_1 + 8 >> 2] = $8_1;
                             HEAP32[$4_1 + 4 >> 2] = $0_1;
                             $8_1 = 0;
                             break block139;
                            }
                            $8_1 = 1;
                           }
                           HEAP32[$4_1 >> 2] = $8_1;
                           $8_1 = HEAP32[$4_1 + 4 >> 2];
                           if (HEAP32[$4_1 >> 2] == 1) {
                            break block141
                           }
                           $7_1 = HEAP32[$4_1 + 8 >> 2];
                           if ($0_1) {
                            $98($7_1, $1_1 ? 1049996 : 1049991, $0_1)
                           }
                           $4($3_1 + 24 | 0, 1, 1);
                           HEAP32[$3_1 + 32 >> 2] = $0_1;
                           HEAP32[$3_1 + 28 >> 2] = $7_1;
                           HEAP32[$3_1 + 24 >> 2] = $8_1;
                           HEAP32[$3_1 + 312 >> 2] = (HEAP32[$3_1 + 312 >> 2] + (HEAP32[$3_1 + 136 >> 2] + ($1_1 ? 2500 : 1e3) | 0) | 0) + Math_imul(HEAPU32[$3_1 + 304 >> 2] / 60 | 0, 10);
                           break block142;
                          }
                          if ($8_1) {
                           break block143
                          }
                         }
                         HEAP8[$3_1 + 286 | 0] = HEAPU8[$3_1 + 286 | 0] + 1;
                         $0_1 = $52(5, 1);
                         if (!$0_1) {
                          break block144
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
                         break block142;
                        }
                        $0_1 = $52(12, 1);
                        if (!$0_1) {
                         break block145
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
                        break block142;
                       }
                       $75(1, 5);
                       wasm2js_trap();
                      }
                      $75($8_1, HEAP32[$4_1 + 8 >> 2]);
                      wasm2js_trap();
                     }
                     $75(1, 12);
                     wasm2js_trap();
                    }
                    block148 : {
                     block146 : {
                      $0_1 = HEAP32[$3_1 + 140 >> 2];
                      $0_1 = (Math_imul(HEAP32[$3_1 + 136 >> 2], 1e3) | 0) / ((($0_1 | 0) <= 1 ? 1 : $0_1) | 0) | 0;
                      $1_1 = HEAP32[$3_1 + 232 >> 2];
                      $1_1 = (Math_imul(HEAP32[$3_1 + 228 >> 2], 1e3) | 0) / ((($1_1 | 0) <= 1 ? 1 : $1_1) | 0) | 0;
                      if (($0_1 | 0) <= ($1_1 | 0)) {
                       if (($0_1 | 0) < ($1_1 | 0)) {
                        break block146
                       }
                       $0_1 = $52(4, 1);
                       if (!$0_1) {
                        break block147
                       }
                       HEAP8[$0_1 | 0] = 68;
                       HEAP8[$0_1 + 1 | 0] = 82;
                       HEAP8[$0_1 + 2 | 0] = 65;
                       HEAP8[$0_1 + 3 | 0] = 87;
                       $4($3_1 + 24 | 0, 1, 1);
                       HEAP32[$3_1 + 32 >> 2] = 4;
                       HEAP32[$3_1 + 28 >> 2] = $0_1;
                       HEAP32[$3_1 + 24 >> 2] = 4;
                       break block148;
                      }
                      HEAP8[$3_1 + 294 | 0] = 14;
                      HEAP16[$3_1 + 296 >> 1] = 0;
                      HEAP8[$3_1 + 281 | 0] = 0;
                      HEAP32[$3_1 + 256 >> 2] = 0;
                      HEAP8[$3_1 + 284 | 0] = 0;
                      HEAP8[$3_1 + 194 | 0] = HEAPU8[$3_1 + 194 | 0] + 1;
                      HEAP32[$3_1 + 240 >> 2] = HEAP32[$3_1 + 240 >> 2] + 1;
                      $0_1 = $52(14, 1);
                      if (!$0_1) {
                       break block149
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
                      HEAP32[$3_1 + 312 >> 2] = HEAP32[$3_1 + 312 >> 2] + 800;
                      break block148;
                     }
                     HEAP8[$3_1 + 202 | 0] = 14;
                     HEAP16[$3_1 + 204 >> 1] = 0;
                     HEAP8[$3_1 + 189 | 0] = 0;
                     HEAP32[$3_1 + 164 >> 2] = 0;
                     HEAP8[$3_1 + 192 | 0] = 0;
                     HEAP8[$3_1 + 286 | 0] = HEAPU8[$3_1 + 286 | 0] + 1;
                     HEAP32[$3_1 + 148 >> 2] = HEAP32[$3_1 + 148 >> 2] + 1;
                     $0_1 = $52(15, 1);
                     if (!$0_1) {
                      break block150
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
                   break block151;
                  }
                  $75(1, 14);
                  wasm2js_trap();
                 }
                 $75(1, 4);
                 wasm2js_trap();
                }
                $75(1, 15);
                wasm2js_trap();
               }
               break block10;
              }
              $1_1 = 0;
              $8_1 = $3_1 + 120 | 0;
              $0_1 = 1;
              while (1) {
               $1_1 = $8_1 + Math_imul($1_1, 92) | 0;
               block152 : {
                if (HEAPU16[$1_1 + 60 >> 1]) {
                 break block152
                }
                $4_1 = HEAPU8[$1_1 + 82 | 0];
                if ($4_1 - 11 >>> 0 < 2) {
                 break block152
                }
                block153 : {
                 switch ($4_1 - 21 | 0) {
                 case 0:
                 case 2:
                  break block152;
                 default:
                  break block153;
                 };
                }
                $7_1 = HEAP32[$1_1 + 16 >> 2];
                $4_1 = HEAP32[$1_1 + 20 >> 2];
                if (($7_1 | 0) >= ($4_1 | 0)) {
                 break block152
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
              if (!(HEAPU32[$3_1 + 308 >> 2] % 6 | 0)) {
               $0_1 = HEAP32[$3_1 + 144 >> 2] + 1 | 0;
               $0_1 = ($0_1 | 0) > 0 ? $0_1 : 0;
               HEAP32[$3_1 + 144 >> 2] = ($0_1 | 0) >= 100 ? 100 : $0_1;
              }
              break block10;
             }
             $27($3_1, 0);
             $27($3_1, 1);
             $23($3_1);
             break block10;
            }
            $0_1 = 164;
            while (1) {
             $4_1 = $0_1 + $3_1 | 0;
             $1_1 = HEAPU16[$4_1 >> 1] + 1 | 0;
             HEAP16[$4_1 >> 1] = $1_1 >>> 0 >= 65535 ? 65535 : $1_1;
             $0_1 = $0_1 + 92 | 0;
             if (($0_1 | 0) != 348) {
              continue
             }
             break;
            };
            $0_1 = HEAPU16[$3_1 + 320 >> 1];
            HEAP16[$3_1 + 320 >> 1] = $0_1 - (($0_1 | 0) != 0);
            if ($0_1 >>> 0 > 1) {
             break block10
            }
            block166 : {
             block165 : {
              block164 : {
               block154 : {
                block163 : {
                 block155 : {
                  $0_1 = HEAPU8[$3_1 + 326 | 0] == 2 ? 1 : 2;
                  if ($0_1 >>> 0 > HEAPU8[$3_1 + 194 | 0]) {
                   if ($0_1 >>> 0 <= HEAPU8[$3_1 + 286 | 0]) {
                    break block154
                   }
                   $0_1 = HEAPU8[$3_1 + 332 | 0] + 1 | 0;
                   $4_1 = $0_1 >>> 0 >= 255 ? 255 : $0_1;
                   HEAP8[$3_1 + 332 | 0] = $4_1;
                   $8_1 = $3_1 + 48 | 0;
                   $7_1 = 0;
                   while (1) {
                    $0_1 = Math_imul($7_1, 92) + $24_1 | 0;
                    HEAP32[$0_1 + 28 >> 2] = 0;
                    HEAP32[$0_1 + 32 >> 2] = 0;
                    HEAP32[$0_1 + 12 >> 2] = 0;
                    HEAP32[$0_1 + 4 >> 2] = 1133772800;
                    HEAP32[$0_1 + 8 >> 2] = 0;
                    $1_1 = $27_1 & 1;
                    HEAPF32[$0_1 >> 2] = $1_1 ? Math_fround(420.0) : Math_fround(660.0);
                    HEAP32[$0_1 + 36 >> 2] = 0;
                    HEAP32[$0_1 + 44 >> 2] = 0;
                    HEAP32[$0_1 + 48 >> 2] = 0;
                    HEAP32[$0_1 + 52 >> 2] = 0;
                    HEAP32[$0_1 + 56 >> 2] = 0;
                    HEAP32[$0_1 + 60 >> 2] = 0;
                    HEAP32[$0_1 + 64 >> 2] = 0;
                    HEAP8[$0_1 + 69 | 0] = 0;
                    HEAP8[$0_1 + 70 | 0] = 0;
                    HEAP8[$0_1 + 71 | 0] = 0;
                    HEAP8[$0_1 + 72 | 0] = 0;
                    HEAP8[$0_1 + 68 | 0] = $1_1 ? 1 : -1;
                    HEAP8[$0_1 + 73 | 0] = 0;
                    HEAP8[$0_1 + 75 | 0] = 0;
                    HEAP8[$0_1 + 76 | 0] = 0;
                    HEAP8[$0_1 + 77 | 0] = 0;
                    HEAP8[$0_1 + 78 | 0] = 0;
                    HEAP8[$0_1 + 79 | 0] = 0;
                    HEAP8[$0_1 + 80 | 0] = 0;
                    HEAP8[$0_1 + 81 | 0] = 0;
                    HEAP8[$0_1 + 82 | 0] = 0;
                    HEAP8[$0_1 + 88 | 0] = 0;
                    HEAP32[$0_1 + 84 >> 2] = 0;
                    $10_1 = HEAP32[(HEAPU8[$0_1 + 83 | 0] << 2) + 1051160 >> 2];
                    HEAP32[$0_1 + 20 >> 2] = $10_1;
                    HEAP32[$0_1 + 16 >> 2] = $10_1;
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
                    $27_1 = 0;
                    $7_1 = 1;
                    if ($1_1) {
                     continue
                    }
                    break;
                   };
                   HEAP8[$3_1 + 325 | 0] = 0;
                   HEAP32[$3_1 + 20 >> 2] = 0;
                   HEAP32[$3_1 + 8 >> 2] = 0;
                   HEAP8[$3_1 + 327 | 0] = 0;
                   HEAP32[$3_1 + 304 >> 2] = 5940;
                   HEAP16[$3_1 + 320 >> 1] = 96;
                   if (($4_1 & 255) >>> 0 > 2) {
                    break block155
                   }
                   HEAP32[$2_1 + 120 >> 2] = 1;
                   HEAP32[$2_1 + 116 >> 2] = $3_1 + 332;
                   $8_1 = $2_1 + 208 | 0;
                   $7_1 = 0;
                   $10_1 = 0;
                   $4_1 = global$0 - 16 | 0;
                   global$0 = $4_1;
                   block162 : {
                    block159 : {
                     block161 : {
                      block160 : {
                       $6_1 = $2_1 + 116 | 0;
                       block157 : {
                        block156 : {
                         if ($6_1 & 1) {
                          $0_1 = $6_1 >>> 1 | 0;
                          break block156;
                         }
                         $0_1 = HEAPU8[1048636];
                         if (!$0_1) {
                          break block157
                         }
                         $1_1 = 1048636;
                         while (1) {
                          $1_1 = $1_1 + 1 | 0;
                          block158 : {
                           if ($0_1 << 24 >> 24 < 0) {
                            if (($0_1 & 255) == 128) {
                             $0_1 = HEAPU8[$1_1 | 0] | HEAPU8[$1_1 + 1 | 0] << 8;
                             $7_1 = $0_1 + $7_1 | 0;
                             $1_1 = ($0_1 + $1_1 | 0) + 2 | 0;
                             break block158;
                            }
                            $19_1 = ($0_1 & 3) << 24;
                            $1_1 = (($1_1 + (($19_1 << 5 & 1073741824 | $19_1 << 7) >>> 29 | 0) | 0) + ($0_1 >>> 1 & 2) | 0) + ($0_1 >>> 2 & 2) | 0;
                            $10_1 = !$7_1 | $10_1;
                            break block158;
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
                         if ($7_1 >>> 0 < 16 & $10_1) {
                          break block156
                         }
                         $10_1 = 0;
                         $0_1 = $7_1 << 1;
                         if (($0_1 | 0) < 0) {
                          break block159
                         }
                        }
                        if ($0_1) {
                         break block160
                        }
                       }
                       $1_1 = 1;
                       $0_1 = 0;
                       break block161;
                      }
                      $10_1 = 1;
                      $1_1 = $52($0_1, 1);
                      if (!$1_1) {
                       break block159
                      }
                     }
                     HEAP32[$4_1 + 8 >> 2] = 0;
                     HEAP32[$4_1 + 4 >> 2] = $1_1;
                     HEAP32[$4_1 >> 2] = $0_1;
                     if (!$84($4_1, 1051972, 1048636, $6_1)) {
                      break block162
                     }
                     $0_1 = global$0 - 32 | 0;
                     global$0 = $0_1;
                     HEAP32[$0_1 + 4 >> 2] = 86;
                     HEAP32[$0_1 >> 2] = 1052012;
                     HEAP32[$0_1 + 12 >> 2] = 1051996;
                     HEAP32[$0_1 + 8 >> 2] = $4_1 + 15;
                     HEAP32[$0_1 + 24 >> 2] = $0_1 + 8;
                     HEAP32[$0_1 + 28 >> 2] = 35;
                     HEAP32[$0_1 + 16 >> 2] = $0_1;
                     HEAP32[$0_1 + 20 >> 2] = 34;
                     $82(1048750, $0_1 + 16 | 0, 1052100);
                     wasm2js_trap();
                    }
                    $75($10_1, $0_1);
                    wasm2js_trap();
                   }
                   HEAP32[$8_1 + 8 >> 2] = HEAP32[$4_1 + 8 >> 2];
                   $0_1 = HEAP32[$4_1 + 4 >> 2];
                   HEAP32[$8_1 >> 2] = HEAP32[$4_1 >> 2];
                   HEAP32[$8_1 + 4 >> 2] = $0_1;
                   global$0 = $4_1 + 16 | 0;
                   $7_1 = HEAP32[$2_1 + 208 >> 2];
                   $0_1 = HEAP32[$2_1 + 212 >> 2];
                   $1_1 = HEAP32[$2_1 + 216 >> 2];
                   break block163;
                  }
                  HEAP8[$3_1 + 338 | 0] = 0;
                  HEAP8[$3_1 + 327 | 0] = 3;
                  $0_1 = $52(8, 1);
                  if (!$0_1) {
                   break block164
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
                 $0_1 = $52(11, 1);
                 if (!$0_1) {
                  break block165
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
               HEAP8[$3_1 + 338 | 0] = 1;
               HEAP8[$3_1 + 327 | 0] = 3;
               $0_1 = $52(6, 1);
               if (!$0_1) {
                break block166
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
              $75(1, 8);
              wasm2js_trap();
             }
             $75(1, 11);
             wasm2js_trap();
            }
            $75(1, 6);
            wasm2js_trap();
           }
           if (($0_1 & 65535) == 36) {
            $0_1 = $52(6, 1);
            if (!$0_1) {
             break block167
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
            $0_1 = HEAPU16[$3_1 + 320 >> 1];
           }
           $1_1 = $0_1;
           $0_1 = $0_1 & 65535;
           HEAP16[$3_1 + 320 >> 1] = $1_1 - (($0_1 | 0) != 0);
           if ($0_1 >>> 0 > 1) {
            break block10
           }
           HEAP32[$3_1 + 32 >> 2] = 0;
           HEAP8[$3_1 + 327 | 0] = 1;
          }
          global$0 = $2_1 + 400 | 0;
          break block168;
         }
         $75(1, 6);
         wasm2js_trap();
        }
        $1($34_1 + 4 | 0, $3_1);
        HEAP32[$31_1 >> 2] = HEAP32[$31_1 >> 2] + 1;
        $0_1 = HEAP32[$34_1 + 4 >> 2];
        if (($0_1 | 0) == -1) {
         break block1
        }
       }
       $1_1 = HEAP32[$34_1 + 12 >> 2];
       HEAP32[$43_1 + 4 >> 2] = HEAP32[$34_1 + 8 >> 2];
       HEAP32[$43_1 + 8 >> 2] = $1_1;
       HEAP32[$43_1 >> 2] = $0_1;
       global$0 = $34_1 + 16 | 0;
       break block169;
      }
      $91(1049420);
      wasm2js_trap();
     }
     $75(1, 2);
     wasm2js_trap();
    }
    $59();
    wasm2js_trap();
   }
   $0_1 = $3(HEAP32[$22_1 + 20 >> 2], HEAP32[$22_1 + 24 >> 2]);
   $4($43_1, 1, 1);
  }
  global$0 = $22_1 + 48 | 0;
  return $0_1 | 0;
 }
 
 function $47() {
  return $3(1050968, 21) | 0;
 }
 
 function $48($0_1, $1_1, $2_1, $3_1) {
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
             $2_1 = $53($2_1, $3_1);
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
              if (($5_1 | 0) == HEAP32[263226]) {
               break block5
              }
              if (($5_1 | 0) != HEAP32[263225]) {
               $8_1 = HEAP32[$5_1 + 4 >> 2];
               if ($8_1 & 2) {
                break block4
               }
               $8_1 = $8_1 & -8;
               $4_1 = $8_1 + $4_1 | 0;
               if ($4_1 >>> 0 < $1_1 >>> 0) {
                break block4
               }
               $56($5_1, $8_1);
               $5_1 = $4_1 - $1_1 | 0;
               if ($5_1 >>> 0 >= 16) {
                HEAP32[$6_1 >> 2] = $1_1 | HEAP32[$6_1 >> 2] & 1 | 2;
                $1_1 = $1_1 + $7_1 | 0;
                HEAP32[$1_1 + 4 >> 2] = $5_1 | 3;
                $4_1 = $4_1 + $7_1 | 0;
                HEAP32[$4_1 + 4 >> 2] = HEAP32[$4_1 + 4 >> 2] | 1;
                $57($1_1, $5_1);
                break block6;
               }
               HEAP32[$6_1 >> 2] = $4_1 | HEAP32[$6_1 >> 2] & 1 | 2;
               $1_1 = $4_1 + $7_1 | 0;
               HEAP32[$1_1 + 4 >> 2] = HEAP32[$1_1 + 4 >> 2] | 1;
               break block6;
              }
              $4_1 = $4_1 + HEAP32[263223] | 0;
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
              HEAP32[263225] = $1_1;
              HEAP32[263223] = $5_1;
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
             $57($1_1, $4_1);
             break block6;
            }
            $4_1 = $4_1 + HEAP32[263224] | 0;
            if ($4_1 >>> 0 > $1_1 >>> 0) {
             break block8
            }
            break block4;
           }
           $3_1 = $1_1 >>> 0 > $3_1 >>> 0 ? $3_1 : $1_1;
           if ($3_1) {
            $98($2_1, $0_1, $3_1)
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
           $81(1051728, 1051776);
           wasm2js_trap();
          }
          $81(1051664, 1051712);
          wasm2js_trap();
         }
         $81(1051728, 1051776);
         wasm2js_trap();
        }
        $81(1051664, 1051712);
        wasm2js_trap();
       }
       HEAP32[$6_1 >> 2] = $1_1 | $8_1 & 1 | 2;
       $5_1 = $1_1 + $7_1 | 0;
       $1_1 = $4_1 - $1_1 | 0;
       HEAP32[$5_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[263224] = $1_1;
       HEAP32[263226] = $5_1;
      }
      if (!$7_1) {
       break block4
      }
      break block2;
     }
     $1_1 = $54($3_1);
     if (!$1_1) {
      break block3
     }
     $2_1 = HEAP32[$6_1 >> 2];
     $2_1 = ($2_1 & 3 ? -4 : -8) + ($2_1 & -8) | 0;
     $2_1 = $2_1 >>> 0 > $3_1 >>> 0 ? $3_1 : $2_1;
     if ($2_1) {
      $98($1_1, $0_1, $2_1)
     }
     $2_1 = $1_1;
    }
    $55($0_1);
   }
   $0_1 = $2_1;
  }
  return $0_1;
 }
 
 function $49($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $4_1 = $2_1;
  $2_1 = $1_1 + $2_1 | 0;
  if ($4_1 >>> 0 > $2_1 >>> 0) {
   $75(0, 0);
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
       $1_1 = $48($8_1, $6_1, 1, $2_1);
       break block1;
      }
      if (!$2_1) {
       $1_1 = 1;
       break block2;
      }
      $1_1 = $52($2_1, 1);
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
   $75(HEAP32[$3_1 + 8 >> 2], HEAP32[$3_1 + 12 >> 2]);
   wasm2js_trap();
  }
  $1_1 = HEAP32[$3_1 + 8 >> 2];
  HEAP32[$0_1 >> 2] = $4_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $3_1 + 16 | 0;
 }
 
 function $50($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $5_1 = global$0 - 32 | 0;
  global$0 = $5_1;
  $7_1 = HEAP32[263118];
  HEAP32[263118] = $7_1 + 1;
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
          if (HEAPU8[1052452]) {
           break block
          }
          HEAP8[1052452] = 1;
          HEAP32[263112] = HEAP32[263112] + 1;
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
        $6_1 = HEAP32[263115];
        if (($6_1 | 0) < 0) {
         break block1
        }
        $7_1 = $6_1 + 1 | 0;
        if (($6_1 | 0) > ($7_1 | 0)) {
         break block4
        }
        HEAP32[263115] = $7_1;
        if (!HEAP32[263116]) {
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
        FUNCTION_TABLE[HEAP32[HEAP32[263117] + 20 >> 2]](HEAP32[263116], $5_1 + 16 | 0);
        break block5;
       }
       FUNCTION_TABLE[HEAP32[$1_1 + 24 >> 2]]($5_1, $0_1);
       wasm2js_trap();
      }
      $0_1 = HEAP32[263115];
      HEAP32[263115] = $0_1 - 1;
      if (($0_1 | 0) <= 0) {
       break block6
      }
      HEAP8[1052452] = 0;
      if ($3_1) {
       break block7
      }
     }
     wasm2js_trap();
    }
    $0_1 = global$0 - 16 | 0;
    global$0 = $0_1;
    HEAP32[$0_1 + 4 >> 2] = 28;
    HEAP32[$0_1 >> 2] = 1051792;
    HEAP32[$0_1 + 8 >> 2] = $0_1;
    HEAP32[$0_1 + 12 >> 2] = 34;
    $82(1048754, $0_1 + 8 | 0, 1051820);
    wasm2js_trap();
   }
   $82(1051880, 77, 1051920);
   wasm2js_trap();
  }
  wasm2js_trap();
 }
 
 function $51($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP8[1052928] = 1;
 }
 
 function $52($0_1, $1_1) {
  if ($1_1 >>> 0 >= 9) {
   return $53($1_1, $0_1)
  }
  return $54($0_1);
 }
 
 function $53($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $0_1 = $0_1 >>> 0 <= 16 ? 16 : $0_1;
  block : {
   if (-65587 - $0_1 >>> 0 <= $1_1 >>> 0) {
    break block
   }
   $4_1 = $1_1 >>> 0 < 11 ? 16 : $1_1 + 11 & -8;
   $2_1 = $54(($4_1 + $0_1 | 0) + 12 | 0);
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
     $57($1_1, $2_1);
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
    $57($1_1, $4_1);
   }
   $3_1 = $0_1 + 8 | 0;
  }
  return $3_1;
 }
 
 function $54($0_1) {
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
      $8_1 = HEAP32[263222];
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
          $4_1 = HEAP32[263221];
          $5_1 = $0_1 >>> 0 < 11 ? 16 : $0_1 + 11 & 504;
          $0_1 = $5_1 >>> 3 | 0;
          $1_1 = $4_1 >>> $0_1 | 0;
          if ($1_1 & 3) {
           $6_1 = $0_1 + (($1_1 ^ -1) & 1) | 0;
           $1_1 = $6_1 << 3;
           $0_1 = $1_1 + 1052620 | 0;
           $2_1 = HEAP32[$1_1 + 1052628 >> 2];
           $3_1 = HEAP32[$2_1 + 8 >> 2];
           if (($0_1 | 0) == ($3_1 | 0)) {
            break block3
           }
           HEAP32[$3_1 + 12 >> 2] = $0_1;
           HEAP32[$0_1 + 8 >> 2] = $3_1;
           break block4;
          }
          if (HEAPU32[263223] >= $5_1 >>> 0) {
           break block1
          }
          if ($1_1) {
           break block5
          }
          $0_1 = HEAP32[263222];
          if (!$0_1) {
           break block1
          }
          if ($0_1) {
           $0_1 = 31 - Math_clz32($0_1 - 1 ^ $0_1) | 0
          } else {
           $0_1 = 32
          }
          $1_1 = HEAP32[($0_1 << 2) + 1052476 >> 2];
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
            $1_1 = (HEAP32[$2_1 + 28 >> 2] << 2) + 1052476 | 0;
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
         (wasm2js_i32$0 = 1052884, wasm2js_i32$1 = __wasm_rotl_i32($6_1) & $4_1), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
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
       $2_1 = $1_1 + 1052620 | 0;
       $0_1 = HEAP32[$1_1 + 1052628 >> 2];
       $3_1 = HEAP32[$0_1 + 8 >> 2];
       block12 : {
        if (($2_1 | 0) != ($3_1 | 0)) {
         HEAP32[$3_1 + 12 >> 2] = $2_1;
         HEAP32[$2_1 + 8 >> 2] = $3_1;
         break block12;
        }
        (wasm2js_i32$0 = 1052884, wasm2js_i32$1 = __wasm_rotl_i32($6_1) & $4_1), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
       }
       HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
       $7_1 = $0_1 + $5_1 | 0;
       $6_1 = $1_1 - $5_1 | 0;
       HEAP32[$7_1 + 4 >> 2] = $6_1 | 1;
       HEAP32[$0_1 + $1_1 >> 2] = $6_1;
       $2_1 = HEAP32[263223];
       if ($2_1) {
        $1_1 = HEAP32[263225];
        $4_1 = HEAP32[263221];
        $3_1 = 1 << ($2_1 >>> 3);
        block13 : {
         if (!($4_1 & $3_1)) {
          HEAP32[263221] = $3_1 | $4_1;
          $3_1 = ($2_1 & -8) + 1052620 | 0;
          $4_1 = $3_1;
          break block13;
         }
         $2_1 = $2_1 & -8;
         $4_1 = $2_1 + 1052620 | 0;
         $3_1 = HEAP32[$2_1 + 1052628 >> 2];
        }
        HEAP32[$4_1 + 8 >> 2] = $1_1;
        HEAP32[$3_1 + 12 >> 2] = $1_1;
        HEAP32[$1_1 + 12 >> 2] = $4_1;
        HEAP32[$1_1 + 8 >> 2] = $3_1;
       }
       $0_1 = $0_1 + 8 | 0;
       HEAP32[263225] = $7_1;
       HEAP32[263223] = $6_1;
       break block;
      }
      (wasm2js_i32$0 = 1052888, wasm2js_i32$1 = HEAP32[263222] & __wasm_rotl_i32(HEAP32[$2_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
     }
     block16 : {
      block14 : {
       if ($3_1 >>> 0 >= 16) {
        HEAP32[$2_1 + 4 >> 2] = $5_1 | 3;
        $6_1 = $2_1 + $5_1 | 0;
        HEAP32[$6_1 + 4 >> 2] = $3_1 | 1;
        HEAP32[$3_1 + $6_1 >> 2] = $3_1;
        $1_1 = HEAP32[263223];
        if (!$1_1) {
         break block14
        }
        $0_1 = HEAP32[263225];
        $4_1 = HEAP32[263221];
        $7_1 = 1 << ($1_1 >>> 3);
        block15 : {
         if (!($4_1 & $7_1)) {
          HEAP32[263221] = $4_1 | $7_1;
          $4_1 = ($1_1 & -8) + 1052620 | 0;
          $1_1 = $4_1;
          break block15;
         }
         $4_1 = $1_1 & -8;
         $1_1 = $4_1 + 1052620 | 0;
         $4_1 = HEAP32[$4_1 + 1052628 >> 2];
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
      HEAP32[263225] = $6_1;
      HEAP32[263223] = $3_1;
     }
     $0_1 = $2_1 + 8 | 0;
     if (!$0_1) {
      break block1
     }
     break block;
    }
    $3_1 = 0 - $5_1 | 0;
    $2_1 = HEAP32[($7_1 << 2) + 1052476 >> 2];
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
       $0_1 = HEAP32[($0_1 << 2) + 1052476 >> 2];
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
    $0_1 = HEAP32[263223];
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
      $2_1 = (HEAP32[$1_1 + 28 >> 2] << 2) + 1052476 | 0;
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
     (wasm2js_i32$0 = 1052888, wasm2js_i32$1 = HEAP32[263222] & __wasm_rotl_i32(HEAP32[$1_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
    }
    block26 : {
     if ($3_1 >>> 0 >= 16) {
      HEAP32[$1_1 + 4 >> 2] = $5_1 | 3;
      $0_1 = $1_1 + $5_1 | 0;
      HEAP32[$0_1 + 4 >> 2] = $3_1 | 1;
      HEAP32[$0_1 + $3_1 >> 2] = $3_1;
      if ($3_1 >>> 0 >= 256) {
       $58($0_1, $3_1);
       break block26;
      }
      $2_1 = HEAP32[263221];
      $4_1 = 1 << ($3_1 >>> 3);
      block27 : {
       if (!($2_1 & $4_1)) {
        HEAP32[263221] = $2_1 | $4_1;
        $3_1 = ($3_1 & 248) + 1052620 | 0;
        $2_1 = $3_1;
        break block27;
       }
       $4_1 = $3_1 & 248;
       $2_1 = $4_1 + 1052620 | 0;
       $3_1 = HEAP32[$4_1 + 1052628 >> 2];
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
        $1_1 = HEAP32[263223];
        if ($1_1 >>> 0 < $5_1 >>> 0) {
         $0_1 = HEAP32[263224];
         if ($0_1 >>> 0 <= $5_1 >>> 0) {
          $0_1 = $9_1 + 4 | 0;
          block29 : {
           block28 : {
            $1_1 = $5_1 + 65583 & -65536;
            if (!$1_1) {
             break block28
            }
            $4_1 = HEAPU8[1052929];
            HEAP8[1052929] = 1;
            $2_1 = 1052944;
            if ($1_1 >>> 0 > 61168) {
             break block28
            }
            if ($4_1) {
             break block28
            }
            $3_1 = 61168;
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
          $0_1 = $4_1 + HEAP32[263227] | 0;
          HEAP32[263227] = $0_1;
          $2_1 = HEAP32[263228];
          HEAP32[263228] = $0_1 >>> 0 > $2_1 >>> 0 ? $0_1 : $2_1;
          block31 : {
           block30 : {
            $2_1 = HEAP32[263226];
            if ($2_1) {
             $0_1 = 1052604;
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
            $0_1 = HEAP32[263230];
            if (!($0_1 >>> 0 <= $1_1 >>> 0 ? $0_1 : 0)) {
             HEAP32[263230] = $1_1
            }
            HEAP32[263231] = 4095;
            HEAP32[263154] = $6_1;
            HEAP32[263152] = $4_1;
            HEAP32[263151] = $1_1;
            HEAP32[263158] = 1052620;
            HEAP32[263160] = 1052628;
            HEAP32[263157] = 1052620;
            HEAP32[263162] = 1052636;
            HEAP32[263159] = 1052628;
            HEAP32[263164] = 1052644;
            HEAP32[263161] = 1052636;
            HEAP32[263166] = 1052652;
            HEAP32[263163] = 1052644;
            HEAP32[263168] = 1052660;
            HEAP32[263165] = 1052652;
            HEAP32[263170] = 1052668;
            HEAP32[263167] = 1052660;
            HEAP32[263172] = 1052676;
            HEAP32[263169] = 1052668;
            HEAP32[263174] = 1052684;
            HEAP32[263171] = 1052676;
            HEAP32[263173] = 1052684;
            HEAP32[263176] = 1052692;
            HEAP32[263175] = 1052692;
            HEAP32[263178] = 1052700;
            HEAP32[263177] = 1052700;
            HEAP32[263180] = 1052708;
            HEAP32[263179] = 1052708;
            HEAP32[263182] = 1052716;
            HEAP32[263181] = 1052716;
            HEAP32[263184] = 1052724;
            HEAP32[263183] = 1052724;
            HEAP32[263186] = 1052732;
            HEAP32[263185] = 1052732;
            HEAP32[263188] = 1052740;
            HEAP32[263187] = 1052740;
            HEAP32[263190] = 1052748;
            HEAP32[263192] = 1052756;
            HEAP32[263189] = 1052748;
            HEAP32[263194] = 1052764;
            HEAP32[263191] = 1052756;
            HEAP32[263196] = 1052772;
            HEAP32[263193] = 1052764;
            HEAP32[263198] = 1052780;
            HEAP32[263195] = 1052772;
            HEAP32[263200] = 1052788;
            HEAP32[263197] = 1052780;
            HEAP32[263202] = 1052796;
            HEAP32[263199] = 1052788;
            HEAP32[263204] = 1052804;
            HEAP32[263201] = 1052796;
            HEAP32[263206] = 1052812;
            HEAP32[263203] = 1052804;
            HEAP32[263208] = 1052820;
            HEAP32[263205] = 1052812;
            HEAP32[263210] = 1052828;
            HEAP32[263207] = 1052820;
            HEAP32[263212] = 1052836;
            HEAP32[263209] = 1052828;
            HEAP32[263214] = 1052844;
            HEAP32[263211] = 1052836;
            HEAP32[263216] = 1052852;
            HEAP32[263213] = 1052844;
            HEAP32[263218] = 1052860;
            HEAP32[263215] = 1052852;
            HEAP32[263220] = 1052868;
            HEAP32[263217] = 1052860;
            $0_1 = $1_1 + 15 & -8;
            $2_1 = $0_1 - 8 | 0;
            HEAP32[263226] = $2_1;
            HEAP32[263219] = 1052868;
            $4_1 = $4_1 - 40 | 0;
            $0_1 = ($4_1 + ($1_1 - $0_1 | 0) | 0) + 8 | 0;
            HEAP32[263224] = $0_1;
            HEAP32[$2_1 + 4 >> 2] = $0_1 | 1;
            HEAP32[($1_1 + $4_1 | 0) + 4 >> 2] = 40;
            HEAP32[263229] = 2097152;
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
          $0_1 = HEAP32[263230];
          HEAP32[263230] = $0_1 >>> 0 < $1_1 >>> 0 ? $0_1 : $1_1;
          $3_1 = $1_1 + $4_1 | 0;
          $0_1 = 1052604;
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
           $0_1 = 1052604;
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
           HEAP32[263226] = $3_1;
           $8_1 = $4_1 - 40 | 0;
           $0_1 = ($8_1 + ($1_1 - $0_1 | 0) | 0) + 8 | 0;
           HEAP32[263224] = $0_1;
           HEAP32[$3_1 + 4 >> 2] = $0_1 | 1;
           HEAP32[($1_1 + $8_1 | 0) + 4 >> 2] = 40;
           HEAP32[263229] = 2097152;
           $0_1 = ($7_1 - 32 & -8) - 8 | 0;
           $3_1 = $0_1 >>> 0 < $2_1 + 16 >>> 0 ? $2_1 : $0_1;
           HEAP32[$3_1 + 4 >> 2] = 27;
           $8_1 = HEAP32[263152];
           $11_1 = HEAP32[263151];
           $0_1 = HEAP32[263154];
           $10_1 = $3_1 + 16 | 0;
           HEAP32[$10_1 >> 2] = HEAP32[263153];
           HEAP32[$10_1 + 4 >> 2] = $0_1;
           $0_1 = $3_1 + 8 | 0;
           HEAP32[$0_1 >> 2] = $11_1;
           HEAP32[$0_1 + 4 >> 2] = $8_1;
           HEAP32[263154] = $6_1;
           HEAP32[263152] = $4_1;
           HEAP32[263151] = $1_1;
           HEAP32[263153] = $0_1;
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
            $58($2_1, $0_1);
            break block32;
           }
           $1_1 = HEAP32[263221];
           $4_1 = 1 << ($0_1 >>> 3);
           block37 : {
            if (!($1_1 & $4_1)) {
             HEAP32[263221] = $1_1 | $4_1;
             $0_1 = ($0_1 & 248) + 1052620 | 0;
             $1_1 = $0_1;
             break block37;
            }
            $0_1 = $0_1 & 248;
            $1_1 = $0_1 + 1052620 | 0;
            $0_1 = HEAP32[$0_1 + 1052628 >> 2];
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
          if (HEAP32[263226] == ($3_1 | 0)) {
           break block38
          }
          if (HEAP32[263225] == ($3_1 | 0)) {
           break block39
          }
          $2_1 = HEAP32[$3_1 + 4 >> 2];
          if (($2_1 & 3) == 1) {
           $1_1 = $2_1 & -8;
           $56($3_1, $1_1);
           $5_1 = $1_1 + $5_1 | 0;
           $3_1 = $1_1 + $3_1 | 0;
           $2_1 = HEAP32[$3_1 + 4 >> 2];
          }
          HEAP32[$3_1 + 4 >> 2] = $2_1 & -2;
          HEAP32[$0_1 + 4 >> 2] = $5_1 | 1;
          HEAP32[$0_1 + $5_1 >> 2] = $5_1;
          if ($5_1 >>> 0 >= 256) {
           $58($0_1, $5_1);
           break block40;
          }
          $1_1 = HEAP32[263221];
          $2_1 = 1 << ($5_1 >>> 3);
          block41 : {
           if (!($1_1 & $2_1)) {
            HEAP32[263221] = $1_1 | $2_1;
            $5_1 = ($5_1 & 248) + 1052620 | 0;
            $3_1 = $5_1;
            break block41;
           }
           $1_1 = $5_1 & 248;
           $3_1 = $1_1 + 1052620 | 0;
           $5_1 = HEAP32[$1_1 + 1052628 >> 2];
          }
          HEAP32[$3_1 + 8 >> 2] = $0_1;
          HEAP32[$5_1 + 12 >> 2] = $0_1;
          HEAP32[$0_1 + 12 >> 2] = $3_1;
          HEAP32[$0_1 + 8 >> 2] = $5_1;
          break block40;
         }
         $1_1 = $0_1 - $5_1 | 0;
         HEAP32[263224] = $1_1;
         $0_1 = HEAP32[263226];
         $2_1 = $0_1 + $5_1 | 0;
         HEAP32[263226] = $2_1;
         HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
         HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
         $0_1 = $0_1 + 8 | 0;
         break block;
        }
        $0_1 = HEAP32[263225];
        $2_1 = $1_1 - $5_1 | 0;
        block42 : {
         if ($2_1 >>> 0 <= 15) {
          HEAP32[263225] = 0;
          HEAP32[263223] = 0;
          HEAP32[$0_1 + 4 >> 2] = $1_1 | 3;
          $1_1 = $0_1 + $1_1 | 0;
          HEAP32[$1_1 + 4 >> 2] = HEAP32[$1_1 + 4 >> 2] | 1;
          break block42;
         }
         HEAP32[263223] = $2_1;
         $4_1 = $0_1 + $5_1 | 0;
         HEAP32[263225] = $4_1;
         HEAP32[$4_1 + 4 >> 2] = $2_1 | 1;
         HEAP32[$0_1 + $1_1 >> 2] = $2_1;
         HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
        }
        $0_1 = $0_1 + 8 | 0;
        break block;
       }
       HEAP32[$0_1 + 4 >> 2] = $4_1 + $7_1;
       $0_1 = HEAP32[263226];
       $1_1 = $0_1 + 15 & -8;
       $2_1 = $1_1 - 8 | 0;
       HEAP32[263226] = $2_1;
       $4_1 = $4_1 + HEAP32[263224] | 0;
       $1_1 = ($4_1 + ($0_1 - $1_1 | 0) | 0) + 8 | 0;
       HEAP32[263224] = $1_1;
       HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[($0_1 + $4_1 | 0) + 4 >> 2] = 40;
       HEAP32[263229] = 2097152;
       break block32;
      }
      HEAP32[263226] = $0_1;
      $1_1 = HEAP32[263224] + $5_1 | 0;
      HEAP32[263224] = $1_1;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      break block40;
     }
     HEAP32[263225] = $0_1;
     $1_1 = HEAP32[263223] + $5_1 | 0;
     HEAP32[263223] = $1_1;
     HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
     HEAP32[$0_1 + $1_1 >> 2] = $1_1;
    }
    $0_1 = $4_1 + 8 | 0;
    break block;
   }
   $0_1 = 0;
   $1_1 = HEAP32[263224];
   if ($1_1 >>> 0 <= $5_1 >>> 0) {
    break block
   }
   $1_1 = $1_1 - $5_1 | 0;
   HEAP32[263224] = $1_1;
   $0_1 = HEAP32[263226];
   $2_1 = $0_1 + $5_1 | 0;
   HEAP32[263226] = $2_1;
   HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
   HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
   $0_1 = $0_1 + 8 | 0;
  }
  global$0 = $9_1 + 16 | 0;
  return $0_1;
 }
 
 function $55($0_1) {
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
    if (($1_1 | 0) == HEAP32[263225]) {
     if ((HEAP32[$2_1 + 4 >> 2] & 3) != 3) {
      break block
     }
     HEAP32[263223] = $0_1;
     HEAP32[$2_1 + 4 >> 2] = HEAP32[$2_1 + 4 >> 2] & -2;
     HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
     HEAP32[$2_1 >> 2] = $0_1;
     return;
    }
    $56($1_1, $3_1);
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
           if (($2_1 | 0) == HEAP32[263226]) {
            break block2
           }
           if (($2_1 | 0) == HEAP32[263225]) {
            break block3
           }
           $4_1 = $2_1;
           $2_1 = $3_1 & -8;
           $56($4_1, $2_1);
           $0_1 = $0_1 + $2_1 | 0;
           HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
           HEAP32[$0_1 + $1_1 >> 2] = $0_1;
           if (HEAP32[263225] != ($1_1 | 0)) {
            break block4
           }
           HEAP32[263223] = $0_1;
           return;
          }
          HEAP32[$2_1 + 4 >> 2] = $3_1 & -2;
          HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
          HEAP32[$0_1 + $1_1 >> 2] = $0_1;
         }
         if ($0_1 >>> 0 < 256) {
          break block5
         }
         $58($1_1, $0_1);
         $0_1 = HEAP32[263231] - 1 | 0;
         HEAP32[263231] = $0_1;
         if ($0_1) {
          break block1
         }
         $0_1 = HEAP32[263153];
         if ($0_1) {
          break block6
         }
         $0_1 = 4095;
         break block7;
        }
        HEAP32[263226] = $1_1;
        $0_1 = HEAP32[263224] + $0_1 | 0;
        HEAP32[263224] = $0_1;
        HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
        if (HEAP32[263225] == ($1_1 | 0)) {
         HEAP32[263223] = 0;
         HEAP32[263225] = 0;
        }
        $2_1 = HEAP32[263229];
        if ($2_1 >>> 0 >= $0_1 >>> 0) {
         break block1
        }
        $0_1 = HEAP32[263226];
        if (!$0_1) {
         break block1
        }
        $3_1 = HEAP32[263224];
        if ($3_1 >>> 0 < 41) {
         break block8
        }
        $1_1 = 1052604;
        while (1) {
         $4_1 = HEAP32[$1_1 >> 2];
         if ($0_1 >>> 0 >= $4_1 >>> 0 & $0_1 >>> 0 < HEAP32[$1_1 + 4 >> 2] + $4_1 >>> 0) {
          break block8
         }
         $1_1 = HEAP32[$1_1 + 8 >> 2];
         continue;
        };
       }
       HEAP32[263225] = $1_1;
       $0_1 = HEAP32[263223] + $0_1 | 0;
       HEAP32[263223] = $0_1;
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
     HEAP32[263231] = $0_1;
     return;
    }
    $2_1 = HEAP32[263221];
    $3_1 = 1 << ($0_1 >>> 3);
    block9 : {
     if (!($2_1 & $3_1)) {
      HEAP32[263221] = $2_1 | $3_1;
      $0_1 = ($0_1 & 248) + 1052620 | 0;
      $2_1 = $0_1;
      break block9;
     }
     $0_1 = $0_1 & 248;
     $2_1 = $0_1 + 1052620 | 0;
     $0_1 = HEAP32[$0_1 + 1052628 >> 2];
    }
    HEAP32[$2_1 + 8 >> 2] = $1_1;
    HEAP32[$0_1 + 12 >> 2] = $1_1;
    HEAP32[$1_1 + 12 >> 2] = $2_1;
    HEAP32[$1_1 + 8 >> 2] = $0_1;
    return;
   }
   $0_1 = HEAP32[263153];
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
   HEAP32[263231] = $0_1;
   if ($2_1 >>> 0 >= $3_1 >>> 0) {
    break block1
   }
   HEAP32[263229] = -1;
  }
 }
 
 function $56($0_1, $1_1) {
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
       $1_1 = (HEAP32[$0_1 + 28 >> 2] << 2) + 1052476 | 0;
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
     (wasm2js_i32$0 = 1052884, wasm2js_i32$1 = HEAP32[263221] & __wasm_rotl_i32($1_1 >>> 3 | 0)), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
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
  (wasm2js_i32$0 = 1052888, wasm2js_i32$1 = HEAP32[263222] & __wasm_rotl_i32(HEAP32[$0_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
 }
 
 function $57($0_1, $1_1) {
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
     if (($0_1 | 0) == HEAP32[263225]) {
      if ((HEAP32[$2_1 + 4 >> 2] & 3) != 3) {
       break block
      }
      HEAP32[263223] = $1_1;
      HEAP32[$2_1 + 4 >> 2] = HEAP32[$2_1 + 4 >> 2] & -2;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      HEAP32[$2_1 >> 2] = $1_1;
      return;
     }
     $56($0_1, $3_1);
    }
    block2 : {
     $3_1 = HEAP32[$2_1 + 4 >> 2];
     block4 : {
      if (!($3_1 & 2)) {
       if (($2_1 | 0) == HEAP32[263226]) {
        break block2
       }
       if (($2_1 | 0) == HEAP32[263225]) {
        break block3
       }
       $4_1 = $2_1;
       $2_1 = $3_1 & -8;
       $56($4_1, $2_1);
       $1_1 = $1_1 + $2_1 | 0;
       HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[$0_1 + $1_1 >> 2] = $1_1;
       if (HEAP32[263225] != ($0_1 | 0)) {
        break block4
       }
       HEAP32[263223] = $1_1;
       return;
      }
      HEAP32[$2_1 + 4 >> 2] = $3_1 & -2;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      HEAP32[$0_1 + $1_1 >> 2] = $1_1;
     }
     if ($1_1 >>> 0 >= 256) {
      $58($0_1, $1_1);
      return;
     }
     $2_1 = HEAP32[263221];
     $3_1 = 1 << ($1_1 >>> 3);
     block5 : {
      if (!($2_1 & $3_1)) {
       HEAP32[263221] = $2_1 | $3_1;
       $1_1 = ($1_1 & 248) + 1052620 | 0;
       $2_1 = $1_1;
       break block5;
      }
      $1_1 = $1_1 & 248;
      $2_1 = $1_1 + 1052620 | 0;
      $1_1 = HEAP32[$1_1 + 1052628 >> 2];
     }
     HEAP32[$2_1 + 8 >> 2] = $0_1;
     HEAP32[$1_1 + 12 >> 2] = $0_1;
     HEAP32[$0_1 + 12 >> 2] = $2_1;
     HEAP32[$0_1 + 8 >> 2] = $1_1;
     return;
    }
    HEAP32[263226] = $0_1;
    $1_1 = HEAP32[263224] + $1_1 | 0;
    HEAP32[263224] = $1_1;
    HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
    if (HEAP32[263225] != ($0_1 | 0)) {
     break block1
    }
    HEAP32[263223] = 0;
    HEAP32[263225] = 0;
   }
   return;
  }
  HEAP32[263225] = $0_1;
  $1_1 = HEAP32[263223] + $1_1 | 0;
  HEAP32[263223] = $1_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
  HEAP32[$0_1 + $1_1 >> 2] = $1_1;
 }
 
 function $58($0_1, $1_1) {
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
  $3_1 = ($0_1 << 2) + 1052476 | 0;
  $4_1 = 1 << $0_1;
  if (!($4_1 & HEAP32[263222])) {
   HEAP32[$3_1 >> 2] = $2_1;
   HEAP32[$2_1 + 24 >> 2] = $3_1;
   HEAP32[$2_1 + 12 >> 2] = $2_1;
   HEAP32[$2_1 + 8 >> 2] = $2_1;
   HEAP32[263222] = $4_1 | HEAP32[263222];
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
 
 function $59() {
  var $0_1 = 0;
  $0_1 = global$0 - 16 | 0;
  global$0 = $0_1;
  HEAP32[$0_1 >> 2] = $0_1 + 15;
  HEAP32[$0_1 + 4 >> 2] = 10;
  $82(1048675, $0_1, 1049256);
  wasm2js_trap();
 }
 
 function $60($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0;
  $0_1 = global$0 - 16 | 0;
  global$0 = $0_1;
  $3_1 = FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1051852, 11) | 0;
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
     $3_1 = FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1052138, 2) | 0;
     break block;
    }
    $3_1 = FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1052137, 1) | 0;
   }
   $1_1 = $3_1;
   HEAP8[$2_1 + 4 | 0] = $1_1;
  }
  global$0 = $0_1 + 16 | 0;
  return $1_1 & 1;
 }
 
 function $61($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $1_1 = HEAP32[262915];
  HEAP32[$0_1 + 8 >> 2] = 0 | HEAP32[262914];
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $1_1 = HEAP32[262913];
  HEAP32[$0_1 >> 2] = HEAP32[262912];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
 }
 
 function $62($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $1_1 = HEAP32[262911];
  HEAP32[$0_1 + 8 >> 2] = 0 | HEAP32[262910];
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $1_1 = HEAP32[262909];
  HEAP32[$0_1 >> 2] = HEAP32[262908];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
 }
 
 function $63($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  if (HEAP32[$0_1 >> 2] != -1) {
   return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], HEAP32[$0_1 + 4 >> 2], HEAP32[$0_1 + 8 >> 2]) | 0
  }
  $0_1 = HEAP32[HEAP32[$0_1 + 12 >> 2] >> 2];
  return $84(HEAP32[$1_1 >> 2], HEAP32[$1_1 + 4 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $64($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP32[$0_1 + 4 >> 2] = 1051836;
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $65($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0;
  $2_1 = $0_1;
  $0_1 = HEAP32[$1_1 + 4 >> 2];
  HEAP32[$2_1 >> 2] = HEAP32[$1_1 >> 2];
  HEAP32[$2_1 + 4 >> 2] = $0_1;
 }
 
 function $66($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0;
  $2_1 = HEAP32[$1_1 + 4 >> 2];
  $3_1 = HEAP32[$1_1 >> 2];
  $1_1 = $52(8, 4);
  if (!$1_1) {
   $76(4, 8);
   wasm2js_trap();
  }
  HEAP32[$1_1 + 4 >> 2] = $2_1;
  HEAP32[$1_1 >> 2] = $3_1;
  HEAP32[$0_1 + 4 >> 2] = 1051836;
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $67($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $68($0_1, $1_1) {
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
   $49($0_1, $5_1, $3_1)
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
 
 function $69($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0;
  $3_1 = HEAP32[$0_1 + 8 >> 2];
  block1 : {
   block : {
    if (HEAP32[$0_1 >> 2] - $3_1 >>> 0 < $2_1 >>> 0) {
     $49($0_1, $3_1, $2_1);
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
   $98(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1);
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
  return 0;
 }
 
 function $70($0_1, $1_1) {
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
   $84($2_1 + 20 | 0, 1051552, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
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
  HEAP32[$0_1 + 4 >> 2] = 1051864;
  HEAP32[$0_1 >> 2] = $1_1;
  global$0 = $2_1 + 32 | 0;
 }
 
 function $71($0_1, $1_1) {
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
   $84($2_1 + 16 | 0, 1051552, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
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
  $1_1 = $52(12, 4);
  if (!$1_1) {
   $76(4, 12);
   wasm2js_trap();
  }
  HEAP32[$1_1 + 8 >> 2] = HEAP32[$2_1 + 24 >> 2];
  $4_1 = HEAP32[$2_1 + 20 >> 2];
  HEAP32[$1_1 >> 2] = HEAP32[$2_1 + 16 >> 2];
  HEAP32[$1_1 + 4 >> 2] = $4_1;
  HEAP32[$0_1 + 4 >> 2] = 1051864;
  HEAP32[$0_1 >> 2] = $1_1;
  global$0 = $2_1 + 32 | 0;
 }
 
 function $72($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP32[$0_1 >> 2] = 0;
 }
 
 function $73($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $84($0_1, 1051552, $1_1, $2_1) | 0;
 }
 
 function $74($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $1_1 = $1_1 + $2_1 | 0;
  if ($1_1 >>> 0 < $2_1 >>> 0) {
   $75(0, 0);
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
       $2_1 = $48($5_1, $2_1, 1, $1_1);
       break block1;
      }
      if (!$1_1) {
       $2_1 = 1;
       break block2;
      }
      $2_1 = $52($1_1, 1);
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
   $75(HEAP32[$3_1 + 8 >> 2], HEAP32[$3_1 + 12 >> 2]);
   wasm2js_trap();
  }
  $1_1 = HEAP32[$3_1 + 8 >> 2];
  HEAP32[$0_1 >> 2] = $4_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $3_1 + 16 | 0;
 }
 
 function $75($0_1, $1_1) {
  if ($0_1) {
   $76($0_1, $1_1);
   wasm2js_trap();
  }
  $82(1051936, 35, 1051956);
  wasm2js_trap();
 }
 
 function $76($0_1, $1_1) {
  var $2_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 + 12 >> 2] = $1_1;
  HEAP32[$2_1 + 8 >> 2] = $0_1;
  $0_1 = $2_1 + 8 | 0;
  $1_1 = HEAP32[$0_1 >> 2];
  $2_1 = HEAP32[$0_1 + 4 >> 2];
  $0_1 = HEAP32[263114];
  FUNCTION_TABLE[($0_1 ? $0_1 : 9) | 0]($1_1, $2_1);
  wasm2js_trap();
 }
 
 function $77($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1052116, 5) | 0;
 }
 
 function $78($0_1, $1_1) {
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
   $74($0_1, $5_1, $3_1)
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
 
 function $79($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0;
  $3_1 = HEAP32[$0_1 + 8 >> 2];
  block1 : {
   block : {
    if (HEAP32[$0_1 >> 2] - $3_1 >>> 0 < $2_1 >>> 0) {
     $74($0_1, $3_1, $2_1);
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
   $98(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1);
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
  return 0;
 }
 
 function $80($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $84($0_1, 1051972, $1_1, $2_1) | 0;
 }
 
 function $81($0_1, $1_1) {
  $82($0_1, 93, $1_1);
  wasm2js_trap();
 }
 
 function $82($0_1, $1_1, $2_1) {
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
   $50($2_1, 1051576, HEAP32[$1_1 + 4 >> 2], HEAPU8[$0_1 + 8 | 0], HEAPU8[$0_1 + 9 | 0]);
   wasm2js_trap();
  }
  HEAP32[$0_1 >> 2] = -1;
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $2_1 = $0_1;
  $0_1 = HEAP32[$1_1 + 8 >> 2];
  $50($2_1, 1051604, HEAP32[$1_1 + 4 >> 2], HEAPU8[$0_1 + 8 | 0], HEAPU8[$0_1 + 9 | 0]);
  wasm2js_trap();
 }
 
 function $83($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return $89($1_1, HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $84($0_1, $1_1, $2_1, $3_1) {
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
 
 function $85($0_1, $1_1, $2_1) {
  var $3_1 = 0;
  $3_1 = global$0 - 32 | 0;
  global$0 = $3_1;
  HEAP32[$3_1 + 12 >> 2] = $1_1;
  HEAP32[$3_1 + 8 >> 2] = $0_1;
  HEAP32[$3_1 + 24 >> 2] = $3_1 + 8;
  HEAP32[$3_1 + 28 >> 2] = 31;
  HEAP32[$3_1 + 16 >> 2] = $3_1 + 12;
  HEAP32[$3_1 + 20 >> 2] = 31;
  $82(1048581, $3_1 + 16 | 0, $2_1);
  wasm2js_trap();
 }
 
 function $86($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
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
     $6_1 = $87($2_1, $3_1);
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
      if ($88($12_1, $13_1, $11_1, $2_1, $3_1)) {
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
     if ($88($0_1, $8_1, $11_1, $2_1, $3_1)) {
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
   if ($88($1_1, $0_1, $11_1, $2_1, $3_1)) {
    break block6
   }
   $7_1 = FUNCTION_TABLE[HEAP32[$0_1 + 12 >> 2]]($1_1, $4_1, $5_1) | 0;
  }
  return $7_1;
 }
 
 function $87($0_1, $1_1) {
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
 
 function $88($0_1, $1_1, $2_1, $3_1, $4_1) {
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
 
 function $89($0_1, $1_1, $2_1) {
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
         $4_1 = $87($1_1, $2_1);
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
 
 function $90($0_1, $1_1) {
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
    $7_1 = HEAPU8[$7_1 + 1052140 | 0] | HEAPU8[$7_1 + 1052141 | 0] << 8;
    HEAP8[$4_1 | 0] = $7_1;
    HEAP8[$4_1 + 1 | 0] = $7_1 >>> 8;
    $2_1 = $2_1 - 2 | 0;
    $4_1 = ($9_1 - Math_imul($10_1, 100) & 65535) << 1;
    $4_1 = HEAPU8[$4_1 + 1052140 | 0] | HEAPU8[$4_1 + 1052141 | 0] << 8;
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
   $2_1 = HEAPU8[$2_1 + 1052140 | 0] | HEAPU8[$2_1 + 1052141 | 0] << 8;
   HEAP8[$6_1 | 0] = $2_1;
   HEAP8[$6_1 + 1 | 0] = $2_1 >>> 8;
  }
  if (!($0_1 ? 0 : $8_1)) {
   $3_1 = $3_1 - 1 | 0;
   HEAP8[$3_1 + ($5_1 + 6 | 0) | 0] = HEAPU8[($0_1 << 1) + 1052141 | 0];
  }
  $0_1 = $86($1_1, 1, 1, 0, ($5_1 + 6 | 0) + $3_1 | 0, 10 - $3_1 | 0);
  global$0 = $5_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $91($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  HEAP32[$1_1 >> 2] = $1_1 + 15;
  HEAP32[$1_1 + 4 >> 2] = 32;
  $82(1048754, $1_1, $0_1);
  wasm2js_trap();
 }
 
 function $92($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return $89($1_1, 1052390, 24) | 0;
 }
 
 function $93($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  HEAP32[$1_1 >> 2] = $1_1 + 15;
  HEAP32[$1_1 + 4 >> 2] = 33;
  $82(1048754, $1_1, $0_1);
  wasm2js_trap();
 }
 
 function $94($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return $89($1_1, 1052358, 32) | 0;
 }
 
 function $95($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$0_1 + 4 >> 2] + 12 >> 2]](HEAP32[$0_1 >> 2], $1_1) | 0;
 }
 
 function $96($0_1, $1_1) {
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
   $2_1 = HEAPU8[$2_1 + 1052140 | 0] | HEAPU8[$2_1 + 1052141 | 0] << 8;
   HEAP8[$3_1 + 14 | 0] = $2_1;
   HEAP8[$3_1 + 15 | 0] = $2_1 >>> 8;
   $2_1 = 1;
  }
  if (!($4_1 ? 0 : $0_1)) {
   $2_1 = $2_1 - 1 | 0;
   HEAP8[$2_1 + ($3_1 + 13 | 0) | 0] = HEAPU8[($4_1 << 1) + 1052141 | 0];
  }
  $0_1 = $86($1_1, 1, 1, 0, ($3_1 + 13 | 0) + $2_1 | 0, 3 - $2_1 | 0);
  global$0 = $3_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $97($0_1, $1_1) {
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
    $9_1 = HEAPU8[$9_1 + 1052140 | 0] | HEAPU8[$9_1 + 1052141 | 0] << 8;
    HEAP8[$5_1 | 0] = $9_1;
    HEAP8[$5_1 + 1 | 0] = $9_1 >>> 8;
    $8_1 = $8_1 - 2 | 0;
    $5_1 = ($12_1 - Math_imul($13_1, 100) & 65535) << 1;
    $5_1 = HEAPU8[$5_1 + 1052140 | 0] | HEAPU8[$5_1 + 1052141 | 0] << 8;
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
   $4_1 = HEAPU8[$4_1 + 1052140 | 0] | HEAPU8[$4_1 + 1052141 | 0] << 8;
   HEAP8[$2_1 | 0] = $4_1;
   HEAP8[$2_1 + 1 | 0] = $4_1 >>> 8;
   $2_1 = 0;
  }
  if (!(!($0_1 | $2_1) & ($7_1 | $11_1) != 0)) {
   $3_1 = $3_1 - 1 | 0;
   HEAP8[$3_1 + ($6_1 + 12 | 0) | 0] = HEAPU8[($0_1 << 1) + 1052141 | 0];
  }
  $0_1 = $86($1_1, ($7_1 | 0) > 0 | ($7_1 | 0) >= 0, 1, 0, ($6_1 + 12 | 0) + $3_1 | 0, 20 - $3_1 | 0);
  global$0 = $6_1 + 32 | 0;
  return $0_1 | 0;
 }
 
 function $98($0_1, $1_1, $2_1) {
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
 
 function $99($0_1) {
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
 var FUNCTION_TABLE = [null, $96, $2, $97, $38, $5, $37, $36, $39, $51, $60, $5, $69, $68, $73, $67, $66, $64, $65, $5, $63, $71, $70, $72, $62, $61, $5, $79, $78, $80, $77, $90, $92, $94, $83, $95];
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
  "ce_create": $40, 
  "ce_destroy": $41, 
  "ce_out_ptr": $42, 
  "ce_set_dummy": $43, 
  "ce_set_hp": $44, 
  "ce_snapshot": $45, 
  "ce_step": $46, 
  "ce_version": $47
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
