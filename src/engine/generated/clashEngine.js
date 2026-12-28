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
  base64DecodeToExistingUint8Array(bufferView, 1048576, "wAEuwAAWc2xpY2UgaW5kZXggc3RhcnRzIGF0IMANIGJ1dCBlbmRzIGF0IMAAIGluZGV4IG91dCBvZiBib3VuZHM6IHRoZSBsZW4gaXMgwBIgYnV0IHRoZSBpbmRleCBpcyDAABJyYW5nZSBzdGFydCBpbmRleCDAIiBvdXQgb2YgcmFuZ2UgZm9yIHNsaWNlIG9mIGxlbmd0aCDAABByYW5nZSBlbmQgaW5kZXggwCIgb3V0IG9mIHJhbmdlIGZvciBzbGljZSBvZiBsZW5ndGggwAAGUk9VTkQgwAARbWluID4gbWF4LiBtaW4gPSDACCwgbWF4ID0gwAAkbWluID4gbWF4LCBvciBlaXRoZXIgd2FzIE5hTi4gbWluID0gwAgsIG1heCA9IMAAEGFzc2VydGlvbiBgbGVmdCDAFyByaWdodGAgZmFpbGVkCiAgbGVmdDogwAkKIHJpZ2h0OiDAABBhc3NlcnRpb24gYGxlZnQgwBAgcmlnaHRgIGZhaWxlZDogwAkKICBsZWZ0OiDACQogcmlnaHQ6IMAASGNhbm5vdCBhY2Nlc3MgYSBUaHJlYWQgTG9jYWwgU3RvcmFnZSB2YWx1ZSBkdXJpbmcgb3IgYWZ0ZXIgZGVzdHJ1Y3Rpb246IMAAwAI6IMAAL3J1c3RjLzBlZjFiYzM4NjA1OTU5NmRhZGE4ZmI2NWI1MDQyNWFhYjJlYTYzN2EvbGlicmFyeS9jb3JlL3NyYy9udW0vaW1wL2ZsdDJkZWMvc3RyYXRlZ3kvZ3Jpc3UucnMAL3J1c3RjLzBlZjFiYzM4NjA1OTU5NmRhZGE4ZmI2NWI1MDQyNWFhYjJlYTYzN2EvbGlicmFyeS9hbGxvYy9zcmMvZm10LnJzAC9ydXN0Yy8wZWYxYmMzODYwNTk1OTZkYWRhOGZiNjViNTA0MjVhYWIyZWE2MzdhL2xpYnJhcnkvY29yZS9zcmMvbnVtL2ltcC9kaXlfZmxvYXQucnMAL3J1c3RjLzBlZjFiYzM4NjA1OTU5NmRhZGE4ZmI2NWI1MDQyNWFhYjJlYTYzN2EvbGlicmFyeS9zdGQvc3JjL3N5cy9zeW5jL3J3bG9jay9ub190aHJlYWRzLnJzAC9ydXN0Yy8wZWYxYmMzODYwNTk1OTZkYWRhOGZiNjViNTA0MjVhYWIyZWE2MzdhL2xpYnJhcnkvY29yZS9zcmMvbnVtL2ltcC9mbHQyZGVjL3N0cmF0ZWd5L2RyYWdvbi5ycwAvcnVzdGMvMGVmMWJjMzg2MDU5NTk2ZGFkYThmYjY1YjUwNDI1YWFiMmVhNjM3YS9saWJyYXJ5L2NvcmUvc3JjL251bS9pbXAvYmlnbnVtLnJzAHNyYy9zaW0ucnMAL3J1c3RjLzBlZjFiYzM4NjA1OTU5NmRhZGE4ZmI2NWI1MDQyNWFhYjJlYTYzN2EvbGlicmFyeS9zdGQvc3JjL3RocmVhZC9sb2NhbC5ycwAvcnVzdGMvMGVmMWJjMzg2MDU5NTk2ZGFkYThmYjY1YjUwNDI1YWFiMmVhNjM3YS9saWJyYXJ5L2FsbG9jL3NyYy9yYXdfdmVjL21vZC5ycwAvcnVzdGMvMGVmMWJjMzg2MDU5NTk2ZGFkYThmYjY1YjUwNDI1YWFiMmVhNjM3YS9saWJyYXJ5L2NvcmUvc3JjL251bS9pbXAvZmx0MmRlYy9tb2QucnMAL2NhcmdvL3JlZ2lzdHJ5LzI1Y2RkNTdmYWU5ZjA0NjIvZGxtYWxsb2MtMC4yLjE0L3NyYy9kbG1hbGxvYy5ycwBzcmMvbGliLnJzAC9ydXN0Yy8wZWYxYmMzODYwNTk1OTZkYWRhOGZiNjViNTA0MjVhYWIyZWE2MzdhL2xpYnJhcnkvY29yZS9zcmMvbnVtL2YzMi5ycwAAABEEEABPAAAArQEAABkAAAB7fQAASwUQAAoAAABTAAAAGQAAAEsFEAAKAAAALAAAABgAAABLBRAACgAAAGAAAAAVAAAASwUQAAoAAAB2AAAAGQAAAEsFEAAKAAAAQQAAABkAAABLBRAACgAAAIgAAAAZAAAASwUQAAoAAACKAAAALwAAAEsFEAAKAAAAIwAAABkAAAAGBBAACgAAABwDAAAfAAAABQAAAEZJTkFMIFJPVU5Ecm91bmRfYmVsbHdob29zaF9oZWF2eXdob29zaF9saWdodHN1cGVyX2ZsYXNoVElNRSBPVkVSIOKAlCBDUFVUSU1FIE9WRVIg4oCUIFAxSy5PLiFQRVJGRUNUIEsuTy4ha29ET1VCTEUgSy5PLiFwYXJyeV9zdGFuY2VkYXNoanVtcHNwZWNpYWxfY2FzdAAAAAYEEAAKAAAA9QIAABkAAAAGBBAACgAAAPgCAAA2AAAABgQQAAoAAAD5AgAANgAAAAYEEAAKAAAA+gIAACAAAAAGBBAACgAAAP0CAAAlAAAABgQQAAoAAADhAgAAJAAAAAYEEAAKAAAA4QIAAEEAAAAGBBAACgAAAOYCAAAmAAAABgQQAAoAAADpAgAAJgAAAGNsYXNocHJvamVjdGlsZWxhbmRST1VORCAxRklHSFQhZmlnaHRfc3RhcnRERUZFQVRkZWZlYXRZT1UgV0lOIXZpY3RvcnkAAAYEEAAKAAAALwMAABoAAABoaXRfbGlnaHRoaXRfaGVhdnloaXRfc3VwZXJibG9ja3BhcnJ5a2Fpcm9icmFtdmVzcGVyY29yYXNvbGlzdW1icmEAAFYFEABLAAAAgQYAAAkAAABpZGxld2Fsa2Nyb3VjaGxpZ2h0aGVhdnlzcGVjaWFsc3VwZXJoaXRzdHVua25vY2tkb3duaW50cm9maWdodHJvdW5kX2VuZG1hdGNoX2VuZHtmcmFtZW1vZGVzdGFnZXBoYXNlcGhhc2VUaW1lcnJvdW5kdGltZXJTZWNoaXRzdG9wc2hha2VzdXBlckZyZWV6ZXN1cGVyT3duZXJiYW5uZXJ3aW5uZXJzY29yZWZpZ2h0ZXJzW10scHJvamVjdGlsZXNzcGFya3NldmVudHNdfSxraW5keHlsaWZlbWF4TGlmZX1vd25lcndodnh2eWZhY2luZ2hwbWF4SHBtZXRlcmFjdGlvbmFjdGlvbkZyYW1lYWN0aW9uVG90YWxjb21ib0hpdHNjb21ib1RpbWVybGFzdEhpdERtZ3dpbnNmbGFzaGludnVsbnNreV9wYWdvZGFtb2x0ZW5fYW52aWxjeWJlcl9yb29mdG9wY29yYWxfaGFyYm9yYW1iZXJfb2JzZXJ2YXRvcnljbG9ja3dvcmtfc2FuY3R1bQAABgAAAAwAAAAEAAAABwAAAAgAAAAJAAAAb3Blbi1jbGFzaC1ydXN0IDEuMC4wAAAAeJFYfWBuSEg+SF9IAADAQQAAwEEAAGBBAADAQQAAsEEAAMBBAADQQQAA0EEAAMBBAADQQQAAsEEAANBBMzMDQTMzA0EAAChBMzMDQZqZ2UAzMwNB5gAOAeEA8AD1AAQBmpnZQGZmpkAAAAAAzczsQAAAAAAAAGBA6AN+BKwD/APKAzgECgwNDBERAABtCRAAdwkQAIMJEACQCRAAnAkQAK0JEAAFBAYEBQUAAPUHEAD6BxAA/gcQAAQIEAAICBAADQgQAAUFCQlYCBAAXQgQAGIIEABrCBAABAQGBAQFBQUFBwUHCQcGACQIEAAoCBAALAgQANUGEADRBhAA6wcQAPAHEAAyCBAANwgQADwIEABDCBAASAgQAE8IEAC3BxAAqQcQAAwAAAAMAAAABAAAAA0AAAAOAAAADwAAAAAAAAAIAAAABAAAABAAAAARAAAAEgAAABMAAAAUAAAAEAAAAAQAAAAVAAAAFgAAABcAAAAYAAAAXPbpX9wC9rnxwXBs8mHBJHPNVfmNjklisLTrhS+1nmRhc3NlcnRpb24gZmFpbGVkOiBwc2l6ZSA+PSBzaXplICsgbWluX292ZXJoZWFkAAAKBRAAQAAAAOkEAAAJAAAAYXNzZXJ0aW9uIGZhaWxlZDogcHNpemUgPD0gc2l6ZSArIG1heF9vdmVyaGVhZAAACgUQAEAAAADvBAAADQAAAAoFEABAAAAATQUAAB4AAAByd2xvY2sgb3ZlcmZsb3dlZCByZWFkIGxvY2tz8QIQAF0AAAAYAAAALAAAAAAAAAAIAAAABAAAABkAAABBY2Nlc3NFcnJvcgAMAAAADAAAAAQAAAAaAAAAcndsb2NrIGhhcyBub3QgYmVlbiBsb2NrZWQgZm9yIHJlYWRpbmcAAPECEABdAAAAQQAAAAkAAABjYXBhY2l0eSBvdmVyZmxvdwAAAGEEEABQAAAAHQAAAAUAAAAbAAAADAAAAAQAAAAcAAAAHQAAAB4=");
  base64DecodeToExistingUint8Array(bufferView, 1051880, "AQAAAB8AAABhIGZvcm1hdHRpbmcgdHJhaXQgaW1wbGVtZW50YXRpb24gcmV0dXJuZWQgYW4gZXJyb3Igd2hlbiB0aGUgdW5kZXJseWluZyBzdHJlYW0gZGlkIG5vdAAAUgIQAEgAAACRAgAADgAAAEVycm9yMDEyMzQ1Njc4OWFiY2RlZgAAAAAAAAAEAAAABAAAACYAAABhc3NlcnRpb24gZmFpbGVkOiBwYXJ0cy5sZW4oKSA+PSA0YXNzZXJ0aW9uIGZhaWxlZDogYnVmLmxlbigpID49IE1BWF9TSUdfRElHSVRTLStOYU5pbmYwMC4wZTAwRTBhc3NlcnRpb24gZmFpbGVkOiBidWYubGVuKCkgPj0gbWF4bGVuAAAAsgQQAFcAAACLAgAADQAAAH0AAACbAhAAVQAAAC4AAAAJAAAAYXNzZXJ0aW9uIGZhaWxlZDogb3RoZXIgPiAwYXNzZXJ0aW9uIGZhaWxlZDogbm9ib3Jyb3cgfQCzAxAAUgAAAIYBAAABAAAAYXNzZXJ0aW9uIGZhaWxlZDogZGlnaXRzIDwgNDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwPT0hPW1hdGNoZXMwMDAxMDIwMzA0MDUwNjA3MDgwOTEwMTExMjEzMTQxNTE2MTcxODE5MjAyMTIyMjMyNDI1MjYyNzI4MjkzMDMxMzIzMzM0MzUzNjM3MzgzOTQwNDE0MjQzNDQ0NTQ2NDc0ODQ5NTA1MTUyNTM1NDU1NTY1NzU4NTk2MDYxNjI2MzY0NjU2NjY3Njg2OTcwNzE3MjczNzQ3NTc2Nzc3ODc5ODA4MTgyODM4NDg1ODY4Nzg4ODk5MDkxOTI5Mzk0OTU5Njk3OTg5OS5hdHRlbXB0IHRvIGRpdmlkZSBieSB6ZXJvYXNzZXJ0aW9uIGZhaWxlZDogIWJ1Zi5pc19lbXB0eSgpALIEEABXAAAAtwAAAAUAAABhc3NlcnRpb24gZmFpbGVkOiBidWZbMF0gPiBiJzAnALIEEABXAAAAuAAAAAUAAACyBBAAVwAAALkAAAAFAAAAsgQQAFcAAAAJAQAABQAAALIEEABXAAAACgEAAAUAAABlRWUtRS0AAN9FGj0DzxrmwfvM/gAAAADKxprHF/5wq9z71P4AAAAAT9y8vvyxd//2+9z+AAAAAAzWa0HvkVa+Efzk/gAAAAA8/H+QrR/QjSz87P4AAAAAg5pVMShcUdNG/PT+AAAAALXJpq2PrHGdYfz8/gAAAADLi+4jdyKc6nv8BP8AAAAAbVN4QJFJzK6W/Az/AAAAAFfOtl15EjyCsfwU/wAAAAA3VvtNNpQQwsv8HP8AAAAAT5hIOG/qlpDm/CT/AAAAAMc6giXLhXTXAP0s/wAAAAD0l7+Xzc+GoBv9NP8AAAAA5awqF5gKNO81/Tz/AAAAAI6yNSr7ZziyUP1E/wAAAAA7P8bS39TIhGv9TP8AAAAAus3TGidE3cWF/VT/AAAAAJbJJbvOn2uToP1c/wAAAACEpWJ9JGys27r9ZP8AAAAA9tpfDVhmq6PV/Wz/AAAAACbxw96T+OLz7/10/wAAAAC4gP+qqK21tQr+fP8AAAAAi0p8bAVfYocl/oT/AAAAAFMwwTRg/7zJP/6M/wAAAABVJrqRjIVOllr+lP8AAAAAvX4pcCR3+d90/pz/AAAAAI+45bifvd+mj/6k/wAAAACUfXSIz1+p+Kn+rP8AAAAAz5uoj5NwRLnE/rT/AAAAAGsVD7/48AiK3/68/wAAAAC2MTFlVSWwzfn+xP8AAAAArH970MbiP5kU/8z/AAAAAAY7KyrEEFzkLv/U/wAAAADTknNpmSQkqkn/3P8AAAAADsoAg/K1h/1j/+T/AAAAAOsaEZJkCOW8fv/s/wAAAADMiFBvCcy8jJn/9P8AAAAALGUZ4lgXt9Gz//z/");
  base64DecodeToExistingUint8Array(bufferView, 1053390, "QJzO/wQ=");
  base64DecodeToExistingUint8Array(bufferView, 1053404, "EKXU6Oj/DAAAAAAAAABirMXreK0DABQAAAAAAIQJlPh4OT+BHgAcAAAAAACzFQfJe86XwDgAJAAAAAAAcFzqe84yfo9TACwAAAAAAGiA6aukONLVbQA0AAAAAABFIpoXJidPn4gAPAAAAAAAJ/vE1DGiY+2iAEQAAAAAAKityIw4Zd6wvQBMAAAAAADbZasajgjHg9gAVAAAAAAAmh1xQvkdXcTyAFwAAAAAAFjnG6YsaU2SDQFkAAAAAADqjXAaZO4B2icBbAAAAAAASnfvmpmjbaJCAXQAAAAAAIVrfbR7eAnyXAF8AAAAAAB3GN15oeRUtHcBhAAAAAAAwsWbW5KGW4aSAYwAAAAAAD1dlsjFUzXIrAGUAAAAAACzoJf6XLQqlccBnAAAAAAA41+gmb2fRt7hAaQAAAAAACWMOds0wpul/AGsAAAAAABcn5ijcprG9hYCtAAAAAAAzr7pVFO/3LcxArwAAAAAAOJBIvIX8/yITALEAAAAAACleFzTm84gzGYCzAAAAAAA31Mhe/NaFpiBAtQAAAAAADowH5fctaDimwLcAAAAAACWs+NcU9HZqLYC5AAAAAAAPESnpNl8m/vQAuwAAAAAABBEpKdMTHa76wL0AAAAAAAanEC2746riwYD/AAAAAAALIRXphDvH9AgAwQBAAAAACkxkenlpBCbOwMMAQAAAACdDJyh+5sQ51UDFAEAAAAAKfQ7YtkgKKxwAxwBAAAAAIXPp3peS0SAiwMkAQAAAAAt3awDQOQhv6UDLAEAAAAAj/9EXi+cZ47AAzQBAAAAAEG4jJydFzPU2gM8AQAAAACpG+O0ktsZnvUDRAEAAAAA2Xffum6/lusPBEwBAAAAAGFzc2VydGlvbiBmYWlsZWQ6IGQubWFudCA+IDDvARAAYgAAAN4BAAAFAAAAYXNzZXJ0aW9uIGZhaWxlZDogZC5tYW50IDwgKDEgPDwgNjEp7wEQAGIAAADfAQAABQAAAO8BEABiAAAA4AEAAAUAAADvARAAYgAAAH8AAAAVAAAA7wEQAGIAAAA1AgAAEQAAAO8BEABiAAAAOAIAAAkAAADvARAAYgAAAG4CAAAJAAAA7wEQAGIAAACrAAAABQAAAGFzc2VydGlvbiBmYWlsZWQ6IGQubWludXMgPiAwAAAA7wEQAGIAAACsAAAABQAAAGFzc2VydGlvbiBmYWlsZWQ6IGQucGx1cyA+IDDvARAAYgAAAK0AAAAFAAAA7wEQAGIAAACwAAAABQAAAGFzc2VydGlvbiBmYWlsZWQ6IGQubWFudCArIGQucGx1cyA8ICgxIDw8IDYxKQAAAO8BEABiAAAAsQAAAAUAAADvARAAYgAAAAwBAAARAAAA7wEQAGIAAAAPAQAACQAAAO8BEABiAAAAQgEAAAkAAABhc3NlcnRpb24gZmFpbGVkOiBkLm1hbnQuY2hlY2tlZF9zdWIoZC5taW51cykuaXNfc29tZSgpAO8BEABiAAAArwAAAAUAAABhc3NlcnRpb24gZmFpbGVkOiBkLm1hbnQuY2hlY2tlZF9hZGQoZC5wbHVzKS5pc19zb21lKCkAAO8BEABiAAAArgAAAAUAAABPAxAAYwAAAC0BAAAFAAAATwMQAGMAAAAuAQAABQAAAE8DEABjAAAALwEAAAUAAABPAxAAYwAAAJQBAAAkAAAATwMQAGMAAACZAQAALwAAAE8DEABjAAAApgEAABIAAABPAxAAYwAAAIgBAAANAAAATwMQAGMAAABuAQAAIgAAAE8DEABjAAAAMQEAAAUAAABPAxAAYwAAADABAAAFAAAATwMQAGMAAACYAAAABQAAAE8DEABjAAAAmQAAAAUAAABPAxAAYwAAAJoAAAAFAAAATwMQAGMAAACdAAAABQAAAE8DEABjAAAA5AAAAAkAAABPAxAAYwAAAB0BAAANAAAATwMQAGMAAAAkAQAAEgAAAE8DEABjAAAAnAAAAAUAAABPAxAAYwAAAJsAAAAFAAAAAQAAAAoAAABkAAAA6AMAABAnAACghgEAQEIPAICWmAAA4fUFAMqaO8Fv8oYjAAAAge+shVtBbS3uBAAAAR9qv2TtOG7tl6fa9Pk/6QNPGAABPpUuCZnfA/04FQ8v5HQj7PXP0wjcBMTasM28GX8zpgMmH+lOAgAAAXwumFuH075yn9nYhy8VEsZQ3mtwbkrPD9iV1W5xsiawZsatJDYVHVrTQjwOVP9jwHNVzBfv+WXyKLxV98fcgNztbvTO79xf91MFAO8BEABiAAAA8QIAACYAAADvARAAYgAAAOUCAAAmAAAA7wEQAGIAAADOAgAAJgAAADB4MDEyMzQ1Njc4OUFCQ0RFRlJlZkNlbGwgYWxyZWFkeSBtdXRhYmx5IGJvcnJvd2VkUmVmQ2VsbCBhbHJlYWR5IGJvcnJvd2VkAADRDhAA0w4QANUOEAACAgc=");
  base64DecodeToExistingUint8Array(bufferView, 1055706, "AQD/Dw==");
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
  $2_1 = $38(1536, 1);
  if ($2_1) {
   HEAP32[$5_1 + 12 >> 2] = 0;
   HEAP32[$5_1 + 8 >> 2] = $2_1;
   HEAP32[$5_1 + 4 >> 2] = 1536;
   $2_1 = $5_1 + 4 | 0;
   $19($2_1, 1050740, 1);
   $20($2_1, 1050741, 5, HEAP32[$1_1 + 172 >> 2], 0);
   $20($2_1, 1050746, 4, HEAPU8[$1_1 + 188 | 0], 0);
   $4_1 = HEAPU8[$1_1 + 190 | 0];
   $21($2_1, 1050750, 5, HEAP32[($4_1 << 2) + 1051260 >> 2], HEAPU8[$4_1 + 1051252 | 0]);
   $4_1 = HEAPU8[$1_1 + 189 | 0];
   $21($2_1, 1050755, 5, HEAP32[($4_1 << 2) + 1051320 >> 2], HEAPU8[$4_1 + 1051316 | 0]);
   $20($2_1, 1050760, 10, HEAPU16[$1_1 + 184 >> 1], 0);
   $20($2_1, 1050770, 5, HEAPU8[$1_1 + 192 | 0], 0);
   $20($2_1, 1050775, 8, (HEAP32[$1_1 + 168 >> 2] + 59 >>> 0) / 60 | 0, 0);
   $20($2_1, 1050783, 7, HEAPU8[$1_1 + 193 | 0], 0);
   $20($2_1, 1050790, 5, HEAPU8[$1_1 + 194 | 0], 0);
   $20($2_1, 1050795, 11, HEAPU8[$1_1 + 195 | 0], 0);
   $20($2_1, 1050806, 10, HEAPU8[$1_1 + 196 | 0], 0);
   $21($2_1, 1050816, 6, HEAP32[$1_1 + 28 >> 2], HEAP32[$1_1 + 32 >> 2]);
   $4_1 = HEAP8[$1_1 + 197 | 0];
   $20($2_1, 1050822, 6, $4_1, $4_1 >> 31);
   $20($2_1, 1050828, 5, HEAP32[$1_1 + 176 >> 2], 0);
   $17($2_1, 1050833, 8);
   $19($2_1, 1050841, 1);
   $6_1 = -120;
   while (1) {
    if (($6_1 | 0) != -120) {
     $19($5_1 + 4 | 0, 1050869, 1)
    }
    $2_1 = $5_1 + 4 | 0;
    $19($2_1, 1050740, 1);
    $4_1 = $1_1 + $6_1 | 0;
    $3_1 = HEAPU8[$4_1 + 227 | 0];
    $21($2_1, 1050870, 4, HEAP32[($3_1 << 2) + 1051292 >> 2], HEAPU8[$3_1 + 1051284 | 0]);
    $18($2_1, 1050874, 1, HEAPF32[$4_1 + 168 >> 2]);
    $18($2_1, 1050875, 1, HEAPF32[$4_1 + 172 >> 2]);
    $18($2_1, 1050895, 2, HEAPF32[$4_1 + 176 >> 2]);
    $18($2_1, 1050897, 2, HEAPF32[$4_1 + 180 >> 2]);
    $3_1 = HEAP8[$4_1 + 222 | 0];
    $20($2_1, 1050899, 6, $3_1, $3_1 >> 31);
    $3_1 = HEAP32[$4_1 + 184 >> 2];
    $20($2_1, 1050905, 2, $3_1, $3_1 >> 31);
    $3_1 = HEAP32[$4_1 + 188 >> 2];
    $20($2_1, 1050907, 5, $3_1, $3_1 >> 31);
    $3_1 = HEAP32[$4_1 + 192 >> 2];
    $20($2_1, 1050912, 5, $3_1, $3_1 >> 31);
    $3_1 = HEAPU8[$4_1 + 226 | 0];
    $21($2_1, 1050917, 6, HEAP32[($3_1 << 2) + 1051352 >> 2], HEAPU8[$3_1 + 1051336 | 0]);
    $20($2_1, 1050923, 11, HEAPU16[$4_1 + 204 >> 1], 0);
    $20($2_1, 1050934, 11, HEAPU16[$4_1 + 206 >> 1], 0);
    $20($2_1, 1050945, 9, HEAPU16[$4_1 + 218 >> 1], 0);
    $20($2_1, 1050954, 10, HEAPU16[$4_1 + 220 >> 1], 0);
    $3_1 = HEAP32[$4_1 + 196 >> 2];
    $20($2_1, 1050964, 10, $3_1, $3_1 >> 31);
    $20($2_1, 1050974, 4, HEAPU8[$4_1 + 224 | 0], 0);
    $20($2_1, 1050978, 5, HEAPU8[$4_1 + 225 | 0], 0);
    $20($2_1, 1050983, 6, HEAPU16[$4_1 + 210 >> 1], 0);
    $2_1 = HEAP32[$5_1 + 12 >> 2];
    block : {
     if (!$2_1) {
      break block
     }
     if (HEAPU8[($2_1 + HEAP32[$5_1 + 8 >> 2] | 0) - 1 | 0] != 44) {
      break block
     }
     HEAP32[$5_1 + 12 >> 2] = $2_1 - 1;
    }
    $2_1 = $5_1 + 4 | 0;
    $19($2_1, 1050887, 1);
    $6_1 = $6_1 + 60 | 0;
    if ($6_1) {
     continue
    }
    break;
   };
   $19($2_1, 1050842, 2);
   $17($2_1, 1050844, 11);
   $19($2_1, 1050841, 1);
   $2_1 = HEAP32[$1_1 + 8 >> 2];
   if ($2_1) {
    $7_1 = Math_imul($2_1, 36);
    $8_1 = HEAP32[$1_1 + 4 >> 2];
    $6_1 = 0;
    $4_1 = 0;
    while (1) {
     if ($4_1) {
      $19($5_1 + 4 | 0, 1050869, 1)
     }
     $2_1 = $5_1 + 4 | 0;
     $19($2_1, 1050740, 1);
     $3_1 = $6_1 + $8_1 | 0;
     $20($2_1, 1050888, 5, HEAPU8[$3_1 + 30 | 0], 0);
     $20($2_1, 1050870, 4, HEAPU8[$3_1 + 31 | 0], 0);
     $18($2_1, 1050874, 1, HEAPF32[$3_1 >> 2]);
     $18($2_1, 1050875, 1, HEAPF32[$3_1 + 4 >> 2]);
     $18($2_1, 1050893, 1, HEAPF32[$3_1 + 16 >> 2]);
     $18($2_1, 1050894, 1, HEAPF32[$3_1 + 20 >> 2]);
     $20($2_1, 1050691, 5, HEAPU8[$3_1 + 32 | 0], 0);
     $2_1 = HEAP32[$5_1 + 12 >> 2];
     block1 : {
      if (!$2_1) {
       break block1
      }
      if (HEAPU8[($2_1 + HEAP32[$5_1 + 8 >> 2] | 0) - 1 | 0] != 44) {
       break block1
      }
      HEAP32[$5_1 + 12 >> 2] = $2_1 - 1;
     }
     $19($5_1 + 4 | 0, 1050887, 1);
     $4_1 = $4_1 - 1 | 0;
     $6_1 = $6_1 + 36 | 0;
     if (($7_1 | 0) != ($6_1 | 0)) {
      continue
     }
     break;
    };
   }
   $2_1 = $5_1 + 4 | 0;
   $19($2_1, 1050842, 2);
   $17($2_1, 1050855, 6);
   $19($2_1, 1050841, 1);
   $2_1 = HEAP32[$1_1 + 20 >> 2];
   if ($2_1) {
    $4_1 = Math_imul($2_1, 12);
    $2_1 = HEAP32[$1_1 + 16 >> 2];
    $6_1 = 0;
    while (1) {
     if ($6_1) {
      $19($5_1 + 4 | 0, 1050869, 1)
     }
     $3_1 = $5_1 + 4 | 0;
     $19($3_1, 1050740, 1);
     $20($3_1, 1050870, 4, HEAPU8[$2_1 + 8 | 0], 0);
     $18($3_1, 1050874, 1, HEAPF32[$2_1 >> 2]);
     $18($3_1, 1050875, 1, HEAPF32[$2_1 + 4 >> 2]);
     $20($3_1, 1050876, 4, HEAPU8[$2_1 + 9 | 0], 0);
     $20($3_1, 1050880, 7, HEAPU8[$2_1 + 10 | 0], 0);
     $3_1 = HEAP32[$5_1 + 12 >> 2];
     block2 : {
      if (!$3_1) {
       break block2
      }
      if (HEAPU8[($3_1 + HEAP32[$5_1 + 8 >> 2] | 0) - 1 | 0] != 44) {
       break block2
      }
      HEAP32[$5_1 + 12 >> 2] = $3_1 - 1;
     }
     $2_1 = $2_1 + 12 | 0;
     $19($5_1 + 4 | 0, 1050887, 1);
     $6_1 = $6_1 - 1 | 0;
     $4_1 = $4_1 - 12 | 0;
     if ($4_1) {
      continue
     }
     break;
    };
   }
   $2_1 = $5_1 + 4 | 0;
   $19($2_1, 1050842, 2);
   $17($2_1, 1050861, 6);
   $19($2_1, 1050841, 1);
   $4_1 = HEAP32[$1_1 + 44 >> 2];
   if ($4_1) {
    $2_1 = HEAP32[$1_1 + 40 >> 2];
    $1_1 = $2_1 + ($4_1 << 3) | 0;
    $6_1 = 0;
    while (1) {
     if ($6_1) {
      $19($5_1 + 4 | 0, 1050869, 1)
     }
     $22($5_1 + 4 | 0, HEAP32[$2_1 >> 2], HEAP32[$2_1 + 4 >> 2]);
     $6_1 = $6_1 - 1 | 0;
     $2_1 = $2_1 + 8 | 0;
     if (($1_1 | 0) != ($2_1 | 0)) {
      continue
     }
     break;
    };
   }
   $19($5_1 + 4 | 0, 1050867, 2);
   HEAP32[$0_1 + 8 >> 2] = HEAP32[$5_1 + 12 >> 2];
   $1_1 = HEAP32[$5_1 + 8 >> 2];
   HEAP32[$0_1 >> 2] = HEAP32[$5_1 + 4 >> 2];
   HEAP32[$0_1 + 4 >> 2] = $1_1;
   global$0 = $5_1 + 16 | 0;
   return;
  }
  $61(1, 1536);
  wasm2js_trap();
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
      $7_1 = HEAPU8[$7_1 + 1052380 | 0] | HEAPU8[$7_1 + 1052381 | 0] << 8;
      HEAP8[$5_1 | 0] = $7_1;
      HEAP8[$5_1 + 1 | 0] = $7_1 >>> 8;
      $4_1 = $4_1 - 2 | 0;
      $5_1 = ($9_1 - Math_imul($10_1, 100) & 65535) << 1;
      $5_1 = HEAPU8[$5_1 + 1052380 | 0] | HEAPU8[$5_1 + 1052381 | 0] << 8;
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
     $4_1 = HEAPU8[$4_1 + 1052380 | 0] | HEAPU8[$4_1 + 1052381 | 0] << 8;
     HEAP8[$3_1 | 0] = $4_1;
     HEAP8[$3_1 + 1 | 0] = $4_1 >>> 8;
    }
    if (!($0_1 ? 0 : $8_1)) {
     $2_1 = $2_1 - 1 | 0;
     HEAP8[$2_1 + ($6_1 + 6 | 0) | 0] = HEAPU8[($0_1 << 1) + 1052381 | 0];
    }
    $0_1 = $79($1_1, ($8_1 ^ -1) >>> 31 | 0, 1, 0, ($6_1 + 6 | 0) + $2_1 | 0, 10 - $2_1 | 0);
    global$0 = $6_1 + 16 | 0;
    return $0_1 | 0;
   }
   $3_1 = global$0 - 16 | 0;
   global$0 = $3_1;
   $2_1 = HEAP32[$0_1 >> 2];
   $0_1 = 0;
   while (1) {
    HEAP8[($0_1 + $3_1 | 0) + 15 | 0] = HEAPU8[($2_1 & 15) + 1055162 | 0];
    $0_1 = $0_1 - 1 | 0;
    $2_1 = $2_1 >>> 4 | 0;
    if ($2_1) {
     continue
    }
    break;
   };
   $0_1 = $79($1_1, 1, 1055160, 2, ($0_1 + $3_1 | 0) + 16 | 0, 0 - $0_1 | 0);
   global$0 = $3_1 + 16 | 0;
   return $0_1 | 0;
  }
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $2_1 = HEAP32[$0_1 >> 2];
  $0_1 = 0;
  while (1) {
   HEAP8[($0_1 + $3_1 | 0) + 15 | 0] = HEAPU8[($2_1 & 15) + 1051997 | 0];
   $0_1 = $0_1 - 1 | 0;
   $2_1 = $2_1 >>> 4 | 0;
   if ($2_1) {
    continue
   }
   break;
  };
  $0_1 = $79($1_1, 1, 1055160, 2, ($0_1 + $3_1 | 0) + 16 | 0, 0 - $0_1 | 0);
  global$0 = $3_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $3($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  block : {
   $2_1 = FUNCTION_TABLE[HEAP32[262546]](0) | 0;
   if ($2_1) {
    if (!HEAP32[$2_1 >> 2]) {
     break block
    }
    $85(1050152);
    wasm2js_trap();
   }
   $45();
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
     $7($3_1, $4_1, $1_1);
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
      $41($2_1);
      break block3;
     }
     $67(1051524, 46, 1051572);
     wasm2js_trap();
    }
    $67(1051588, 46, 1051636);
    wasm2js_trap();
   }
  }
  global$0 = $4_1 + 16 | 0;
 }
 
 function $5($0_1, $1_1, $2_1) {
  var $3_1 = 0;
  $3_1 = $0_1;
  block1 : {
   block2 : {
    block : {
     if ($1_1 >>> 0 <= 2147483647) {
      if ($1_1) {
       break block
      }
      HEAP32[$3_1 + 8 >> 2] = 1;
      HEAP32[$3_1 + 4 >> 2] = 0;
      $0_1 = 0;
      break block1;
     }
     HEAP32[$3_1 + 4 >> 2] = 0;
     break block2;
    }
    block3 : {
     if (!$2_1) {
      $0_1 = $38($1_1, 1);
      break block3;
     }
     $0_1 = $40($1_1);
     block4 : {
      if (!$0_1) {
       break block4
      }
      if (!(HEAPU8[$0_1 - 4 | 0] & 3)) {
       break block4
      }
      if (!$1_1) {
       break block4
      }
      $100($0_1, 0, $1_1);
     }
    }
    if (!$0_1) {
     HEAP32[$3_1 + 8 >> 2] = $1_1;
     HEAP32[$3_1 + 4 >> 2] = 1;
     break block2;
    }
    HEAP32[$3_1 + 8 >> 2] = $0_1;
    HEAP32[$3_1 + 4 >> 2] = $1_1;
    $0_1 = 0;
    break block1;
   }
   $0_1 = 1;
  }
  HEAP32[$3_1 >> 2] = $0_1;
 }
 
 function $6($0_1) {
  $0_1 = $0_1 | 0;
  wasm2js_trap();
 }
 
 function $7($0_1, $1_1, $2_1) {
  var $3_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $8($3_1 + 8 | 0, $0_1, $1_1, $2_1, 1, 1);
  $0_1 = HEAP32[$3_1 + 8 >> 2];
  if (($0_1 | 0) != -1) {
   $61($0_1, HEAP32[$3_1 + 12 >> 2]);
   wasm2js_trap();
  }
  global$0 = $3_1 + 16 | 0;
 }
 
 function $8($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
  var $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0;
  $7_1 = global$0 - 16 | 0;
  global$0 = $7_1;
  $12_1 = !$5_1;
  block : {
   if ($12_1) {
    break block
   }
   $8_1 = $3_1;
   $3_1 = $2_1 + $3_1 | 0;
   if ($8_1 >>> 0 > $3_1 >>> 0) {
    break block
   }
   $10_1 = $7_1 + 4 | 0;
   $2_1 = global$0 - 16 | 0;
   global$0 = $2_1;
   $13_1 = 1;
   $6_1 = 4;
   $8_1 = ($5_1 | 0) == 1 ? 8 : $5_1 >>> 0 < 1025 ? 4 : 1;
   $11_1 = HEAP32[$1_1 >> 2];
   $9_1 = $11_1 << 1;
   $9_1 = $3_1 >>> 0 < $9_1 >>> 0 ? $9_1 : $3_1;
   $14_1 = $9_1 >>> 0 < $8_1 >>> 0 ? $8_1 : $9_1;
   $3_1 = __wasm_i64_mul($5_1, 0, $14_1, 0);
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
          $5_1 = $34($5_1, $6_1, $4_1, $3_1);
          break block4;
         }
         if ($3_1) {
          break block3
         }
         $5_1 = $4_1;
         break block5;
        }
        $5_1 = $38($3_1, $4_1);
       }
       if ($5_1) {
        break block5
       }
       HEAP32[$10_1 + 4 >> 2] = $4_1;
       break block6;
      }
      HEAP32[$10_1 + 4 >> 2] = $5_1;
      $13_1 = 0;
     }
     $6_1 = 8;
     break block7;
    }
    $3_1 = 0;
   }
   HEAP32[$6_1 + $10_1 >> 2] = $3_1;
   HEAP32[$10_1 >> 2] = $13_1;
   global$0 = $2_1 + 16 | 0;
   if (HEAP32[$7_1 + 4 >> 2] == 1) {
    $9_1 = HEAP32[$7_1 + 12 >> 2];
    $6_1 = HEAP32[$7_1 + 8 >> 2];
    break block;
   }
   $2_1 = HEAP32[$7_1 + 8 >> 2];
   HEAP32[$1_1 >> 2] = $14_1;
   HEAP32[$1_1 + 4 >> 2] = $2_1;
   $6_1 = -1;
  }
  HEAP32[$0_1 + 4 >> 2] = $9_1;
  HEAP32[$0_1 >> 2] = $6_1;
  global$0 = $7_1 + 16 | 0;
 }
 
 function $9($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $5_1 = HEAP32[$0_1 + 44 >> 2];
  if ($5_1 >>> 0 <= 15) {
   $3_1 = $0_1 + 36 | 0;
   if (HEAP32[$3_1 >> 2] == ($5_1 | 0)) {
    $4_1 = global$0 - 16 | 0;
    global$0 = $4_1;
    $8($4_1 + 8 | 0, $3_1, HEAP32[$3_1 >> 2], 1, 4, 8);
    $3_1 = HEAP32[$4_1 + 8 >> 2];
    if (($3_1 | 0) != -1) {
     $61($3_1, HEAP32[$4_1 + 12 >> 2]);
     wasm2js_trap();
    }
    global$0 = $4_1 + 16 | 0;
   }
   HEAP32[$0_1 + 44 >> 2] = $5_1 + 1;
   $0_1 = HEAP32[$0_1 + 40 >> 2] + ($5_1 << 3) | 0;
   HEAP32[$0_1 + 4 >> 2] = $2_1;
   HEAP32[$0_1 >> 2] = $1_1;
  }
 }
 
 function $10($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $8($1_1 + 8 | 0, $0_1, HEAP32[$0_1 >> 2], 1, 4, 12);
  $0_1 = HEAP32[$1_1 + 8 >> 2];
  if (($0_1 | 0) != -1) {
   $61($0_1, HEAP32[$1_1 + 12 >> 2]);
   wasm2js_trap();
  }
  global$0 = $1_1 + 16 | 0;
 }
 
 function $11($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = Math_fround(0), $7_1 = Math_fround(0), $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = Math_fround(0), $12_1 = 0, $13_1 = 0, $14_1 = Math_fround(0), $15_1 = Math_fround(0), $16_1 = 0;
  $5_1 = Math_imul($1_1, 60) + $0_1 | 0;
  $9_1 = HEAP32[$5_1 + 80 >> 2];
  HEAP32[$5_1 + 80 >> 2] = $2_1;
  $3_1 = $5_1 + 48 | 0;
  $7_1 = Math_fround(9.800000190734863);
  $11_1 = Math_fround(-13.600000381469727);
  $6_1 = Math_fround(4.800000190734863);
  block5 : {
   block4 : {
    block3 : {
     block2 : {
      block1 : {
       block : {
        $8_1 = HEAPU8[$5_1 + 107 | 0];
        switch ($8_1 - 1 | 0) {
        case 0:
         break block;
        case 1:
         break block1;
        case 2:
         break block2;
        case 3:
         break block3;
        case 4:
         break block4;
        default:
         break block5;
        };
       }
       $7_1 = Math_fround(7.800000190734863);
       $11_1 = Math_fround(-12.399999618530273);
       $6_1 = Math_fround(3.700000047683716);
       break block5;
      }
      $4_1 = 1;
      $7_1 = Math_fround(11.0);
      $11_1 = Math_fround(-14.199999809265137);
      $6_1 = Math_fround(5.199999809265137);
      break block5;
     }
     $12_1 = 1;
     $7_1 = Math_fround(9.199999809265137);
     $11_1 = Math_fround(-13.199999809265137);
     $6_1 = Math_fround(4.400000095367432);
     break block5;
    }
    $4_1 = 1;
    $7_1 = Math_fround(8.800000190734863);
    $11_1 = Math_fround(-13.0);
    $6_1 = Math_fround(4.300000190734863);
    $12_1 = 1;
    break block5;
   }
   $4_1 = 1;
   $7_1 = Math_fround(10.199999809265137);
   $6_1 = Math_fround(4.599999904632568);
  }
  $5_1 = HEAPU16[$3_1 + 42 >> 1];
  if ($5_1) {
   HEAP16[$3_1 + 42 >> 1] = $5_1 - 1
  }
  $5_1 = HEAPU16[$3_1 + 44 >> 1];
  if ($5_1) {
   HEAP16[$3_1 + 44 >> 1] = $5_1 - 1
  }
  $5_1 = HEAPU16[$3_1 + 46 >> 1];
  if ($5_1) {
   $5_1 = $5_1 - 1 | 0;
   HEAP16[$3_1 + 46 >> 1] = $5_1;
   $10_1 = ($5_1 & 65535) != 0;
  }
  $5_1 = HEAPU16[$3_1 + 48 >> 1];
  if ($5_1) {
   $5_1 = $5_1 - 1 | 0;
   HEAP16[$3_1 + 48 >> 1] = $5_1;
   $13_1 = ($5_1 & 65535) != 0;
  }
  $5_1 = HEAPU8[$3_1 + 57 | 0];
  if ($5_1) {
   HEAP8[$3_1 + 57 | 0] = $5_1 - 1
  }
  $5_1 = $9_1 ^ -1;
  $9_1 = HEAPU16[$3_1 + 52 >> 1];
  block6 : {
   if (!$9_1) {
    break block6
   }
   $9_1 = $9_1 - 1 | 0;
   HEAP16[$3_1 + 52 >> 1] = $9_1;
   if ($9_1 & 65535) {
    break block6
   }
   HEAP16[$3_1 + 50 >> 1] = 0;
  }
  $5_1 = $2_1 & $5_1;
  block35 : {
   block37 : {
    block15 : {
     block27 : {
      block18 : {
       block28 : {
        block20 : {
         block21 : {
          block8 : {
           block22 : {
            block24 : {
             block23 : {
              block10 : {
               block9 : {
                block7 : {
                 $9_1 = HEAPU8[$3_1 + 58 | 0];
                 switch ($9_1 - 4 | 0) {
                 case 8:
                  break block10;
                 case 0:
                 case 2:
                 case 3:
                 case 4:
                 case 5:
                 case 6:
                  break block7;
                 case 7:
                  break block9;
                 default:
                  break block8;
                 };
                }
                $10_1 = HEAPU16[$3_1 + 36 >> 1] + 1 | 0;
                $10_1 = $10_1 >>> 0 >= 65535 ? 65535 : $10_1;
                HEAP16[$3_1 + 36 >> 1] = $10_1;
                block13 : {
                 block14 : {
                  block12 : {
                   switch ($9_1 - 9 | 0) {
                   case 0:
                    if (!$4_1 | ($10_1 & 65535) != 11) {
                     break block13
                    }
                    $4_1 = $8_1 << 2;
                    $6_1 = HEAPF32[$4_1 + 1051180 >> 2];
                    $7_1 = HEAPF32[$4_1 + 1051156 >> 2];
                    $11_1 = HEAPF32[$4_1 + 1051132 >> 2];
                    $14_1 = HEAPF32[$3_1 + 4 >> 2];
                    $10_1 = HEAP8[$3_1 + 54 | 0];
                    $15_1 = HEAPF32[$3_1 >> 2];
                    $13_1 = HEAPU8[$8_1 + 1051126 | 0];
                    $16_1 = HEAPU8[$8_1 + 1051120 | 0];
                    $4_1 = HEAP32[$0_1 + 8 >> 2];
                    if (($4_1 | 0) == HEAP32[$0_1 >> 2]) {
                     $12($0_1)
                    }
                    HEAP32[$0_1 + 8 >> 2] = $4_1 + 1;
                    $4_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($4_1, 36) | 0;
                    HEAP8[$4_1 + 32 | 0] = 0;
                    $12_1 = $8_1 << 3;
                    $8_1 = $12_1 & 31;
                    if (($12_1 & 63) >>> 0 >= 32) {
                     $8_1 = 513 >>> $8_1 | 0
                    } else {
                     $8_1 = ((1 << $8_1) - 1 & 513) << 32 - $8_1 | 33554946 >>> $8_1
                    }
                    HEAP8[$4_1 + 31 | 0] = $8_1;
                    HEAP8[$4_1 + 30 | 0] = $1_1;
                    HEAP16[$4_1 + 28 >> 1] = $13_1;
                    HEAP32[$4_1 + 24 >> 2] = $16_1;
                    HEAPF32[$4_1 + 20 >> 2] = $11_1;
                    HEAPF32[$4_1 + 16 >> 2] = $7_1;
                    HEAP32[$4_1 + 12 >> 2] = 0;
                    HEAPF32[$4_1 + 4 >> 2] = $14_1 + Math_fround(-42.0);
                    $7_1 = $6_1;
                    $6_1 = Math_fround($10_1 | 0);
                    HEAPF32[$4_1 + 8 >> 2] = $7_1 * $6_1;
                    HEAPF32[$4_1 >> 2] = $15_1 + Math_fround($6_1 * Math_fround(32.0));
                    break block14;
                   case 1:
                    break block12;
                   default:
                    break block13;
                   };
                  }
                  if (!$12_1 | ($10_1 & 65535) != 14) {
                   break block13
                  }
                  $12_1 = HEAPU16[($8_1 << 1) + 1051204 >> 1];
                  $6_1 = HEAPF32[$3_1 + 4 >> 2];
                  $10_1 = HEAP8[$3_1 + 54 | 0];
                  $7_1 = HEAPF32[$3_1 >> 2];
                  $4_1 = HEAP32[$0_1 + 8 >> 2];
                  if (($4_1 | 0) == HEAP32[$0_1 >> 2]) {
                   $12($0_1)
                  }
                  HEAP32[$0_1 + 8 >> 2] = $4_1 + 1;
                  $4_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($4_1, 36) | 0;
                  HEAP8[$4_1 + 32 | 0] = 1;
                  HEAP8[$4_1 + 31 | 0] = ($8_1 | 0) == 3 ? 3 : 4;
                  HEAP8[$4_1 + 30 | 0] = $1_1;
                  HEAP16[$4_1 + 28 >> 1] = 80;
                  HEAP32[$4_1 + 24 >> 2] = $12_1;
                  HEAP32[$4_1 + 20 >> 2] = 1111490560;
                  HEAP32[$4_1 + 12 >> 2] = 0;
                  HEAP32[$4_1 + 16 >> 2] = 1110441984;
                  HEAPF32[$4_1 + 4 >> 2] = $6_1 + Math_fround(-44.0);
                  $6_1 = Math_fround($10_1 | 0);
                  HEAPF32[$4_1 + 8 >> 2] = $6_1 * Math_fround(9.5);
                  HEAPF32[$4_1 >> 2] = $7_1 + Math_fround($6_1 * Math_fround(40.0));
                 }
                 $9($0_1, 1050493, 10);
                }
                $4_1 = HEAPU16[$3_1 + 36 >> 1];
                if (!HEAPU8[$3_1 + 55 | 0]) {
                 break block15
                }
                block19 : {
                 block17 : {
                  block16 : {
                   if (($9_1 | 0) == 7) {
                    if (($4_1 - 4 & 65535) >>> 0 < 11) {
                     break block16
                    }
                   }
                   if (($9_1 | 0) != 8) {
                    break block15
                   }
                   if (($4_1 - 8 & 65535) >>> 0 >= 17) {
                    break block15
                   }
                   if (($2_1 & 192) == 192) {
                    break block17
                   }
                   if ($5_1 & 256) {
                    break block17
                   }
                   break block18;
                  }
                  if (($2_1 & 192) == 192) {
                   break block19
                  }
                  if ($5_1 & 256) {
                   break block19
                  }
                  break block20;
                 }
                 if (HEAP32[$3_1 + 24 >> 2] < 100) {
                  break block18
                 }
                 break block21;
                }
                if (HEAP32[$3_1 + 24 >> 2] < 100) {
                 break block20
                }
                break block21;
               }
               $4_1 = HEAPU16[$3_1 + 40 >> 1];
               if (!$4_1) {
                break block22
               }
               break block23;
              }
              $4_1 = HEAPU16[$3_1 + 40 >> 1];
              if (!$4_1) {
               break block24
              }
             }
             HEAP16[$3_1 + 40 >> 1] = $4_1 - 1;
             $0_1 = HEAPU16[$3_1 + 36 >> 1] + 1 | 0;
             HEAP16[$3_1 + 36 >> 1] = $0_1 >>> 0 >= 65535 ? 65535 : $0_1;
             return;
            }
            HEAP16[$3_1 + 42 >> 1] = 18;
           }
           HEAP16[$3_1 + 36 >> 1] = 0;
           HEAP8[$3_1 + 58 | 0] = 0;
          }
          block26 : {
           block25 : {
            if ($5_1 & 256) {
             break block25
            }
            $4_1 = $5_1 & 64;
            if ($4_1 ? $2_1 & 128 : 0) {
             break block25
            }
            if (!($2_1 & 64)) {
             break block26
            }
            if (!($5_1 & 128)) {
             break block26
            }
           }
           if (HEAP32[$3_1 + 24 >> 2] > 99) {
            break block21
           }
           $4_1 = $5_1 & 64;
          }
          if (!(!$4_1 | $13_1)) {
           break block27
          }
          if ($5_1 & 32) {
           break block28
          }
          block39 : {
           block38 : {
            block33 : {
             block29 : {
              block31 : {
               block30 : {
                if (!($5_1 & 16)) {
                 if (!($5_1 & 128) | $10_1) {
                  break block29
                 }
                 if (!($2_1 & 1)) {
                  break block30
                 }
                 $6_1 = Math_fround(-1.0);
                 break block31;
                }
                HEAP8[$3_1 + 55 | 0] = 0;
                HEAP32[$3_1 + 36 >> 2] = 983040;
                HEAP8[$3_1 + 58 | 0] = 7;
                block32 : {
                 if (!(HEAPF32[$3_1 + 4 >> 2] >= Math_fround(295.5))) {
                  break block32
                 }
                 if (!(HEAPF32[$3_1 + 12 >> 2] >= Math_fround(0.0))) {
                  break block32
                 }
                 HEAPF32[$3_1 + 8 >> 2] = Math_fround(HEAP8[$3_1 + 54 | 0]) * Math_fround(1.399999976158142);
                }
                $9($0_1, 1050221, 12);
                return;
               }
               if (!($2_1 & 2)) {
                break block33
               }
               $6_1 = Math_fround(1.0);
              }
              HEAP16[$3_1 + 46 >> 1] = 24;
              HEAP16[$3_1 + 42 >> 1] = 8;
              HEAP32[$3_1 + 36 >> 2] = 851968;
              HEAP8[$3_1 + 58 | 0] = 4;
              HEAPF32[$3_1 + 8 >> 2] = $7_1 * $6_1;
              $6_1 = Math_fround(HEAPF32[$3_1 + 4 >> 2] + Math_fround(-8.0));
              $7_1 = HEAPF32[$3_1 >> 2];
              $1_1 = HEAP32[$0_1 + 20 >> 2];
              if (($1_1 | 0) == HEAP32[$0_1 + 12 >> 2]) {
               $10($0_1 + 12 | 0)
              }
              HEAP32[$0_1 + 20 >> 2] = $1_1 + 1;
              $1_1 = HEAP32[$0_1 + 16 >> 2] + Math_imul($1_1, 12) | 0;
              HEAP8[$1_1 + 10 | 0] = 12;
              HEAP16[$1_1 + 8 >> 1] = 3076;
              HEAPF32[$1_1 + 4 >> 2] = $6_1;
              HEAPF32[$1_1 >> 2] = $7_1;
              $9($0_1, 1050321, 4);
              return;
             }
             if (!(HEAPF32[$3_1 + 4 >> 2] >= Math_fround(295.5) & HEAPF32[$3_1 + 12 >> 2] >= Math_fround(0.0))) {
              $11_1 = Math_fround(Math_fround(Math_fround(($2_1 >>> 1 & 1) - ($2_1 & 1) | 0) * Math_fround(.18000000715255737)) + HEAPF32[$3_1 + 8 >> 2]);
              $0_1 = global$0 - 32 | 0;
              global$0 = $0_1;
              $7_1 = Math_fround($6_1 * Math_fround(-1.100000023841858));
              $6_1 = Math_fround($6_1 * Math_fround(1.100000023841858));
              if (!($7_1 <= $6_1)) {
               HEAPF32[$0_1 + 8 >> 2] = $7_1;
               HEAPF32[$0_1 + 12 >> 2] = $6_1;
               HEAP32[$0_1 + 24 >> 2] = $0_1 + 12;
               HEAP32[$0_1 + 28 >> 2] = 3;
               HEAP32[$0_1 + 16 >> 2] = $0_1 + 8;
               HEAP32[$0_1 + 20 >> 2] = 3;
               $74(1048827, $0_1 + 16 | 0, 1050644);
               wasm2js_trap();
              }
              global$0 = $0_1 + 32 | 0;
              HEAP8[$3_1 + 58 | 0] = 3;
              $7_1 = $7_1 > $11_1 ? $7_1 : $11_1;
              HEAPF32[$3_1 + 8 >> 2] = $6_1 < $7_1 ? $6_1 : $7_1;
              break block35;
             }
             if (!($5_1 & 4)) {
              if (!($2_1 & 8)) {
               $4_1 = 1;
               $0_1 = $2_1 >>> 1 & 1;
               $1_1 = $2_1 & 1;
               block36 : {
                if (($0_1 | 0) == ($1_1 | 0)) {
                 HEAPF32[$3_1 + 8 >> 2] = HEAPF32[$3_1 + 8 >> 2] * Math_fround(.550000011920929);
                 $4_1 = 0;
                 break block36;
                }
                $0_1 = $0_1 - $1_1 | 0;
                $6_1 = Math_fround($6_1 * Math_fround($0_1 | 0));
                HEAPF32[$3_1 + 8 >> 2] = HEAPU8[$3_1 + 54 | 0] == ($0_1 & 255) ? $6_1 : Math_fround($6_1 * Math_fround(.8199999928474426));
               }
               HEAP8[$3_1 + 58 | 0] = $4_1;
               HEAP16[$3_1 + 36 >> 1] = HEAPU16[$3_1 + 36 >> 1] + 1;
               break block37;
              }
              HEAP8[$3_1 + 58 | 0] = 2;
              HEAPF32[$3_1 + 8 >> 2] = HEAPF32[$3_1 + 8 >> 2] * Math_fround(.5);
              break block35;
             }
             if (!($2_1 & 2)) {
              break block38
             }
             $6_1 = Math_fround($6_1 * Math_fround(.8999999761581421));
             break block39;
            }
            HEAP32[$3_1 + 44 >> 2] = 1441802;
            HEAP32[$3_1 + 36 >> 2] = 1179648;
            HEAP8[$3_1 + 58 | 0] = 6;
            HEAPF32[$3_1 + 8 >> 2] = HEAPF32[$3_1 + 8 >> 2] * Math_fround(.30000001192092896);
            $9($0_1, 1050309, 12);
            return;
           }
           $6_1 = $2_1 & 1 ? Math_fround($6_1 * Math_fround(-.8999999761581421)) : Math_fround(0.0);
          }
          HEAP8[$3_1 + 58 | 0] = 3;
          HEAPF32[$3_1 + 8 >> 2] = $6_1;
          HEAPF32[$3_1 + 12 >> 2] = $11_1;
          HEAP16[$3_1 + 36 >> 1] = 0;
          $9($0_1, 1050325, 4);
          return;
         }
         $6_1 = Math_fround(0.0);
         $3_1 = Math_imul($1_1, 60) + $0_1 | 0;
         $2_1 = $3_1 + 48 | 0;
         if ((HEAPU8[$3_1 + 107 | 0] - 3 & 255) >>> 0 >= 2) {
          $6_1 = Math_fround(Math_fround(HEAP8[$2_1 + 54 | 0]) * Math_fround(8.5))
         }
         HEAP8[$2_1 + 58 | 0] = 10;
         HEAP32[$2_1 + 24 >> 2] = 0;
         HEAP8[$2_1 + 55 | 0] = 0;
         HEAP32[$2_1 + 36 >> 2] = 2752512;
         HEAP16[$2_1 + 42 >> 1] = 20;
         HEAPF32[$2_1 + 8 >> 2] = $6_1;
         HEAP8[$0_1 + 196 | 0] = $1_1;
         HEAP16[$0_1 + 194 >> 1] = 4618;
         $6_1 = HEAPF32[$2_1 + 4 >> 2];
         $7_1 = HEAPF32[$2_1 >> 2];
         $1_1 = HEAP32[$0_1 + 20 >> 2];
         if (($1_1 | 0) == HEAP32[$0_1 + 12 >> 2]) {
          $10($0_1 + 12 | 0)
         }
         HEAP32[$0_1 + 20 >> 2] = $1_1 + 1;
         $1_1 = HEAP32[$0_1 + 16 >> 2] + Math_imul($1_1, 12) | 0;
         HEAP8[$1_1 + 10 | 0] = 24;
         HEAP16[$1_1 + 8 >> 1] = 6149;
         HEAPF32[$1_1 + 4 >> 2] = $6_1 + Math_fround(-42.0);
         HEAPF32[$1_1 >> 2] = $7_1;
         $9($0_1, 1050233, 11);
         return;
        }
        if (HEAPU16[$3_1 + 48 >> 1] ? 0 : $5_1 & 64) {
         break block27
        }
        if (!($5_1 & 32)) {
         break block15
        }
       }
       $1_1 = Math_imul($1_1, 60) + $0_1 | 0;
       HEAP8[$1_1 + 103 | 0] = 0;
       HEAP32[$1_1 + 84 >> 2] = 1703936;
       HEAP8[$1_1 + 106 | 0] = 8;
       block40 : {
        if (!(HEAPF32[$1_1 + 52 >> 2] >= Math_fround(295.5))) {
         break block40
        }
        if (!(HEAPF32[$1_1 + 60 >> 2] >= Math_fround(0.0))) {
         break block40
        }
        $1_1 = $1_1 + 48 | 0;
        HEAPF32[$1_1 + 8 >> 2] = Math_fround(HEAP8[$1_1 + 54 | 0]) * Math_fround(2.4000000953674316);
       }
       $9($0_1, 1050209, 12);
       return;
      }
      if (!($5_1 & 64)) {
       break block15
      }
      if (HEAPU16[$3_1 + 48 >> 1]) {
       break block15
      }
     }
     $2_1 = Math_imul($1_1, 60) + $0_1 | 0;
     HEAP8[$2_1 + 106 | 0] = 9;
     HEAP8[$2_1 + 103 | 0] = 0;
     HEAP32[$2_1 + 84 >> 2] = 2097152;
     HEAP16[$2_1 + 96 >> 1] = 28;
     $1_1 = HEAP32[$2_1 + 72 >> 2] + 6 | 0;
     $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
     HEAP32[$2_1 + 72 >> 2] = ($1_1 | 0) >= 100 ? 100 : $1_1;
     $1_1 = $2_1 + 48 | 0;
     block43 : {
      block42 : {
       block41 : {
        $2_1 = HEAPU8[$2_1 + 107 | 0];
        switch ($2_1 - 2 | 0) {
        case 0:
        case 2:
         break block41;
        default:
         break block42;
        };
       }
       if (!(HEAPF32[$1_1 + 4 >> 2] >= Math_fround(295.5))) {
        break block43
       }
       if (!(HEAPF32[$1_1 + 12 >> 2] >= Math_fround(0.0))) {
        break block43
       }
       HEAPF32[$1_1 + 8 >> 2] = HEAPF32[$1_1 + 8 >> 2] * Math_fround(.20000000298023224);
       break block43;
      }
      HEAPF32[$1_1 + 8 >> 2] = HEAPF32[($2_1 << 2) + 1051216 >> 2] * Math_fround(HEAP8[$1_1 + 54 | 0]);
      if ($2_1) {
       break block43
      }
      if (!(HEAPF32[$1_1 + 4 >> 2] >= Math_fround(295.5))) {
       break block43
      }
      if (!(HEAPF32[$1_1 + 12 >> 2] >= Math_fround(0.0))) {
       break block43
      }
      HEAP32[$1_1 + 12 >> 2] = -1062207488;
     }
     $9($0_1, 1050329, 12);
     return;
    }
    if ($4_1 >>> 0 < HEAPU16[$3_1 + 38 >> 1]) {
     break block37
    }
    HEAP8[$3_1 + 55 | 0] = 0;
    HEAP16[$3_1 + 36 >> 1] = 0;
    HEAP8[$3_1 + 58 | 0] = HEAPF32[$3_1 + 4 >> 2] >= Math_fround(295.5) ? (HEAPF32[$3_1 + 12 >> 2] >= Math_fround(0.0) ? 0 : 3) : 3;
   }
   return;
  }
  HEAP16[$3_1 + 36 >> 1] = HEAPU16[$3_1 + 36 >> 1] + 1;
 }
 
 function $12($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $8($1_1 + 8 | 0, $0_1, HEAP32[$0_1 >> 2], 1, 4, 36);
  $0_1 = HEAP32[$1_1 + 8 >> 2];
  if (($0_1 | 0) != -1) {
   $61($0_1, HEAP32[$1_1 + 12 >> 2]);
   wasm2js_trap();
  }
  global$0 = $1_1 + 16 | 0;
 }
 
 function $13($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = Math_fround(0), $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = Math_fround(0), $13_1 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = Math_fround(0), $16_1 = 0, $17_1 = 0;
  $4_1 = 230;
  $12_1 = Math_fround(74.0);
  $5_1 = 120;
  $14_1 = Math_fround(66.0);
  $7_1 = 105;
  $6_1 = Math_fround(54.0);
  $8_1 = 52;
  block5 : {
   block4 : {
    block3 : {
     block2 : {
      block1 : {
       block : {
        $16_1 = $0_1 + 48 | 0;
        $11_1 = $16_1 + Math_imul($1_1, 60) | 0;
        switch (HEAPU8[$11_1 + 59 | 0] - 1 | 0) {
        case 0:
         break block;
        case 1:
         break block1;
        case 2:
         break block2;
        case 3:
         break block3;
        case 4:
         break block4;
        default:
         break block5;
        };
       }
       $4_1 = 270;
       $12_1 = Math_fround(84.0);
       $5_1 = 145;
       $14_1 = Math_fround(72.0);
       $7_1 = 130;
       $6_1 = Math_fround(56.0);
       $8_1 = 62;
       break block5;
      }
      $4_1 = 225;
      $9_1 = 1;
      $12_1 = Math_fround(50.0);
      $5_1 = 88;
      $14_1 = Math_fround(64.0);
      $7_1 = 96;
      $6_1 = Math_fround(52.0);
      $8_1 = 48;
      break block5;
     }
     $17_1 = 1;
     $4_1 = 240;
     $12_1 = Math_fround(82.0);
     $5_1 = 125;
     $14_1 = Math_fround(86.0);
     $7_1 = 112;
     $6_1 = Math_fround(66.0);
     $8_1 = 54;
     break block5;
    }
    $4_1 = 245;
    $9_1 = 1;
    $12_1 = Math_fround(50.0);
    $5_1 = 96;
    $14_1 = Math_fround(68.0);
    $7_1 = 104;
    $8_1 = 50;
    $17_1 = 1;
    break block5;
   }
   $4_1 = 260;
   $9_1 = 1;
   $12_1 = Math_fround(60.0);
   $5_1 = 110;
   $14_1 = Math_fround(76.0);
   $7_1 = 118;
   $6_1 = Math_fround(62.0);
   $8_1 = 58;
  }
  $10_1 = HEAPU16[$11_1 + 36 >> 1];
  block10 : {
   block11 : {
    block14 : {
     block13 : {
      block12 : {
       block9 : {
        switch (HEAPU8[$11_1 + 58 | 0] - 7 | 0) {
        case 0:
         if (($10_1 - 4 & 65535) >>> 0 >= 5) {
          break block10
         }
         $9_1 = 1;
         $13_1 = Math_fround(4.199999809265137);
         $5_1 = 0;
         $4_1 = 0;
         $7_1 = 13;
         break block11;
        case 1:
         if (($10_1 - 8 & 65535) >>> 0 > 6) {
          break block10
         }
         $4_1 = 1;
         $13_1 = Math_fround(7.599999904632568);
         $15_1 = Math_fround(-2.5);
         $5_1 = 0;
         $9_1 = 1;
         $8_1 = $7_1;
         $6_1 = $14_1;
         $7_1 = 22;
         break block11;
        case 2:
         if ($9_1) {
          break block10
         }
         if (($10_1 - 9 & 65535) >>> 0 < 5) {
          break block12
         }
         if (($10_1 - 16 & 65535) >>> 0 >= 6) {
          break block10
         }
         $6_1 = Math_fround($12_1 + Math_fround(8.0));
         $4_1 = 1;
         $8_1 = ($5_1 + 1 & 254) >>> 1 | 0;
         $9_1 = 2;
         $13_1 = Math_fround(9.0);
         $15_1 = Math_fround(-6.0);
         $5_1 = 0;
         $7_1 = 28;
         break block11;
        case 3:
         break block9;
        default:
         break block10;
        };
       }
       if ($17_1) {
        break block10
       }
       if (($10_1 - 10 & 65535) >>> 0 < 4) {
        break block13
       }
       if (($10_1 - 17 & 65535) >>> 0 < 4) {
        break block14
       }
       if (($10_1 - 25 & 65535) >>> 0 >= 6) {
        break block10
       }
       $5_1 = 1;
       $8_1 = $4_1 - (($4_1 >>> 0) / 3 << 1) | 0;
       $6_1 = Math_fround(104.0);
       $9_1 = 4;
       $13_1 = Math_fround(11.5);
       $15_1 = Math_fround(-8.199999809265137);
       $4_1 = 1;
       $7_1 = 42;
       break block11;
      }
      $4_1 = 1;
      $8_1 = $5_1 >>> 1 | 0;
      $13_1 = Math_fround(4.0);
      $15_1 = Math_fround(-3.5);
      $5_1 = 0;
      $9_1 = 1;
      $6_1 = $12_1;
      $7_1 = 18;
      break block11;
     }
     $8_1 = ($4_1 >>> 0) / 3 | 0;
     $6_1 = Math_fround(92.0);
     $5_1 = 1;
     $13_1 = Math_fround(3.0);
     $15_1 = Math_fround(-2.5);
     $4_1 = 1;
     $9_1 = 1;
     $7_1 = 20;
     break block11;
    }
    $8_1 = ($4_1 >>> 0) / 3 | 0;
    $6_1 = Math_fround(96.0);
    $9_1 = 2;
    $13_1 = Math_fround(3.5);
    $15_1 = Math_fround(-3.5);
    $5_1 = 1;
    $4_1 = 1;
    $7_1 = 22;
   }
   $17_1 = HEAPU8[$11_1 + 55 | 0];
   if ($17_1 & $9_1) {
    break block10
   }
   $10_1 = $16_1 + Math_imul($2_1, 60) | 0;
   if (HEAPU16[$10_1 + 42 >> 1]) {
    break block10
   }
   if (!(Math_fround(Math_abs(Math_fround(Math_fround(HEAPF32[$11_1 >> 2] + Math_fround(Math_fround($6_1 * Math_fround(.550000011920929)) * Math_fround(HEAP8[$11_1 + 54 | 0]))) - HEAPF32[$10_1 >> 2]))) <= Math_fround(Math_fround($6_1 * Math_fround(.5)) + Math_fround(19.799999237060547)))) {
    break block10
   }
   $16_1 = HEAPU8[$10_1 + 58 | 0];
   $6_1 = ($16_1 | 0) == 2 ? Math_fround(50.0) : ($16_1 | 0) == 12 ? Math_fround(50.0) : Math_fround(76.0);
   if (!(Math_fround(Math_abs(Math_fround(Math_fround(HEAPF32[$11_1 + 4 >> 2] + Math_fround(-41.79999923706055)) + Math_fround(Math_fround($6_1 * Math_fround(.5)) - HEAPF32[$10_1 + 4 >> 2])))) <= Math_fround(Math_fround($6_1 * Math_fround(.6200000047683716)) + Math_fround(16.0)))) {
    break block10
   }
   HEAP8[$11_1 + 55 | 0] = $9_1 | $17_1;
   $14($0_1, $1_1, $2_1, $3_1, $8_1, $13_1, $15_1, $7_1, $4_1, $5_1);
  }
 }
 
 function $14($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1, $9_1) {
  var $10_1 = 0, $11_1 = 0, $12_1 = Math_fround(0), $13_1 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = Math_fround(0), $16_1 = 0, $17_1 = 0;
  if ($1_1 >>> 0 <= 1) {
   $10_1 = $0_1 + 48 | 0;
   $11_1 = $10_1 + Math_imul($1_1, 60) | 0;
   $2_1 = $10_1 + Math_imul($2_1, 60) | 0;
   $12_1 = Math_fround(Math_fround(HEAPF32[$11_1 >> 2] + HEAPF32[$2_1 >> 2]) * Math_fround(.5));
   $14_1 = HEAPF32[$2_1 + 4 >> 2];
   $10_1 = HEAPU8[$2_1 + 58 | 0];
   $13_1 = Math_fround($14_1 - (($10_1 | 0) == 2 ? Math_fround(27.5) : ($10_1 | 0) == 12 ? Math_fround(27.5) : Math_fround(41.79999923706055)));
   if (!HEAPU16[$2_1 + 44 >> 1]) {
    $15_1 = Math_fround(HEAP8[$11_1 + 54 | 0]);
    block2 : {
     block1 : {
      block : {
       $16_1 = $14_1 >= Math_fround(295.5) & HEAPF32[$2_1 + 12 >> 2] >= Math_fround(0.0);
       if (!$16_1) {
        break block
       }
       if (($10_1 | 0) != 5 & $10_1 >>> 0 >= 4) {
        break block
       }
       if (!((HEAP8[$2_1 + 54 | 0] > 0 ? $3_1 : ($3_1 & 2) >>> 1 | 0) & 1)) {
        break block
       }
       if ($9_1) {
        break block1
       }
       $1_1 = 0;
       if (!$8_1) {
        break block2
       }
       $1_1 = ($4_1 | 0) / 8 | 0;
       $1_1 = ($1_1 | 0) <= 4 ? 4 : $1_1;
       break block2;
      }
      HEAP16[$2_1 + 52 >> 1] = 55;
      HEAP8[$2_1 + 57 | 0] = 8;
      HEAPF32[$2_1 + 8 >> 2] = $5_1 * $15_1;
      $3_1 = HEAPU16[$2_1 + 50 >> 1] + 1 | 0;
      $3_1 = $3_1 >>> 0 >= 65535 ? 65535 : $3_1;
      HEAP16[$2_1 + 50 >> 1] = $3_1;
      $10_1 = $4_1;
      $4_1 = Math_imul($3_1 - 1 & 65535, -12);
      $4_1 = (Math_imul($10_1, (($4_1 | 0) <= -55 ? -55 : $4_1) + 100 | 0) | 0) / 100 | 0;
      $4_1 = ($4_1 | 0) <= 10 ? 10 : $4_1;
      HEAP32[$2_1 + 28 >> 2] = $4_1;
      $17_1 = HEAP32[$2_1 + 16 >> 2] - $4_1 | 0;
      $10_1 = ($17_1 | 0) > 0;
      HEAP32[$2_1 + 16 >> 2] = $10_1 ? $17_1 : 0;
      block3 : {
       if ($10_1 ? $6_1 < Math_fround(-4.5) : 1) {
        HEAP8[$2_1 + 58 | 0] = 12;
        $5_1 = $6_1 != $6_1 ? Math_fround(-5.199999809265137) : $6_1;
        HEAPF32[$2_1 + 12 >> 2] = $5_1 < Math_fround(-5.199999809265137) ? $5_1 : Math_fround(-5.199999809265137);
        $7_1 = $7_1 & 65535;
        $7_1 = $7_1 >>> 0 <= 30 ? 30 : $7_1;
        break block3;
       }
       if (!$16_1) {
        $5_1 = $6_1 != $6_1 ? Math_fround(-3.799999952316284) : $6_1;
        HEAPF32[$2_1 + 12 >> 2] = $5_1 < Math_fround(-3.799999952316284) ? $5_1 : Math_fround(-3.799999952316284);
       }
       HEAP8[$2_1 + 58 | 0] = 11;
      }
      $10_1 = HEAP32[$2_1 + 24 >> 2] + ($8_1 ? 11 : 7) | 0;
      $10_1 = ($10_1 | 0) > 0 ? $10_1 : 0;
      HEAP32[$2_1 + 24 >> 2] = ($10_1 | 0) >= 100 ? 100 : $10_1;
      HEAP16[$2_1 + 36 >> 1] = 0;
      HEAP16[$2_1 + 40 >> 1] = $7_1;
      $2_1 = HEAP32[$11_1 + 24 >> 2] + ($9_1 ? 0 : $8_1 ? 14 : 9) | 0;
      $2_1 = ($2_1 | 0) > 0 ? $2_1 : 0;
      HEAP32[$11_1 + 24 >> 2] = ($2_1 | 0) >= 100 ? 100 : $2_1;
      if (!$1_1) {
       HEAP32[$0_1 + 176 >> 2] = HEAP32[$0_1 + 176 >> 2] + Math_imul($4_1, $3_1 & 65535)
      }
      HEAP8[$0_1 + 194 | 0] = $9_1 ? 11 : $8_1 ? 7 : 3;
      HEAP8[$0_1 + 193 | 0] = $9_1 ? 9 : $8_1 ? 6 : 3;
      $1_1 = $0_1 + 12 | 0;
      block5 : {
       block4 : {
        if (!$8_1) {
         $2_1 = HEAP32[$0_1 + 20 >> 2];
         if (($2_1 | 0) == HEAP32[$0_1 + 12 >> 2]) {
          $10($1_1)
         }
         HEAP32[$0_1 + 20 >> 2] = $2_1 + 1;
         $1_1 = HEAP32[$0_1 + 16 >> 2] + Math_imul($2_1, 12) | 0;
         HEAP8[$1_1 + 9 | 0] = 11;
         HEAP8[$1_1 + 10 | 0] = 11;
         HEAP8[$1_1 + 8 | 0] = $9_1 ? 5 : 0;
         HEAPF32[$1_1 + 4 >> 2] = $13_1;
         HEAPF32[$1_1 >> 2] = $12_1;
         if ($9_1) {
          break block4
         }
         $1_1 = 1050576;
         break block5;
        }
        $2_1 = HEAP32[$0_1 + 20 >> 2];
        if (($2_1 | 0) == HEAP32[$0_1 + 12 >> 2]) {
         $10($1_1)
        }
        HEAP32[$0_1 + 20 >> 2] = $2_1 + 1;
        $1_1 = HEAP32[$0_1 + 16 >> 2] + Math_imul($2_1, 12) | 0;
        HEAP8[$1_1 + 9 | 0] = 16;
        HEAP8[$1_1 + 10 | 0] = 16;
        HEAP8[$1_1 + 8 | 0] = $9_1 ? 5 : 1;
        HEAPF32[$1_1 + 4 >> 2] = $13_1;
        HEAPF32[$1_1 >> 2] = $12_1;
        if ($9_1) {
         break block4
        }
        $1_1 = 1050585;
        break block5;
       }
       $1_1 = 1050594;
      }
      $9($0_1, $1_1, 9);
      return;
     }
     $1_1 = ($4_1 | 0) / 5 | 0;
     $1_1 = ($1_1 | 0) <= 12 ? 12 : $1_1;
    }
    $3_1 = HEAP32[$2_1 + 24 >> 2] + 7 | 0;
    $3_1 = ($3_1 | 0) > 0 ? $3_1 : 0;
    HEAP32[$2_1 + 24 >> 2] = ($3_1 | 0) >= 100 ? 100 : $3_1;
    $3_1 = HEAP32[$11_1 + 24 >> 2] + 5 | 0;
    $3_1 = ($3_1 | 0) > 0 ? $3_1 : 0;
    HEAP32[$11_1 + 24 >> 2] = ($3_1 | 0) >= 100 ? 100 : $3_1;
    HEAP8[$2_1 + 58 | 0] = 5;
    HEAP32[$2_1 + 36 >> 2] = 786432;
    HEAPF32[$2_1 + 8 >> 2] = Math_fround($5_1 * Math_fround(.550000011920929)) * $15_1;
    $1_1 = HEAP32[$2_1 + 16 >> 2] - $1_1 | 0;
    HEAP32[$2_1 + 16 >> 2] = ($1_1 | 0) <= 1 ? 1 : $1_1;
    HEAP8[$0_1 + 194 | 0] = 3;
    HEAP8[$0_1 + 193 | 0] = $8_1 ? 5 : 3;
    $1_1 = HEAP32[$0_1 + 20 >> 2];
    if (($1_1 | 0) == HEAP32[$0_1 + 12 >> 2]) {
     $10($0_1 + 12 | 0)
    }
    HEAP32[$0_1 + 20 >> 2] = $1_1 + 1;
    $1_1 = HEAP32[$0_1 + 16 >> 2] + Math_imul($1_1, 12) | 0;
    HEAP8[$1_1 + 10 | 0] = 12;
    HEAP16[$1_1 + 8 >> 1] = 3074;
    HEAPF32[$1_1 + 4 >> 2] = $13_1;
    HEAPF32[$1_1 >> 2] = $12_1;
    $9($0_1, 1050603, 5);
    return;
   }
   HEAP8[$2_1 + 58 | 0] = 0;
   HEAP16[$2_1 + 42 >> 1] = 14;
   HEAP16[$2_1 + 44 >> 1] = 0;
   HEAP16[$2_1 + 36 >> 1] = 0;
   HEAP8[$0_1 + 193 | 0] = 10;
   HEAP8[$0_1 + 194 | 0] = 5;
   $1_1 = HEAP32[$2_1 + 24 >> 2] + 22 | 0;
   $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
   HEAP32[$2_1 + 24 >> 2] = ($1_1 | 0) >= 100 ? 100 : $1_1;
   $1_1 = HEAP32[$0_1 + 20 >> 2];
   if (($1_1 | 0) == HEAP32[$0_1 + 12 >> 2]) {
    $10($0_1 + 12 | 0)
   }
   HEAP32[$0_1 + 20 >> 2] = $1_1 + 1;
   $1_1 = HEAP32[$0_1 + 16 >> 2] + Math_imul($1_1, 12) | 0;
   HEAP8[$1_1 + 10 | 0] = 18;
   HEAP16[$1_1 + 8 >> 1] = 4611;
   HEAPF32[$1_1 + 4 >> 2] = $13_1;
   HEAPF32[$1_1 >> 2] = $12_1;
   $9($0_1, 1050608, 5);
   return;
  }
  $76($1_1, 2, 1050560);
  wasm2js_trap();
 }
 
 function $15($0_1) {
  var $1_1 = Math_fround(0), $2_1 = 0, $3_1 = Math_fround(0), $4_1 = Math_fround(0), $5_1 = 0, $6_1 = Math_fround(0), $7_1 = 0;
  $5_1 = $0_1 + 48 | 0;
  $2_1 = 1;
  $0_1 = 0;
  while (1) {
   $0_1 = Math_imul($0_1, 60) + $5_1 | 0;
   $3_1 = HEAPF32[$0_1 + 12 >> 2];
   $1_1 = Math_fround($3_1 + HEAPF32[$0_1 + 4 >> 2]);
   HEAPF32[$0_1 + 4 >> 2] = $1_1;
   $6_1 = HEAPF32[$0_1 >> 2];
   $4_1 = HEAPF32[$0_1 + 8 >> 2];
   if ($1_1 < Math_fround(296.0)) {
    HEAPF32[$0_1 + 12 >> 2] = $3_1 + Math_fround(.6800000071525574)
   }
   if ($1_1 >= Math_fround(296.0)) {
    HEAP32[$0_1 + 12 >> 2] = 0;
    HEAP32[$0_1 + 4 >> 2] = 1133772800;
    HEAPF32[$0_1 + 8 >> 2] = $4_1 * Math_fround(.800000011920929);
   }
   $1_1 = Math_fround($4_1 + $6_1);
   $1_1 = $1_1 < Math_fround(56.0) ? Math_fround(56.0) : $1_1;
   HEAPF32[$0_1 >> 2] = $1_1 > Math_fround(724.0) ? Math_fround(724.0) : $1_1;
   $0_1 = 1;
   $7_1 = $2_1;
   $2_1 = 0;
   if ($7_1) {
    continue
   }
   break;
  };
 }
 
 function $16($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $5($3_1 + 4 | 0, $2_1, 0);
  $4_1 = HEAP32[$3_1 + 8 >> 2];
  if (HEAP32[$3_1 + 4 >> 2] != 1) {
   $5_1 = HEAP32[$3_1 + 12 >> 2];
   if ($2_1) {
    $99($5_1, $1_1, $2_1)
   }
   HEAP32[$0_1 + 8 >> 2] = $2_1;
   HEAP32[$0_1 + 4 >> 2] = $5_1;
   HEAP32[$0_1 >> 2] = $4_1;
   global$0 = $3_1 + 16 | 0;
   return;
  }
  $61($4_1, HEAP32[$3_1 + 12 >> 2]);
  wasm2js_trap();
 }
 
 function $17($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $4_1 = HEAP32[$0_1 >> 2];
  $6_1 = HEAP32[$0_1 + 8 >> 2];
  if (($4_1 | 0) == ($6_1 | 0)) {
   $7($0_1, $6_1, 1);
   $4_1 = HEAP32[$0_1 >> 2];
  }
  $3_1 = $6_1 + 1 | 0;
  HEAP32[$0_1 + 8 >> 2] = $3_1;
  $5_1 = HEAP32[$0_1 + 4 >> 2];
  HEAP8[$6_1 + $5_1 | 0] = 34;
  if ($4_1 - $3_1 >>> 0 < $2_1 >>> 0) {
   $7($0_1, $3_1, $2_1);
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
   $7($0_1, $2_1, 2);
   $5_1 = HEAP32[$0_1 + 4 >> 2];
   $2_1 = HEAP32[$0_1 + 8 >> 2];
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + 2;
  $0_1 = $2_1 + $5_1 | 0;
  HEAP8[$0_1 | 0] = 34;
  HEAP8[$0_1 + 1 | 0] = 58;
 }
 
 function $18($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = Math_fround(0);
  $4_1 = global$0 - 32 | 0;
  global$0 = $4_1;
  $17($0_1, $1_1, $2_1);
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
    $7($0_1, $1_1, 1)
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
  $7_1 = $1_1 ^ __wasm_i64_udiv($7_1 - $1_1 | 0, ($1_1 ^ $5_1) - (($1_1 >>> 0 > $7_1 >>> 0) + $1_1 | 0) | 0, 10, 0);
  $5_1 = $7_1 - $1_1 | 0;
  i64toi32_i32$HIGH_BITS = (i64toi32_i32$HIGH_BITS ^ $1_1) - (($1_1 >>> 0 > $7_1 >>> 0) + $1_1 | 0) | 0;
  HEAP32[$4_1 >> 2] = $5_1;
  $1_1 = i64toi32_i32$HIGH_BITS;
  HEAP32[$4_1 + 4 >> 2] = $1_1;
  $1_1 = __wasm_i64_mul($5_1, $1_1, 10, 0);
  HEAP32[$4_1 + 8 >> 2] = $2_1 - $1_1;
  HEAP32[$4_1 + 12 >> 2] = $6_1 - (i64toi32_i32$HIGH_BITS + ($1_1 >>> 0 > $2_1 >>> 0) | 0);
  HEAP32[$4_1 + 28 >> 2] = 4;
  HEAP32[$4_1 + 20 >> 2] = 4;
  HEAP32[$4_1 + 24 >> 2] = $4_1 + 8;
  HEAP32[$4_1 + 16 >> 2] = $4_1;
  $73($0_1, 1051072, 1048576, $4_1 + 16 | 0);
  $1_1 = HEAP32[$0_1 + 8 >> 2];
  if (($1_1 | 0) == HEAP32[$0_1 >> 2]) {
   $7($0_1, $1_1, 1)
  }
  HEAP32[$0_1 + 8 >> 2] = $1_1 + 1;
  HEAP8[$1_1 + HEAP32[$0_1 + 4 >> 2] | 0] = 44;
  global$0 = $4_1 + 32 | 0;
 }
 
 function $19($0_1, $1_1, $2_1) {
  var $3_1 = 0;
  $3_1 = HEAP32[$0_1 + 8 >> 2];
  if (HEAP32[$0_1 >> 2] - $3_1 >>> 0 < $2_1 >>> 0) {
   $7($0_1, $3_1, $2_1);
   $3_1 = HEAP32[$0_1 + 8 >> 2];
  }
  if ($2_1) {
   $99(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1)
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
 }
 
 function $20($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0;
  $5_1 = global$0 - 16 | 0;
  global$0 = $5_1;
  HEAP32[$5_1 >> 2] = $3_1;
  HEAP32[$5_1 + 4 >> 2] = $4_1;
  $17($0_1, $1_1, $2_1);
  HEAP32[$5_1 + 12 >> 2] = 4;
  HEAP32[$5_1 + 8 >> 2] = $5_1;
  $73($0_1, 1051072, 1049069, $5_1 + 8 | 0);
  $1_1 = HEAP32[$0_1 + 8 >> 2];
  if (($1_1 | 0) == HEAP32[$0_1 >> 2]) {
   $7($0_1, $1_1, 1)
  }
  HEAP32[$0_1 + 8 >> 2] = $1_1 + 1;
  HEAP8[$1_1 + HEAP32[$0_1 + 4 >> 2] | 0] = 44;
  global$0 = $5_1 + 16 | 0;
 }
 
 function $21($0_1, $1_1, $2_1, $3_1, $4_1) {
  $17($0_1, $1_1, $2_1);
  $22($0_1, $3_1, $4_1);
  $1_1 = HEAP32[$0_1 + 8 >> 2];
  if (($1_1 | 0) == HEAP32[$0_1 >> 2]) {
   $7($0_1, $1_1, 1)
  }
  HEAP32[$0_1 + 8 >> 2] = $1_1 + 1;
  HEAP8[$1_1 + HEAP32[$0_1 + 4 >> 2] | 0] = 44;
 }
 
 function $22($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0;
  $4_1 = HEAP32[$0_1 + 8 >> 2];
  if (($4_1 | 0) == HEAP32[$0_1 >> 2]) {
   $7($0_1, $4_1, 1)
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
           $7($0_1, $3_1, $4_1)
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
          $7($0_1, $3_1, 2);
          $6_1 = HEAP32[$0_1 + 4 >> 2];
          $3_1 = HEAP32[$0_1 + 8 >> 2];
         }
         $2_1 = $3_1 + $6_1 | 0;
         HEAP8[$2_1 | 0] = 92;
         HEAP8[$2_1 + 1 | 0] = 34;
         break block5;
        }
        if (HEAP32[$0_1 >> 2] - $3_1 >>> 0 <= 1) {
         $7($0_1, $3_1, 2);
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
   $7($0_1, $3_1, 1)
  }
  HEAP32[$0_1 + 8 >> 2] = $3_1 + 1;
  HEAP8[HEAP32[$0_1 + 4 >> 2] + $3_1 | 0] = 34;
 }
 
 function $23($0_1, $1_1) {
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
   $7($0_1, $5_1, $3_1)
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
 
 function $24($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0;
  $3_1 = HEAP32[$0_1 + 8 >> 2];
  block1 : {
   block : {
    if (HEAP32[$0_1 >> 2] - $3_1 >>> 0 < $2_1 >>> 0) {
     $7($0_1, $3_1, $2_1);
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
 
 function $25($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  if (HEAPU8[1055740] != 1) {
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
      $3_1 = $38(4096, 1);
      if (!$3_1) {
       break block2
      }
      $5_1 = 4;
      $1_1 = 0;
     }
     block4 : {
      switch (HEAPU8[1055740] - 1 | 0) {
      case 0:
       HEAP8[1055740] = 2;
       $2_1 = HEAP32[263931];
       if ($2_1) {
        $0_1 = HEAP32[263930];
        while (1) {
         if (HEAP32[$0_1 >> 2] != -1) {
          $0($0_1)
         }
         $0_1 = $0_1 + 200 | 0;
         $2_1 = $2_1 - 1 | 0;
         if ($2_1) {
          continue
         }
         break;
        };
       }
       $4(1055716, 4, 200);
       $4(1055728, 1, 1);
      default:
       HEAP8[1055740] = 1;
       HEAP32[263934] = $6_1;
       HEAP32[263933] = $3_1;
       HEAP32[263932] = $4_1;
       HEAP32[263931] = $7_1;
       HEAP32[263930] = $5_1;
       HEAP32[263929] = $8_1;
       HEAP32[263928] = $1_1;
       break block6;
      case 1:
       break block4;
      };
     }
     wasm2js_trap();
    }
    $61(1, 4096);
    wasm2js_trap();
   }
  }
  return 1055712;
 }
 
 function $26($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $73($0_1, 1051072, $1_1, $2_1) | 0;
 }
 
 function $27($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0;
  $7_1 = global$0 - 208 | 0;
  global$0 = $7_1;
  $2_1 = $7_1 + 8 | 0;
  $5_1 = (($0_1 >>> 16 & 255) >>> 0) % 6 | 0;
  $4_1 = $0_1 >>> 24 | 0;
  $4_1 = $4_1 >>> 0 >= 3 ? 3 : $4_1;
  $6_1 = (($0_1 >>> 8 & 255) >>> 0) % 6 | 0;
  $10_1 = HEAPU16[($6_1 << 1) + 1051240 >> 1];
  $8_1 = (($0_1 & 255) >>> 0) % 6 | 0;
  $11_1 = HEAPU16[($8_1 << 1) + 1051240 >> 1];
  block3 : {
   block2 : {
    block1 : {
     block : {
      $12_1 = $38(288, 4);
      if ($12_1) {
       $13_1 = $38(288, 4);
       if (!$13_1) {
        break block
       }
       $0_1 = 1;
       $9_1 = ($4_1 & 255) == 3;
       if (!$9_1) {
        $14_1 = 7;
        $0_1 = $38(7, 1);
        if (!$0_1) {
         break block1
        }
        $3_1 = HEAPU8[1050510] | HEAPU8[1050511] << 8 | (HEAPU8[1050512] << 16 | HEAPU8[1050513] << 24);
        HEAP8[$0_1 + 3 | 0] = $3_1;
        HEAP8[$0_1 + 4 | 0] = $3_1 >>> 8;
        HEAP8[$0_1 + 5 | 0] = $3_1 >>> 16;
        HEAP8[$0_1 + 6 | 0] = $3_1 >>> 24;
        $3_1 = HEAPU8[1050507] | HEAPU8[1050508] << 8 | (HEAPU8[1050509] << 16 | HEAPU8[1050510] << 24);
        HEAP8[$0_1 | 0] = $3_1;
        HEAP8[$0_1 + 1 | 0] = $3_1 >>> 8;
        HEAP8[$0_1 + 2 | 0] = $3_1 >>> 16;
        HEAP8[$0_1 + 3 | 0] = $3_1 >>> 24;
       }
       $3_1 = $38(128, 4);
       if (!$3_1) {
        break block2
       }
       $1_1 = $1_1 & 255;
       HEAP8[$2_1 + 191 | 0] = $1_1 >>> 0 >= 2 ? 2 : $1_1;
       HEAP8[$2_1 + 190 | 0] = $5_1;
       HEAP8[$2_1 + 188 | 0] = $4_1;
       HEAP32[$2_1 + 72 >> 2] = 0;
       HEAP32[$2_1 + 76 >> 2] = 0;
       HEAP32[$2_1 + 68 >> 2] = $11_1;
       HEAP32[$2_1 + 64 >> 2] = $11_1;
       HEAP32[$2_1 + 56 >> 2] = 0;
       HEAP32[$2_1 + 60 >> 2] = 0;
       HEAP32[$2_1 + 48 >> 2] = 1130102784;
       HEAP32[$2_1 + 52 >> 2] = 1133772800;
       HEAP32[$2_1 + 80 >> 2] = 0;
       HEAP32[$2_1 + 84 >> 2] = 0;
       HEAP32[$2_1 + 88 >> 2] = 0;
       HEAP32[$2_1 + 92 >> 2] = 0;
       HEAP16[$2_1 + 94 >> 1] = 0;
       HEAP16[$2_1 + 96 >> 1] = 0;
       HEAP16[$2_1 + 98 >> 1] = 0;
       HEAP16[$2_1 + 100 >> 1] = 0;
       HEAP32[$2_1 + 128 >> 2] = $10_1;
       HEAP32[$2_1 + 124 >> 2] = $10_1;
       HEAP32[$2_1 + 116 >> 2] = 0;
       HEAP32[$2_1 + 120 >> 2] = 0;
       HEAP32[$2_1 + 108 >> 2] = 1141637120;
       HEAP32[$2_1 + 112 >> 2] = 1133772800;
       HEAP8[$2_1 + 107 | 0] = $8_1;
       HEAP8[$2_1 + 103 | 0] = 0;
       HEAP8[$2_1 + 104 | 0] = 0;
       HEAP8[$2_1 + 105 | 0] = 0;
       HEAP8[$2_1 + 106 | 0] = 0;
       HEAP8[$2_1 + 102 | 0] = 1;
       HEAP16[$2_1 + 154 >> 1] = 0;
       HEAP16[$2_1 + 156 >> 1] = 0;
       HEAP16[$2_1 + 158 >> 1] = 0;
       HEAP16[$2_1 + 160 >> 1] = 0;
       HEAP32[$2_1 + 148 >> 2] = 0;
       HEAP32[$2_1 + 152 >> 2] = 0;
       HEAP32[$2_1 + 140 >> 2] = 0;
       HEAP32[$2_1 + 144 >> 2] = 0;
       HEAP32[$2_1 + 132 >> 2] = 0;
       HEAP32[$2_1 + 136 >> 2] = 0;
       HEAP8[$2_1 + 163 | 0] = 0;
       HEAP8[$2_1 + 164 | 0] = 0;
       HEAP8[$2_1 + 165 | 0] = 0;
       HEAP8[$2_1 + 166 | 0] = 0;
       HEAP8[$2_1 + 167 | 0] = $6_1;
       HEAP8[$2_1 + 162 | 0] = 255;
       HEAP32[$2_1 >> 2] = 8;
       HEAP32[$2_1 + 4 >> 2] = $12_1;
       HEAP32[$2_1 + 16 >> 2] = $13_1;
       HEAP32[$2_1 + 20 >> 2] = 0;
       HEAP8[$2_1 + 189 | 0] = $9_1;
       HEAP32[$2_1 + 8 >> 2] = 0;
       HEAP32[$2_1 + 12 >> 2] = 24;
       HEAP8[$2_1 + 192 | 0] = 1;
       HEAP16[$2_1 + 184 >> 1] = $9_1 ? 0 : 96;
       HEAP8[$2_1 + 193 | 0] = 0;
       HEAP8[$2_1 + 194 | 0] = 0;
       HEAP8[$2_1 + 195 | 0] = 0;
       HEAP8[$2_1 + 196 | 0] = 0;
       HEAP32[$2_1 + 168 >> 2] = 5940;
       HEAP32[$2_1 + 172 >> 2] = 0;
       HEAP8[$2_1 + 197 | 0] = 255;
       HEAP32[$2_1 + 32 >> 2] = $14_1;
       HEAP32[$2_1 + 28 >> 2] = $0_1;
       HEAP32[$2_1 + 24 >> 2] = $14_1;
       HEAP8[$2_1 + 198 | 0] = 0;
       HEAP32[$2_1 + 176 >> 2] = 0;
       HEAP16[$2_1 + 186 >> 1] = 20;
       HEAP32[$2_1 + 36 >> 2] = 16;
       HEAP32[$2_1 + 40 >> 2] = $3_1;
       HEAP32[$2_1 + 44 >> 2] = 0;
       HEAP32[$2_1 + 180 >> 2] = ($6_1 << 4 & 240 | ($8_1 & 143) << 8 | -1046122495) ^ $5_1;
       if (($4_1 & 255) == 3) {
        HEAP32[$2_1 + 72 >> 2] = 100
       }
       break block3;
      }
      $61(4, 288);
      wasm2js_trap();
     }
     $61(4, 288);
     wasm2js_trap();
    }
    $61(1, 7);
    wasm2js_trap();
   }
   $61(4, 128);
   wasm2js_trap();
  }
  block6 : {
   $3_1 = FUNCTION_TABLE[HEAP32[262546]](0) | 0;
   if ($3_1) {
    if (!HEAP32[$3_1 >> 2]) {
     HEAP32[$3_1 >> 2] = -1;
     $0_1 = HEAP32[$3_1 + 8 >> 2];
     block5 : {
      block4 : {
       $5_1 = HEAP32[$3_1 + 12 >> 2];
       if (!$5_1) {
        break block4
       }
       $6_1 = Math_imul($5_1, 200);
       $4_1 = 1;
       $1_1 = $0_1;
       while (1) {
        if (HEAP32[$1_1 >> 2] != -1) {
         $4_1 = $4_1 + 1 | 0;
         $1_1 = $1_1 + 200 | 0;
         $6_1 = $6_1 - 200 | 0;
         if ($6_1) {
          continue
         }
         break block4;
        }
        break;
       };
       $99($1_1, $2_1, 200);
       break block5;
      }
      $1_1 = $3_1 + 4 | 0;
      if (($5_1 | 0) == HEAP32[$1_1 >> 2]) {
       $0_1 = global$0 - 16 | 0;
       global$0 = $0_1;
       $8($0_1 + 8 | 0, $1_1, HEAP32[$1_1 >> 2], 1, 4, 200);
       $1_1 = HEAP32[$0_1 + 8 >> 2];
       if (($1_1 | 0) != -1) {
        $61($1_1, HEAP32[$0_1 + 12 >> 2]);
        wasm2js_trap();
       }
       global$0 = $0_1 + 16 | 0;
       $0_1 = HEAP32[$3_1 + 8 >> 2];
      }
      $99(Math_imul($5_1, 200) + $0_1 | 0, $2_1, 200);
      $4_1 = $5_1 + 1 | 0;
      HEAP32[$3_1 + 12 >> 2] = $4_1;
     }
     HEAP32[$3_1 >> 2] = HEAP32[$3_1 >> 2] + 1;
     break block6;
    }
    $85(1050104);
    wasm2js_trap();
   }
   $0($2_1);
   $45();
   wasm2js_trap();
  }
  global$0 = $7_1 + 208 | 0;
  return $4_1 | 0;
 }
 
 function $28($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 + 12 >> 2] = $0_1;
  if ($0_1) {
   block : {
    $1_1 = $2_1 + 12 | 0;
    $0_1 = FUNCTION_TABLE[HEAP32[262546]](0) | 0;
    if ($0_1) {
     if (!HEAP32[$0_1 >> 2]) {
      HEAP32[$0_1 >> 2] = -1;
      $1_1 = HEAP32[$1_1 >> 2] - 1 | 0;
      if ($1_1 >>> 0 < HEAPU32[$0_1 + 12 >> 2]) {
       $1_1 = HEAP32[$0_1 + 8 >> 2] + Math_imul($1_1, 200) | 0;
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
     $85(1050040);
     wasm2js_trap();
    }
    $45();
    wasm2js_trap();
   }
  }
  global$0 = $2_1 + 16 | 0;
 }
 
 function $29() {
  var $0_1 = 0;
  block : {
   $0_1 = FUNCTION_TABLE[HEAP32[262546]](0) | 0;
   if ($0_1) {
    if (HEAPU32[$0_1 >> 2] < 2147483647) {
     break block
    }
    $87(1050056);
    wasm2js_trap();
   }
   $45();
   wasm2js_trap();
  }
  return HEAP32[$0_1 + 20 >> 2];
 }
 
 function $30($0_1, $1_1) {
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
    $3_1 = FUNCTION_TABLE[HEAP32[262546]](0) | 0;
    if ($3_1) {
     block1 : {
      if (!HEAP32[$3_1 >> 2]) {
       HEAP32[$3_1 >> 2] = -1;
       $0_1 = HEAP32[$0_1 >> 2] - 1 | 0;
       block : {
        if ($0_1 >>> 0 >= HEAPU32[$3_1 + 12 >> 2]) {
         break block
        }
        $0_1 = HEAP32[$3_1 + 8 >> 2] + Math_imul($0_1, 200) | 0;
        if (HEAP32[$0_1 >> 2] == -1) {
         break block
        }
        $5_1 = HEAP32[$0_1 + 68 >> 2];
        if (($5_1 | 0) <= 0) {
         break block1
        }
        $6_1 = $0_1;
        $0_1 = HEAP32[$1_1 >> 2];
        HEAP32[$6_1 + 64 >> 2] = ($0_1 | 0) <= 0 ? 1 : $0_1 >>> 0 < $5_1 >>> 0 ? $0_1 : $5_1;
        $5_1 = HEAP32[$3_1 >> 2] + 1 | 0;
       }
       HEAP32[$3_1 >> 2] = $5_1;
       global$0 = $2_1 + 32 | 0;
       break block2;
      }
      $85(1050120);
      wasm2js_trap();
     }
     HEAP32[$2_1 + 8 >> 2] = 1;
     HEAP32[$2_1 + 12 >> 2] = $5_1;
     HEAP32[$2_1 + 24 >> 2] = $2_1 + 12;
     HEAP32[$2_1 + 28 >> 2] = 1;
     HEAP32[$2_1 + 16 >> 2] = $2_1 + 8;
     HEAP32[$2_1 + 20 >> 2] = 1;
     $74(1048797, $2_1 + 16 | 0, 1050136);
     wasm2js_trap();
    }
    $45();
    wasm2js_trap();
   }
  }
  global$0 = $4_1 + 16 | 0;
 }
 
 function $31($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 >> 2] = $0_1;
  block : {
   if (!$0_1) {
    $0_1 = $3(1050036, 2);
    break block;
   }
   $4_1 = $2_1 + 4 | 0;
   $3_1 = global$0 - 16 | 0;
   global$0 = $3_1;
   block4 : {
    $0_1 = FUNCTION_TABLE[HEAP32[262546]](0) | 0;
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
         $1_1 = HEAP32[$0_1 + 8 >> 2] + Math_imul($1_1, 200) | 0;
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
        $1_1 = $38(2, 1);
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
      $87(1050072);
      wasm2js_trap();
     }
     $61(1, 2);
     wasm2js_trap();
    }
    $45();
    wasm2js_trap();
   }
   $0_1 = $3(HEAP32[$2_1 + 8 >> 2], HEAP32[$2_1 + 12 >> 2]);
   $4($4_1, 1, 1);
  }
  global$0 = $2_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $32($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = Math_fround(0), $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = Math_fround(0), $13_1 = 0, $14_1 = 0, $15_1 = Math_fround(0), $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = Math_fround(0), $21_1 = Math_fround(0), $22_1 = 0, $23_1 = 0, $24_1 = 0, $25_1 = 0, $26_1 = 0;
  $11_1 = global$0 - 48 | 0;
  global$0 = $11_1;
  HEAP32[$11_1 + 12 >> 2] = $1_1;
  HEAP32[$11_1 + 8 >> 2] = $0_1;
  block : {
   if (!$0_1) {
    $0_1 = $3(1050036, 2);
    break block;
   }
   if (($2_1 | 0) == -1) {
    $0_1 = 0
   } else {
    HEAP32[$11_1 + 20 >> 2] = $2_1;
    $0_1 = 1;
   }
   HEAP32[$11_1 + 16 >> 2] = $0_1;
   HEAP32[$11_1 + 44 >> 2] = $11_1 + 16;
   HEAP32[$11_1 + 40 >> 2] = $11_1 + 12;
   HEAP32[$11_1 + 36 >> 2] = $11_1 + 8;
   $22_1 = $11_1 + 24 | 0;
   $0_1 = $11_1 + 36 | 0;
   $2_1 = 0;
   $18_1 = global$0 - 16 | 0;
   global$0 = $18_1;
   block83 : {
    block1 : {
     $16_1 = FUNCTION_TABLE[HEAP32[262546]](0) | 0;
     if (!$16_1) {
      break block1
     }
     block3 : {
      if (!HEAP32[$16_1 >> 2]) {
       HEAP32[$16_1 >> 2] = -1;
       block4 : {
        block2 : {
         $1_1 = HEAP32[HEAP32[$0_1 >> 2] >> 2] - 1 | 0;
         if ($1_1 >>> 0 < HEAPU32[$16_1 + 12 >> 2]) {
          $3_1 = HEAP32[$16_1 + 8 >> 2] + Math_imul($1_1, 200) | 0;
          if (HEAP32[$3_1 >> 2] != -1) {
           break block2
          }
         }
         $1_1 = 2;
         $0_1 = $38(2, 1);
         if (!$0_1) {
          break block3
         }
         HEAP8[$0_1 | 0] = 123;
         HEAP8[$0_1 + 1 | 0] = 125;
         HEAP32[$16_1 >> 2] = HEAP32[$16_1 >> 2] + 1;
         HEAP32[$18_1 + 12 >> 2] = 2;
         HEAP32[$18_1 + 8 >> 2] = $0_1;
         break block4;
        }
        $14_1 = HEAP32[HEAP32[$0_1 + 4 >> 2] >> 2];
        $0_1 = HEAP32[$0_1 + 8 >> 2];
        $19_1 = HEAP32[$0_1 >> 2];
        $0_1 = HEAP32[$0_1 + 4 >> 2];
        $10_1 = global$0 - 32 | 0;
        global$0 = $10_1;
        HEAP32[$3_1 + 44 >> 2] = 0;
        HEAP32[$3_1 + 172 >> 2] = HEAP32[$3_1 + 172 >> 2] + 1;
        $1_1 = HEAPU8[$3_1 + 194 | 0];
        if ($1_1) {
         HEAP8[$3_1 + 194 | 0] = $1_1 - 1
        }
        $1_1 = HEAP32[$3_1 + 20 >> 2];
        if ($1_1) {
         $1_1 = Math_imul($1_1, 12);
         $4_1 = HEAP32[$3_1 + 16 >> 2] + 9 | 0;
         while (1) {
          $5_1 = HEAPU8[$4_1 | 0];
          if ($5_1) {
           HEAP8[$4_1 | 0] = $5_1 - 1
          }
          $4_1 = $4_1 + 12 | 0;
          $1_1 = $1_1 - 12 | 0;
          if ($1_1) {
           continue
          }
          break;
         };
        }
        $4_1 = 0;
        $13_1 = $3_1 + 12 | 0;
        $6_1 = $13_1;
        $5_1 = HEAP32[$6_1 + 8 >> 2];
        if ($5_1) {
         block5 : {
          $17_1 = HEAP32[$6_1 + 4 >> 2];
          $1_1 = $17_1 + 21 | 0;
          while (1) {
           if (!HEAPU8[$1_1 - 12 | 0]) {
            if ($5_1 >>> 0 > $4_1 + 1 >>> 0) {
             $8_1 = $5_1 + ($4_1 ^ -1) | 0;
             while (1) {
              if (HEAPU8[$1_1 | 0]) {
               $5_1 = $17_1 + Math_imul($4_1, 12) | 0;
               $9_1 = $1_1 - 9 | 0;
               HEAP32[$5_1 + 8 >> 2] = HEAP32[$9_1 + 8 >> 2];
               $23_1 = HEAP32[$9_1 + 4 >> 2];
               HEAP32[$5_1 >> 2] = HEAP32[$9_1 >> 2];
               HEAP32[$5_1 + 4 >> 2] = $23_1;
               $4_1 = $4_1 + 1 | 0;
              }
              $1_1 = $1_1 + 12 | 0;
              $8_1 = $8_1 - 1 | 0;
              if ($8_1) {
               continue
              }
              break;
             };
            }
            HEAP32[$6_1 + 8 >> 2] = $4_1;
            break block5;
           }
           $1_1 = $1_1 + 12 | 0;
           $4_1 = $4_1 + 1 | 0;
           if (($5_1 | 0) != ($4_1 | 0)) {
            continue
           }
           break;
          };
         }
        }
        block10 : {
         block36 : {
          block37 : {
           block38 : {
            $1_1 = HEAPU8[$3_1 + 195 | 0];
            if (!$1_1) {
             block7 : {
              block6 : {
               block9 : {
                block8 : {
                 $1_1 = HEAPU8[$3_1 + 193 | 0];
                 if (!$1_1) {
                  switch (HEAPU8[$3_1 + 189 | 0] - 1 | 0) {
                  case 0:
                   break block6;
                  case 1:
                   break block7;
                  case 2:
                   break block8;
                  default:
                   break block9;
                  }
                 }
                 HEAP8[$3_1 + 193 | 0] = $1_1 - 1;
                 break block10;
                }
                $15($3_1);
                break block10;
               }
               $4_1 = HEAPU16[$3_1 + 184 >> 1];
               if (($4_1 | 0) == 95) {
                $9($3_1, 1050199, 10);
                $4_1 = HEAPU16[$3_1 + 184 >> 1];
               }
               if (($4_1 & 65535) == 36) {
                $16($10_1 + 8 | 0, 1050514, 6);
                $4($3_1 + 24 | 0, 1, 1);
                HEAP32[$3_1 + 32 >> 2] = HEAP32[$10_1 + 16 >> 2];
                $0_1 = HEAP32[$10_1 + 12 >> 2];
                HEAP32[$3_1 + 24 >> 2] = HEAP32[$10_1 + 8 >> 2];
                HEAP32[$3_1 + 28 >> 2] = $0_1;
                $9($3_1, 1050520, 11);
                $4_1 = HEAPU16[$3_1 + 184 >> 1];
               }
               if ($4_1 & 65535) {
                $0_1 = $4_1 - 1 | 0;
                HEAP16[$3_1 + 184 >> 1] = $0_1;
                if ($0_1 & 65535) {
                 break block10
                }
               }
               HEAP32[$3_1 + 32 >> 2] = 0;
               HEAP8[$3_1 + 189 | 0] = 1;
               break block10;
              }
              block11 : {
               if ($19_1 & 1) {
                break block11
               }
               $0_1 = 0;
               if (HEAPU8[$3_1 + 188 | 0] == 3) {
                break block11
               }
               $8_1 = 0;
               $0_1 = HEAP32[$3_1 + 180 >> 2];
               $0_1 = $0_1 << 13 ^ $0_1;
               $0_1 = $0_1 >>> 17 ^ $0_1;
               $0_1 = $0_1 << 5 ^ $0_1;
               HEAP32[$3_1 + 180 >> 2] = $0_1;
               $6_1 = ($0_1 >>> 0) % 100 | 0;
               $15_1 = HEAPF32[$3_1 + 108 >> 2];
               $7_1 = Math_fround(HEAPF32[$3_1 + 48 >> 2] - $15_1);
               $9_1 = $7_1 >= Math_fround(0.0);
               $7_1 = Math_fround(Math_abs($7_1));
               $0_1 = HEAP32[$3_1 + 8 >> 2];
               block12 : {
                if (!$0_1) {
                 break block12
                }
                $5_1 = Math_imul($0_1, 36);
                $1_1 = HEAP32[$3_1 + 4 >> 2];
                while (1) {
                 block13 : {
                  if (HEAPU8[$1_1 + 30 | 0]) {
                   break block13
                  }
                  if (!(Math_fround(Math_abs(Math_fround(HEAPF32[$1_1 >> 2] - $15_1))) < Math_fround(120.0))) {
                   break block13
                  }
                  $8_1 = 1;
                  break block12;
                 }
                 $1_1 = $1_1 + 36 | 0;
                 $5_1 = $5_1 - 36 | 0;
                 if ($5_1) {
                  continue
                 }
                 break;
                };
               }
               $19_1 = HEAPU8[$3_1 + 167 | 0];
               $4_1 = $9_1 ? 1 : 2;
               $5_1 = HEAPU8[$3_1 + 191 | 0];
               $0_1 = $5_1 ? (($5_1 | 0) == 1 ? 48 : 72) : 22;
               block18 : {
                block16 : {
                 block15 : {
                  block14 : {
                   if ($7_1 < Math_fround(110.0)) {
                    if ((HEAPU8[$3_1 + 106 | 0] - 7 & 255) >>> 0 < 4) {
                     break block14
                    }
                   }
                   if (!($0_1 >>> 0 > $6_1 >>> 0 & $8_1)) {
                    break block15
                   }
                   break block16;
                  }
                  if ($0_1 >>> 0 > $6_1 >>> 0) {
                   break block16
                  }
                 }
                 block17 : {
                  if (!($7_1 < Math_fround(130.0)) & (24 >>> $19_1 ^ 1)) {
                   break block17
                  }
                  if (HEAP32[$3_1 + 132 >> 2] <= 99) {
                   break block17
                  }
                  if ($6_1 >>> 0 >= Math_imul($5_1, 25) + 20 >>> 0) {
                   break block17
                  }
                  $0_1 = 256;
                  break block18;
                 }
                 $1_1 = HEAPU8[$3_1 + 163 | 0];
                 block27 : {
                  block28 : {
                   block25 : {
                    block24 : {
                     block26 : {
                      block23 : {
                       block20 : {
                        $8_1 = HEAPU8[$3_1 + 166 | 0];
                        block19 : {
                         if (($8_1 | 0) != 7) {
                          break block19
                         }
                         if (!$1_1) {
                          break block19
                         }
                         if ($5_1) {
                          break block20
                         }
                        }
                        $0_1 = 64;
                        block21 : {
                         if (($8_1 | 0) != 8) {
                          break block21
                         }
                         if (!$1_1) {
                          break block21
                         }
                         if ($5_1 >>> 0 > 1) {
                          break block18
                         }
                        }
                        $1_1 = HEAPU16[$3_1 + 186 >> 1];
                        if ($1_1) {
                         break block23
                        }
                        switch ($5_1 | 0) {
                        case 0:
                         break block24;
                        case 1:
                         break block25;
                        default:
                         break block26;
                        };
                       }
                       $0_1 = $6_1 >>> 0 < 60 ? 32 : 64;
                       break block18;
                      }
                      HEAP16[$3_1 + 186 >> 1] = $1_1 - 1;
                      break block27;
                     }
                     $1_1 = (($6_1 >>> 0) % 10 | 0) + 8 | 0;
                     break block28;
                    }
                    $1_1 = (($6_1 >>> 0) % 24 | 0) + 26 | 0;
                    break block28;
                   }
                   $1_1 = ($6_1 & 15) + 14 | 0;
                  }
                  HEAP16[$3_1 + 186 >> 1] = $1_1;
                  HEAP8[$3_1 + 198 | 0] = ($6_1 >>> 0) % 5;
                 }
                 $1_1 = $9_1 ? 2 : 1;
                 $5_1 = $5_1 ? (($5_1 | 0) == 1 ? 48 : 74) : 24;
                 block32 : {
                  block30 : {
                   block29 : {
                    if (!($7_1 > Math_fround(175.0))) {
                     if ($7_1 > Math_fround(84.0)) {
                      break block29
                     }
                     if ($5_1 >>> 0 > $6_1 >>> 0) {
                      break block30
                     }
                     $0_1 = HEAPU8[$3_1 + 198 | 0] == 3 ? $4_1 : 0;
                     break block18;
                    }
                    block31 : {
                     if (!(52 >>> $19_1 & 1)) {
                      break block31
                     }
                     if (HEAPU16[$3_1 + 156 >> 1]) {
                      break block31
                     }
                     if ($6_1 >>> 0 < $5_1 >>> 1 >>> 0) {
                      break block18
                     }
                    }
                    $0_1 = $6_1 >>> 0 < 12 ? (HEAPU16[$3_1 + 154 >> 1] ? $1_1 : $1_1 | 128) : $1_1;
                    break block18;
                   }
                   if (!HEAPU16[$3_1 + 156 >> 1]) {
                    if ($6_1 >>> 0 < ($5_1 >>> 0) / 3 >>> 0) {
                     break block18
                    }
                   }
                   $5_1 = HEAPU8[$3_1 + 198 | 0];
                   if ($5_1) {
                    break block32
                   }
                   $0_1 = $1_1;
                   break block18;
                  }
                  $0_1 = 16;
                  block34 : {
                   switch (($6_1 & 3) - 1 | 0) {
                   case 2:
                    $0_1 = $1_1 | 16;
                    break block18;
                   case 0:
                    $0_1 = 32;
                    break block18;
                   case 1:
                    break block34;
                   default:
                    break block18;
                   };
                  }
                  $0_1 = HEAPU16[$3_1 + 156 >> 1] ? 16 : 64;
                  break block18;
                 }
                 $0_1 = ($5_1 | 0) == 2 ? $4_1 : $1_1;
                 if (!(($5_1 | 0) == 1 & $6_1 >>> 0 <= 9)) {
                  break block18
                 }
                 $0_1 = $1_1 | 4;
                 break block18;
                }
                $0_1 = $6_1 >>> 0 < 14 ? ($5_1 >>> 0 > 1 ? (HEAPU16[$3_1 + 154 >> 1] ? $4_1 : 128) : $4_1) : $4_1;
               }
              }
              $11($3_1, 0, $14_1);
              $11($3_1, 1, $0_1);
              $7_1 = Math_fround(HEAPF32[$3_1 + 108 >> 2] - HEAPF32[$3_1 + 48 >> 2]);
              if (!(Math_fround(Math_abs($7_1)) > Math_fround(4.0))) {
               break block36
              }
              $1_1 = $7_1 >= Math_fround(0.0);
              if (!(HEAPF32[$3_1 + 52 >> 2] >= Math_fround(295.5))) {
               break block37
              }
              if (!(HEAPF32[$3_1 + 60 >> 2] >= Math_fround(0.0))) {
               break block37
              }
              $5_1 = HEAPU8[$3_1 + 106 | 0];
              if ($5_1 >>> 0 >= 4 & ($5_1 | 0) != 5) {
               break block37
              }
              HEAP8[$3_1 + 102 | 0] = $1_1 ? 1 : -1;
              break block37;
             }
             $15($3_1);
             $0_1 = HEAPU16[$3_1 + 184 >> 1];
             if ($0_1) {
              $0_1 = $0_1 - 1 | 0;
              HEAP16[$3_1 + 184 >> 1] = $0_1;
              if ($0_1 & 65535) {
               break block10
              }
             }
             $0_1 = HEAPU8[$3_1 + 188 | 0] == 2 ? 1 : 2;
             if ($0_1 >>> 0 <= HEAPU8[$3_1 + 104 | 0]) {
              break block38
             }
             if ($0_1 >>> 0 > HEAPU8[$3_1 + 164 | 0]) {
              $0_1 = HEAPU8[$3_1 + 192 | 0] + 1 | 0;
              HEAP8[$3_1 + 192 | 0] = $0_1 >>> 0 >= 255 ? 255 : $0_1;
              $0_1 = 0;
              $6_1 = global$0 - 32 | 0;
              global$0 = $6_1;
              HEAP32[$3_1 + 76 >> 2] = 0;
              HEAP32[$3_1 + 80 >> 2] = 0;
              HEAP32[$3_1 + 56 >> 2] = 0;
              HEAP32[$3_1 + 60 >> 2] = 0;
              HEAP32[$3_1 + 48 >> 2] = 1130102784;
              HEAP32[$3_1 + 52 >> 2] = 1133772800;
              HEAP32[$3_1 + 84 >> 2] = 0;
              HEAP32[$3_1 + 88 >> 2] = 0;
              HEAP32[$3_1 + 92 >> 2] = 0;
              HEAP32[$3_1 + 96 >> 2] = 0;
              HEAP16[$3_1 + 100 >> 1] = 0;
              HEAP8[$3_1 + 102 | 0] = 1;
              HEAP32[$3_1 + 116 >> 2] = 0;
              HEAP32[$3_1 + 120 >> 2] = 0;
              HEAP32[$3_1 + 108 >> 2] = 1141637120;
              HEAP32[$3_1 + 112 >> 2] = 1133772800;
              $1_1 = HEAPU8[$3_1 + 104 | 0];
              HEAP8[$3_1 + 103 | 0] = 0;
              HEAP8[$3_1 + 104 | 0] = 0;
              HEAP8[$3_1 + 105 | 0] = 0;
              HEAP8[$3_1 + 106 | 0] = 0;
              $5_1 = HEAPU16[(HEAPU8[$3_1 + 107 | 0] << 1) + 1051240 >> 1];
              HEAP32[$3_1 + 68 >> 2] = $5_1;
              HEAP32[$3_1 + 64 >> 2] = $5_1;
              $5_1 = HEAPU16[(HEAPU8[$3_1 + 167 | 0] << 1) + 1051240 >> 1];
              HEAP32[$3_1 + 128 >> 2] = $5_1;
              HEAP32[$3_1 + 124 >> 2] = $5_1;
              $5_1 = HEAPU8[$3_1 + 164 | 0];
              HEAP8[$3_1 + 163 | 0] = 0;
              HEAP8[$3_1 + 164 | 0] = 0;
              HEAP8[$3_1 + 165 | 0] = 0;
              HEAP8[$3_1 + 166 | 0] = 0;
              HEAP8[$3_1 + 104 | 0] = $1_1;
              HEAP16[$3_1 + 160 >> 1] = 0;
              HEAP32[$3_1 + 152 >> 2] = 0;
              HEAP32[$3_1 + 156 >> 2] = 0;
              HEAP32[$3_1 + 144 >> 2] = 0;
              HEAP32[$3_1 + 148 >> 2] = 0;
              HEAP32[$3_1 + 136 >> 2] = 0;
              HEAP32[$3_1 + 140 >> 2] = 0;
              HEAP8[$3_1 + 162 | 0] = 255;
              HEAP32[$3_1 + 8 >> 2] = 0;
              HEAP32[$3_1 + 20 >> 2] = 0;
              HEAP32[$3_1 + 168 >> 2] = 5940;
              HEAP8[$3_1 + 189 | 0] = 0;
              HEAP16[$3_1 + 184 >> 1] = 96;
              HEAP8[$3_1 + 164 | 0] = $5_1;
              block48 : {
               block47 : {
                block46 : {
                 if (HEAPU8[$3_1 + 192 | 0] <= 2) {
                  HEAP32[$6_1 + 28 >> 2] = 2;
                  HEAP32[$6_1 + 24 >> 2] = $3_1 + 192;
                  $8_1 = $6_1 + 12 | 0;
                  $5_1 = global$0 - 16 | 0;
                  global$0 = $5_1;
                  block45 : {
                   block42 : {
                    block44 : {
                     block43 : {
                      $14_1 = $6_1 + 24 | 0;
                      block40 : {
                       block39 : {
                        if ($14_1 & 1) {
                         $4_1 = $14_1 >>> 1 | 0;
                         break block39;
                        }
                        $4_1 = HEAPU8[1048788];
                        if (!$4_1) {
                         break block40
                        }
                        $1_1 = 1048788;
                        while (1) {
                         $1_1 = $1_1 + 1 | 0;
                         block41 : {
                          if ($4_1 << 24 >> 24 < 0) {
                           if (($4_1 & 255) == 128) {
                            $4_1 = HEAPU8[$1_1 | 0] | HEAPU8[$1_1 + 1 | 0] << 8;
                            $2_1 = $4_1 + $2_1 | 0;
                            $1_1 = ($1_1 + $4_1 | 0) + 2 | 0;
                            break block41;
                           }
                           $9_1 = ($4_1 & 3) << 24;
                           $1_1 = (($1_1 + (($9_1 << 5 & 1073741824 | $9_1 << 7) >>> 29 | 0) | 0) + ($4_1 >>> 1 & 2) | 0) + ($4_1 >>> 2 & 2) | 0;
                           $0_1 = !$2_1 | $0_1;
                           break block41;
                          }
                          $4_1 = $4_1 & 255;
                          $1_1 = $4_1 + $1_1 | 0;
                          $2_1 = $2_1 + $4_1 | 0;
                         }
                         $4_1 = HEAPU8[$1_1 | 0];
                         if ($4_1) {
                          continue
                         }
                         break;
                        };
                        $4_1 = 0;
                        if ($2_1 >>> 0 < 16 & $0_1) {
                         break block39
                        }
                        $0_1 = 0;
                        $4_1 = $2_1 << 1;
                        if (($4_1 | 0) < 0) {
                         break block42
                        }
                       }
                       if ($4_1) {
                        break block43
                       }
                      }
                      $1_1 = 1;
                      $4_1 = 0;
                      break block44;
                     }
                     $0_1 = 1;
                     $1_1 = $38($4_1, 1);
                     if (!$1_1) {
                      break block42
                     }
                    }
                    HEAP32[$5_1 + 8 >> 2] = 0;
                    HEAP32[$5_1 + 4 >> 2] = $1_1;
                    HEAP32[$5_1 >> 2] = $4_1;
                    if (!$73($5_1, 1051848, 1048788, $14_1)) {
                     break block45
                    }
                    $0_1 = global$0 - 32 | 0;
                    global$0 = $0_1;
                    HEAP32[$0_1 + 4 >> 2] = 86;
                    HEAP32[$0_1 >> 2] = 1051888;
                    HEAP32[$0_1 + 12 >> 2] = 1051872;
                    HEAP32[$0_1 + 8 >> 2] = $5_1 + 15;
                    HEAP32[$0_1 + 24 >> 2] = $0_1 + 8;
                    HEAP32[$0_1 + 28 >> 2] = 32;
                    HEAP32[$0_1 + 16 >> 2] = $0_1;
                    HEAP32[$0_1 + 20 >> 2] = 34;
                    $74(1049065, $0_1 + 16 | 0, 1051976);
                    wasm2js_trap();
                   }
                   $61($0_1, $4_1);
                   wasm2js_trap();
                  }
                  HEAP32[$8_1 + 8 >> 2] = HEAP32[$5_1 + 8 >> 2];
                  $0_1 = HEAP32[$5_1 + 4 >> 2];
                  HEAP32[$8_1 >> 2] = HEAP32[$5_1 >> 2];
                  HEAP32[$8_1 + 4 >> 2] = $0_1;
                  global$0 = $5_1 + 16 | 0;
                  $1_1 = HEAP32[$6_1 + 12 >> 2];
                  $4_1 = HEAP32[$6_1 + 16 >> 2];
                  $0_1 = HEAP32[$6_1 + 20 >> 2];
                  break block46;
                 }
                 $1_1 = 11;
                 $4_1 = $38(11, 1);
                 if (!$4_1) {
                  break block47
                 }
                 $0_1 = HEAPU8[1050195] | HEAPU8[1050196] << 8 | (HEAPU8[1050197] << 16 | HEAPU8[1050198] << 24);
                 HEAP8[$4_1 + 7 | 0] = $0_1;
                 HEAP8[$4_1 + 8 | 0] = $0_1 >>> 8;
                 HEAP8[$4_1 + 9 | 0] = $0_1 >>> 16;
                 HEAP8[$4_1 + 10 | 0] = $0_1 >>> 24;
                 $0_1 = HEAPU8[1050192] | HEAPU8[1050193] << 8 | (HEAPU8[1050194] << 16 | HEAPU8[1050195] << 24);
                 $2_1 = HEAPU8[1050188] | HEAPU8[1050189] << 8 | (HEAPU8[1050190] << 16 | HEAPU8[1050191] << 24);
                 HEAP8[$4_1 | 0] = $2_1;
                 HEAP8[$4_1 + 1 | 0] = $2_1 >>> 8;
                 HEAP8[$4_1 + 2 | 0] = $2_1 >>> 16;
                 HEAP8[$4_1 + 3 | 0] = $2_1 >>> 24;
                 HEAP8[$4_1 + 4 | 0] = $0_1;
                 HEAP8[$4_1 + 5 | 0] = $0_1 >>> 8;
                 HEAP8[$4_1 + 6 | 0] = $0_1 >>> 16;
                 HEAP8[$4_1 + 7 | 0] = $0_1 >>> 24;
                 $0_1 = 11;
                }
                $4($3_1 + 24 | 0, 1, 1);
                HEAP32[$3_1 + 32 >> 2] = $0_1;
                HEAP32[$3_1 + 28 >> 2] = $4_1;
                HEAP32[$3_1 + 24 >> 2] = $1_1;
                $9($3_1, 1050199, 10);
                global$0 = $6_1 + 32 | 0;
                break block48;
               }
               $61(1, 11);
               wasm2js_trap();
              }
              break block10;
             }
             HEAP8[$3_1 + 197 | 0] = 1;
             HEAP8[$3_1 + 189 | 0] = 3;
             $16($10_1 + 8 | 0, 1050531, 6);
             $4($3_1 + 24 | 0, 1, 1);
             HEAP32[$3_1 + 32 >> 2] = HEAP32[$10_1 + 16 >> 2];
             $0_1 = HEAP32[$10_1 + 12 >> 2];
             HEAP32[$3_1 + 24 >> 2] = HEAP32[$10_1 + 8 >> 2];
             HEAP32[$3_1 + 28 >> 2] = $0_1;
             $9($3_1, 1050537, 6);
             break block10;
            }
            HEAP8[$3_1 + 195 | 0] = $1_1 - 1;
            break block10;
           }
           HEAP8[$3_1 + 197 | 0] = 0;
           HEAP8[$3_1 + 189 | 0] = 3;
           $16($10_1 + 8 | 0, 1050543, 8);
           $4($3_1 + 24 | 0, 1, 1);
           HEAP32[$3_1 + 32 >> 2] = HEAP32[$10_1 + 16 >> 2];
           $0_1 = HEAP32[$10_1 + 12 >> 2];
           HEAP32[$3_1 + 24 >> 2] = HEAP32[$10_1 + 8 >> 2];
           HEAP32[$3_1 + 28 >> 2] = $0_1;
           $9($3_1, 1050551, 7);
           break block10;
          }
          if (!(HEAPF32[$3_1 + 112 >> 2] >= Math_fround(295.5))) {
           break block36
          }
          if (!(HEAPF32[$3_1 + 120 >> 2] >= Math_fround(0.0))) {
           break block36
          }
          $5_1 = HEAPU8[$3_1 + 166 | 0];
          if ($5_1 >>> 0 >= 4 & ($5_1 | 0) != 5) {
           break block36
          }
          HEAP8[$3_1 + 162 | 0] = $1_1 ? -1 : 1;
         }
         $19_1 = $3_1 + 48 | 0;
         $1_1 = 1;
         $4_1 = 0;
         while (1) {
          $5_1 = $19_1 + Math_imul($4_1, 60) | 0;
          $15_1 = HEAPF32[$5_1 + 4 >> 2];
          $12_1 = HEAPF32[$5_1 + 12 >> 2];
          $20_1 = Math_fround($15_1 + $12_1);
          HEAPF32[$5_1 + 4 >> 2] = $20_1;
          $7_1 = HEAPF32[$5_1 >> 2];
          $21_1 = HEAPF32[$5_1 + 8 >> 2];
          if ($20_1 < Math_fround(296.0)) {
           HEAPF32[$5_1 + 12 >> 2] = $12_1 + Math_fround(.6800000071525574)
          }
          $7_1 = Math_fround($21_1 + $7_1);
          block50 : {
           block49 : {
            if (!($20_1 >= Math_fround(296.0))) {
             break block49
            }
            HEAP32[$5_1 + 12 >> 2] = 0;
            HEAP32[$5_1 + 4 >> 2] = 1133772800;
            $6_1 = HEAPU8[$5_1 + 58 | 0];
            if (($6_1 - 7 & 255) >>> 0 < 6) {
             HEAPF32[$5_1 + 8 >> 2] = $21_1 * Math_fround(.8399999737739563)
            }
            if ($15_1 >= Math_fround(295.5) & $12_1 >= Math_fround(0.0)) {
             break block49
            }
            if (($6_1 | 0) == 3) {
             HEAP16[$5_1 + 36 >> 1] = 0;
             HEAP8[$5_1 + 58 | 0] = 0;
            }
            $7_1 = $7_1 < Math_fround(56.0) ? Math_fround(56.0) : $7_1;
            $7_1 = $7_1 > Math_fround(724.0) ? Math_fround(724.0) : $7_1;
            HEAPF32[$5_1 >> 2] = $7_1;
            $5_1 = HEAP32[$3_1 + 20 >> 2];
            if (($5_1 | 0) == HEAP32[$3_1 + 12 >> 2]) {
             $10($13_1)
            }
            HEAP32[$3_1 + 20 >> 2] = $5_1 + 1;
            $5_1 = HEAP32[$3_1 + 16 >> 2] + Math_imul($5_1, 12) | 0;
            HEAP8[$5_1 + 10 | 0] = 10;
            HEAP16[$5_1 + 8 >> 1] = 2564;
            HEAP32[$5_1 + 4 >> 2] = 1133641728;
            HEAPF32[$5_1 >> 2] = $7_1;
            $9($3_1, 1050503, 4);
            break block50;
           }
           $7_1 = $7_1 < Math_fround(56.0) ? Math_fround(56.0) : $7_1;
           HEAPF32[$5_1 >> 2] = $7_1 > Math_fround(724.0) ? Math_fround(724.0) : $7_1;
          }
          $4_1 = 1;
          $5_1 = $1_1 & 1;
          $1_1 = 0;
          if ($5_1) {
           continue
          }
          break;
         };
         block51 : {
          if (!(Math_fround(Math_abs(Math_fround(HEAPF32[$3_1 + 52 >> 2] - HEAPF32[$3_1 + 112 >> 2]))) < Math_fround(54.0))) {
           break block51
          }
          $7_1 = HEAPF32[$3_1 + 108 >> 2];
          $15_1 = HEAPF32[$3_1 + 48 >> 2];
          $12_1 = Math_fround($7_1 - $15_1);
          $20_1 = Math_fround(Math_abs($12_1));
          if (!($20_1 < Math_fround(44.0))) {
           break block51
          }
          $21_1 = $7_1;
          $7_1 = Math_fround(Math_fround(Math_fround(44.0) - $20_1) * Math_fround(.5));
          $7_1 = $12_1 >= Math_fround(0.0) ? $7_1 : Math_fround(-$7_1);
          $12_1 = Math_fround($21_1 + $7_1);
          $12_1 = $12_1 < Math_fround(56.0) ? Math_fround(56.0) : $12_1;
          HEAPF32[$3_1 + 108 >> 2] = $12_1 > Math_fround(724.0) ? Math_fround(724.0) : $12_1;
          $7_1 = Math_fround($15_1 - $7_1);
          $7_1 = $7_1 < Math_fround(56.0) ? Math_fround(56.0) : $7_1;
          HEAPF32[$3_1 + 48 >> 2] = $7_1 > Math_fround(724.0) ? Math_fround(724.0) : $7_1;
         }
         $13($3_1, 0, 1, $0_1);
         $13($3_1, 1, 0, $14_1);
         $5_1 = $10_1 + 8 | 0;
         $1_1 = global$0 - 32 | 0;
         global$0 = $1_1;
         $17_1 = HEAP32[$3_1 + 8 >> 2];
         $4_1 = $17_1;
         $5($1_1 + 20 | 0, $4_1, 1);
         $6_1 = HEAP32[$1_1 + 24 >> 2];
         block52 : {
          if (HEAP32[$1_1 + 20 >> 2] != 1) {
           $8_1 = HEAP32[$1_1 + 28 >> 2];
           HEAP32[$5_1 + 8 >> 2] = $4_1;
           HEAP32[$5_1 + 4 >> 2] = $8_1;
           HEAP32[$5_1 >> 2] = $6_1;
           global$0 = $1_1 + 32 | 0;
           break block52;
          }
          $61($6_1, HEAP32[$1_1 + 28 >> 2]);
          wasm2js_trap();
         }
         block53 : {
          if (!$17_1) {
           break block53
          }
          $5_1 = 0;
          while (1) {
           $1_1 = $2_1;
           $6_1 = $5_1;
           $5_1 = $5_1 + 1 | 0;
           $4_1 = $5_1;
           $23_1 = HEAP32[$3_1 + 8 >> 2];
           if ($4_1 >>> 0 < $23_1 >>> 0) {
            while (1) {
             block55 : {
              block57 : {
               block56 : {
                block54 : {
                 $8_1 = HEAP32[$3_1 + 8 >> 2];
                 if ($8_1 >>> 0 > $6_1 >>> 0) {
                  if ($4_1 >>> 0 >= $8_1 >>> 0) {
                   break block54
                  }
                  $9_1 = HEAP32[$3_1 + 4 >> 2];
                  $8_1 = $9_1 + Math_imul($6_1, 36) | 0;
                  $9_1 = $1_1 + $9_1 | 0;
                  if (HEAPU8[$8_1 + 30 | 0] == HEAPU8[$9_1 + 66 | 0]) {
                   break block55
                  }
                  $24_1 = $9_1 + 36 | 0;
                  if (!(Math_fround(Math_abs(Math_fround(HEAPF32[$8_1 >> 2] - HEAPF32[$24_1 >> 2]))) < Math_fround(28.0))) {
                   break block55
                  }
                  $25_1 = $9_1 + 40 | 0;
                  if (!(Math_fround(Math_abs(Math_fround(HEAPF32[$8_1 + 4 >> 2] - HEAPF32[$25_1 >> 2]))) < Math_fround(28.0))) {
                   break block55
                  }
                  if (!HEAPU8[$8_1 + 32 | 0]) {
                   $26_1 = HEAP32[$10_1 + 16 >> 2];
                   if ($6_1 >>> 0 >= $26_1 >>> 0) {
                    break block56
                   }
                   HEAP8[$6_1 + HEAP32[$10_1 + 12 >> 2] | 0] = 1;
                  }
                  if (!HEAPU8[$9_1 + 68 | 0]) {
                   $9_1 = HEAP32[$10_1 + 16 >> 2];
                   if ($9_1 >>> 0 <= $4_1 >>> 0) {
                    break block57
                   }
                   HEAP8[HEAP32[$10_1 + 12 >> 2] + $4_1 | 0] = 1;
                  }
                  $7_1 = Math_fround(Math_fround(HEAPF32[$8_1 + 4 >> 2] + HEAPF32[$25_1 >> 2]) * Math_fround(.5));
                  $15_1 = Math_fround(Math_fround(HEAPF32[$8_1 >> 2] + HEAPF32[$24_1 >> 2]) * Math_fround(.5));
                  $8_1 = HEAP32[$3_1 + 20 >> 2];
                  if (($8_1 | 0) == HEAP32[$3_1 + 12 >> 2]) {
                   $10($13_1)
                  }
                  HEAP32[$3_1 + 20 >> 2] = $8_1 + 1;
                  $8_1 = HEAP32[$3_1 + 16 >> 2] + Math_imul($8_1, 12) | 0;
                  HEAP8[$8_1 + 10 | 0] = 14;
                  HEAP16[$8_1 + 8 >> 1] = 3586;
                  HEAPF32[$8_1 + 4 >> 2] = $7_1;
                  HEAPF32[$8_1 >> 2] = $15_1;
                  $9($3_1, 1050488, 5);
                  break block55;
                 }
                 $76($6_1, $8_1, 1050424);
                 wasm2js_trap();
                }
                $76($4_1, $8_1, 1050440);
                wasm2js_trap();
               }
               $76($6_1, $26_1, 1050456);
               wasm2js_trap();
              }
              $76($4_1, $9_1, 1050472);
              wasm2js_trap();
             }
             $1_1 = $1_1 + 36 | 0;
             $4_1 = $4_1 + 1 | 0;
             if (($23_1 | 0) != ($4_1 | 0)) {
              continue
             }
             break;
            }
           }
           $2_1 = $2_1 + 36 | 0;
           if (($5_1 | 0) != ($17_1 | 0)) {
            continue
           }
           break;
          };
          $13_1 = HEAP32[$3_1 + 8 >> 2];
          if (!$13_1) {
           break block53
          }
          $1_1 = 0;
          $5_1 = HEAP32[$10_1 + 16 >> 2];
          $4_1 = 0;
          while (1) {
           block58 : {
            block62 : {
             block61 : {
              block60 : {
               block59 : {
                if (($4_1 | 0) != ($5_1 | 0)) {
                 $9_1 = HEAP32[$10_1 + 12 >> 2] + $4_1 | 0;
                 if (HEAPU8[$9_1 | 0]) {
                  break block58
                 }
                 $2_1 = HEAP32[$3_1 + 8 >> 2];
                 if ($2_1 >>> 0 <= $4_1 >>> 0) {
                  break block59
                 }
                 $2_1 = HEAP32[$3_1 + 4 >> 2] + $1_1 | 0;
                 HEAPF32[$2_1 >> 2] = HEAPF32[$2_1 + 8 >> 2] + HEAPF32[$2_1 >> 2];
                 $2_1 = HEAP32[$3_1 + 8 >> 2];
                 if ($2_1 >>> 0 <= $4_1 >>> 0) {
                  break block60
                 }
                 $2_1 = HEAP32[$3_1 + 4 >> 2] + $1_1 | 0;
                 $6_1 = $2_1 + 4 | 0;
                 HEAPF32[$6_1 >> 2] = HEAPF32[$2_1 + 12 >> 2] + HEAPF32[$6_1 >> 2];
                 $8_1 = HEAP32[$3_1 + 8 >> 2];
                 if ($8_1 >>> 0 <= $4_1 >>> 0) {
                  break block61
                 }
                 $2_1 = (HEAP32[$3_1 + 4 >> 2] + $1_1 | 0) + 28 | 0;
                 $6_1 = HEAPU16[$2_1 >> 1];
                 if ($6_1) {
                  HEAP16[$2_1 >> 1] = $6_1 - 1;
                  $8_1 = HEAP32[$3_1 + 8 >> 2];
                 }
                 if ($4_1 >>> 0 >= $8_1 >>> 0) {
                  break block62
                 }
                 block64 : {
                  $2_1 = HEAP32[$3_1 + 4 >> 2] + $1_1 | 0;
                  block63 : {
                   if (!HEAPU16[$2_1 + 28 >> 1]) {
                    break block63
                   }
                   $7_1 = HEAPF32[$2_1 >> 2];
                   if ($7_1 < Math_fround(16.0)) {
                    break block63
                   }
                   if (!($7_1 > Math_fround(764.0))) {
                    break block64
                   }
                  }
                  HEAP8[$9_1 | 0] = 1;
                  break block58;
                 }
                 $8_1 = HEAPU8[$2_1 + 30 | 0];
                 $17_1 = !$8_1;
                 $6_1 = $19_1 + Math_imul($17_1, 60) | 0;
                 if (HEAPU16[$6_1 + 42 >> 1]) {
                  break block58
                 }
                 if (!(Math_fround(Math_abs(Math_fround($7_1 - HEAPF32[$6_1 >> 2]))) <= Math_fround(Math_fround(HEAPF32[$2_1 + 16 >> 2] * Math_fround(.5)) + Math_fround(19.799999237060547)))) {
                  break block58
                 }
                 $21_1 = HEAPF32[$6_1 + 4 >> 2];
                 $6_1 = HEAPU8[$6_1 + 58 | 0];
                 $7_1 = ($6_1 | 0) == 2 ? Math_fround(25.0) : ($6_1 | 0) == 12 ? Math_fround(25.0) : Math_fround(38.0);
                 if (!(Math_fround(Math_abs(Math_fround(HEAPF32[$2_1 + 4 >> 2] - Math_fround($21_1 - $7_1)))) <= Math_fround(Math_fround(HEAPF32[$2_1 + 20 >> 2] * Math_fround(.5)) + $7_1))) {
                  break block58
                 }
                 $6_1 = HEAPU8[$2_1 + 32 | 0];
                 $2_1 = HEAP32[$2_1 + 24 >> 2];
                 HEAP8[$9_1 | 0] = 1;
                 $9_1 = $2_1;
                 $2_1 = $6_1 & 1;
                 $14($3_1, $8_1, $17_1, $8_1 ? $14_1 : $0_1, $9_1, $2_1 ? Math_fround(10.5) : Math_fround(6.199999809265137), $2_1 ? Math_fround(-7.0) : Math_fround(-2.0), $2_1 ? 36 : 18, 1, $2_1);
                 break block58;
                }
                $76($5_1, $5_1, 1050344);
                wasm2js_trap();
               }
               $76($4_1, $2_1, 1050360);
               wasm2js_trap();
              }
              $76($4_1, $2_1, 1050376);
              wasm2js_trap();
             }
             $76($4_1, $8_1, 1050392);
             wasm2js_trap();
            }
            $76($4_1, $8_1, 1050408);
            wasm2js_trap();
           }
           $1_1 = $1_1 + 36 | 0;
           $4_1 = $4_1 + 1 | 0;
           if (($13_1 | 0) != ($4_1 | 0)) {
            continue
           }
           break;
          };
         }
         HEAP32[$10_1 + 20 >> 2] = 0;
         HEAP32[$10_1 + 28 >> 2] = $10_1 + 20;
         $8_1 = $10_1 + 8 | 0;
         HEAP32[$10_1 + 24 >> 2] = $8_1;
         $5_1 = $10_1 + 24 | 0;
         block67 : {
          block66 : {
           block65 : {
            $0_1 = HEAP32[$3_1 + 8 >> 2];
            if ($0_1) {
             $14_1 = HEAP32[$3_1 + 4 >> 2];
             $1_1 = $14_1 + 36 | 0;
             $2_1 = HEAP32[$5_1 >> 2];
             $5_1 = HEAP32[$5_1 + 4 >> 2];
             $9_1 = HEAP32[$5_1 >> 2];
             $4_1 = 0;
             while (1) {
              $6_1 = $4_1 + $9_1 | 0;
              $13_1 = HEAP32[$2_1 + 8 >> 2];
              if ($6_1 >>> 0 >= $13_1 >>> 0) {
               break block65
              }
              $13_1 = HEAPU8[$6_1 + HEAP32[$2_1 + 4 >> 2] | 0];
              HEAP32[$5_1 >> 2] = $6_1 + 1;
              if (($13_1 | 0) == 1) {
               if ($0_1 >>> 0 > $4_1 + 1 >>> 0) {
                $0_1 = $0_1 + ($4_1 ^ -1) | 0;
                while (1) {
                 $6_1 = HEAP32[$5_1 >> 2];
                 $9_1 = HEAP32[$2_1 + 8 >> 2];
                 if ($6_1 >>> 0 >= $9_1 >>> 0) {
                  break block66
                 }
                 $9_1 = HEAPU8[$6_1 + HEAP32[$2_1 + 4 >> 2] | 0];
                 HEAP32[$5_1 >> 2] = $6_1 + 1;
                 if (!$9_1) {
                  $99($14_1 + Math_imul($4_1, 36) | 0, $1_1, 36);
                  $4_1 = $4_1 + 1 | 0;
                 }
                 $1_1 = $1_1 + 36 | 0;
                 $0_1 = $0_1 - 1 | 0;
                 if ($0_1) {
                  continue
                 }
                 break;
                };
               }
               HEAP32[$3_1 + 8 >> 2] = $4_1;
               break block67;
              }
              $1_1 = $1_1 + 36 | 0;
              $4_1 = $4_1 + 1 | 0;
              if (($0_1 | 0) != ($4_1 | 0)) {
               continue
              }
              break;
             };
            }
            break block67;
           }
           $76($6_1, $13_1, 1050168);
           wasm2js_trap();
          }
          $76($6_1, $9_1, 1050168);
          wasm2js_trap();
         }
         $4($8_1, 1, 1);
         if (HEAPU8[$3_1 + 188 | 0] == 3) {
          block68 : {
           if (HEAPU16[$3_1 + 160 >> 1] | HEAPU16[$3_1 + 148 >> 1]) {
            break block68
           }
           $1_1 = HEAP32[$3_1 + 124 >> 2];
           $0_1 = HEAP32[$3_1 + 128 >> 2];
           if (($1_1 | 0) >= ($0_1 | 0)) {
            break block68
           }
           $1_1 = $1_1 + 12 | 0;
           HEAP32[$3_1 + 124 >> 2] = ($0_1 | 0) > ($1_1 | 0) ? $1_1 : $0_1;
          }
          $0_1 = HEAP32[$3_1 + 72 >> 2];
          if (($0_1 | 0) > 99) {
           break block10
          }
          if (HEAPU32[$3_1 + 172 >> 2] % 6 | 0) {
           break block10
          }
          HEAP32[$3_1 + 72 >> 2] = $0_1 + 1;
          break block10;
         }
         $0_1 = HEAP32[$3_1 + 168 >> 2];
         block69 : {
          if (!$0_1) {
           $4_1 = HEAP32[$3_1 + 124 >> 2] <= 0;
           $1_1 = HEAP32[$3_1 + 64 >> 2] <= 0;
           break block69;
          }
          $0_1 = $0_1 - 1 | 0;
          HEAP32[$3_1 + 168 >> 2] = $0_1;
          $2_1 = HEAP32[$3_1 + 64 >> 2];
          $1_1 = ($2_1 | 0) <= 0;
          $4_1 = HEAP32[$3_1 + 124 >> 2] <= 0;
          if ($4_1) {
           break block69
          }
          if (!$0_1) {
           break block69
          }
          if (($2_1 | 0) > 0) {
           break block10
          }
         }
         HEAP16[$3_1 + 184 >> 1] = 110;
         HEAP8[$3_1 + 189 | 0] = 2;
         HEAP32[$3_1 + 8 >> 2] = 0;
         block78 : {
          block80 : {
           block82 : {
            block81 : {
             block79 : {
              block71 : {
               block77 : {
                block74 : {
                 block76 : {
                  if (!$1_1) {
                   block72 : {
                    block70 : {
                     if ($4_1) {
                      HEAP8[$3_1 + 166 | 0] = 14;
                      HEAP8[$3_1 + 106 | 0] = 13;
                      HEAP8[$3_1 + 104 | 0] = HEAPU8[$3_1 + 104 | 0] + 1;
                      if (HEAP32[$3_1 + 68 >> 2] == HEAP32[$3_1 + 64 >> 2]) {
                       break block70
                      }
                      $1_1 = 5;
                      $4_1 = $38(5, 1);
                      if (!$4_1) {
                       break block71
                      }
                      HEAP8[$4_1 + 4 | 0] = HEAPU8[1050281];
                      $0_1 = HEAPU8[1050277] | HEAPU8[1050278] << 8 | (HEAPU8[1050279] << 16 | HEAPU8[1050280] << 24);
                      HEAP8[$4_1 | 0] = $0_1;
                      HEAP8[$4_1 + 1 | 0] = $0_1 >>> 8;
                      HEAP8[$4_1 + 2 | 0] = $0_1 >>> 16;
                      HEAP8[$4_1 + 3 | 0] = $0_1 >>> 24;
                      $0_1 = 1e3;
                      break block72;
                     }
                     block75 : {
                      block73 : {
                       $0_1 = HEAP32[$3_1 + 68 >> 2];
                       $0_1 = (Math_imul(HEAP32[$3_1 + 64 >> 2], 1e3) | 0) / ((($0_1 | 0) <= 1 ? 1 : $0_1) | 0) | 0;
                       $1_1 = HEAP32[$3_1 + 128 >> 2];
                       $1_1 = (Math_imul(HEAP32[$3_1 + 124 >> 2], 1e3) | 0) / ((($1_1 | 0) <= 1 ? 1 : $1_1) | 0) | 0;
                       if (($0_1 | 0) <= ($1_1 | 0)) {
                        if (($0_1 | 0) < ($1_1 | 0)) {
                         break block73
                        }
                        $0_1 = $38(4, 1);
                        if (!$0_1) {
                         break block74
                        }
                        HEAP8[$0_1 | 0] = 68;
                        HEAP8[$0_1 + 1 | 0] = 82;
                        HEAP8[$0_1 + 2 | 0] = 65;
                        HEAP8[$0_1 + 3 | 0] = 87;
                        $4($3_1 + 24 | 0, 1, 1);
                        HEAP32[$3_1 + 32 >> 2] = 4;
                        HEAP32[$3_1 + 28 >> 2] = $0_1;
                        HEAP32[$3_1 + 24 >> 2] = 4;
                        break block75;
                       }
                       HEAP8[$3_1 + 166 | 0] = 14;
                       HEAP8[$3_1 + 106 | 0] = 13;
                       HEAP8[$3_1 + 104 | 0] = HEAPU8[$3_1 + 104 | 0] + 1;
                       $0_1 = $38(16, 1);
                       if (!$0_1) {
                        break block76
                       }
                       $1_1 = HEAPU8[1050273] | HEAPU8[1050274] << 8 | (HEAPU8[1050275] << 16 | HEAPU8[1050276] << 24);
                       $2_1 = HEAPU8[1050269] | HEAPU8[1050270] << 8 | (HEAPU8[1050271] << 16 | HEAPU8[1050272] << 24);
                       HEAP8[$0_1 + 8 | 0] = $2_1;
                       HEAP8[$0_1 + 9 | 0] = $2_1 >>> 8;
                       HEAP8[$0_1 + 10 | 0] = $2_1 >>> 16;
                       HEAP8[$0_1 + 11 | 0] = $2_1 >>> 24;
                       HEAP8[$0_1 + 12 | 0] = $1_1;
                       HEAP8[$0_1 + 13 | 0] = $1_1 >>> 8;
                       HEAP8[$0_1 + 14 | 0] = $1_1 >>> 16;
                       HEAP8[$0_1 + 15 | 0] = $1_1 >>> 24;
                       $1_1 = HEAPU8[1050265] | HEAPU8[1050266] << 8 | (HEAPU8[1050267] << 16 | HEAPU8[1050268] << 24);
                       $2_1 = HEAPU8[1050261] | HEAPU8[1050262] << 8 | (HEAPU8[1050263] << 16 | HEAPU8[1050264] << 24);
                       HEAP8[$0_1 | 0] = $2_1;
                       HEAP8[$0_1 + 1 | 0] = $2_1 >>> 8;
                       HEAP8[$0_1 + 2 | 0] = $2_1 >>> 16;
                       HEAP8[$0_1 + 3 | 0] = $2_1 >>> 24;
                       HEAP8[$0_1 + 4 | 0] = $1_1;
                       HEAP8[$0_1 + 5 | 0] = $1_1 >>> 8;
                       HEAP8[$0_1 + 6 | 0] = $1_1 >>> 16;
                       HEAP8[$0_1 + 7 | 0] = $1_1 >>> 24;
                       $4($3_1 + 24 | 0, 1, 1);
                       HEAP32[$3_1 + 32 >> 2] = 16;
                       HEAP32[$3_1 + 28 >> 2] = $0_1;
                       HEAP32[$3_1 + 24 >> 2] = 16;
                       HEAP32[$3_1 + 176 >> 2] = HEAP32[$3_1 + 176 >> 2] + 800;
                       break block75;
                      }
                      HEAP8[$3_1 + 166 | 0] = 13;
                      HEAP8[$3_1 + 106 | 0] = 14;
                      HEAP8[$3_1 + 164 | 0] = HEAPU8[$3_1 + 164 | 0] + 1;
                      $0_1 = $38(17, 1);
                      if (!$0_1) {
                       break block77
                      }
                      HEAP8[$0_1 + 16 | 0] = HEAPU8[1050260];
                      $1_1 = HEAPU8[1050256] | HEAPU8[1050257] << 8 | (HEAPU8[1050258] << 16 | HEAPU8[1050259] << 24);
                      $2_1 = HEAPU8[1050252] | HEAPU8[1050253] << 8 | (HEAPU8[1050254] << 16 | HEAPU8[1050255] << 24);
                      HEAP8[$0_1 + 8 | 0] = $2_1;
                      HEAP8[$0_1 + 9 | 0] = $2_1 >>> 8;
                      HEAP8[$0_1 + 10 | 0] = $2_1 >>> 16;
                      HEAP8[$0_1 + 11 | 0] = $2_1 >>> 24;
                      HEAP8[$0_1 + 12 | 0] = $1_1;
                      HEAP8[$0_1 + 13 | 0] = $1_1 >>> 8;
                      HEAP8[$0_1 + 14 | 0] = $1_1 >>> 16;
                      HEAP8[$0_1 + 15 | 0] = $1_1 >>> 24;
                      $1_1 = HEAPU8[1050248] | HEAPU8[1050249] << 8 | (HEAPU8[1050250] << 16 | HEAPU8[1050251] << 24);
                      $2_1 = HEAPU8[1050244] | HEAPU8[1050245] << 8 | (HEAPU8[1050246] << 16 | HEAPU8[1050247] << 24);
                      HEAP8[$0_1 | 0] = $2_1;
                      HEAP8[$0_1 + 1 | 0] = $2_1 >>> 8;
                      HEAP8[$0_1 + 2 | 0] = $2_1 >>> 16;
                      HEAP8[$0_1 + 3 | 0] = $2_1 >>> 24;
                      HEAP8[$0_1 + 4 | 0] = $1_1;
                      HEAP8[$0_1 + 5 | 0] = $1_1 >>> 8;
                      HEAP8[$0_1 + 6 | 0] = $1_1 >>> 16;
                      HEAP8[$0_1 + 7 | 0] = $1_1 >>> 24;
                      $4($3_1 + 24 | 0, 1, 1);
                      HEAP32[$3_1 + 32 >> 2] = 17;
                      HEAP32[$3_1 + 28 >> 2] = $0_1;
                      HEAP32[$3_1 + 24 >> 2] = 17;
                     }
                     $9($3_1, 1050199, 10);
                     break block78;
                    }
                    $4_1 = $38(13, 1);
                    if (!$4_1) {
                     break block79
                    }
                    $0_1 = HEAPU8[1050291] | HEAPU8[1050292] << 8 | (HEAPU8[1050293] << 16 | HEAPU8[1050294] << 24);
                    $1_1 = HEAPU8[1050287] | HEAPU8[1050288] << 8 | (HEAPU8[1050289] << 16 | HEAPU8[1050290] << 24);
                    HEAP8[$4_1 + 5 | 0] = $1_1;
                    HEAP8[$4_1 + 6 | 0] = $1_1 >>> 8;
                    HEAP8[$4_1 + 7 | 0] = $1_1 >>> 16;
                    HEAP8[$4_1 + 8 | 0] = $1_1 >>> 24;
                    HEAP8[$4_1 + 9 | 0] = $0_1;
                    HEAP8[$4_1 + 10 | 0] = $0_1 >>> 8;
                    HEAP8[$4_1 + 11 | 0] = $0_1 >>> 16;
                    HEAP8[$4_1 + 12 | 0] = $0_1 >>> 24;
                    $0_1 = HEAPU8[1050286] | HEAPU8[1050287] << 8 | (HEAPU8[1050288] << 16 | HEAPU8[1050289] << 24);
                    $1_1 = HEAPU8[1050282] | HEAPU8[1050283] << 8 | (HEAPU8[1050284] << 16 | HEAPU8[1050285] << 24);
                    HEAP8[$4_1 | 0] = $1_1;
                    HEAP8[$4_1 + 1 | 0] = $1_1 >>> 8;
                    HEAP8[$4_1 + 2 | 0] = $1_1 >>> 16;
                    HEAP8[$4_1 + 3 | 0] = $1_1 >>> 24;
                    HEAP8[$4_1 + 4 | 0] = $0_1;
                    HEAP8[$4_1 + 5 | 0] = $0_1 >>> 8;
                    HEAP8[$4_1 + 6 | 0] = $0_1 >>> 16;
                    HEAP8[$4_1 + 7 | 0] = $0_1 >>> 24;
                    $1_1 = 13;
                    $0_1 = 2500;
                   }
                   $4($3_1 + 24 | 0, 1, 1);
                   HEAP32[$3_1 + 32 >> 2] = $1_1;
                   HEAP32[$3_1 + 28 >> 2] = $4_1;
                   HEAP32[$3_1 + 24 >> 2] = $1_1;
                   HEAP8[$3_1 + 193 | 0] = 14;
                   HEAP8[$3_1 + 194 | 0] = 14;
                   HEAP32[$3_1 + 176 >> 2] = HEAP32[$3_1 + 176 >> 2] + ($0_1 + HEAP32[$3_1 + 64 >> 2] | 0);
                   break block80;
                  }
                  if (!$4_1) {
                   HEAP8[$3_1 + 166 | 0] = 13;
                   HEAP8[$3_1 + 106 | 0] = 14;
                   HEAP8[$3_1 + 164 | 0] = HEAPU8[$3_1 + 164 | 0] + 1;
                   $0_1 = $38(5, 1);
                   if (!$0_1) {
                    break block81
                   }
                   HEAP8[$0_1 + 4 | 0] = HEAPU8[1050281];
                   $1_1 = HEAPU8[1050277] | HEAPU8[1050278] << 8 | (HEAPU8[1050279] << 16 | HEAPU8[1050280] << 24);
                   HEAP8[$0_1 | 0] = $1_1;
                   HEAP8[$0_1 + 1 | 0] = $1_1 >>> 8;
                   HEAP8[$0_1 + 2 | 0] = $1_1 >>> 16;
                   HEAP8[$0_1 + 3 | 0] = $1_1 >>> 24;
                   $4($3_1 + 24 | 0, 1, 1);
                   HEAP8[$3_1 + 193 | 0] = 14;
                   HEAP8[$3_1 + 194 | 0] = 14;
                   HEAP32[$3_1 + 32 >> 2] = 5;
                   HEAP32[$3_1 + 28 >> 2] = $0_1;
                   HEAP32[$3_1 + 24 >> 2] = 5;
                   break block80;
                  }
                  $0_1 = $38(12, 1);
                  if (!$0_1) {
                   break block82
                  }
                  $1_1 = HEAPU8[1050305] | HEAPU8[1050306] << 8 | (HEAPU8[1050307] << 16 | HEAPU8[1050308] << 24);
                  HEAP8[$0_1 + 8 | 0] = $1_1;
                  HEAP8[$0_1 + 9 | 0] = $1_1 >>> 8;
                  HEAP8[$0_1 + 10 | 0] = $1_1 >>> 16;
                  HEAP8[$0_1 + 11 | 0] = $1_1 >>> 24;
                  $1_1 = HEAPU8[1050301] | HEAPU8[1050302] << 8 | (HEAPU8[1050303] << 16 | HEAPU8[1050304] << 24);
                  $2_1 = HEAPU8[1050297] | HEAPU8[1050298] << 8 | (HEAPU8[1050299] << 16 | HEAPU8[1050300] << 24);
                  HEAP8[$0_1 | 0] = $2_1;
                  HEAP8[$0_1 + 1 | 0] = $2_1 >>> 8;
                  HEAP8[$0_1 + 2 | 0] = $2_1 >>> 16;
                  HEAP8[$0_1 + 3 | 0] = $2_1 >>> 24;
                  HEAP8[$0_1 + 4 | 0] = $1_1;
                  HEAP8[$0_1 + 5 | 0] = $1_1 >>> 8;
                  HEAP8[$0_1 + 6 | 0] = $1_1 >>> 16;
                  HEAP8[$0_1 + 7 | 0] = $1_1 >>> 24;
                  $4($3_1 + 24 | 0, 1, 1);
                  HEAP8[$3_1 + 166 | 0] = 14;
                  HEAP8[$3_1 + 106 | 0] = 14;
                  HEAP32[$3_1 + 32 >> 2] = 12;
                  HEAP32[$3_1 + 28 >> 2] = $0_1;
                  HEAP32[$3_1 + 24 >> 2] = 12;
                  break block80;
                 }
                 $61(1, 16);
                 wasm2js_trap();
                }
                $61(1, 4);
                wasm2js_trap();
               }
               $61(1, 17);
               wasm2js_trap();
              }
              $61(1, 5);
              wasm2js_trap();
             }
             $61(1, 13);
             wasm2js_trap();
            }
            $61(1, 5);
            wasm2js_trap();
           }
           $61(1, 12);
           wasm2js_trap();
          }
          $9($3_1, 1050295, 2);
         }
        }
        global$0 = $10_1 + 32 | 0;
        $1($18_1 + 4 | 0, $3_1);
        HEAP32[$16_1 >> 2] = HEAP32[$16_1 >> 2] + 1;
        $1_1 = HEAP32[$18_1 + 4 >> 2];
        if (($1_1 | 0) == -1) {
         break block1
        }
       }
       $0_1 = HEAP32[$18_1 + 12 >> 2];
       HEAP32[$22_1 + 4 >> 2] = HEAP32[$18_1 + 8 >> 2];
       HEAP32[$22_1 + 8 >> 2] = $0_1;
       HEAP32[$22_1 >> 2] = $1_1;
       global$0 = $18_1 + 16 | 0;
       break block83;
      }
      $85(1050088);
      wasm2js_trap();
     }
     $61(1, 2);
     wasm2js_trap();
    }
    $45();
    wasm2js_trap();
   }
   $0_1 = $3(HEAP32[$11_1 + 28 >> 2], HEAP32[$11_1 + 32 >> 2]);
   $4($22_1, 1, 1);
  }
  global$0 = $11_1 + 48 | 0;
  return $0_1 | 0;
 }
 
 function $33() {
  return $3(1051096, 21) | 0;
 }
 
 function $34($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0;
  $4_1 = $2_1;
  $2_1 = $0_1;
  $8_1 = $0_1 - 4 | 0;
  $7_1 = HEAP32[$8_1 >> 2];
  $5_1 = $7_1 & -8;
  block1 : {
   block5 : {
    block3 : {
     block9 : {
      block11 : {
       block13 : {
        block4 : {
         block2 : {
          block : {
           $9_1 = $7_1 & 3;
           if ($5_1 >>> 0 >= ($9_1 ? 4 : 8) + $1_1 >>> 0) {
            $10_1 = $1_1 + 39 | 0;
            if ($10_1 >>> 0 < $5_1 >>> 0 ? $9_1 : 0) {
             break block
            }
            if ($4_1 >>> 0 >= 9) {
             $0_1 = $39($4_1, $3_1);
             $4_1 = 0;
             if (!$0_1) {
              break block1
             }
             $3_1 = $1_1 >>> 0 < $3_1 >>> 0 ? $1_1 : $3_1;
             if ($3_1) {
              $99($0_1, $2_1, $3_1)
             }
             $6_1 = HEAP32[$8_1 >> 2];
             $3_1 = $6_1 & -8;
             $4_1 = $1_1;
             $1_1 = $6_1 & 3;
             if ($3_1 >>> 0 < $4_1 + ($1_1 ? 4 : 8) >>> 0) {
              break block2
             }
             if (!$1_1) {
              break block3
             }
             if ($3_1 >>> 0 > $10_1 >>> 0) {
              break block4
             }
             break block3;
            }
            $0_1 = 0;
            $4_1 = HEAP32[263926];
            $1_1 = (-48 - $4_1 & -9) - 3 | 0;
            if (($1_1 >>> 0 >= 4294967232 ? -64 : $1_1) >>> 0 <= $3_1 >>> 0) {
             break block5
            }
            $1_1 = $3_1 >>> 0 < 11 ? 16 : $3_1 + 11 & -8;
            $6_1 = $2_1 - 8 | 0;
            block7 : {
             block6 : {
              block8 : {
               block10 : {
                if ($9_1) {
                 $4_1 = $5_1 + $6_1 | 0;
                 if ($1_1 >>> 0 <= $5_1 >>> 0) {
                  break block6
                 }
                 if (($4_1 | 0) == HEAP32[263920]) {
                  break block7
                 }
                 if (($4_1 | 0) == HEAP32[263919]) {
                  break block8
                 }
                 $7_1 = HEAP32[$4_1 + 4 >> 2];
                 if ($7_1 & 2) {
                  break block9
                 }
                 $7_1 = $7_1 & -8;
                 $5_1 = $7_1 + $5_1 | 0;
                 if ($5_1 >>> 0 < $1_1 >>> 0) {
                  break block9
                 }
                 $42($4_1, $7_1);
                 $4_1 = $5_1 - $1_1 | 0;
                 if ($4_1 >>> 0 < 16) {
                  break block10
                 }
                 HEAP32[$8_1 >> 2] = $1_1 | HEAP32[$8_1 >> 2] & 1 | 2;
                 $1_1 = $1_1 + $6_1 | 0;
                 HEAP32[$1_1 + 4 >> 2] = $4_1 | 3;
                 $5_1 = $5_1 + $6_1 | 0;
                 HEAP32[$5_1 + 4 >> 2] = HEAP32[$5_1 + 4 >> 2] | 1;
                 $43($1_1, $4_1);
                 break block11;
                }
                if ($1_1 >>> 0 < 256) {
                 break block9
                }
                if ($1_1 >>> 0 >= $5_1 >>> 0) {
                 break block9
                }
                if (!$6_1) {
                 break block9
                }
                if ($5_1 - $1_1 >>> 0 > $4_1 << 1 >>> 0) {
                 break block9
                }
                $4_1 = $2_1;
                break block1;
               }
               HEAP32[$8_1 >> 2] = $5_1 | HEAP32[$8_1 >> 2] & 1 | 2;
               $1_1 = $5_1 + $6_1 | 0;
               HEAP32[$1_1 + 4 >> 2] = HEAP32[$1_1 + 4 >> 2] | 1;
               break block11;
              }
              $4_1 = $5_1 + HEAP32[263917] | 0;
              if ($4_1 >>> 0 < $1_1 >>> 0) {
               break block9
              }
              $5_1 = $4_1 - $1_1 | 0;
              block12 : {
               if ($5_1 >>> 0 <= 15) {
                HEAP32[$8_1 >> 2] = $4_1 | $7_1 & 1 | 2;
                $1_1 = $4_1 + $6_1 | 0;
                HEAP32[$1_1 + 4 >> 2] = HEAP32[$1_1 + 4 >> 2] | 1;
                $5_1 = 0;
                $1_1 = 0;
                break block12;
               }
               HEAP32[$8_1 >> 2] = $1_1 | $7_1 & 1 | 2;
               $1_1 = $1_1 + $6_1 | 0;
               HEAP32[$1_1 + 4 >> 2] = $5_1 | 1;
               $4_1 = $4_1 + $6_1 | 0;
               HEAP32[$4_1 >> 2] = $5_1;
               HEAP32[$4_1 + 4 >> 2] = HEAP32[$4_1 + 4 >> 2] & -2;
              }
              HEAP32[263919] = $1_1;
              HEAP32[263917] = $5_1;
              break block11;
             }
             $5_1 = $5_1 - $1_1 | 0;
             if ($5_1 >>> 0 <= 15) {
              break block11
             }
             HEAP32[$8_1 >> 2] = $1_1 | $7_1 & 1 | 2;
             $1_1 = $1_1 + $6_1 | 0;
             HEAP32[$1_1 + 4 >> 2] = $5_1 | 3;
             HEAP32[$4_1 + 4 >> 2] = HEAP32[$4_1 + 4 >> 2] | 1;
             $43($1_1, $5_1);
             break block11;
            }
            $4_1 = $5_1 + HEAP32[263918] | 0;
            if ($4_1 >>> 0 > $1_1 >>> 0) {
             break block13
            }
            break block9;
           }
           $67(1051524, 46, 1051572);
           wasm2js_trap();
          }
          $67(1051588, 46, 1051636);
          wasm2js_trap();
         }
         $67(1051524, 46, 1051572);
         wasm2js_trap();
        }
        $67(1051588, 46, 1051636);
        wasm2js_trap();
       }
       HEAP32[$8_1 >> 2] = $1_1 | $7_1 & 1 | 2;
       $5_1 = $1_1 + $6_1 | 0;
       $1_1 = $4_1 - $1_1 | 0;
       HEAP32[$5_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[263918] = $1_1;
       HEAP32[263920] = $5_1;
      }
      if (!$6_1) {
       break block9
      }
      $4_1 = $2_1;
      break block1;
     }
     $1_1 = $40($3_1);
     if (!$1_1) {
      break block5
     }
     $0_1 = HEAP32[$8_1 >> 2];
     $0_1 = ($0_1 & 3 ? -4 : -8) + ($0_1 & -8) | 0;
     $0_1 = $0_1 >>> 0 < $3_1 >>> 0 ? $0_1 : $3_1;
     if (!$0_1) {
      $0_1 = $1_1;
      break block3;
     }
     $99($1_1, $2_1, $0_1);
     $0_1 = $1_1;
    }
    $41($2_1);
   }
   $4_1 = $0_1;
  }
  return $4_1;
 }
 
 function $35($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $4_1 = $2_1;
  $2_1 = $1_1 + $2_1 | 0;
  if ($4_1 >>> 0 > $2_1 >>> 0) {
   $61(0, 0);
   wasm2js_trap();
  }
  $5_1 = $3_1 + 4 | 0;
  $8_1 = HEAP32[$0_1 + 4 >> 2];
  $7_1 = 1;
  $1_1 = 4;
  $6_1 = HEAP32[$0_1 >> 2];
  $4_1 = $6_1 << 1;
  $2_1 = $2_1 >>> 0 < $4_1 >>> 0 ? $4_1 : $2_1;
  $4_1 = $2_1 >>> 0 < 8 ? 8 : $2_1;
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
       $1_1 = $34($8_1, $6_1, 1, $2_1);
       break block1;
      }
      if (!$2_1) {
       $1_1 = 1;
       break block2;
      }
      $1_1 = $38($2_1, 1);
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
   $61(HEAP32[$3_1 + 8 >> 2], HEAP32[$3_1 + 12 >> 2]);
   wasm2js_trap();
  }
  $1_1 = HEAP32[$3_1 + 8 >> 2];
  HEAP32[$0_1 >> 2] = $4_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $3_1 + 16 | 0;
 }
 
 function $36($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $5_1 = global$0 - 32 | 0;
  global$0 = $5_1;
  $7_1 = HEAP32[263942];
  HEAP32[263942] = $7_1 + 1;
  block8 : {
   block7 : {
    block4 : {
     block1 : {
      block6 : {
       block5 : {
        block2 : {
         block3 : {
          $6_1 = 0;
          block : {
           if (($7_1 | 0) < 0) {
            break block
           }
           $6_1 = 1;
           if (HEAPU8[1055748]) {
            break block
           }
           HEAP8[1055748] = 1;
           HEAP32[263936] = HEAP32[263936] + 1;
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
         $6_1 = HEAP32[263939];
         if (($6_1 | 0) < 0) {
          break block1
         }
         $7_1 = $6_1 + 1 | 0;
         if (($6_1 | 0) > ($7_1 | 0)) {
          break block4
         }
         HEAP32[263939] = $7_1;
         if (HEAP32[263940]) {
          break block5
         }
         HEAP32[263939] = $7_1 - 1;
         break block6;
        }
        FUNCTION_TABLE[HEAP32[$1_1 + 24 >> 2]]($5_1, $0_1);
        wasm2js_trap();
       }
       FUNCTION_TABLE[HEAP32[$1_1 + 20 >> 2]]($5_1 + 8 | 0, $0_1);
       HEAP8[$5_1 + 29 | 0] = $4_1;
       HEAP8[$5_1 + 28 | 0] = $3_1;
       HEAP32[$5_1 + 24 >> 2] = $2_1;
       $0_1 = HEAP32[$5_1 + 12 >> 2];
       $1_1 = HEAP32[$5_1 + 8 >> 2];
       HEAP32[$5_1 + 16 >> 2] = $1_1;
       HEAP32[$5_1 + 20 >> 2] = $0_1;
       FUNCTION_TABLE[HEAP32[HEAP32[263941] + 20 >> 2]](HEAP32[263940], $5_1 + 16 | 0);
       $0_1 = HEAP32[263939];
       HEAP32[263939] = $0_1 - 1;
       if (($0_1 | 0) <= 0) {
        break block7
       }
      }
      HEAP8[1055748] = 0;
      if ($3_1) {
       break block8
      }
     }
     wasm2js_trap();
    }
    $0_1 = global$0 - 16 | 0;
    global$0 = $0_1;
    HEAP32[$0_1 + 4 >> 2] = 28;
    HEAP32[$0_1 >> 2] = 1051668;
    HEAP32[$0_1 + 8 >> 2] = $0_1;
    HEAP32[$0_1 + 12 >> 2] = 34;
    $74(1049069, $0_1 + 8 | 0, 1051696);
    wasm2js_trap();
   }
   $74(1051756, 77, 1051796);
   wasm2js_trap();
  }
  wasm2js_trap();
 }
 
 function $37($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP8[1055772] = 1;
 }
 
 function $38($0_1, $1_1) {
  if ($1_1 >>> 0 >= 9) {
   return $39($1_1, $0_1)
  }
  return $40($0_1);
 }
 
 function $39($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $4_1 = (-48 - HEAP32[263926] & -9) - 3 | 0;
  $0_1 = $0_1 >>> 0 <= 16 ? 16 : $0_1;
  block : {
   if (($4_1 >>> 0 >= 4294967232 ? -64 : $4_1) - $0_1 >>> 0 <= $1_1 >>> 0) {
    break block
   }
   $4_1 = $1_1 >>> 0 < 11 ? 16 : $1_1 + 11 & -8;
   $2_1 = $40(($4_1 + $0_1 | 0) + 12 | 0);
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
     $43($1_1, $2_1);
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
    $43($1_1, $4_1);
   }
   $3_1 = $0_1 + 8 | 0;
  }
  return $3_1;
 }
 
 function $40($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $9_1 = global$0 - 16 | 0;
  global$0 = $9_1;
  block : {
   block1 : {
    block2 : {
     if ($0_1 >>> 0 >= 245) {
      $1_1 = (-48 - HEAP32[263926] & -9) - 3 | 0;
      if (($1_1 >>> 0 >= 4294967232 ? -64 : $1_1) >>> 0 <= $0_1 >>> 0) {
       break block
      }
      $1_1 = $0_1 + 11 | 0;
      $5_1 = $1_1 & -8;
      $8_1 = HEAP32[263916];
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
     block8 : {
      block10 : {
       block12 : {
        block4 : {
         block3 : {
          $2_1 = HEAP32[263915];
          $5_1 = $0_1 >>> 0 < 11 ? 16 : $0_1 + 11 & 504;
          $0_1 = $5_1 >>> 3 | 0;
          $1_1 = $2_1 >>> $0_1 | 0;
          if ($1_1 & 3) {
           $6_1 = $0_1 + (($1_1 ^ -1) & 1) | 0;
           $0_1 = $6_1 << 3;
           $4_1 = $0_1 + 1055396 | 0;
           $1_1 = HEAP32[$0_1 + 1055404 >> 2];
           $3_1 = HEAP32[$1_1 + 8 >> 2];
           if (($4_1 | 0) == ($3_1 | 0)) {
            break block3
           }
           HEAP32[$3_1 + 12 >> 2] = $4_1;
           HEAP32[$4_1 + 8 >> 2] = $3_1;
           break block4;
          }
          if (HEAPU32[263917] >= $5_1 >>> 0) {
           break block1
          }
          if (!$1_1) {
           $0_1 = HEAP32[263916];
           if (!$0_1) {
            break block1
           }
           if ($0_1) {
            $0_1 = 31 - Math_clz32($0_1 - 1 ^ $0_1) | 0
           } else {
            $0_1 = 32
           }
           $1_1 = HEAP32[($0_1 << 2) + 1055252 >> 2];
           $3_1 = (HEAP32[$1_1 + 4 >> 2] & -8) - $5_1 | 0;
           $2_1 = $1_1;
           while (1) {
            block5 : {
             $0_1 = HEAP32[$1_1 + 16 >> 2];
             if (!$0_1) {
              $0_1 = HEAP32[$1_1 + 20 >> 2];
              if (!$0_1) {
               break block5
              }
             }
             $4_1 = (HEAP32[$0_1 + 4 >> 2] & -8) - $5_1 | 0;
             $1_1 = $4_1 >>> 0 < $3_1 >>> 0;
             $3_1 = $1_1 ? $4_1 : $3_1;
             $2_1 = $1_1 ? $0_1 : $2_1;
             $1_1 = $0_1;
             continue;
            }
            break;
           };
           $7_1 = HEAP32[$2_1 + 24 >> 2];
           block7 : {
            block6 : {
             $0_1 = HEAP32[$2_1 + 12 >> 2];
             if (($2_1 | 0) == ($0_1 | 0)) {
              $0_1 = HEAP32[$2_1 + 20 >> 2];
              $1_1 = HEAP32[($0_1 ? 20 : 16) + $2_1 >> 2];
              if ($1_1) {
               break block6
              }
              $0_1 = 0;
              break block7;
             }
             $1_1 = HEAP32[$2_1 + 8 >> 2];
             HEAP32[$1_1 + 12 >> 2] = $0_1;
             HEAP32[$0_1 + 8 >> 2] = $1_1;
             break block7;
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
            break block8
           }
           $1_1 = (HEAP32[$2_1 + 28 >> 2] << 2) + 1055252 | 0;
           block9 : {
            if (HEAP32[$1_1 >> 2] != ($2_1 | 0)) {
             if (HEAP32[$7_1 + 16 >> 2] != ($2_1 | 0)) {
              HEAP32[$7_1 + 20 >> 2] = $0_1;
              if ($0_1) {
               break block9
              }
              break block8;
             }
             HEAP32[$7_1 + 16 >> 2] = $0_1;
             if ($0_1) {
              break block9
             }
             break block8;
            }
            HEAP32[$1_1 >> 2] = $0_1;
            if (!$0_1) {
             break block10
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
            break block8
           }
           HEAP32[$0_1 + 20 >> 2] = $1_1;
           HEAP32[$1_1 + 24 >> 2] = $0_1;
           break block8;
          }
          $4_1 = 2 << $0_1;
          $0_1 = (0 - $4_1 | $4_1) & $1_1 << $0_1;
          $6_1 = $0_1 ? 31 - Math_clz32($0_1 ^ $0_1 - 1) | 0 : 32;
          $1_1 = $6_1 << 3;
          $4_1 = $1_1 + 1055396 | 0;
          $0_1 = HEAP32[$1_1 + 1055404 >> 2];
          $3_1 = HEAP32[$0_1 + 8 >> 2];
          block11 : {
           if (($4_1 | 0) != ($3_1 | 0)) {
            HEAP32[$3_1 + 12 >> 2] = $4_1;
            HEAP32[$4_1 + 8 >> 2] = $3_1;
            break block11;
           }
           (wasm2js_i32$0 = 1055660, wasm2js_i32$1 = __wasm_rotl_i32($6_1) & $2_1), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
          }
          HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
          $6_1 = $1_1 - $5_1 | 0;
          HEAP32[$0_1 + $1_1 >> 2] = $6_1;
          $7_1 = $0_1 + $5_1 | 0;
          HEAP32[$7_1 + 4 >> 2] = $6_1 | 1;
          $2_1 = HEAP32[263917];
          if (!$2_1) {
           break block12
          }
          $1_1 = HEAP32[263919];
          $4_1 = HEAP32[263915];
          $3_1 = 1 << ($2_1 >>> 3);
          block13 : {
           if (!($4_1 & $3_1)) {
            HEAP32[263915] = $3_1 | $4_1;
            $5_1 = ($2_1 & -8) + 1055396 | 0;
            $4_1 = $5_1;
            break block13;
           }
           $2_1 = $2_1 & -8;
           $4_1 = $2_1 + 1055396 | 0;
           $5_1 = HEAP32[$2_1 + 1055404 >> 2];
          }
          HEAP32[$4_1 + 8 >> 2] = $1_1;
          HEAP32[$5_1 + 12 >> 2] = $1_1;
          HEAP32[$1_1 + 12 >> 2] = $4_1;
          HEAP32[$1_1 + 8 >> 2] = $5_1;
          break block12;
         }
         (wasm2js_i32$0 = 1055660, wasm2js_i32$1 = __wasm_rotl_i32($6_1) & $2_1), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
        }
        $3_1 = $1_1 + 8 | 0;
        HEAP32[$1_1 + 4 >> 2] = $0_1 | 3;
        $0_1 = $0_1 + $1_1 | 0;
        HEAP32[$0_1 + 4 >> 2] = HEAP32[$0_1 + 4 >> 2] | 1;
        break block;
       }
       $3_1 = $0_1 + 8 | 0;
       HEAP32[263919] = $7_1;
       HEAP32[263917] = $6_1;
       break block;
      }
      (wasm2js_i32$0 = 1055664, wasm2js_i32$1 = HEAP32[263916] & __wasm_rotl_i32(HEAP32[$2_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
     }
     block16 : {
      block14 : {
       if ($3_1 >>> 0 >= 16) {
        HEAP32[$2_1 + 4 >> 2] = $5_1 | 3;
        $6_1 = $2_1 + $5_1 | 0;
        HEAP32[$6_1 + 4 >> 2] = $3_1 | 1;
        HEAP32[$3_1 + $6_1 >> 2] = $3_1;
        $1_1 = HEAP32[263917];
        if (!$1_1) {
         break block14
        }
        $0_1 = HEAP32[263919];
        $4_1 = HEAP32[263915];
        $7_1 = 1 << ($1_1 >>> 3);
        block15 : {
         if (!($4_1 & $7_1)) {
          HEAP32[263915] = $4_1 | $7_1;
          $4_1 = ($1_1 & -8) + 1055396 | 0;
          $1_1 = $4_1;
          break block15;
         }
         $4_1 = $1_1 & -8;
         $1_1 = $4_1 + 1055396 | 0;
         $4_1 = HEAP32[$4_1 + 1055404 >> 2];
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
      HEAP32[263919] = $6_1;
      HEAP32[263917] = $3_1;
     }
     $3_1 = $2_1 + 8 | 0;
     if (!$3_1) {
      break block1
     }
     break block;
    }
    $3_1 = 0 - $5_1 | 0;
    $2_1 = HEAP32[($7_1 << 2) + 1055252 >> 2];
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
       $0_1 = HEAP32[($0_1 << 2) + 1055252 >> 2];
      }
      if (!$0_1) {
       break block20
      }
     }
     while (1) {
      $6_1 = HEAP32[$0_1 + 4 >> 2] & -8;
      $4_1 = $6_1 - $5_1 | 0;
      $7_1 = $3_1 >>> 0 > $4_1 >>> 0 ? $4_1 : $3_1;
      $2_1 = HEAP32[$0_1 + 16 >> 2];
      if (!$2_1) {
       $2_1 = HEAP32[$0_1 + 20 >> 2]
      }
      $0_1 = $3_1 >>> 0 <= $4_1 >>> 0 ? $1_1 : $0_1;
      $4_1 = $5_1 >>> 0 > $6_1 >>> 0;
      $3_1 = $4_1 ? $3_1 : $7_1;
      $1_1 = $4_1 ? $1_1 : $0_1;
      $0_1 = $2_1;
      if ($0_1) {
       continue
      }
      break;
     };
    }
    if (!$1_1) {
     break block1
    }
    $0_1 = HEAP32[263917];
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
      $2_1 = (HEAP32[$1_1 + 28 >> 2] << 2) + 1055252 | 0;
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
     (wasm2js_i32$0 = 1055664, wasm2js_i32$1 = HEAP32[263916] & __wasm_rotl_i32(HEAP32[$1_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
    }
    block26 : {
     if ($3_1 >>> 0 >= 16) {
      HEAP32[$1_1 + 4 >> 2] = $5_1 | 3;
      $0_1 = $1_1 + $5_1 | 0;
      HEAP32[$0_1 + 4 >> 2] = $3_1 | 1;
      HEAP32[$0_1 + $3_1 >> 2] = $3_1;
      if ($3_1 >>> 0 >= 256) {
       $44($0_1, $3_1);
       break block26;
      }
      $2_1 = HEAP32[263915];
      $4_1 = 1 << ($3_1 >>> 3);
      block27 : {
       if (!($2_1 & $4_1)) {
        HEAP32[263915] = $2_1 | $4_1;
        $3_1 = ($3_1 & 248) + 1055396 | 0;
        $2_1 = $3_1;
        break block27;
       }
       $4_1 = $3_1 & 248;
       $2_1 = $4_1 + 1055396 | 0;
       $3_1 = HEAP32[$4_1 + 1055404 >> 2];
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
    $3_1 = $1_1 + 8 | 0;
    if ($3_1) {
     break block
    }
   }
   block42 : {
    block33 : {
     block40 : {
      block32 : {
       block39 : {
        block38 : {
         block34 : {
          $1_1 = HEAP32[263917];
          if ($1_1 >>> 0 < $5_1 >>> 0) {
           $0_1 = HEAP32[263918];
           if ($0_1 >>> 0 <= $5_1 >>> 0) {
            $3_1 = 0;
            $0_1 = $9_1 + 4 | 0;
            block29 : {
             block28 : {
              $1_1 = HEAP32[263926];
              $1_1 = ($1_1 + $5_1 | 0) + 47 & 0 - $1_1;
              if (!$1_1) {
               break block28
              }
              $4_1 = HEAPU8[1055773];
              HEAP8[1055773] = 1;
              $2_1 = 1055776;
              if ($1_1 >>> 0 > 58336) {
               break block28
              }
              if ($4_1) {
               break block28
              }
              $6_1 = 58336;
              break block29;
             }
             $2_1 = 0;
             $1_1 = ($1_1 >>> 16 | 0) + (($1_1 & 65535) != 0) | 0;
             $4_1 = __wasm_memory_grow($1_1 | 0);
             $6_1 = 0;
             if (($4_1 | 0) == -1) {
              break block29
             }
             $1_1 = $1_1 << 16;
             $2_1 = $4_1 << 16;
             $6_1 = ($2_1 | 0) == (0 - $1_1 | 0) ? $1_1 - 16 | 0 : $1_1;
            }
            $1_1 = $6_1;
            HEAP32[$0_1 + 8 >> 2] = 0;
            HEAP32[$0_1 + 4 >> 2] = $1_1;
            HEAP32[$0_1 >> 2] = $2_1;
            $1_1 = HEAP32[$9_1 + 4 >> 2];
            if (!$1_1) {
             break block
            }
            $6_1 = HEAP32[$9_1 + 12 >> 2];
            $4_1 = HEAP32[$9_1 + 8 >> 2];
            $0_1 = $4_1 + HEAP32[263921] | 0;
            HEAP32[263921] = $0_1;
            $2_1 = HEAP32[263922];
            HEAP32[263922] = $0_1 >>> 0 < $2_1 >>> 0 ? $2_1 : $0_1;
            block31 : {
             block30 : {
              $2_1 = HEAP32[263920];
              if ($2_1) {
               $0_1 = 1055380;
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
              $0_1 = HEAP32[263924];
              if (!$0_1) {
               break block32
              }
              if ($0_1 >>> 0 > $1_1 >>> 0) {
               break block32
              }
              break block33;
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
              break block34
             }
            }
            $0_1 = HEAP32[263924];
            HEAP32[263924] = $0_1 >>> 0 < $1_1 >>> 0 ? $0_1 : $1_1;
            $3_1 = $1_1 + $4_1 | 0;
            $0_1 = 1055380;
            block37 : {
             block36 : {
              block35 : {
               while (1) {
                $7_1 = HEAP32[$0_1 >> 2];
                if (($7_1 | 0) != ($3_1 | 0)) {
                 $0_1 = HEAP32[$0_1 + 8 >> 2];
                 if ($0_1) {
                  continue
                 }
                 break block35;
                }
                break;
               };
               $3_1 = HEAP32[$0_1 + 12 >> 2];
               if ($3_1 & 1) {
                break block35
               }
               if (($6_1 | 0) == ($3_1 >>> 1 | 0)) {
                break block36
               }
              }
              $0_1 = 1055380;
              while (1) {
               $3_1 = HEAP32[$0_1 >> 2];
               if ($3_1 >>> 0 <= $2_1 >>> 0) {
                $7_1 = $3_1 + HEAP32[$0_1 + 4 >> 2] | 0;
                if ($7_1 >>> 0 > $2_1 >>> 0) {
                 break block37
                }
               }
               $0_1 = HEAP32[$0_1 + 8 >> 2];
               continue;
              };
             }
             HEAP32[$0_1 >> 2] = $1_1;
             HEAP32[$0_1 + 4 >> 2] = $4_1 + HEAP32[$0_1 + 4 >> 2];
             $2_1 = ($1_1 + 15 & -8) - 8 | 0;
             HEAP32[$2_1 + 4 >> 2] = $5_1 | 3;
             $1_1 = ($7_1 + 15 & -8) - 8 | 0;
             $0_1 = $2_1 + $5_1 | 0;
             $3_1 = $1_1 - $0_1 | 0;
             if (HEAP32[263920] == ($1_1 | 0)) {
              break block38
             }
             if (HEAP32[263919] == ($1_1 | 0)) {
              break block39
             }
             $5_1 = HEAP32[$1_1 + 4 >> 2];
             if (($5_1 & 3) == 1) {
              $4_1 = $5_1 & -8;
              $42($1_1, $4_1);
              $1_1 = $1_1 + $4_1 | 0;
              $5_1 = HEAP32[$1_1 + 4 >> 2];
              $3_1 = $3_1 + $4_1 | 0;
             }
             HEAP32[$1_1 + 4 >> 2] = $5_1 & -2;
             HEAP32[$0_1 + 4 >> 2] = $3_1 | 1;
             HEAP32[$0_1 + $3_1 >> 2] = $3_1;
             if ($3_1 >>> 0 >= 256) {
              $44($0_1, $3_1);
              break block40;
             }
             $1_1 = HEAP32[263915];
             $4_1 = 1 << ($3_1 >>> 3);
             block41 : {
              if (!($1_1 & $4_1)) {
               HEAP32[263915] = $1_1 | $4_1;
               $3_1 = ($3_1 & 248) + 1055396 | 0;
               $5_1 = $3_1;
               break block41;
              }
              $1_1 = $3_1 & 248;
              $5_1 = $1_1 + 1055396 | 0;
              $3_1 = HEAP32[$1_1 + 1055404 >> 2];
             }
             HEAP32[$5_1 + 8 >> 2] = $0_1;
             HEAP32[$3_1 + 12 >> 2] = $0_1;
             HEAP32[$0_1 + 12 >> 2] = $5_1;
             HEAP32[$0_1 + 8 >> 2] = $3_1;
             break block40;
            }
            $0_1 = $1_1 + 15 & -8;
            $3_1 = $0_1 - 8 | 0;
            HEAP32[263920] = $3_1;
            $8_1 = $4_1 - 40 | 0;
            $0_1 = ($8_1 + ($1_1 - $0_1 | 0) | 0) + 8 | 0;
            HEAP32[263918] = $0_1;
            HEAP32[$3_1 + 4 >> 2] = $0_1 | 1;
            HEAP32[($1_1 + $8_1 | 0) + 4 >> 2] = 40;
            HEAP32[263923] = 2097152;
            $0_1 = ($7_1 - 32 & -8) - 8 | 0;
            $3_1 = $0_1 >>> 0 < $2_1 + 16 >>> 0 ? $2_1 : $0_1;
            HEAP32[$3_1 + 4 >> 2] = 27;
            $8_1 = HEAP32[263846];
            $11_1 = HEAP32[263845];
            $0_1 = HEAP32[263848];
            $10_1 = $3_1 + 16 | 0;
            HEAP32[$10_1 >> 2] = HEAP32[263847];
            HEAP32[$10_1 + 4 >> 2] = $0_1;
            $0_1 = $3_1 + 8 | 0;
            HEAP32[$0_1 >> 2] = $11_1;
            HEAP32[$0_1 + 4 >> 2] = $8_1;
            HEAP32[263848] = $6_1;
            HEAP32[263846] = $4_1;
            HEAP32[263845] = $1_1;
            HEAP32[263847] = $0_1;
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
             break block42
            }
            HEAP32[$3_1 + 4 >> 2] = HEAP32[$3_1 + 4 >> 2] & -2;
            $0_1 = $3_1 - $2_1 | 0;
            HEAP32[$2_1 + 4 >> 2] = $0_1 | 1;
            HEAP32[$3_1 >> 2] = $0_1;
            if ($0_1 >>> 0 >= 256) {
             $44($2_1, $0_1);
             break block42;
            }
            $1_1 = HEAP32[263915];
            $4_1 = 1 << ($0_1 >>> 3);
            block43 : {
             if (!($1_1 & $4_1)) {
              HEAP32[263915] = $1_1 | $4_1;
              $0_1 = ($0_1 & 248) + 1055396 | 0;
              $1_1 = $0_1;
              break block43;
             }
             $0_1 = $0_1 & 248;
             $1_1 = $0_1 + 1055396 | 0;
             $0_1 = HEAP32[$0_1 + 1055404 >> 2];
            }
            HEAP32[$1_1 + 8 >> 2] = $2_1;
            HEAP32[$0_1 + 12 >> 2] = $2_1;
            HEAP32[$2_1 + 12 >> 2] = $1_1;
            HEAP32[$2_1 + 8 >> 2] = $0_1;
            break block42;
           }
           $1_1 = $0_1 - $5_1 | 0;
           HEAP32[263918] = $1_1;
           $0_1 = HEAP32[263920];
           $2_1 = $0_1 + $5_1 | 0;
           HEAP32[263920] = $2_1;
           HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
           HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
           $3_1 = $0_1 + 8 | 0;
           break block;
          }
          $0_1 = HEAP32[263919];
          $2_1 = $1_1 - $5_1 | 0;
          block44 : {
           if ($2_1 >>> 0 <= 15) {
            HEAP32[263919] = 0;
            HEAP32[263917] = 0;
            HEAP32[$0_1 + 4 >> 2] = $1_1 | 3;
            $1_1 = $0_1 + $1_1 | 0;
            HEAP32[$1_1 + 4 >> 2] = HEAP32[$1_1 + 4 >> 2] | 1;
            break block44;
           }
           HEAP32[263917] = $2_1;
           $4_1 = $0_1 + $5_1 | 0;
           HEAP32[263919] = $4_1;
           HEAP32[$4_1 + 4 >> 2] = $2_1 | 1;
           HEAP32[$0_1 + $1_1 >> 2] = $2_1;
           HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
          }
          $3_1 = $0_1 + 8 | 0;
          break block;
         }
         HEAP32[$0_1 + 4 >> 2] = $4_1 + $7_1;
         $0_1 = HEAP32[263920];
         $1_1 = $0_1 + 15 & -8;
         $2_1 = $1_1 - 8 | 0;
         HEAP32[263920] = $2_1;
         $4_1 = $4_1 + HEAP32[263918] | 0;
         $1_1 = ($4_1 + ($0_1 - $1_1 | 0) | 0) + 8 | 0;
         HEAP32[263918] = $1_1;
         HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
         HEAP32[($0_1 + $4_1 | 0) + 4 >> 2] = 40;
         HEAP32[263923] = 2097152;
         break block42;
        }
        HEAP32[263920] = $0_1;
        $1_1 = HEAP32[263918] + $3_1 | 0;
        HEAP32[263918] = $1_1;
        HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
        break block40;
       }
       HEAP32[263919] = $0_1;
       $1_1 = HEAP32[263917] + $3_1 | 0;
       HEAP32[263917] = $1_1;
       HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[$0_1 + $1_1 >> 2] = $1_1;
       break block40;
      }
      HEAP32[263924] = $1_1;
      break block33;
     }
     $3_1 = $2_1 + 8 | 0;
     break block;
    }
    HEAP32[263848] = $6_1;
    HEAP32[263846] = $4_1;
    HEAP32[263845] = $1_1;
    HEAP32[263852] = 1055396;
    HEAP32[263854] = 1055404;
    HEAP32[263851] = 1055396;
    HEAP32[263856] = 1055412;
    HEAP32[263853] = 1055404;
    HEAP32[263858] = 1055420;
    HEAP32[263855] = 1055412;
    HEAP32[263860] = 1055428;
    HEAP32[263857] = 1055420;
    HEAP32[263862] = 1055436;
    HEAP32[263859] = 1055428;
    HEAP32[263864] = 1055444;
    HEAP32[263861] = 1055436;
    HEAP32[263866] = 1055452;
    HEAP32[263863] = 1055444;
    $0_1 = HEAP32[263927];
    HEAP32[263925] = $0_1 ? $0_1 : -1;
    HEAP32[263868] = 1055460;
    HEAP32[263865] = 1055452;
    HEAP32[263867] = 1055460;
    HEAP32[263870] = 1055468;
    HEAP32[263869] = 1055468;
    HEAP32[263872] = 1055476;
    HEAP32[263871] = 1055476;
    HEAP32[263874] = 1055484;
    HEAP32[263873] = 1055484;
    HEAP32[263876] = 1055492;
    HEAP32[263875] = 1055492;
    HEAP32[263878] = 1055500;
    HEAP32[263877] = 1055500;
    HEAP32[263880] = 1055508;
    HEAP32[263882] = 1055516;
    HEAP32[263879] = 1055508;
    HEAP32[263881] = 1055516;
    HEAP32[263884] = 1055524;
    HEAP32[263886] = 1055532;
    HEAP32[263883] = 1055524;
    HEAP32[263885] = 1055532;
    HEAP32[263888] = 1055540;
    HEAP32[263887] = 1055540;
    HEAP32[263890] = 1055548;
    HEAP32[263889] = 1055548;
    HEAP32[263892] = 1055556;
    HEAP32[263891] = 1055556;
    HEAP32[263894] = 1055564;
    HEAP32[263893] = 1055564;
    HEAP32[263896] = 1055572;
    HEAP32[263895] = 1055572;
    HEAP32[263898] = 1055580;
    HEAP32[263897] = 1055580;
    HEAP32[263900] = 1055588;
    HEAP32[263899] = 1055588;
    HEAP32[263902] = 1055596;
    HEAP32[263904] = 1055604;
    HEAP32[263901] = 1055596;
    HEAP32[263906] = 1055612;
    HEAP32[263903] = 1055604;
    HEAP32[263908] = 1055620;
    HEAP32[263905] = 1055612;
    HEAP32[263910] = 1055628;
    HEAP32[263907] = 1055620;
    HEAP32[263912] = 1055636;
    HEAP32[263909] = 1055628;
    HEAP32[263914] = 1055644;
    HEAP32[263911] = 1055636;
    $0_1 = $1_1 + 15 & -8;
    $2_1 = $0_1 - 8 | 0;
    HEAP32[263920] = $2_1;
    HEAP32[263913] = 1055644;
    $4_1 = $4_1 - 40 | 0;
    $0_1 = ($4_1 + ($1_1 - $0_1 | 0) | 0) + 8 | 0;
    HEAP32[263918] = $0_1;
    HEAP32[$2_1 + 4 >> 2] = $0_1 | 1;
    HEAP32[($1_1 + $4_1 | 0) + 4 >> 2] = 40;
    HEAP32[263923] = 2097152;
   }
   $3_1 = 0;
   $0_1 = HEAP32[263918];
   if ($0_1 >>> 0 <= $5_1 >>> 0) {
    break block
   }
   $1_1 = $0_1 - $5_1 | 0;
   HEAP32[263918] = $1_1;
   $0_1 = HEAP32[263920];
   $2_1 = $0_1 + $5_1 | 0;
   HEAP32[263920] = $2_1;
   HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
   HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
   $3_1 = $0_1 + 8 | 0;
  }
  global$0 = $9_1 + 16 | 0;
  return $3_1;
 }
 
 function $41($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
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
    if (($1_1 | 0) == HEAP32[263919]) {
     if ((HEAP32[$2_1 + 4 >> 2] & 3) != 3) {
      break block
     }
     HEAP32[263917] = $0_1;
     HEAP32[$2_1 + 4 >> 2] = HEAP32[$2_1 + 4 >> 2] & -2;
     HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
     HEAP32[$2_1 >> 2] = $0_1;
     return;
    }
    $42($1_1, $3_1);
   }
   block7 : {
    block8 : {
     block3 : {
      block6 : {
       block5 : {
        block2 : {
         $3_1 = HEAP32[$2_1 + 4 >> 2];
         block4 : {
          if (!($3_1 & 2)) {
           if (($2_1 | 0) == HEAP32[263920]) {
            break block2
           }
           if (($2_1 | 0) == HEAP32[263919]) {
            break block3
           }
           $4_1 = $2_1;
           $2_1 = $3_1 & -8;
           $42($4_1, $2_1);
           $0_1 = $0_1 + $2_1 | 0;
           HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
           HEAP32[$0_1 + $1_1 >> 2] = $0_1;
           if (HEAP32[263919] != ($1_1 | 0)) {
            break block4
           }
           HEAP32[263917] = $0_1;
           return;
          }
          HEAP32[$2_1 + 4 >> 2] = $3_1 & -2;
          HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
          HEAP32[$0_1 + $1_1 >> 2] = $0_1;
         }
         if ($0_1 >>> 0 < 256) {
          break block5
         }
         $44($1_1, $0_1);
         $1_1 = 0;
         $0_1 = HEAP32[263925] - 1 | 0;
         HEAP32[263925] = $0_1;
         if (!$0_1) {
          break block6
         }
         break block1;
        }
        HEAP32[263920] = $1_1;
        $0_1 = HEAP32[263918] + $0_1 | 0;
        HEAP32[263918] = $0_1;
        HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
        if (HEAP32[263919] == ($1_1 | 0)) {
         HEAP32[263917] = 0;
         HEAP32[263919] = 0;
        }
        $3_1 = HEAP32[263923];
        if ($3_1 >>> 0 >= $0_1 >>> 0) {
         break block1
        }
        $1_1 = HEAP32[263926];
        if ((-48 - $1_1 & -9) == 3) {
         break block1
        }
        $2_1 = HEAP32[263920];
        if (!$2_1) {
         break block1
        }
        $0_1 = 0;
        $4_1 = HEAP32[263918];
        if ($4_1 >>> 0 < 41) {
         break block7
        }
        if (!$1_1) {
         break block8
        }
        $1_1 = 1055380;
        while (1) {
         $5_1 = HEAP32[$1_1 >> 2];
         if ($2_1 >>> 0 >= $5_1 >>> 0 & $2_1 >>> 0 < HEAP32[$1_1 + 4 >> 2] + $5_1 >>> 0) {
          break block7
         }
         $1_1 = HEAP32[$1_1 + 8 >> 2];
         continue;
        };
       }
       $2_1 = HEAP32[263915];
       $3_1 = 1 << ($0_1 >>> 3);
       block9 : {
        if (!($2_1 & $3_1)) {
         HEAP32[263915] = $2_1 | $3_1;
         $0_1 = ($0_1 & 248) + 1055396 | 0;
         $2_1 = $0_1;
         break block9;
        }
        $0_1 = $0_1 & 248;
        $2_1 = $0_1 + 1055396 | 0;
        $0_1 = HEAP32[$0_1 + 1055404 >> 2];
       }
       HEAP32[$2_1 + 8 >> 2] = $1_1;
       HEAP32[$0_1 + 12 >> 2] = $1_1;
       HEAP32[$1_1 + 12 >> 2] = $2_1;
       HEAP32[$1_1 + 8 >> 2] = $0_1;
       return;
      }
      $0_1 = HEAP32[263847];
      if ($0_1) {
       while (1) {
        $1_1 = $1_1 + 1 | 0;
        $0_1 = HEAP32[$0_1 + 8 >> 2];
        if ($0_1) {
         continue
        }
        break;
       }
      }
      $0_1 = HEAP32[263927];
      HEAP32[263925] = $0_1 ? ($0_1 >>> 0 < $1_1 >>> 0 ? $1_1 : $0_1) : -1;
      return;
     }
     HEAP32[263919] = $1_1;
     $0_1 = HEAP32[263917] + $0_1 | 0;
     HEAP32[263917] = $0_1;
     HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
     HEAP32[$0_1 + $1_1 >> 2] = $0_1;
     return;
    }
    $91(1051652);
    wasm2js_trap();
   }
   $1_1 = HEAP32[263847];
   if ($1_1) {
    while (1) {
     $0_1 = $0_1 + 1 | 0;
     $1_1 = HEAP32[$1_1 + 8 >> 2];
     if ($1_1) {
      continue
     }
     break;
    }
   }
   $1_1 = HEAP32[263927];
   HEAP32[263925] = $1_1 ? ($0_1 >>> 0 > $1_1 >>> 0 ? $0_1 : $1_1) : -1;
   if ($3_1 >>> 0 >= $4_1 >>> 0) {
    break block1
   }
   HEAP32[263923] = -1;
  }
 }
 
 function $42($0_1, $1_1) {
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
       $1_1 = (HEAP32[$0_1 + 28 >> 2] << 2) + 1055252 | 0;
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
     (wasm2js_i32$0 = 1055660, wasm2js_i32$1 = HEAP32[263915] & __wasm_rotl_i32($1_1 >>> 3 | 0)), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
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
  (wasm2js_i32$0 = 1055664, wasm2js_i32$1 = HEAP32[263916] & __wasm_rotl_i32(HEAP32[$0_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
 }
 
 function $43($0_1, $1_1) {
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
     if (($0_1 | 0) == HEAP32[263919]) {
      if ((HEAP32[$2_1 + 4 >> 2] & 3) != 3) {
       break block
      }
      HEAP32[263917] = $1_1;
      HEAP32[$2_1 + 4 >> 2] = HEAP32[$2_1 + 4 >> 2] & -2;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      HEAP32[$2_1 >> 2] = $1_1;
      return;
     }
     $42($0_1, $3_1);
    }
    block2 : {
     $3_1 = HEAP32[$2_1 + 4 >> 2];
     block4 : {
      if (!($3_1 & 2)) {
       if (($2_1 | 0) == HEAP32[263920]) {
        break block2
       }
       if (($2_1 | 0) == HEAP32[263919]) {
        break block3
       }
       $4_1 = $2_1;
       $2_1 = $3_1 & -8;
       $42($4_1, $2_1);
       $1_1 = $1_1 + $2_1 | 0;
       HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[$0_1 + $1_1 >> 2] = $1_1;
       if (HEAP32[263919] != ($0_1 | 0)) {
        break block4
       }
       HEAP32[263917] = $1_1;
       return;
      }
      HEAP32[$2_1 + 4 >> 2] = $3_1 & -2;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      HEAP32[$0_1 + $1_1 >> 2] = $1_1;
     }
     if ($1_1 >>> 0 >= 256) {
      $44($0_1, $1_1);
      return;
     }
     $2_1 = HEAP32[263915];
     $3_1 = 1 << ($1_1 >>> 3);
     block5 : {
      if (!($2_1 & $3_1)) {
       HEAP32[263915] = $2_1 | $3_1;
       $1_1 = ($1_1 & 248) + 1055396 | 0;
       $2_1 = $1_1;
       break block5;
      }
      $1_1 = $1_1 & 248;
      $2_1 = $1_1 + 1055396 | 0;
      $1_1 = HEAP32[$1_1 + 1055404 >> 2];
     }
     HEAP32[$2_1 + 8 >> 2] = $0_1;
     HEAP32[$1_1 + 12 >> 2] = $0_1;
     HEAP32[$0_1 + 12 >> 2] = $2_1;
     HEAP32[$0_1 + 8 >> 2] = $1_1;
     return;
    }
    HEAP32[263920] = $0_1;
    $1_1 = HEAP32[263918] + $1_1 | 0;
    HEAP32[263918] = $1_1;
    HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
    if (HEAP32[263919] != ($0_1 | 0)) {
     break block1
    }
    HEAP32[263917] = 0;
    HEAP32[263919] = 0;
   }
   return;
  }
  HEAP32[263919] = $0_1;
  $1_1 = HEAP32[263917] + $1_1 | 0;
  HEAP32[263917] = $1_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
  HEAP32[$0_1 + $1_1 >> 2] = $1_1;
 }
 
 function $44($0_1, $1_1) {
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
  $3_1 = ($0_1 << 2) + 1055252 | 0;
  $4_1 = 1 << $0_1;
  if (!($4_1 & HEAP32[263916])) {
   HEAP32[$3_1 >> 2] = $2_1;
   HEAP32[$2_1 + 24 >> 2] = $3_1;
   HEAP32[$2_1 + 12 >> 2] = $2_1;
   HEAP32[$2_1 + 8 >> 2] = $2_1;
   HEAP32[263916] = $4_1 | HEAP32[263916];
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
 
 function $45() {
  var $0_1 = 0;
  $0_1 = global$0 - 16 | 0;
  global$0 = $0_1;
  HEAP32[$0_1 >> 2] = $0_1 + 15;
  HEAP32[$0_1 + 4 >> 2] = 11;
  $74(1048990, $0_1, 1050020);
  wasm2js_trap();
 }
 
 function $46($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0;
  $0_1 = global$0 - 16 | 0;
  global$0 = $0_1;
  $3_1 = FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1051728, 11) | 0;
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
     $3_1 = FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1052257, 2) | 0;
     break block;
    }
    $3_1 = FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1052184, 1) | 0;
   }
   $1_1 = $3_1;
   HEAP8[$2_1 + 4 | 0] = $1_1;
  }
  global$0 = $0_1 + 16 | 0;
  return $1_1 & 1;
 }
 
 function $47($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $1_1 = HEAP32[262880];
  HEAP32[$0_1 + 8 >> 2] = 0 | HEAP32[262879];
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $1_1 = HEAP32[262878];
  HEAP32[$0_1 >> 2] = HEAP32[262877];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
 }
 
 function $48($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $1_1 = HEAP32[262876];
  HEAP32[$0_1 + 8 >> 2] = 0 | HEAP32[262875];
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $1_1 = HEAP32[262874];
  HEAP32[$0_1 >> 2] = HEAP32[262873];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
 }
 
 function $49($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  if (HEAP32[$0_1 >> 2] != -1) {
   return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], HEAP32[$0_1 + 4 >> 2], HEAP32[$0_1 + 8 >> 2]) | 0
  }
  $0_1 = HEAP32[HEAP32[$0_1 + 12 >> 2] >> 2];
  return $73(HEAP32[$1_1 >> 2], HEAP32[$1_1 + 4 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $50($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP32[$0_1 + 4 >> 2] = 1051712;
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $51($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0;
  $2_1 = $0_1;
  $0_1 = HEAP32[$1_1 + 4 >> 2];
  HEAP32[$2_1 >> 2] = HEAP32[$1_1 >> 2];
  HEAP32[$2_1 + 4 >> 2] = $0_1;
 }
 
 function $52($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0;
  $2_1 = HEAP32[$1_1 + 4 >> 2];
  $3_1 = HEAP32[$1_1 >> 2];
  $1_1 = $38(8, 4);
  if (!$1_1) {
   $62(4, 8);
   wasm2js_trap();
  }
  HEAP32[$1_1 + 4 >> 2] = $2_1;
  HEAP32[$1_1 >> 2] = $3_1;
  HEAP32[$0_1 + 4 >> 2] = 1051712;
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $53($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $54($0_1, $1_1) {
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
   $35($0_1, $5_1, $3_1)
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
 
 function $55($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0;
  $3_1 = HEAP32[$0_1 + 8 >> 2];
  block1 : {
   block : {
    if (HEAP32[$0_1 >> 2] - $3_1 >>> 0 < $2_1 >>> 0) {
     $35($0_1, $3_1, $2_1);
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
 
 function $56($0_1, $1_1) {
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
   $73($2_1 + 20 | 0, 1051412, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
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
  HEAP32[$0_1 + 4 >> 2] = 1051740;
  HEAP32[$0_1 >> 2] = $1_1;
  global$0 = $2_1 + 32 | 0;
 }
 
 function $57($0_1, $1_1) {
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
   $73($2_1 + 16 | 0, 1051412, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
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
  $1_1 = $38(12, 4);
  if (!$1_1) {
   $62(4, 12);
   wasm2js_trap();
  }
  HEAP32[$1_1 + 8 >> 2] = HEAP32[$2_1 + 24 >> 2];
  $4_1 = HEAP32[$2_1 + 20 >> 2];
  HEAP32[$1_1 >> 2] = HEAP32[$2_1 + 16 >> 2];
  HEAP32[$1_1 + 4 >> 2] = $4_1;
  HEAP32[$0_1 + 4 >> 2] = 1051740;
  HEAP32[$0_1 >> 2] = $1_1;
  global$0 = $2_1 + 32 | 0;
 }
 
 function $58($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP32[$0_1 >> 2] = 0;
 }
 
 function $59($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $73($0_1, 1051412, $1_1, $2_1) | 0;
 }
 
 function $60($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $1_1 = $1_1 + $2_1 | 0;
  if ($1_1 >>> 0 < $2_1 >>> 0) {
   $61(0, 0);
   wasm2js_trap();
  }
  $5_1 = HEAP32[$0_1 + 4 >> 2];
  $6_1 = $3_1 + 4 | 0;
  $2_1 = HEAP32[$0_1 >> 2];
  $4_1 = $2_1 << 1;
  $1_1 = $1_1 >>> 0 < $4_1 >>> 0 ? $4_1 : $1_1;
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
       $2_1 = $34($5_1, $2_1, 1, $1_1);
       break block1;
      }
      if (!$1_1) {
       $2_1 = 1;
       break block2;
      }
      $2_1 = $38($1_1, 1);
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
   $61(HEAP32[$3_1 + 8 >> 2], HEAP32[$3_1 + 12 >> 2]);
   wasm2js_trap();
  }
  $1_1 = HEAP32[$3_1 + 8 >> 2];
  HEAP32[$0_1 >> 2] = $4_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $3_1 + 16 | 0;
 }
 
 function $61($0_1, $1_1) {
  if ($0_1) {
   $62($0_1, $1_1);
   wasm2js_trap();
  }
  $74(1051812, 35, 1051832);
  wasm2js_trap();
 }
 
 function $62($0_1, $1_1) {
  var $2_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 + 12 >> 2] = $1_1;
  HEAP32[$2_1 + 8 >> 2] = $0_1;
  $0_1 = $2_1 + 8 | 0;
  $1_1 = HEAP32[$0_1 >> 2];
  $2_1 = HEAP32[$0_1 + 4 >> 2];
  $0_1 = HEAP32[263938];
  FUNCTION_TABLE[($0_1 ? $0_1 : 10) | 0]($1_1, $2_1);
  wasm2js_trap();
 }
 
 function $63($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1051992, 5) | 0;
 }
 
 function $64($0_1, $1_1) {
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
   $60($0_1, $5_1, $3_1)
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
 
 function $65($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0;
  $3_1 = HEAP32[$0_1 + 8 >> 2];
  block1 : {
   block : {
    if (HEAP32[$0_1 >> 2] - $3_1 >>> 0 < $2_1 >>> 0) {
     $60($0_1, $3_1, $2_1);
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
 
 function $66($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $73($0_1, 1051848, $1_1, $2_1) | 0;
 }
 
 function $67($0_1, $1_1, $2_1) {
  $74($0_1, $1_1 << 1 | 1, $2_1);
  wasm2js_trap();
 }
 
 function $68($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
  var $6_1 = 0;
  block : {
   if ($2_1) {
    if (HEAPU8[$1_1 | 0] <= 48) {
     break block
    }
    HEAP16[$5_1 >> 1] = 2;
    block3 : {
     block4 : {
      block1 : {
       block2 : {
        $6_1 = $3_1 << 16 >> 16;
        if (($6_1 | 0) > 0) {
         HEAP32[$5_1 + 4 >> 2] = $1_1;
         $3_1 = $3_1 & 65535;
         if ($3_1 >>> 0 < $2_1 >>> 0) {
          break block1
         }
         HEAP16[$5_1 + 12 >> 1] = 0;
         HEAP32[$5_1 + 8 >> 2] = $2_1;
         HEAP32[$5_1 + 16 >> 2] = $3_1 - $2_1;
         if ($4_1) {
          break block2
         }
         $1_1 = 2;
         break block3;
        }
        HEAP32[$5_1 + 32 >> 2] = $2_1;
        HEAP32[$5_1 + 28 >> 2] = $1_1;
        HEAP16[$5_1 + 24 >> 1] = 2;
        HEAP16[$5_1 + 12 >> 1] = 0;
        HEAP32[$5_1 + 8 >> 2] = 2;
        HEAP32[$5_1 + 4 >> 2] = 1052120;
        $3_1 = 0 - $6_1 | 0;
        HEAP32[$5_1 + 16 >> 2] = $3_1;
        $1_1 = 3;
        if ($2_1 >>> 0 >= $4_1 >>> 0) {
         break block3
        }
        $2_1 = $4_1 - $2_1 | 0;
        if ($2_1 >>> 0 <= $3_1 >>> 0) {
         break block3
        }
        $4_1 = $2_1 + $6_1 | 0;
        break block4;
       }
       HEAP32[$5_1 + 32 >> 2] = 1;
       HEAP32[$5_1 + 28 >> 2] = 1052580;
       HEAP16[$5_1 + 24 >> 1] = 2;
       break block4;
      }
      HEAP16[$5_1 + 24 >> 1] = 2;
      HEAP32[$5_1 + 20 >> 2] = 1;
      HEAP32[$5_1 + 16 >> 2] = 1052580;
      HEAP16[$5_1 + 12 >> 1] = 2;
      HEAP32[$5_1 + 8 >> 2] = $3_1;
      $2_1 = $2_1 - $3_1 | 0;
      HEAP32[$5_1 + 32 >> 2] = $2_1;
      HEAP32[$5_1 + 28 >> 2] = $1_1 + $3_1;
      if ($2_1 >>> 0 >= $4_1 >>> 0) {
       $1_1 = 3;
       break block3;
      }
      $4_1 = $4_1 - $2_1 | 0;
     }
     HEAP32[$5_1 + 40 >> 2] = $4_1;
     HEAP16[$5_1 + 36 >> 1] = 0;
     $1_1 = 4;
    }
    HEAP32[$0_1 + 4 >> 2] = $1_1;
    HEAP32[$0_1 >> 2] = $5_1;
    return;
   }
   $67(1052606, 33, 1052640);
   wasm2js_trap();
  }
  $67(1052656, 31, 1052688);
  wasm2js_trap();
 }
 
 function $69($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0;
  $5_1 = global$0 - 16 | 0;
  global$0 = $5_1;
  $7_1 = HEAPU16[$0_1 + 12 >> 1];
  block : {
   if (!$7_1) {
    $3_1 = $82(HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2], $1_1);
    break block;
   }
   $6_1 = HEAP32[$1_1 + 12 >> 2];
   HEAP32[$5_1 + 12 >> 2] = $6_1;
   $3_1 = HEAP32[$1_1 + 8 >> 2];
   HEAP32[$5_1 + 8 >> 2] = $3_1;
   $4_1 = HEAP32[$1_1 + 4 >> 2];
   HEAP32[$5_1 + 4 >> 2] = $4_1;
   $2_1 = HEAP32[$1_1 >> 2];
   HEAP32[$5_1 >> 2] = $2_1;
   $11_1 = HEAP32[$0_1 + 12 >> 2];
   block1 : {
    $10_1 = HEAP32[$0_1 + 8 >> 2];
    $1_1 = $10_1;
    if ($1_1 & 16777216) {
     if (FUNCTION_TABLE[HEAP32[HEAP32[$0_1 + 4 >> 2] + 12 >> 2]](HEAP32[$0_1 >> 2], $2_1, $4_1) | 0) {
      break block1
     }
     $1_1 = $1_1 & -1612709888 | 536870960;
     HEAP32[$0_1 + 8 >> 2] = $1_1;
     HEAP32[$5_1 >> 2] = 1;
     HEAP32[$5_1 + 4 >> 2] = 0;
     $2_1 = $7_1 - ($4_1 & 65535) | 0;
     $7_1 = $2_1 >>> 0 <= $7_1 >>> 0 ? $2_1 : 0;
     $4_1 = 0;
    }
    if ($6_1) {
     while (1) {
      block5 : {
       block6 : {
        block3 : {
         switch (HEAPU16[$3_1 >> 1] - 1 | 0) {
         default:
          $2_1 = HEAP32[$3_1 + 4 >> 2];
          break block5;
         case 0:
          $2_1 = HEAPU16[$3_1 + 2 >> 1];
          if ($2_1) {
           break block6
          }
          $2_1 = 1;
          break block5;
         case 1:
          break block3;
         };
        }
        $2_1 = HEAP32[$3_1 + 8 >> 2];
        break block5;
       }
       $2_1 = (($2_1 + 393206 & $2_1 + 524188 ^ $2_1 + 916504 & $2_1 + 514288) >>> 17 | 0) + 1 | 0;
      }
      $2_1 = $2_1 + $4_1 | 0;
      $4_1 = $2_1 >>> 0 < $4_1 >>> 0 ? -1 : $2_1;
      $3_1 = $3_1 + 12 | 0;
      $6_1 = $6_1 - 1 | 0;
      if ($6_1) {
       continue
      }
      break;
     }
    }
    block7 : {
     if (($7_1 & 65535) >>> 0 <= $4_1 >>> 0) {
      $3_1 = $82(HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2], $5_1);
      break block7;
     }
     $2_1 = $7_1 - $4_1 | 0;
     $4_1 = 0;
     block10 : {
      block9 : {
       switch (($1_1 >>> 29 & 3) - 1 | 0) {
       case 0:
       case 2:
        $4_1 = $2_1;
        break block10;
       case 1:
        break block9;
       default:
        break block10;
       };
      }
      $4_1 = ($2_1 & 65534) >>> 1 | 0;
     }
     $7_1 = $1_1 & 2097151;
     $8_1 = HEAP32[$0_1 + 4 >> 2];
     $9_1 = HEAP32[$0_1 >> 2];
     $6_1 = $4_1 & 65535;
     if ($6_1) {
      $1_1 = HEAP32[$8_1 + 16 >> 2];
      $3_1 = 0;
      while (1) {
       if (FUNCTION_TABLE[$1_1 | 0]($9_1, $7_1) | 0) {
        break block1
       }
       $3_1 = $3_1 + 1 | 0;
       if ($6_1 >>> 0 > ($3_1 & 65535) >>> 0) {
        continue
       }
       break;
      };
     }
     if ($82($9_1, $8_1, $5_1)) {
      break block1
     }
     $3_1 = 0;
     if (($2_1 & 65535) == ($4_1 & 65535)) {
      break block7
     }
     $6_1 = HEAP32[$8_1 + 16 >> 2];
     $1_1 = 0;
     $2_1 = $2_1 - $4_1 & 65535;
     while (1) {
      $3_1 = FUNCTION_TABLE[$6_1 | 0]($9_1, $7_1) | 0;
      if ($3_1) {
       break block7
      }
      $1_1 = $1_1 + 1 | 0;
      if ($2_1 >>> 0 > ($1_1 & 65535) >>> 0) {
       continue
      }
      break;
     };
    }
    HEAP32[$0_1 + 8 >> 2] = $10_1;
    HEAP32[$0_1 + 12 >> 2] = $11_1;
    break block;
   }
   $3_1 = 1;
  }
  global$0 = $5_1 + 16 | 0;
  return $3_1;
 }
 
 function $70($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = 0, $21_1 = 0, $22_1 = 0, $23_1 = 0, $24_1 = 0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28_1 = 0, $29_1 = 0, $30_1 = 0, $31_1 = 0, $32_1 = 0, $33_1 = 0, $34_1 = 0, $35_1 = 0, $36_1 = 0, $37_1 = 0, $38_1 = 0, $39_1 = 0, $40_1 = 0;
  $14_1 = global$0 - 80 | 0;
  global$0 = $14_1;
  block5 : {
   $4_1 = HEAP32[$1_1 + 4 >> 2];
   $6_1 = $4_1;
   block7 : {
    block6 : {
     block4 : {
      block3 : {
       block2 : {
        block1 : {
         block : {
          $7_1 = HEAP32[$1_1 >> 2];
          if ($4_1 | $7_1) {
           $4_1 = HEAP32[$1_1 + 12 >> 2];
           $12_1 = $4_1;
           $5_1 = HEAP32[$1_1 + 8 >> 2];
           if (!($4_1 | $5_1)) {
            break block
           }
           $4_1 = HEAP32[$1_1 + 16 >> 2];
           $3_1 = HEAP32[$1_1 + 20 >> 2];
           if (!($4_1 | $3_1)) {
            break block1
           }
           $9_1 = $3_1;
           $3_1 = $3_1 + $6_1 | 0;
           $10_1 = $4_1;
           $4_1 = $4_1 + $7_1 | 0;
           $3_1 = $10_1 >>> 0 > $4_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
           $8_1 = $4_1;
           $4_1 = $3_1;
           if (($3_1 | 0) == ($9_1 | 0) & $8_1 >>> 0 < $10_1 >>> 0 | $3_1 >>> 0 < $9_1 >>> 0) {
            break block2
           }
           $13_1 = $5_1 >>> 0 > $7_1 >>> 0;
           if ($13_1 & ($6_1 | 0) == ($12_1 | 0) | $6_1 >>> 0 < $12_1 >>> 0) {
            break block3
           }
           if (($3_1 | 0) == 536870912 | $3_1 >>> 0 > 536870912) {
            break block4
           }
           $17_1 = HEAPU16[$1_1 + 24 >> 1];
           HEAP16[$14_1 + 64 >> 1] = $17_1;
           $9_1 = $7_1 - $5_1 | 0;
           $1_1 = $6_1 - ($12_1 + $13_1 | 0) | 0;
           $15_1 = $1_1;
           HEAP32[$14_1 + 56 >> 2] = $9_1;
           HEAP32[$14_1 + 60 >> 2] = $1_1;
           $12_1 = $9_1;
           $3_1 = Math_clz32($3_1);
           $10_1 = ($3_1 | 0) == 32 ? Math_clz32($8_1) + 32 | 0 : $3_1;
           $3_1 = $10_1;
           $5_1 = $3_1 & 31;
           if (($3_1 & 63) >>> 0 >= 32) {
            $3_1 = $9_1 << $5_1;
            $12_1 = 0;
           } else {
            $3_1 = (1 << $5_1) - 1 & $12_1 >>> 32 - $5_1 | $1_1 << $5_1;
            $12_1 = $12_1 << $5_1;
           }
           $5_1 = $3_1;
           $16_1 = $12_1;
           $1_1 = $10_1 & 31;
           if (($10_1 & 63) >>> 0 >= 32) {
            $3_1 = 0;
            $1_1 = $5_1 >>> $1_1 | 0;
           } else {
            $3_1 = $5_1 >>> $1_1 | 0;
            $1_1 = ((1 << $1_1) - 1 & $5_1) << 32 - $1_1 | $16_1 >>> $1_1;
           }
           HEAP32[$14_1 + 72 >> 2] = $1_1;
           HEAP32[$14_1 + 76 >> 2] = $3_1;
           if (($1_1 | 0) != ($9_1 | 0) | ($3_1 | 0) != ($15_1 | 0)) {
            break block5
           }
           HEAP16[$14_1 + 64 >> 1] = $17_1;
           HEAP32[$14_1 + 56 >> 2] = $7_1;
           HEAP32[$14_1 + 60 >> 2] = $6_1;
           $9_1 = $7_1;
           $1_1 = $10_1 & 31;
           if (($10_1 & 63) >>> 0 >= 32) {
            $3_1 = $7_1 << $1_1;
            $15_1 = 0;
           } else {
            $3_1 = (1 << $1_1) - 1 & $9_1 >>> 32 - $1_1 | $6_1 << $1_1;
            $15_1 = $9_1 << $1_1;
           }
           $9_1 = $3_1;
           $16_1 = $15_1;
           $1_1 = $10_1 & 31;
           if (($10_1 & 63) >>> 0 >= 32) {
            $3_1 = 0;
            $1_1 = $9_1 >>> $1_1 | 0;
           } else {
            $3_1 = $9_1 >>> $1_1 | 0;
            $1_1 = ((1 << $1_1) - 1 & $9_1) << 32 - $1_1 | $16_1 >>> $1_1;
           }
           HEAP32[$14_1 + 72 >> 2] = $1_1;
           HEAP32[$14_1 + 76 >> 2] = $3_1;
           if (($1_1 | 0) != ($7_1 | 0) | ($3_1 | 0) != ($6_1 | 0)) {
            break block5
           }
           $22_1 = $17_1 - $10_1 | 0;
           $1_1 = (Math_imul(-96 - $22_1 << 16 >> 16, 80) + 86960 | 0) / 2126 | 0;
           if ($1_1 >>> 0 <= 80) {
            $17_1 = $1_1 << 4;
            $7_1 = $17_1;
            $1_1 = HEAP32[$7_1 + 1052760 >> 2];
            $7_1 = HEAP32[$7_1 + 1052764 >> 2];
            $16_1 = $7_1;
            $11_1 = $14_1 + 32 | 0;
            $16_1 = $7_1;
            $6_1 = $8_1;
            $7_1 = $10_1 & 31;
            if (($10_1 & 63) >>> 0 >= 32) {
             $3_1 = $6_1 << $7_1;
             $4_1 = 0;
            } else {
             $3_1 = (1 << $7_1) - 1 & $6_1 >>> 32 - $7_1 | $4_1 << $7_1;
             $4_1 = $6_1 << $7_1;
            }
            $98($11_1, $1_1, $16_1, $4_1, $3_1);
            $98($14_1 + 16 | 0, $1_1, $16_1, $12_1, $5_1);
            $98($14_1, $1_1, $16_1, $15_1, $9_1);
            $1_1 = 0 - ($22_1 + HEAPU16[$17_1 + 1052768 >> 1] | 0) | 0;
            $4_1 = $1_1 & 31;
            if (($1_1 & 63) >>> 0 >= 32) {
             $3_1 = 1 << $4_1;
             $9_1 = 0;
            } else {
             $9_1 = 1 << $4_1;
             $3_1 = $9_1 - 1 & 1 >>> 32 - $4_1;
            }
            $11_1 = $9_1;
            $23_1 = $11_1 - 1 | 0;
            $13_1 = $3_1;
            $32_1 = $3_1 - !$11_1 | 0;
            $3_1 = HEAP32[$14_1 + 20 >> 2] >> 31;
            $27_1 = $3_1;
            $27_1 = $3_1;
            $33_1 = HEAP32[$14_1 + 4 >> 2] >>> 31 | 0;
            $16_1 = HEAP32[$14_1 + 8 >> 2];
            $36_1 = HEAP32[$14_1 + 12 >> 2];
            $7_1 = HEAPU16[$17_1 + 1052770 >> 1];
            $18_1 = $1_1 & 63;
            $24_1 = HEAP32[$14_1 + 24 >> 2];
            $37_1 = HEAP32[$14_1 + 28 >> 2];
            $4_1 = HEAP32[$14_1 + 44 >> 2];
            $40_1 = $4_1;
            $34_1 = HEAP32[$14_1 + 40 >> 2];
            $35_1 = HEAP32[$14_1 + 36 >> 2] >>> 31 | 0;
            $6_1 = $35_1;
            $19_1 = $34_1 + $6_1 | 0;
            $3_1 = 0 + $4_1 | 0;
            $3_1 = $6_1 >>> 0 > $19_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
            $15_1 = $3_1;
            $10_1 = $19_1 + 1 | 0;
            $3_1 = $10_1 ? $3_1 : $3_1 + 1 | 0;
            $25_1 = $3_1;
            $6_1 = $10_1;
            $4_1 = $1_1 & 31;
            if (($1_1 & 63) >>> 0 >= 32) {
             $8_1 = $3_1 >>> $4_1 | 0
            } else {
             $8_1 = ((1 << $4_1) - 1 & $3_1) << 32 - $4_1 | $6_1 >>> $4_1
            }
            if ($8_1 >>> 0 >= 1e4) {
             if ($8_1 >>> 0 < 1e6) {
              break block6
             }
             if ($8_1 >>> 0 >= 1e8) {
              $1_1 = $8_1 >>> 0 < 1e9;
              $20_1 = $1_1 ? 8 : 9;
              $1_1 = $1_1 ? 1e8 : 1e9;
              break block7;
             }
             $1_1 = $8_1 >>> 0 < 1e7;
             $20_1 = $1_1 ? 6 : 7;
             $1_1 = $1_1 ? 1e6 : 1e7;
             break block7;
            }
            if ($8_1 >>> 0 >= 100) {
             $1_1 = $8_1 >>> 0 < 1e3;
             $20_1 = $1_1 ? 2 : 3;
             $1_1 = $1_1 ? 100 : 1e3;
             break block7;
            }
            $20_1 = $8_1 >>> 0 > 9;
            $1_1 = $20_1 ? 10 : 1;
            break block7;
           }
           $76($1_1, 81, 1054168);
           wasm2js_trap();
          }
          $67(1054056, 28, 1054232);
          wasm2js_trap();
         }
         $67(1054248, 29, 1054280);
         wasm2js_trap();
        }
        $67(1054296, 28, 1054324);
        wasm2js_trap();
       }
       $67(1054540, 54, 1054596);
       wasm2js_trap();
      }
      $67(1054468, 55, 1054524);
      wasm2js_trap();
     }
     $67(1054356, 45, 1054404);
     wasm2js_trap();
    }
    $1_1 = $8_1 >>> 0 < 1e5;
    $20_1 = $1_1 ? 4 : 5;
    $1_1 = $1_1 ? 1e4 : 1e5;
   }
   $6_1 = $10_1 & $23_1;
   $12_1 = $25_1 & $32_1;
   $3_1 = $36_1;
   $21_1 = $16_1 + $33_1 | 0;
   $29_1 = $21_1 >>> 0 < $16_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
   $4_1 = ($8_1 >>> 0) % ($1_1 >>> 0) | 0;
   $38_1 = ($20_1 - $7_1 | 0) + 1 | 0;
   $3_1 = $25_1 + ($27_1 - (($24_1 >>> 0 > $27_1 >>> 0) + $37_1 | 0) | 0) | 0;
   $7_1 = $10_1 + ($27_1 - $24_1 | 0) | 0;
   $3_1 = $7_1 >>> 0 < $10_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
   $17_1 = $7_1 + 1 | 0;
   $3_1 = $17_1 ? $3_1 : $3_1 + 1 | 0;
   $9_1 = $17_1 & $23_1;
   $22_1 = $3_1;
   $5_1 = $32_1 & $3_1;
   block20 : {
    block21 : {
     block15 : {
      block13 : {
       block18 : {
        block16 : {
         block9 : {
          block11 : {
           block8 : {
            block10 : {
             while (1) {
              $39_1 = $2_1 + $26_1 | 0;
              $31_1 = (($8_1 >>> 0) / ($1_1 >>> 0) | 0) + 48 | 0;
              HEAP8[$39_1 | 0] = $31_1;
              $8_1 = $4_1;
              $4_1 = $18_1 & 31;
              if (($18_1 & 63) >>> 0 >= 32) {
               $3_1 = $8_1 << $4_1;
               $28_1 = 0;
              } else {
               $3_1 = (1 << $4_1) - 1 & $8_1 >>> 32 - $4_1;
               $28_1 = $8_1 << $4_1;
              }
              $7_1 = $6_1 + $28_1 | 0;
              $30_1 = $3_1;
              $3_1 = $12_1 + $3_1 | 0;
              $4_1 = $6_1 >>> 0 > $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
              if (($4_1 | 0) == ($22_1 | 0) & $7_1 >>> 0 < $17_1 >>> 0 | $4_1 >>> 0 < $22_1 >>> 0) {
               break block8
              }
              if (($20_1 | 0) == ($26_1 | 0)) {
               $1_1 = $26_1 + 1 | 0;
               if ($1_1 >>> 0 >= 17) {
                break block9
               }
               $24_1 = 1;
               $19_1 = 0;
               break block10;
              }
              if ($1_1 >>> 0 >= 10) {
               $1_1 = ($1_1 >>> 0) / 10 | 0;
               $4_1 = ($8_1 >>> 0) % ($1_1 >>> 0) | 0;
               $26_1 = $26_1 + 1 | 0;
               if (($26_1 | 0) == 17) {
                break block11
               }
               continue;
              }
              break;
             };
             $91(1054420);
             wasm2js_trap();
            }
            while (1) {
             block12 : {
              $4_1 = __wasm_i64_mul($6_1, $12_1, 10, 0);
              $8_1 = i64toi32_i32$HIGH_BITS;
              $7_1 = $8_1;
              $6_1 = $4_1;
              $3_1 = $4_1;
              $4_1 = $18_1 & 31;
              $27_1 = $1_1 + $2_1 | 0;
              if (($18_1 & 63) >>> 0 >= 32) {
               $3_1 = $7_1 >>> $4_1 | 0
              } else {
               $3_1 = ((1 << $4_1) - 1 & $7_1) << 32 - $4_1 | $3_1 >>> $4_1
              }
              $26_1 = $3_1 + 48 | 0;
              HEAP8[$27_1 | 0] = $26_1;
              $4_1 = __wasm_i64_mul($24_1, $19_1, 10, 0);
              $7_1 = i64toi32_i32$HIGH_BITS;
              $16_1 = __wasm_i64_mul($9_1, $5_1, 10, 0);
              $30_1 = i64toi32_i32$HIGH_BITS;
              $3_1 = $30_1;
              $12_1 = $8_1 & $32_1;
              $8_1 = $12_1;
              $6_1 = $6_1 & $23_1;
              if (($3_1 | 0) == ($8_1 | 0) & $6_1 >>> 0 < $16_1 >>> 0 | $3_1 >>> 0 > $8_1 >>> 0) {
               break block12
              }
              $9_1 = $16_1;
              $5_1 = $3_1;
              $24_1 = $4_1;
              $19_1 = $7_1;
              $1_1 = $1_1 + 1 | 0;
              if ($1_1 >>> 0 < 17) {
               continue
              }
              break block9;
             }
             break;
            };
            $23_1 = $30_1 - (($6_1 >>> 0 > $16_1 >>> 0) + $12_1 | 0) | 0;
            $8_1 = $23_1;
            $18_1 = $16_1 - $6_1 | 0;
            $8_1 = ($13_1 | 0) == ($8_1 | 0) & $11_1 >>> 0 > $18_1 >>> 0 | $8_1 >>> 0 < $13_1 >>> 0;
            $10_1 = __wasm_i64_mul($4_1, $7_1, $10_1 - $21_1 | 0, $25_1 - (($10_1 >>> 0 < $21_1 >>> 0) + $29_1 | 0) | 0);
            $21_1 = i64toi32_i32$HIGH_BITS;
            $3_1 = $7_1 + $21_1 | 0;
            $17_1 = $4_1 + $10_1 | 0;
            $15_1 = $17_1 >>> 0 < $4_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
            $22_1 = $10_1 - $4_1 | 0;
            $25_1 = $21_1 - (($4_1 >>> 0 > $10_1 >>> 0) + $7_1 | 0) | 0;
            $4_1 = $25_1;
            if (($4_1 | 0) == ($12_1 | 0) & $6_1 >>> 0 >= $22_1 >>> 0 | $4_1 >>> 0 < $12_1 >>> 0) {
             break block13
            }
            if (($13_1 | 0) == ($23_1 | 0) & $11_1 >>> 0 > $18_1 >>> 0 | $13_1 >>> 0 > $23_1 >>> 0) {
             break block13
            }
            $21_1 = $11_1 - $22_1 | 0;
            $23_1 = $13_1 - (($11_1 >>> 0 < $22_1 >>> 0) + $4_1 | 0) | 0;
            $10_1 = 0 - $6_1 | 0;
            $18_1 = 0 - ((($6_1 | 0) != 0) + $12_1 | 0) | 0;
            $7_1 = __wasm_i64_mul($9_1, $5_1, 10, 0);
            $9_1 = $7_1 - $11_1 | 0;
            $29_1 = i64toi32_i32$HIGH_BITS - (($7_1 >>> 0 < $11_1 >>> 0) + $13_1 | 0) | 0;
            while (1) {
             $3_1 = $12_1 + $13_1 | 0;
             block14 : {
              $7_1 = $6_1 + $11_1 | 0;
              $4_1 = $7_1 >>> 0 < $11_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
              if (($25_1 | 0) == ($4_1 | 0) & $7_1 >>> 0 < $22_1 >>> 0 | $4_1 >>> 0 < $25_1 >>> 0) {
               break block14
              }
              $3_1 = $18_1 + $25_1 | 0;
              $5_1 = $10_1 + $22_1 | 0;
              $3_1 = $5_1 >>> 0 < $10_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
              $8_1 = $5_1;
              $5_1 = $3_1;
              $3_1 = $12_1 + $23_1 | 0;
              $20_1 = $6_1 + $21_1 | 0;
              $3_1 = $20_1 >>> 0 < $21_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
              if (($3_1 | 0) == ($5_1 | 0) & $8_1 >>> 0 >= $20_1 >>> 0 | $3_1 >>> 0 < $5_1 >>> 0) {
               break block14
              }
              $8_1 = 0;
              break block13;
             }
             $26_1 = $26_1 - 1 | 0;
             HEAP8[$27_1 | 0] = $26_1;
             $3_1 = $18_1 + $29_1 | 0;
             $5_1 = $9_1 + $10_1 | 0;
             $3_1 = $5_1 >>> 0 < $10_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
             $8_1 = ($13_1 | 0) == ($3_1 | 0) & $5_1 >>> 0 < $11_1 >>> 0 | $3_1 >>> 0 < $13_1 >>> 0;
             if (($4_1 | 0) == ($25_1 | 0) & $7_1 >>> 0 >= $22_1 >>> 0 | $4_1 >>> 0 > $25_1 >>> 0) {
              break block15
             }
             $6_1 = $10_1;
             $10_1 = $6_1 - $11_1 | 0;
             $18_1 = $18_1 - (($6_1 >>> 0 < $11_1 >>> 0) + $13_1 | 0) | 0;
             $6_1 = $7_1;
             $12_1 = $4_1;
             if (($3_1 | 0) == ($13_1 | 0) & $5_1 >>> 0 >= $11_1 >>> 0 | $3_1 >>> 0 > $13_1 >>> 0) {
              continue
             }
             break;
            };
            break block15;
           }
           $5_1 = $22_1 - (($7_1 >>> 0 > $17_1 >>> 0) + $4_1 | 0) | 0;
           $23_1 = $5_1;
           $9_1 = $17_1 - $7_1 | 0;
           $8_1 = $18_1 & 31;
           if (($18_1 & 63) >>> 0 >= 32) {
            $3_1 = $1_1 << $8_1;
            $11_1 = 0;
           } else {
            $3_1 = (1 << $8_1) - 1 & $1_1 >>> 32 - $8_1;
            $11_1 = $1_1 << $8_1;
           }
           $1_1 = $11_1;
           $13_1 = $3_1;
           $1_1 = ($3_1 | 0) == ($5_1 | 0) & $1_1 >>> 0 > $9_1 >>> 0 | $3_1 >>> 0 > $5_1 >>> 0;
           $3_1 = $25_1 - (($10_1 >>> 0 < $21_1 >>> 0) + $29_1 | 0) | 0;
           $5_1 = $10_1 - $21_1 | 0;
           $10_1 = $5_1 + 1 | 0;
           $8_1 = $10_1 ? $3_1 : $3_1 + 1 | 0;
           $20_1 = $3_1 - !$5_1 | 0;
           $3_1 = $20_1;
           $18_1 = $5_1 - 1 | 0;
           if (($3_1 | 0) == ($4_1 | 0) & $7_1 >>> 0 >= $18_1 >>> 0 | $3_1 >>> 0 < $4_1 >>> 0) {
            break block16
           }
           if (($13_1 | 0) == ($23_1 | 0) & $9_1 >>> 0 < $11_1 >>> 0 | $13_1 >>> 0 > $23_1 >>> 0) {
            break block16
           }
           $1_1 = $19_1 - $21_1 | 0;
           $9_1 = $15_1 - (($19_1 >>> 0 < $21_1 >>> 0) + $29_1 | 0) | 0;
           $3_1 = $12_1 + $30_1 | 0;
           $5_1 = $6_1 + $28_1 | 0;
           $3_1 = $5_1 >>> 0 < $28_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
           $21_1 = $1_1 - $5_1 | 0;
           $29_1 = $9_1 - (($1_1 >>> 0 < $5_1 >>> 0) + $3_1 | 0) | 0;
           $3_1 = $15_1 + $27_1 | 0;
           $1_1 = $19_1 + $27_1 | 0;
           $3_1 = $1_1 >>> 0 < $19_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
           $5_1 = $1_1 - $24_1 | 0;
           $15_1 = $3_1 - (($1_1 >>> 0 < $24_1 >>> 0) + $37_1 | 0) | 0;
           $3_1 = $12_1 + $13_1 | 0;
           $1_1 = $6_1 + $11_1 | 0;
           $6_1 = $1_1 >>> 0 < $11_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
           $3_1 = $30_1 + $6_1 | 0;
           $9_1 = $1_1 + $28_1 | 0;
           $3_1 = $15_1 - (($9_1 >>> 0 < $28_1 >>> 0 ? $3_1 + 1 | 0 : $3_1) + ($5_1 >>> 0 < $9_1 >>> 0) | 0) | 0;
           $24_1 = ($5_1 - $9_1 | 0) + 2 | 0;
           $25_1 = $24_1 >>> 0 < 2 ? $3_1 + 1 | 0 : $3_1;
           $3_1 = $6_1;
           $1_1 = $1_1 + $33_1 | 0;
           $3_1 = $36_1 + ($1_1 >>> 0 < $33_1 >>> 0 ? $3_1 + 1 | 0 : $3_1) | 0;
           $1_1 = $1_1 + $16_1 | 0;
           $3_1 = $1_1 >>> 0 < $16_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
           $6_1 = $1_1 - $35_1 | 0;
           $5_1 = $6_1 - $34_1 | 0;
           $3_1 = $30_1 + ($3_1 - ($1_1 >>> 0 < $35_1 >>> 0) - (($6_1 >>> 0 < $34_1 >>> 0) + $40_1) | 0) | 0;
           $15_1 = $5_1 + $28_1 | 0;
           $16_1 = $15_1 >>> 0 < $28_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
           $6_1 = 0;
           $12_1 = 0;
           while (1) {
            $3_1 = $4_1 + $13_1 | 0;
            block17 : {
             $9_1 = $7_1 + $11_1 | 0;
             $5_1 = $9_1 >>> 0 < $11_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
             if (($20_1 | 0) == ($5_1 | 0) & $9_1 >>> 0 < $18_1 >>> 0 | $5_1 >>> 0 < $20_1 >>> 0) {
              break block17
             }
             $3_1 = $12_1 + $29_1 | 0;
             $1_1 = $6_1 + $21_1 | 0;
             $3_1 = $1_1 >>> 0 < $21_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
             if (($16_1 | 0) == ($3_1 | 0) & $1_1 >>> 0 >= $15_1 >>> 0 | $3_1 >>> 0 > $16_1 >>> 0) {
              break block17
             }
             $1_1 = 0;
             break block16;
            }
            $31_1 = $31_1 - 1 | 0;
            HEAP8[$39_1 | 0] = $31_1;
            $3_1 = $12_1 + $25_1 | 0;
            $1_1 = $6_1 + $24_1 | 0;
            $19_1 = $1_1 >>> 0 < $24_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
            $23_1 = $1_1;
            $1_1 = ($13_1 | 0) == ($19_1 | 0) & $11_1 >>> 0 > $1_1 >>> 0 | $13_1 >>> 0 > $19_1 >>> 0;
            if (($5_1 | 0) == ($20_1 | 0) & $9_1 >>> 0 >= $18_1 >>> 0 | $5_1 >>> 0 > $20_1 >>> 0) {
             break block18
            }
            $3_1 = $13_1 + $16_1 | 0;
            $4_1 = $15_1;
            $15_1 = $11_1 + $15_1 | 0;
            $16_1 = $4_1 >>> 0 > $15_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
            $4_1 = $6_1;
            $6_1 = $4_1 - $11_1 | 0;
            $12_1 = $12_1 - (($4_1 >>> 0 < $11_1 >>> 0) + $13_1 | 0) | 0;
            $7_1 = $9_1;
            $4_1 = $5_1;
            if (($13_1 | 0) == ($19_1 | 0) & $11_1 >>> 0 <= $23_1 >>> 0 | $13_1 >>> 0 < $19_1 >>> 0) {
             continue
            }
            break;
           };
           break block18;
          }
          $76(17, 17, 1054436);
          wasm2js_trap();
         }
         $76($1_1, 17, 1054452);
         wasm2js_trap();
        }
        $9_1 = $7_1;
        $5_1 = $4_1;
       }
       block19 : {
        if (($5_1 | 0) == ($8_1 | 0) & $9_1 >>> 0 >= $10_1 >>> 0 | $5_1 >>> 0 > $8_1 >>> 0) {
         break block19
        }
        if ($1_1) {
         break block19
        }
        $3_1 = $5_1 + $13_1 | 0;
        $1_1 = $9_1 + $11_1 | 0;
        $3_1 = $1_1 >>> 0 < $11_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
        $4_1 = $1_1 - $10_1 | 0;
        $6_1 = ($3_1 | 0) == ($8_1 | 0) & $1_1 >>> 0 >= $10_1 >>> 0 | $3_1 >>> 0 > $8_1 >>> 0;
        $7_1 = $8_1 - (($9_1 >>> 0 > $10_1 >>> 0) + $5_1 | 0) | 0;
        $1_1 = $3_1 - (($1_1 >>> 0 < $10_1 >>> 0) + $8_1 | 0) | 0;
        if ($6_1 & (($7_1 | 0) == ($1_1 | 0) & $4_1 >>> 0 > $10_1 - $9_1 >>> 0 | $1_1 >>> 0 > $7_1 >>> 0)) {
         break block19
        }
        HEAP32[$0_1 >> 2] = 0;
        break block20;
       }
       $4_1 = $22_1 - ($17_1 >>> 0 < 4) | 0;
       if (!((($4_1 | 0) == ($5_1 | 0) & $17_1 - 4 >>> 0 >= $9_1 >>> 0 | $4_1 >>> 0 > $5_1 >>> 0) & (!$5_1 & $9_1 >>> 0 >= 2 | ($5_1 | 0) != 0))) {
        HEAP32[$0_1 >> 2] = 0;
        break block20;
       }
       HEAP16[$0_1 + 8 >> 1] = $38_1;
       HEAP32[$0_1 + 4 >> 2] = $26_1 + 1;
       break block21;
      }
      $7_1 = $6_1;
      $4_1 = $12_1;
     }
     block22 : {
      if (($4_1 | 0) == ($15_1 | 0) & $7_1 >>> 0 >= $17_1 >>> 0 | $4_1 >>> 0 > $15_1 >>> 0) {
       break block22
      }
      if ($8_1) {
       break block22
      }
      $3_1 = $4_1 + $13_1 | 0;
      $6_1 = $7_1 + $11_1 | 0;
      $3_1 = $6_1 >>> 0 < $11_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
      $8_1 = ($3_1 | 0) == ($15_1 | 0) & $6_1 >>> 0 >= $17_1 >>> 0 | $3_1 >>> 0 > $15_1 >>> 0;
      $9_1 = $15_1 - (($7_1 >>> 0 > $17_1 >>> 0) + $4_1 | 0) | 0;
      $3_1 = $3_1 - (($6_1 >>> 0 < $17_1 >>> 0) + $15_1 | 0) | 0;
      if ($8_1 & (($9_1 | 0) == ($3_1 | 0) & $6_1 - $17_1 >>> 0 > $17_1 - $7_1 >>> 0 | $3_1 >>> 0 > $9_1 >>> 0)) {
       break block22
      }
      HEAP32[$0_1 >> 2] = 0;
      break block20;
     }
     $3_1 = __wasm_i64_mul($24_1, $19_1, 20, 0);
     block23 : {
      $6_1 = i64toi32_i32$HIGH_BITS;
      if (($6_1 | 0) == ($4_1 | 0) & $3_1 >>> 0 <= $7_1 >>> 0 | $4_1 >>> 0 > $6_1 >>> 0) {
       $5_1 = __wasm_i64_mul($24_1, $19_1, -40, -1);
       $6_1 = $5_1 + $16_1 | 0;
       $3_1 = i64toi32_i32$HIGH_BITS + $30_1 | 0;
       $3_1 = $5_1 >>> 0 > $6_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
       if (($3_1 | 0) == ($4_1 | 0) & $6_1 >>> 0 >= $7_1 >>> 0 | $3_1 >>> 0 > $4_1 >>> 0) {
        break block23
       }
      }
      HEAP32[$0_1 >> 2] = 0;
      break block20;
     }
     HEAP16[$0_1 + 8 >> 1] = $38_1;
     HEAP32[$0_1 + 4 >> 2] = $1_1 + 1;
    }
    HEAP32[$0_1 >> 2] = $2_1;
   }
   global$0 = $14_1 + 80 | 0;
   return;
  }
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  HEAP32[$1_1 + 12 >> 2] = $14_1 + 56;
  HEAP32[$1_1 + 8 >> 2] = $14_1 + 72;
  $0_1 = global$0 + -64 | 0;
  global$0 = $0_1;
  HEAP32[$0_1 + 4 >> 2] = 1052016;
  HEAP32[$0_1 >> 2] = $1_1 + 8;
  HEAP32[$0_1 + 12 >> 2] = 1052016;
  HEAP32[$0_1 + 8 >> 2] = $1_1 + 12;
  HEAP32[$0_1 + 20 >> 2] = HEAPU8[1055248];
  HEAP32[$0_1 + 16 >> 2] = HEAP32[263809];
  HEAP32[$0_1 + 48 >> 2] = $0_1 + 8;
  HEAP32[$0_1 + 52 >> 2] = 32;
  HEAP32[$0_1 + 40 >> 2] = $0_1;
  HEAP32[$0_1 + 44 >> 2] = 32;
  HEAP32[$0_1 + 32 >> 2] = $0_1 + 16;
  HEAP32[$0_1 + 36 >> 2] = 34;
  $74(1048876, $0_1 + 32 | 0, 1052188);
  wasm2js_trap();
 }
 
 function $71($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = 0, $21_1 = 0, $22_1 = 0, $23_1 = 0, $24_1 = 0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28_1 = 0, $29_1 = 0, $30_1 = 0, $31_1 = 0, $32_1 = 0, $33_1 = 0;
  $8_1 = global$0 - 1328 | 0;
  global$0 = $8_1;
  $4_1 = HEAP32[$1_1 + 4 >> 2];
  $7_1 = $4_1;
  folding_inner0 : {
   block26 : {
    block10 : {
     block9 : {
      block27 : {
       block57 : {
        block56 : {
         block38 : {
          block6 : {
           block3 : {
            block2 : {
             block1 : {
              block : {
               $10_1 = HEAP32[$1_1 >> 2];
               if ($4_1 | $10_1) {
                $4_1 = HEAP32[$1_1 + 12 >> 2];
                $6_1 = $4_1;
                $9_1 = HEAP32[$1_1 + 8 >> 2];
                if (!($4_1 | $9_1)) {
                 break block
                }
                $4_1 = HEAP32[$1_1 + 20 >> 2];
                $13_1 = $4_1;
                $3_1 = HEAP32[$1_1 + 16 >> 2];
                if (!($4_1 | $3_1)) {
                 break block1
                }
                $4_1 = $7_1 + $4_1 | 0;
                $11_1 = $3_1 + $10_1 | 0;
                $4_1 = $11_1 >>> 0 < $3_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
                if (($13_1 | 0) == ($4_1 | 0) & $3_1 >>> 0 > $11_1 >>> 0 | $4_1 >>> 0 < $13_1 >>> 0) {
                 break block2
                }
                if (($6_1 | 0) == ($7_1 | 0) & $9_1 >>> 0 > $10_1 >>> 0 | $6_1 >>> 0 > $7_1 >>> 0) {
                 break block3
                }
                $20_1 = HEAP8[$1_1 + 26 | 0];
                $1_1 = HEAP16[$1_1 + 24 >> 1];
                HEAP32[$8_1 + 8 >> 2] = $10_1;
                HEAP32[$8_1 + 12 >> 2] = $7_1;
                HEAP32[$8_1 + 168 >> 2] = $7_1 ? 2 : 1;
                $100($8_1 + 16 | 0, 0, 152);
                HEAP32[$8_1 + 176 >> 2] = $9_1;
                HEAP32[$8_1 + 180 >> 2] = $6_1;
                HEAP32[$8_1 + 336 >> 2] = $6_1 ? 2 : 1;
                $100($8_1 + 184 | 0, 0, 152);
                HEAP32[$8_1 + 344 >> 2] = $3_1;
                HEAP32[$8_1 + 348 >> 2] = $13_1;
                HEAP32[$8_1 + 504 >> 2] = $13_1 ? 2 : 1;
                $100($8_1 + 352 | 0, 0, 152);
                $100($8_1 + 512 | 0, 0, 156);
                HEAP32[$8_1 + 508 >> 2] = 1;
                HEAP32[$8_1 + 668 >> 2] = 1;
                $4_1 = Math_clz32($4_1 - !$11_1 | 0);
                $4_1 = ($4_1 | 0) == 32 ? Math_clz32($11_1 - 1 | 0) + 32 | 0 : $4_1;
                $3_1 = __wasm_i64_mul($1_1 - $4_1 | 0, ($1_1 >> 31) - ($1_1 >>> 0 < $4_1 >>> 0) | 0, 1292913986, 0);
                $4_1 = i64toi32_i32$HIGH_BITS + 19 | 0;
                $4_1 = $3_1 + 1142116480 >>> 0 < 1142116480 ? $4_1 + 1 | 0 : $4_1;
                $18_1 = $4_1 << 16 >> 16;
                block4 : {
                 if (($1_1 | 0) >= 0) {
                  $78($8_1 + 8 | 0, $1_1);
                  $78($8_1 + 176 | 0, $1_1);
                  $78($8_1 + 344 | 0, $1_1);
                  break block4;
                 }
                 $78($8_1 + 508 | 0, 0 - $1_1 << 16 >> 16);
                }
                block5 : {
                 if (($18_1 | 0) < 0) {
                  $1_1 = 0 - $18_1 & 65535;
                  $93($8_1 + 8 | 0, $1_1);
                  $93($8_1 + 176 | 0, $1_1);
                  $93($8_1 + 344 | 0, $1_1);
                  break block5;
                 }
                 $93($8_1 + 508 | 0, $4_1 & 32767);
                }
                $99($8_1 + 1164 | 0, $8_1 + 8 | 0, 164);
                $1_1 = HEAP32[$8_1 + 1324 >> 2];
                $10_1 = HEAP32[$8_1 + 504 >> 2];
                $4_1 = $1_1 >>> 0 > $10_1 >>> 0 ? $1_1 : $10_1;
                if ($4_1 >>> 0 > 40) {
                 break block6
                }
                block7 : {
                 if (!$4_1) {
                  $4_1 = 0;
                  break block7;
                 }
                 block8 : {
                  if (($4_1 | 0) != 1) {
                   $13_1 = $4_1 & 1;
                   $6_1 = $4_1 & 62;
                   $1_1 = $8_1 + 1164 | 0;
                   $7_1 = $8_1 + 344 | 0;
                   while (1) {
                    $9_1 = HEAP32[$7_1 >> 2];
                    $3_1 = $9_1 + HEAP32[$1_1 >> 2] | 0;
                    $12_1 = $3_1 + $12_1 | 0;
                    HEAP32[$1_1 >> 2] = $12_1;
                    $16_1 = $3_1 >>> 0 < $9_1 >>> 0 | $3_1 >>> 0 > $12_1 >>> 0;
                    $11_1 = HEAP32[$7_1 + 4 >> 2];
                    $12_1 = $1_1 + 4 | 0;
                    $3_1 = $11_1 + HEAP32[$12_1 >> 2] | 0;
                    $9_1 = $16_1 + $3_1 | 0;
                    HEAP32[$12_1 >> 2] = $9_1;
                    $12_1 = $3_1 >>> 0 < $11_1 >>> 0 | $3_1 >>> 0 > $9_1 >>> 0;
                    $7_1 = $7_1 + 8 | 0;
                    $1_1 = $1_1 + 8 | 0;
                    $5_1 = $5_1 + 2 | 0;
                    if (($6_1 | 0) != ($5_1 | 0)) {
                     continue
                    }
                    break;
                   };
                   if (!$13_1) {
                    break block8
                   }
                  }
                  $1_1 = $5_1 << 2;
                  $3_1 = $1_1 + ($8_1 + 1164 | 0) | 0;
                  $6_1 = $3_1;
                  $5_1 = HEAP32[$3_1 >> 2];
                  $3_1 = HEAP32[$1_1 + ($8_1 + 344 | 0) >> 2];
                  $1_1 = $5_1 + $3_1 | 0;
                  $5_1 = $1_1 + $12_1 | 0;
                  HEAP32[$6_1 >> 2] = $5_1;
                  $12_1 = $1_1 >>> 0 < $3_1 >>> 0 | $1_1 >>> 0 > $5_1 >>> 0;
                 }
                 if (!$12_1) {
                  break block7
                 }
                 if (($4_1 | 0) == 40) {
                  break block9
                 }
                 HEAP32[($8_1 + 1164 | 0) + ($4_1 << 2) >> 2] = 1;
                 $4_1 = $4_1 + 1 | 0;
                }
                HEAP32[$8_1 + 1324 >> 2] = $4_1;
                $17_1 = HEAP32[$8_1 + 668 >> 2];
                $1_1 = $4_1 >>> 0 < $17_1 >>> 0 ? $17_1 : $4_1;
                if ($1_1 >>> 0 >= 41) {
                 break block10
                }
                $7_1 = 0;
                block11 : {
                 if (!$1_1) {
                  break block11
                 }
                 $1_1 = $1_1 << 2;
                 $5_1 = $8_1 + 1160 | 0;
                 $9_1 = $8_1 + 504 | 0;
                 while (1) {
                  $4_1 = HEAP32[$1_1 + $9_1 >> 2];
                  $3_1 = HEAP32[$1_1 + $5_1 >> 2];
                  if (($4_1 | 0) == ($3_1 | 0)) {
                   $1_1 = $1_1 - 4 | 0;
                   if ($1_1) {
                    continue
                   }
                   break block11;
                  }
                  break;
                 };
                 $7_1 = ($4_1 >>> 0 > $3_1 >>> 0) - ($4_1 >>> 0 < $3_1 >>> 0) | 0;
                }
                block22 : {
                 if (($7_1 | 0) >= ($20_1 | 0)) {
                  block12 : {
                   block15 : {
                    block14 : {
                     block13 : {
                      $5_1 = HEAP32[$8_1 + 168 >> 2];
                      if ($5_1 >>> 0 <= 40) {
                       if (!$5_1) {
                        $5_1 = 0;
                        break block12;
                       }
                       $13_1 = $5_1 << 2;
                       $1_1 = $13_1 - 4 | 0;
                       $4_1 = ($1_1 >>> 2 | 0) + 1 | 0;
                       $9_1 = $4_1 & 3;
                       if ($1_1 >>> 0 >= 12) {
                        break block13
                       }
                       $6_1 = 0;
                       $1_1 = $8_1 + 8 | 0;
                       break block14;
                      }
                      $75(0, $5_1, 40, 1052260);
                      wasm2js_trap();
                     }
                     $7_1 = $4_1 & 2147483644;
                     $6_1 = 0;
                     $1_1 = $8_1 + 8 | 0;
                     while (1) {
                      $3_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                      $4_1 = i64toi32_i32$HIGH_BITS;
                      $3_1 = $3_1 + $6_1 | 0;
                      $4_1 = $3_1 >>> 0 < $6_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
                      HEAP32[$1_1 >> 2] = $3_1;
                      $3_1 = $1_1 + 4 | 0;
                      $12_1 = $3_1;
                      $6_1 = $4_1;
                      $3_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, 10, 0) + $4_1 | 0;
                      $4_1 = i64toi32_i32$HIGH_BITS;
                      $4_1 = $3_1 >>> 0 < $6_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
                      HEAP32[$12_1 >> 2] = $3_1;
                      $3_1 = $1_1 + 8 | 0;
                      $6_1 = $3_1;
                      $12_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, 10, 0) + $4_1 | 0;
                      $3_1 = i64toi32_i32$HIGH_BITS;
                      $3_1 = $12_1 >>> 0 < $4_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                      HEAP32[$6_1 >> 2] = $12_1;
                      $4_1 = $1_1 + 12 | 0;
                      $12_1 = $4_1;
                      $6_1 = $3_1;
                      $4_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $3_1 | 0;
                      $3_1 = i64toi32_i32$HIGH_BITS;
                      $3_1 = $4_1 >>> 0 < $6_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                      HEAP32[$12_1 >> 2] = $4_1;
                      $6_1 = $3_1;
                      $1_1 = $1_1 + 16 | 0;
                      $7_1 = $7_1 - 4 | 0;
                      if ($7_1) {
                       continue
                      }
                      break;
                     };
                     if (!$9_1) {
                      break block15
                     }
                    }
                    $7_1 = $9_1 << 2;
                    while (1) {
                     $3_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                     $4_1 = i64toi32_i32$HIGH_BITS;
                     $3_1 = $3_1 + $6_1 | 0;
                     $4_1 = $3_1 >>> 0 < $6_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
                     HEAP32[$1_1 >> 2] = $3_1;
                     $1_1 = $1_1 + 4 | 0;
                     $6_1 = $4_1;
                     $7_1 = $7_1 - 4 | 0;
                     if ($7_1) {
                      continue
                     }
                     break;
                    };
                   }
                   if (!$6_1) {
                    break block12
                   }
                   if (($5_1 | 0) == 40) {
                    break block9
                   }
                   HEAP32[$13_1 + ($8_1 + 8 | 0) >> 2] = $6_1;
                   $5_1 = $5_1 + 1 | 0;
                  }
                  HEAP32[$8_1 + 168 >> 2] = $5_1;
                  block16 : {
                   block19 : {
                    block18 : {
                     block17 : {
                      $9_1 = HEAP32[$8_1 + 336 >> 2];
                      if ($9_1 >>> 0 <= 40) {
                       $12_1 = 0;
                       $1_1 = 0;
                       if (!$9_1) {
                        break block16
                       }
                       $11_1 = $9_1 << 2;
                       $1_1 = $11_1 - 4 | 0;
                       $4_1 = ($1_1 >>> 2 | 0) + 1 | 0;
                       $13_1 = $4_1 & 3;
                       if ($1_1 >>> 0 >= 12) {
                        break block17
                       }
                       $6_1 = 0;
                       $1_1 = $8_1 + 176 | 0;
                       break block18;
                      }
                      break folding_inner0;
                     }
                     $7_1 = $4_1 & 2147483644;
                     $6_1 = 0;
                     $1_1 = $8_1 + 176 | 0;
                     while (1) {
                      $3_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                      $4_1 = i64toi32_i32$HIGH_BITS;
                      $3_1 = $3_1 + $6_1 | 0;
                      $4_1 = $3_1 >>> 0 < $6_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
                      HEAP32[$1_1 >> 2] = $3_1;
                      $3_1 = $1_1 + 4 | 0;
                      $6_1 = $3_1;
                      $16_1 = $4_1;
                      $3_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, 10, 0) + $4_1 | 0;
                      $4_1 = i64toi32_i32$HIGH_BITS;
                      $4_1 = $3_1 >>> 0 < $16_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
                      HEAP32[$6_1 >> 2] = $3_1;
                      $3_1 = $1_1 + 8 | 0;
                      $16_1 = $3_1;
                      $6_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, 10, 0) + $4_1 | 0;
                      $3_1 = i64toi32_i32$HIGH_BITS;
                      $3_1 = $6_1 >>> 0 < $4_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                      HEAP32[$16_1 >> 2] = $6_1;
                      $4_1 = $1_1 + 12 | 0;
                      $6_1 = $4_1;
                      $16_1 = $3_1;
                      $4_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $3_1 | 0;
                      $3_1 = i64toi32_i32$HIGH_BITS;
                      $3_1 = $4_1 >>> 0 < $16_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                      HEAP32[$6_1 >> 2] = $4_1;
                      $6_1 = $3_1;
                      $1_1 = $1_1 + 16 | 0;
                      $7_1 = $7_1 - 4 | 0;
                      if ($7_1) {
                       continue
                      }
                      break;
                     };
                     if (!$13_1) {
                      break block19
                     }
                    }
                    $7_1 = $13_1 << 2;
                    while (1) {
                     $3_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                     $4_1 = i64toi32_i32$HIGH_BITS;
                     $3_1 = $3_1 + $6_1 | 0;
                     $4_1 = $3_1 >>> 0 < $6_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
                     HEAP32[$1_1 >> 2] = $3_1;
                     $1_1 = $1_1 + 4 | 0;
                     $6_1 = $4_1;
                     $7_1 = $7_1 - 4 | 0;
                     if ($7_1) {
                      continue
                     }
                     break;
                    };
                   }
                   $1_1 = $9_1;
                   if (!$6_1) {
                    break block16
                   }
                   if (($1_1 | 0) == 40) {
                    break block9
                   }
                   HEAP32[$11_1 + ($8_1 + 176 | 0) >> 2] = $6_1;
                   $1_1 = $1_1 + 1 | 0;
                  }
                  HEAP32[$8_1 + 336 >> 2] = $1_1;
                  if ($10_1) {
                   $13_1 = $10_1 << 2;
                   $1_1 = $13_1 - 4 | 0;
                   $4_1 = ($1_1 >>> 2 | 0) + 1 | 0;
                   $9_1 = $4_1 & 3;
                   block21 : {
                    block20 : {
                     if ($1_1 >>> 0 < 12) {
                      $6_1 = 0;
                      $1_1 = $8_1 + 344 | 0;
                      break block20;
                     }
                     $7_1 = $4_1 & 2147483644;
                     $6_1 = 0;
                     $1_1 = $8_1 + 344 | 0;
                     while (1) {
                      $3_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                      $4_1 = i64toi32_i32$HIGH_BITS;
                      $3_1 = $3_1 + $6_1 | 0;
                      $4_1 = $3_1 >>> 0 < $6_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
                      HEAP32[$1_1 >> 2] = $3_1;
                      $3_1 = $1_1 + 4 | 0;
                      $12_1 = $3_1;
                      $6_1 = $4_1;
                      $3_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, 10, 0) + $4_1 | 0;
                      $4_1 = i64toi32_i32$HIGH_BITS;
                      $4_1 = $3_1 >>> 0 < $6_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
                      HEAP32[$12_1 >> 2] = $3_1;
                      $3_1 = $1_1 + 8 | 0;
                      $6_1 = $3_1;
                      $12_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, 10, 0) + $4_1 | 0;
                      $3_1 = i64toi32_i32$HIGH_BITS;
                      $3_1 = $12_1 >>> 0 < $4_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                      HEAP32[$6_1 >> 2] = $12_1;
                      $4_1 = $1_1 + 12 | 0;
                      $12_1 = $4_1;
                      $6_1 = $3_1;
                      $4_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $3_1 | 0;
                      $3_1 = i64toi32_i32$HIGH_BITS;
                      $3_1 = $4_1 >>> 0 < $6_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                      HEAP32[$12_1 >> 2] = $4_1;
                      $6_1 = $3_1;
                      $1_1 = $1_1 + 16 | 0;
                      $7_1 = $7_1 - 4 | 0;
                      if ($7_1) {
                       continue
                      }
                      break;
                     };
                     if (!$9_1) {
                      break block21
                     }
                    }
                    $7_1 = $9_1 << 2;
                    while (1) {
                     $3_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                     $4_1 = i64toi32_i32$HIGH_BITS;
                     $3_1 = $3_1 + $6_1 | 0;
                     $4_1 = $3_1 >>> 0 < $6_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
                     HEAP32[$1_1 >> 2] = $3_1;
                     $1_1 = $1_1 + 4 | 0;
                     $6_1 = $4_1;
                     $7_1 = $7_1 - 4 | 0;
                     if ($7_1) {
                      continue
                     }
                     break;
                    };
                   }
                   if (!$6_1) {
                    $12_1 = $10_1;
                    HEAP32[$8_1 + 504 >> 2] = $10_1;
                    break block22;
                   }
                   if (($10_1 | 0) == 40) {
                    break block9
                   }
                   HEAP32[$13_1 + ($8_1 + 344 | 0) >> 2] = $6_1;
                   $12_1 = $10_1 + 1 | 0;
                  }
                  HEAP32[$8_1 + 504 >> 2] = $12_1;
                  break block22;
                 }
                 $18_1 = $18_1 + 1 | 0;
                 $5_1 = HEAP32[$8_1 + 168 >> 2];
                 $12_1 = $10_1;
                }
                $4_1 = $8_1 + 672 | 0;
                $1_1 = $8_1 + 508 | 0;
                $99($4_1, $1_1, 164);
                $22_1 = $78($4_1, 1);
                $4_1 = $8_1 + 836 | 0;
                $99($4_1, $1_1, 164);
                $23_1 = $78($4_1, 2);
                $4_1 = $8_1 + 1e3 | 0;
                $99($4_1, $1_1, 164);
                block54 : {
                 block44 : {
                  block43 : {
                   $24_1 = $78($4_1, 3);
                   $21_1 = HEAP32[$24_1 + 160 >> 2];
                   $10_1 = $5_1 >>> 0 > $21_1 >>> 0 ? $5_1 : $21_1;
                   if ($10_1 >>> 0 <= 40) {
                    $29_1 = $8_1 + 1160 | 0;
                    $30_1 = $8_1 + 172 | 0;
                    $25_1 = $8_1 + 504 | 0;
                    $31_1 = $8_1 + 668 | 0;
                    $32_1 = $8_1 + 832 | 0;
                    $33_1 = $8_1 + 996 | 0;
                    $16_1 = $8_1 + 4 | 0;
                    $26_1 = HEAP32[$22_1 + 160 >> 2];
                    $27_1 = HEAP32[$23_1 + 160 >> 2];
                    $9_1 = 0;
                    while (1) {
                     $4_1 = $9_1;
                     block24 : {
                      block23 : {
                       if (!$10_1) {
                        break block23
                       }
                       $1_1 = $10_1 << 2;
                       while (1) {
                        $9_1 = HEAP32[$1_1 + $16_1 >> 2];
                        $7_1 = HEAP32[$1_1 + $33_1 >> 2];
                        if (($9_1 | 0) == ($7_1 | 0)) {
                         $1_1 = $1_1 - 4 | 0;
                         if ($1_1) {
                          continue
                         }
                         break block23;
                        }
                        break;
                       };
                       $3_1 = 0;
                       if ($7_1 >>> 0 > $9_1 >>> 0) {
                        break block24
                       }
                      }
                      if ($10_1) {
                       $5_1 = 1;
                       $7_1 = 0;
                       block25 : {
                        if (($10_1 | 0) != 1) {
                         $9_1 = $10_1 & 1;
                         $13_1 = $10_1 & 62;
                         $1_1 = $8_1 + 8 | 0;
                         $11_1 = $8_1 + 1e3 | 0;
                         while (1) {
                          $6_1 = $5_1 & 1;
                          $5_1 = HEAP32[$1_1 >> 2];
                          $3_1 = $5_1 + (HEAP32[$11_1 >> 2] ^ -1) | 0;
                          $6_1 = $6_1 + $3_1 | 0;
                          HEAP32[$1_1 >> 2] = $6_1;
                          $5_1 = $3_1 >>> 0 < $5_1 >>> 0 | $3_1 >>> 0 > $6_1 >>> 0;
                          $6_1 = $1_1 + 4 | 0;
                          $14_1 = HEAP32[$6_1 >> 2];
                          $3_1 = $14_1 + (HEAP32[$11_1 + 4 >> 2] ^ -1) | 0;
                          $5_1 = $5_1 + $3_1 | 0;
                          HEAP32[$6_1 >> 2] = $5_1;
                          $5_1 = $3_1 >>> 0 < $14_1 >>> 0 | $3_1 >>> 0 > $5_1 >>> 0;
                          $11_1 = $11_1 + 8 | 0;
                          $1_1 = $1_1 + 8 | 0;
                          $7_1 = $7_1 + 2 | 0;
                          if (($13_1 | 0) != ($7_1 | 0)) {
                           continue
                          }
                          break;
                         };
                         if (!$9_1) {
                          break block25
                         }
                        }
                        $3_1 = $7_1 << 2;
                        $9_1 = $3_1 + ($8_1 + 8 | 0) | 0;
                        $1_1 = HEAP32[$9_1 >> 2];
                        $3_1 = $1_1 + (HEAP32[$3_1 + $24_1 >> 2] ^ -1) | 0;
                        $5_1 = $3_1 + $5_1 | 0;
                        HEAP32[$9_1 >> 2] = $5_1;
                        $5_1 = $3_1 >>> 0 > $5_1 >>> 0 | $1_1 >>> 0 > $3_1 >>> 0;
                       }
                       if (!$5_1) {
                        break block26
                       }
                      }
                      HEAP32[$8_1 + 168 >> 2] = $10_1;
                      $5_1 = $10_1;
                      $3_1 = 8;
                     }
                     $10_1 = $5_1 >>> 0 > $27_1 >>> 0 ? $5_1 : $27_1;
                     if ($10_1 >>> 0 >= 41) {
                      break block27
                     }
                     block29 : {
                      block28 : {
                       if (!$10_1) {
                        break block28
                       }
                       $1_1 = $10_1 << 2;
                       while (1) {
                        $9_1 = HEAP32[$1_1 + $16_1 >> 2];
                        $7_1 = HEAP32[$1_1 + $32_1 >> 2];
                        if (($9_1 | 0) == ($7_1 | 0)) {
                         $1_1 = $1_1 - 4 | 0;
                         if ($1_1) {
                          continue
                         }
                         break block28;
                        }
                        break;
                       };
                       if ($7_1 >>> 0 <= $9_1 >>> 0) {
                        break block28
                       }
                       $10_1 = $5_1;
                       break block29;
                      }
                      if ($10_1) {
                       $5_1 = 1;
                       $7_1 = 0;
                       block30 : {
                        if (($10_1 | 0) != 1) {
                         $13_1 = $10_1 & 1;
                         $6_1 = $10_1 & 62;
                         $1_1 = $8_1 + 8 | 0;
                         $11_1 = $8_1 + 836 | 0;
                         while (1) {
                          $15_1 = $5_1 & 1;
                          $9_1 = HEAP32[$1_1 >> 2];
                          $5_1 = $9_1 + (HEAP32[$11_1 >> 2] ^ -1) | 0;
                          $14_1 = $15_1 + $5_1 | 0;
                          HEAP32[$1_1 >> 2] = $14_1;
                          $9_1 = $5_1 >>> 0 < $9_1 >>> 0 | $5_1 >>> 0 > $14_1 >>> 0;
                          $14_1 = $1_1 + 4 | 0;
                          $15_1 = HEAP32[$14_1 >> 2];
                          $5_1 = $15_1 + (HEAP32[$11_1 + 4 >> 2] ^ -1) | 0;
                          $9_1 = $9_1 + $5_1 | 0;
                          HEAP32[$14_1 >> 2] = $9_1;
                          $5_1 = $5_1 >>> 0 < $15_1 >>> 0 | $5_1 >>> 0 > $9_1 >>> 0;
                          $11_1 = $11_1 + 8 | 0;
                          $1_1 = $1_1 + 8 | 0;
                          $7_1 = $7_1 + 2 | 0;
                          if (($6_1 | 0) != ($7_1 | 0)) {
                           continue
                          }
                          break;
                         };
                         if (!$13_1) {
                          break block30
                         }
                        }
                        $9_1 = $7_1 << 2;
                        $7_1 = $9_1 + ($8_1 + 8 | 0) | 0;
                        $1_1 = HEAP32[$7_1 >> 2];
                        $6_1 = $5_1;
                        $5_1 = $1_1 + (HEAP32[$9_1 + $23_1 >> 2] ^ -1) | 0;
                        $9_1 = $6_1 + $5_1 | 0;
                        HEAP32[$7_1 >> 2] = $9_1;
                        $5_1 = $5_1 >>> 0 > $9_1 >>> 0 | $1_1 >>> 0 > $5_1 >>> 0;
                       }
                       if (!$5_1) {
                        break block26
                       }
                      }
                      HEAP32[$8_1 + 168 >> 2] = $10_1;
                      $3_1 = $3_1 | 4;
                     }
                     $9_1 = $10_1 >>> 0 > $26_1 >>> 0 ? $10_1 : $26_1;
                     if ($9_1 >>> 0 >= 41) {
                      break folding_inner0
                     }
                     block33 : {
                      block32 : {
                       if (!$9_1) {
                        break block32
                       }
                       $1_1 = $9_1 << 2;
                       while (1) {
                        $5_1 = HEAP32[$1_1 + $16_1 >> 2];
                        $7_1 = HEAP32[$1_1 + $31_1 >> 2];
                        if (($5_1 | 0) == ($7_1 | 0)) {
                         $1_1 = $1_1 - 4 | 0;
                         if ($1_1) {
                          continue
                         }
                         break block32;
                        }
                        break;
                       };
                       if ($5_1 >>> 0 >= $7_1 >>> 0) {
                        break block32
                       }
                       $9_1 = $10_1;
                       break block33;
                      }
                      if ($9_1) {
                       $5_1 = 1;
                       $7_1 = 0;
                       block34 : {
                        if (($9_1 | 0) != 1) {
                         $13_1 = $9_1 & 1;
                         $6_1 = $9_1 & 62;
                         $1_1 = $8_1 + 8 | 0;
                         $11_1 = $8_1 + 672 | 0;
                         while (1) {
                          $15_1 = $5_1 & 1;
                          $5_1 = HEAP32[$1_1 >> 2];
                          $10_1 = $5_1 + (HEAP32[$11_1 >> 2] ^ -1) | 0;
                          $14_1 = $15_1 + $10_1 | 0;
                          HEAP32[$1_1 >> 2] = $14_1;
                          $5_1 = $5_1 >>> 0 > $10_1 >>> 0 | $10_1 >>> 0 > $14_1 >>> 0;
                          $14_1 = $1_1 + 4 | 0;
                          $15_1 = HEAP32[$14_1 >> 2];
                          $10_1 = $15_1 + (HEAP32[$11_1 + 4 >> 2] ^ -1) | 0;
                          $5_1 = $5_1 + $10_1 | 0;
                          HEAP32[$14_1 >> 2] = $5_1;
                          $5_1 = $5_1 >>> 0 < $10_1 >>> 0 | $10_1 >>> 0 < $15_1 >>> 0;
                          $11_1 = $11_1 + 8 | 0;
                          $1_1 = $1_1 + 8 | 0;
                          $7_1 = $7_1 + 2 | 0;
                          if (($6_1 | 0) != ($7_1 | 0)) {
                           continue
                          }
                          break;
                         };
                         if (!$13_1) {
                          break block34
                         }
                        }
                        $10_1 = $7_1 << 2;
                        $7_1 = $10_1 + ($8_1 + 8 | 0) | 0;
                        $1_1 = HEAP32[$7_1 >> 2];
                        $10_1 = $1_1 + (HEAP32[$10_1 + $22_1 >> 2] ^ -1) | 0;
                        $5_1 = $10_1 + $5_1 | 0;
                        HEAP32[$7_1 >> 2] = $5_1;
                        $5_1 = $5_1 >>> 0 < $10_1 >>> 0 | $1_1 >>> 0 > $10_1 >>> 0;
                       }
                       if (!$5_1) {
                        break block26
                       }
                      }
                      HEAP32[$8_1 + 168 >> 2] = $9_1;
                      $3_1 = $3_1 + 2 | 0;
                     }
                     $10_1 = $9_1 >>> 0 > $17_1 >>> 0 ? $9_1 : $17_1;
                     if ($10_1 >>> 0 >= 41) {
                      break block27
                     }
                     block36 : {
                      block35 : {
                       if (!$10_1) {
                        break block35
                       }
                       $1_1 = $10_1 << 2;
                       while (1) {
                        $5_1 = HEAP32[$1_1 + $16_1 >> 2];
                        $7_1 = HEAP32[$1_1 + $25_1 >> 2];
                        if (($5_1 | 0) == ($7_1 | 0)) {
                         $1_1 = $1_1 - 4 | 0;
                         if ($1_1) {
                          continue
                         }
                         break block35;
                        }
                        break;
                       };
                       if ($5_1 >>> 0 >= $7_1 >>> 0) {
                        break block35
                       }
                       $10_1 = $9_1;
                       break block36;
                      }
                      if ($10_1) {
                       $5_1 = 1;
                       $7_1 = 0;
                       block37 : {
                        if (($10_1 | 0) != 1) {
                         $13_1 = $10_1 & 1;
                         $6_1 = $10_1 & 62;
                         $1_1 = $8_1 + 8 | 0;
                         $11_1 = $8_1 + 508 | 0;
                         while (1) {
                          $15_1 = $5_1 & 1;
                          $9_1 = HEAP32[$1_1 >> 2];
                          $5_1 = $9_1 + (HEAP32[$11_1 >> 2] ^ -1) | 0;
                          $14_1 = $15_1 + $5_1 | 0;
                          HEAP32[$1_1 >> 2] = $14_1;
                          $9_1 = $5_1 >>> 0 < $9_1 >>> 0 | $5_1 >>> 0 > $14_1 >>> 0;
                          $14_1 = $1_1 + 4 | 0;
                          $15_1 = HEAP32[$14_1 >> 2];
                          $5_1 = $15_1 + (HEAP32[$11_1 + 4 >> 2] ^ -1) | 0;
                          $9_1 = $9_1 + $5_1 | 0;
                          HEAP32[$14_1 >> 2] = $9_1;
                          $5_1 = $5_1 >>> 0 < $15_1 >>> 0 | $5_1 >>> 0 > $9_1 >>> 0;
                          $11_1 = $11_1 + 8 | 0;
                          $1_1 = $1_1 + 8 | 0;
                          $7_1 = $7_1 + 2 | 0;
                          if (($6_1 | 0) != ($7_1 | 0)) {
                           continue
                          }
                          break;
                         };
                         if (!$13_1) {
                          break block37
                         }
                        }
                        $9_1 = $7_1 << 2;
                        $7_1 = $9_1 + ($8_1 + 8 | 0) | 0;
                        $1_1 = HEAP32[$7_1 >> 2];
                        $6_1 = $5_1;
                        $5_1 = $1_1 + (HEAP32[$9_1 + ($8_1 + 508 | 0) >> 2] ^ -1) | 0;
                        $9_1 = $6_1 + $5_1 | 0;
                        HEAP32[$7_1 >> 2] = $9_1;
                        $5_1 = $5_1 >>> 0 > $9_1 >>> 0 | $1_1 >>> 0 > $5_1 >>> 0;
                       }
                       if (!$5_1) {
                        break block26
                       }
                      }
                      HEAP32[$8_1 + 168 >> 2] = $10_1;
                      $3_1 = $3_1 + 1 | 0;
                     }
                     if (($4_1 | 0) == 17) {
                      break block38
                     }
                     HEAP8[$2_1 + $4_1 | 0] = $3_1 + 48;
                     $13_1 = HEAP32[$8_1 + 336 >> 2];
                     $1_1 = $10_1 >>> 0 > $13_1 >>> 0 ? $10_1 : $13_1;
                     if ($1_1 >>> 0 >= 41) {
                      break block10
                     }
                     $3_1 = 0;
                     block39 : {
                      if (!$1_1) {
                       break block39
                      }
                      $1_1 = $1_1 << 2;
                      while (1) {
                       $5_1 = HEAP32[$1_1 + $16_1 >> 2];
                       $9_1 = HEAP32[$1_1 + $30_1 >> 2];
                       if (($5_1 | 0) == ($9_1 | 0)) {
                        $1_1 = $1_1 - 4 | 0;
                        if ($1_1) {
                         continue
                        }
                        break block39;
                       }
                       break;
                      };
                      $3_1 = ($5_1 >>> 0 > $9_1 >>> 0) - ($5_1 >>> 0 < $9_1 >>> 0) | 0;
                     }
                     $99($8_1 + 1164 | 0, $8_1 + 8 | 0, 164);
                     $1_1 = HEAP32[$8_1 + 1324 >> 2];
                     $9_1 = $1_1 >>> 0 > $12_1 >>> 0 ? $1_1 : $12_1;
                     if ($9_1 >>> 0 > 40) {
                      break folding_inner0
                     }
                     block40 : {
                      if (!$9_1) {
                       $9_1 = 0;
                       break block40;
                      }
                      $5_1 = 0;
                      $7_1 = 0;
                      block41 : {
                       if (($9_1 | 0) != 1) {
                        $14_1 = $9_1 & 1;
                        $15_1 = $9_1 & 62;
                        $1_1 = $8_1 + 1164 | 0;
                        $11_1 = $8_1 + 344 | 0;
                        while (1) {
                         $19_1 = HEAP32[$11_1 >> 2];
                         $6_1 = $19_1 + HEAP32[$1_1 >> 2] | 0;
                         $5_1 = $6_1 + ($5_1 & 1) | 0;
                         HEAP32[$1_1 >> 2] = $5_1;
                         $6_1 = $6_1 >>> 0 < $19_1 >>> 0 | $6_1 >>> 0 > $5_1 >>> 0;
                         $28_1 = HEAP32[$11_1 + 4 >> 2];
                         $19_1 = $1_1 + 4 | 0;
                         $5_1 = $28_1 + HEAP32[$19_1 >> 2] | 0;
                         $6_1 = $6_1 + $5_1 | 0;
                         HEAP32[$19_1 >> 2] = $6_1;
                         $5_1 = $6_1 >>> 0 < $5_1 >>> 0 | $5_1 >>> 0 < $28_1 >>> 0;
                         $11_1 = $11_1 + 8 | 0;
                         $1_1 = $1_1 + 8 | 0;
                         $7_1 = $7_1 + 2 | 0;
                         if (($15_1 | 0) != ($7_1 | 0)) {
                          continue
                         }
                         break;
                        };
                        if (!$14_1) {
                         break block41
                        }
                       }
                       $1_1 = $7_1 << 2;
                       $7_1 = $1_1 + ($8_1 + 1164 | 0) | 0;
                       $6_1 = $7_1;
                       $15_1 = $5_1;
                       $5_1 = HEAP32[$1_1 + ($8_1 + 344 | 0) >> 2];
                       $1_1 = $5_1 + HEAP32[$7_1 >> 2] | 0;
                       $7_1 = $15_1 + $1_1 | 0;
                       HEAP32[$6_1 >> 2] = $7_1;
                       $5_1 = $1_1 >>> 0 < $5_1 >>> 0 | $1_1 >>> 0 > $7_1 >>> 0;
                      }
                      if (!$5_1) {
                       break block40
                      }
                      if (($9_1 | 0) == 40) {
                       break block9
                      }
                      HEAP32[($8_1 + 1164 | 0) + ($9_1 << 2) >> 2] = 1;
                      $9_1 = $9_1 + 1 | 0;
                     }
                     HEAP32[$8_1 + 1324 >> 2] = $9_1;
                     $1_1 = $9_1 >>> 0 < $17_1 >>> 0 ? $17_1 : $9_1;
                     if ($1_1 >>> 0 >= 41) {
                      break block10
                     }
                     $5_1 = 0;
                     block42 : {
                      if (!$1_1) {
                       break block42
                      }
                      $1_1 = $1_1 << 2;
                      while (1) {
                       $9_1 = HEAP32[$1_1 + $25_1 >> 2];
                       $7_1 = HEAP32[$1_1 + $29_1 >> 2];
                       if (($9_1 | 0) == ($7_1 | 0)) {
                        $1_1 = $1_1 - 4 | 0;
                        if ($1_1) {
                         continue
                        }
                        break block42;
                       }
                       break;
                      };
                      $5_1 = ($7_1 >>> 0 < $9_1 >>> 0) - ($7_1 >>> 0 > $9_1 >>> 0) | 0;
                     }
                     $9_1 = $4_1 + 1 | 0;
                     if (($3_1 | 0) < ($20_1 | 0)) {
                      break block43
                     }
                     if (($5_1 | 0) < ($20_1 | 0)) {
                      break block44
                     }
                     $7_1 = 0;
                     $5_1 = 0;
                     block45 : {
                      if (!$10_1) {
                       break block45
                      }
                      $14_1 = $10_1 << 2;
                      $1_1 = $14_1 - 4 | 0;
                      $4_1 = ($1_1 >>> 2 | 0) + 1 | 0;
                      $5_1 = $4_1 & 3;
                      block47 : {
                       block46 : {
                        if ($1_1 >>> 0 < 12) {
                         $6_1 = 0;
                         $1_1 = $8_1 + 8 | 0;
                         break block46;
                        }
                        $11_1 = $4_1 & 2147483644;
                        $6_1 = 0;
                        $1_1 = $8_1 + 8 | 0;
                        while (1) {
                         $3_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                         $4_1 = i64toi32_i32$HIGH_BITS;
                         $3_1 = $3_1 + $6_1 | 0;
                         $4_1 = $3_1 >>> 0 < $6_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
                         HEAP32[$1_1 >> 2] = $3_1;
                         $3_1 = $1_1 + 4 | 0;
                         $6_1 = $3_1;
                         $15_1 = $4_1;
                         $3_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, 10, 0) + $4_1 | 0;
                         $4_1 = i64toi32_i32$HIGH_BITS;
                         $4_1 = $3_1 >>> 0 < $15_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
                         HEAP32[$6_1 >> 2] = $3_1;
                         $3_1 = $1_1 + 8 | 0;
                         $15_1 = $3_1;
                         $6_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, 10, 0) + $4_1 | 0;
                         $3_1 = i64toi32_i32$HIGH_BITS;
                         $3_1 = $6_1 >>> 0 < $4_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                         HEAP32[$15_1 >> 2] = $6_1;
                         $4_1 = $1_1 + 12 | 0;
                         $6_1 = $4_1;
                         $15_1 = $3_1;
                         $4_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $3_1 | 0;
                         $3_1 = i64toi32_i32$HIGH_BITS;
                         $3_1 = $4_1 >>> 0 < $15_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                         HEAP32[$6_1 >> 2] = $4_1;
                         $6_1 = $3_1;
                         $1_1 = $1_1 + 16 | 0;
                         $11_1 = $11_1 - 4 | 0;
                         if ($11_1) {
                          continue
                         }
                         break;
                        };
                        if (!$5_1) {
                         break block47
                        }
                       }
                       $11_1 = $5_1 << 2;
                       while (1) {
                        $3_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                        $4_1 = i64toi32_i32$HIGH_BITS;
                        $3_1 = $3_1 + $6_1 | 0;
                        $4_1 = $3_1 >>> 0 < $6_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
                        HEAP32[$1_1 >> 2] = $3_1;
                        $1_1 = $1_1 + 4 | 0;
                        $6_1 = $4_1;
                        $11_1 = $11_1 - 4 | 0;
                        if ($11_1) {
                         continue
                        }
                        break;
                       };
                      }
                      $5_1 = $10_1;
                      if (!$6_1) {
                       break block45
                      }
                      if (($5_1 | 0) == 40) {
                       break block9
                      }
                      HEAP32[$14_1 + ($8_1 + 8 | 0) >> 2] = $6_1;
                      $5_1 = $5_1 + 1 | 0;
                     }
                     HEAP32[$8_1 + 168 >> 2] = $5_1;
                     block48 : {
                      if (!$13_1) {
                       break block48
                      }
                      $14_1 = $13_1 << 2;
                      $1_1 = $14_1 - 4 | 0;
                      $4_1 = ($1_1 >>> 2 | 0) + 1 | 0;
                      $10_1 = $4_1 & 3;
                      block50 : {
                       block49 : {
                        if ($1_1 >>> 0 < 12) {
                         $6_1 = 0;
                         $1_1 = $8_1 + 176 | 0;
                         break block49;
                        }
                        $11_1 = $4_1 & 2147483644;
                        $6_1 = 0;
                        $1_1 = $8_1 + 176 | 0;
                        while (1) {
                         $3_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                         $4_1 = i64toi32_i32$HIGH_BITS;
                         $3_1 = $3_1 + $6_1 | 0;
                         $4_1 = $3_1 >>> 0 < $6_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
                         HEAP32[$1_1 >> 2] = $3_1;
                         $3_1 = $1_1 + 4 | 0;
                         $7_1 = $3_1;
                         $6_1 = $4_1;
                         $3_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, 10, 0) + $4_1 | 0;
                         $4_1 = i64toi32_i32$HIGH_BITS;
                         $4_1 = $3_1 >>> 0 < $6_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
                         HEAP32[$7_1 >> 2] = $3_1;
                         $3_1 = $1_1 + 8 | 0;
                         $6_1 = $3_1;
                         $7_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, 10, 0) + $4_1 | 0;
                         $3_1 = i64toi32_i32$HIGH_BITS;
                         $3_1 = $7_1 >>> 0 < $4_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                         HEAP32[$6_1 >> 2] = $7_1;
                         $4_1 = $1_1 + 12 | 0;
                         $7_1 = $4_1;
                         $6_1 = $3_1;
                         $4_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $3_1 | 0;
                         $3_1 = i64toi32_i32$HIGH_BITS;
                         $3_1 = $4_1 >>> 0 < $6_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                         HEAP32[$7_1 >> 2] = $4_1;
                         $6_1 = $3_1;
                         $1_1 = $1_1 + 16 | 0;
                         $11_1 = $11_1 - 4 | 0;
                         if ($11_1) {
                          continue
                         }
                         break;
                        };
                        if (!$10_1) {
                         break block50
                        }
                       }
                       $11_1 = $10_1 << 2;
                       while (1) {
                        $3_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                        $4_1 = i64toi32_i32$HIGH_BITS;
                        $3_1 = $3_1 + $6_1 | 0;
                        $4_1 = $3_1 >>> 0 < $6_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
                        HEAP32[$1_1 >> 2] = $3_1;
                        $1_1 = $1_1 + 4 | 0;
                        $6_1 = $4_1;
                        $11_1 = $11_1 - 4 | 0;
                        if ($11_1) {
                         continue
                        }
                        break;
                       };
                      }
                      if (!$6_1) {
                       $7_1 = $13_1;
                       break block48;
                      }
                      if (($13_1 | 0) == 40) {
                       break block9
                      }
                      HEAP32[$14_1 + ($8_1 + 176 | 0) >> 2] = $6_1;
                      $7_1 = $13_1 + 1 | 0;
                     }
                     HEAP32[$8_1 + 336 >> 2] = $7_1;
                     block51 : {
                      if (!$12_1) {
                       $12_1 = 0;
                       break block51;
                      }
                      $13_1 = $12_1 << 2;
                      $1_1 = $13_1 - 4 | 0;
                      $4_1 = ($1_1 >>> 2 | 0) + 1 | 0;
                      $10_1 = $4_1 & 3;
                      block53 : {
                       block52 : {
                        if ($1_1 >>> 0 < 12) {
                         $6_1 = 0;
                         $1_1 = $8_1 + 344 | 0;
                         break block52;
                        }
                        $11_1 = $4_1 & 2147483644;
                        $6_1 = 0;
                        $1_1 = $8_1 + 344 | 0;
                        while (1) {
                         $3_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                         $4_1 = i64toi32_i32$HIGH_BITS;
                         $3_1 = $3_1 + $6_1 | 0;
                         $4_1 = $3_1 >>> 0 < $6_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
                         HEAP32[$1_1 >> 2] = $3_1;
                         $3_1 = $1_1 + 4 | 0;
                         $7_1 = $3_1;
                         $6_1 = $4_1;
                         $3_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, 10, 0) + $4_1 | 0;
                         $4_1 = i64toi32_i32$HIGH_BITS;
                         $4_1 = $3_1 >>> 0 < $6_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
                         HEAP32[$7_1 >> 2] = $3_1;
                         $3_1 = $1_1 + 8 | 0;
                         $6_1 = $3_1;
                         $7_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, 10, 0) + $4_1 | 0;
                         $3_1 = i64toi32_i32$HIGH_BITS;
                         $3_1 = $7_1 >>> 0 < $4_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                         HEAP32[$6_1 >> 2] = $7_1;
                         $4_1 = $1_1 + 12 | 0;
                         $7_1 = $4_1;
                         $6_1 = $3_1;
                         $4_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $3_1 | 0;
                         $3_1 = i64toi32_i32$HIGH_BITS;
                         $3_1 = $4_1 >>> 0 < $6_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                         HEAP32[$7_1 >> 2] = $4_1;
                         $6_1 = $3_1;
                         $1_1 = $1_1 + 16 | 0;
                         $11_1 = $11_1 - 4 | 0;
                         if ($11_1) {
                          continue
                         }
                         break;
                        };
                        if (!$10_1) {
                         break block53
                        }
                       }
                       $11_1 = $10_1 << 2;
                       while (1) {
                        $3_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                        $4_1 = i64toi32_i32$HIGH_BITS;
                        $3_1 = $3_1 + $6_1 | 0;
                        $4_1 = $3_1 >>> 0 < $6_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
                        HEAP32[$1_1 >> 2] = $3_1;
                        $1_1 = $1_1 + 4 | 0;
                        $6_1 = $4_1;
                        $11_1 = $11_1 - 4 | 0;
                        if ($11_1) {
                         continue
                        }
                        break;
                       };
                      }
                      if (!$6_1) {
                       break block51
                      }
                      if (($12_1 | 0) == 40) {
                       break block9
                      }
                      HEAP32[$13_1 + ($8_1 + 344 | 0) >> 2] = $6_1;
                      $12_1 = $12_1 + 1 | 0;
                     }
                     HEAP32[$8_1 + 504 >> 2] = $12_1;
                     $10_1 = $5_1 >>> 0 > $21_1 >>> 0 ? $5_1 : $21_1;
                     if ($10_1 >>> 0 < 41) {
                      continue
                     }
                     break;
                    };
                   }
                   break block27;
                  }
                  if (($5_1 | 0) >= ($20_1 | 0)) {
                   break block54
                  }
                  $78($8_1 + 8 | 0, 1);
                  $1_1 = HEAP32[$8_1 + 168 >> 2];
                  $1_1 = $1_1 >>> 0 > $17_1 >>> 0 ? $1_1 : $17_1;
                  if ($1_1 >>> 0 >= 41) {
                   break block10
                  }
                  if (!$1_1) {
                   break block44
                  }
                  $1_1 = $1_1 << 2;
                  $3_1 = $8_1 + 504 | 0;
                  $10_1 = $8_1 + 4 | 0;
                  while (1) {
                   $5_1 = HEAP32[$1_1 + $10_1 >> 2];
                   $12_1 = HEAP32[$1_1 + $3_1 >> 2];
                   if (($5_1 | 0) == ($12_1 | 0)) {
                    $1_1 = $1_1 - 4 | 0;
                    if ($1_1) {
                     continue
                    }
                    break block44;
                   }
                   break;
                  };
                  if ($5_1 >>> 0 < $12_1 >>> 0) {
                   break block54
                  }
                 }
                 $10_1 = $2_1 + $9_1 | 0;
                 $7_1 = 0;
                 $1_1 = $4_1;
                 block55 : {
                  while (1) {
                   $3_1 = $1_1 + $2_1 | 0;
                   if (HEAPU8[$3_1 | 0] == 57) {
                    $7_1 = $7_1 + 1 | 0;
                    $1_1 = $1_1 - 1 | 0;
                    if (($1_1 | 0) != -1) {
                     continue
                    }
                    break block55;
                   }
                   break;
                  };
                  HEAP8[$3_1 | 0] = HEAPU8[$3_1 | 0] + 1;
                  if (!$7_1) {
                   break block54
                  }
                  $100($3_1 + 1 | 0, 48, $7_1);
                  break block54;
                 }
                 HEAP8[$2_1 | 0] = 49;
                 if ($4_1) {
                  $100($2_1 + 1 | 0, 48, $4_1)
                 }
                 if ($9_1 >>> 0 >= 17) {
                  break block56
                 }
                 HEAP8[$10_1 | 0] = 48;
                 $18_1 = $18_1 + 1 | 0;
                 $9_1 = $4_1 + 2 | 0;
                }
                if ($9_1 >>> 0 <= 17) {
                 break block57
                }
                $75(0, $9_1, 17, 1054868);
                wasm2js_trap();
               }
               $67(1054056, 28, 1054772);
               wasm2js_trap();
              }
              $67(1054248, 29, 1054788);
              wasm2js_trap();
             }
             $67(1054296, 28, 1054804);
             wasm2js_trap();
            }
            $67(1054540, 54, 1054900);
            wasm2js_trap();
           }
           $67(1054468, 55, 1054884);
           wasm2js_trap();
          }
          $75(0, $4_1, 40, 1052260);
          wasm2js_trap();
         }
         $76(17, 17, 1054836);
         wasm2js_trap();
        }
        $76($9_1, 17, 1054852);
        wasm2js_trap();
       }
       HEAP16[$0_1 + 8 >> 1] = $18_1;
       HEAP32[$0_1 + 4 >> 2] = $9_1;
       HEAP32[$0_1 >> 2] = $2_1;
       global$0 = $8_1 + 1328 | 0;
       return;
      }
      $75(0, $10_1, 40, 1052260);
      wasm2js_trap();
     }
     $76(40, 40, 1052260);
     wasm2js_trap();
    }
    $75(0, $1_1, 40, 1052260);
    wasm2js_trap();
   }
   $67(1052231, 26, 1052260);
   wasm2js_trap();
  }
  $75(0, $9_1, 40, 1052260);
  wasm2js_trap();
 }
 
 function $72($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return $83($1_1, HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $73($0_1, $1_1, $2_1, $3_1) {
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
 
 function $74($0_1, $1_1, $2_1) {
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
   $36($2_1, 1051436, HEAP32[$1_1 + 4 >> 2], HEAPU8[$0_1 + 8 | 0], HEAPU8[$0_1 + 9 | 0]);
   wasm2js_trap();
  }
  HEAP32[$0_1 >> 2] = -1;
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $2_1 = $0_1;
  $0_1 = HEAP32[$1_1 + 8 >> 2];
  $36($2_1, 1051464, HEAP32[$1_1 + 4 >> 2], HEAPU8[$0_1 + 8 | 0], HEAPU8[$0_1 + 9 | 0]);
  wasm2js_trap();
 }
 
 function $75($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0;
  $4_1 = global$0 - 32 | 0;
  global$0 = $4_1;
  block2 : {
   if ($0_1 >>> 0 <= $2_1 >>> 0) {
    if ($1_1 >>> 0 > $2_1 >>> 0) {
     break block2
    }
    if ($0_1 >>> 0 <= $1_1 >>> 0) {
     break block2
    }
    HEAP32[$4_1 + 8 >> 2] = $0_1;
    HEAP32[$4_1 + 12 >> 2] = $1_1;
    HEAP32[$4_1 + 24 >> 2] = $4_1 + 12;
    HEAP32[$4_1 + 28 >> 2] = 35;
    HEAP32[$4_1 + 16 >> 2] = $4_1 + 8;
    HEAP32[$4_1 + 20 >> 2] = 35;
    $74(1048581, $4_1 + 16 | 0, $3_1);
    wasm2js_trap();
   }
   HEAP32[$4_1 + 8 >> 2] = $0_1;
   HEAP32[$4_1 + 12 >> 2] = $2_1;
   HEAP32[$4_1 + 24 >> 2] = $4_1 + 12;
   HEAP32[$4_1 + 28 >> 2] = 35;
   HEAP32[$4_1 + 16 >> 2] = $4_1 + 8;
   HEAP32[$4_1 + 20 >> 2] = 35;
   $74(1048676, $4_1 + 16 | 0, $3_1);
   wasm2js_trap();
  }
  HEAP32[$4_1 + 8 >> 2] = $1_1;
  HEAP32[$4_1 + 12 >> 2] = $2_1;
  HEAP32[$4_1 + 24 >> 2] = $4_1 + 12;
  HEAP32[$4_1 + 28 >> 2] = 35;
  HEAP32[$4_1 + 16 >> 2] = $4_1 + 8;
  HEAP32[$4_1 + 20 >> 2] = 35;
  $74(1048733, $4_1 + 16 | 0, $3_1);
  wasm2js_trap();
 }
 
 function $76($0_1, $1_1, $2_1) {
  var $3_1 = 0;
  $3_1 = global$0 - 32 | 0;
  global$0 = $3_1;
  HEAP32[$3_1 + 12 >> 2] = $1_1;
  HEAP32[$3_1 + 8 >> 2] = $0_1;
  HEAP32[$3_1 + 24 >> 2] = $3_1 + 8;
  HEAP32[$3_1 + 28 >> 2] = 35;
  HEAP32[$3_1 + 16 >> 2] = $3_1 + 12;
  HEAP32[$3_1 + 20 >> 2] = 35;
  $74(1048621, $3_1 + 16 | 0, $2_1);
  wasm2js_trap();
 }
 
 function $77($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0;
  $9_1 = global$0 - 160 | 0;
  global$0 = $9_1;
  $100($9_1, 0, 160);
  block : {
   block1 : {
    $5_1 = HEAP32[$0_1 + 160 >> 2];
    if ($5_1 >>> 0 >= $2_1 >>> 0) {
     if ($5_1 >>> 0 >= 41) {
      break block
     }
     $16_1 = ($2_1 << 2) + $1_1 | 0;
     block2 : {
      block3 : {
       if ($5_1) {
        $19_1 = $5_1 + 1 | 0;
        $17_1 = $5_1 << 2;
        while (1) {
         $3_1 = ($7_1 << 2) + $9_1 | 0;
         while (1) {
          $2_1 = $7_1;
          $6_1 = $3_1;
          if (($1_1 | 0) == ($16_1 | 0)) {
           break block1
          }
          $3_1 = $3_1 + 4 | 0;
          $7_1 = $2_1 + 1 | 0;
          $15_1 = HEAP32[$1_1 >> 2];
          $11_1 = $1_1 + 4 | 0;
          $1_1 = $11_1;
          if (!$15_1) {
           continue
          }
          break;
         };
         $4_1 = 0;
         $13_1 = $17_1;
         $1_1 = $2_1;
         $3_1 = $0_1;
         while (1) {
          if ($1_1 >>> 0 >= 40) {
           break block2
          }
          $12_1 = HEAP32[$6_1 >> 2];
          $10_1 = $12_1 + $4_1 | 0;
          $4_1 = $10_1 >>> 0 < $12_1 >>> 0;
          $18_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, $15_1, 0);
          $12_1 = $18_1 + $10_1 | 0;
          $4_1 = i64toi32_i32$HIGH_BITS + $4_1 | 0;
          $4_1 = $18_1 >>> 0 > $12_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
          HEAP32[$6_1 >> 2] = $12_1;
          $6_1 = $6_1 + 4 | 0;
          $1_1 = $1_1 + 1 | 0;
          $3_1 = $3_1 + 4 | 0;
          $13_1 = $13_1 - 4 | 0;
          if ($13_1) {
           continue
          }
          break;
         };
         if ($4_1) {
          $1_1 = $2_1 + $5_1 | 0;
          if ($1_1 >>> 0 >= 40) {
           break block3
          }
          HEAP32[($1_1 << 2) + $9_1 >> 2] = $4_1;
          $1_1 = $19_1;
         } else {
          $1_1 = $5_1
         }
         $1_1 = $1_1 + $2_1 | 0;
         $8_1 = $1_1 >>> 0 < $8_1 >>> 0 ? $8_1 : $1_1;
         $1_1 = $11_1;
         continue;
        };
       }
       while (1) {
        if (($1_1 | 0) == ($16_1 | 0)) {
         break block1
        }
        $6_1 = $6_1 + 1 | 0;
        $2_1 = HEAP32[$1_1 >> 2];
        $1_1 = $1_1 + 4 | 0;
        if (!$2_1) {
         continue
        }
        $2_1 = $6_1 - 1 | 0;
        $8_1 = $2_1 >>> 0 < $8_1 >>> 0 ? $8_1 : $2_1;
        continue;
       };
      }
      $76($1_1, 40, 1052260);
      wasm2js_trap();
     }
     $76($1_1, 40, 1052260);
     wasm2js_trap();
    }
    if ($5_1 >>> 0 >= 41) {
     break block
    }
    $12_1 = $2_1 + 1 | 0;
    $19_1 = $2_1 << 2;
    $16_1 = ($5_1 << 2) + $0_1 | 0;
    $3_1 = $0_1;
    block4 : {
     while (1) {
      $7_1 = ($13_1 << 2) + $9_1 | 0;
      while (1) {
       $11_1 = $13_1;
       $6_1 = $7_1;
       if (($3_1 | 0) == ($16_1 | 0)) {
        break block1
       }
       $7_1 = $6_1 + 4 | 0;
       $13_1 = $11_1 + 1 | 0;
       $17_1 = HEAP32[$3_1 >> 2];
       $15_1 = $3_1 + 4 | 0;
       $3_1 = $15_1;
       if (!$17_1) {
        continue
       }
       break;
      };
      $4_1 = 0;
      $5_1 = $19_1;
      $3_1 = $11_1;
      $7_1 = $1_1;
      while (1) {
       if ($3_1 >>> 0 >= 40) {
        break block4
       }
       $14_1 = $4_1;
       $4_1 = HEAP32[$6_1 >> 2];
       $10_1 = $14_1 + $4_1 | 0;
       $18_1 = $4_1 >>> 0 > $10_1 >>> 0;
       $14_1 = $10_1;
       $10_1 = __wasm_i64_mul(HEAP32[$7_1 >> 2], 0, $17_1, 0);
       $14_1 = $14_1 + $10_1 | 0;
       $4_1 = i64toi32_i32$HIGH_BITS + $18_1 | 0;
       HEAP32[$6_1 >> 2] = $14_1;
       $4_1 = $10_1 >>> 0 > $14_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
       $6_1 = $6_1 + 4 | 0;
       $3_1 = $3_1 + 1 | 0;
       $7_1 = $7_1 + 4 | 0;
       $5_1 = $5_1 - 4 | 0;
       if ($5_1) {
        continue
       }
       break;
      };
      block5 : {
       if ($4_1) {
        $3_1 = $2_1 + $11_1 | 0;
        if ($3_1 >>> 0 >= 40) {
         break block5
        }
        HEAP32[($3_1 << 2) + $9_1 >> 2] = $4_1;
        $3_1 = $12_1;
       } else {
        $3_1 = $2_1
       }
       $3_1 = $3_1 + $11_1 | 0;
       $8_1 = $3_1 >>> 0 < $8_1 >>> 0 ? $8_1 : $3_1;
       $3_1 = $15_1;
       continue;
      }
      break;
     };
     $76($3_1, 40, 1052260);
     wasm2js_trap();
    }
    $76($3_1, 40, 1052260);
    wasm2js_trap();
   }
   $99($0_1, $9_1, 160);
   HEAP32[$0_1 + 160 >> 2] = $8_1;
   global$0 = $9_1 + 160 | 0;
   return;
  }
  $75(0, $5_1, 40, 1052260);
  wasm2js_trap();
 }
 
 function $78($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0;
  block4 : {
   block3 : {
    if ($1_1 >>> 0 < 1280) {
     $5_1 = $1_1 >>> 5 | 0;
     block1 : {
      block : {
       $2_1 = HEAP32[$0_1 + 160 >> 2];
       if ($2_1) {
        $3_1 = $2_1 - 1 | 0;
        $7_1 = (($2_1 << 2) + $0_1 | 0) - 4 | 0;
        $4_1 = (($2_1 + $5_1 << 2) + $0_1 | 0) - 4 | 0;
        $2_1 = $2_1 >>> 0 < 41;
        while (1) {
         if (!$2_1) {
          break block
         }
         $6_1 = $3_1 + $5_1 | 0;
         if ($6_1 >>> 0 >= 40) {
          break block1
         }
         HEAP32[$4_1 >> 2] = HEAP32[$7_1 >> 2];
         $7_1 = $7_1 - 4 | 0;
         $4_1 = $4_1 - 4 | 0;
         $3_1 = $3_1 - 1 | 0;
         if (($3_1 | 0) != -1) {
          continue
         }
         break;
        };
       }
       $4_1 = $1_1 & 31;
       block2 : {
        if (!$5_1) {
         break block2
        }
        $1_1 = $5_1 << 2;
        if (!$1_1) {
         break block2
        }
        $100($0_1, 0, $1_1);
       }
       $3_1 = HEAP32[$0_1 + 160 >> 2];
       $1_1 = $3_1 + $5_1 | 0;
       if (!$4_1) {
        HEAP32[$0_1 + 160 >> 2] = $1_1;
        return $0_1;
       }
       $2_1 = $1_1 - 1 | 0;
       if ($2_1 >>> 0 > 39) {
        break block3
       }
       $7_1 = $1_1;
       $6_1 = 32 - $4_1 | 0;
       $2_1 = HEAP32[($2_1 << 2) + $0_1 >> 2] >>> $6_1 | 0;
       if (!$2_1) {
        break block4
       }
       if ($1_1 >>> 0 <= 39) {
        HEAP32[($1_1 << 2) + $0_1 >> 2] = $2_1;
        $7_1 = $1_1 + 1 | 0;
        break block4;
       }
       $76($1_1, 40, 1052260);
       wasm2js_trap();
      }
      $76($3_1, 40, 1052260);
      wasm2js_trap();
     }
     $76($6_1, 40, 1052260);
     wasm2js_trap();
    }
    $67(1052276, 29, 1052260);
    wasm2js_trap();
   }
   $76($2_1, 40, 1052260);
   wasm2js_trap();
  }
  $9_1 = $5_1 + 1 | 0;
  block5 : {
   if ($1_1 >>> 0 <= $9_1 >>> 0) {
    break block5
   }
   block6 : {
    if ($3_1 & 1) {
     $2_1 = $1_1;
     break block6;
    }
    $2_1 = $1_1 - 1 | 0;
    $8_1 = ($2_1 << 2) + $0_1 | 0;
    HEAP32[$8_1 >> 2] = HEAP32[$8_1 >> 2] << $4_1 | HEAP32[(($1_1 << 2) + $0_1 | 0) - 8 >> 2] >>> $6_1;
   }
   if (($3_1 | 0) == 2) {
    break block5
   }
   $3_1 = (($2_1 << 2) + $0_1 | 0) - 12 | 0;
   while (1) {
    $1_1 = $3_1 + 8 | 0;
    $10_1 = $1_1;
    $11_1 = HEAP32[$1_1 >> 2] << $4_1;
    $1_1 = $3_1 + 4 | 0;
    $8_1 = HEAP32[$1_1 >> 2];
    HEAP32[$10_1 >> 2] = $11_1 | $8_1 >>> $6_1;
    HEAP32[$1_1 >> 2] = $8_1 << $4_1 | HEAP32[$3_1 >> 2] >>> $6_1;
    $3_1 = $3_1 - 8 | 0;
    $2_1 = $2_1 - 2 | 0;
    if ($9_1 >>> 0 < $2_1 >>> 0) {
     continue
    }
    break;
   };
  }
  $1_1 = ($5_1 << 2) + $0_1 | 0;
  HEAP32[$1_1 >> 2] = HEAP32[$1_1 >> 2] << $4_1;
  HEAP32[$0_1 + 160 >> 2] = $7_1;
  return $0_1;
 }
 
 function $79($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
  var $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0;
  block : {
   if (!$1_1) {
    $8_1 = HEAP32[$0_1 + 8 >> 2];
    $13_1 = 45;
    $9_1 = $5_1 + 1 | 0;
    break block;
   }
   $8_1 = HEAP32[$0_1 + 8 >> 2];
   $1_1 = $8_1 & 2097152;
   $13_1 = $1_1 ? 43 : -1;
   $9_1 = ($1_1 >>> 21 | 0) + $5_1 | 0;
  }
  block1 : {
   if (!($8_1 & 8388608)) {
    $2_1 = 0;
    break block1;
   }
   block2 : {
    if ($3_1 >>> 0 >= 16) {
     $1_1 = $80($2_1, $3_1);
     break block2;
    }
    if (!$3_1) {
     $1_1 = 0;
     break block2;
    }
    $7_1 = $3_1 & 3;
    $1_1 = 0;
    if ($3_1 >>> 0 >= 4) {
     $11_1 = $3_1 & 12;
     while (1) {
      $10_1 = $1_1;
      $1_1 = $2_1 + $6_1 | 0;
      $1_1 = ((($10_1 + (HEAP8[$1_1 | 0] > -65) | 0) + (HEAP8[$1_1 + 1 | 0] > -65) | 0) + (HEAP8[$1_1 + 2 | 0] > -65) | 0) + (HEAP8[$1_1 + 3 | 0] > -65) | 0;
      $6_1 = $6_1 + 4 | 0;
      if (($11_1 | 0) != ($6_1 | 0)) {
       continue
      }
      break;
     };
     if (!$7_1) {
      break block2
     }
    }
    $6_1 = $2_1 + $6_1 | 0;
    while (1) {
     $1_1 = (HEAP8[$6_1 | 0] > -65) + $1_1 | 0;
     $6_1 = $6_1 + 1 | 0;
     $7_1 = $7_1 - 1 | 0;
     if ($7_1) {
      continue
     }
     break;
    };
   }
   $9_1 = $1_1 + $9_1 | 0;
  }
  block9 : {
   block7 : {
    block10 : {
     block11 : {
      block8 : {
       block3 : {
        block6 : {
         block5 : {
          block4 : {
           $6_1 = HEAPU16[$0_1 + 12 >> 1];
           if ($6_1 >>> 0 > $9_1 >>> 0) {
            if ($8_1 & 16777216) {
             break block3
            }
            $7_1 = $6_1 - $9_1 | 0;
            $9_1 = 0;
            switch (($8_1 >>> 29 & 3) - 1 | 0) {
            case 0:
            case 2:
             break block4;
            case 1:
             break block5;
            default:
             break block6;
            };
           }
           $1_1 = HEAP32[$0_1 >> 2];
           $0_1 = HEAP32[$0_1 + 4 >> 2];
           if (!$81($1_1, $0_1, $13_1, $2_1, $3_1)) {
            break block7
           }
           return 1;
          }
          $9_1 = $7_1;
          break block6;
         }
         $9_1 = ($7_1 & 65534) >>> 1 | 0;
        }
        $11_1 = $8_1 & 2097151;
        $6_1 = HEAP32[$0_1 + 4 >> 2];
        $0_1 = HEAP32[$0_1 >> 2];
        $10_1 = $9_1 & 65535;
        if (!$10_1) {
         break block8
        }
        $12_1 = HEAP32[$6_1 + 16 >> 2];
        $1_1 = 0;
        $8_1 = 1;
        while (1) {
         if (FUNCTION_TABLE[$12_1 | 0]($0_1, $11_1) | 0) {
          break block9
         }
         $1_1 = $1_1 + 1 | 0;
         if ($10_1 >>> 0 > ($1_1 & 65535) >>> 0) {
          continue
         }
         break;
        };
        break block8;
       }
       $7_1 = $0_1;
       $0_1 = HEAP32[$0_1 + 12 >> 2];
       $11_1 = HEAP32[$7_1 + 8 >> 2];
       HEAP32[$7_1 + 8 >> 2] = $11_1 & -1612709888 | 536870960;
       $8_1 = 1;
       $10_1 = HEAP32[$7_1 >> 2];
       $12_1 = HEAP32[$7_1 + 4 >> 2];
       if ($81($10_1, $12_1, $13_1, $2_1, $3_1)) {
        break block9
       }
       if (($6_1 | 0) == ($9_1 & 65535)) {
        break block10
       }
       $2_1 = HEAP32[$12_1 + 16 >> 2];
       $1_1 = 0;
       $3_1 = $6_1 - $9_1 & 65535;
       break block11;
      }
      $8_1 = 1;
      if ($81($0_1, $6_1, $13_1, $2_1, $3_1)) {
       break block9
      }
      if (FUNCTION_TABLE[HEAP32[$6_1 + 12 >> 2]]($0_1, $4_1, $5_1) | 0) {
       break block9
      }
      if (($7_1 & 65535) == ($9_1 & 65535)) {
       return 0
      }
      $2_1 = HEAP32[$6_1 + 16 >> 2];
      $1_1 = 0;
      $3_1 = $7_1 - $9_1 & 65535;
      while (1) {
       $8_1 = FUNCTION_TABLE[$2_1 | 0]($0_1, $11_1) | 0;
       if ($8_1) {
        break block9
       }
       $1_1 = $1_1 + 1 | 0;
       if ($3_1 >>> 0 > ($1_1 & 65535) >>> 0) {
        continue
       }
       break;
      };
      break block9;
     }
     while (1) {
      if (!(FUNCTION_TABLE[$2_1 | 0]($10_1, 48) | 0)) {
       $1_1 = $1_1 + 1 | 0;
       if ($3_1 >>> 0 > ($1_1 & 65535) >>> 0) {
        continue
       }
       break block10;
      }
      break;
     };
     return 1;
    }
    if (FUNCTION_TABLE[HEAP32[$12_1 + 12 >> 2]]($10_1, $4_1, $5_1) | 0) {
     break block9
    }
    HEAP32[$7_1 + 8 >> 2] = $11_1;
    HEAP32[$7_1 + 12 >> 2] = $0_1;
    return 0;
   }
   $8_1 = FUNCTION_TABLE[HEAP32[$0_1 + 12 >> 2]]($1_1, $4_1, $5_1) | 0;
  }
  return $8_1;
 }
 
 function $80($0_1, $1_1) {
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
 
 function $81($0_1, $1_1, $2_1, $3_1, $4_1) {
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
 
 function $82($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0;
  $6_1 = global$0 - 16 | 0;
  global$0 = $6_1;
  block1 : {
   block : {
    $3_1 = HEAP32[$2_1 + 4 >> 2];
    if (!$3_1) {
     break block
    }
    if (!(FUNCTION_TABLE[HEAP32[$1_1 + 12 >> 2]]($0_1, HEAP32[$2_1 >> 2], $3_1) | 0)) {
     break block
    }
    $3_1 = 1;
    break block1;
   }
   $3_1 = HEAP32[$2_1 + 12 >> 2];
   if ($3_1) {
    $5_1 = HEAP32[$2_1 + 8 >> 2];
    $9_1 = $5_1 + Math_imul($3_1, 12) | 0;
    while (1) {
     block6 : {
      block2 : {
       switch (HEAPU16[$5_1 >> 1] - 1 | 0) {
       default:
        $2_1 = HEAP32[$5_1 + 4 >> 2];
        block5 : {
         if ($2_1 >>> 0 >= 65) {
          $4_1 = HEAP32[$1_1 + 12 >> 2];
          while (1) {
           $3_1 = 1;
           if (FUNCTION_TABLE[$4_1 | 0]($0_1, 1052305, 64) | 0) {
            break block1
           }
           $2_1 = $2_1 + -64 | 0;
           if ($2_1 >>> 0 > 64) {
            continue
           }
           break;
          };
          break block5;
         }
         if (!$2_1) {
          break block6
         }
        }
        if (!(FUNCTION_TABLE[HEAP32[$1_1 + 12 >> 2]]($0_1, 1052305, $2_1) | 0)) {
         break block6
        }
        $3_1 = 1;
        break block1;
       case 1:
        if (!(FUNCTION_TABLE[HEAP32[$1_1 + 12 >> 2]]($0_1, HEAP32[$5_1 + 4 >> 2], HEAP32[$5_1 + 8 >> 2]) | 0)) {
         break block6
        }
        $3_1 = 1;
        break block1;
       case 0:
        break block2;
       };
      }
      $3_1 = HEAPU16[$5_1 + 2 >> 1];
      HEAP8[$6_1 + 12 | 0] = 0;
      HEAP32[$6_1 + 8 >> 2] = 0;
      if ($3_1) {
       $2_1 = (($3_1 + 393206 & $3_1 + 524188 ^ $3_1 + 916504 & $3_1 + 514288) >>> 17 | 0) + 1 | 0
      } else {
       $2_1 = 1
      }
      $7_1 = $2_1 - 1 | 0;
      $4_1 = $7_1 + ($6_1 + 8 | 0) | 0;
      $8_1 = ($3_1 >>> 0) / 10 | 0;
      HEAP8[$4_1 | 0] = $3_1 - Math_imul($8_1, 10) | 48;
      block7 : {
       if (!$7_1) {
        break block7
       }
       HEAP8[$4_1 - 1 | 0] = ($8_1 >>> 0) % 10 | 48;
       if (($2_1 | 0) == 2) {
        break block7
       }
       HEAP8[$4_1 - 2 | 0] = (($3_1 >>> 0) / 100 >>> 0) % 10 | 48;
       if (($2_1 | 0) == 3) {
        break block7
       }
       HEAP8[$4_1 - 3 | 0] = (($3_1 >>> 0) / 1e3 >>> 0) % 10 | 48;
       if (($2_1 | 0) == 4) {
        break block7
       }
       HEAP8[$4_1 - 4 | 0] = ($3_1 >>> 0) / 1e4 | 48;
       if (($2_1 | 0) == 5) {
        break block7
       }
       HEAP8[$4_1 - 5 | 0] = 48;
       if (($2_1 | 0) == 6) {
        break block7
       }
       HEAP8[$4_1 - 6 | 0] = 48;
       if (($2_1 | 0) == 7) {
        break block7
       }
       HEAP8[$4_1 - 7 | 0] = 48;
      }
      if (!(FUNCTION_TABLE[HEAP32[$1_1 + 12 >> 2]]($0_1, $6_1 + 8 | 0, $2_1) | 0)) {
       break block6
      }
      $3_1 = 1;
      break block1;
     }
     $5_1 = $5_1 + 12 | 0;
     if (($9_1 | 0) != ($5_1 | 0)) {
      continue
     }
     break;
    };
   }
   $3_1 = 0;
  }
  global$0 = $6_1 + 16 | 0;
  return $3_1;
 }
 
 function $83($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0;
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
         $4_1 = HEAPU16[$0_1 + 14 >> 1];
         if ($4_1) {
          break block1
         }
         $2_1 = 0;
         break block2;
        }
        if ($2_1 >>> 0 >= 16) {
         $4_1 = $80($1_1, $2_1);
         break block3;
        }
        if (!$2_1) {
         break block3
        }
        $5_1 = $2_1 & 3;
        if ($2_1 >>> 0 >= 4) {
         $6_1 = $2_1 & 12;
         while (1) {
          $10_1 = $4_1;
          $4_1 = $1_1 + $3_1 | 0;
          $4_1 = ((($10_1 + (HEAP8[$4_1 | 0] > -65) | 0) + (HEAP8[$4_1 + 1 | 0] > -65) | 0) + (HEAP8[$4_1 + 2 | 0] > -65) | 0) + (HEAP8[$4_1 + 3 | 0] > -65) | 0;
          $3_1 = $3_1 + 4 | 0;
          if (($6_1 | 0) != ($3_1 | 0)) {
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
       $5_1 = $4_1;
       while (1) {
        if (($3_1 | 0) == ($9_1 | 0)) {
         break block4
        }
        $6_1 = $3_1;
        $3_1 = $3_1 + 1 | 0;
        $8_1 = HEAP8[$6_1 | 0];
        block5 : {
         if (($8_1 | 0) >= 0) {
          break block5
         }
         $3_1 = $6_1 + 2 | 0;
         if ($8_1 >>> 0 < 4294967264) {
          break block5
         }
         $3_1 = $6_1 + ($8_1 >>> 0 > 4294967279 ? 4 : 3) | 0;
        }
        $2_1 = ($3_1 - $6_1 | 0) + $2_1 | 0;
        $5_1 = $5_1 - 1 | 0;
        if ($5_1) {
         continue
        }
        break;
       };
      }
      $5_1 = 0;
     }
     $4_1 = $4_1 - $5_1 | 0;
    }
    $3_1 = HEAPU16[$0_1 + 12 >> 1];
    if ($3_1 >>> 0 <= $4_1 >>> 0) {
     break block
    }
    $5_1 = $3_1 - $4_1 | 0;
    $3_1 = 0;
    block8 : {
     block7 : {
      switch (($7_1 >>> 29 & 3) - 1 | 0) {
      case 0:
       $3_1 = $5_1;
       break block8;
      case 1:
       break block7;
      default:
       break block8;
      };
     }
     $3_1 = ($5_1 & 65534) >>> 1 | 0;
    }
    $8_1 = $7_1 & 2097151;
    $6_1 = HEAP32[$0_1 + 4 >> 2];
    $7_1 = HEAP32[$0_1 >> 2];
    $9_1 = $3_1 & 65535;
    if ($9_1) {
     $10_1 = HEAP32[$6_1 + 16 >> 2];
     $4_1 = 0;
     $0_1 = 1;
     while (1) {
      if (FUNCTION_TABLE[$10_1 | 0]($7_1, $8_1) | 0) {
       break block9
      }
      $4_1 = $4_1 + 1 | 0;
      if (($4_1 & 65535) >>> 0 < $9_1 >>> 0) {
       continue
      }
      break;
     };
    }
    if (FUNCTION_TABLE[HEAP32[$6_1 + 12 >> 2]]($7_1, $1_1, $2_1) | 0) {
     return 1
    }
    if (($5_1 & 65535) == ($3_1 & 65535)) {
     return 0
    }
    $1_1 = HEAP32[$6_1 + 16 >> 2];
    $4_1 = 0;
    $2_1 = $5_1 - $3_1 & 65535;
    while (1) {
     $0_1 = FUNCTION_TABLE[$1_1 | 0]($7_1, $8_1) | 0;
     if ($0_1) {
      break block9
     }
     $4_1 = $4_1 + 1 | 0;
     if ($2_1 >>> 0 > ($4_1 & 65535) >>> 0) {
      continue
     }
     break;
    };
    break block9;
   }
   $0_1 = FUNCTION_TABLE[HEAP32[HEAP32[$0_1 + 4 >> 2] + 12 >> 2]](HEAP32[$0_1 >> 2], $1_1, $2_1) | 0;
  }
  return $0_1;
 }
 
 function $84($0_1, $1_1) {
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
    $7_1 = HEAPU8[$7_1 + 1052380 | 0] | HEAPU8[$7_1 + 1052381 | 0] << 8;
    HEAP8[$4_1 | 0] = $7_1;
    HEAP8[$4_1 + 1 | 0] = $7_1 >>> 8;
    $2_1 = $2_1 - 2 | 0;
    $4_1 = ($9_1 - Math_imul($10_1, 100) & 65535) << 1;
    $4_1 = HEAPU8[$4_1 + 1052380 | 0] | HEAPU8[$4_1 + 1052381 | 0] << 8;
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
   $2_1 = HEAPU8[$2_1 + 1052380 | 0] | HEAPU8[$2_1 + 1052381 | 0] << 8;
   HEAP8[$6_1 | 0] = $2_1;
   HEAP8[$6_1 + 1 | 0] = $2_1 >>> 8;
  }
  if (!($0_1 ? 0 : $8_1)) {
   $3_1 = $3_1 - 1 | 0;
   HEAP8[$3_1 + ($5_1 + 6 | 0) | 0] = HEAPU8[($0_1 << 1) + 1052381 | 0];
  }
  $0_1 = $79($1_1, 1, 1, 0, ($5_1 + 6 | 0) + $3_1 | 0, 10 - $3_1 | 0);
  global$0 = $5_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $85($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  HEAP32[$1_1 >> 2] = $1_1 + 15;
  HEAP32[$1_1 + 4 >> 2] = 36;
  $74(1049069, $1_1, $0_1);
  wasm2js_trap();
 }
 
 function $86($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return $83($1_1, 1055210, 24) | 0;
 }
 
 function $87($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  HEAP32[$1_1 >> 2] = $1_1 + 15;
  HEAP32[$1_1 + 4 >> 2] = 37;
  $74(1049069, $1_1, $0_1);
  wasm2js_trap();
 }
 
 function $88($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return $83($1_1, 1055178, 32) | 0;
 }
 
 function $89($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$0_1 + 4 >> 2] + 12 >> 2]](HEAP32[$0_1 >> 2], $1_1) | 0;
 }
 
 function $90($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return $73(HEAP32[$1_1 >> 2], HEAP32[$1_1 + 4 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $91($0_1) {
  $74(1052581, 51, $0_1);
  wasm2js_trap();
 }
 
 function $92($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1, $9_1, $10_1, $11_1) {
  var $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0;
  block2 : {
   block8 : {
    block3 : {
     block : {
      block1 : {
       block7 : {
        block5 : {
         block4 : {
          if (($9_1 | 0) == ($11_1 | 0) & $8_1 >>> 0 > $10_1 >>> 0 | $9_1 >>> 0 > $11_1 >>> 0) {
           $12_1 = $9_1 - (($8_1 >>> 0 < $10_1 >>> 0) + $11_1 | 0) | 0;
           if (($11_1 | 0) == ($12_1 | 0) & $10_1 >>> 0 >= $8_1 - $10_1 >>> 0 | $11_1 >>> 0 > $12_1 >>> 0) {
            break block
           }
           $12_1 = $9_1 - (($6_1 >>> 0 > $8_1 >>> 0) + $7_1 | 0) | 0;
           if (($12_1 | 0) == ($7_1 | 0) & $8_1 - $6_1 >>> 0 > $6_1 >>> 0 | $7_1 >>> 0 < $12_1 >>> 0) {
            $12_1 = $6_1 << 1;
            $15_1 = $8_1 - $12_1 | 0;
            $14_1 = $9_1 - (($7_1 << 1 | $6_1 >>> 31) + ($8_1 >>> 0 < $12_1 >>> 0) | 0) | 0;
            $12_1 = $11_1 << 1 | $10_1 >>> 31;
            if (($14_1 | 0) == ($12_1 | 0) & $10_1 << 1 >>> 0 <= $15_1 >>> 0 | $12_1 >>> 0 < $14_1 >>> 0) {
             break block1
            }
           }
           if (($7_1 | 0) == ($11_1 | 0) & $6_1 >>> 0 <= $10_1 >>> 0 | $7_1 >>> 0 < $11_1 >>> 0) {
            break block2
           }
           $14_1 = $6_1 - $10_1 | 0;
           $12_1 = $8_1 - $14_1 | 0;
           $6_1 = $7_1 - (($6_1 >>> 0 < $10_1 >>> 0) + $11_1 | 0) | 0;
           $7_1 = $9_1 - ($6_1 + ($8_1 >>> 0 < $14_1 >>> 0) | 0) | 0;
           if (($7_1 | 0) == ($6_1 | 0) & $12_1 >>> 0 > $14_1 >>> 0 | $6_1 >>> 0 < $7_1 >>> 0) {
            break block2
           }
           if ($2_1 >>> 0 < $3_1 >>> 0) {
            break block3
           }
           $6_1 = $1_1 + $3_1 | 0;
           if ($3_1) {
            break block4
           }
           $13_1 = 49;
           break block5;
          }
          HEAP32[$0_1 >> 2] = 0;
          return;
         }
         block6 : {
          while (1) {
           $7_1 = $6_1 + $13_1 | 0;
           if (HEAPU8[$7_1 - 1 | 0] == 57) {
            $13_1 = $13_1 - 1 | 0;
            if ($13_1 + $3_1 | 0) {
             continue
            }
            break block6;
           }
           break;
          };
          $5_1 = $7_1 - 1 | 0;
          HEAP8[$5_1 | 0] = HEAPU8[$5_1 | 0] + 1;
          $5_1 = 0 - $13_1 | 0;
          if (!$5_1) {
           break block7
          }
          $100($7_1, 48, $5_1);
          break block7;
         }
         HEAP8[$1_1 | 0] = 49;
         $13_1 = 48;
         $7_1 = $3_1 - 1 | 0;
         if (!$7_1) {
          break block5
         }
         $100($1_1 + 1 | 0, 48, $7_1);
        }
        $4_1 = $4_1 + 1 << 16 >> 16;
        if (($4_1 | 0) <= $5_1 << 16 >> 16) {
         break block7
        }
        if ($2_1 >>> 0 <= $3_1 >>> 0) {
         break block7
        }
        HEAP8[$6_1 | 0] = $13_1;
        $3_1 = $3_1 + 1 | 0;
       }
       if ($2_1 >>> 0 >= $3_1 >>> 0) {
        break block8
       }
       $75(0, $3_1, $2_1, 1055112);
       wasm2js_trap();
      }
      if ($2_1 >>> 0 >= $3_1 >>> 0) {
       break block8
      }
      $75(0, $3_1, $2_1, 1055144);
      wasm2js_trap();
     }
     HEAP32[$0_1 >> 2] = 0;
     return;
    }
    $75(0, $3_1, $2_1, 1055128);
    wasm2js_trap();
   }
   HEAP16[$0_1 + 8 >> 1] = $4_1;
   HEAP32[$0_1 + 4 >> 2] = $3_1;
   HEAP32[$0_1 >> 2] = $1_1;
   return;
  }
  HEAP32[$0_1 >> 2] = 0;
 }
 
 function $93($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0;
  block3 : {
   block1 : {
    block : {
     if ($1_1 >>> 0 >= 8) {
      $2_1 = $1_1 & 7;
      if (!$2_1) {
       break block
      }
      $7_1 = HEAP32[$0_1 + 160 >> 2];
      if ($7_1 >>> 0 > 40) {
       break block1
      }
      if (!$7_1) {
       HEAP32[$0_1 + 160 >> 2] = 0;
       break block;
      }
      $12_1 = $7_1 << 2;
      $3_1 = $12_1 - 4 | 0;
      $5_1 = ($3_1 >>> 2 | 0) + 1 | 0;
      $11_1 = $5_1 & 3;
      $9_1 = HEAP32[($2_1 << 2) + 1054916 >> 2] >>> $2_1 | 0;
      $2_1 = $0_1;
      block2 : {
       if ($3_1 >>> 0 >= 12) {
        $8_1 = $5_1 & 2147483644;
        while (1) {
         $10_1 = $2_1;
         $2_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, $9_1, 0);
         $4_1 = i64toi32_i32$HIGH_BITS;
         $2_1 = $2_1 + $6_1 | 0;
         $4_1 = $2_1 >>> 0 < $6_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
         HEAP32[$10_1 >> 2] = $2_1;
         $2_1 = $10_1 + 4 | 0;
         $5_1 = $2_1;
         $2_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, $9_1, 0) + $4_1 | 0;
         $3_1 = i64toi32_i32$HIGH_BITS;
         $3_1 = $2_1 >>> 0 < $4_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
         HEAP32[$5_1 >> 2] = $2_1;
         $2_1 = $10_1 + 8 | 0;
         $5_1 = $2_1;
         $4_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, $9_1, 0) + $3_1 | 0;
         $2_1 = i64toi32_i32$HIGH_BITS;
         $2_1 = $4_1 >>> 0 < $3_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
         HEAP32[$5_1 >> 2] = $4_1;
         $4_1 = $10_1 + 12 | 0;
         $3_1 = $4_1;
         $4_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, $9_1, 0) + $2_1 | 0;
         $5_1 = i64toi32_i32$HIGH_BITS;
         HEAP32[$3_1 >> 2] = $4_1;
         $6_1 = $4_1 >>> 0 < $2_1 >>> 0 ? $5_1 + 1 | 0 : $5_1;
         $2_1 = $10_1 + 16 | 0;
         $8_1 = $8_1 - 4 | 0;
         if ($8_1) {
          continue
         }
         break;
        };
        if (!$11_1) {
         break block2
        }
       }
       $8_1 = $11_1 << 2;
       while (1) {
        $3_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, $9_1, 0);
        $4_1 = i64toi32_i32$HIGH_BITS;
        $3_1 = $3_1 + $6_1 | 0;
        $4_1 = $3_1 >>> 0 < $6_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
        HEAP32[$2_1 >> 2] = $3_1;
        $2_1 = $2_1 + 4 | 0;
        $6_1 = $4_1;
        $8_1 = $8_1 - 4 | 0;
        if ($8_1) {
         continue
        }
        break;
       };
      }
      if ($6_1) {
       if (($7_1 | 0) == 40) {
        break block3
       }
       HEAP32[$0_1 + $12_1 >> 2] = $6_1;
       $7_1 = $7_1 + 1 | 0;
      }
      HEAP32[$0_1 + 160 >> 2] = $7_1;
      break block;
     }
     $7_1 = HEAP32[$0_1 + 160 >> 2];
     if ($7_1 >>> 0 > 40) {
      break block1
     }
     if (!$7_1) {
      HEAP32[$0_1 + 160 >> 2] = 0;
      return;
     }
     $1_1 = HEAP32[($1_1 << 2) + 1054916 >> 2];
     $11_1 = $7_1 << 2;
     $3_1 = $11_1 - 4 | 0;
     $5_1 = ($3_1 >>> 2 | 0) + 1 | 0;
     $10_1 = $5_1 & 3;
     $2_1 = $0_1;
     block4 : {
      if ($3_1 >>> 0 >= 12) {
       $8_1 = $5_1 & 2147483644;
       while (1) {
        $9_1 = $2_1;
        $2_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, $1_1, 0);
        $3_1 = i64toi32_i32$HIGH_BITS;
        $2_1 = $2_1 + $6_1 | 0;
        $3_1 = $2_1 >>> 0 < $6_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
        HEAP32[$9_1 >> 2] = $2_1;
        $2_1 = $9_1 + 4 | 0;
        $4_1 = $2_1;
        $5_1 = $3_1;
        $2_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, $1_1, 0) + $3_1 | 0;
        $3_1 = i64toi32_i32$HIGH_BITS;
        $3_1 = $2_1 >>> 0 < $5_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
        HEAP32[$4_1 >> 2] = $2_1;
        $2_1 = $9_1 + 8 | 0;
        $4_1 = $2_1;
        $2_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, $1_1, 0) + $3_1 | 0;
        $5_1 = i64toi32_i32$HIGH_BITS;
        $5_1 = $2_1 >>> 0 < $3_1 >>> 0 ? $5_1 + 1 | 0 : $5_1;
        HEAP32[$4_1 >> 2] = $2_1;
        $2_1 = $9_1 + 12 | 0;
        $3_1 = $2_1;
        $2_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, $1_1, 0) + $5_1 | 0;
        $4_1 = i64toi32_i32$HIGH_BITS;
        HEAP32[$3_1 >> 2] = $2_1;
        $6_1 = $2_1 >>> 0 < $5_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
        $2_1 = $9_1 + 16 | 0;
        $8_1 = $8_1 - 4 | 0;
        if ($8_1) {
         continue
        }
        break;
       };
       if (!$10_1) {
        break block4
       }
      }
      $8_1 = $10_1 << 2;
      while (1) {
       $5_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, $1_1, 0);
       $3_1 = i64toi32_i32$HIGH_BITS;
       $4_1 = $6_1 + $5_1 | 0;
       $3_1 = $4_1 >>> 0 < $6_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
       HEAP32[$2_1 >> 2] = $4_1;
       $2_1 = $2_1 + 4 | 0;
       $6_1 = $3_1;
       $8_1 = $8_1 - 4 | 0;
       if ($8_1) {
        continue
       }
       break;
      };
     }
     if ($6_1) {
      if (($7_1 | 0) == 40) {
       break block3
      }
      HEAP32[$0_1 + $11_1 >> 2] = $6_1;
      $7_1 = $7_1 + 1 | 0;
     }
     HEAP32[$0_1 + 160 >> 2] = $7_1;
     return;
    }
    block7 : {
     if ($1_1 & 8) {
      $7_1 = HEAP32[$0_1 + 160 >> 2];
      if ($7_1 >>> 0 > 40) {
       break block1
      }
      block5 : {
       if (!$7_1) {
        $7_1 = 0;
        break block5;
       }
       $10_1 = $7_1 << 2;
       $3_1 = $10_1 - 4 | 0;
       $5_1 = ($3_1 >>> 2 | 0) + 1 | 0;
       $9_1 = $5_1 & 3;
       $6_1 = 0;
       $2_1 = $0_1;
       block6 : {
        if ($3_1 >>> 0 >= 12) {
         $8_1 = $5_1 & 2147483644;
         while (1) {
          $5_1 = $2_1;
          $2_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, 390625, 0);
          $3_1 = i64toi32_i32$HIGH_BITS;
          $2_1 = $2_1 + $6_1 | 0;
          $3_1 = $2_1 >>> 0 < $6_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
          HEAP32[$5_1 >> 2] = $2_1;
          $2_1 = $5_1 + 4 | 0;
          $6_1 = $2_1;
          $4_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, 390625, 0) + $3_1 | 0;
          $2_1 = i64toi32_i32$HIGH_BITS;
          $2_1 = $4_1 >>> 0 < $3_1 >>> 0 ? $2_1 + 1 | 0 : $2_1;
          HEAP32[$6_1 >> 2] = $4_1;
          $4_1 = $5_1 + 8 | 0;
          $6_1 = $4_1;
          $4_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 390625, 0) + $2_1 | 0;
          $3_1 = i64toi32_i32$HIGH_BITS;
          $3_1 = $4_1 >>> 0 < $2_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
          HEAP32[$6_1 >> 2] = $4_1;
          $2_1 = $5_1 + 12 | 0;
          $6_1 = $2_1;
          $2_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, 390625, 0) + $3_1 | 0;
          $4_1 = i64toi32_i32$HIGH_BITS;
          HEAP32[$6_1 >> 2] = $2_1;
          $6_1 = $2_1 >>> 0 < $3_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
          $2_1 = $5_1 + 16 | 0;
          $8_1 = $8_1 - 4 | 0;
          if ($8_1) {
           continue
          }
          break;
         };
         if (!$9_1) {
          break block6
         }
        }
        $8_1 = $9_1 << 2;
        while (1) {
         $5_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, 390625, 0);
         $3_1 = i64toi32_i32$HIGH_BITS;
         $4_1 = $6_1 + $5_1 | 0;
         $3_1 = $4_1 >>> 0 < $6_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
         HEAP32[$2_1 >> 2] = $4_1;
         $2_1 = $2_1 + 4 | 0;
         $6_1 = $3_1;
         $8_1 = $8_1 - 4 | 0;
         if ($8_1) {
          continue
         }
         break;
        };
       }
       if (!$6_1) {
        break block5
       }
       if (($7_1 | 0) == 40) {
        break block7
       }
       HEAP32[$0_1 + $10_1 >> 2] = $6_1;
       $7_1 = $7_1 + 1 | 0;
      }
      HEAP32[$0_1 + 160 >> 2] = $7_1;
     }
     if ($1_1 & 16) {
      $77($0_1, 1054956, 2)
     }
     if ($1_1 & 32) {
      $77($0_1, 1054964, 3)
     }
     if ($1_1 & 64) {
      $77($0_1, 1054976, 5)
     }
     if ($1_1 & 128) {
      $77($0_1, 1054996, 10)
     }
     if ($1_1 & 256) {
      $77($0_1, 1055036, 19)
     }
     $78($0_1, $1_1);
     return;
    }
    break block3;
   }
   $75(0, $7_1, 40, 1052260);
   wasm2js_trap();
  }
  $76(40, 40, 1052260);
  wasm2js_trap();
 }
 
 function $94($0_1, $1_1) {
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
   $2_1 = HEAPU8[$2_1 + 1052380 | 0] | HEAPU8[$2_1 + 1052381 | 0] << 8;
   HEAP8[$3_1 + 14 | 0] = $2_1;
   HEAP8[$3_1 + 15 | 0] = $2_1 >>> 8;
   $2_1 = 1;
  }
  if (!($4_1 ? 0 : $0_1)) {
   $2_1 = $2_1 - 1 | 0;
   HEAP8[$2_1 + ($3_1 + 13 | 0) | 0] = HEAPU8[($4_1 << 1) + 1052381 | 0];
  }
  $0_1 = $79($1_1, 1, 1, 0, ($3_1 + 13 | 0) + $2_1 | 0, $2_1 ^ 3);
  global$0 = $3_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $95($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0;
  $6_1 = global$0 - 16 | 0;
  global$0 = $6_1;
  $2_1 = HEAP32[$0_1 >> 2];
  block1 : {
   block : {
    $0_1 = HEAP32[$1_1 + 8 >> 2];
    if (!($0_1 & 33554432)) {
     if ($0_1 & 67108864) {
      break block
     }
     $7_1 = global$0 - 32 | 0;
     global$0 = $7_1;
     $0_1 = 20;
     $9_1 = HEAP32[$2_1 >> 2];
     $2_1 = HEAP32[$2_1 + 4 >> 2];
     $14_1 = $2_1;
     $3_1 = $9_1;
     if (!$2_1 & $3_1 >>> 0 >= 1e3 | $2_1) {
      while (1) {
       $10_1 = ($7_1 + 12 | 0) + $0_1 | 0;
       $8_1 = $10_1 - 4 | 0;
       $11_1 = $3_1;
       $5_1 = $2_1;
       $3_1 = __wasm_i64_udiv($3_1, $2_1, 1e4, 0);
       $2_1 = i64toi32_i32$HIGH_BITS;
       $12_1 = $11_1 - __wasm_i64_mul($3_1, $2_1, 1e4, 0) | 0;
       $13_1 = (($12_1 & 65535) >>> 0) / 100 | 0;
       $4_1 = $13_1 << 1;
       $4_1 = HEAPU8[$4_1 + 1052380 | 0] | HEAPU8[$4_1 + 1052381 | 0] << 8;
       HEAP8[$8_1 | 0] = $4_1;
       HEAP8[$8_1 + 1 | 0] = $4_1 >>> 8;
       $8_1 = $10_1 - 2 | 0;
       $4_1 = ($12_1 - Math_imul($13_1, 100) & 65535) << 1;
       $4_1 = HEAPU8[$4_1 + 1052380 | 0] | HEAPU8[$4_1 + 1052381 | 0] << 8;
       HEAP8[$8_1 | 0] = $4_1;
       HEAP8[$8_1 + 1 | 0] = $4_1 >>> 8;
       $0_1 = $0_1 - 4 | 0;
       if (!$5_1 & $11_1 >>> 0 > 9999999 | $5_1) {
        continue
       }
       break;
      }
     }
     if (!$2_1 & $3_1 >>> 0 > 9 | $2_1) {
      $0_1 = $0_1 - 2 | 0;
      $5_1 = $0_1 + ($7_1 + 12 | 0) | 0;
      $2_1 = $3_1;
      $3_1 = (($3_1 & 65535) >>> 0) / 100 | 0;
      $2_1 = ($2_1 - Math_imul($3_1, 100) & 65535) << 1;
      $2_1 = HEAPU8[$2_1 + 1052380 | 0] | HEAPU8[$2_1 + 1052381 | 0] << 8;
      HEAP8[$5_1 | 0] = $2_1;
      HEAP8[$5_1 + 1 | 0] = $2_1 >>> 8;
      $2_1 = 0;
     }
     if (!(!($2_1 | $3_1) & ($9_1 | $14_1) != 0)) {
      $0_1 = $0_1 - 1 | 0;
      HEAP8[$0_1 + ($7_1 + 12 | 0) | 0] = HEAPU8[($3_1 << 1) + 1052381 | 0];
     }
     $0_1 = $79($1_1, 1, 1, 0, ($7_1 + 12 | 0) + $0_1 | 0, 20 - $0_1 | 0);
     global$0 = $7_1 + 32 | 0;
     break block1;
    }
    $3_1 = HEAP32[$2_1 >> 2];
    $2_1 = HEAP32[$2_1 + 4 >> 2];
    $0_1 = 0;
    while (1) {
     HEAP8[($0_1 + $6_1 | 0) + 15 | 0] = HEAPU8[($3_1 & 15) + 1051997 | 0];
     $0_1 = $0_1 - 1 | 0;
     $5_1 = $2_1;
     $2_1 = $2_1 >>> 4 | 0;
     $3_1 = ($5_1 & 15) << 28 | $3_1 >>> 4;
     if ($2_1 | $3_1) {
      continue
     }
     break;
    };
    $0_1 = $79($1_1, 1, 1055160, 2, ($0_1 + $6_1 | 0) + 16 | 0, 0 - $0_1 | 0);
    break block1;
   }
   $3_1 = HEAP32[$2_1 >> 2];
   $2_1 = HEAP32[$2_1 + 4 >> 2];
   $0_1 = 0;
   while (1) {
    HEAP8[($0_1 + $6_1 | 0) + 15 | 0] = HEAPU8[($3_1 & 15) + 1055162 | 0];
    $0_1 = $0_1 - 1 | 0;
    $5_1 = $2_1;
    $2_1 = $2_1 >>> 4 | 0;
    $3_1 = ($5_1 & 15) << 28 | $3_1 >>> 4;
    if ($2_1 | $3_1) {
     continue
    }
    break;
   };
   $0_1 = $79($1_1, 1, 1055160, 2, ($0_1 + $6_1 | 0) + 16 | 0, 0 - $0_1 | 0);
  }
  global$0 = $6_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $96($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0;
  $7_1 = global$0 - 32 | 0;
  global$0 = $7_1;
  $4_1 = 20;
  $2_1 = HEAP32[$0_1 + 4 >> 2];
  $9_1 = $2_1;
  $10_1 = HEAP32[$0_1 >> 2];
  $0_1 = $2_1 >> 31;
  $3_1 = $0_1;
  $6_1 = $10_1 ^ $0_1;
  $0_1 = $6_1 - $0_1 | 0;
  $2_1 = ($2_1 ^ $3_1) - (($3_1 >>> 0 > $6_1 >>> 0) + $3_1 | 0) | 0;
  $5_1 = $2_1;
  if (!$2_1 & $0_1 >>> 0 >= 1e3 | $2_1) {
   while (1) {
    $11_1 = ($7_1 + 12 | 0) + $4_1 | 0;
    $8_1 = $11_1 - 4 | 0;
    $6_1 = $0_1;
    $2_1 = $5_1;
    $0_1 = __wasm_i64_udiv($0_1, $2_1, 1e4, 0);
    $5_1 = i64toi32_i32$HIGH_BITS;
    $12_1 = $6_1 - __wasm_i64_mul($0_1, $5_1, 1e4, 0) | 0;
    $13_1 = (($12_1 & 65535) >>> 0) / 100 | 0;
    $3_1 = $13_1 << 1;
    $3_1 = HEAPU8[$3_1 + 1052380 | 0] | HEAPU8[$3_1 + 1052381 | 0] << 8;
    HEAP8[$8_1 | 0] = $3_1;
    HEAP8[$8_1 + 1 | 0] = $3_1 >>> 8;
    $8_1 = $11_1 - 2 | 0;
    $3_1 = ($12_1 - Math_imul($13_1, 100) & 65535) << 1;
    $3_1 = HEAPU8[$3_1 + 1052380 | 0] | HEAPU8[$3_1 + 1052381 | 0] << 8;
    HEAP8[$8_1 | 0] = $3_1;
    HEAP8[$8_1 + 1 | 0] = $3_1 >>> 8;
    $4_1 = $4_1 - 4 | 0;
    if (!$2_1 & $6_1 >>> 0 > 9999999 | $2_1) {
     continue
    }
    break;
   }
  }
  if (!$5_1 & $0_1 >>> 0 > 9 | $5_1) {
   $4_1 = $4_1 - 2 | 0;
   $6_1 = $4_1 + ($7_1 + 12 | 0) | 0;
   $5_1 = $0_1;
   $0_1 = (($0_1 & 65535) >>> 0) / 100 | 0;
   $2_1 = ($5_1 - Math_imul($0_1, 100) & 65535) << 1;
   $2_1 = HEAPU8[$2_1 + 1052380 | 0] | HEAPU8[$2_1 + 1052381 | 0] << 8;
   HEAP8[$6_1 | 0] = $2_1;
   HEAP8[$6_1 + 1 | 0] = $2_1 >>> 8;
   $5_1 = 0;
  }
  if (!(!($0_1 | $5_1) & ($9_1 | $10_1) != 0)) {
   $4_1 = $4_1 - 1 | 0;
   HEAP8[$4_1 + ($7_1 + 12 | 0) | 0] = HEAPU8[($0_1 << 1) + 1052381 | 0];
  }
  $0_1 = $9_1;
  if (($0_1 | 0) > 0) {
   $0_1 = 1
  } else {
   $0_1 = ($0_1 | 0) >= 0
  }
  $0_1 = $79($1_1, $0_1, 1, 0, ($7_1 + 12 | 0) + $4_1 | 0, 20 - $4_1 | 0);
  global$0 = $7_1 + 32 | 0;
  return $0_1 | 0;
 }
 
 function $97($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = 0, $21_1 = 0, $22_1 = 0, $23_1 = 0, $24_1 = 0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28_1 = Math_fround(0), $29_1 = Math_fround(0), $30_1 = 0, $31_1 = 0, $32_1 = 0, $33_1 = 0, $34_1 = 0, $35_1 = 0, $36_1 = 0, $37_1 = 0, $38_1 = 0, $39_1 = 0, $40_1 = 0, $41_1 = 0, $42_1 = 0;
  $9_1 = HEAP32[$1_1 + 8 >> 2];
  $3_1 = $9_1 & 2097152;
  $2_1 = HEAP32[$0_1 >> 2];
  $28_1 = HEAPF32[$0_1 >> 2];
  if (!($9_1 & 268435456)) {
   block : {
    $29_1 = Math_fround(Math_abs($28_1));
    if ($29_1 >= Math_fround(10000000272564224.0)) {
     break block
    }
    if ($28_1 != Math_fround(0.0) & $29_1 < Math_fround(9.999999747378752e-05)) {
     break block
    }
    $7_1 = ($3_1 | 0) != 0;
    $3_1 = global$0 - 128 | 0;
    global$0 = $3_1;
    $9_1 = 0;
    $11_1 = $2_1 & 8388607;
    $12_1 = $2_1 >>> 23 & 255;
    $0_1 = $12_1 ? $11_1 | 8388608 : $2_1 << 1 & 16777214;
    $13_1 = $0_1 & 1;
    $4_1 = 2;
    block5 : {
     block4 : {
      block3 : {
       block2 : {
        block1 : {
         $8_1 = !$11_1;
         $14_1 = $11_1 ? 3 : 2;
         $11_1 = $2_1 & 2139095040;
         switch ((($11_1 | 0) == 2139095040 ? $8_1 : $11_1 ? 4 : $14_1) - 1 | 0) {
         case 0:
          break block1;
         case 1:
          break block2;
         case 2:
          break block3;
         case 3:
          break block4;
         default:
          break block5;
         };
        }
        $4_1 = 3;
        break block5;
       }
       $4_1 = 4;
       break block5;
      }
      $6_1 = $12_1 - 150 | 0;
      $4_1 = !$13_1;
      $5_1 = 1;
      break block5;
     }
     $5_1 = $0_1 >>> 31 | 0;
     $6_1 = ($0_1 | 0) == 8388608;
     $0_1 = $6_1 ? 33554432 : $0_1 << 1;
     $9_1 = $6_1 ? 0 : $5_1;
     $5_1 = $6_1 ? 2 : 1;
     $4_1 = !$13_1;
     $6_1 = $12_1 + ($6_1 ? -152 : -151) | 0;
    }
    HEAP16[$3_1 + 120 >> 1] = $6_1;
    HEAP32[$3_1 + 112 >> 2] = $5_1;
    HEAP32[$3_1 + 116 >> 2] = 0;
    HEAP32[$3_1 + 104 >> 2] = 1;
    HEAP32[$3_1 + 108 >> 2] = 0;
    HEAP32[$3_1 + 96 >> 2] = $0_1;
    HEAP32[$3_1 + 100 >> 2] = $9_1;
    HEAP8[$3_1 + 122 | 0] = $4_1;
    block11 : {
     block10 : {
      block9 : {
       block8 : {
        block7 : {
         block6 : {
          if (($4_1 & 255) >>> 0 <= 1) {
           $70($3_1 + 32 | 0, $3_1 + 96 | 0, $3_1 + 15 | 0);
           $0_1 = ($2_1 | 0) < 0;
           $4_1 = $0_1 ? 1052111 : 1;
           $0_1 = $0_1 ? 1052111 : 1052112;
           $2_1 = $2_1 >>> 31 | 0;
           if (!HEAP32[$3_1 + 32 >> 2]) {
            break block6
           }
           HEAP32[$3_1 + 88 >> 2] = HEAP32[$3_1 + 40 >> 2];
           $5_1 = HEAP32[$3_1 + 36 >> 2];
           HEAP32[$3_1 + 80 >> 2] = HEAP32[$3_1 + 32 >> 2];
           HEAP32[$3_1 + 84 >> 2] = $5_1;
           break block7;
          }
          $0_1 = $4_1 - 2 & 255;
          if (!$0_1) {
           break block8
          }
          $4_1 = 1;
          $5_1 = ($2_1 | 0) < 0;
          $6_1 = $7_1 ? ($5_1 ? 1052111 : 1052112) : $5_1 ? 1052111 : 1;
          $13_1 = $7_1 | $2_1 >>> 31;
          if (($0_1 | 0) != 2) {
           break block9
          }
          HEAP16[$3_1 + 32 >> 1] = 2;
          break block10;
         }
         $71($3_1 + 80 | 0, $3_1 + 96 | 0, $3_1 + 15 | 0);
        }
        $6_1 = $7_1 ? $0_1 : $4_1;
        $13_1 = $2_1 | $7_1;
        $68($3_1, HEAP32[$3_1 + 80 >> 2], HEAP32[$3_1 + 84 >> 2], HEAPU16[$3_1 + 88 >> 1], 1, $3_1 + 32 | 0);
        $4_1 = HEAP32[$3_1 + 4 >> 2];
        $0_1 = HEAP32[$3_1 >> 2];
        break block11;
       }
       HEAP32[$3_1 + 40 >> 2] = 3;
       HEAP32[$3_1 + 36 >> 2] = 1052113;
       HEAP16[$3_1 + 32 >> 1] = 2;
       $6_1 = 1;
       $13_1 = 0;
       $4_1 = 1;
       $0_1 = $3_1 + 32 | 0;
       break block11;
      }
      HEAP32[$3_1 + 40 >> 2] = 3;
      HEAP32[$3_1 + 36 >> 2] = 1052116;
      HEAP16[$3_1 + 32 >> 1] = 2;
      $0_1 = $3_1 + 32 | 0;
      break block11;
     }
     HEAP32[$3_1 + 48 >> 2] = 1;
     HEAP16[$3_1 + 44 >> 1] = 0;
     $4_1 = 2;
     HEAP32[$3_1 + 40 >> 2] = 2;
     HEAP32[$3_1 + 36 >> 2] = 1052120;
     $0_1 = $3_1 + 32 | 0;
    }
    HEAP32[$3_1 + 92 >> 2] = $4_1;
    HEAP32[$3_1 + 88 >> 2] = $0_1;
    HEAP32[$3_1 + 84 >> 2] = $13_1;
    HEAP32[$3_1 + 80 >> 2] = $6_1;
    $0_1 = $69($1_1, $3_1 + 80 | 0);
    global$0 = $3_1 + 128 | 0;
    return $0_1 | 0;
   }
   $7_1 = ($3_1 | 0) != 0;
   $3_1 = global$0 - 160 | 0;
   global$0 = $3_1;
   $9_1 = 0;
   $6_1 = $2_1 & 8388607;
   $11_1 = $2_1 >>> 23 & 255;
   $0_1 = $11_1 ? $6_1 | 8388608 : $2_1 << 1 & 16777214;
   $12_1 = $0_1 & 1;
   $4_1 = 2;
   block16 : {
    block15 : {
     block14 : {
      block13 : {
       block12 : {
        $8_1 = !$6_1;
        $14_1 = $6_1 ? 3 : 2;
        $6_1 = $2_1 & 2139095040;
        switch ((($6_1 | 0) == 2139095040 ? $8_1 : $6_1 ? 4 : $14_1) - 1 | 0) {
        case 0:
         break block12;
        case 1:
         break block13;
        case 2:
         break block14;
        case 3:
         break block15;
        default:
         break block16;
        };
       }
       $4_1 = 3;
       break block16;
      }
      $4_1 = 4;
      break block16;
     }
     $13_1 = $11_1 - 150 | 0;
     $4_1 = !$12_1;
     $5_1 = 1;
     break block16;
    }
    $5_1 = $0_1 >>> 31 | 0;
    $6_1 = ($0_1 | 0) == 8388608;
    $0_1 = $6_1 ? 33554432 : $0_1 << 1;
    $9_1 = $6_1 ? 0 : $5_1;
    $5_1 = $6_1 ? 2 : 1;
    $4_1 = !$12_1;
    $13_1 = $11_1 + ($6_1 ? -152 : -151) | 0;
   }
   HEAP16[$3_1 + 136 >> 1] = $13_1;
   HEAP32[$3_1 + 128 >> 2] = $5_1;
   HEAP32[$3_1 + 132 >> 2] = 0;
   HEAP32[$3_1 + 120 >> 2] = 1;
   HEAP32[$3_1 + 124 >> 2] = 0;
   HEAP32[$3_1 + 112 >> 2] = $0_1;
   HEAP32[$3_1 + 116 >> 2] = $9_1;
   HEAP8[$3_1 + 138 | 0] = $4_1;
   block21 : {
    block24 : {
     block23 : {
      block22 : {
       block20 : {
        block19 : {
         block18 : {
          block17 : {
           if ($4_1 >>> 0 <= 1) {
            $70($3_1 + 96 | 0, $3_1 + 112 | 0, $3_1 + 7 | 0);
            if (!HEAP32[$3_1 + 96 >> 2]) {
             break block17
            }
            HEAP32[$3_1 + 152 >> 2] = HEAP32[$3_1 + 104 >> 2];
            $5_1 = HEAP32[$3_1 + 100 >> 2];
            HEAP32[$3_1 + 144 >> 2] = HEAP32[$3_1 + 96 >> 2];
            HEAP32[$3_1 + 148 >> 2] = $5_1;
            break block18;
           }
           $5_1 = $4_1 - 2 & 255;
           if (!$5_1) {
            break block19
           }
           $4_1 = 1;
           $0_1 = ($2_1 | 0) < 0;
           $0_1 = $7_1 ? ($0_1 ? 1052111 : 1052112) : $0_1 ? 1052111 : 1;
           $13_1 = $7_1 | $2_1 >>> 31;
           if (($5_1 | 0) == 2) {
            break block20
           }
           HEAP32[$3_1 + 32 >> 2] = 3;
           HEAP32[$3_1 + 28 >> 2] = 1052116;
           HEAP16[$3_1 + 24 >> 1] = 2;
           break block21;
          }
          $71($3_1 + 144 | 0, $3_1 + 112 | 0, $3_1 + 7 | 0);
         }
         $5_1 = HEAP32[$3_1 + 148 >> 2];
         if (!$5_1) {
          break block22
         }
         $0_1 = HEAP32[$3_1 + 144 >> 2];
         if (HEAPU8[$0_1 | 0] <= 48) {
          break block23
         }
         $4_1 = ($2_1 | 0) < 0;
         $9_1 = $4_1 ? 1052111 : 1;
         $11_1 = $4_1 ? 1052111 : 1052112;
         $12_1 = $2_1 >>> 31 | 0;
         $2_1 = HEAP16[$3_1 + 152 >> 1];
         HEAP32[$3_1 + 32 >> 2] = 1;
         HEAP32[$3_1 + 28 >> 2] = $0_1;
         HEAP16[$3_1 + 24 >> 1] = 2;
         $5_1 = $5_1 - 1 | 0;
         if (!$5_1) {
          $6_1 = $3_1 + 36 | 0;
          $4_1 = 3;
          break block24;
         }
         $6_1 = $3_1 + 60 | 0;
         HEAP32[$3_1 + 56 >> 2] = $5_1;
         HEAP16[$3_1 + 48 >> 1] = 2;
         HEAP32[$3_1 + 40 >> 2] = 1052580;
         HEAP16[$3_1 + 36 >> 1] = 2;
         HEAP32[$3_1 + 44 >> 2] = 1;
         HEAP32[$3_1 + 52 >> 2] = $0_1 + 1;
         $4_1 = 5;
         break block24;
        }
        HEAP32[$3_1 + 32 >> 2] = 3;
        HEAP32[$3_1 + 28 >> 2] = 1052113;
        HEAP16[$3_1 + 24 >> 1] = 2;
        $0_1 = 1;
        $13_1 = 0;
        $4_1 = 1;
        break block21;
       }
       HEAP32[$3_1 + 32 >> 2] = 3;
       HEAP16[$3_1 + 24 >> 1] = 2;
       HEAP32[$3_1 + 28 >> 2] = 1052122;
       break block21;
      }
      $67(1052606, 33, 1052720);
      wasm2js_trap();
     }
     $67(1052656, 31, 1052736);
     wasm2js_trap();
    }
    $0_1 = $7_1 ? $11_1 : $9_1;
    $13_1 = $7_1 | $12_1;
    HEAP16[$6_1 + 12 >> 1] = 1;
    HEAP16[$6_1 >> 1] = 2;
    $5_1 = ($2_1 | 0) <= 0;
    HEAP32[$6_1 + 8 >> 2] = $5_1 ? 2 : 1;
    HEAP32[$6_1 + 4 >> 2] = $5_1 ? 1052754 : 1052752;
    $5_1 = $2_1 - 1 | 0;
    $2_1 = $5_1 >> 31;
    HEAP16[$6_1 + 14 >> 1] = ($2_1 ^ $5_1) - $2_1;
   }
   HEAP32[$3_1 + 108 >> 2] = $4_1;
   HEAP32[$3_1 + 100 >> 2] = $13_1;
   HEAP32[$3_1 + 96 >> 2] = $0_1;
   HEAP32[$3_1 + 104 >> 2] = $3_1 + 24;
   $0_1 = $69($1_1, $3_1 + 96 | 0);
   global$0 = $3_1 + 160 | 0;
   return $0_1 | 0;
  }
  $26_1 = ($3_1 | 0) != 0;
  $35_1 = $1_1;
  $24_1 = HEAPU16[$1_1 + 14 >> 1];
  $1_1 = 0;
  $9_1 = global$0 - 1136 | 0;
  global$0 = $9_1;
  $0_1 = $2_1 & 8388607;
  $11_1 = $2_1 >>> 23 & 255;
  $3_1 = $11_1 ? $0_1 | 8388608 : $2_1 << 1 & 16777214;
  $12_1 = $3_1 & 1;
  $6_1 = 2;
  block29 : {
   block28 : {
    block27 : {
     block26 : {
      block25 : {
       $13_1 = !$0_1;
       $8_1 = $0_1 ? 3 : 2;
       $0_1 = $2_1 & 2139095040;
       switch ((($0_1 | 0) == 2139095040 ? $13_1 : $0_1 ? 4 : $8_1) - 1 | 0) {
       case 0:
        break block25;
       case 1:
        break block26;
       case 2:
        break block27;
       case 3:
        break block28;
       default:
        break block29;
       };
      }
      $6_1 = 3;
      break block29;
     }
     $6_1 = 4;
     break block29;
    }
    $1_1 = $11_1 - 150 | 0;
    $6_1 = !$12_1;
    $4_1 = 1;
    break block29;
   }
   $0_1 = $3_1;
   $5_1 = $0_1 >>> 31 | 0;
   $1_1 = $0_1 << 1;
   $0_1 = ($0_1 | 0) == 8388608;
   $3_1 = $0_1 ? 33554432 : $1_1;
   $5_1 = $0_1 ? 0 : $5_1;
   $4_1 = $0_1 ? 2 : 1;
   $6_1 = !$12_1;
   $1_1 = $11_1 + ($0_1 ? -152 : -151) | 0;
  }
  HEAP16[$9_1 + 1128 >> 1] = $1_1;
  HEAP32[$9_1 + 1120 >> 2] = $4_1;
  HEAP32[$9_1 + 1124 >> 2] = 0;
  HEAP32[$9_1 + 1112 >> 2] = 1;
  HEAP32[$9_1 + 1116 >> 2] = 0;
  HEAP32[$9_1 + 1104 >> 2] = $3_1;
  HEAP32[$9_1 + 1108 >> 2] = $5_1;
  HEAP8[$9_1 + 1130 | 0] = $6_1;
  block33 : {
   block30 : {
    if (($6_1 & 255) >>> 0 <= 1) {
     $0_1 = $1_1 << 16 >> 16;
     $0_1 = Math_imul(($0_1 | 0) < 0 ? -12 : 5, $0_1);
     if ($0_1 >>> 0 < 16064) {
      break block30
     }
     $67(1052128, 37, 1052168);
     wasm2js_trap();
    }
    block32 : {
     block31 : {
      $0_1 = $6_1 - 2 & 255;
      if ($0_1) {
       $6_1 = 1;
       $1_1 = ($2_1 | 0) < 0;
       $1_1 = $26_1 ? ($1_1 ? 1052111 : 1052112) : $1_1 ? 1052111 : 1;
       $16_1 = $2_1 >>> 31 | $26_1;
       if (($0_1 | 0) != 2) {
        break block31
       }
       HEAP16[$9_1 + 1040 >> 1] = 2;
       if ($24_1) {
        break block32
       }
       HEAP32[$9_1 + 1048 >> 2] = 1;
       HEAP32[$9_1 + 1044 >> 2] = 1052119;
       $0_1 = $9_1 + 1040 | 0;
       break block33;
      }
      HEAP32[$9_1 + 1048 >> 2] = 3;
      HEAP32[$9_1 + 1044 >> 2] = 1052113;
      HEAP16[$9_1 + 1040 >> 1] = 2;
      $1_1 = 1;
      $6_1 = 1;
      $0_1 = $9_1 + 1040 | 0;
      break block33;
     }
     HEAP32[$9_1 + 1048 >> 2] = 3;
     HEAP32[$9_1 + 1044 >> 2] = 1052116;
     HEAP16[$9_1 + 1040 >> 1] = 2;
     $0_1 = $9_1 + 1040 | 0;
     break block33;
    }
    HEAP32[$9_1 + 1056 >> 2] = $24_1;
    HEAP16[$9_1 + 1052 >> 1] = 0;
    $6_1 = 2;
    HEAP32[$9_1 + 1048 >> 2] = 2;
    HEAP32[$9_1 + 1044 >> 2] = 1052120;
    $0_1 = $9_1 + 1040 | 0;
    break block33;
   }
   $1_1 = ($2_1 | 0) < 0;
   $36_1 = $1_1 ? 1052111 : 1;
   $37_1 = $1_1 ? 1052111 : 1052112;
   $38_1 = $2_1 >>> 31 | 0;
   $17_1 = $9_1 + 1040 | 0;
   $19_1 = $9_1 + 16 | 0;
   $11_1 = ($0_1 >>> 4 | 0) + 21 | 0;
   $8_1 = $24_1 << 16 >> 16 < 0 ? -32768 : 0 - $24_1 | 0;
   $10_1 = global$0 - 16 | 0;
   global$0 = $10_1;
   block41 : {
    block37 : {
     block39 : {
      block38 : {
       block36 : {
        block35 : {
         block34 : {
          $2_1 = $9_1 + 1104 | 0;
          $0_1 = HEAP32[$2_1 >> 2];
          $1_1 = HEAP32[$2_1 + 4 >> 2];
          if ($0_1 | $1_1) {
           if (($1_1 | 0) == 536870912 | $1_1 >>> 0 > 536870912) {
            break block34
           }
           if (!$11_1) {
            break block35
           }
           $3_1 = HEAPU16[$2_1 + 24 >> 1];
           $2_1 = Math_clz32($1_1);
           $5_1 = ($2_1 | 0) == 32 ? Math_clz32($0_1) + 32 | 0 : $2_1;
           $6_1 = $3_1 - $5_1 | 0;
           $2_1 = (Math_imul(-96 - $6_1 << 16 >> 16, 80) + 86960 | 0) / 2126 | 0;
           if ($2_1 >>> 0 > 80) {
            break block36
           }
           $3_1 = $2_1 << 4;
           $2_1 = $3_1;
           $13_1 = HEAP32[$2_1 + 1052760 >> 2];
           $12_1 = HEAP32[$2_1 + 1052764 >> 2];
           $4_1 = $0_1;
           $2_1 = $5_1 & 31;
           if (($5_1 & 63) >>> 0 >= 32) {
            $1_1 = $0_1 << $2_1;
            $0_1 = 0;
           } else {
            $1_1 = (1 << $2_1) - 1 & $4_1 >>> 32 - $2_1 | $1_1 << $2_1;
            $0_1 = $4_1 << $2_1;
           }
           $98($10_1, $13_1, $12_1, $0_1, $1_1);
           $5_1 = HEAP32[$10_1 + 4 >> 2] >>> 31 | 0;
           $2_1 = $5_1 + HEAP32[$10_1 + 8 >> 2] | 0;
           $0_1 = HEAP32[$10_1 + 12 >> 2];
           $4_1 = $2_1 >>> 0 < $5_1 >>> 0 ? $0_1 + 1 | 0 : $0_1;
           $5_1 = $4_1;
           $13_1 = $2_1;
           $16_1 = -64 - ($6_1 + HEAPU16[$3_1 + 1052768 >> 1] | 0) | 0;
           $0_1 = $16_1 & 31;
           if (($16_1 & 63) >>> 0 >= 32) {
            $0_1 = $5_1 >>> $0_1 | 0
           } else {
            $0_1 = ((1 << $0_1) - 1 & $5_1) << 32 - $0_1 | $2_1 >>> $0_1
           }
           $20_1 = HEAPU16[$3_1 + 1052770 >> 1];
           $2_1 = $16_1 & 31;
           if (($16_1 & 63) >>> 0 >= 32) {
            $1_1 = 1 << $2_1;
            $5_1 = 0;
           } else {
            $5_1 = 1 << $2_1;
            $1_1 = $5_1 - 1 & 1 >>> 32 - $2_1;
           }
           $21_1 = $5_1;
           $12_1 = $1_1;
           $25_1 = $1_1 - !$21_1 | 0;
           $2_1 = $4_1 & $25_1;
           $5_1 = $2_1;
           $18_1 = $21_1 - 1 | 0;
           $3_1 = $13_1 & $18_1;
           if (!($2_1 | $3_1)) {
            if ($11_1 >>> 0 > 10) {
             break block37
            }
            if (HEAPU32[($11_1 << 2) + 1054912 >> 2] > $0_1 >>> 0) {
             break block37
            }
           }
           $6_1 = $16_1 & 63;
           if ($0_1 >>> 0 >= 1e4) {
            if ($0_1 >>> 0 < 1e6) {
             break block38
            }
            if ($0_1 >>> 0 >= 1e8) {
             $1_1 = $0_1 >>> 0 < 1e9;
             $15_1 = $1_1 ? 8 : 9;
             $2_1 = $1_1 ? 1e8 : 1e9;
             break block39;
            }
            $1_1 = $0_1 >>> 0 < 1e7;
            $15_1 = $1_1 ? 6 : 7;
            $2_1 = $1_1 ? 1e6 : 1e7;
            break block39;
           }
           if ($0_1 >>> 0 >= 100) {
            $1_1 = $0_1 >>> 0 < 1e3;
            $15_1 = $1_1 ? 2 : 3;
            $2_1 = $1_1 ? 100 : 1e3;
            break block39;
           }
           $15_1 = $0_1 >>> 0 > 9;
           $2_1 = $15_1 ? 10 : 1;
           break block39;
          }
          $67(1054056, 28, 1054084);
          wasm2js_trap();
         }
         $67(1054100, 36, 1054136);
         wasm2js_trap();
        }
        $67(1052606, 33, 1054152);
        wasm2js_trap();
       }
       $76($2_1, 81, 1054168);
       wasm2js_trap();
      }
      $1_1 = $0_1 >>> 0 < 1e5;
      $15_1 = $1_1 ? 4 : 5;
      $2_1 = $1_1 ? 1e4 : 1e5;
     }
     block40 : {
      $20_1 = ($15_1 - $20_1 | 0) + 1 << 16 >> 16;
      $1_1 = $8_1 << 16 >> 16;
      if (($20_1 | 0) > ($1_1 | 0)) {
       $13_1 = $16_1 & 65535;
       $16_1 = $11_1 >>> 0 > $20_1 - $1_1 >>> 0 ? $20_1 - $8_1 << 16 >> 16 : $11_1;
       $27_1 = $16_1 - 1 | 0;
       $1_1 = ($0_1 >>> 0) % ($2_1 >>> 0) | 0;
       break block40;
      }
      $0_1 = $6_1 & 31;
      $3_1 = __wasm_i64_udiv($13_1, $4_1, 10, 0);
      $5_1 = i64toi32_i32$HIGH_BITS;
      if (($6_1 & 63) >>> 0 >= 32) {
       $1_1 = $2_1 << $0_1;
       $0_1 = 0;
      } else {
       $1_1 = (1 << $0_1) - 1 & $2_1 >>> 32 - $0_1;
       $0_1 = $2_1 << $0_1;
      }
      $92($17_1, $19_1, $11_1, 0, $20_1, $8_1, $3_1, $5_1, $0_1, $1_1, $21_1, $12_1);
      break block41;
     }
     block45 : {
      block42 : {
       block44 : {
        block43 : {
         while (1) {
          $4_1 = $1_1;
          HEAP8[$7_1 + $19_1 | 0] = (($0_1 >>> 0) / ($2_1 >>> 0) | 0) + 48;
          if (($7_1 | 0) == ($27_1 | 0)) {
           break block42
          }
          if (($7_1 | 0) == ($15_1 | 0)) {
           break block43
          }
          if ($2_1 >>> 0 >= 10) {
           $2_1 = ($2_1 >>> 0) / 10 | 0;
           $1_1 = ($1_1 >>> 0) % ($2_1 >>> 0) | 0;
           $0_1 = $4_1;
           $7_1 = $7_1 + 1 | 0;
           if (($11_1 | 0) == ($7_1 | 0)) {
            break block44
           }
           continue;
          }
          break;
         };
         $91(1054184);
         wasm2js_trap();
        }
        $7_1 = $7_1 + 1 | 0;
        $1_1 = $13_1 - 1 & 63;
        $4_1 = 1;
        $0_1 = 0;
        while (1) {
         $2_1 = $0_1;
         $15_1 = $4_1;
         $13_1 = $1_1 & 31;
         if (($1_1 & 63) >>> 0 >= 32) {
          $0_1 = 0;
          $13_1 = $2_1 >>> $13_1 | 0;
         } else {
          $0_1 = $2_1 >>> $13_1 | 0;
          $13_1 = ((1 << $13_1) - 1 & $2_1) << 32 - $13_1 | $15_1 >>> $13_1;
         }
         if ($13_1 | $0_1) {
          HEAP32[$17_1 >> 2] = 0;
          break block41;
         }
         if ($7_1 >>> 0 >= $11_1 >>> 0) {
          break block45
         }
         $0_1 = __wasm_i64_mul($3_1, $5_1, 10, 0);
         $13_1 = i64toi32_i32$HIGH_BITS;
         $3_1 = $13_1;
         $5_1 = $0_1;
         $15_1 = $0_1;
         $0_1 = $6_1 & 31;
         $22_1 = $7_1 + $19_1 | 0;
         if (($6_1 & 63) >>> 0 >= 32) {
          $0_1 = $3_1 >>> $0_1 | 0
         } else {
          $0_1 = ((1 << $0_1) - 1 & $3_1) << 32 - $0_1 | $15_1 >>> $0_1
         }
         HEAP8[$22_1 | 0] = $0_1 + 48;
         $4_1 = __wasm_i64_mul($4_1, $2_1, 10, 0);
         $0_1 = i64toi32_i32$HIGH_BITS;
         $3_1 = $5_1 & $18_1;
         $5_1 = $13_1 & $25_1;
         $7_1 = $7_1 + 1 | 0;
         if (($16_1 | 0) != ($7_1 | 0)) {
          continue
         }
         break;
        };
        $92($17_1, $19_1, $11_1, $16_1, $20_1, $8_1, $3_1, $5_1, $21_1, $12_1, $4_1, $0_1);
        break block41;
       }
       $76($11_1, $11_1, 1054200);
       wasm2js_trap();
      }
      $1_1 = $6_1 & 31;
      if (($6_1 & 63) >>> 0 >= 32) {
       $0_1 = $4_1 << $1_1;
       $1_1 = 0;
      } else {
       $0_1 = (1 << $1_1) - 1 & $4_1 >>> 32 - $1_1;
       $1_1 = $4_1 << $1_1;
      }
      $1_1 = $1_1 + $3_1 | 0;
      $4_1 = $0_1 + $5_1 | 0;
      $5_1 = $1_1;
      $3_1 = $1_1 >>> 0 < $3_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
      $1_1 = $6_1 & 31;
      if (($6_1 & 63) >>> 0 >= 32) {
       $0_1 = $2_1 << $1_1;
       $1_1 = 0;
      } else {
       $0_1 = (1 << $1_1) - 1 & $2_1 >>> 32 - $1_1;
       $1_1 = $2_1 << $1_1;
      }
      $92($17_1, $19_1, $11_1, $16_1, $20_1, $8_1, $5_1, $3_1, $1_1, $0_1, $21_1, $12_1);
      break block41;
     }
     $76($7_1, $11_1, 1054216);
     wasm2js_trap();
    }
    HEAP32[$17_1 >> 2] = 0;
   }
   global$0 = $10_1 + 16 | 0;
   $21_1 = $8_1 << 16 >> 16;
   block46 : {
    if (HEAP32[$9_1 + 1040 >> 2]) {
     HEAP32[$9_1 + 1096 >> 2] = HEAP32[$9_1 + 1048 >> 2];
     $0_1 = HEAP32[$9_1 + 1044 >> 2];
     HEAP32[$9_1 + 1088 >> 2] = HEAP32[$9_1 + 1040 >> 2];
     HEAP32[$9_1 + 1092 >> 2] = $0_1;
     break block46;
    }
    $19_1 = $9_1 + 1088 | 0;
    $17_1 = $9_1 + 16 | 0;
    $8_1 = global$0 - 832 | 0;
    global$0 = $8_1;
    block107 : {
     block78 : {
      block74 : {
       block72 : {
        block65 : {
         block62 : {
          block56 : {
           block94 : {
            block71 : {
             block92 : {
              block57 : {
               block50 : {
                block49 : {
                 block48 : {
                  block47 : {
                   $1_1 = $9_1 + 1104 | 0;
                   $0_1 = HEAP32[$1_1 >> 2];
                   $2_1 = HEAP32[$1_1 + 4 >> 2];
                   if ($0_1 | $2_1) {
                    $5_1 = HEAP32[$1_1 + 8 >> 2];
                    $3_1 = HEAP32[$1_1 + 12 >> 2];
                    if (!($5_1 | $3_1)) {
                     break block47
                    }
                    $4_1 = HEAP32[$1_1 + 16 >> 2];
                    $6_1 = HEAP32[$1_1 + 20 >> 2];
                    if (!($4_1 | $6_1)) {
                     break block48
                    }
                    $7_1 = $2_1 ^ -1;
                    if (($7_1 | 0) == ($6_1 | 0) & ($0_1 ^ -1) >>> 0 < $4_1 >>> 0 | $6_1 >>> 0 > $7_1 >>> 0) {
                     break block49
                    }
                    if (($2_1 | 0) == ($3_1 | 0) & $0_1 >>> 0 < $5_1 >>> 0 | $2_1 >>> 0 < $3_1 >>> 0) {
                     break block50
                    }
                    $1_1 = HEAP16[$1_1 + 24 >> 1];
                    HEAP32[$8_1 + 8 >> 2] = $0_1;
                    HEAP32[$8_1 + 12 >> 2] = $2_1;
                    HEAP32[$8_1 + 168 >> 2] = $2_1 ? 2 : 1;
                    $100($8_1 + 16 | 0, 0, 152);
                    $100($8_1 + 180 | 0, 0, 156);
                    HEAP32[$8_1 + 176 >> 2] = 1;
                    HEAP32[$8_1 + 336 >> 2] = 1;
                    $3_1 = Math_clz32($0_1 - 1 | 0) + 32 | 0;
                    $0_1 = Math_clz32($2_1 - !$0_1 | 0);
                    $0_1 = ($0_1 | 0) == 32 ? $3_1 : $0_1;
                    $2_1 = __wasm_i64_mul($1_1 - $0_1 | 0, ($1_1 >> 31) - ($0_1 >>> 0 > $1_1 >>> 0) | 0, 1292913986, 0);
                    $0_1 = i64toi32_i32$HIGH_BITS + 19 | 0;
                    $0_1 = $2_1 + 1142116480 >>> 0 < 1142116480 ? $0_1 + 1 | 0 : $0_1;
                    $15_1 = $0_1 << 16 >> 16;
                    block51 : {
                     if (($1_1 | 0) >= 0) {
                      $78($8_1 + 8 | 0, $1_1);
                      break block51;
                     }
                     $78($8_1 + 176 | 0, 0 - $1_1 << 16 >> 16);
                    }
                    block52 : {
                     if (($15_1 | 0) < 0) {
                      $93($8_1 + 8 | 0, 0 - $15_1 & 65535);
                      break block52;
                     }
                     $93($8_1 + 176 | 0, $0_1 & 32767);
                    }
                    $99($8_1 + 668 | 0, $8_1 + 176 | 0, 164);
                    $7_1 = $11_1;
                    if ($7_1 >>> 0 >= 10) {
                     $6_1 = $8_1 + 660 | 0;
                     while (1) {
                      block53 : {
                       block55 : {
                        block54 : {
                         $2_1 = HEAP32[$8_1 + 828 >> 2];
                         if ($2_1 >>> 0 <= 40) {
                          if (!$2_1) {
                           break block53
                          }
                          $0_1 = $2_1 << 2;
                          $4_1 = $0_1 - 4 | 0;
                          if ($4_1) {
                           break block54
                          }
                          $3_1 = 0;
                          $0_1 = $0_1 + ($8_1 + 668 | 0) | 0;
                          break block55;
                         }
                         break block56;
                        }
                        $2_1 = $0_1 + $6_1 | 0;
                        $10_1 = ($4_1 >>> 2 | 0) + 1 & 2147483646;
                        $3_1 = 0;
                        while (1) {
                         $0_1 = $2_1 + 4 | 0;
                         $1_1 = $0_1;
                         $13_1 = 0;
                         $5_1 = $13_1 | HEAP32[$0_1 >> 2];
                         $0_1 = __wasm_i64_udiv($5_1, $3_1, 1e9, 0);
                         HEAP32[$1_1 >> 2] = $0_1;
                         $3_1 = HEAP32[$2_1 >> 2];
                         $0_1 = $5_1 - __wasm_i64_mul($0_1, i64toi32_i32$HIGH_BITS, 1e9, 0) | 0;
                         $1_1 = $0_1;
                         $0_1 = $3_1;
                         $5_1 = __wasm_i64_udiv($0_1, $1_1, 1e9, 0);
                         HEAP32[$2_1 >> 2] = $5_1;
                         $5_1 = __wasm_i64_mul($5_1, i64toi32_i32$HIGH_BITS, 1e9, 0);
                         $3_1 = $0_1 - $5_1 | 0;
                         $2_1 = $2_1 - 8 | 0;
                         $10_1 = $10_1 - 2 | 0;
                         if ($10_1) {
                          continue
                         }
                         break;
                        };
                        if ($4_1 & 4) {
                         break block53
                        }
                        $0_1 = $2_1 + 8 | 0;
                       }
                       $0_1 = $0_1 - 4 | 0;
                       $1_1 = __wasm_i64_udiv(HEAP32[$0_1 >> 2], $3_1, 1e9, 0);
                       HEAP32[$0_1 >> 2] = $1_1;
                      }
                      $7_1 = $7_1 - 9 | 0;
                      if ($7_1 >>> 0 > 9) {
                       continue
                      }
                      break;
                     };
                    }
                    $3_1 = HEAP32[($7_1 << 2) + 1054916 >> 2] << 1;
                    if (!$3_1) {
                     break block57
                    }
                    block58 : {
                     block61 : {
                      block60 : {
                       block59 : {
                        $2_1 = HEAP32[$8_1 + 828 >> 2];
                        if ($2_1 >>> 0 <= 40) {
                         $0_1 = 0;
                         if (!$2_1) {
                          break block58
                         }
                         $2_1 = $2_1 << 2;
                         $4_1 = $2_1 - 4 | 0;
                         if ($4_1) {
                          break block59
                         }
                         $0_1 = 0;
                         $1_1 = $2_1 + ($8_1 + 668 | 0) | 0;
                         break block60;
                        }
                        break block56;
                       }
                       $10_1 = ($4_1 >>> 2 | 0) + 1 & 2147483646;
                       $2_1 = ($2_1 + $8_1 | 0) + 660 | 0;
                       $0_1 = 0;
                       while (1) {
                        $5_1 = $2_1 + 4 | 0;
                        $1_1 = HEAP32[$5_1 >> 2];
                        $0_1 = __wasm_i64_udiv($1_1, $0_1, $3_1, 0);
                        HEAP32[$5_1 >> 2] = $0_1;
                        $6_1 = HEAP32[$2_1 >> 2];
                        $0_1 = $1_1 - __wasm_i64_mul($0_1, i64toi32_i32$HIGH_BITS, $3_1, 0) | 0;
                        $1_1 = $6_1;
                        $0_1 = __wasm_i64_udiv($1_1, $0_1, $3_1, 0);
                        HEAP32[$2_1 >> 2] = $0_1;
                        $6_1 = __wasm_i64_mul($0_1, i64toi32_i32$HIGH_BITS, $3_1, 0);
                        $0_1 = $1_1 - $6_1 | 0;
                        $2_1 = $2_1 - 8 | 0;
                        $10_1 = $10_1 - 2 | 0;
                        if ($10_1) {
                         continue
                        }
                        break;
                       };
                       if ($4_1 & 4) {
                        break block61
                       }
                       $1_1 = $2_1 + 8 | 0;
                      }
                      $2_1 = $1_1 - 4 | 0;
                      $0_1 = __wasm_i64_udiv(HEAP32[$2_1 >> 2], $0_1, $3_1, 0);
                      HEAP32[$2_1 >> 2] = $0_1;
                     }
                     $0_1 = HEAP32[$8_1 + 828 >> 2];
                    }
                    $6_1 = HEAP32[$8_1 + 168 >> 2];
                    $1_1 = $0_1 >>> 0 > $6_1 >>> 0 ? $0_1 : $6_1;
                    if ($1_1 >>> 0 > 40) {
                     break block62
                    }
                    block63 : {
                     if (!$1_1) {
                      $1_1 = 0;
                      break block63;
                     }
                     $7_1 = 0;
                     block64 : {
                      if (($1_1 | 0) != 1) {
                       $3_1 = $1_1 & 1;
                       $4_1 = $1_1 & 62;
                       $2_1 = $8_1 + 668 | 0;
                       $10_1 = $8_1 + 8 | 0;
                       while (1) {
                        $5_1 = HEAP32[$10_1 >> 2];
                        $0_1 = $5_1 + HEAP32[$2_1 >> 2] | 0;
                        $7_1 = $0_1 + ($7_1 & 1) | 0;
                        HEAP32[$2_1 >> 2] = $7_1;
                        $5_1 = $0_1 >>> 0 < $5_1 >>> 0 | $0_1 >>> 0 > $7_1 >>> 0;
                        $12_1 = HEAP32[$10_1 + 4 >> 2];
                        $7_1 = $2_1 + 4 | 0;
                        $0_1 = $12_1 + HEAP32[$7_1 >> 2] | 0;
                        $5_1 = $5_1 + $0_1 | 0;
                        HEAP32[$7_1 >> 2] = $5_1;
                        $7_1 = $0_1 >>> 0 < $12_1 >>> 0 | $0_1 >>> 0 > $5_1 >>> 0;
                        $10_1 = $10_1 + 8 | 0;
                        $2_1 = $2_1 + 8 | 0;
                        $14_1 = $14_1 + 2 | 0;
                        if (($4_1 | 0) != ($14_1 | 0)) {
                         continue
                        }
                        break;
                       };
                       if (!$3_1) {
                        break block64
                       }
                      }
                      $0_1 = $14_1 << 2;
                      $2_1 = $0_1 + ($8_1 + 668 | 0) | 0;
                      $3_1 = $2_1;
                      $5_1 = HEAP32[$2_1 >> 2];
                      $2_1 = HEAP32[$0_1 + ($8_1 + 8 | 0) >> 2];
                      $0_1 = $5_1 + $2_1 | 0;
                      $5_1 = $0_1 + $7_1 | 0;
                      HEAP32[$3_1 >> 2] = $5_1;
                      $7_1 = $0_1 >>> 0 < $2_1 >>> 0 | $0_1 >>> 0 > $5_1 >>> 0;
                     }
                     if (!$7_1) {
                      break block63
                     }
                     if (($1_1 | 0) == 40) {
                      break block65
                     }
                     HEAP32[($8_1 + 668 | 0) + ($1_1 << 2) >> 2] = 1;
                     $1_1 = $1_1 + 1 | 0;
                    }
                    HEAP32[$8_1 + 828 >> 2] = $1_1;
                    $18_1 = HEAP32[$8_1 + 336 >> 2];
                    $2_1 = $1_1 >>> 0 > $18_1 >>> 0 ? $1_1 : $18_1;
                    if ($2_1 >>> 0 >= 41) {
                     break block56
                    }
                    block67 : {
                     block66 : {
                      if (!$2_1) {
                       break block66
                      }
                      $2_1 = $2_1 << 2;
                      $0_1 = $8_1 + 172 | 0;
                      $1_1 = $8_1 + 664 | 0;
                      while (1) {
                       $5_1 = HEAP32[$1_1 + $2_1 >> 2];
                       $3_1 = HEAP32[$0_1 + $2_1 >> 2];
                       if (($5_1 | 0) == ($3_1 | 0)) {
                        $2_1 = $2_1 - 4 | 0;
                        if ($2_1) {
                         continue
                        }
                        break block66;
                       }
                       break;
                      };
                      if ($3_1 >>> 0 <= $5_1 >>> 0) {
                       break block66
                      }
                      if (!$6_1) {
                       $6_1 = 0;
                       HEAP32[$8_1 + 168 >> 2] = 0;
                       break block67;
                      }
                      $12_1 = $6_1 << 2;
                      $0_1 = $12_1 - 4 | 0;
                      $1_1 = ($0_1 >>> 2 | 0) + 1 | 0;
                      $7_1 = $1_1 & 3;
                      block69 : {
                       block68 : {
                        if ($0_1 >>> 0 < 12) {
                         $3_1 = 0;
                         $2_1 = $8_1 + 8 | 0;
                         break block68;
                        }
                        $10_1 = $1_1 & 2147483644;
                        $3_1 = 0;
                        $2_1 = $8_1 + 8 | 0;
                        while (1) {
                         $0_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, 10, 0);
                         $4_1 = i64toi32_i32$HIGH_BITS;
                         $0_1 = $0_1 + $3_1 | 0;
                         $4_1 = $0_1 >>> 0 < $3_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
                         HEAP32[$2_1 >> 2] = $0_1;
                         $0_1 = $2_1 + 4 | 0;
                         $5_1 = $0_1;
                         $1_1 = __wasm_i64_mul(HEAP32[$0_1 >> 2], 0, 10, 0) + $4_1 | 0;
                         $0_1 = i64toi32_i32$HIGH_BITS;
                         $0_1 = $1_1 >>> 0 < $4_1 >>> 0 ? $0_1 + 1 | 0 : $0_1;
                         HEAP32[$5_1 >> 2] = $1_1;
                         $1_1 = $2_1 + 8 | 0;
                         $3_1 = $1_1;
                         $5_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, 10, 0) + $0_1 | 0;
                         $1_1 = i64toi32_i32$HIGH_BITS;
                         $1_1 = $5_1 >>> 0 < $0_1 >>> 0 ? $1_1 + 1 | 0 : $1_1;
                         HEAP32[$3_1 >> 2] = $5_1;
                         $0_1 = $2_1 + 12 | 0;
                         $3_1 = $0_1;
                         $0_1 = __wasm_i64_mul(HEAP32[$0_1 >> 2], 0, 10, 0) + $1_1 | 0;
                         $5_1 = i64toi32_i32$HIGH_BITS;
                         HEAP32[$3_1 >> 2] = $0_1;
                         $3_1 = $0_1 >>> 0 < $1_1 >>> 0 ? $5_1 + 1 | 0 : $5_1;
                         $2_1 = $2_1 + 16 | 0;
                         $10_1 = $10_1 - 4 | 0;
                         if ($10_1) {
                          continue
                         }
                         break;
                        };
                        if (!$7_1) {
                         break block69
                        }
                       }
                       $10_1 = $7_1 << 2;
                       while (1) {
                        $0_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, 10, 0);
                        $4_1 = i64toi32_i32$HIGH_BITS;
                        $0_1 = $0_1 + $3_1 | 0;
                        $4_1 = $0_1 >>> 0 < $3_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
                        HEAP32[$2_1 >> 2] = $0_1;
                        $2_1 = $2_1 + 4 | 0;
                        $3_1 = $4_1;
                        $10_1 = $10_1 - 4 | 0;
                        if ($10_1) {
                         continue
                        }
                        break;
                       };
                      }
                      if ($3_1) {
                       if (($6_1 | 0) == 40) {
                        break block65
                       }
                       HEAP32[$12_1 + ($8_1 + 8 | 0) >> 2] = $3_1;
                       $6_1 = $6_1 + 1 | 0;
                      }
                      HEAP32[$8_1 + 168 >> 2] = $6_1;
                      break block67;
                     }
                     $15_1 = $15_1 + 1 | 0;
                    }
                    $16_1 = 0;
                    $1_1 = 1;
                    block70 : {
                     $0_1 = $15_1 << 16 >> 16;
                     $30_1 = ($0_1 | 0) < ($21_1 | 0);
                     if (!$30_1) {
                      $12_1 = $11_1 >>> 0 > $0_1 - $21_1 >>> 0 ? $15_1 - $21_1 << 16 >> 16 : $11_1;
                      if ($12_1) {
                       break block70
                      }
                     }
                     $12_1 = 0;
                     break block71;
                    }
                    $1_1 = $8_1 + 340 | 0;
                    $0_1 = $8_1 + 176 | 0;
                    $99($1_1, $0_1, 164);
                    $20_1 = $78($1_1, 1);
                    $1_1 = $8_1 + 504 | 0;
                    $99($1_1, $0_1, 164);
                    $25_1 = $78($1_1, 2);
                    $1_1 = $8_1 + 668 | 0;
                    $99($1_1, $0_1, 164);
                    $39_1 = $8_1 + 172 | 0;
                    $40_1 = $8_1 + 336 | 0;
                    $27_1 = $8_1 + 4 | 0;
                    $41_1 = $8_1 + 500 | 0;
                    $42_1 = $8_1 + 664 | 0;
                    $31_1 = $78($1_1, 3);
                    $32_1 = HEAP32[$20_1 + 160 >> 2];
                    $33_1 = HEAP32[$25_1 + 160 >> 2];
                    $34_1 = HEAP32[$31_1 + 160 >> 2];
                    $13_1 = 0;
                    block73 : {
                     block88 : {
                      while (1) {
                       $5_1 = $13_1;
                       if ($6_1 >>> 0 >= 41) {
                        break block72
                       }
                       if (!$6_1) {
                        break block73
                       }
                       $13_1 = $5_1 + 1 | 0;
                       $0_1 = $6_1 << 2;
                       $2_1 = 0;
                       while (1) {
                        if (!HEAP32[($8_1 + 8 | 0) + $2_1 >> 2]) {
                         $2_1 = $2_1 + 4 | 0;
                         if (($0_1 | 0) != ($2_1 | 0)) {
                          continue
                         }
                         break block73;
                        }
                        break;
                       };
                       $0_1 = $6_1 >>> 0 > $34_1 >>> 0 ? $6_1 : $34_1;
                       if ($0_1 >>> 0 >= 41) {
                        break block74
                       }
                       $2_1 = $0_1 << 2;
                       block76 : {
                        block75 : {
                         while (1) {
                          $1_1 = HEAP32[($2_1 + $8_1 | 0) + 4 >> 2];
                          $4_1 = HEAP32[$2_1 + $42_1 >> 2];
                          if (($1_1 | 0) == ($4_1 | 0)) {
                           $2_1 = $2_1 - 4 | 0;
                           if ($2_1) {
                            continue
                           }
                           break block75;
                          }
                          break;
                         };
                         $3_1 = 0;
                         if ($1_1 >>> 0 < $4_1 >>> 0) {
                          break block76
                         }
                        }
                        $7_1 = 1;
                        $14_1 = 0;
                        block77 : {
                         if (($0_1 | 0) != 1) {
                          $4_1 = $0_1 & 1;
                          $6_1 = $0_1 & 62;
                          $2_1 = $8_1 + 8 | 0;
                          $10_1 = $8_1 + 668 | 0;
                          while (1) {
                           $3_1 = HEAP32[$2_1 >> 2];
                           $1_1 = $3_1 + (HEAP32[$10_1 >> 2] ^ -1) | 0;
                           $7_1 = $1_1 + ($7_1 & 1) | 0;
                           HEAP32[$2_1 >> 2] = $7_1;
                           $3_1 = $1_1 >>> 0 < $3_1 >>> 0 | $1_1 >>> 0 > $7_1 >>> 0;
                           $7_1 = $2_1 + 4 | 0;
                           $22_1 = HEAP32[$7_1 >> 2];
                           $1_1 = $22_1 + (HEAP32[$10_1 + 4 >> 2] ^ -1) | 0;
                           $3_1 = $3_1 + $1_1 | 0;
                           HEAP32[$7_1 >> 2] = $3_1;
                           $7_1 = $1_1 >>> 0 < $22_1 >>> 0 | $1_1 >>> 0 > $3_1 >>> 0;
                           $10_1 = $10_1 + 8 | 0;
                           $2_1 = $2_1 + 8 | 0;
                           $14_1 = $14_1 + 2 | 0;
                           if (($6_1 | 0) != ($14_1 | 0)) {
                            continue
                           }
                           break;
                          };
                          if (!$4_1) {
                           break block77
                          }
                         }
                         $2_1 = $14_1 << 2;
                         $3_1 = $2_1 + ($8_1 + 8 | 0) | 0;
                         $1_1 = HEAP32[$3_1 >> 2];
                         $4_1 = $3_1;
                         $2_1 = $1_1 + (HEAP32[$2_1 + $31_1 >> 2] ^ -1) | 0;
                         $3_1 = $2_1 + $7_1 | 0;
                         HEAP32[$4_1 >> 2] = $3_1;
                         $7_1 = $2_1 >>> 0 > $3_1 >>> 0 | $1_1 >>> 0 > $2_1 >>> 0;
                        }
                        if (!$7_1) {
                         break block78
                        }
                        HEAP32[$8_1 + 168 >> 2] = $0_1;
                        $6_1 = $0_1;
                        $3_1 = 8;
                       }
                       $1_1 = $6_1 >>> 0 > $33_1 >>> 0 ? $6_1 : $33_1;
                       if ($1_1 >>> 0 >= 41) {
                        break block62
                       }
                       $2_1 = $1_1 << 2;
                       block80 : {
                        block79 : {
                         while (1) {
                          $0_1 = HEAP32[($2_1 + $8_1 | 0) + 4 >> 2];
                          $4_1 = HEAP32[$2_1 + $41_1 >> 2];
                          if (($0_1 | 0) == ($4_1 | 0)) {
                           $2_1 = $2_1 - 4 | 0;
                           if ($2_1) {
                            continue
                           }
                           break block79;
                          }
                          break;
                         };
                         if ($0_1 >>> 0 >= $4_1 >>> 0) {
                          break block79
                         }
                         $1_1 = $6_1;
                         break block80;
                        }
                        $7_1 = 1;
                        $14_1 = 0;
                        block81 : {
                         if (($1_1 | 0) != 1) {
                          $6_1 = $1_1 & 1;
                          $22_1 = $1_1 & 62;
                          $2_1 = $8_1 + 8 | 0;
                          $10_1 = $8_1 + 504 | 0;
                          while (1) {
                           $4_1 = HEAP32[$2_1 >> 2];
                           $0_1 = $4_1 + (HEAP32[$10_1 >> 2] ^ -1) | 0;
                           $7_1 = $0_1 + ($7_1 & 1) | 0;
                           HEAP32[$2_1 >> 2] = $7_1;
                           $4_1 = $0_1 >>> 0 < $4_1 >>> 0 | $0_1 >>> 0 > $7_1 >>> 0;
                           $7_1 = $2_1 + 4 | 0;
                           $23_1 = HEAP32[$7_1 >> 2];
                           $0_1 = $23_1 + (HEAP32[$10_1 + 4 >> 2] ^ -1) | 0;
                           $4_1 = $4_1 + $0_1 | 0;
                           HEAP32[$7_1 >> 2] = $4_1;
                           $7_1 = $0_1 >>> 0 < $23_1 >>> 0 | $0_1 >>> 0 > $4_1 >>> 0;
                           $10_1 = $10_1 + 8 | 0;
                           $2_1 = $2_1 + 8 | 0;
                           $14_1 = $14_1 + 2 | 0;
                           if (($22_1 | 0) != ($14_1 | 0)) {
                            continue
                           }
                           break;
                          };
                          if (!$6_1) {
                           break block81
                          }
                         }
                         $2_1 = $14_1 << 2;
                         $4_1 = $2_1 + ($8_1 + 8 | 0) | 0;
                         $0_1 = HEAP32[$4_1 >> 2];
                         $6_1 = $4_1;
                         $2_1 = $0_1 + (HEAP32[$2_1 + $25_1 >> 2] ^ -1) | 0;
                         $4_1 = $2_1 + $7_1 | 0;
                         HEAP32[$6_1 >> 2] = $4_1;
                         $7_1 = $2_1 >>> 0 > $4_1 >>> 0 | $0_1 >>> 0 > $2_1 >>> 0;
                        }
                        if (!$7_1) {
                         break block78
                        }
                        HEAP32[$8_1 + 168 >> 2] = $1_1;
                        $3_1 = $3_1 | 4;
                       }
                       $0_1 = $1_1 >>> 0 > $32_1 >>> 0 ? $1_1 : $32_1;
                       if ($0_1 >>> 0 >= 41) {
                        break block74
                       }
                       block83 : {
                        block82 : {
                         if (!$0_1) {
                          break block82
                         }
                         $2_1 = $0_1 << 2;
                         while (1) {
                          $4_1 = HEAP32[$2_1 + $27_1 >> 2];
                          $6_1 = HEAP32[$2_1 + $40_1 >> 2];
                          if (($4_1 | 0) == ($6_1 | 0)) {
                           $2_1 = $2_1 - 4 | 0;
                           if ($2_1) {
                            continue
                           }
                           break block82;
                          }
                          break;
                         };
                         if ($4_1 >>> 0 >= $6_1 >>> 0) {
                          break block82
                         }
                         $0_1 = $1_1;
                         break block83;
                        }
                        if ($0_1) {
                         $7_1 = 1;
                         $14_1 = 0;
                         block84 : {
                          if (($0_1 | 0) != 1) {
                           $6_1 = $0_1 & 1;
                           $22_1 = $0_1 & 62;
                           $2_1 = $8_1 + 8 | 0;
                           $10_1 = $8_1 + 340 | 0;
                           while (1) {
                            $4_1 = HEAP32[$2_1 >> 2];
                            $1_1 = $4_1 + (HEAP32[$10_1 >> 2] ^ -1) | 0;
                            $7_1 = $1_1 + ($7_1 & 1) | 0;
                            HEAP32[$2_1 >> 2] = $7_1;
                            $4_1 = $1_1 >>> 0 < $4_1 >>> 0 | $1_1 >>> 0 > $7_1 >>> 0;
                            $7_1 = $2_1 + 4 | 0;
                            $23_1 = HEAP32[$7_1 >> 2];
                            $1_1 = $23_1 + (HEAP32[$10_1 + 4 >> 2] ^ -1) | 0;
                            $4_1 = $4_1 + $1_1 | 0;
                            HEAP32[$7_1 >> 2] = $4_1;
                            $7_1 = $1_1 >>> 0 < $23_1 >>> 0 | $1_1 >>> 0 > $4_1 >>> 0;
                            $10_1 = $10_1 + 8 | 0;
                            $2_1 = $2_1 + 8 | 0;
                            $14_1 = $14_1 + 2 | 0;
                            if (($22_1 | 0) != ($14_1 | 0)) {
                             continue
                            }
                            break;
                           };
                           if (!$6_1) {
                            break block84
                           }
                          }
                          $2_1 = $14_1 << 2;
                          $4_1 = $2_1 + ($8_1 + 8 | 0) | 0;
                          $1_1 = HEAP32[$4_1 >> 2];
                          $6_1 = $4_1;
                          $2_1 = $1_1 + (HEAP32[$2_1 + $20_1 >> 2] ^ -1) | 0;
                          $4_1 = $2_1 + $7_1 | 0;
                          HEAP32[$6_1 >> 2] = $4_1;
                          $7_1 = $2_1 >>> 0 > $4_1 >>> 0 | $1_1 >>> 0 > $2_1 >>> 0;
                         }
                         if (!$7_1) {
                          break block78
                         }
                        }
                        HEAP32[$8_1 + 168 >> 2] = $0_1;
                        $3_1 = $3_1 + 2 | 0;
                       }
                       $6_1 = $0_1 >>> 0 > $18_1 >>> 0 ? $0_1 : $18_1;
                       if ($6_1 >>> 0 >= 41) {
                        break block72
                       }
                       block86 : {
                        block85 : {
                         if (!$6_1) {
                          break block85
                         }
                         $2_1 = $6_1 << 2;
                         while (1) {
                          $1_1 = HEAP32[$2_1 + $27_1 >> 2];
                          $4_1 = HEAP32[$2_1 + $39_1 >> 2];
                          if (($1_1 | 0) == ($4_1 | 0)) {
                           $2_1 = $2_1 - 4 | 0;
                           if ($2_1) {
                            continue
                           }
                           break block85;
                          }
                          break;
                         };
                         if ($1_1 >>> 0 >= $4_1 >>> 0) {
                          break block85
                         }
                         $6_1 = $0_1;
                         break block86;
                        }
                        if ($6_1) {
                         $7_1 = 1;
                         $14_1 = 0;
                         block87 : {
                          if (($6_1 | 0) != 1) {
                           $4_1 = $6_1 & 1;
                           $22_1 = $6_1 & 62;
                           $2_1 = $8_1 + 8 | 0;
                           $10_1 = $8_1 + 176 | 0;
                           while (1) {
                            $1_1 = HEAP32[$2_1 >> 2];
                            $0_1 = $1_1 + (HEAP32[$10_1 >> 2] ^ -1) | 0;
                            $7_1 = $0_1 + ($7_1 & 1) | 0;
                            HEAP32[$2_1 >> 2] = $7_1;
                            $1_1 = $0_1 >>> 0 < $1_1 >>> 0 | $0_1 >>> 0 > $7_1 >>> 0;
                            $7_1 = $2_1 + 4 | 0;
                            $23_1 = HEAP32[$7_1 >> 2];
                            $0_1 = $23_1 + (HEAP32[$10_1 + 4 >> 2] ^ -1) | 0;
                            $1_1 = $1_1 + $0_1 | 0;
                            HEAP32[$7_1 >> 2] = $1_1;
                            $7_1 = $0_1 >>> 0 < $23_1 >>> 0 | $0_1 >>> 0 > $1_1 >>> 0;
                            $10_1 = $10_1 + 8 | 0;
                            $2_1 = $2_1 + 8 | 0;
                            $14_1 = $14_1 + 2 | 0;
                            if (($22_1 | 0) != ($14_1 | 0)) {
                             continue
                            }
                            break;
                           };
                           if (!$4_1) {
                            break block87
                           }
                          }
                          $1_1 = $14_1 << 2;
                          $2_1 = $1_1 + ($8_1 + 8 | 0) | 0;
                          $0_1 = HEAP32[$2_1 >> 2];
                          $4_1 = $2_1;
                          $1_1 = $0_1 + (HEAP32[$1_1 + ($8_1 + 176 | 0) >> 2] ^ -1) | 0;
                          $2_1 = $1_1 + $7_1 | 0;
                          HEAP32[$4_1 >> 2] = $2_1;
                          $7_1 = $1_1 >>> 0 > $2_1 >>> 0 | $0_1 >>> 0 > $1_1 >>> 0;
                         }
                         if (!$7_1) {
                          break block78
                         }
                        }
                        HEAP32[$8_1 + 168 >> 2] = $6_1;
                        $3_1 = $3_1 + 1 | 0;
                       }
                       if (($5_1 | 0) == ($11_1 | 0)) {
                        break block88
                       }
                       HEAP8[$5_1 + $17_1 | 0] = $3_1 + 48;
                       block89 : {
                        if (!$6_1) {
                         $6_1 = 0;
                         break block89;
                        }
                        $14_1 = $6_1 << 2;
                        $0_1 = $14_1 - 4 | 0;
                        $1_1 = ($0_1 >>> 2 | 0) + 1 | 0;
                        $7_1 = $1_1 & 3;
                        block91 : {
                         block90 : {
                          if ($0_1 >>> 0 < 12) {
                           $3_1 = 0;
                           $2_1 = $8_1 + 8 | 0;
                           break block90;
                          }
                          $10_1 = $1_1 & 2147483644;
                          $3_1 = 0;
                          $2_1 = $8_1 + 8 | 0;
                          while (1) {
                           $1_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, 10, 0);
                           $0_1 = i64toi32_i32$HIGH_BITS;
                           $1_1 = $1_1 + $3_1 | 0;
                           $0_1 = $1_1 >>> 0 < $3_1 >>> 0 ? $0_1 + 1 | 0 : $0_1;
                           HEAP32[$2_1 >> 2] = $1_1;
                           $1_1 = $2_1 + 4 | 0;
                           $5_1 = $1_1;
                           $3_1 = $0_1;
                           $1_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0) + $0_1 | 0;
                           $0_1 = i64toi32_i32$HIGH_BITS;
                           $0_1 = $1_1 >>> 0 < $3_1 >>> 0 ? $0_1 + 1 | 0 : $0_1;
                           HEAP32[$5_1 >> 2] = $1_1;
                           $1_1 = $2_1 + 8 | 0;
                           $5_1 = $1_1;
                           $1_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0) + $0_1 | 0;
                           $4_1 = i64toi32_i32$HIGH_BITS;
                           $4_1 = $1_1 >>> 0 < $0_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
                           HEAP32[$5_1 >> 2] = $1_1;
                           $0_1 = $2_1 + 12 | 0;
                           $1_1 = $0_1;
                           $0_1 = __wasm_i64_mul(HEAP32[$0_1 >> 2], 0, 10, 0) + $4_1 | 0;
                           $5_1 = i64toi32_i32$HIGH_BITS;
                           HEAP32[$1_1 >> 2] = $0_1;
                           $3_1 = $0_1 >>> 0 < $4_1 >>> 0 ? $5_1 + 1 | 0 : $5_1;
                           $2_1 = $2_1 + 16 | 0;
                           $10_1 = $10_1 - 4 | 0;
                           if ($10_1) {
                            continue
                           }
                           break;
                          };
                          if (!$7_1) {
                           break block91
                          }
                         }
                         $10_1 = $7_1 << 2;
                         while (1) {
                          $1_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, 10, 0);
                          $0_1 = i64toi32_i32$HIGH_BITS;
                          $1_1 = $1_1 + $3_1 | 0;
                          $0_1 = $1_1 >>> 0 < $3_1 >>> 0 ? $0_1 + 1 | 0 : $0_1;
                          HEAP32[$2_1 >> 2] = $1_1;
                          $2_1 = $2_1 + 4 | 0;
                          $3_1 = $0_1;
                          $10_1 = $10_1 - 4 | 0;
                          if ($10_1) {
                           continue
                          }
                          break;
                         };
                        }
                        if (!$3_1) {
                         break block89
                        }
                        if (($6_1 | 0) == 40) {
                         break block65
                        }
                        HEAP32[$14_1 + ($8_1 + 8 | 0) >> 2] = $3_1;
                        $6_1 = $6_1 + 1 | 0;
                       }
                       HEAP32[$8_1 + 168 >> 2] = $6_1;
                       if (($13_1 | 0) != ($12_1 | 0)) {
                        continue
                       }
                       break;
                      };
                      $1_1 = 0;
                      break block71;
                     }
                     $76($11_1, $11_1, 1054708);
                     wasm2js_trap();
                    }
                    if ($11_1 >>> 0 < $12_1 >>> 0) {
                     break block92
                    }
                    block93 : {
                     if (($5_1 | 0) == ($12_1 | 0)) {
                      break block93
                     }
                     $0_1 = $12_1 - $5_1 | 0;
                     if (!$0_1) {
                      break block93
                     }
                     $100($5_1 + $17_1 | 0, 48, $0_1);
                    }
                    HEAP16[$19_1 + 8 >> 1] = $15_1;
                    HEAP32[$19_1 + 4 >> 2] = $12_1;
                    break block94;
                   }
                   $67(1054056, 28, 1054612);
                   wasm2js_trap();
                  }
                  $67(1054248, 29, 1054628);
                  wasm2js_trap();
                 }
                 $67(1054296, 28, 1054644);
                 wasm2js_trap();
                }
                $67(1054540, 54, 1054756);
                wasm2js_trap();
               }
               $67(1054468, 55, 1054740);
               wasm2js_trap();
              }
              $67(1052204, 27, 1052260);
              wasm2js_trap();
             }
             $75($5_1, $12_1, $11_1, 1054724);
             wasm2js_trap();
            }
            block106 : {
             block95 : {
              if (!$18_1) {
               break block95
              }
              $13_1 = $18_1 << 2;
              $0_1 = $13_1 - 4 | 0;
              $2_1 = ($0_1 >>> 2 | 0) + 1 | 0;
              $7_1 = $2_1 & 3;
              block97 : {
               block96 : {
                if ($0_1 >>> 0 < 12) {
                 $3_1 = 0;
                 $2_1 = $8_1 + 176 | 0;
                 break block96;
                }
                $10_1 = $2_1 & 2147483644;
                $3_1 = 0;
                $2_1 = $8_1 + 176 | 0;
                while (1) {
                 $4_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, 5, 0);
                 $0_1 = i64toi32_i32$HIGH_BITS;
                 $5_1 = $3_1 + $4_1 | 0;
                 $0_1 = $5_1 >>> 0 < $3_1 >>> 0 ? $0_1 + 1 | 0 : $0_1;
                 HEAP32[$2_1 >> 2] = $5_1;
                 $5_1 = $2_1 + 4 | 0;
                 $3_1 = $5_1;
                 $4_1 = $0_1;
                 $5_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, 5, 0) + $0_1 | 0;
                 $0_1 = i64toi32_i32$HIGH_BITS;
                 $0_1 = $5_1 >>> 0 < $4_1 >>> 0 ? $0_1 + 1 | 0 : $0_1;
                 HEAP32[$3_1 >> 2] = $5_1;
                 $5_1 = $2_1 + 8 | 0;
                 $4_1 = $5_1;
                 $3_1 = __wasm_i64_mul(HEAP32[$5_1 >> 2], 0, 5, 0) + $0_1 | 0;
                 $5_1 = i64toi32_i32$HIGH_BITS;
                 $5_1 = $3_1 >>> 0 < $0_1 >>> 0 ? $5_1 + 1 | 0 : $5_1;
                 HEAP32[$4_1 >> 2] = $3_1;
                 $0_1 = $2_1 + 12 | 0;
                 $3_1 = $0_1;
                 $0_1 = __wasm_i64_mul(HEAP32[$0_1 >> 2], 0, 5, 0) + $5_1 | 0;
                 $4_1 = i64toi32_i32$HIGH_BITS;
                 HEAP32[$3_1 >> 2] = $0_1;
                 $3_1 = $0_1 >>> 0 < $5_1 >>> 0 ? $4_1 + 1 | 0 : $4_1;
                 $2_1 = $2_1 + 16 | 0;
                 $10_1 = $10_1 - 4 | 0;
                 if ($10_1) {
                  continue
                 }
                 break;
                };
                if (!$7_1) {
                 break block97
                }
               }
               $10_1 = $7_1 << 2;
               while (1) {
                $4_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, 5, 0);
                $0_1 = i64toi32_i32$HIGH_BITS;
                $5_1 = $3_1 + $4_1 | 0;
                $0_1 = $5_1 >>> 0 < $3_1 >>> 0 ? $0_1 + 1 | 0 : $0_1;
                HEAP32[$2_1 >> 2] = $5_1;
                $2_1 = $2_1 + 4 | 0;
                $3_1 = $0_1;
                $10_1 = $10_1 - 4 | 0;
                if ($10_1) {
                 continue
                }
                break;
               };
              }
              if (!$3_1) {
               $16_1 = $18_1;
               break block95;
              }
              if (($18_1 | 0) == 40) {
               break block65
              }
              HEAP32[$13_1 + ($8_1 + 176 | 0) >> 2] = $3_1;
              $16_1 = $18_1 + 1 | 0;
             }
             HEAP32[$8_1 + 336 >> 2] = $16_1;
             $2_1 = $6_1 >>> 0 > $16_1 >>> 0 ? $6_1 : $16_1;
             if ($2_1 >>> 0 >= 41) {
              break block56
             }
             block101 : {
              block100 : {
               block103 : {
                block102 : {
                 block99 : {
                  block98 : {
                   if (!$2_1) {
                    break block98
                   }
                   $2_1 = $2_1 << 2;
                   $3_1 = $8_1 + 172 | 0;
                   $4_1 = $8_1 + 4 | 0;
                   while (1) {
                    $0_1 = HEAP32[$2_1 + $4_1 >> 2];
                    $5_1 = HEAP32[$2_1 + $3_1 >> 2];
                    if (($0_1 | 0) == ($5_1 | 0)) {
                     $2_1 = $2_1 - 4 | 0;
                     if ($2_1) {
                      continue
                     }
                     break block98;
                    }
                    break;
                   };
                   switch (($0_1 >>> 0 > $5_1 >>> 0) - ($0_1 >>> 0 < $5_1 >>> 0) & 255) {
                   case 0:
                    break block98;
                   case 1:
                    break block99;
                   default:
                    break block100;
                   };
                  }
                  $0_1 = 0;
                  if ($1_1) {
                   break block101
                  }
                  $0_1 = $12_1 - 1 | 0;
                  if ($0_1 >>> 0 >= $11_1 >>> 0) {
                   break block102
                  }
                  if (!(HEAP8[$0_1 + $17_1 | 0] & 1)) {
                   break block100
                  }
                 }
                 if ($11_1 >>> 0 < $12_1 >>> 0) {
                  break block103
                 }
                 $0_1 = $12_1 + $17_1 | 0;
                 block104 : {
                  if (!$12_1) {
                   break block104
                  }
                  $2_1 = 0;
                  while (1) {
                   $5_1 = $0_1 + $2_1 | 0;
                   if (HEAPU8[$5_1 - 1 | 0] == 57) {
                    $2_1 = $2_1 - 1 | 0;
                    if ($12_1 + $2_1 | 0) {
                     continue
                    }
                    break block104;
                   }
                   break;
                  };
                  $0_1 = $5_1 - 1 | 0;
                  HEAP8[$0_1 | 0] = HEAPU8[$0_1 | 0] + 1;
                  $0_1 = 0 - $2_1 | 0;
                  if (!$0_1) {
                   break block100
                  }
                  $100($5_1, 48, $0_1);
                  break block100;
                 }
                 $2_1 = 49;
                 block105 : {
                  if ($1_1) {
                   break block105
                  }
                  HEAP8[$17_1 | 0] = 49;
                  $2_1 = 48;
                  $1_1 = $12_1 - 1 | 0;
                  if (!$1_1) {
                   break block105
                  }
                  $100($17_1 + 1 | 0, 48, $1_1);
                 }
                 $15_1 = $15_1 + 1 | 0;
                 if ($30_1) {
                  break block100
                 }
                 if ($11_1 >>> 0 <= $12_1 >>> 0) {
                  break block100
                 }
                 HEAP8[$0_1 | 0] = $2_1;
                 $12_1 = $12_1 + 1 | 0;
                 break block100;
                }
                $76($0_1, $11_1, 1054660);
                wasm2js_trap();
               }
               $75(0, $12_1, $11_1, 1054676);
               wasm2js_trap();
              }
              if ($11_1 >>> 0 < $12_1 >>> 0) {
               break block106
              }
              $0_1 = $12_1;
             }
             HEAP16[$19_1 + 8 >> 1] = $15_1;
             HEAP32[$19_1 + 4 >> 2] = $0_1;
             break block94;
            }
            $75(0, $12_1, $11_1, 1054692);
            wasm2js_trap();
           }
           HEAP32[$19_1 >> 2] = $17_1;
           global$0 = $8_1 + 832 | 0;
           break block107;
          }
          $75(0, $2_1, 40, 1052260);
          wasm2js_trap();
         }
         $75(0, $1_1, 40, 1052260);
         wasm2js_trap();
        }
        $76(40, 40, 1052260);
        wasm2js_trap();
       }
       $75(0, $6_1, 40, 1052260);
       wasm2js_trap();
      }
      $75(0, $0_1, 40, 1052260);
      wasm2js_trap();
     }
     $67(1052231, 26, 1052260);
     wasm2js_trap();
    }
   }
   $1_1 = $26_1 ? $37_1 : $36_1;
   $16_1 = $26_1 | $38_1;
   $0_1 = HEAP16[$9_1 + 1096 >> 1];
   if (($0_1 | 0) > ($21_1 | 0)) {
    $68($9_1 + 8 | 0, HEAP32[$9_1 + 1088 >> 2], HEAP32[$9_1 + 1092 >> 2], $0_1, $24_1, $9_1 + 1040 | 0);
    $6_1 = HEAP32[$9_1 + 12 >> 2];
    $0_1 = HEAP32[$9_1 + 8 >> 2];
    break block33;
   }
   $6_1 = 2;
   HEAP16[$9_1 + 1040 >> 1] = 2;
   if (!$24_1) {
    $6_1 = 1;
    HEAP32[$9_1 + 1048 >> 2] = 1;
    HEAP32[$9_1 + 1044 >> 2] = 1052119;
    $0_1 = $9_1 + 1040 | 0;
    break block33;
   }
   HEAP32[$9_1 + 1056 >> 2] = $24_1;
   HEAP16[$9_1 + 1052 >> 1] = 0;
   HEAP32[$9_1 + 1048 >> 2] = 2;
   HEAP32[$9_1 + 1044 >> 2] = 1052120;
   $0_1 = $9_1 + 1040 | 0;
  }
  HEAP32[$9_1 + 1100 >> 2] = $6_1;
  HEAP32[$9_1 + 1096 >> 2] = $0_1;
  HEAP32[$9_1 + 1092 >> 2] = $16_1;
  HEAP32[$9_1 + 1088 >> 2] = $1_1;
  $0_1 = $69($35_1, $9_1 + 1088 | 0);
  global$0 = $9_1 + 1136 | 0;
  return $0_1 | 0;
 }
 
 function $98($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0;
  $6_1 = $0_1;
  $5_1 = $3_1;
  $7_1 = __wasm_i64_mul($5_1, 0, $1_1, 0);
  $8_1 = i64toi32_i32$HIGH_BITS;
  $10_1 = $4_1;
  $4_1 = 0;
  $3_1 = __wasm_i64_mul($1_1, 0, $10_1, $4_1);
  $1_1 = i64toi32_i32$HIGH_BITS;
  $4_1 = $1_1;
  $11_1 = $2_1;
  $2_1 = 0;
  $2_1 = __wasm_i64_mul($5_1, 0, $11_1, $2_1);
  $0_1 = $2_1 + $3_1 | 0;
  $5_1 = i64toi32_i32$HIGH_BITS + $1_1 | 0;
  $1_1 = $0_1 >>> 0 < $2_1 >>> 0 ? $5_1 + 1 | 0 : $5_1;
  $9_1 = $0_1 + $8_1 | 0;
  $5_1 = 0;
  $2_1 = $5_1 + $7_1 | 0;
  HEAP32[$6_1 >> 2] = $2_1;
  HEAP32[$6_1 + 4 >> 2] = $9_1;
  $7_1 = ($9_1 | 0) == ($8_1 | 0) & $7_1 >>> 0 > $2_1 >>> 0 | $9_1 >>> 0 < $8_1 >>> 0;
  $0_1 = ($1_1 | 0) == ($4_1 | 0) & $0_1 >>> 0 < $3_1 >>> 0 | $1_1 >>> 0 < $4_1 >>> 0;
  $2_1 = __wasm_i64_mul($10_1, 0, $11_1, 0) + $1_1 | 0;
  $0_1 = $0_1 + i64toi32_i32$HIGH_BITS | 0;
  $0_1 = $1_1 >>> 0 > $2_1 >>> 0 ? $0_1 + 1 | 0 : $0_1;
  $1_1 = $2_1 + $7_1 | 0;
  $0_1 = $1_1 >>> 0 < $2_1 >>> 0 ? $0_1 + 1 | 0 : $0_1;
  HEAP32[$6_1 + 8 >> 2] = $1_1;
  HEAP32[$6_1 + 12 >> 2] = $0_1;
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
 
 function $100($0_1, $1_1, $2_1) {
  if ($0_1 + $2_1 >>> 0 > __wasm_memory_size() << 16 >>> 0) {
   wasm2js_trap()
  }
  while (1) {
   if ($2_1) {
    $2_1 = $2_1 - 1 | 0;
    HEAP8[$2_1 + $0_1 | 0] = $1_1;
    continue;
   }
   break;
  };
 }
 
 function __wasm_i64_mul($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0;
  $4_1 = $2_1 >>> 16 | 0;
  $5_1 = $0_1 >>> 16 | 0;
  $9_1 = Math_imul($4_1, $5_1);
  $6_1 = $2_1 & 65535;
  $7_1 = $0_1 & 65535;
  $8_1 = Math_imul($6_1, $7_1);
  $5_1 = ($8_1 >>> 16 | 0) + Math_imul($5_1, $6_1) | 0;
  $4_1 = ($5_1 & 65535) + Math_imul($4_1, $7_1) | 0;
  i64toi32_i32$HIGH_BITS = (Math_imul($1_1, $2_1) + $9_1 | 0) + Math_imul($0_1, $3_1) + ($5_1 >>> 16) + ($4_1 >>> 16) | 0;
  return $8_1 & 65535 | $4_1 << 16;
 }
 
 function __wasm_i64_udiv($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0;
  __inlined_func$_ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E$9 : {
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
             if (!$2_1) {
              break label$11
             }
             break label$9;
            }
            i64toi32_i32$HIGH_BITS = 0;
            $0_1 = ($0_1 >>> 0) / ($2_1 >>> 0) | 0;
            break __inlined_func$_ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E$9;
           }
           if (!$0_1) {
            break label$7
           }
           break label$6;
          }
          if (!($2_1 - 1 & $2_1)) {
           break label$5
          }
          $6_1 = (Math_clz32($2_1) + 33 | 0) - Math_clz32($1_1) | 0;
          $5_1 = 0 - $6_1 | 0;
          break label$3;
         }
         i64toi32_i32$HIGH_BITS = 0;
         $0_1 = ($1_1 >>> 0) / 0 | 0;
         break __inlined_func$_ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E$9;
        }
        $3_1 = 32 - Math_clz32($1_1) | 0;
        if ($3_1 >>> 0 < 31) {
         break label$4
        }
        break label$2;
       }
       if (($2_1 | 0) == 1) {
        break label$1
       }
       if ($2_1) {
        $3_1 = 31 - Math_clz32($2_1 - 1 ^ $2_1) | 0
       } else {
        $3_1 = 32
       }
       $2_1 = $3_1 & 31;
       if (($3_1 & 63) >>> 0 >= 32) {
        $3_1 = 0;
        $0_1 = $1_1 >>> $2_1 | 0;
       } else {
        $3_1 = $1_1 >>> $2_1 | 0;
        $0_1 = ((1 << $2_1) - 1 & $1_1) << 32 - $2_1 | $0_1 >>> $2_1;
       }
       i64toi32_i32$HIGH_BITS = $3_1;
       break __inlined_func$_ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E$9;
      }
      $6_1 = $3_1 + 1 | 0;
      $5_1 = 63 - $3_1 | 0;
     }
     $3_1 = $6_1 & 63;
     $4_1 = $3_1 & 31;
     if ($3_1 >>> 0 >= 32) {
      $3_1 = 0;
      $7_1 = $1_1 >>> $4_1 | 0;
     } else {
      $3_1 = $1_1 >>> $4_1 | 0;
      $7_1 = ((1 << $4_1) - 1 & $1_1) << 32 - $4_1 | $0_1 >>> $4_1;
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
      $5_1 = $2_1 - 1 | 0;
      $11_1 = ($5_1 | 0) == -1 ? -1 : 0;
      while (1) {
       $8_1 = $3_1 << 1 | $7_1 >>> 31;
       $3_1 = $7_1 << 1 | $1_1 >>> 31;
       $4_1 = $11_1 - ($8_1 + ($3_1 >>> 0 > $5_1 >>> 0) | 0) >> 31;
       $9_1 = $2_1 & $4_1;
       $7_1 = $3_1 - $9_1 | 0;
       $3_1 = $8_1 - ($3_1 >>> 0 < $9_1 >>> 0) | 0;
       $1_1 = $1_1 << 1 | $0_1 >>> 31;
       $0_1 = $10_1 | $0_1 << 1;
       $10_1 = $4_1 & 1;
       $6_1 = $6_1 - 1 | 0;
       if ($6_1) {
        continue
       }
       break;
      };
     }
     i64toi32_i32$HIGH_BITS = $1_1 << 1 | $0_1 >>> 31;
     $0_1 = $10_1 | $0_1 << 1;
     break __inlined_func$_ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E$9;
    }
    $0_1 = 0;
    $1_1 = 0;
   }
   i64toi32_i32$HIGH_BITS = $1_1;
  }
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
 var FUNCTION_TABLE = [null, $2, $94, $97, $96, $25, $6, $24, $23, $26, $37, $46, $6, $55, $54, $59, $53, $52, $50, $51, $6, $49, $57, $56, $58, $48, $47, $6, $65, $64, $66, $63, $89, $90, $72, $84, $86, $88, $95];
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
  "ce_create": $27, 
  "ce_destroy": $28, 
  "ce_out_ptr": $29, 
  "ce_set_hp": $30, 
  "ce_snapshot": $31, 
  "ce_step": $32, 
  "ce_version": $33
 };
}

var retasmFunc = asmFunc({
});
export var memory = retasmFunc.memory;
export var ce_create = retasmFunc.ce_create;
export var ce_destroy = retasmFunc.ce_destroy;
export var ce_out_ptr = retasmFunc.ce_out_ptr;
export var ce_set_hp = retasmFunc.ce_set_hp;
export var ce_snapshot = retasmFunc.ce_snapshot;
export var ce_step = retasmFunc.ce_step;
export var ce_version = retasmFunc.ce_version;
