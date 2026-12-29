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
  base64DecodeToExistingUint8Array(bufferView, 1048576, "wAEuwAAWc2xpY2UgaW5kZXggc3RhcnRzIGF0IMANIGJ1dCBlbmRzIGF0IMAAIGluZGV4IG91dCBvZiBib3VuZHM6IHRoZSBsZW4gaXMgwBIgYnV0IHRoZSBpbmRleCBpcyDAABJyYW5nZSBzdGFydCBpbmRleCDAIiBvdXQgb2YgcmFuZ2UgZm9yIHNsaWNlIG9mIGxlbmd0aCDAABByYW5nZSBlbmQgaW5kZXggwCIgb3V0IG9mIHJhbmdlIGZvciBzbGljZSBvZiBsZW5ndGggwAAGUk9VTkQgwAARbWluID4gbWF4LiBtaW4gPSDACCwgbWF4ID0gwAAkbWluID4gbWF4LCBvciBlaXRoZXIgd2FzIE5hTi4gbWluID0gwAgsIG1heCA9IMAAEGFzc2VydGlvbiBgbGVmdCDAFyByaWdodGAgZmFpbGVkCiAgbGVmdDogwAkKIHJpZ2h0OiDAABBhc3NlcnRpb24gYGxlZnQgwBAgcmlnaHRgIGZhaWxlZDogwAkKICBsZWZ0OiDACQogcmlnaHQ6IMAASGNhbm5vdCBhY2Nlc3MgYSBUaHJlYWQgTG9jYWwgU3RvcmFnZSB2YWx1ZSBkdXJpbmcgb3IgYWZ0ZXIgZGVzdHJ1Y3Rpb246IMAAwAI6IMAAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9jb3JlL3NyYy9udW0vaW1wL2ZsdDJkZWMvc3RyYXRlZ3kvZ3Jpc3UucnMAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9hbGxvYy9zcmMvZm10LnJzAC9ydXN0Yy8yZDgxNDRiNzg4MDU5N2I2ZTZkM2RmZDYzYTlhOWVmYWUzZjUzM2QzL2xpYnJhcnkvY29yZS9zcmMvbnVtL2ltcC9kaXlfZmxvYXQucnMAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9zdGQvc3JjL3N5cy90aHJlYWRfbG9jYWwvbm9fdGhyZWFkcy5ycwAvcnVzdGMvMmQ4MTQ0Yjc4ODA1OTdiNmU2ZDNkZmQ2M2E5YTllZmFlM2Y1MzNkMy9saWJyYXJ5L3N0ZC9zcmMvc3lzL3N5bmMvcndsb2NrL25vX3RocmVhZHMucnMAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9jb3JlL3NyYy9udW0vaW1wL2ZsdDJkZWMvc3RyYXRlZ3kvZHJhZ29uLnJzAC9ydXN0Yy8yZDgxNDRiNzg4MDU5N2I2ZTZkM2RmZDYzYTlhOWVmYWUzZjUzM2QzL2xpYnJhcnkvY29yZS9zcmMvbnVtL2ltcC9iaWdudW0ucnMAc3JjL3NpbS5ycwAvcnVzdGMvMmQ4MTQ0Yjc4ODA1OTdiNmU2ZDNkZmQ2M2E5YTllZmFlM2Y1MzNkMy9saWJyYXJ5L3N0ZC9zcmMvdGhyZWFkL2xvY2FsLnJzAHNyYy9haS5ycwAvcnVzdGMvMmQ4MTQ0Yjc4ODA1OTdiNmU2ZDNkZmQ2M2E5YTllZmFlM2Y1MzNkMy9saWJyYXJ5L2FsbG9jL3NyYy9yYXdfdmVjL21vZC5ycwAvcnVzdGMvMmQ4MTQ0Yjc4ODA1OTdiNmU2ZDNkZmQ2M2E5YTllZmFlM2Y1MzNkMy9saWJyYXJ5L2NvcmUvc3JjL251bS9pbXAvZmx0MmRlYy9tb2QucnMAL3J1c3QvZGVwcy9kbG1hbGxvYy0wLjIuMTMvc3JjL2RsbWFsbG9jLnJzAHNyYy9saWIucnMAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9jb3JlL3NyYy9udW0vZjMyLnJzAAAAAHAEEABPAAAArAEAABkAAABBdHRlbXB0ZWQgdG8gaW5pdGlhbGl6ZSB0aHJlYWQtbG9jYWwgd2hpbGUgaXQgaXMgYmVpbmcgZHJvcHBlZAAA8QIQAF4AAABrAAAADQAAAHt9AACeBRAACgAAAFgAAAAZAAAAngUQAAoAAAAwAAAAGAAAAJ4FEAAKAAAAqAAAABkAAACeBRAACgAAAGUAAAAVAAAAngUQAAoAAACZAAAAGQAAAJ4FEAAKAAAAeAAAABkAAACeBRAACgAAAEYAAAAZAAAAngUQAAoAAACKAAAAGQAAAJ4FEAAKAAAAjAAAAC8AAACeBRAACgAAACcAAAAZAAAAZQQQAAoAAADcBAAAQAAAAAUAAAAKAAAAGgAAACwAAAA6AAAARgAAAE4AAABVAAAAWgAAAF4AAADABBAACQAAAGgAAAAYAAAAFgATABAADgAMAAoACQAIAAcAAADABBAACQAAAH4AAABfAAAAFgAAACAAAAAsAAAANgAAAD4AAABGAAAATAAAAFIAAABWAAAAAAAAAAEAAAACAAAAAwAAAAUAAAAHAAAACQAAAAsAAAANAAAAwAQQAAkAAACWAAAAGAAAAAUAAAAOAAAAGgAAACYAAAAyAAAAPAAAAEQAAABMAAAAUgAAAMAEEAAJAAAAsAAAABQAAAAMAAAAGAAAACgAAAA2AAAAQgAAAEwAAABUAAAAWgAAAF4AAADABBAACQAAAMkAAAAUAAAAwAQQAAkAAABbAAAAOAAAACIAAAAaAAAAEwAAAA8AAAAMAAAACQAAAAcAAAAGAAAABQAAAMAEEAAJAAAADwEAABUAAABlBBAACgAAAJIBAAARAAAAcm91bmRfYmVsbEZJR0hUIWZpZ2h0X3N0YXJ0dGVjaABlBBAACgAAAFwEAAAbAAAARklOQUwgUk9VTkRwcm9qZWN0aWxlc3BlY2lhbF9jYXN0c3VwZXJfZmxhc2hUSU1FIE9WRVIgLSBDUFVUSU1FIE9WRVIgLSBQMWtvSy5PLiFQRVJGRUNUIEsuTy4hRE9VQkxFIEsuTy4hd2hvb3NoX2xpZ2h0d2hvb3NoX2hlYXZ5Uk9VTkQgMXdhcnBkcmlsbHRodWQAAAAAAIA/AACAPwAAgL8MABYAIAB0aHJvd2hpdF9oZWF2eWUEEAAKAAAAQQUAACsAAABlBBAACgAAAEcFAAAuAAAAZQQQAAoAAABNBQAAJQAAAGNsYXNoREVGRUFUZGVmZWF0dmljdG9yeWUEEAAKAAAAmwUAABoAAABlBBAACgAAAAMFAAAgAAAAZQQQAAoAAAAHBQAAGwAAAGUEEAAKAAAAKAUAAC8AAABidXJzdAAAAGUEEAAKAAAA9gQAAC4AAABlBBAACgAAANUEAAAwAAAAZQQQAAoAAADVBAAARgAAAGUEEAAKAAAA5AQAACkAAABlBBAACgAAAFwFAAAhAAAAZQQQAAoAAABeBQAAFAAAAGUEEAAKAAAAjgUAAB0AAABwYXJyeV9zdGFuY2VkYXNoanVtcGUEEAAKAAAAMwYAAB8AAABhcm1vcmhpdF9saWdodGhpdF9zdXBlcmNvdW50ZXJibG9ja3BhcnJ5ZQQQAAoAAACqBQAAFgAAAGxhbmR9AAAAheuRP9ACAACMAAAA9iicP9ACAABrYWlyb2JyYW12ZXNwZXJjb3Jhc29saXN1bWJyYXJ1bWJvbml2YXRhbWJvb3JpZWxuYWRpcgAAAKkFEABLAAAAHQYAAAkAAABza3lfcGFnb2RhbW9sdGVuX2FudmlsY3liZXJfcm9vZnRvcGNvcmFsX2hhcmJvcmFtYmVyX29ic2VydmF0b3J5Y2xvY2t3b3JrX3NhbmN0dW1yb290X3ZpbGxhZ2Vmcm96ZW5fY2FyaWxsb25zdG9ybV9mZXN0aXZhbG1pcnJvcl9wYWxhY2VlZGdlX29mX25pZ2h0aWRsZXdhbGtjcm91Y2hsaWdodGhlYXZ5c3BlY2lhbHN1cGVyaGl0c3R1bmtub2NrZG93bmxvd3N3ZWVwYWlyX2xpZ2h0YWlyX2hlYXZ5c2tpbGx0aHJvd25nZXR1cHN0YWdnZXJwb3dlcnVsdHJhaW50cm9maWdodHJvdW5kX2VuZG1hdGNoX2VuZHtmcmFtZW1vZGVzdGFnZXBoYXNlcGhhc2VUaW1lcnJvdW5kdGltZXJTZWNoaXRzdG9wc2xvd21vc2hha2VzdXBlckZyZWV6ZXN1cGVyT3duZXJiYW5uZXJ3aW5uZXJzY29yZWZpZ2h0ZXJzW10scHJvamVjdGlsZXNzcGFya3NldmVudHNdfSxraW5keHlsaWZlbWF4TGlmZX1vd25lcnZ4d2hhZ2VkZWxheXZ5ZmFjaW5naHBtYXhIcG1ldGVyc3Bpcml0cG93ZXJUaW1lcnBvd2VyVG90YWxhY3Rpb25hY3Rpb25GcmFtZWFjdGlvblRvdGFsY29tYm9IaXRzY29tYm9EbWdjb21ib1RpbWVybGFzdEhpdERtZ3dpbnNmbGFzaGludnVsbmRvd25zdHVudGhyb3dEaXJub3Rlbm90ZVRpbWVycG93ZXJfZG93bnBvd2VyX3Vw");
  base64DecodeToExistingUint8Array(bufferView, 1052070, "wEAAAJRCAADQQTMzs0AAAAAACAANABcADwABAAABAAAAAAYAAAAMAAAABAAAAAcAAAAIAAAACQAAAG9wZW4tY2xhc2gtcnVzdCAzLjIuMAAAAIIAAACBAAAAfgAAAH4AAAB6AAAAgQAAAHsAAACBAAAAgAAAAH0AAACAAAAAqQHMAb0BzAGfAb0BzAGfAcwBzAGfAb0BzcwcQZqZ+UAAADBBMzMTQc3MDEEzMyNBAAAgQZqZKUFmZgZBmpkZQc3MDEGamZlAzcxsQGZmpkDNzIxAmpmJQDMzk0BmZpZAAACgQAAAgEDNzIxAAACAQJqZWcFmZkbBMzNjwTMzU8EAAFDBmplZwQAAYMHNzFzBmplJwWZmVsHNzEzBAQ==");
  base64DecodeToExistingUint8Array(bufferView, 1052368, "AQAAAAEAAAAAAJhCAACOQgAAjkIAAKxCAACIQgAAkkIAAIxCAACkQgAAlEIAAJxCAACYQjQAAAAoAAAAMAAAACwAAAAoAAAALAAAADIAAAAyAAAAKAAAACwAAAAoAAAAQgQAAEIEAAD3AwAA/AMAAMoDAAAaBAAA8gMAAC4EAAAQBAAA/AMAAC4EAAAKAAAADAAAAA0AAAAMAAAAEQAAABEAAAAMAAAADwAAAA4AAAANAAAADQAAACQLEAAuCxAAOgsQAEcLEABTCxAAZAsQAHULEACBCxAAkAsQAJ4LEACrCxAABQAAAAQAAAAGAAAABAAAAAUAAAAFAAAABQAAAAQAAAAFAAAABQAAAAUAAADcChAA4QoQAOUKEADrChAA7woQAPQKEAD5ChAA/goQAAILEAAHCxAADAsQAAUAAAAFAAAACQAAAAkAAAAnDBAALAwQADEMEAA6DBAABAAAAAQAAAAGAAAABAAAAAQAAAAFAAAABQAAAAUAAAAFAAAABwAAAAUAAAAHAAAACQAAAAcAAAAGAAAAAwAAAAUAAAAJAAAACQAAAAUAAAAFAAAABgAAAAUAAAAHAAAABQAAAAUAAAC4CxAAvAsQAMALEAB0ChAAcAoQAKYKEACrChAAxgsQAMsLEADQCxAA1wsQANwLEADjCxAApQkQAJ8JEADsCxAA7wsQAPQLEAD9CxAABgwQAFYJEAALDBAAEQwQABYMEAAdDBAAIgwQACIAIgAgACIAIAAgACAAIgAgACAAIgAmACgAJAAmACIAIgAuACYAKgAgACYA6gGpAcwBvQHMAZ8BzAHMAZ8BvQEMAAAADAAAAAQAAAANAAAADgAAAA8AAAAAAAAACAAAAAQAAAAQAAAAEQAAABIAAAATAAAAFAAAABAAAAAEAAAAFQAAABYAAAAXAAAAGAAAAFz26V/cAva58cFwbPJhwSRK/gw0cU/3X9845Hkl/hx0YXNzZXJ0aW9uIGZhaWxlZDogcHNpemUgPj0gc2l6ZSArIG1pbl9vdmVyaGVhZAAAcwUQACoAAACxBAAACQAAAGFzc2VydGlvbiBmYWlsZWQ6IHBzaXplIDw9IHNpemUgKyBtYXhfb3ZlcmhlYWQAAHMFEAAqAAAAtwQAAA0AAAByd2xvY2sgb3ZlcmZsb3dlZCByZWFkIGxvY2tzUAMQAF0AAAAVAAAALAAAAAAAAAAIAAAABAAAABkAAABBY2Nlc3NFcnJvcgAMAAAADAAAAAQAAAAaAAAAcndsb2NrIGhhcyBub3QgYmVlbiBsb2NrZWQgZm9yIHJlYWRpbmcAAFADEABdAAAAPgAAAAkAAABjYXBhY2l0eSBvdmVyZmxvdwAAAMoEEABQAAAAHAAAAAUAAAAbAAAADAAAAAQAAAAcAAAAHQAAAB4=");
  base64DecodeToExistingUint8Array(bufferView, 1053440, "AQAAAB8AAABhIGZvcm1hdHRpbmcgdHJhaXQgaW1wbGVtZW50YXRpb24gcmV0dXJuZWQgYW4gZXJyb3Igd2hlbiB0aGUgdW5kZXJseWluZyBzdHJlYW0gZGlkIG5vdAAAUgIQAEgAAACPAgAADgAAAEVycm9yMDEyMzQ1Njc4OWFiY2RlZgAAAAAAAAAEAAAABAAAACYAAABhc3NlcnRpb24gZmFpbGVkOiBwYXJ0cy5sZW4oKSA+PSA0YXNzZXJ0aW9uIGZhaWxlZDogYnVmLmxlbigpID49IE1BWF9TSUdfRElHSVRTLStOYU5pbmYwMC4wZTAwRTBhc3NlcnRpb24gZmFpbGVkOiBidWYubGVuKCkgPj0gbWF4bGVuAAAAGwUQAFcAAACLAgAADQAAAH0AAACbAhAAVQAAAC4AAAAJAAAAYXNzZXJ0aW9uIGZhaWxlZDogb3RoZXIgPiAwYXNzZXJ0aW9uIGZhaWxlZDogbm9ib3Jyb3cgfQASBBAAUgAAAIQBAAABAAAAYXNzZXJ0aW9uIGZhaWxlZDogZGlnaXRzIDwgNDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwPT0hPW1hdGNoZXMwMDAxMDIwMzA0MDUwNjA3MDgwOTEwMTExMjEzMTQxNTE2MTcxODE5MjAyMTIyMjMyNDI1MjYyNzI4MjkzMDMxMzIzMzM0MzUzNjM3MzgzOTQwNDE0MjQzNDQ0NTQ2NDc0ODQ5NTA1MTUyNTM1NDU1NTY1NzU4NTk2MDYxNjI2MzY0NjU2NjY3Njg2OTcwNzE3MjczNzQ3NTc2Nzc3ODc5ODA4MTgyODM4NDg1ODY4Nzg4ODk5MDkxOTI5Mzk0OTU5Njk3OTg5OS5hdHRlbXB0IHRvIGRpdmlkZSBieSB6ZXJvYXNzZXJ0aW9uIGZhaWxlZDogIWJ1Zi5pc19lbXB0eSgpABsFEABXAAAAtwAAAAUAAABhc3NlcnRpb24gZmFpbGVkOiBidWZbMF0gPiBiJzAnABsFEABXAAAAuAAAAAUAAAAbBRAAVwAAALkAAAAFAAAAGwUQAFcAAAAJAQAABQAAABsFEABXAAAACgEAAAUAAABlRWUtRS0AAN9FGj0DzxrmwfvM/gAAAADKxprHF/5wq9z71P4AAAAAT9y8vvyxd//2+9z+AAAAAAzWa0HvkVa+Efzk/gAAAAA8/H+QrR/QjSz87P4AAAAAg5pVMShcUdNG/PT+AAAAALXJpq2PrHGdYfz8/gAAAADLi+4jdyKc6nv8BP8AAAAAbVN4QJFJzK6W/Az/AAAAAFfOtl15EjyCsfwU/wAAAAA3VvtNNpQQwsv8HP8AAAAAT5hIOG/qlpDm/CT/AAAAAMc6giXLhXTXAP0s/wAAAAD0l7+Xzc+GoBv9NP8AAAAA5awqF5gKNO81/Tz/AAAAAI6yNSr7ZziyUP1E/wAAAAA7P8bS39TIhGv9TP8AAAAAus3TGidE3cWF/VT/AAAAAJbJJbvOn2uToP1c/wAAAACEpWJ9JGys27r9ZP8AAAAA9tpfDVhmq6PV/Wz/AAAAACbxw96T+OLz7/10/wAAAAC4gP+qqK21tQr+fP8AAAAAi0p8bAVfYocl/oT/AAAAAFMwwTRg/7zJP/6M/wAAAABVJrqRjIVOllr+lP8AAAAAvX4pcCR3+d90/pz/AAAAAI+45bifvd+mj/6k/wAAAACUfXSIz1+p+Kn+rP8AAAAAz5uoj5NwRLnE/rT/AAAAAGsVD7/48AiK3/68/wAAAAC2MTFlVSWwzfn+xP8AAAAArH970MbiP5kU/8z/AAAAAAY7KyrEEFzkLv/U/wAAAADTknNpmSQkqkn/3P8AAAAADsoAg/K1h/1j/+T/AAAAAOsaEZJkCOW8fv/s/wAAAADMiFBvCcy8jJn/9P8AAAAALGUZ4lgXt9Gz//z/");
  base64DecodeToExistingUint8Array(bufferView, 1054950, "QJzO/wQ=");
  base64DecodeToExistingUint8Array(bufferView, 1054964, "EKXU6Oj/DAAAAAAAAABirMXreK0DABQAAAAAAIQJlPh4OT+BHgAcAAAAAACzFQfJe86XwDgAJAAAAAAAcFzqe84yfo9TACwAAAAAAGiA6aukONLVbQA0AAAAAABFIpoXJidPn4gAPAAAAAAAJ/vE1DGiY+2iAEQAAAAAAKityIw4Zd6wvQBMAAAAAADbZasajgjHg9gAVAAAAAAAmh1xQvkdXcTyAFwAAAAAAFjnG6YsaU2SDQFkAAAAAADqjXAaZO4B2icBbAAAAAAASnfvmpmjbaJCAXQAAAAAAIVrfbR7eAnyXAF8AAAAAAB3GN15oeRUtHcBhAAAAAAAwsWbW5KGW4aSAYwAAAAAAD1dlsjFUzXIrAGUAAAAAACzoJf6XLQqlccBnAAAAAAA41+gmb2fRt7hAaQAAAAAACWMOds0wpul/AGsAAAAAABcn5ijcprG9hYCtAAAAAAAzr7pVFO/3LcxArwAAAAAAOJBIvIX8/yITALEAAAAAACleFzTm84gzGYCzAAAAAAA31Mhe/NaFpiBAtQAAAAAADowH5fctaDimwLcAAAAAACWs+NcU9HZqLYC5AAAAAAAPESnpNl8m/vQAuwAAAAAABBEpKdMTHa76wL0AAAAAAAanEC2746riwYD/AAAAAAALIRXphDvH9AgAwQBAAAAACkxkenlpBCbOwMMAQAAAACdDJyh+5sQ51UDFAEAAAAAKfQ7YtkgKKxwAxwBAAAAAIXPp3peS0SAiwMkAQAAAAAt3awDQOQhv6UDLAEAAAAAj/9EXi+cZ47AAzQBAAAAAEG4jJydFzPU2gM8AQAAAACpG+O0ktsZnvUDRAEAAAAA2Xffum6/lusPBEwBAAAAAGFzc2VydGlvbiBmYWlsZWQ6IGQubWFudCA+IDDvARAAYgAAAN4BAAAFAAAAYXNzZXJ0aW9uIGZhaWxlZDogZC5tYW50IDwgKDEgPDwgNjEp7wEQAGIAAADfAQAABQAAAO8BEABiAAAA4AEAAAUAAADvARAAYgAAAH8AAAAVAAAA7wEQAGIAAAA1AgAAEQAAAO8BEABiAAAAOAIAAAkAAADvARAAYgAAAG4CAAAJAAAA7wEQAGIAAACrAAAABQAAAGFzc2VydGlvbiBmYWlsZWQ6IGQubWludXMgPiAwAAAA7wEQAGIAAACsAAAABQAAAGFzc2VydGlvbiBmYWlsZWQ6IGQucGx1cyA+IDDvARAAYgAAAK0AAAAFAAAA7wEQAGIAAACwAAAABQAAAGFzc2VydGlvbiBmYWlsZWQ6IGQubWFudCArIGQucGx1cyA8ICgxIDw8IDYxKQAAAO8BEABiAAAAsQAAAAUAAADvARAAYgAAAAwBAAARAAAA7wEQAGIAAAAPAQAACQAAAO8BEABiAAAAQgEAAAkAAABhc3NlcnRpb24gZmFpbGVkOiBkLm1hbnQuY2hlY2tlZF9zdWIoZC5taW51cykuaXNfc29tZSgpAO8BEABiAAAArwAAAAUAAABhc3NlcnRpb24gZmFpbGVkOiBkLm1hbnQuY2hlY2tlZF9hZGQoZC5wbHVzKS5pc19zb21lKCkAAO8BEABiAAAArgAAAAUAAACuAxAAYwAAAA0BAAAFAAAArgMQAGMAAAAOAQAABQAAAK4DEABjAAAADwEAAAUAAACuAxAAYwAAAHQBAAAkAAAArgMQAGMAAAB5AQAALwAAAK4DEABjAAAAhgEAABIAAACuAxAAYwAAAGgBAAANAAAArgMQAGMAAABOAQAAIgAAAK4DEABjAAAAEQEAAAUAAACuAxAAYwAAABABAAAFAAAArgMQAGMAAAB4AAAABQAAAK4DEABjAAAAeQAAAAUAAACuAxAAYwAAAHoAAAAFAAAArgMQAGMAAAB9AAAABQAAAK4DEABjAAAAxAAAAAkAAACuAxAAYwAAAP0AAAANAAAArgMQAGMAAAAEAQAAEgAAAK4DEABjAAAAfAAAAAUAAACuAxAAYwAAAHsAAAAFAAAAAQAAAAoAAABkAAAA6AMAABAnAACghgEAQEIPAICWmAAA4fUFAMqaO8Fv8oYjAAAAge+shVtBbS3uBAAAAR9qv2TtOG7tl6fa9Pk/6QNPGAABPpUuCZnfA/04FQ8v5HQj7PXP0wjcBMTasM28GX8zpgMmH+lOAgAAAXwumFuH075yn9nYhy8VEsZQ3mtwbkrPD9iV1W5xsiawZsatJDYVHVrTQjwOVP9jwHNVzBfv+WXyKLxV98fcgNztbvTO79xf91MFAO8BEABiAAAA8QIAACYAAADvARAAYgAAAOUCAAAmAAAA7wEQAGIAAADOAgAAJgAAADB4MDEyMzQ1Njc4OUFCQ0RFRlJlZkNlbGwgYWxyZWFkeSBtdXRhYmx5IGJvcnJvd2VkUmVmQ2VsbCBhbHJlYWR5IGJvcnJvd2VkAADpFBAA6xQQAO0UEAACAAAAAgAAAAc=");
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
  $6_1 = global$0 - 16 | 0;
  global$0 = $6_1;
  block5 : {
   $2_1 = $54(1536, 1);
   if ($2_1) {
    HEAP32[$6_1 + 12 >> 2] = 0;
    HEAP32[$6_1 + 8 >> 2] = $2_1;
    HEAP32[$6_1 + 4 >> 2] = 1536;
    $4_1 = $6_1 + 4 | 0;
    $33($4_1, 1051715, 1);
    $34($4_1, 1051716, 5, HEAP32[$1_1 + 324 >> 2], 0);
    $34($4_1, 1051721, 4, HEAPU8[$1_1 + 343 | 0], 0);
    $2_1 = HEAPU8[$1_1 + 345 | 0] << 2;
    $35($4_1, 1051725, 5, HEAP32[$2_1 + 1052552 >> 2], HEAP32[$2_1 + 1052508 >> 2]);
    $2_1 = HEAPU8[$1_1 + 344 | 0] << 2;
    $35($4_1, 1051730, 5, HEAP32[$2_1 + 1052700 >> 2], HEAP32[$2_1 + 1052684 >> 2]);
    $34($4_1, 1051735, 10, HEAPU16[$1_1 + 336 >> 1], 0);
    $34($4_1, 1051745, 5, HEAPU8[$1_1 + 349 | 0], 0);
    $34($4_1, 1051750, 8, (HEAP32[$1_1 + 320 >> 2] + 59 >>> 0) / 60 | 0, 0);
    $34($4_1, 1051758, 7, HEAPU8[$1_1 + 350 | 0], 0);
    $34($4_1, 1051765, 6, HEAPU8[$1_1 + 351 | 0], 0);
    $34($4_1, 1051771, 5, HEAPU8[$1_1 + 352 | 0], 0);
    $34($4_1, 1051776, 11, HEAPU8[$1_1 + 353 | 0], 0);
    $34($4_1, 1051787, 10, HEAPU8[$1_1 + 354 | 0], 0);
    $35($4_1, 1051797, 6, HEAP32[$1_1 + 28 >> 2], HEAP32[$1_1 + 32 >> 2]);
    $2_1 = HEAP8[$1_1 + 355 | 0];
    $34($4_1, 1051803, 6, $2_1, $2_1 >> 31);
    $34($4_1, 1051809, 5, HEAP32[$1_1 + 328 >> 2], 0);
    $31($4_1, 1051814, 8);
    $33($4_1, 1051822, 1);
    $7_1 = -200;
    while (1) {
     if (($7_1 | 0) != -200) {
      $33($6_1 + 4 | 0, 1051850, 1)
     }
     $3_1 = $6_1 + 4 | 0;
     $33($3_1, 1051715, 1);
     $5_1 = $1_1 + $7_1 | 0;
     $2_1 = HEAPU8[$5_1 + 411 | 0] << 2;
     $35($3_1, 1051851, 4, HEAP32[$2_1 + 1052640 >> 2], HEAP32[$2_1 + 1052596 >> 2]);
     $32($3_1, 1051855, 1, HEAPF32[$5_1 + 320 >> 2]);
     $32($3_1, 1051856, 1, HEAPF32[$5_1 + 324 >> 2]);
     $32($3_1, 1051874, 2, HEAPF32[$5_1 + 328 >> 2]);
     $32($3_1, 1051886, 2, HEAPF32[$5_1 + 332 >> 2]);
     $2_1 = HEAP8[$5_1 + 388 | 0];
     $34($3_1, 1051888, 6, $2_1, $2_1 >> 31);
     $2_1 = HEAP32[$5_1 + 336 >> 2];
     $34($3_1, 1051894, 2, $2_1, $2_1 >> 31);
     $2_1 = HEAP32[$5_1 + 340 >> 2];
     $34($3_1, 1051896, 5, $2_1, $2_1 >> 31);
     $2_1 = HEAP32[$5_1 + 344 >> 2];
     $34($3_1, 1051901, 5, $2_1, $2_1 >> 31);
     $2_1 = HEAP32[$5_1 + 348 >> 2] / 10 | 0;
     $34($3_1, 1051906, 6, $2_1, $2_1 >> 31);
     $4_1 = HEAPU8[$5_1 + 389 | 0];
     $34($3_1, 1051677, 5, $4_1, 0);
     $34($3_1, 1051912, 10, HEAPU16[$5_1 + 368 >> 1], 0);
     $34($3_1, 1051922, 10, ($4_1 - 3 & 255) >>> 0 >= 254 ? 720 : 0, 0);
     $4_1 = HEAPU8[$5_1 + 410 | 0];
     $2_1 = $4_1 << 2;
     $35($3_1, 1051932, 6, HEAP32[$2_1 + 1052820 >> 2], HEAP32[$2_1 + 1052716 >> 2]);
     $34($3_1, 1051938, 11, HEAPU16[$5_1 + 370 >> 1], 0);
     $34($3_1, 1051949, 11, HEAPU16[$5_1 + 372 >> 1], 0);
     $34($3_1, 1051960, 9, HEAPU16[$5_1 + 384 >> 1], 0);
     $2_1 = HEAP32[$5_1 + 356 >> 2];
     $34($3_1, 1051969, 8, $2_1, $2_1 >> 31);
     $34($3_1, 1051977, 10, HEAPU16[$5_1 + 386 >> 1], 0);
     $2_1 = HEAP32[$5_1 + 360 >> 2];
     $34($3_1, 1051987, 10, $2_1, $2_1 >> 31);
     $34($3_1, 1051997, 4, HEAPU8[$5_1 + 395 | 0], 0);
     $34($3_1, 1052001, 5, HEAPU8[$5_1 + 396 | 0], 0);
     $34($3_1, 1052006, 6, HEAPU16[$5_1 + 376 >> 1], 0);
     $34($3_1, 1051272, 5, HEAPU8[$5_1 + 393 | 0], 0);
     $2_1 = 1;
     block : {
      block2 : {
       switch ($4_1 - 2 | 0) {
       default:
        if ($4_1 - 15 >>> 0 < 2) {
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
      $2_1 = HEAPU8[$5_1 + 417 | 0];
     }
     $3_1 = $6_1 + 4 | 0;
     $34($3_1, 1051628, 3, $2_1, 0);
     $34($3_1, 1052012, 4, HEAPU8[$5_1 + 416 | 0], 0);
     $34($3_1, 1052016, 4, HEAPU16[$5_1 + 374 >> 1], 0);
     $2_1 = HEAP8[$5_1 + 394 | 0];
     $34($3_1, 1052020, 8, $2_1, $2_1 >> 31);
     $4_1 = HEAPU8[$5_1 + 398 | 0];
     $34($3_1, 1052028, 4, $4_1 ? HEAPU8[$5_1 + 397 | 0] : 0, 0);
     $34($3_1, 1052032, 9, $4_1, 0);
     $2_1 = HEAP32[$6_1 + 12 >> 2];
     block4 : {
      if (!$2_1) {
       break block4
      }
      if (HEAPU8[($2_1 + HEAP32[$6_1 + 8 >> 2] | 0) - 1 | 0] != 44) {
       break block4
      }
      HEAP32[$6_1 + 12 >> 2] = $2_1 - 1;
     }
     $33($6_1 + 4 | 0, 1051868, 1);
     $7_1 = $7_1 + 100 | 0;
     if ($7_1) {
      continue
     }
     break;
    };
    break block5;
   }
   $77(1, 1536);
   wasm2js_trap();
  }
  $2_1 = $6_1 + 4 | 0;
  $33($2_1, 1051823, 2);
  $31($2_1, 1051825, 11);
  $33($2_1, 1051822, 1);
  $2_1 = HEAP32[$1_1 + 8 >> 2];
  if ($2_1) {
   $3_1 = Math_imul($2_1, 36);
   $4_1 = HEAP32[$1_1 + 4 >> 2];
   $7_1 = 0;
   $5_1 = 0;
   while (1) {
    if ($5_1) {
     $33($6_1 + 4 | 0, 1051850, 1)
    }
    $2_1 = $6_1 + 4 | 0;
    $33($2_1, 1051715, 1);
    $8_1 = $4_1 + $7_1 | 0;
    $34($2_1, 1051869, 5, HEAPU8[$8_1 + 30 | 0], 0);
    $34($2_1, 1051851, 4, HEAPU8[$8_1 + 31 | 0], 0);
    $32($2_1, 1051855, 1, HEAPF32[$8_1 >> 2]);
    $32($2_1, 1051856, 1, HEAPF32[$8_1 + 4 >> 2]);
    $32($2_1, 1051874, 2, HEAPF32[$8_1 + 8 >> 2]);
    $32($2_1, 1051876, 1, HEAPF32[$8_1 + 12 >> 2]);
    $32($2_1, 1051877, 1, HEAPF32[$8_1 + 16 >> 2]);
    $34($2_1, 1051878, 3, HEAPU16[$8_1 + 26 >> 1], 0);
    $34($2_1, 1051881, 5, HEAPU16[$8_1 + 28 >> 1], 0);
    $34($2_1, 1051857, 4, HEAPU16[$8_1 + 24 >> 1], 0);
    $34($2_1, 1051607, 5, HEAPU8[$8_1 + 34 | 0], 0);
    $2_1 = HEAP32[$6_1 + 12 >> 2];
    block6 : {
     if (!$2_1) {
      break block6
     }
     if (HEAPU8[($2_1 + HEAP32[$6_1 + 8 >> 2] | 0) - 1 | 0] != 44) {
      break block6
     }
     HEAP32[$6_1 + 12 >> 2] = $2_1 - 1;
    }
    $33($6_1 + 4 | 0, 1051868, 1);
    $5_1 = $5_1 - 1 | 0;
    $7_1 = $7_1 + 36 | 0;
    if (($3_1 | 0) != ($7_1 | 0)) {
     continue
    }
    break;
   };
  }
  $2_1 = $6_1 + 4 | 0;
  $33($2_1, 1051823, 2);
  $31($2_1, 1051836, 6);
  $33($2_1, 1051822, 1);
  $2_1 = HEAP32[$1_1 + 20 >> 2];
  if ($2_1) {
   $5_1 = Math_imul($2_1, 12);
   $3_1 = HEAP32[$1_1 + 16 >> 2];
   $7_1 = 0;
   while (1) {
    if ($7_1) {
     $33($6_1 + 4 | 0, 1051850, 1)
    }
    $4_1 = $6_1 + 4 | 0;
    $33($4_1, 1051715, 1);
    $34($4_1, 1051851, 4, HEAPU8[$3_1 + 8 | 0], 0);
    $32($4_1, 1051855, 1, HEAPF32[$3_1 >> 2]);
    $32($4_1, 1051856, 1, HEAPF32[$3_1 + 4 >> 2]);
    $34($4_1, 1051857, 4, HEAPU8[$3_1 + 9 | 0], 0);
    $34($4_1, 1051861, 7, HEAPU8[$3_1 + 10 | 0], 0);
    $2_1 = HEAP32[$6_1 + 12 >> 2];
    block7 : {
     if (!$2_1) {
      break block7
     }
     if (HEAPU8[($2_1 + HEAP32[$6_1 + 8 >> 2] | 0) - 1 | 0] != 44) {
      break block7
     }
     HEAP32[$6_1 + 12 >> 2] = $2_1 - 1;
    }
    $3_1 = $3_1 + 12 | 0;
    $33($6_1 + 4 | 0, 1051868, 1);
    $7_1 = $7_1 - 1 | 0;
    $5_1 = $5_1 - 12 | 0;
    if ($5_1) {
     continue
    }
    break;
   };
  }
  $2_1 = $6_1 + 4 | 0;
  $33($2_1, 1051823, 2);
  $31($2_1, 1051842, 6);
  $33($2_1, 1051822, 1);
  $2_1 = HEAP32[$1_1 + 44 >> 2];
  if ($2_1) {
   $3_1 = HEAP32[$1_1 + 40 >> 2];
   $1_1 = $3_1 + ($2_1 << 3) | 0;
   $7_1 = 0;
   while (1) {
    if ($7_1) {
     $33($6_1 + 4 | 0, 1051850, 1)
    }
    $36($6_1 + 4 | 0, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
    $7_1 = $7_1 - 1 | 0;
    $3_1 = $3_1 + 8 | 0;
    if (($1_1 | 0) != ($3_1 | 0)) {
     continue
    }
    break;
   };
  }
  $33($6_1 + 4 | 0, 1051848, 2);
  HEAP32[$0_1 + 8 >> 2] = HEAP32[$6_1 + 12 >> 2];
  $1_1 = HEAP32[$6_1 + 8 >> 2];
  HEAP32[$0_1 >> 2] = HEAP32[$6_1 + 4 >> 2];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $6_1 + 16 | 0;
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
      $7_1 = HEAPU8[$7_1 + 1053940 | 0] | HEAPU8[$7_1 + 1053941 | 0] << 8;
      HEAP8[$5_1 | 0] = $7_1;
      HEAP8[$5_1 + 1 | 0] = $7_1 >>> 8;
      $4_1 = $4_1 - 2 | 0;
      $5_1 = ($9_1 - Math_imul($10_1, 100) & 65535) << 1;
      $5_1 = HEAPU8[$5_1 + 1053940 | 0] | HEAPU8[$5_1 + 1053941 | 0] << 8;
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
     $4_1 = HEAPU8[$4_1 + 1053940 | 0] | HEAPU8[$4_1 + 1053941 | 0] << 8;
     HEAP8[$3_1 | 0] = $4_1;
     HEAP8[$3_1 + 1 | 0] = $4_1 >>> 8;
    }
    if (!($0_1 ? 0 : $8_1)) {
     $2_1 = $2_1 - 1 | 0;
     HEAP8[$2_1 + ($6_1 + 6 | 0) | 0] = HEAPU8[($0_1 << 1) + 1053941 | 0];
    }
    $0_1 = $95($1_1, ($8_1 ^ -1) >>> 31 | 0, 1, 0, ($6_1 + 6 | 0) + $2_1 | 0, 10 - $2_1 | 0);
    global$0 = $6_1 + 16 | 0;
    return $0_1 | 0;
   }
   $3_1 = global$0 - 16 | 0;
   global$0 = $3_1;
   $2_1 = HEAP32[$0_1 >> 2];
   $0_1 = 0;
   while (1) {
    HEAP8[($0_1 + $3_1 | 0) + 15 | 0] = HEAPU8[($2_1 & 15) + 1056722 | 0];
    $0_1 = $0_1 - 1 | 0;
    $2_1 = $2_1 >>> 4 | 0;
    if ($2_1) {
     continue
    }
    break;
   };
   $0_1 = $95($1_1, 1, 1056720, 2, ($0_1 + $3_1 | 0) + 16 | 0, 0 - $0_1 | 0);
   global$0 = $3_1 + 16 | 0;
   return $0_1 | 0;
  }
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $2_1 = HEAP32[$0_1 >> 2];
  $0_1 = 0;
  while (1) {
   HEAP8[($0_1 + $3_1 | 0) + 15 | 0] = HEAPU8[($2_1 & 15) + 1053557 | 0];
   $0_1 = $0_1 - 1 | 0;
   $2_1 = $2_1 >>> 4 | 0;
   if ($2_1) {
    continue
   }
   break;
  };
  $0_1 = $95($1_1, 1, 1056720, 2, ($0_1 + $3_1 | 0) + 16 | 0, 0 - $0_1 | 0);
  global$0 = $3_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $3($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  block : {
   $2_1 = FUNCTION_TABLE[HEAP32[262595]](0) | 0;
   if ($2_1) {
    if (!HEAP32[$2_1 >> 2]) {
     break block
    }
    $101(1050348);
    wasm2js_trap();
   }
   $61();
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
   $115(HEAP32[$3_1 + 4 >> 2] + $4_1 | 0, $0_1, $1_1);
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
      $57($2_1);
      break block3;
     }
     $83(1053100, 46, 1053148);
     wasm2js_trap();
    }
    $83(1053164, 46, 1053212);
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
   $77($0_1, HEAP32[$3_1 + 12 >> 2]);
   wasm2js_trap();
  }
  global$0 = $3_1 + 16 | 0;
 }
 
 function $7($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
  var $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0;
  $7_1 = global$0 - 16 | 0;
  global$0 = $7_1;
  $11_1 = !$5_1;
  block : {
   if ($11_1) {
    break block
   }
   $9_1 = $3_1;
   $3_1 = $2_1 + $3_1 | 0;
   if ($9_1 >>> 0 > $3_1 >>> 0) {
    break block
   }
   $9_1 = $7_1 + 4 | 0;
   $2_1 = global$0 - 16 | 0;
   global$0 = $2_1;
   $12_1 = 1;
   $6_1 = 4;
   $10_1 = HEAP32[$1_1 >> 2];
   $8_1 = $10_1 << 1;
   $3_1 = $3_1 >>> 0 > $8_1 >>> 0 ? $3_1 : $8_1;
   $8_1 = ($5_1 | 0) == 1 ? 8 : $5_1 >>> 0 < 1025 ? 4 : 1;
   $13_1 = $3_1 >>> 0 > $8_1 >>> 0 ? $3_1 : $8_1;
   $3_1 = __wasm_i64_mul($5_1, 0, $13_1, 0);
   block7 : {
    block1 : {
     if (i64toi32_i32$HIGH_BITS) {
      break block1
     }
     if (-2147483648 - $4_1 >>> 0 < $3_1 >>> 0) {
      break block1
     }
     $6_1 = 0;
     $14_1 = $2_1 + 12 | 0;
     block2 : {
      if ($11_1) {
       break block2
      }
      if (!$10_1) {
       break block2
      }
      HEAP32[$2_1 + 12 >> 2] = $4_1;
      $6_1 = Math_imul($5_1, $10_1);
      $5_1 = HEAP32[$1_1 + 4 >> 2];
      $14_1 = $2_1 + 8 | 0;
     }
     HEAP32[$14_1 >> 2] = $6_1;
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
          $5_1 = $50($5_1, $6_1, $4_1, $3_1);
          break block4;
         }
         if ($3_1) {
          break block3
         }
         $5_1 = $4_1;
         break block5;
        }
        $5_1 = $54($3_1, $4_1);
       }
       if ($5_1) {
        break block5
       }
       HEAP32[$9_1 + 4 >> 2] = $4_1;
       break block6;
      }
      HEAP32[$9_1 + 4 >> 2] = $5_1;
      $12_1 = 0;
     }
     $6_1 = 8;
     break block7;
    }
    $3_1 = 0;
   }
   HEAP32[$6_1 + $9_1 >> 2] = $3_1;
   HEAP32[$9_1 >> 2] = $12_1;
   global$0 = $2_1 + 16 | 0;
   if (HEAP32[$7_1 + 4 >> 2] == 1) {
    $8_1 = HEAP32[$7_1 + 12 >> 2];
    $6_1 = HEAP32[$7_1 + 8 >> 2];
    break block;
   }
   $2_1 = HEAP32[$7_1 + 8 >> 2];
   HEAP32[$1_1 >> 2] = $13_1;
   HEAP32[$1_1 + 4 >> 2] = $2_1;
   $6_1 = -1;
  }
  HEAP32[$0_1 + 4 >> 2] = $8_1;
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
  $92($4_1, 7, 1050732);
  wasm2js_trap();
 }
 
 function $9($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $2_1 = Math_imul($1_1, 100) + $0_1 | 0;
  $3_1 = HEAPU8[$2_1 + 211 | 0];
  $6_1 = HEAPU8[$2_1 + 189 | 0] ? (($3_1 | 0) == 6 ? 2 : 1) : 1;
  if (1 << $3_1 & 884) {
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
      $3_1 = HEAPU8[$0_1 - 3 | 0] - 5 & 255;
      if ($3_1 >>> 0 < 12) {
       $4_1 = 0;
       if (3451 >>> $3_1 & 1) {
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
     $77($5_1, HEAP32[$6_1 + 12 >> 2]);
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
     $77($4_1, HEAP32[$3_1 + 12 >> 2]);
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
  HEAP16[$1_1 + 172 >> 1] = HEAPU16[($3_1 << 1) + 1052946 >> 1];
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
  $11($0_1, 1050817, 12);
 }
 
 function $13($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $5_1 = Math_imul($1_1, 100) + $0_1 | 0;
  $4_1 = $5_1 + 120 | 0;
  $6_1 = HEAPU8[$5_1 + 211 | 0];
  $3_1 = $4_1;
  block7 : {
   block : {
    if (!($2_1 & 8)) {
     break block
    }
    if (HEAPU8[$5_1 + 189 | 0] < 2) {
     break block
    }
    $4_1 = 58;
    $5_1 = 73;
    $2_1 = 78;
    block3 : {
     block1 : {
      block4 : {
       block6 : {
        block5 : {
         switch ($6_1 - 1 | 0) {
         case 1:
          $2_1 = 79;
          break block6;
         case 0:
          break block1;
         case 2:
         case 4:
         case 7:
         case 8:
          break block3;
         case 3:
         case 6:
          break block4;
         case 5:
          break block5;
         default:
          break block6;
         };
        }
        $2_1 = 72;
       }
       $4_1 = $2_1;
       break block3;
      }
      $5_1 = 70;
     }
     $4_1 = $5_1;
    }
    HEAP16[$3_1 + 92 >> 1] = 0;
    HEAP8[$3_1 + 70 | 0] = 0;
    HEAP16[$3_1 + 52 >> 1] = $4_1;
    HEAP16[$3_1 + 50 >> 1] = 0;
    HEAP8[$3_1 + 90 | 0] = 25;
    HEAP8[$3_1 + 73 | 0] = 0;
    HEAP8[$3_1 + 79 | 0] = 0;
    HEAP8[$3_1 + 80 | 0] = 0;
    HEAP8[$3_1 + 81 | 0] = 0;
    HEAP8[$3_1 + 82 | 0] = 0;
    HEAP32[$3_1 + 24 >> 2] = 0;
    HEAP8[$3_1 + 82 | 0] = 0;
    HEAP8[$3_1 + 83 | 0] = 0;
    HEAP8[$3_1 + 84 | 0] = 0;
    HEAP8[$3_1 + 85 | 0] = 0;
    HEAP32[$3_1 + 8 >> 2] = 0;
    HEAP32[$3_1 + 32 >> 2] = HEAP32[$3_1 + 32 >> 2] + 1;
    $4_1 = 14;
    $2_1 = 24;
    break block7;
   }
   $5_1 = 10;
   $2_1 = 43;
   $4_1 = 44;
   block10 : {
    block11 : {
     block14 : {
      block15 : {
       block13 : {
        switch ($6_1 - 1 | 0) {
        case 0:
        case 7:
         $4_1 = 52;
         break block10;
        case 1:
         $5_1 = 9;
         $2_1 = 44;
         break block11;
        case 5:
         $5_1 = 8;
         break block15;
        case 2:
        case 3:
        case 8:
         break block10;
        case 4:
         break block11;
        case 6:
         break block13;
        case 9:
         break block14;
        default:
         break block15;
        };
       }
       $5_1 = 9;
      }
      $2_1 = 46;
      break block11;
     }
     $2_1 = 48;
    }
    $4_1 = $2_1 + $5_1 | 0;
   }
   HEAP16[$3_1 + 92 >> 1] = 0;
   HEAP8[$3_1 + 70 | 0] = 0;
   HEAP16[$3_1 + 52 >> 1] = $4_1;
   HEAP16[$3_1 + 50 >> 1] = 0;
   HEAP8[$3_1 + 90 | 0] = 10;
   HEAP8[$3_1 + 73 | 0] = 0;
   HEAP8[$3_1 + 79 | 0] = 0;
   HEAP8[$3_1 + 80 | 0] = 0;
   HEAP8[$3_1 + 81 | 0] = 0;
   HEAP8[$3_1 + 82 | 0] = 0;
   HEAP32[$3_1 + 24 >> 2] = 0;
   HEAP8[$3_1 + 82 | 0] = 0;
   HEAP8[$3_1 + 83 | 0] = 0;
   HEAP8[$3_1 + 84 | 0] = 0;
   HEAP8[$3_1 + 85 | 0] = 0;
   HEAP32[$3_1 + 8 >> 2] = 0;
   HEAP32[$3_1 + 32 >> 2] = HEAP32[$3_1 + 32 >> 2] + 1;
   $4_1 = 8;
   $2_1 = ($6_1 | 0) == 6 ? 38 : 16;
  }
  HEAP16[$3_1 + 56 >> 1] = $2_1;
  HEAP8[$0_1 + 354 | 0] = $1_1;
  HEAP8[$0_1 + 353 | 0] = 34;
  HEAP8[$0_1 + 352 | 0] = $4_1;
  $10($0_1, 5, HEAPF32[$3_1 >> 2], Math_fround(HEAPF32[$3_1 + 4 >> 2] + Math_fround(-42.0)), 24);
  $11($0_1, 1050829, 11);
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
        $2_1 = 0;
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
        if (!(1 << $5_1 & 884)) {
         break block1
        }
        if (!$9($0_1, $1_1)) {
         break block1
        }
        HEAP8[$3_1 + 94 | 0] = 1;
        $15($0_1, $1_1);
        return 1;
       }
       $4_1 = $2_1 & 8;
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
         $13($0_1, $1_1, $2_1);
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
       if (!$4_1) {
        if (!$9($0_1, $1_1)) {
         break block5
        }
        $15($0_1, $1_1);
        break block7;
       }
       $5_1 = HEAP32[$0_1 + 8 >> 2];
       if ($5_1) {
        $7_1 = Math_imul($5_1, 36);
        $5_1 = HEAP32[$0_1 + 4 >> 2] + 31 | 0;
        while (1) {
         block8 : {
          if (HEAPU8[$5_1 - 1 | 0] != ($1_1 | 0)) {
           break block8
          }
          $8_1 = HEAPU8[$5_1 | 0];
          if ($8_1 >>> 0 > 16) {
           break block8
          }
          if (1 << $8_1 & 110432) {
           break block5
          }
         }
         $5_1 = $5_1 + 36 | 0;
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
     $16($0_1, $1_1, $4_1 ? 15 : 7);
     return 1;
    }
    block11 : {
     block9 : {
      block10 : {
       if ($2_1 & 3) {
        if ($4_1) {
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
        $11($0_1, 1050901, 12);
        return 1;
       }
       if ($4_1) {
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
   $2_1 = 1;
  }
  return $2_1;
 }
 
 function $15($0_1, $1_1) {
  var $2_1 = 0, $3_1 = Math_fround(0), $4_1 = 0, $5_1 = 0;
  $4_1 = Math_imul($1_1, 100) + $0_1 | 0;
  $1_1 = $4_1 + 120 | 0;
  $2_1 = 34;
  $3_1 = Math_fround(6.800000190734863);
  block6 : {
   block7 : {
    block5 : {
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
          case 7:
          case 8:
           break block1;
          case 2:
           break block2;
          case 4:
           break block3;
          case 6:
           break block4;
          case 9:
           break block5;
          default:
           break block6;
          };
         }
         $3_1 = Math_fround(5.199999809265137);
         break block7;
        }
        $2_1 = 32;
        $5_1 = 1;
        $3_1 = Math_fround(0.0);
        break block6;
       }
       $3_1 = Math_fround(7.400000095367432);
       break block7;
      }
      $2_1 = 32;
      $5_1 = 1;
      $3_1 = Math_fround(3.5);
      break block6;
     }
     $3_1 = Math_fround(7.599999904632568);
     break block7;
    }
    $3_1 = Math_fround(6.0);
   }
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
  block8 : {
   if (!(!$5_1 & $3_1 > Math_fround(0.0))) {
    if (!(HEAPF32[$1_1 + 4 >> 2] >= Math_fround(295.5))) {
     break block8
    }
    if (!(HEAPF32[$1_1 + 12 >> 2] >= Math_fround(0.0))) {
     break block8
    }
    HEAPF32[$1_1 + 8 >> 2] = HEAPF32[$1_1 + 8 >> 2] * Math_fround(.20000000298023224);
    break block8;
   }
   HEAPF32[$1_1 + 8 >> 2] = $3_1 * Math_fround(HEAP8[$1_1 + 68 | 0]);
   if ($4_1) {
    break block8
   }
   HEAP32[$1_1 + 12 >> 2] = -1063256064;
  }
  $11($0_1, 1050817, 12);
 }
 
 function $16($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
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
  $4_1 = 1050901;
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
   $4_1 = 1050913;
   $5_1 = 1;
  }
  HEAP8[($1_1 + $5_1 | 0) + 79 | 0] = 0;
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
     HEAP8[$1_1 + 73 | 0] = ($3_1 | 0) == 10 & HEAPU8[$1_1 + 69 | 0] != 0;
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
  $11($0_1, $4_1, 12);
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
    if ($3_1 >>> 0 >= 21) {
     break block1
    }
    if (!(1508321 >>> $3_1 & 1)) {
     break block1
    }
   }
   return 0;
  }
  return Math_fround(Math_abs(Math_fround(HEAPF32[Math_imul($1_1, 100) + $2_1 >> 2] - HEAPF32[$0_1 >> 2]))) <= Math_fround(66.0);
 }
 
 function $18($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0;
  block13 : {
   block16 : {
    block17 : {
     block15 : {
      block14 : {
       block12 : {
        block4 : {
         block8 : {
          block2 : {
           block11 : {
            block10 : {
             switch (($1_1 & 255) - 7 | 0) {
             case 0:
             case 8:
              return 15;
             case 1:
              return $0_1 & 13 ? 27 : 24;
             case 3:
              $2_1 = 10;
              $1_1 = 43;
              $3_1 = 44;
              switch (($0_1 & 255) - 1 | 0) {
              case 0:
              case 7:
               break block11;
              case 1:
               break block12;
              case 4:
               break block13;
              case 5:
               break block14;
              case 6:
               break block15;
              case 9:
               break block16;
              case 2:
              case 3:
              case 8:
               break block4;
              default:
               break block17;
              };
             case 9:
              return 34;
             case 10:
              return 28;
             case 11:
              return 32;
             case 13:
              return 30;
             case 18:
              break block10;
             case 2:
              break block2;
             case 12:
              break block8;
             default:
              break block4;
             };
            }
            $3_1 = 58;
            $2_1 = 73;
            $1_1 = 78;
            block18 : {
             block20 : {
              block22 : {
               block21 : {
                switch (($0_1 & 255) - 1 | 0) {
                case 1:
                 $1_1 = 79;
                 break block22;
                case 0:
                 break block18;
                case 3:
                case 6:
                 break block20;
                case 5:
                 break block21;
                case 2:
                case 4:
                case 7:
                case 8:
                 break block4;
                default:
                 break block22;
                };
               }
               $1_1 = 72;
              }
              return $1_1;
             }
             $2_1 = 70;
            }
            return $2_1;
           }
           return 52;
          }
          return HEAPU16[(($0_1 & 255) << 1) + 1052924 >> 1];
         }
         $3_1 = HEAPU16[(($0_1 & 255) << 1) + 1052946 >> 1];
        }
        return $3_1;
       }
       $2_1 = 9;
       $1_1 = 44;
       break block13;
      }
      $2_1 = 8;
      break block17;
     }
     $2_1 = 9;
    }
    $1_1 = 46;
    break block13;
   }
   $1_1 = 48;
  }
  return $1_1 + $2_1 | 0;
 }
 
 function $19($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = Math_fround(0), $6_1 = 0, $7_1 = 0, $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = Math_fround(0), $15_1 = Math_fround(0), $16_1 = 0, $17_1 = Math_fround(0), $18_1 = 0, $19_1 = Math_fround(0), $20_1 = 0, $21_1 = 0;
  $13_1 = global$0 - 32 | 0;
  global$0 = $13_1;
  $11_1 = $0_1 + 120 | 0;
  $3_1 = $11_1 + Math_imul($1_1, 100) | 0;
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
   $11($0_1, 1052041, 10);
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
    block25 : {
     block16 : {
      block9 : {
       block23 : {
        block75 : {
         block20 : {
          block21 : {
           block7 : {
            block8 : {
             block10 : {
              block11 : {
               block33 : {
                block32 : {
                 block34 : {
                  block28 : {
                   block31 : {
                    block27 : {
                     block17 : {
                      block15 : {
                       block4 : {
                        block2 : {
                         block3 : {
                          block1 : {
                           $18_1 = HEAPU8[$3_1 + 90 | 0];
                           switch ($18_1 - 4 | 0) {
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
                           case 21:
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
                          $4_1 = HEAPU16[$3_1 + 50 >> 1];
                          $12_1 = $4_1 + 1 | 0;
                          HEAP16[$3_1 + 50 >> 1] = $12_1;
                          block12 : {
                           switch ($18_1 - 19 | 0) {
                           case 5:
                            break block10;
                           case 6:
                            break block11;
                           case 0:
                            break block7;
                           case 1:
                            break block8;
                           case 2:
                           case 3:
                           case 4:
                            break block9;
                           default:
                            break block12;
                           };
                          }
                          block14 : {
                           switch ($18_1 - 9 | 0) {
                           case 0:
                            if (($4_1 | 0) == 10) {
                             break block15
                            }
                            if (($4_1 | 0) != 17) {
                             break block16
                            }
                            if (!HEAPU8[$3_1 + 69 | 0]) {
                             break block16
                            }
                            $4_1 = 70;
                            if (HEAPU8[$3_1 + 91 | 0] == 2) {
                             break block17
                            }
                            break block16;
                           case 1:
                            break block14;
                           default:
                            break block9;
                           };
                          }
                          block18 : {
                           block19 : {
                            block22 : {
                             $6_1 = HEAPU8[$3_1 + 91 | 0];
                             switch ($6_1 - 1 | 0) {
                             case 0:
                              break block18;
                             case 2:
                              break block20;
                             case 3:
                             case 8:
                              break block21;
                             case 7:
                              break block22;
                             default:
                              break block19;
                             };
                            }
                            $5_1 = HEAPF32[$11_1 + Math_imul($1_1 ^ 1, 100) >> 2];
                            $7_1 = -6;
                            $4_1 = $12_1 & 65535;
                            while (1) {
                             if (!$7_1) {
                              break block9
                             }
                             $6_1 = $7_1 + 1050966 | 0;
                             $7_1 = $7_1 + 2 | 0;
                             if (($4_1 | 0) != HEAPU16[$6_1 >> 1]) {
                              continue
                             }
                             break;
                            };
                            $5_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
                            $20($0_1, $1_1, 13, $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1, Math_fround(58.0), Math_fround(170.0), 85, 11);
                            HEAP8[$0_1 + 352 | 0] = 9;
                            break block9;
                           }
                           $8_1 = HEAPF32[$11_1 + Math_imul($1_1 ^ 1, 100) >> 2];
                           $9_1 = HEAPF32[$3_1 >> 2];
                           $10_1 = HEAP8[$3_1 + 68 | 0];
                           $7_1 = $21($6_1, 10);
                           if (HEAPU8[$3_1 + 69 | 0]) {
                            if (($4_1 + 6 & 65535) >>> 0 >= ($7_1 & 65535) >>> 0) {
                             break block16
                            }
                            $5_1 = $8_1 >= $9_1 ? Math_fround(1.0) : Math_fround(-1.0);
                            if (Math_fround(Math_abs($5_1)) < Math_fround(2147483648.0)) {
                             $4_1 = ~~$5_1
                            } else {
                             $4_1 = -2147483648
                            }
                            HEAP8[$3_1 + 68 | 0] = $5_1 == $5_1 ? ($5_1 > Math_fround(127.0) ? 127 : $5_1 >= Math_fround(-128.0) ? $4_1 : -128) : 0;
                            $17_1 = $5_1;
                            $5_1 = ($12_1 & 65535) >>> 0 < 8 ? Math_fround(26.0) : Math_fround(14.0);
                            $8_1 = Math_fround(Math_fround(Math_fround(Math_abs(Math_fround($8_1 - $9_1))) + Math_fround(-46.0)) * Math_fround(.30000001192092896));
                            $8_1 = $8_1 < Math_fround(0.0) ? Math_fround(0.0) : $8_1;
                            HEAPF32[$3_1 + 8 >> 2] = $17_1 * ($5_1 < $8_1 ? $5_1 : $8_1);
                            break block16;
                           }
                           $5_1 = Math_fround($10_1 | 0);
                           $6_1 = $12_1 & 65535;
                           if (($6_1 | 0) == 3) {
                            break block23
                           }
                           if ($6_1 >>> 0 < 8) {
                            break block16
                           }
                           if (($4_1 + 6 & 65535) >>> 0 >= ($7_1 & 65535) >>> 0) {
                            break block16
                           }
                           $8_1 = Math_fround(Math_abs(HEAPF32[$3_1 + 8 >> 2]));
                           $8_1 = $8_1 != $8_1 ? Math_fround(3.5999999046325684) : $8_1;
                           HEAPF32[$3_1 + 8 >> 2] = ($8_1 > Math_fround(3.5999999046325684) ? $8_1 : Math_fround(3.5999999046325684)) * $5_1;
                           break block16;
                          }
                          $5_1 = Math_fround(HEAP8[$3_1 + 68 | 0]);
                          $6_1 = $12_1 & 65535;
                          if (($6_1 | 0) == 6) {
                           HEAPF32[$3_1 + 8 >> 2] = $5_1 * Math_fround(7.0)
                          }
                          $9_1 = HEAPF32[$3_1 >> 2];
                          $4_1 = 0;
                          HEAP32[$13_1 + 16 >> 2] = 0;
                          HEAP16[$13_1 + 12 >> 1] = 30;
                          HEAP32[$13_1 + 8 >> 2] = 1441806;
                          $7_1 = $13_1 + 8 | 0;
                          while (1) {
                           block24 : {
                            if (($6_1 | 0) != HEAPU16[$7_1 >> 1]) {
                             break block24
                            }
                            $8_1 = Math_fround($9_1 + Math_fround(Math_fround(Math_fround(Math_fround($4_1 >>> 0) * Math_fround(78.0)) + Math_fround(84.0)) * $5_1));
                            if (!($8_1 >= Math_fround(24.0))) {
                             break block24
                            }
                            if (!($8_1 <= Math_fround(1056.0))) {
                             break block24
                            }
                            $20($0_1, $1_1, 8, $8_1, Math_fround(44.0), Math_fround(120.0), 113, 3);
                            HEAP8[$0_1 + 352 | 0] = 9;
                           }
                           $7_1 = $7_1 + 2 | 0;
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
                          break block25
                         }
                         HEAP16[$3_1 + 54 >> 1] = $4_1 - 1;
                         break block5;
                        }
                        $4_1 = HEAPU16[$3_1 + 50 >> 1] + 1 | 0;
                        HEAP16[$3_1 + 50 >> 1] = $4_1;
                        if (HEAPU16[$3_1 + 52 >> 1] > ($4_1 & 65535) >>> 0) {
                         break block5
                        }
                        break block25;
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
                      block26 : {
                       switch (HEAPU8[$3_1 + 91 | 0] - 2 | 0) {
                       case 4:
                        $6_1 = HEAPU8[$3_1 + 68 | 0];
                        $10_1 = 2;
                        $11_1 = 120;
                        $9_1 = Math_fround(16.0);
                        $14_1 = Math_fround(12.0);
                        $16_1 = 7;
                        $4_1 = 72;
                        $5_1 = Math_fround(24.0);
                        break block32;
                       case 6:
                        $6_1 = HEAPU8[$3_1 + 68 | 0];
                        $10_1 = 1;
                        $11_1 = 84;
                        $9_1 = Math_fround(34.0);
                        $5_1 = Math_fround(30.0);
                        $14_1 = Math_fround(7.599999904632568);
                        $16_1 = 12;
                        $4_1 = 92;
                        $8_1 = Math_fround(278.0);
                        break block33;
                       case 0:
                        break block26;
                       case 2:
                        break block27;
                       case 3:
                        break block28;
                       case 7:
                        break block31;
                       default:
                        break block16;
                       };
                      }
                      $4_1 = HEAPU8[$3_1 + 69 | 0] ? 70 : 94;
                     }
                     $6_1 = HEAPU8[$3_1 + 68 | 0];
                     $10_1 = 1;
                     $11_1 = 62;
                     $9_1 = Math_fround(14.0);
                     $14_1 = Math_fround(10.5);
                     $5_1 = Math_fround(24.0);
                     break block32;
                    }
                    $6_1 = HEAPU8[$3_1 + 68 | 0];
                    $11_1 = 100;
                    $14_1 = Math_fround(6.400000095367432);
                    $16_1 = 1;
                    if (HEAPU8[$3_1 + 69 | 0]) {
                     break block34
                    }
                    $4_1 = 90;
                    $9_1 = Math_fround(24.0);
                    $10_1 = 1;
                    $5_1 = Math_fround(24.0);
                    break block32;
                   }
                   $6_1 = HEAPU8[$3_1 + 68 | 0];
                   $10_1 = 1;
                   $11_1 = 70;
                   $9_1 = Math_fround(14.0);
                   $14_1 = Math_fround(9.399999618530273);
                   $16_1 = 14;
                   $4_1 = 90;
                   $5_1 = Math_fround(28.0);
                   break block32;
                  }
                  $6_1 = HEAPU8[$3_1 + 68 | 0];
                  $10_1 = 1;
                  $11_1 = 76;
                  $9_1 = Math_fround(24.0);
                  $14_1 = Math_fround(8.0);
                  $16_1 = 2;
                  $4_1 = 110;
                  $5_1 = Math_fround(26.0);
                  break block32;
                 }
                 $10_1 = 2;
                 $4_1 = 63;
                 $9_1 = Math_fround(42.0);
                 $5_1 = Math_fround(42.0);
                }
                $8_1 = Math_fround(HEAPF32[$3_1 + 4 >> 2] + Math_fround(-44.0));
               }
               $15_1 = HEAPF32[$3_1 >> 2];
               $7_1 = HEAP32[$0_1 + 8 >> 2];
               if (($7_1 | 0) == HEAP32[$0_1 >> 2]) {
                $22($0_1)
               }
               HEAP32[$0_1 + 8 >> 2] = $7_1 + 1;
               $7_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($7_1, 36) | 0;
               HEAP8[$7_1 + 33 | 0] = 0;
               HEAP8[$7_1 + 34 | 0] = 0;
               HEAP8[$7_1 + 32 | 0] = $10_1;
               HEAP8[$7_1 + 31 | 0] = $16_1;
               HEAP8[$7_1 + 30 | 0] = $1_1;
               HEAP16[$7_1 + 26 >> 1] = 0;
               HEAP16[$7_1 + 28 >> 1] = 0;
               HEAP16[$7_1 + 24 >> 1] = $11_1;
               HEAP32[$7_1 + 20 >> 2] = $4_1;
               HEAPF32[$7_1 + 16 >> 2] = $9_1;
               HEAPF32[$7_1 + 12 >> 2] = $5_1;
               HEAPF32[$7_1 + 4 >> 2] = $8_1;
               $5_1 = Math_fround($6_1 << 24 >> 24);
               HEAPF32[$7_1 + 8 >> 2] = $14_1 * $5_1;
               HEAPF32[$7_1 >> 2] = Math_fround($5_1 * Math_fround(32.0)) + $15_1;
               $11($0_1, 1050807, 10);
               break block16;
              }
              $5_1 = HEAPF32[$11_1 + Math_imul($1_1 ^ 1, 100) >> 2];
              $6_1 = 9;
              $11_1 = 5;
              $7_1 = 6;
              $10_1 = 60;
              block43 : {
               block44 : {
                block37 : {
                 block39 : {
                  block35 : {
                   block38 : {
                    block42 : {
                     block41 : {
                      block40 : {
                       block36 : {
                        $16_1 = HEAPU8[$3_1 + 91 | 0];
                        switch ($16_1 - 1 | 0) {
                        case 0:
                         break block35;
                        case 1:
                         break block36;
                        case 2:
                        case 8:
                         break block37;
                        case 3:
                        case 6:
                         break block38;
                        case 4:
                        case 7:
                         break block39;
                        case 5:
                         break block40;
                        case 9:
                         break block41;
                        default:
                         break block42;
                        };
                       }
                       $7_1 = 7;
                       $10_1 = 61;
                       break block42;
                      }
                      $10_1 = 54;
                      break block42;
                     }
                     $7_1 = 8;
                    }
                    $4_1 = $12_1 & 65535;
                    if ($4_1 >>> 0 < 4) {
                     break block16
                    }
                    if ($4_1 >>> 0 >= $10_1 >>> 0) {
                     break block16
                    }
                    $9_1 = HEAPF32[$3_1 >> 2];
                    $8_1 = $9_1 <= $5_1 ? Math_fround(1.0) : Math_fround(-1.0);
                    $6_1 = $4_1 >>> 0 < 12;
                    if ($6_1) {
                     break block43
                    }
                    if (($16_1 | 0) == 2) {
                     break block44
                    }
                    break block43;
                   }
                   $6_1 = 7;
                   $11_1 = 6;
                  }
                  if (($12_1 & 65535) >>> 0 <= 11) {
                   break block16
                  }
                  $7_1 = $4_1 - 11 | 0;
                  $4_1 = (($7_1 & 65535) >>> 0) / ($6_1 >>> 0) | 0;
                  if ($7_1 - Math_imul($4_1, $6_1) & 65535) {
                   break block16
                  }
                  if ($4_1 >>> 0 >= $11_1 >>> 0) {
                   break block16
                  }
                  $5_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
                  $5_1 = $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1;
                  $7_1 = ($4_1 | 0) == ($11_1 - 1 & 65535);
                  $8_1 = $7_1 ? Math_fround(92.0) : Math_fround(62.0);
                  $4_1 = $16_1 - 1 | 0;
                  if ($4_1 >>> 0 <= 4) {
                   $4_1 = HEAPU16[($4_1 << 1) + 1052196 >> 1]
                  } else {
                   $4_1 = 460
                  }
                  $20($0_1, $1_1, 9, $5_1, $8_1, Math_fround(130.0), ($4_1 >>> 0) / ($11_1 + 1 >>> 0) << $7_1, 15);
                  HEAP8[$0_1 + 352 | 0] = 8;
                  break block16;
                 }
                 $7_1 = 5;
                }
                if (($12_1 & 65535) != 12) {
                 break block16
                }
                $5_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
                $5_1 = $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1;
                $4_1 = $16_1 - 3 | 0;
                if ($4_1 >>> 0 <= 6) {
                 $4_1 = HEAPU16[($4_1 << 1) + 1052206 >> 1]
                } else {
                 $4_1 = 460
                }
                $20($0_1, $1_1, 10, $5_1, Math_fround(128.0), Math_fround(150.0), ($4_1 >>> 0) / ($7_1 >>> 0) | 0, 17);
                $4_1 = HEAP32[$0_1 + 8 >> 2];
                if (!$4_1) {
                 break block16
                }
                $4_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($4_1, 36) | 0;
                if (($4_1 | 0) == 36) {
                 break block16
                }
                HEAP8[$4_1 - 4 | 0] = $7_1;
                HEAP16[$4_1 - 12 >> 1] = Math_imul($7_1, 10) + 25;
                break block16;
               }
               if ((($12_1 - 12 & 255) >>> 0) % ($7_1 >>> 0) | 0) {
                break block43
               }
               $9_1 = Math_fround($8_1 * Math_fround(46.0));
               block45 : {
                block46 : {
                 if (($12_1 & 65535) == 12) {
                  $5_1 = Math_fround($5_1 - $9_1);
                  if (!($5_1 >= Math_fround(44.0))) {
                   break block45
                  }
                  if (!($5_1 <= Math_fround(1036.0))) {
                   break block45
                  }
                  HEAPF32[$3_1 >> 2] = $5_1;
                  break block46;
                 }
                 $5_1 = Math_fround($5_1 + $9_1);
                 if (!($5_1 >= Math_fround(44.0))) {
                  break block45
                 }
                 if (!($5_1 <= Math_fround(1036.0))) {
                  break block45
                 }
                 HEAPF32[$3_1 >> 2] = $5_1;
                 $8_1 = Math_fround(-$8_1);
                }
                HEAP8[$3_1 + 68 | 0] = $8_1 == $8_1 ? ($8_1 > Math_fround(127.0) ? 127 : $8_1 >= Math_fround(-128.0) ? (Math_fround(Math_abs($8_1)) < Math_fround(2147483648.0) ? ~~$8_1 : -2147483648) : -128) : 0;
               }
               HEAP32[$3_1 + 8 >> 2] = 0;
               $11($0_1, 1050932, 4);
               break block16;
              }
              HEAP8[$3_1 + 68 | 0] = $8_1 == $8_1 ? ($8_1 > Math_fround(127.0) ? 127 : $8_1 >= Math_fround(-128.0) ? (Math_fround(Math_abs($8_1)) < Math_fround(2147483648.0) ? ~~$8_1 : -2147483648) : -128) : 0;
              $17_1 = $8_1;
              $8_1 = $6_1 ? Math_fround(26.0) : Math_fround(14.0);
              $5_1 = Math_fround(Math_fround(Math_fround(Math_abs(Math_fround($5_1 - $9_1))) + Math_fround(-46.0)) * Math_fround(.30000001192092896));
              $5_1 = $5_1 < Math_fround(0.0) ? Math_fround(0.0) : $5_1;
              HEAPF32[$3_1 + 8 >> 2] = $17_1 * ($5_1 > $8_1 ? $8_1 : $5_1);
              break block16;
             }
             if (($12_1 & 65535) != 20) {
              break block16
             }
             HEAP32[$3_1 + 28 >> 2] = 0;
             $4_1 = HEAPU8[$3_1 + 69 | 0];
             $7_1 = $4_1 + 1 | 0;
             HEAP8[$3_1 + 69 | 0] = $7_1;
             HEAP16[$3_1 + 48 >> 1] = $4_1 >>> 0 <= 1 ? 720 : 0;
             if (($7_1 & 255) >>> 0 >= 2) {
              HEAP32[$3_1 + 24 >> 2] = 100
             }
             $5_1 = HEAPF32[$3_1 >> 2];
             $8_1 = HEAPF32[$3_1 + 4 >> 2];
             $10($0_1, 5, $5_1, Math_fround($8_1 + Math_fround(-42.0)), 24);
             $10($0_1, 4, $5_1, Math_fround($8_1 + Math_fround(-6.0)), 14);
             HEAP8[$0_1 + 352 | 0] = 13;
             HEAP8[$0_1 + 350 | 0] = 9;
             $4_1 = $11_1 + Math_imul($1_1 ^ 1, 100) | 0;
             $8_1 = HEAPF32[$4_1 >> 2];
             if (Math_fround(Math_abs(Math_fround($8_1 - $5_1))) > Math_fround(150.0)) {
              break block16
             }
             if (HEAPU16[$4_1 + 56 >> 1]) {
              break block16
             }
             $7_1 = HEAPU8[$4_1 + 90 | 0];
             block47 : {
              if ($7_1 >>> 0 > 22) {
               break block47
              }
              if (1 << $7_1 & 6316032) {
               break block16
              }
              if (($7_1 | 0) != 12) {
               break block47
              }
              if (HEAPU8[$4_1 + 96 | 0]) {
               break block16
              }
              if (HEAPU8[$4_1 + 72 | 0] > 3) {
               break block16
              }
             }
             $5_1 = $5_1 <= $8_1 ? Math_fround(10.0) : Math_fround(-10.0);
             block48 : {
              if (!(HEAPF32[$4_1 + 4 >> 2] >= Math_fround(295.5))) {
               break block48
              }
              if (!(HEAPF32[$4_1 + 12 >> 2] >= Math_fround(0.0))) {
               break block48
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
             break block16;
            }
            $7_1 = $1_1 ^ 1;
            block50 : {
             block52 : {
              block51 : {
               block49 : {
                if (($12_1 & 65535) == 4) {
                 $6_1 = $11_1 + Math_imul($7_1, 100) | 0;
                 if (HEAPU8[$6_1 + 90 | 0] == 20) {
                  break block49
                 }
                 if (!$17($0_1, $1_1)) {
                  break block50
                 }
                 if (HEAPU8[$6_1 + 80 | 0]) {
                  break block49
                 }
                 HEAP16[$6_1 + 92 >> 1] = 0;
                 HEAP8[$6_1 + 70 | 0] = 0;
                 HEAP16[$6_1 + 50 >> 1] = 0;
                 HEAP16[$6_1 + 52 >> 1] = 0;
                 HEAP8[$6_1 + 90 | 0] = 21;
                 HEAP8[$6_1 + 73 | 0] = 0;
                 HEAP32[$6_1 + 8 >> 2] = 0;
                 HEAP8[$3_1 + 93 | 0] = 1;
                 HEAP16[$3_1 + 52 >> 1] = 38;
                 HEAP32[$6_1 + 32 >> 2] = HEAP32[$6_1 + 32 >> 2] + 1;
                 $11($0_1, 1050966, 5);
                }
                if (HEAPU8[$3_1 + 93 | 0] != 1) {
                 break block50
                }
                if (($4_1 - 4 & 65535) >>> 0 > 6) {
                 break block51
                }
                if (HEAPU8[($11_1 + Math_imul($7_1, 100) | 0) + 80 | 0]) {
                 break block49
                }
                $9_1 = HEAPF32[$3_1 >> 2];
                $8_1 = Math_fround(HEAP8[$3_1 + 74 | 0]);
                break block52;
               }
               $4_1 = 0;
               $10_1 = global$0 - 16 | 0;
               global$0 = $10_1;
               HEAP32[$10_1 + 8 >> 2] = $1_1;
               HEAP32[$10_1 + 12 >> 2] = $7_1;
               $11_1 = $0_1 + 120 | 0;
               $20_1 = $10_1 + 8 | 0;
               block54 : {
                block53 : {
                 while (1) {
                  $16_1 = HEAP32[($21_1 << 2) + $20_1 >> 2];
                  if ($16_1 >>> 0 >= 2) {
                   break block53
                  }
                  $6_1 = $11_1 + Math_imul($16_1, 100) | 0;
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
                  HEAPF32[$6_1 + 8 >> 2] = HEAPF32[$6_1 >> 2] >= HEAPF32[$11_1 + Math_imul(1 - $16_1 | 0, 100) >> 2] ? Math_fround(7.0) : Math_fround(-7.0);
                  $6_1 = $4_1;
                  $4_1 = 1;
                  if (!$6_1) {
                   continue
                  }
                  break;
                 };
                 HEAP8[$0_1 + 350 | 0] = 6;
                 $10($0_1, 2, Math_fround(Math_fround(HEAPF32[$11_1 + Math_imul($1_1, 100) >> 2] + HEAPF32[$11_1 + Math_imul($7_1, 100) >> 2]) * Math_fround(.5)), Math_fround(250.0), 14);
                 $11($0_1, 1050775, 4);
                 global$0 = $10_1 + 16 | 0;
                 break block54;
                }
                $92($16_1, 2, 1050780);
                wasm2js_trap();
               }
               break block50;
              }
              $9_1 = HEAPF32[$3_1 >> 2];
              $8_1 = Math_fround(HEAP8[$3_1 + 74 | 0]);
              $4_1 = $12_1 & 65535;
              if ($4_1 >>> 0 < 18) {
               break block52
              }
              if (($4_1 | 0) != 18) {
               break block50
              }
              $10_1 = HEAP32[(HEAPU8[$3_1 + 91 | 0] << 2) + 1052152 >> 2];
              $4_1 = 100;
              $6_1 = HEAPU8[$3_1 + 69 | 0] - 1 | 0;
              if ($6_1 >>> 0 <= 1) {
               $4_1 = HEAP32[Math_imul($6_1, 12) + 1051332 >> 2]
              }
              $6_1 = $11_1 + Math_imul($7_1, 100) | 0;
              HEAP16[$6_1 + 64 >> 1] = 1;
              HEAP8[$6_1 + 90 | 0] = 12;
              HEAP8[$6_1 + 76 | 0] = 8;
              $4_1 = (Math_imul($4_1, $10_1) | 0) / 100 | 0;
              HEAP32[$6_1 + 40 >> 2] = $4_1;
              HEAP32[$6_1 + 36 >> 2] = $4_1;
              HEAP16[$6_1 + 92 >> 1] = 0;
              HEAP8[$6_1 + 70 | 0] = 0;
              HEAP16[$6_1 + 50 >> 1] = 0;
              HEAP16[$6_1 + 52 >> 1] = 0;
              HEAP8[$6_1 + 96 | 0] = 0;
              HEAP16[$6_1 + 72 >> 1] = 4;
              HEAP32[$6_1 + 12 >> 2] = -1060320051;
              HEAPF32[$6_1 + 8 >> 2] = $8_1 * Math_fround(6.0);
              HEAP32[$6_1 + 32 >> 2] = HEAP32[$6_1 + 32 >> 2] + 1;
              $5_1 = Math_fround($9_1 + Math_fround($8_1 * Math_fround(44.0)));
              $5_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
              $5_1 = $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1;
              HEAPF32[$6_1 >> 2] = $5_1;
              $10_1 = HEAP32[$6_1 + 16 >> 2] - $4_1 | 0;
              HEAP32[$6_1 + 16 >> 2] = ($10_1 | 0) > 0 ? $10_1 : 0;
              $10_1 = HEAP32[$6_1 + 24 >> 2] + 8 | 0;
              $10_1 = ($10_1 | 0) > 0 ? $10_1 : 0;
              HEAP32[$6_1 + 24 >> 2] = ($10_1 | 0) >= 100 ? 100 : $10_1;
              $8_1 = HEAPF32[$6_1 + 4 >> 2];
              $6_1 = HEAP32[$3_1 + 24 >> 2] + 10 | 0;
              $6_1 = ($6_1 | 0) > 0 ? $6_1 : 0;
              HEAP32[$3_1 + 24 >> 2] = ($6_1 | 0) >= 100 ? 100 : $6_1;
              $23($0_1, $1_1, $7_1, $4_1);
              if (!$1_1) {
               HEAP32[$0_1 + 328 >> 2] = $4_1 + HEAP32[$0_1 + 328 >> 2]
              }
              HEAP8[$0_1 + 352 | 0] = 9;
              HEAP8[$0_1 + 350 | 0] = 7;
              $10($0_1, 1, $5_1, Math_fround($8_1 + Math_fround(-40.0)), 16);
              $11($0_1, 1050971, 9);
              break block50;
             }
             $4_1 = $11_1 + Math_imul($7_1, 100) | 0;
             $5_1 = Math_fround(HEAP8[$3_1 + 68 | 0]);
             if (Math_fround(Math_abs($5_1)) < Math_fround(2147483648.0)) {
              $6_1 = ~~$5_1
             } else {
              $6_1 = -2147483648
             }
             HEAP8[$4_1 + 68 | 0] = 0 - ($5_1 == $5_1 ? ($5_1 > Math_fround(127.0) ? 127 : $5_1 >= Math_fround(-128.0) ? $6_1 : -128) : 0);
             $14_1 = HEAPF32[$4_1 >> 2];
             $5_1 = Math_fround($9_1 + Math_fround((($12_1 & 65535) >>> 0 < 12 ? $5_1 : $8_1) * Math_fround(30.0)));
             $5_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
             HEAPF32[$4_1 >> 2] = $14_1 + Math_fround(Math_fround(($5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1) - $14_1) * Math_fround(.3499999940395355));
            }
            if (HEAPU8[$3_1 + 90 | 0] == 20) {
             break block16
            }
            break block5;
           }
           $9_1 = HEAPF32[$11_1 + Math_imul($1_1 ^ 1, 100) >> 2];
           $14_1 = HEAPF32[$3_1 + 4 >> 2];
           $5_1 = HEAPF32[$3_1 >> 2];
           $8_1 = Math_fround(HEAP8[$3_1 + 68 | 0]);
           block69 : {
            block64 : {
             block63 : {
              block68 : {
               block61 : {
                block67 : {
                 block59 : {
                  block58 : {
                   block57 : {
                    block66 : {
                     block55 : {
                      switch (HEAPU8[$3_1 + 91 | 0] - 1 | 0) {
                      case 1:
                       if (($4_1 | 0) == 6) {
                        break block66
                       }
                       if (($4_1 | 0) != 12) {
                        break block16
                       }
                       $15_1 = $5_1 <= $9_1 ? Math_fround(50.0) : Math_fround(-50.0);
                       $8_1 = Math_fround($9_1 + $15_1);
                       $15_1 = Math_fround($9_1 - $15_1);
                       $8_1 = $8_1 >= Math_fround(44.0) ? ($8_1 <= Math_fround(1036.0) ? $8_1 : $15_1) : $15_1;
                       HEAPF32[$3_1 >> 2] = $8_1;
                       HEAP8[$3_1 + 68 | 0] = $8_1 <= $9_1 ? 1 : -1;
                       $17_1 = $5_1;
                       $5_1 = Math_fround($14_1 + Math_fround(-42.0));
                       $10($0_1, 5, $17_1, $5_1, 14);
                       $10($0_1, 5, $8_1, $5_1, 14);
                       $11($0_1, 1050932, 4);
                       break block16;
                      case 5:
                       if (!$4_1) {
                        break block67
                       }
                       if (($4_1 | 0) != 14) {
                        break block16
                       }
                       HEAP32[$3_1 + 12 >> 2] = 1091567616;
                       HEAPF32[$3_1 + 8 >> 2] = $8_1 * Math_fround(5.400000095367432);
                       $11($0_1, 1050936, 5);
                       break block16;
                      case 7:
                       if (($4_1 | 0) == 3) {
                        break block68
                       }
                       if (($4_1 | 0) != 17) {
                        break block16
                       }
                       $4_1 = HEAPU8[$0_1 + 352 | 0];
                       HEAP8[$0_1 + 352 | 0] = $4_1 >>> 0 <= 8 ? 8 : $4_1;
                       HEAP32[$13_1 + 8 >> 2] = -1082130432;
                       HEAP32[$13_1 + 12 >> 2] = 1065353216;
                       $4_1 = $13_1 + 8 | 0;
                       while (1) {
                        $8_1 = HEAPF32[$4_1 + $7_1 >> 2];
                        $10($0_1, 4, Math_fround($5_1 + Math_fround($8_1 * Math_fround(40.0))), Math_fround(292.0), 14);
                        $10($0_1, 4, Math_fround($5_1 + Math_fround($8_1 * Math_fround(84.0))), Math_fround(292.0), 18);
                        $7_1 = $7_1 + 4 | 0;
                        if (($7_1 | 0) != 8) {
                         continue
                        }
                        break;
                       };
                       $11($0_1, 1050941, 4);
                       break block16;
                      default:
                       if (($12_1 & 65535) != 4) {
                        break block16
                       }
                       HEAP32[$3_1 + 12 >> 2] = -1052770304;
                       $11($0_1, 1050913, 12);
                       break block16;
                      case 0:
                       break block55;
                      case 2:
                       break block57;
                      case 3:
                       break block58;
                      case 4:
                       break block59;
                      case 6:
                       break block61;
                      case 8:
                       break block63;
                      case 9:
                       break block64;
                      };
                     }
                     $4_1 = $12_1 & 65535;
                     if (($4_1 | 0) == 3) {
                      break block69
                     }
                     if ($4_1 >>> 0 < 4) {
                      break block16
                     }
                     if ($4_1 >>> 0 <= 20) {
                      HEAPF32[$3_1 + 8 >> 2] = $8_1 * Math_fround(7.599999904632568);
                      if ((($12_1 & 255) >>> 0) % 6 | 0) {
                       break block16
                      }
                      $10($0_1, 4, Math_fround($5_1 + Math_fround($8_1 * Math_fround(-18.0))), Math_fround($14_1 + Math_fround(-4.0)), 12);
                      break block16;
                     }
                     if (($4_1 | 0) != 21) {
                      break block16
                     }
                     HEAP8[$3_1 + 73 | 0] = 0;
                     break block16;
                    }
                    HEAP16[$3_1 + 56 >> 1] = 9;
                    break block16;
                   }
                   if (($12_1 & 65535) != 5) {
                    break block16
                   }
                   $11($0_1, 1050913, 12);
                   break block16;
                  }
                  if (($12_1 & 65535) != 8) {
                   break block16
                  }
                  $5_1 = $9_1 < Math_fround(44.0) ? Math_fround(44.0) : $9_1;
                  $20($0_1, $1_1, 5, $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1, Math_fround(40.0), Math_fround(112.0), 96, 20);
                  break block16;
                 }
                 if (($12_1 & 65535) != 10) {
                  break block16
                 }
                 $5_1 = Math_fround($5_1 + Math_fround($8_1 * Math_fround(150.0)));
                 $5_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
                 $20($0_1, $1_1, 6, $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1, Math_fround(46.0), Math_fround(70.0), 74, 34);
                 break block16;
                }
                HEAP32[$3_1 + 12 >> 2] = -1054238310;
                HEAPF32[$3_1 + 8 >> 2] = $8_1 * Math_fround(3.200000047683716);
                break block16;
               }
               if (($12_1 & 65535) != 9) {
                break block16
               }
               $4_1 = HEAPU8[$3_1 + 69 | 0] ? 5 : 3;
               while (1) {
                $9_1 = Math_fround($5_1 + Math_fround(Math_fround(Math_fround(Math_fround(($7_1 & 65535) >>> 0) * Math_fround(46.0)) + Math_fround(62.0)) * $8_1));
                block70 : {
                 if (!($9_1 >= Math_fround(24.0))) {
                  break block70
                 }
                 if (!($9_1 <= Math_fround(1056.0))) {
                  break block70
                 }
                 $20($0_1, $1_1, 11, $9_1, Math_fround(34.0), Math_fround(76.0), 72, Math_imul($7_1, 6) + 4 | 0);
                }
                $7_1 = $7_1 + 1 | 0;
                if ($4_1 >>> 0 > ($7_1 & 65535) >>> 0) {
                 continue
                }
                break;
               };
               break block9;
              }
              HEAP32[$3_1 + 12 >> 2] = -1063465779;
              break block16;
             }
             if (($12_1 & 65535) != 9) {
              break block16
             }
             $7_1 = HEAPU8[$3_1 + 69 | 0];
             $4_1 = $7_1 ? 8 : 4;
             $7_1 = $7_1 ? 1050952 : 1050948;
             while (1) {
              $9_1 = Math_fround($5_1 + Math_fround(Math_fround(HEAPF32[$7_1 >> 2] * $8_1) * Math_fround(66.0)));
              $9_1 = $9_1 < Math_fround(44.0) ? Math_fround(44.0) : $9_1;
              $20($0_1, $1_1, 15, $9_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $9_1, Math_fround(26.0), Math_fround(104.0), 70, 10);
              $6_1 = HEAP32[$0_1 + 8 >> 2];
              block71 : {
               if (!$6_1) {
                break block71
               }
               $6_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($6_1, 36) | 0;
               if (($6_1 | 0) == 36) {
                break block71
               }
               HEAP16[$6_1 - 12 >> 1] = 120;
              }
              $7_1 = $7_1 + 4 | 0;
              $4_1 = $4_1 - 4 | 0;
              if ($4_1) {
               continue
              }
              break;
             };
             break block9;
            }
            if (($12_1 & 65535) != 10) {
             break block16
            }
            HEAP16[$13_1 + 20 >> 1] = 30;
            HEAP32[$13_1 + 16 >> 2] = 1119354880;
            HEAP16[$13_1 + 12 >> 1] = 20;
            HEAP32[$13_1 + 8 >> 2] = 0;
            $6_1 = $13_1 + 8 | 0;
            while (1) {
             $4_1 = $7_1;
             $7_1 = $6_1 + ($4_1 << 3) | 0;
             $5_1 = Math_fround($9_1 + Math_fround(HEAPF32[$7_1 >> 2] * $8_1));
             block72 : {
              if (!($5_1 >= Math_fround(44.0))) {
               break block72
              }
              if (!($5_1 <= Math_fround(1036.0))) {
               break block72
              }
              $20($0_1, $1_1, 16, $5_1, Math_fround(46.0), Math_fround(120.0), 72, HEAPU16[$7_1 + 4 >> 1]);
             }
             $7_1 = 1;
             if (!($4_1 & 1)) {
              continue
             }
             break;
            };
            break block9;
           }
           HEAP8[$3_1 + 73 | 0] = 1;
           break block16;
          }
          if (($12_1 & 65535) != 14) {
           break block16
          }
          $14_1 = Math_fround(HEAPF32[$3_1 + 4 >> 2] + Math_fround(-46.0));
          $15_1 = Math_fround(HEAP8[$3_1 + 68 | 0]);
          $8_1 = Math_fround($15_1 * Math_fround(7.0));
          $9_1 = HEAPF32[$3_1 >> 2];
          $4_1 = 81;
          $5_1 = Math_fround(56.0);
          block77 : {
           switch ($6_1 - 5 | 0) {
           case 0:
            $4_1 = 86;
            break block75;
           case 1:
            $4_1 = 78;
            break block75;
           case 3:
            $4_1 = 85;
            break block75;
           case 4:
            break block77;
           default:
            break block75;
           };
          }
          $4_1 = 83;
          break block75;
         }
         if (($12_1 & 65535) != 14) {
          break block16
         }
         $15_1 = Math_fround(HEAP8[$3_1 + 68 | 0]);
         $8_1 = Math_fround($15_1 * Math_fround(8.0));
         $9_1 = HEAPF32[$3_1 >> 2];
         $4_1 = 80;
         $5_1 = Math_fround(88.0);
         $14_1 = Math_fround(252.0);
         $10_1 = 1;
        }
        $7_1 = HEAP32[$0_1 + 8 >> 2];
        if (($7_1 | 0) == HEAP32[$0_1 >> 2]) {
         $22($0_1)
        }
        HEAP8[$0_1 + 352 | 0] = 9;
        HEAP32[$0_1 + 8 >> 2] = $7_1 + 1;
        $7_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($7_1, 36) | 0;
        HEAP8[$7_1 + 34 | 0] = 1;
        HEAP16[$7_1 + 32 >> 1] = 3;
        HEAP8[$7_1 + 30 | 0] = $1_1;
        HEAP16[$7_1 + 28 >> 1] = 0;
        HEAP32[$7_1 + 24 >> 2] = 110;
        HEAP32[$7_1 + 20 >> 2] = $4_1;
        HEAPF32[$7_1 + 16 >> 2] = $5_1;
        HEAP32[$7_1 + 12 >> 2] = 1112539136;
        HEAPF32[$7_1 + 8 >> 2] = $8_1;
        HEAPF32[$7_1 + 4 >> 2] = $14_1;
        HEAPF32[$7_1 >> 2] = $9_1 + Math_fround($15_1 * Math_fround(44.0));
        HEAP8[$7_1 + 31 | 0] = $10_1 ? 3 : ($6_1 | 0) == 9 ? 17 : 4;
        $11($0_1, 1050807, 10);
        break block16;
       }
       HEAPF32[$3_1 + 8 >> 2] = $5_1 * Math_fround(9.5);
       break block16;
      }
      if (($18_1 | 0) != 4) {
       break block16
      }
      if (($12_1 & 65535) >>> 0 <= 7) {
       break block16
      }
      $5_1 = Math_fround(HEAPF32[$3_1 + 8 >> 2] * Math_fround(.800000011920929));
      HEAPF32[$3_1 + 8 >> 2] = $5_1;
      if (!(Math_fround($5_1 * Math_fround(HEAP8[$3_1 + 68 | 0])) > Math_fround(0.0))) {
       break block16
      }
      if ($14($0_1, $1_1, $2_1)) {
       break block5
      }
     }
     block84 : {
      block88 : {
       block78 : {
        if (HEAPU8[$3_1 + 92 | 0] != 1) {
         break block78
        }
        $4_1 = HEAPF32[$3_1 + 4 >> 2] >= Math_fround(295.5) & HEAPF32[$3_1 + 12 >> 2] >= Math_fround(0.0);
        block85 : {
         block82 : {
          block81 : {
           block86 : {
            block83 : {
             block80 : {
              switch ($18_1 - 7 | 0) {
              case 0:
              case 1:
              case 8:
               if (!$4_1) {
                break block78
               }
               $7_1 = $2_1 & 8;
               if (HEAP32[$3_1 + 24 >> 2] < 100) {
                break block83
               }
               if (HEAPU8[$3_1 + 83 | 0]) {
                break block84
               }
               if (!HEAPU8[$3_1 + 81 | 0]) {
                $4_1 = $3_1 + 79 | 0;
                break block85;
               }
               if (HEAPU8[$3_1 + 82 | 0]) {
                break block84
               }
               $4_1 = $3_1 + 79 | 0;
               break block86;
              case 2:
               break block80;
              case 10:
               break block81;
              case 12:
               break block82;
              default:
               break block78;
              };
             }
             if (!$4_1) {
              break block78
             }
             if (HEAPU8[$3_1 + 93 | 0] != 1) {
              break block78
             }
             if (HEAP32[$3_1 + 24 >> 2] < 100) {
              break block78
             }
             if (HEAPU8[$3_1 + 83 | 0]) {
              break block84
             }
             if (!HEAPU8[$3_1 + 81 | 0]) {
              break block78
             }
             if (!HEAPU8[$3_1 + 82 | 0]) {
              break block78
             }
             break block84;
            }
            $4_1 = $3_1 + 79 | 0;
            if (!HEAPU8[$3_1 + 81 | 0]) {
             break block85
            }
           }
           if (HEAPU16[$3_1 + 62 >> 1]) {
            break block85
           }
           if ($7_1) {
            $2_1 = HEAP32[$0_1 + 8 >> 2];
            if ($2_1) {
             $6_1 = Math_imul($2_1, 36);
             $2_1 = HEAP32[$0_1 + 4 >> 2] + 31 | 0;
             while (1) {
              block87 : {
               if (HEAPU8[$2_1 - 1 | 0] != ($1_1 | 0)) {
                break block87
               }
               $10_1 = HEAPU8[$2_1 | 0];
               if ($10_1 >>> 0 > 16) {
                break block87
               }
               if (1 << $10_1 & 110432) {
                break block85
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
            break block5;
           }
           if (!$9($0_1, $1_1)) {
            break block85
           }
           $15($0_1, $1_1);
           break block5;
          }
          if (!HEAPU8[$3_1 + 80 | 0]) {
           break block78
          }
          $16($0_1, $1_1, 18);
          break block5;
         }
         if (!$4_1) {
          break block78
         }
         if (HEAPU8[$3_1 + 93 | 0] != 1) {
          break block78
         }
         if (HEAP32[$3_1 + 24 >> 2] < 100) {
          break block78
         }
         if (HEAPU8[$3_1 + 83 | 0]) {
          break block84
         }
         if (!HEAPU8[$3_1 + 81 | 0]) {
          break block78
         }
         if (HEAPU8[$3_1 + 82 | 0]) {
          break block84
         }
         break block78;
        }
        if (($18_1 | 0) == 8) {
         break block78
        }
        if (HEAPU8[$3_1 + 80 | 0]) {
         break block88
        }
        if (!HEAPU8[$4_1 | 0]) {
         break block78
        }
        if (($12_1 & 65535) >>> 0 < 7) {
         break block78
        }
        $2_1 = HEAPU8[$3_1 + 71 | 0];
        if ($2_1 >>> 0 > 2) {
         break block78
        }
        HEAP8[$3_1 + 71 | 0] = $2_1 + 1;
        $16($0_1, $1_1, $7_1 ? 15 : 7);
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
      $16($0_1, $1_1, $7_1 ? 16 : 8);
      break block5;
     }
     $13($0_1, $1_1, $2_1);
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
   block89 : {
    if (!HEAPU8[$3_1 + 85 | 0]) {
     break block89
    }
    if (HEAP32[$3_1 + 28 >> 2] < 1e3) {
     break block89
    }
    if (HEAPU8[$3_1 + 69 | 0] > 1) {
     break block89
    }
    if (!(HEAPF32[$3_1 + 4 >> 2] >= Math_fround(295.5))) {
     break block89
    }
    if (!(HEAPF32[$3_1 + 12 >> 2] >= Math_fround(0.0))) {
     break block89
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
    $11($0_1, 1052051, 8);
    break block5;
   }
   if ($14($0_1, $1_1, $2_1)) {
    break block5
   }
   block90 : {
    if (HEAPU16[$3_1 + 60 >> 1]) {
     break block90
    }
    $9_1 = HEAPF32[$3_1 + 4 >> 2];
    if (!($9_1 >= Math_fround(295.5))) {
     break block90
    }
    if (!(HEAPF32[$3_1 + 12 >> 2] >= Math_fround(0.0))) {
     break block90
    }
    block91 : {
     if (!HEAPU8[$3_1 + 89 | 0]) {
      if (!HEAPU8[$3_1 + 82 | 0]) {
       break block90
      }
      $2_1 = $2_1 & 1 ? -1 : $2_1 >>> 1 & 1;
      break block91;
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
     $11($0_1, 1051236, 12);
     break block5;
    }
    $5_1 = HEAPF32[(HEAPU8[$3_1 + 91 | 0] << 2) + 1052220 >> 2];
    $14_1 = HEAPF32[$3_1 >> 2];
    HEAP8[$3_1 + 90 | 0] = 4;
    HEAP16[$3_1 + 92 >> 1] = 0;
    HEAP8[$3_1 + 70 | 0] = 0;
    HEAP16[$3_1 + 50 >> 1] = 0;
    HEAP8[$3_1 + 73 | 0] = 0;
    HEAP32[$3_1 + 32 >> 2] = HEAP32[$3_1 + 32 >> 2] + 1;
    $7_1 = HEAPU8[$3_1 + 68 | 0];
    HEAP16[$3_1 + 52 >> 1] = ($7_1 | 0) == ($4_1 | 0) ? 13 : 15;
    $5_1 = Math_fround($5_1 * Math_fround($2_1 << 24 >> 24));
    block92 : {
     if (($4_1 | 0) == ($7_1 | 0)) {
      HEAP16[$3_1 + 60 >> 1] = 24;
      HEAP16[$3_1 + 56 >> 1] = 5;
      $2_1 = HEAPU8[$3_1 + 69 | 0] - 1 | 0;
      if ($2_1 >>> 0 <= 1) {
       $8_1 = HEAPF32[Math_imul($2_1, 12) + 1051336 >> 2]
      } else {
       $8_1 = Math_fround(1.0)
      }
      $5_1 = Math_fround($5_1 * $8_1);
      break block92;
     }
     HEAP16[$3_1 + 60 >> 1] = 24;
     HEAP16[$3_1 + 56 >> 1] = 9;
     $2_1 = HEAPU8[$3_1 + 69 | 0] - 1 | 0;
     if ($2_1 >>> 0 <= 1) {
      $8_1 = HEAPF32[Math_imul($2_1, 12) + 1051336 >> 2]
     } else {
      $8_1 = Math_fround(1.0)
     }
     $5_1 = Math_fround(Math_fround($5_1 * $8_1) * Math_fround(.8199999928474426));
    }
    HEAPF32[$3_1 + 8 >> 2] = $5_1;
    $10($0_1, 4, $14_1, Math_fround($9_1 + Math_fround(-6.0)), 12);
    $11($0_1, 1051248, 4);
    break block5;
   }
   $12_1 = HEAPU8[$3_1 + 91 | 0];
   $10_1 = $12_1 << 2;
   $5_1 = HEAPF32[$10_1 + 1052264 >> 2];
   $15_1 = Math_fround(1.0);
   $11_1 = HEAPU8[$3_1 + 69 | 0];
   $4_1 = $11_1 - 1 | 0;
   if ($4_1 >>> 0 <= 1) {
    $15_1 = HEAPF32[Math_imul($4_1, 12) + 1051336 >> 2]
   }
   $7_1 = $2_1 >>> 1 & 1;
   $6_1 = $2_1 & 1;
   $4_1 = $7_1 - $6_1 | 0;
   $9_1 = HEAPF32[$10_1 + 1052308 >> 2];
   HEAP16[$3_1 + 50 >> 1] = HEAPU16[$3_1 + 50 >> 1] + 1;
   $5_1 = Math_fround($5_1 * $15_1);
   block94 : {
    block95 : {
     block93 : {
      $15_1 = HEAPF32[$3_1 + 4 >> 2];
      $19_1 = HEAPF32[$3_1 + 12 >> 2];
      if (!($15_1 >= Math_fround(295.5) & $19_1 >= Math_fround(0.0))) {
       $8_1 = Math_fround($5_1 * Math_fround(1.149999976158142));
       $14_1 = Math_fround(-$8_1);
       if (!($8_1 >= Math_fround(0.0))) {
        break block93
       }
       HEAP8[$3_1 + 90 | 0] = 3;
       $17_1 = $5_1;
       $5_1 = Math_fround($4_1 | 0);
       $17_1 = Math_fround($17_1 * $5_1);
       $5_1 = Math_fround(Math_fround($5_1 * Math_fround(.18000000715255737)) + HEAPF32[$3_1 + 8 >> 2]);
       $5_1 = $5_1 < $14_1 ? $14_1 : $5_1;
       $5_1 = $5_1 > $8_1 ? $8_1 : $5_1;
       HEAPF32[$3_1 + 8 >> 2] = ($6_1 | 0) != ($7_1 | 0) ? (Math_fround($9_1 * Math_fround(.5)) > $19_1 ? Math_fround($17_1 * Math_fround(.949999988079071)) : $5_1) : $5_1;
       if (!HEAPU8[$3_1 + 84 | 0]) {
        break block5
       }
       if (HEAPU8[$3_1 + 95 | 0]) {
        break block5
       }
       if ($12_1) {
        break block5
       }
       if (!$11_1) {
        break block5
       }
       HEAP8[$3_1 + 95 | 0] = 1;
       HEAP8[$3_1 + 84 | 0] = 0;
       HEAPF32[$3_1 + 8 >> 2] = $17_1;
       HEAPF32[$3_1 + 12 >> 2] = $9_1 * Math_fround(.8600000143051147);
       $10($0_1, 5, HEAPF32[$3_1 >> 2], Math_fround($15_1 + Math_fround(-6.0)), 12);
       $11($0_1, 1051252, 4);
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
       HEAPF32[$3_1 + 12 >> 2] = $9_1;
       HEAP32[$3_1 + 32 >> 2] = HEAP32[$3_1 + 32 >> 2] + 1;
       HEAPF32[$3_1 + 8 >> 2] = Math_fround($5_1 * Math_fround($4_1 | 0)) * Math_fround(.949999988079071);
       $11($0_1, 1051252, 4);
       break block5;
      }
      if ($2_1 & 8) {
       HEAPF32[$3_1 + 8 >> 2] = HEAPF32[$3_1 + 8 >> 2] * Math_fround(.5);
       $2_1 = 2;
       break block94;
      }
      if (($6_1 | 0) == ($7_1 | 0)) {
       break block95
      }
      HEAPF32[$3_1 + 8 >> 2] = Math_fround($5_1 * Math_fround($4_1 | 0)) * (HEAPU8[$3_1 + 68 | 0] == ($4_1 & 255) ? Math_fround(1.0) : Math_fround(.800000011920929));
      $2_1 = 1;
      break block94;
     }
     HEAPF32[$13_1 + 24 >> 2] = $14_1;
     HEAPF32[$13_1 + 28 >> 2] = $8_1;
     HEAP32[$13_1 + 8 >> 2] = $13_1 + 28;
     HEAP32[$13_1 + 12 >> 2] = 3;
     HEAP32[$13_1 >> 2] = $13_1 + 24;
     HEAP32[$13_1 + 4 >> 2] = 3;
     $88(1048827, $13_1, 1051412);
     wasm2js_trap();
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
  global$0 = $13_1 + 32 | 0;
 }
 
 function $20($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1) {
  var $8_1 = 0;
  $8_1 = HEAP32[$0_1 + 8 >> 2];
  if (($8_1 | 0) == HEAP32[$0_1 >> 2]) {
   $22($0_1)
  }
  HEAP32[$0_1 + 8 >> 2] = $8_1 + 1;
  $8_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($8_1, 36) | 0;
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
  HEAP8[$8_1 + 34 | 0] = 9984 >>> $2_1 & 1;
  $11($0_1, 1050807, 10);
 }
 
 function $21($0_1, $1_1) {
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
 
 function $22($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $7($1_1 + 8 | 0, $0_1, HEAP32[$0_1 >> 2], 1, 4, 36);
  $0_1 = HEAP32[$1_1 + 8 >> 2];
  if (($0_1 | 0) != -1) {
   $77($0_1, HEAP32[$1_1 + 12 >> 2]);
   wasm2js_trap();
  }
  global$0 = $1_1 + 16 | 0;
 }
 
 function $23($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0;
  $5_1 = $0_1 + 120 | 0;
  $0_1 = $5_1 + Math_imul($1_1, 100) | 0;
  $1_1 = HEAPU8[$0_1 + 69 | 0];
  if ($1_1 >>> 0 <= 1) {
   $4_1 = HEAP32[$0_1 + 28 >> 2] + (($3_1 << 3) / 10 << (($1_1 | 0) == 1)) | 0;
   $4_1 = ($4_1 | 0) > 0 ? $4_1 : 0;
   HEAP32[$0_1 + 28 >> 2] = ($4_1 | 0) >= 1e3 ? 1e3 : $4_1;
  }
  $2_1 = $5_1 + Math_imul($2_1, 100) | 0;
  $5_1 = HEAPU8[$2_1 + 69 | 0];
  if ($5_1 >>> 0 <= 1) {
   $4_1 = $2_1;
   $2_1 = HEAP32[$2_1 + 28 >> 2] + ((Math_imul($3_1, 12) | 0) / 10 << (($5_1 | 0) == 1)) | 0;
   $2_1 = ($2_1 | 0) > 0 ? $2_1 : 0;
   HEAP32[$4_1 + 28 >> 2] = ($2_1 | 0) >= 1e3 ? 1e3 : $2_1;
  }
  block : {
   if (!$1_1) {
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
   if (!(1 << $1_1 & 34572160 ? $1_1 >>> 0 <= 25 : 0)) {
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
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = Math_fround(0), $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = Math_fround(0), $17_1 = Math_fround(0), $18_1 = Math_fround(0), $19_1 = 0, $20_1 = 0, $21_1 = 0, $22_1 = 0, $23_1 = 0;
  $4_1 = global$0 - 48 | 0;
  global$0 = $4_1;
  $10_1 = Math_fround(86.0999984741211);
  $7_1 = 140;
  $8_1 = Math_fround(76.0);
  $11_1 = 120;
  $9_1 = Math_fround(62.0);
  $6_1 = 60;
  block10 : {
   block11 : {
    block9 : {
     switch (($1_1 & 255) - 1 | 0) {
     case 0:
      $10_1 = Math_fround(88.19999694824219);
      $7_1 = 145;
      $8_1 = Math_fround(71.0);
      $11_1 = 118;
      $9_1 = Math_fround(56.0);
      $6_1 = 59;
      break block10;
     case 1:
      $5_1 = 1;
      $10_1 = Math_fround(52.499996185302734);
      $7_1 = 94;
      $8_1 = Math_fround(71.0);
      $11_1 = 112;
      $9_1 = Math_fround(57.0);
      $6_1 = 54;
      break block10;
     case 2:
      $7_1 = 125;
      $8_1 = Math_fround(86.0);
      $11_1 = 112;
      $9_1 = Math_fround(66.0);
      $6_1 = 54;
      break block10;
     case 3:
      $5_1 = 1;
      $10_1 = Math_fround(52.499996185302734);
      $7_1 = 90;
      $8_1 = Math_fround(68.0);
      $11_1 = 104;
      break block11;
     case 4:
      $5_1 = 1;
      $10_1 = Math_fround(62.999996185302734);
      $7_1 = 110;
      $8_1 = Math_fround(73.0);
      $11_1 = 118;
      $6_1 = 58;
      break block10;
     case 5:
      $5_1 = 1;
      $10_1 = Math_fround(52.499996185302734);
      $7_1 = 72;
      $8_1 = Math_fround(70.0);
      $11_1 = 106;
      break block11;
     case 6:
      $10_1 = Math_fround(84.0);
      $7_1 = 138;
      $8_1 = Math_fround(82.0);
      $11_1 = 118;
      $9_1 = Math_fround(64.0);
      $6_1 = 58;
      break block10;
     case 7:
      $5_1 = 1;
      $10_1 = Math_fround(52.499996185302734);
      $7_1 = 92;
      $8_1 = Math_fround(74.0);
      $11_1 = 116;
      $9_1 = Math_fround(58.0);
      $6_1 = 56;
      break block10;
     case 8:
      $5_1 = 1;
      $10_1 = Math_fround(52.499996185302734);
      $7_1 = 90;
      $8_1 = Math_fround(78.0);
      $11_1 = 110;
      $9_1 = Math_fround(64.0);
      $6_1 = 54;
      break block10;
     case 9:
      break block9;
     default:
      break block10;
     };
    }
    $10_1 = Math_fround(88.19999694824219);
    $7_1 = 134;
    $11_1 = 116;
    $9_1 = Math_fround(61.0);
    $6_1 = 57;
    break block10;
   }
   $9_1 = Math_fround(54.0);
   $6_1 = 50;
  }
  block25 : {
   block23 : {
    block22 : {
     block36 : {
      block27 : {
       block24 : {
        block12 : {
         block40 : {
          block39 : {
           block38 : {
            block37 : {
             block33 : {
              block21 : {
               switch (($2_1 & 255) - 7 | 0) {
               case 1:
                $10_1 = Math_fround($8_1 * Math_fround(1.0499999523162842));
                $16_1 = Math_fround(6.0);
                $17_1 = Math_fround(74.0);
                $18_1 = Math_fround(26.0);
                $8_1 = Math_fround(5.599999904632568);
                $9_1 = Math_fround(0.0);
                $2_1 = 8;
                $7_1 = 13;
                $14_1 = 23;
                $19_1 = 15;
                $12_1 = 1;
                $5_1 = 0;
                $13_1 = 1;
                $6_1 = $11_1;
                break block23;
               case 2:
                if (!$5_1) {
                 break block24
                }
               default:
                HEAP8[$0_1 + 40 | 0] = 2;
                break block25;
               case 3:
                $20_1 = 9;
                $11_1 = 10;
                $21_1 = 3;
                $22_1 = 260;
                $6_1 = 135;
                $10_1 = Math_fround(92.0);
                $16_1 = Math_fround(6.0);
                $17_1 = Math_fround(86.0);
                $8_1 = Math_fround(6.599999904632568);
                $9_1 = Math_fround(-8.399999618530273);
                $2_1 = 12;
                $7_1 = 16;
                $14_1 = 23;
                $19_1 = 18;
                $15_1 = $1_1;
                $12_1 = $1_1;
                $5_1 = $1_1;
                $13_1 = $1_1;
                block28 : {
                 block31 : {
                  switch (($1_1 & 255) - 1 | 0) {
                  default:
                   $20_1 = 6;
                   $21_1 = 5;
                   $22_1 = 230;
                   break block28;
                  case 1:
                   $20_1 = 7;
                   $11_1 = 9;
                   $21_1 = 4;
                   $22_1 = 225;
                   break block28;
                  case 5:
                   $20_1 = 6;
                   $11_1 = 8;
                   $21_1 = 5;
                   $22_1 = 235;
                   break block28;
                  case 6:
                   $20_1 = 6;
                   $11_1 = 9;
                   $21_1 = 5;
                   $22_1 = 245;
                   break block28;
                  case 0:
                   break block23;
                  case 2:
                  case 3:
                  case 7:
                  case 8:
                   break block27;
                  case 4:
                   break block28;
                  case 9:
                   break block31;
                  };
                 }
                 $20_1 = 8;
                 $21_1 = 4;
                 $22_1 = 265;
                }
                if (($3_1 & 65535) >>> 0 < $11_1 >>> 0) {
                 break block27
                }
                $15_1 = $21_1 - 1 | 0;
                $2_1 = $15_1 & 65535;
                $12_1 = (($3_1 - $11_1 & 65535) >>> 0) / ($20_1 >>> 0) | 0;
                $5_1 = $2_1 >>> 0 <= $12_1 >>> 0;
                $13_1 = $15_1;
                $15_1 = ($22_1 >>> 0) / ($21_1 >>> 0) | 0;
                $6_1 = $5_1 ? $22_1 - Math_imul($13_1, $15_1) | 0 : $15_1;
                $9_1 = $5_1 ? Math_fround(-8.199999809265137) : Math_fround(0.0);
                $8_1 = $5_1 ? Math_fround(9.600000381469727) : Math_fround(2.4000000953674316);
                $15_1 = 1;
                $2_1 = $2_1 >>> 0 < $12_1 >>> 0 ? $2_1 : $12_1;
                $13_1 = 1 << $2_1;
                $2_1 = Math_imul($2_1, $20_1) + $11_1 | 0;
                $7_1 = ($20_1 + $2_1 | 0) - 2 | 0;
                $16_1 = $1_1 & 255 ? Math_fround(20.0) : Math_fround(70.0);
                $17_1 = Math_fround(92.0);
                $14_1 = 26;
                $19_1 = 16;
                $12_1 = 1;
                break block23;
               case 8:
                $10_1 = Math_fround($9_1 * Math_fround(1.0800000429153442));
                $19_1 = 10;
                $6_1 = ($6_1 << 3 >>> 0) / 10 | 0;
                $16_1 = Math_fround(6.0);
                $17_1 = Math_fround(24.0);
                $8_1 = Math_fround(2.799999952316284);
                $9_1 = Math_fround(0.0);
                $2_1 = 5;
                $7_1 = 8;
                $14_1 = 15;
                $23_1 = 1;
                $5_1 = 0;
                $13_1 = 1;
                break block23;
               case 9:
                $10_1 = Math_fround($8_1 * Math_fround(1.0499999523162842));
                $6_1 = (Math_imul($11_1, 85) >>> 0) / 100 | 0;
                $16_1 = Math_fround(6.0);
                $17_1 = Math_fround(22.0);
                $8_1 = Math_fround(3.4000000953674316);
                $9_1 = Math_fround(-5.0);
                $2_1 = 9;
                $7_1 = 13;
                $14_1 = 23;
                $19_1 = 15;
                $12_1 = 1;
                $5_1 = 1;
                $23_1 = 1;
                $13_1 = 1;
                break block23;
               case 10:
                $10_1 = Math_fround($9_1 * Math_fround(.949999988079071));
                $19_1 = 10;
                $6_1 = (Math_imul($6_1, 9) >>> 0) / 10 | 0;
                $16_1 = Math_fround(6.0);
                $17_1 = Math_fround(48.0);
                $18_1 = Math_fround(-12.0);
                $8_1 = Math_fround(2.799999952316284);
                $9_1 = Math_fround(0.0);
                $2_1 = 4;
                $7_1 = 18;
                $14_1 = 17;
                $13_1 = 1;
                $23_1 = 2;
                $5_1 = 0;
                break block23;
               case 11:
                $10_1 = Math_fround($8_1 * Math_fround(.9200000166893005));
                $6_1 = (Math_imul($11_1, 85) >>> 0) / 100 | 0;
                $16_1 = Math_fround(6.0);
                $17_1 = Math_fround(48.0);
                $18_1 = Math_fround(-18.0);
                $8_1 = Math_fround(4.599999904632568);
                $9_1 = Math_fround(0.0);
                $7_1 = 18;
                $14_1 = 23;
                $19_1 = 15;
                $23_1 = 2;
                $12_1 = 1;
                $2_1 = 7;
                break block33;
               case 0:
                break block12;
               case 12:
                break block21;
               case 18:
                break block22;
               };
              }
              $6_1 = 78;
              $10_1 = Math_fround(71.0);
              $16_1 = Math_fround(6.0);
              $17_1 = Math_fround(74.0);
              $18_1 = Math_fround(26.0);
              $8_1 = Math_fround(4.0);
              $9_1 = Math_fround(0.0);
              $2_1 = 18;
              $7_1 = 22;
              $14_1 = 24;
              $19_1 = 15;
              $12_1 = 1;
              $5_1 = 0;
              $13_1 = 1;
              block35 : {
               switch (($1_1 & 255) - 1 | 0) {
               case 0:
                $6_1 = 128;
                $10_1 = Math_fround(56.0);
                $8_1 = Math_fround(8.0);
                $9_1 = Math_fround(-5.599999904632568);
                $2_1 = 11;
                $7_1 = 20;
                $14_1 = 23;
                $19_1 = 16;
                $12_1 = $1_1;
                $5_1 = $1_1;
                $13_1 = $1_1;
                break block23;
               case 1:
                break block23;
               case 2:
                break block35;
               case 3:
               case 4:
               case 6:
               case 8:
               case 9:
                break block36;
               case 5:
                break block37;
               case 7:
                break block38;
               default:
                break block39;
               };
              }
              $10_1 = Math_fround(66.0);
              $16_1 = Math_fround(58.0);
              $17_1 = Math_fround(92.0);
              $18_1 = Math_fround(14.0);
              $14_1 = 18;
              $1_1 = $3_1 & 65535;
              if ($1_1 >>> 0 >= 10) {
               break block40
              }
              $6_1 = 32;
              $8_1 = Math_fround(1.2000000476837158);
              $7_1 = 8;
              $2_1 = 5;
             }
             $5_1 = 0;
             $13_1 = 1;
             break block23;
            }
            $6_1 = 108;
            $10_1 = Math_fround(38.0);
            $16_1 = Math_fround(24.0);
            $17_1 = Math_fround(40.0);
            $18_1 = Math_fround(-14.0);
            $8_1 = Math_fround(4.400000095367432);
            $9_1 = Math_fround(-5.400000095367432);
            $7_1 = 40;
            $14_1 = 23;
            $23_1 = 2;
            $5_1 = 1;
            $2_1 = 15;
            break block23;
           }
           $6_1 = 116;
           $16_1 = Math_fround(98.0);
           $17_1 = Math_fround(24.0);
           $18_1 = Math_fround(0.0);
           $8_1 = Math_fround(3.0);
           $9_1 = Math_fround(-8.0);
           $14_1 = 23;
           $5_1 = 1;
           $23_1 = 1;
           $10_1 = Math_fround(98.0);
           break block23;
          }
          $6_1 = 122;
          $10_1 = Math_fround(54.0);
          $16_1 = Math_fround(16.0);
          $17_1 = Math_fround(100.0);
          $18_1 = Math_fround(14.0);
          $8_1 = Math_fround(3.200000047683716);
          $9_1 = Math_fround(-9.199999809265137);
          $2_1 = 4;
          $14_1 = 23;
          $15_1 = $1_1;
          $5_1 = 1;
          $7_1 = 15;
          break block23;
         }
         $5_1 = $1_1 >>> 0 > 15;
         $13_1 = $5_1 ? 4 : 2;
         $7_1 = $5_1 ? 21 : 14;
         $2_1 = $5_1 ? 17 : 11;
         $9_1 = $5_1 ? Math_fround(-6.800000190734863) : Math_fround(0.0);
         $8_1 = $5_1 ? Math_fround(6.400000095367432) : Math_fround(1.2000000476837158);
         $6_1 = $5_1 ? 48 : 32;
         break block23;
        }
        $10_1 = Math_fround($9_1 * Math_fround(1.0499999523162842));
        $16_1 = Math_fround(6.0);
        $17_1 = Math_fround(66.0);
        $18_1 = Math_fround(34.0);
        $8_1 = Math_fround(2.799999952316284);
        $9_1 = Math_fround(0.0);
        $2_1 = 4;
        $7_1 = 8;
        $14_1 = 15;
        $19_1 = 10;
        $13_1 = 1;
        $5_1 = 0;
        break block23;
       }
       $19_1 = 15;
       if (($3_1 & 65535) >>> 0 >= 15) {
        $10_1 = Math_fround($10_1 + Math_fround(8.0));
        $12_1 = 1;
        $6_1 = ($7_1 + 1 & 254) >>> 1 | 0;
        $16_1 = Math_fround(6.0);
        $17_1 = Math_fround(74.0);
        $18_1 = Math_fround(26.0);
        $8_1 = Math_fround(7.0);
        $9_1 = Math_fround(-6.0);
        $2_1 = 16;
        $7_1 = 21;
        $14_1 = 23;
        $13_1 = 2;
        $5_1 = 1;
        break block23;
       }
       $12_1 = 1;
       $6_1 = $7_1 >>> 1 | 0;
       $16_1 = Math_fround(6.0);
       $17_1 = Math_fround(74.0);
       $18_1 = Math_fround(26.0);
       $8_1 = Math_fround(3.5999999046325684);
       $9_1 = Math_fround(0.0);
       $2_1 = 9;
       $7_1 = 13;
       $14_1 = 20;
       $5_1 = 0;
       $13_1 = 1;
       break block23;
      }
      HEAP8[$0_1 + 40 | 0] = 2;
      break block25;
     }
     HEAP8[$0_1 + 40 | 0] = 2;
     break block25;
    }
    $6_1 = 2;
    $2_1 = 6;
    $15_1 = 8;
    block41 : {
     block45 : {
      block44 : {
       switch (($1_1 & 255) - 1 | 0) {
       case 1:
        $15_1 = 7;
        $2_1 = 7;
        break block45;
       case 5:
        $15_1 = 7;
        break block45;
       case 0:
       case 2:
       case 3:
       case 4:
       case 6:
       case 7:
       case 8:
        break block41;
       case 9:
        break block44;
       default:
        break block45;
       };
      }
      $2_1 = 8;
      $15_1 = 6;
     }
     if (($3_1 & 65535) >>> 0 < 12) {
      break block41
     }
     $6_1 = $15_1 - 1 | 0;
     $12_1 = $6_1 & 65535;
     $5_1 = (($3_1 - 12 & 65535) >>> 0) / ($2_1 >>> 0) | 0;
     $11_1 = $5_1 >>> 0 > $12_1 >>> 0 ? $12_1 : $5_1;
     $13_1 = Math_imul($11_1, $2_1) + 12 | 0;
     $12_1 = 460;
     $1_1 = $1_1 & 255;
     if ($1_1 >>> 0 <= 9) {
      $12_1 = HEAPU16[($1_1 << 1) + 1052968 >> 1]
     }
     HEAP8[$4_1 + 37 | 0] = 0;
     HEAP32[$4_1 + 32 >> 2] = 1048604;
     HEAP16[$4_1 + 28 >> 1] = $13_1;
     HEAP32[$4_1 + 12 >> 2] = 1123024896;
     HEAP32[$4_1 + 16 >> 2] = -1054867456;
     HEAP32[$4_1 + 4 >> 2] = 1120403456;
     HEAP32[$4_1 + 8 >> 2] = 1114636288;
     HEAP8[$4_1 + 39 | 0] = HEAPU8[1052099];
     $1_1 = $5_1 >>> 0 >= ($6_1 & 65535) >>> 0;
     HEAP8[$4_1 + 38 | 0] = $1_1;
     $6_1 = 1;
     HEAP8[$4_1 + 36 | 0] = 1 << $11_1;
     HEAP16[$4_1 + 30 >> 1] = ($2_1 + $13_1 | 0) - 2;
     HEAPF32[$4_1 + 24 >> 2] = $1_1 ? Math_fround(-9.0) : Math_fround(0.0);
     HEAPF32[$4_1 + 20 >> 2] = $1_1 ? Math_fround(10.0) : Math_fround(.800000011920929);
     HEAP32[$4_1 >> 2] = ($12_1 >>> 0) / ($15_1 + 1 >>> 0) << $1_1;
    }
    HEAP8[$4_1 + 40 | 0] = $6_1;
    $15_1 = HEAPU8[$4_1 + 40 | 0];
    if (($15_1 | 0) != 2) {
     HEAP16[$4_1 + 44 >> 1] = HEAPU8[$4_1 + 41 | 0] | HEAPU8[$4_1 + 42 | 0] << 8;
     HEAP8[$4_1 + 46 | 0] = HEAPU8[$4_1 + 43 | 0];
     $12_1 = HEAPU8[$4_1 + 39 | 0];
     $5_1 = HEAPU8[$4_1 + 38 | 0];
     $23_1 = HEAPU8[$4_1 + 37 | 0];
     $13_1 = HEAPU8[$4_1 + 36 | 0];
     $19_1 = HEAPU16[$4_1 + 34 >> 1];
     $14_1 = HEAPU16[$4_1 + 32 >> 1];
     $7_1 = HEAPU16[$4_1 + 30 >> 1];
     $2_1 = HEAPU16[$4_1 + 28 >> 1];
     $9_1 = HEAPF32[$4_1 + 24 >> 2];
     $8_1 = HEAPF32[$4_1 + 20 >> 2];
     $18_1 = HEAPF32[$4_1 + 16 >> 2];
     $17_1 = HEAPF32[$4_1 + 12 >> 2];
     $16_1 = HEAPF32[$4_1 + 8 >> 2];
     $10_1 = HEAPF32[$4_1 + 4 >> 2];
     $6_1 = HEAP32[$4_1 >> 2];
     break block23;
    }
    HEAP8[$0_1 + 40 | 0] = 2;
    break block25;
   }
   $1_1 = $3_1 & 65535;
   if (!($1_1 >>> 0 >= ($2_1 & 65535) >>> 0 & $1_1 >>> 0 <= ($7_1 & 65535) >>> 0)) {
    HEAP8[$0_1 + 40 | 0] = 2;
    break block25;
   }
   HEAP8[$0_1 + 40 | 0] = $15_1;
   HEAP8[$0_1 + 39 | 0] = $12_1;
   HEAP8[$0_1 + 38 | 0] = $5_1;
   HEAP8[$0_1 + 37 | 0] = $23_1;
   HEAP8[$0_1 + 36 | 0] = $13_1;
   HEAP16[$0_1 + 34 >> 1] = $19_1;
   HEAP16[$0_1 + 32 >> 1] = $14_1;
   HEAP16[$0_1 + 30 >> 1] = $7_1;
   HEAP16[$0_1 + 28 >> 1] = $2_1;
   HEAPF32[$0_1 + 24 >> 2] = $9_1;
   HEAPF32[$0_1 + 20 >> 2] = $8_1;
   HEAPF32[$0_1 + 16 >> 2] = $18_1;
   HEAPF32[$0_1 + 12 >> 2] = $17_1;
   HEAPF32[$0_1 + 8 >> 2] = $16_1;
   HEAPF32[$0_1 + 4 >> 2] = $10_1;
   HEAP32[$0_1 >> 2] = $6_1;
   $1_1 = HEAPU16[$4_1 + 44 >> 1];
   HEAP8[$0_1 + 41 | 0] = $1_1;
   HEAP8[$0_1 + 42 | 0] = $1_1 >>> 8;
   HEAP8[$0_1 + 43 | 0] = HEAPU8[$4_1 + 46 | 0];
  }
  global$0 = $4_1 + 48 | 0;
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
    $92($1_1, 2, 1051312);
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
    $3_1 = HEAPU8[$0_1 + 352 | 0];
    HEAP8[$0_1 + 352 | 0] = $3_1 >>> 0 <= 5 ? 5 : $3_1;
    $11($0_1, 1050941, 4);
    break block2;
   }
   $11($0_1, 1051328, 4);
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
  var $6_1 = 0, $7_1 = 0, $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = Math_fround(0), $14_1 = 0, $15_1 = Math_fround(0), $16_1 = Math_fround(0), $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = 0, $21_1 = Math_fround(0), $22_1 = 0;
  block3 : {
   block4 : {
    block1 : {
     block2 : {
      block : {
       if ($1_1 >>> 0 <= 1) {
        $20_1 = HEAP32[$3_1 >> 2];
        $11_1 = $0_1 + 120 | 0;
        $7_1 = $11_1 + Math_imul($1_1, 100) | 0;
        $12_1 = HEAPU8[$7_1 + 69 | 0];
        $10_1 = $12_1 - 1 | 0;
        if ($10_1 >>> 0 <= 1) {
         $10_1 = HEAP32[Math_imul($10_1, 12) + 1051332 >> 2]
        } else {
         $10_1 = 100
        }
        $17_1 = Math_imul($10_1, $20_1);
        $14_1 = ($17_1 | 0) / 100 | 0;
        $6_1 = $11_1 + Math_imul($2_1, 100) | 0;
        $15_1 = HEAPF32[$6_1 >> 2];
        $21_1 = HEAPF32[$7_1 >> 2];
        $10_1 = HEAPU8[$3_1 + 37 | 0];
        $18_1 = HEAP32[$5_1 + 4 >> 2];
        switch ($18_1 + 1 | 0) {
        case 0:
         break block;
        case 1:
         break block1;
        default:
         break block2;
        };
       }
       $92($1_1, 2, 1051256);
       wasm2js_trap();
      }
      $8_1 = Math_fround($15_1 - $21_1);
      $13_1 = Math_fround(Math_abs($8_1)) > Math_fround(8.0) ? ($8_1 != $8_1 ? Math_fround(NaN) : (wasm2js_scratch_store_i32(2, (wasm2js_scratch_store_f32($8_1), wasm2js_scratch_load_i32(2)) & -2147483648 | 1065353216), wasm2js_scratch_load_f32())) : Math_fround(HEAP8[$7_1 + 68 | 0]);
      $16_1 = Math_fround($15_1 + Math_fround($13_1 * Math_fround(-16.0)));
      break block3;
     }
     $8_1 = HEAPF32[$5_1 + 8 >> 2];
     $13_1 = $8_1 != $8_1 ? Math_fround(NaN) : (wasm2js_scratch_store_i32(2, HEAP32[$5_1 + 8 >> 2] & -2147483648 | 1065353216), wasm2js_scratch_load_f32());
     $21_1 = Math_fround($15_1 - $13_1);
     $8_1 = HEAPF32[$5_1 >> 2];
     break block4;
    }
    $8_1 = HEAPF32[$5_1 >> 2];
    $13_1 = $15_1 >= $8_1 ? Math_fround(1.0) : Math_fround(-1.0);
   }
   $16_1 = Math_fround(Math_fround($15_1 + $8_1) * Math_fround(.5));
  }
  $9_1 = HEAPF32[$6_1 + 4 >> 2];
  if (($10_1 | 0) == 1) {
   $8_1 = Math_fround($9_1 + Math_fround(-14.0))
  } else {
   $8_1 = Math_fround($9_1 + Math_fround($27($6_1) * Math_fround(-.6200000047683716)))
  }
  block8 : {
   block6 : {
    block7 : {
     block5 : {
      $22_1 = HEAPU16[$6_1 + 58 >> 1];
      if (!$22_1) {
       $5_1 = HEAPU8[$6_1 + 73 | 0];
       $19_1 = HEAPU8[$3_1 + 40 | 0];
       if ($19_1 & 1 ? 0 : $5_1) {
        break block5
       }
       if (($18_1 | 0) != -1) {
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
      $1_1 = HEAPU8[$6_1 + 69 | 0];
      if ($1_1 >>> 0 <= 1) {
       $1_1 = HEAP32[$6_1 + 28 >> 2] + (70 << (($1_1 | 0) == 1)) | 0;
       $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
       HEAP32[$6_1 + 28 >> 2] = ($1_1 | 0) >= 1e3 ? 1e3 : $1_1;
      }
      HEAP8[$6_1 + 77 | 0] = 2;
      HEAP8[$6_1 + 78 | 0] = 54;
      if (($18_1 | 0) != -1) {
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
     HEAP8[$0_1 + 350 | 0] = 5;
     HEAP8[$6_1 + 73 | 0] = $5_1 - 1;
     $1_1 = HEAP32[$6_1 + 16 >> 2] + (($17_1 | 0) / -200 | 0) | 0;
     HEAP32[$6_1 + 16 >> 2] = ($1_1 | 0) <= 1 ? 1 : $1_1;
     $10($0_1, 2, $16_1, $8_1, 14);
     $11($0_1, 1051272, 5);
     break block8;
    }
    HEAP8[$0_1 + 352 | 0] = 5;
    HEAP8[$0_1 + 350 | 0] = 11;
    $10($0_1, 3, $16_1, $8_1, 20);
    $11($0_1, 1051307, 5);
    break block8;
   }
   $11_1 = HEAPU8[$6_1 + 90 | 0];
   block10 : {
    $20_1 = $9_1 >= Math_fround(295.5) & HEAPF32[$6_1 + 12 >> 2] >= Math_fround(0.0);
    block9 : {
     if (!$20_1) {
      break block9
     }
     if (($11_1 | 0) != 5) {
      if ($11_1 >>> 0 > 2) {
       break block9
      }
      if (!(($15_1 <= $21_1 ? 1 : 2) & $4_1)) {
       break block9
      }
     }
     if (!($2_1 | HEAPU8[$0_1 + 346 | 0])) {
      break block10
     }
     block11 : {
      switch ($10_1 - 1 | 0) {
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
    $12_1 = 0;
    $4_1 = $11_1 >>> 0 > 25;
    block13 : {
     if ($4_1) {
      break block13
     }
     if (!(1 << $11_1 & 34572160)) {
      break block13
     }
     $12_1 = HEAPU16[$6_1 + 50 >> 1] <= ($21(HEAPU8[$6_1 + 91 | 0], $11_1) & 65535) >>> 0;
    }
    block15 : {
     block14 : {
      if ($4_1) {
       break block14
      }
      $17_1 = 1;
      if (!(1 << $11_1 & 34572160)) {
       break block14
      }
      if (!$12_1) {
       break block15
      }
     }
     $17_1 = ($11_1 | 0) == 23;
    }
    $10_1 = $19_1 & 1 ? 55 : 35;
    $5_1 = 1;
    block16 : {
     if ($11_1 >>> 0 > 21) {
      break block16
     }
     $5_1 = 1;
     if (!(1 << $11_1 & 2103296)) {
      break block16
     }
     $5_1 = HEAPU16[$6_1 + 64 >> 1] + 1 | 0;
    }
    $11_1 = $5_1 & 65535;
    $4_1 = Math_imul($11_1, -11) + 111 | 0;
    $4_1 = (Math_imul($14_1, ($4_1 | 0) < ($10_1 | 0) ? $10_1 : $4_1) | 0) / 100 | 0;
    if ($12_1) {
     $4_1 = (Math_imul($4_1, 120) | 0) / 100 | 0
    }
    $10_1 = ($4_1 | 0) <= 6 ? 6 : $4_1;
    $14_1 = HEAP32[$6_1 + 16 >> 2] - $10_1 | 0;
    HEAP32[$6_1 + 16 >> 2] = ($14_1 | 0) > 0 ? $14_1 : 0;
    $4_1 = $10_1;
    $4_1 = $11_1 >>> 0 > 1 ? $4_1 + HEAP32[$6_1 + 36 >> 2] | 0 : $4_1;
    HEAP16[$6_1 + 66 >> 1] = 60;
    HEAP16[$6_1 + 64 >> 1] = $5_1;
    HEAP32[$6_1 + 36 >> 2] = $4_1;
    HEAP8[$6_1 + 76 | 0] = 8;
    HEAP32[$6_1 + 40 >> 2] = $10_1;
    HEAP16[$6_1 + 58 >> 1] = 0;
    HEAPF32[$6_1 + 8 >> 2] = $13_1 * HEAPF32[$3_1 + 20 >> 2];
    block19 : {
     block21 : {
      block20 : {
       block18 : {
        block17 : {
         if (!HEAPU8[$3_1 + 38 | 0]) {
          if (!$20_1) {
           break block17
          }
          if (($14_1 | 0) <= 0) {
           break block18
          }
          HEAP16[$6_1 + 92 >> 1] = 0;
          HEAP8[$6_1 + 70 | 0] = 0;
          HEAP16[$6_1 + 50 >> 1] = 0;
          HEAP16[$6_1 + 52 >> 1] = 0;
          HEAP8[$6_1 + 90 | 0] = 11;
          HEAP16[$6_1 + 72 >> 1] = 0;
          HEAP32[$6_1 + 32 >> 2] = HEAP32[$6_1 + 32 >> 2] + 1;
          HEAP16[$6_1 + 54 >> 1] = HEAPU16[$3_1 + 32 >> 1] + ($12_1 ? 5 : 0);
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
         if (($14_1 | 0) <= 0) {
          break block20
         }
         $9_1 = HEAPF32[$3_1 + 24 >> 2];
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
        $9_1 = Math_fround(-4.599999904632568);
        if (($14_1 | 0) <= 0) {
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
      $9_1 = HEAPF32[$3_1 + 24 >> 2];
      $9_1 = $9_1 != $9_1 ? Math_fround(-6.400000095367432) : $9_1;
      $9_1 = $9_1 < Math_fround(-6.400000095367432) ? $9_1 : Math_fround(-6.400000095367432);
     }
     HEAPF32[$6_1 + 12 >> 2] = $9_1;
    }
    $4_1 = HEAPU8[$3_1 + 39 | 0];
    $3_1 = HEAP32[$6_1 + 24 >> 2] + ($4_1 ? 9 : 5) | 0;
    $3_1 = ($3_1 | 0) > 0 ? $3_1 : 0;
    HEAP32[$6_1 + 24 >> 2] = ($3_1 | 0) >= 100 ? 100 : $3_1;
    $3_1 = HEAP32[$7_1 + 24 >> 2] + ($19_1 & 1 ? 0 : $4_1 ? 13 : 8) | 0;
    $3_1 = ($3_1 | 0) > 0 ? $3_1 : 0;
    HEAP32[$7_1 + 24 >> 2] = ($3_1 | 0) >= 100 ? 100 : $3_1;
    $23($0_1, $1_1, $2_1, $10_1);
    HEAP8[$7_1 + 93 | 0] = 1;
    block22 : {
     if (($18_1 | 0) != -1) {
      break block22
     }
     $9_1 = HEAPF32[$6_1 >> 2];
     if (($13_1 > Math_fround(0.0) ? $9_1 >= Math_fround(1034.0) : $9_1 <= Math_fround(46.0)) ^ 1) {
      break block22
     }
     $2_1 = HEAPU8[$7_1 + 90 | 0];
     if (($2_1 | 0) == 10) {
      break block22
     }
     if (($2_1 | 0) == 25) {
      break block22
     }
     HEAPF32[$7_1 + 8 >> 2] = HEAPF32[$6_1 + 8 >> 2] * Math_fround(-.800000011920929);
    }
    if (!$1_1) {
     $1_1 = $5_1 & 65535;
     HEAP32[$0_1 + 328 >> 2] = HEAP32[$0_1 + 328 >> 2] + Math_imul($10_1, $1_1 >>> 0 >= 8 ? 8 : $1_1);
    }
    block24 : {
     block25 : {
      if (!(!HEAPU8[$0_1 + 342 | 0] & HEAPU8[$0_1 + 343 | 0] != 3)) {
       if (!($12_1 | $17_1)) {
        break block24
       }
       $1_1 = $12_1 ? 1 : 4;
       break block25;
      }
      HEAP8[$0_1 + 342 | 0] = 1;
      $1_1 = 6;
     }
     HEAP8[$7_1 + 78 | 0] = 54;
     HEAP8[$7_1 + 77 | 0] = $1_1;
    }
    $1_1 = $19_1 & 1;
    HEAP8[$0_1 + 352 | 0] = $1_1 ? 10 : $4_1 ? 7 : 2;
    HEAP8[$0_1 + 350 | 0] = ($1_1 ? 7 : $4_1 ? 8 : 5) + ($12_1 ? 3 : 0);
    block27 : {
     block26 : {
      if (!$12_1) {
       if ($1_1) {
        break block26
       }
       if (!$4_1) {
        $10($0_1, 0, $16_1, $8_1, 12);
        $1_1 = 1051277;
        break block27;
       }
       $10($0_1, 1, $16_1, $8_1, 16);
       $11($0_1, 1050971, 9);
       break block8;
      }
      $10($0_1, 6, $16_1, $8_1, 18);
      $11($0_1, $1_1 ? 1051286 : $4_1 ? 1050971 : 1051277, 9);
      $11($0_1, 1051295, 7);
      break block8;
     }
     $10($0_1, 5, $16_1, $8_1, 16);
     $1_1 = 1051286;
    }
    $11($0_1, $1_1, 9);
    break block8;
   }
   block28 : {
    if (!($19_1 & 1)) {
     $1_1 = 0;
     if (!HEAPU8[$3_1 + 39 | 0]) {
      break block28
     }
     $1_1 = ($14_1 | 0) / (($12_1 ? (HEAPU8[$7_1 + 91 | 0] == 1 ? 2 : 9) : 9) | 0) | 0;
     $1_1 = ($1_1 | 0) <= 3 ? 3 : $1_1;
     break block28;
    }
    $1_1 = ($17_1 | 0) / 500 | 0;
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
   $9_1 = Math_fround($13_1 * Math_fround(Math_fround(HEAPF32[$3_1 + 20 >> 2] * Math_fround(.699999988079071)) + Math_fround(1.2000000476837158)));
   HEAPF32[$6_1 + 8 >> 2] = $9_1;
   $1_1 = HEAP32[$6_1 + 24 >> 2] + 4 | 0;
   $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
   HEAP32[$6_1 + 24 >> 2] = ($1_1 | 0) >= 100 ? 100 : $1_1;
   $1_1 = HEAPU8[$6_1 + 69 | 0];
   if ($1_1 >>> 0 <= 1) {
    $1_1 = HEAP32[$6_1 + 28 >> 2] + (16 << (($1_1 | 0) == 1)) | 0;
    $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
    HEAP32[$6_1 + 28 >> 2] = ($1_1 | 0) >= 1e3 ? 1e3 : $1_1;
   }
   $1_1 = HEAP32[$7_1 + 24 >> 2] + 4 | 0;
   $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
   HEAP32[$7_1 + 24 >> 2] = ($1_1 | 0) >= 100 ? 100 : $1_1;
   if ($12_1 >>> 0 <= 1) {
    $1_1 = HEAP32[$7_1 + 28 >> 2] + (10 << (($12_1 | 0) == 1)) | 0;
    $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
    HEAP32[$7_1 + 28 >> 2] = ($1_1 | 0) >= 1e3 ? 1e3 : $1_1;
   }
   block29 : {
    if (($18_1 | 0) != -1) {
     break block29
    }
    if (($13_1 > Math_fround(0.0) ? $15_1 >= Math_fround(1034.0) : $15_1 <= Math_fround(46.0)) ^ 1) {
     break block29
    }
    $1_1 = HEAPU8[$7_1 + 90 | 0];
    if (($1_1 | 0) == 10) {
     break block29
    }
    if (($1_1 | 0) == 25) {
     break block29
    }
    HEAPF32[$7_1 + 8 >> 2] = $9_1 * Math_fround(-.800000011920929);
   }
   HEAP8[$0_1 + 352 | 0] = 2;
   HEAP8[$0_1 + 350 | 0] = HEAPU8[$3_1 + 39 | 0] ? 6 : 4;
   $10($0_1, 2, $16_1, $8_1, 12);
   $11($0_1, 1051302, 5);
  }
  return ($22_1 | 0) != 0;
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
   $115($3_1 + $5_1 | 0, $1_1, $2_1)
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
  $90($0_1, 1052104, 1048576, $4_1 + 16 | 0);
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
   $115(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1)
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
  HEAP32[$5_1 + 12 >> 2] = 4;
  HEAP32[$5_1 + 8 >> 2] = $5_1;
  $90($0_1, 1052104, 1049069, $5_1 + 8 | 0);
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
   $115(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1);
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
  return 0;
 }
 
 function $39($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  if (HEAPU8[1056848] != 1) {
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
      $3_1 = $54(4096, 1);
      if (!$3_1) {
       break block2
      }
      $5_1 = 4;
      $1_1 = 0;
     }
     block5 : {
      switch (HEAPU8[1056848] - 1 | 0) {
      case 1:
       $88(1050120, 125, 1050184);
       wasm2js_trap();
      case 0:
       HEAP8[1056848] = 2;
       $2_1 = HEAP32[264208];
       if ($2_1) {
        $0_1 = HEAP32[264207];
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
       $4(1056824, 4, 356);
       $4(1056836, 1, 1);
       break;
      default:
       break block5;
      };
     }
     HEAP8[1056848] = 1;
     HEAP32[264211] = $6_1;
     HEAP32[264210] = $3_1;
     HEAP32[264209] = $4_1;
     HEAP32[264208] = $7_1;
     HEAP32[264207] = $5_1;
     HEAP32[264206] = $8_1;
     HEAP32[264205] = $1_1;
     break block6;
    }
    $77(1, 4096);
    wasm2js_trap();
   }
  }
  return 1056820;
 }
 
 function $40($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $90($0_1, 1052104, $1_1, $2_1) | 0;
 }
 
 function $41($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0;
  $10_1 = global$0 - 368 | 0;
  global$0 = $10_1;
  $2_1 = $10_1 + 12 | 0;
  $7_1 = (($0_1 >>> 16 & 255) >>> 0) % 11 | 0;
  $4_1 = $0_1 >>> 24 | 0;
  $5_1 = $4_1 >>> 0 >= 3 ? 3 : $4_1;
  $6_1 = $1_1 >>> 8 | 0;
  $17_1 = $1_1 >>> 16 | 0;
  $4_1 = global$0 - 80 | 0;
  global$0 = $4_1;
  $8_1 = (($0_1 >>> 8 & 255) >>> 0) % 11 | 0;
  $9_1 = HEAP32[($8_1 << 2) + 1052464 >> 2];
  $11_1 = (($0_1 & 255) >>> 0) % 11 | 0;
  $13_1 = HEAP32[($11_1 << 2) + 1052464 >> 2];
  block3 : {
   block2 : {
    block1 : {
     block : {
      $14_1 = $54(288, 4);
      if ($14_1) {
       $15_1 = $54(288, 4);
       if (!$15_1) {
        break block
       }
       $3_1 = 1;
       $12_1 = ($5_1 & 255) == 3;
       if (!$12_1) {
        $16_1 = 7;
        $3_1 = $54(7, 1);
        if (!$3_1) {
         break block1
        }
        $0_1 = HEAPU8[1050928] | HEAPU8[1050929] << 8 | (HEAPU8[1050930] << 16 | HEAPU8[1050931] << 24);
        HEAP8[$3_1 + 3 | 0] = $0_1;
        HEAP8[$3_1 + 4 | 0] = $0_1 >>> 8;
        HEAP8[$3_1 + 5 | 0] = $0_1 >>> 16;
        HEAP8[$3_1 + 6 | 0] = $0_1 >>> 24;
        $0_1 = HEAPU8[1050925] | HEAPU8[1050926] << 8 | (HEAPU8[1050927] << 16 | HEAPU8[1050928] << 24);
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
       $4_1 = $54(128, 4);
       if (!$4_1) {
        break block2
       }
       $1_1 = $1_1 & 255;
       $1_1 = $1_1 >>> 0 >= 2 ? 2 : $1_1;
       $6_1 = $6_1 & 255;
       $6_1 = ($1_1 << 1) + (($6_1 >>> 0 >= 16 ? 16 : $6_1) >>> 1 | 0) | 0;
       HEAP8[$2_1 + 347 | 0] = $6_1 >>> 0 >= 8 ? 8 : $6_1;
       HEAP8[$2_1 + 346 | 0] = $1_1;
       HEAP8[$2_1 + 345 | 0] = $7_1;
       HEAP8[$2_1 + 343 | 0] = $5_1;
       HEAP8[$2_1 + 348 | 0] = 0;
       HEAP8[$2_1 + 338 | 0] = 0;
       HEAP8[$2_1 + 341 | 0] = 0;
       HEAP32[$2_1 + 140 >> 2] = $13_1;
       HEAP32[$2_1 + 136 >> 2] = $13_1;
       HEAP32[$2_1 + 128 >> 2] = 0;
       HEAP32[$2_1 + 132 >> 2] = 0;
       HEAP32[$2_1 + 120 >> 2] = 1137836032;
       HEAP32[$2_1 + 124 >> 2] = 1133772800;
       $116($2_1 + 144 | 0, 0, 44);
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
       $116($2_1 + 244 | 0, 0, 44);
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
       HEAP8[$2_1 + 344 | 0] = $12_1;
       HEAP32[$2_1 + 20 >> 2] = 0;
       HEAP32[$2_1 + 16 >> 2] = $15_1;
       HEAP32[$2_1 + 8 >> 2] = 0;
       HEAP32[$2_1 + 12 >> 2] = 24;
       HEAP32[$2_1 + 4 >> 2] = $14_1;
       HEAP32[$2_1 >> 2] = 8;
       HEAP8[$2_1 + 349 | 0] = 1;
       HEAP16[$2_1 + 336 >> 1] = $12_1 ? 0 : 112;
       HEAP8[$2_1 + 342 | 0] = 0;
       HEAP32[$2_1 + 320 >> 2] = 5940;
       HEAP32[$2_1 + 324 >> 2] = 0;
       HEAP16[$2_1 + 350 >> 1] = 0;
       HEAP16[$2_1 + 352 >> 1] = 0;
       HEAP8[$2_1 + 354 | 0] = 0;
       HEAP8[$2_1 + 355 | 0] = 255;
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
      $77(4, 288);
      wasm2js_trap();
     }
     $77(4, 288);
     wasm2js_trap();
    }
    $77(1, 7);
    wasm2js_trap();
   }
   $77(4, 128);
   wasm2js_trap();
  }
  $3_1 = 0;
  $0_1 = 0;
  block6 : {
   $4_1 = FUNCTION_TABLE[HEAP32[262595]](0) | 0;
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
       $115(($1_1 + $3_1 | 0) - 356 | 0, $2_1, 356);
       break block5;
      }
      $3_1 = HEAP32[$7_1 >> 2];
      if (($3_1 | 0) == ($5_1 | 0)) {
       $0_1 = global$0 - 16 | 0;
       global$0 = $0_1;
       $7($0_1 + 8 | 0, $7_1, $3_1, 1, 4, 356);
       $1_1 = HEAP32[$0_1 + 8 >> 2];
       if (($1_1 | 0) != -1) {
        $77($1_1, HEAP32[$0_1 + 12 >> 2]);
        wasm2js_trap();
       }
       global$0 = $0_1 + 16 | 0;
       $1_1 = HEAP32[$4_1 + 8 >> 2];
      }
      $115(Math_imul($5_1, 356) + $1_1 | 0, $2_1, 356);
      $0_1 = $5_1 + 1 | 0;
      HEAP32[$4_1 + 12 >> 2] = $0_1;
     }
     HEAP32[$4_1 >> 2] = HEAP32[$4_1 >> 2] + 1;
     break block6;
    }
    $101(1050300);
    wasm2js_trap();
   }
   $0($2_1);
   $61();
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
    $0_1 = FUNCTION_TABLE[HEAP32[262595]](0) | 0;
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
     $101(1050204);
     wasm2js_trap();
    }
    $61();
    wasm2js_trap();
   }
  }
  global$0 = $2_1 + 16 | 0;
 }
 
 function $43() {
  var $0_1 = 0;
  block : {
   $0_1 = FUNCTION_TABLE[HEAP32[262595]](0) | 0;
   if ($0_1) {
    if (HEAPU32[$0_1 >> 2] < 2147483647) {
     break block
    }
    $103(1050220);
    wasm2js_trap();
   }
   $61();
   wasm2js_trap();
  }
  return HEAP32[$0_1 + 20 >> 2];
 }
 
 function $44($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  $6_1 = global$0 - 16 | 0;
  global$0 = $6_1;
  HEAP32[$6_1 + 12 >> 2] = $0_1;
  if ($0_1) {
   block1 : {
    $1_1 = $6_1 + 12 | 0;
    $0_1 = 0;
    $3_1 = global$0 - 32 | 0;
    global$0 = $3_1;
    $4_1 = FUNCTION_TABLE[HEAP32[262595]](0) | 0;
    if ($4_1) {
     if (!HEAP32[$4_1 >> 2]) {
      HEAP32[$4_1 >> 2] = -1;
      $1_1 = HEAP32[$1_1 >> 2];
      $2_1 = $1_1 - 1 | 0;
      block : {
       if ($2_1 >>> 0 >= HEAPU32[$4_1 + 12 >> 2]) {
        break block
       }
       $5_1 = Math_imul($2_1, 356);
       $2_1 = HEAP32[$4_1 + 8 >> 2];
       $7_1 = $5_1 + $2_1 | 0;
       if (HEAP32[$7_1 >> 2] == -1) {
        break block
       }
       HEAP8[$7_1 + 341 | 0] = 1;
       HEAP32[$3_1 + 24 >> 2] = 0;
       HEAP32[$3_1 + 28 >> 2] = 0;
       HEAP32[$3_1 + 16 >> 2] = 1e3;
       HEAP32[$3_1 + 20 >> 2] = 500;
       $7_1 = $2_1 + Math_imul($1_1, 356) | 0;
       $0_1 = $3_1 + 16 | 0;
       $1_1 = -208;
       while (1) {
        $5_1 = $1_1 + $7_1 | 0;
        $2_1 = HEAP32[$5_1 >> 2];
        $8_1 = $5_1;
        $5_1 = HEAP32[$0_1 >> 2];
        HEAP32[$8_1 >> 2] = ($2_1 | 0) < ($5_1 | 0) ? $5_1 : $2_1;
        $0_1 = $0_1 + 4 | 0;
        $1_1 = $1_1 + 100 | 0;
        if (($1_1 | 0) != -8) {
         continue
        }
        break;
       };
       $0_1 = HEAP32[$4_1 >> 2] + 1 | 0;
      }
      HEAP32[$4_1 >> 2] = $0_1;
      global$0 = $3_1 + 32 | 0;
      break block1;
     }
     $101(1050236);
     wasm2js_trap();
    }
    $61();
    wasm2js_trap();
   }
  }
  global$0 = $6_1 + 16 | 0;
 }
 
 function $45($0_1, $1_1) {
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
    $0_1 = FUNCTION_TABLE[HEAP32[262595]](0) | 0;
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
       HEAP8[$2_1 + 348 | 0] = $1_1 >>> 0 >= 4 ? 4 : $1_1;
       $1_1 = HEAP32[$0_1 >> 2] + 1 | 0;
      }
      HEAP32[$0_1 >> 2] = $1_1;
      break block1;
     }
     $101(1050268);
     wasm2js_trap();
    }
    $61();
    wasm2js_trap();
   }
  }
  global$0 = $3_1 + 16 | 0;
 }
 
 function $46($0_1, $1_1) {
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
    $3_1 = FUNCTION_TABLE[HEAP32[262595]](0) | 0;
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
      $101(1050316);
      wasm2js_trap();
     }
     HEAP32[$2_1 + 8 >> 2] = 1;
     HEAP32[$2_1 + 12 >> 2] = $5_1;
     HEAP32[$2_1 + 24 >> 2] = $2_1 + 12;
     HEAP32[$2_1 + 28 >> 2] = 2;
     HEAP32[$2_1 + 16 >> 2] = $2_1 + 8;
     HEAP32[$2_1 + 20 >> 2] = 2;
     $88(1048797, $2_1 + 16 | 0, 1050332);
     wasm2js_trap();
    }
    $61();
    wasm2js_trap();
   }
  }
  global$0 = $4_1 + 16 | 0;
 }
 
 function $47($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 >> 2] = $0_1;
  block : {
   if (!$0_1) {
    $0_1 = $3(1050200, 2);
    break block;
   }
   $4_1 = $2_1 + 4 | 0;
   $3_1 = global$0 - 16 | 0;
   global$0 = $3_1;
   block4 : {
    $0_1 = FUNCTION_TABLE[HEAP32[262595]](0) | 0;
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
        $1_1 = $54(2, 1);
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
      $103(1050252);
      wasm2js_trap();
     }
     $77(1, 2);
     wasm2js_trap();
    }
    $61();
    wasm2js_trap();
   }
   $0_1 = $3(HEAP32[$2_1 + 8 >> 2], HEAP32[$2_1 + 12 >> 2]);
   $4($4_1, 1, 1);
  }
  global$0 = $2_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $48($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = Math_fround(0), $19_1 = 0, $20_1 = Math_fround(0), $21_1 = 0, $22_1 = 0, $23_1 = 0, $24_1 = 0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28_1 = 0, $29_1 = Math_fround(0), $30_1 = 0, $31_1 = 0, $32_1 = 0, $33_1 = 0, $34_1 = 0, $35_1 = 0, $36_1 = 0, $37_1 = 0, $38_1 = 0, $39_1 = 0, $40_1 = 0, $41_1 = 0, $42_1 = Math_fround(0), $43_1 = 0, $44_1 = 0, $45_1 = 0, $46_1 = 0, $47_1 = 0, $48_1 = 0, $49_1 = 0, $50_1 = Math_fround(0), $51_1 = 0, $52_1 = 0, $53_1 = 0, $54_1 = 0, $55_1 = 0, $56_1 = 0, $57_1 = 0, $58_1 = 0, $59_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $24_1 = global$0 - 48 | 0;
  global$0 = $24_1;
  HEAP32[$24_1 + 8 >> 2] = $1_1;
  HEAP32[$24_1 + 4 >> 2] = $0_1;
  HEAP32[$24_1 + 12 >> 2] = $2_1;
  block : {
   if (!$0_1) {
    $0_1 = $3(1050200, 2);
    break block;
   }
   HEAP32[$24_1 + 40 >> 2] = $24_1 + 12;
   HEAP32[$24_1 + 36 >> 2] = $24_1 + 8;
   HEAP32[$24_1 + 32 >> 2] = $24_1 + 47;
   HEAP32[$24_1 + 28 >> 2] = $24_1 + 4;
   $47_1 = $24_1 + 16 | 0;
   $0_1 = $24_1 + 28 | 0;
   $33_1 = global$0 - 16 | 0;
   global$0 = $33_1;
   block213 : {
    block1 : {
     $32_1 = FUNCTION_TABLE[HEAP32[262595]](0) | 0;
     if (!$32_1) {
      break block1
     }
     block3 : {
      if (!HEAP32[$32_1 >> 2]) {
       HEAP32[$32_1 >> 2] = -1;
       block4 : {
        block2 : {
         $1_1 = HEAP32[HEAP32[$0_1 >> 2] >> 2] - 1 | 0;
         if ($1_1 >>> 0 < HEAPU32[$32_1 + 12 >> 2]) {
          $3_1 = HEAP32[$32_1 + 8 >> 2] + Math_imul($1_1, 356) | 0;
          if (HEAP32[$3_1 >> 2] != -1) {
           break block2
          }
         }
         $0_1 = 2;
         $1_1 = $54(2, 1);
         if (!$1_1) {
          break block3
         }
         HEAP8[$1_1 | 0] = 123;
         HEAP8[$1_1 + 1 | 0] = 125;
         HEAP32[$32_1 >> 2] = HEAP32[$32_1 >> 2] + 1;
         HEAP32[$33_1 + 12 >> 2] = 2;
         HEAP32[$33_1 + 8 >> 2] = $1_1;
         break block4;
        }
        $11_1 = HEAP32[HEAP32[$0_1 + 8 >> 2] >> 2];
        $6_1 = ($11_1 | 0) != -1;
        $16_1 = HEAP32[HEAP32[$0_1 + 12 >> 2] >> 2];
        $13_1 = ($16_1 | 0) != -1;
        $2_1 = global$0 - 416 | 0;
        global$0 = $2_1;
        HEAP32[$3_1 + 44 >> 2] = 0;
        HEAP32[$3_1 + 324 >> 2] = HEAP32[$3_1 + 324 >> 2] + 1;
        $0_1 = HEAPU8[$3_1 + 352 | 0];
        HEAP8[$3_1 + 352 | 0] = $0_1 - (($0_1 | 0) != 0);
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
        $5_1 = $3_1 + 12 | 0;
        $1_1 = HEAP32[$5_1 + 8 >> 2];
        if ($1_1) {
         block5 : {
          $23_1 = HEAP32[$5_1 + 4 >> 2];
          $4_1 = $23_1 + 21 | 0;
          while (1) {
           if (!HEAPU8[$4_1 - 12 | 0]) {
            if ($1_1 >>> 0 > $0_1 + 1 >>> 0) {
             $7_1 = $1_1 + ($0_1 ^ -1) | 0;
             while (1) {
              if (HEAPU8[$4_1 | 0]) {
               $1_1 = $23_1 + Math_imul($0_1, 12) | 0;
               $10_1 = $4_1 - 9 | 0;
               HEAP32[$1_1 + 8 >> 2] = HEAP32[$10_1 + 8 >> 2];
               $14_1 = HEAP32[$10_1 + 4 >> 2];
               HEAP32[$1_1 >> 2] = HEAP32[$10_1 >> 2];
               HEAP32[$1_1 + 4 >> 2] = $14_1;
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
            HEAP32[$5_1 + 8 >> 2] = $0_1;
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
        $5_1 = $2_1 + 8 | 0;
        $23_1 = $2_1 + 16 | 4;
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
        HEAP32[$2_1 + 12 >> 2] = $16_1;
        HEAP32[$2_1 + 8 >> 2] = $13_1;
        HEAP32[$2_1 + 4 >> 2] = $11_1;
        HEAP32[$2_1 >> 2] = $6_1;
        $11_1 = 0;
        $0_1 = $2_1;
        $7_1 = 1;
        while (1) {
         if (HEAP32[$0_1 >> 2] == 1) {
          $8($3_1, $11_1, HEAP32[$0_1 + 4 >> 2])
         }
         $11_1 = 1;
         $1_1 = $7_1 & 1;
         $7_1 = 0;
         $0_1 = $5_1;
         if ($1_1) {
          continue
         }
         break;
        };
        block212 : {
         block211 : {
          block10 : {
           block11 : {
            block14 : {
             block8 : {
              block6 : {
               $0_1 = HEAPU8[$3_1 + 353 | 0];
               if (!$0_1) {
                block12 : {
                 block7 : {
                  block9 : {
                   $0_1 = HEAPU8[$3_1 + 350 | 0];
                   if (!$0_1) {
                    $25_1 = $3_1 + 120 | 0;
                    switch (HEAPU8[$3_1 + 344 | 0] - 1 | 0) {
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
                   HEAP8[$3_1 + 350 | 0] = $0_1 - 1;
                   break block10;
                  }
                  $0_1 = HEAPU16[$3_1 + 336 >> 1];
                  $1_1 = HEAPU8[$3_1 + 349 | 0];
                  if (($1_1 | 0) != 1) {
                   break block11
                  }
                  if (($0_1 & 65535) == ((($1_1 | 0) == 1 ? 111 : 95) | 0)) {
                   break block12
                  }
                  break block11;
                 }
                 $0_1 = HEAPU8[$3_1 + 351 | 0];
                 block13 : {
                  if ($0_1) {
                   $0_1 = $0_1 - 1 | 0;
                   HEAP8[$3_1 + 351 | 0] = $0_1;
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
                 $10_1 = 1;
                 while (1) {
                  $0_1 = $25_1 + Math_imul($7_1, 100) | 0;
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
                  $0_1 = $10_1 & 1;
                  $10_1 = 0;
                  if ($0_1) {
                   continue
                  }
                  break;
                 };
                 break block14;
                }
                $11($3_1, 1050748, 10);
                $0_1 = HEAPU16[$3_1 + 336 >> 1];
                break block11;
               }
               HEAP8[$3_1 + 353 | 0] = $0_1 - 1;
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
              $10_1 = $2_1 + 16 | 0;
              $0_1 = $2_1;
              while (1) {
               block16 : {
                if (HEAP32[$0_1 >> 2] == 1) {
                 $0_1 = HEAP32[$0_1 + 4 >> 2];
                 break block16;
                }
                block51 : {
                 block43 : {
                  block21 : {
                   block40 : {
                    block45 : {
                     block56 : {
                      block47 : {
                       block46 : {
                        block55 : {
                         block22 : {
                          block20 : {
                           block17 : {
                            $0_1 = HEAPU8[$3_1 + 343 | 0];
                            if (($0_1 | 0) == 3) {
                             $1_1 = HEAPU8[$3_1 + 348 | 0];
                             if (($1_1 | 0) != 4) {
                              break block17
                             }
                            }
                            block18 : {
                             if (HEAPU8[$3_1 + 338 | 0] == 1) {
                              HEAP8[$2_1 + 216 | 0] = HEAPU8[$3_1 + 339 | 0];
                              HEAP8[$2_1 + 116 | 0] = HEAPU8[$3_1 + 340 | 0];
                              $16_1 = HEAPU8[$4_1 | 0];
                              break block18;
                             }
                             $1_1 = 0;
                             block19 : {
                              if ($0_1) {
                               break block19
                              }
                              if (HEAP8[$3_1 + 341 | 0] & 1) {
                               break block19
                              }
                              $0_1 = HEAPU8[(Math_imul($7_1, 100) + $3_1 | 0) + 211 | 0] - 5 & 255;
                              if ($0_1 >>> 0 > 5) {
                               break block19
                              }
                              $1_1 = HEAP32[($0_1 << 2) + 1052352 >> 2];
                             }
                             $0_1 = HEAPU8[$3_1 + 347 | 0] + $1_1 | 0;
                             $16_1 = $0_1 >>> 0 >= 8 ? 8 : $0_1;
                            }
                            $17_1 = $7_1 ^ 1;
                            HEAP32[$2_1 + 112 >> 2] = $17_1;
                            $1_1 = $25_1 + Math_imul($7_1, 100) | 0;
                            $21_1 = HEAP32[$1_1 + 44 >> 2];
                            $26_1 = HEAPU8[$1_1 + 97 | 0];
                            $22_1 = HEAP32[$1_1 + 36 >> 2];
                            $27_1 = HEAP32[$1_1 + 40 >> 2];
                            $28_1 = HEAP32[$1_1 + 64 >> 2];
                            $43_1 = HEAP32[$1_1 + 56 >> 2];
                            $19_1 = HEAPU16[$1_1 + 60 >> 1];
                            $48_1 = HEAPU16[$1_1 + 62 >> 1];
                            $49_1 = HEAPU16[$1_1 + 54 >> 1];
                            $14_1 = HEAPU8[$1_1 + 95 | 0] | HEAPU8[$1_1 + 96 | 0] << 8;
                            $0_1 = HEAPU8[$1_1 + 71 | 0] | HEAPU8[$1_1 + 72 | 0] << 8 | (HEAPU8[$1_1 + 73 | 0] << 16 | HEAPU8[$1_1 + 74 | 0] << 24);
                            $6_1 = HEAPU8[$1_1 + 75 | 0] | HEAPU8[$1_1 + 76 | 0] << 8 | (HEAPU8[$1_1 + 77 | 0] << 16 | HEAPU8[$1_1 + 78 | 0] << 24);
                            $30_1 = HEAPU8[$1_1 + 94 | 0];
                            $38_1 = HEAPU8[$1_1 + 93 | 0];
                            $39_1 = HEAPU8[$1_1 + 92 | 0];
                            $44_1 = HEAPU8[$1_1 + 70 | 0];
                            $15_1 = HEAP32[$1_1 + 32 >> 2];
                            $12_1 = HEAPU16[$1_1 + 50 >> 1] | HEAPU16[$1_1 + 52 >> 1] << 16;
                            $31_1 = HEAPU16[$1_1 + 48 >> 1];
                            $4_1 = HEAPU8[$1_1 + 90 | 0];
                            $40_1 = HEAP32[$1_1 + 16 >> 2];
                            $45_1 = HEAP32[$1_1 + 20 >> 2];
                            $46_1 = HEAP32[$1_1 + 24 >> 2];
                            $51_1 = HEAP32[$1_1 + 28 >> 2];
                            $52_1 = HEAPU16[$1_1 + 68 >> 1];
                            $9_1 = HEAPF32[$1_1 >> 2];
                            $18_1 = HEAPF32[$1_1 + 4 >> 2];
                            $8_1 = HEAPF32[$1_1 + 8 >> 2];
                            $20_1 = HEAPF32[$1_1 + 12 >> 2];
                            $41_1 = HEAPU8[$1_1 + 91 | 0];
                            $13_1 = HEAPU8[$1_1 + 82 | 0] | HEAPU8[$1_1 + 83 | 0] << 8 | (HEAPU8[$1_1 + 84 | 0] << 16 | HEAPU8[$1_1 + 85 | 0] << 24);
                            HEAP8[$37_1 + 3 | 0] = $13_1;
                            HEAP8[$37_1 + 4 | 0] = $13_1 >>> 8;
                            HEAP8[$37_1 + 5 | 0] = $13_1 >>> 16;
                            HEAP8[$37_1 + 6 | 0] = $13_1 >>> 24;
                            $13_1 = HEAPU8[$1_1 + 79 | 0] | HEAPU8[$1_1 + 80 | 0] << 8 | (HEAPU8[$1_1 + 81 | 0] << 16 | HEAPU8[$1_1 + 82 | 0] << 24);
                            HEAP8[$37_1 | 0] = $13_1;
                            HEAP8[$37_1 + 1 | 0] = $13_1 >>> 8;
                            HEAP8[$37_1 + 2 | 0] = $13_1 >>> 16;
                            HEAP8[$37_1 + 3 | 0] = $13_1 >>> 24;
                            HEAP8[$2_1 + 207 | 0] = $41_1;
                            HEAPF32[$2_1 + 128 >> 2] = $20_1;
                            HEAPF32[$2_1 + 124 >> 2] = $8_1;
                            HEAPF32[$2_1 + 120 >> 2] = $18_1;
                            HEAPF32[$2_1 + 116 >> 2] = $9_1;
                            HEAP16[$2_1 + 184 >> 1] = $52_1;
                            HEAP32[$2_1 + 140 >> 2] = $46_1;
                            HEAP32[$2_1 + 144 >> 2] = $51_1;
                            HEAP32[$2_1 + 132 >> 2] = $40_1;
                            HEAP32[$2_1 + 136 >> 2] = $45_1;
                            HEAP8[$2_1 + 206 | 0] = $4_1;
                            HEAP16[$2_1 + 164 >> 1] = $31_1;
                            HEAP16[$2_1 + 166 >> 1] = $12_1;
                            HEAP16[$2_1 + 168 >> 1] = $12_1 >>> 16;
                            HEAP32[$2_1 + 148 >> 2] = $15_1;
                            HEAP8[$2_1 + 186 | 0] = $44_1;
                            HEAP8[$2_1 + 208 | 0] = $39_1;
                            HEAP8[$2_1 + 209 | 0] = $38_1;
                            $1_1 = HEAPU16[$1_1 + 86 >> 1] | HEAPU16[$1_1 + 88 >> 1] << 16;
                            HEAP8[$2_1 + 210 | 0] = $30_1;
                            HEAP8[$2_1 + 187 | 0] = $0_1;
                            HEAP8[$2_1 + 188 | 0] = $0_1 >>> 8;
                            HEAP8[$2_1 + 189 | 0] = $0_1 >>> 16;
                            HEAP8[$2_1 + 190 | 0] = $0_1 >>> 24;
                            HEAP8[$2_1 + 191 | 0] = $6_1;
                            HEAP8[$2_1 + 192 | 0] = $6_1 >>> 8;
                            HEAP8[$2_1 + 193 | 0] = $6_1 >>> 16;
                            HEAP8[$2_1 + 194 | 0] = $6_1 >>> 24;
                            HEAP8[$2_1 + 211 | 0] = $14_1;
                            HEAP8[$2_1 + 212 | 0] = $14_1 >>> 8;
                            HEAP16[$2_1 + 170 >> 1] = $49_1;
                            HEAP16[$2_1 + 178 >> 1] = $48_1;
                            HEAP16[$2_1 + 176 >> 1] = $19_1;
                            HEAP32[$2_1 + 172 >> 2] = $43_1;
                            HEAP32[$2_1 + 180 >> 2] = $28_1;
                            HEAP32[$2_1 + 152 >> 2] = $22_1;
                            HEAP32[$2_1 + 156 >> 2] = $27_1;
                            HEAP8[$2_1 + 213 | 0] = $26_1;
                            HEAP32[$2_1 + 160 >> 2] = $21_1;
                            HEAP16[$2_1 + 202 >> 1] = $1_1;
                            HEAP16[$2_1 + 204 >> 1] = $1_1 >>> 16;
                            $0_1 = $25_1 + Math_imul($17_1, 100) | 0;
                            $28_1 = HEAP32[$0_1 + 40 >> 2];
                            $44_1 = HEAP32[$0_1 + 44 >> 2];
                            $1_1 = HEAPU8[$0_1 + 75 | 0] | HEAPU8[$0_1 + 76 | 0] << 8 | (HEAPU8[$0_1 + 77 | 0] << 16 | HEAPU8[$0_1 + 78 | 0] << 24);
                            $31_1 = HEAPU16[$0_1 + 66 >> 1];
                            $40_1 = HEAP32[$0_1 + 36 >> 2];
                            $13_1 = HEAPU16[$0_1 + 58 >> 1] | HEAPU16[$0_1 + 60 >> 1] << 16;
                            $14_1 = HEAPU16[$0_1 + 62 >> 1] | HEAPU16[$0_1 + 64 >> 1] << 16;
                            $45_1 = HEAPU16[$0_1 + 56 >> 1];
                            $17_1 = HEAPU8[$0_1 + 73 | 0] | HEAPU8[$0_1 + 74 | 0] << 8;
                            $46_1 = HEAPU8[$0_1 + 72 | 0];
                            $21_1 = HEAPU16[$0_1 + 94 >> 1] | HEAPU16[$0_1 + 96 >> 1] << 16;
                            $43_1 = HEAPU16[$0_1 + 54 >> 1];
                            $26_1 = HEAP32[$0_1 + 32 >> 2];
                            $51_1 = HEAPU16[$0_1 + 70 >> 1];
                            $52_1 = HEAPU8[$0_1 + 92 | 0];
                            $48_1 = HEAPU8[$0_1 + 93 | 0];
                            $49_1 = HEAPU16[$0_1 + 52 >> 1];
                            $22_1 = HEAPU16[$0_1 + 50 >> 1];
                            $54_1 = HEAPU16[$0_1 + 48 >> 1];
                            $12_1 = HEAPU8[$0_1 + 90 | 0];
                            $55_1 = HEAP32[$0_1 + 16 >> 2];
                            $56_1 = HEAP32[$0_1 + 20 >> 2];
                            $57_1 = HEAP32[$0_1 + 24 >> 2];
                            $58_1 = HEAP32[$0_1 + 28 >> 2];
                            $38_1 = HEAPU8[$0_1 + 69 | 0];
                            $29_1 = HEAPF32[$0_1 >> 2];
                            $50_1 = HEAPF32[$0_1 + 4 >> 2];
                            $42_1 = HEAPF32[$0_1 + 8 >> 2];
                            $8_1 = HEAPF32[$0_1 + 12 >> 2];
                            $59_1 = HEAPU8[$0_1 + 68 | 0];
                            $27_1 = HEAPU8[$0_1 + 91 | 0];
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
                            HEAP8[$2_1 + 307 | 0] = $27_1;
                            HEAP8[$2_1 + 284 | 0] = $59_1;
                            HEAPF32[$2_1 + 228 >> 2] = $8_1;
                            HEAPF32[$2_1 + 224 >> 2] = $42_1;
                            HEAPF32[$2_1 + 220 >> 2] = $50_1;
                            HEAPF32[$2_1 + 216 >> 2] = $29_1;
                            HEAP8[$2_1 + 285 | 0] = $38_1;
                            HEAP32[$2_1 + 240 >> 2] = $57_1;
                            HEAP32[$2_1 + 244 >> 2] = $58_1;
                            HEAP32[$2_1 + 232 >> 2] = $55_1;
                            HEAP32[$2_1 + 236 >> 2] = $56_1;
                            HEAP8[$2_1 + 306 | 0] = $12_1;
                            HEAP16[$2_1 + 264 >> 1] = $54_1;
                            HEAP16[$2_1 + 266 >> 1] = $22_1;
                            HEAP16[$2_1 + 268 >> 1] = $49_1;
                            $0_1 = HEAPU16[$0_1 + 86 >> 1] | HEAPU16[$0_1 + 88 >> 1] << 16;
                            HEAP8[$2_1 + 309 | 0] = $48_1;
                            HEAP8[$2_1 + 308 | 0] = $52_1;
                            HEAP16[$2_1 + 286 >> 1] = $51_1;
                            HEAP32[$2_1 + 248 >> 2] = $26_1;
                            HEAP16[$2_1 + 270 >> 1] = $43_1;
                            HEAP16[$2_1 + 310 >> 1] = $21_1;
                            HEAP16[$2_1 + 312 >> 1] = $21_1 >>> 16;
                            HEAP8[$2_1 + 288 | 0] = $46_1;
                            HEAP8[$2_1 + 289 | 0] = $17_1;
                            HEAP8[$2_1 + 290 | 0] = $17_1 >>> 8;
                            HEAP16[$2_1 + 272 >> 1] = $45_1;
                            HEAP16[$2_1 + 274 >> 1] = $13_1;
                            HEAP16[$2_1 + 276 >> 1] = $13_1 >>> 16;
                            HEAP16[$2_1 + 278 >> 1] = $14_1;
                            HEAP16[$2_1 + 280 >> 1] = $14_1 >>> 16;
                            HEAP32[$2_1 + 252 >> 2] = $40_1;
                            HEAP16[$2_1 + 282 >> 1] = $31_1;
                            HEAP8[$2_1 + 291 | 0] = $1_1;
                            HEAP8[$2_1 + 292 | 0] = $1_1 >>> 8;
                            HEAP8[$2_1 + 293 | 0] = $1_1 >>> 16;
                            HEAP8[$2_1 + 294 | 0] = $1_1 >>> 24;
                            HEAP32[$2_1 + 256 >> 2] = $28_1;
                            HEAP32[$2_1 + 260 >> 2] = $44_1;
                            HEAP16[$2_1 + 302 >> 1] = $0_1;
                            HEAP16[$2_1 + 304 >> 1] = $0_1 >>> 16;
                            $21_1 = Math_imul($7_1, 36) + $53_1 | 0;
                            $115($2_1 + 316 | 0, $21_1, 36);
                            $0_1 = HEAP32[$3_1 + 332 >> 2];
                            $0_1 = $0_1 << 13 ^ $0_1;
                            $0_1 = $0_1 >>> 17 ^ $0_1;
                            $0_1 = $0_1 << 5 ^ $0_1;
                            $1_1 = $0_1 << 13 ^ $0_1;
                            $1_1 = $1_1 >>> 17 ^ $1_1;
                            $1_1 = $1_1 << 5 ^ $1_1;
                            HEAP32[$3_1 + 332 >> 2] = $1_1;
                            $28_1 = HEAPU16[$2_1 + 344 >> 1];
                            HEAP16[$2_1 + 344 >> 1] = $28_1 - (($28_1 | 0) != 0);
                            $6_1 = HEAPU16[$2_1 + 348 >> 1];
                            $13_1 = $6_1 - (($6_1 | 0) != 0) | 0;
                            HEAP16[$2_1 + 348 >> 1] = $13_1;
                            $6_1 = HEAPU16[$2_1 + 346 >> 1];
                            $44_1 = $6_1 - (($6_1 | 0) != 0) | 0;
                            HEAP16[$2_1 + 346 >> 1] = $44_1;
                            $14_1 = ($1_1 >>> 8 >>> 0) % 100 | 0;
                            $17_1 = ($0_1 >>> 8 >>> 0) % 100 | 0;
                            if (($4_1 | 0) != 21) {
                             $9_1 = Math_fround($29_1 - $9_1);
                             $1_1 = $9_1 >= Math_fround(0.0);
                             $6_1 = $1_1 ? 1 : 2;
                             if ($4_1 >>> 0 >= 4) {
                              if (($4_1 | 0) == 5) {
                               break block20
                              }
                              $0_1 = 0;
                              if (!($39_1 & 1)) {
                               break block21
                              }
                              if (($15_1 | 0) == HEAP32[$2_1 + 340 >> 2]) {
                               break block21
                              }
                              HEAP32[$2_1 + 340 >> 2] = $15_1;
                              if ($16_1 >>> 0 > 8) {
                               break block22
                              }
                              if ($17_1 >>> 0 >= HEAPU32[($16_1 << 2) + 1050384 >> 2]) {
                               break block21
                              }
                              $1_1 = 0;
                              $0_1 = $2_1 + 116 | 0;
                              $4_1 = HEAPU8[$0_1 + 93 | 0];
                              block35 : {
                               block36 : {
                                block37 : {
                                 block23 : {
                                  block27 : {
                                   block29 : {
                                    block26 : {
                                     block28 : {
                                      if (HEAP32[$0_1 + 24 >> 2] <= 99) {
                                       block24 : {
                                        block25 : {
                                         $6_1 = HEAPU8[$0_1 + 90 | 0];
                                         switch ($6_1 - 7 | 0) {
                                         case 0:
                                          break block23;
                                         case 1:
                                          break block24;
                                         default:
                                          break block25;
                                         };
                                        }
                                        switch ($6_1 - 15 | 0) {
                                        case 0:
                                         break block26;
                                        case 2:
                                         break block28;
                                        default:
                                         break block27;
                                        };
                                       }
                                       if (HEAPU16[$0_1 + 62 >> 1]) {
                                        break block27
                                       }
                                       if (!(($4_1 | $14_1 >>> 0 < 40) & 1)) {
                                        break block27
                                       }
                                       break block29;
                                      }
                                      block33 : {
                                       block32 : {
                                        block34 : {
                                         block30 : {
                                          if (!($4_1 & 1)) {
                                           block31 : {
                                            $4_1 = HEAPU8[$0_1 + 90 | 0];
                                            switch ($4_1 - 7 | 0) {
                                            case 0:
                                             break block23;
                                            case 1:
                                             break block30;
                                            default:
                                             break block31;
                                            };
                                           }
                                           switch ($4_1 - 15 | 0) {
                                           case 0:
                                            break block26;
                                           case 2:
                                            break block28;
                                           default:
                                            break block27;
                                           };
                                          }
                                          $4_1 = HEAPU8[$0_1 + 90 | 0];
                                          if (($4_1 | 0) != 15 & $14_1 >>> 0 < ($16_1 << 3) + 25 >>> 0) {
                                           break block32
                                          }
                                          switch ($4_1 - 7 | 0) {
                                          case 0:
                                           break block23;
                                          case 1:
                                           break block33;
                                          default:
                                           break block34;
                                          };
                                         }
                                         if (HEAPU16[$0_1 + 62 >> 1]) {
                                          break block27
                                         }
                                         if ($14_1 >>> 0 < 40) {
                                          break block29
                                         }
                                         break block27;
                                        }
                                        switch ($4_1 - 15 | 0) {
                                        case 0:
                                         break block26;
                                        case 2:
                                         break block28;
                                        default:
                                         break block27;
                                        };
                                       }
                                       $0_1 = HEAPU8[$0_1 + 69 | 0] > 1 ? 264 : 256;
                                       break block35;
                                      }
                                      if (!HEAPU16[$0_1 + 62 >> 1]) {
                                       break block29
                                      }
                                      break block27;
                                     }
                                     $0_1 = 32;
                                     break block35;
                                    }
                                    if ($14_1 >>> 0 > 44) {
                                     break block36
                                    }
                                    if (HEAPU8[$0_1 + 71 | 0] < 2) {
                                     break block37
                                    }
                                    break block36;
                                   }
                                   $0_1 = HEAPU8[$0_1 + 91 | 0];
                                   block38 : {
                                    if ($0_1 >>> 0 > 8) {
                                     break block38
                                    }
                                    if (!(1 << $0_1 & 399)) {
                                     break block38
                                    }
                                    $1_1 = 72;
                                    if (($14_1 >>> 0) % 5 >>> 0 < 2) {
                                     break block27
                                    }
                                   }
                                   $0_1 = 64;
                                   break block35;
                                  }
                                  $0_1 = $1_1;
                                  break block35;
                                 }
                                 if ($14_1 >>> 0 > 44) {
                                  break block36
                                 }
                                 if (HEAPU8[$0_1 + 71 | 0] >= 2) {
                                  break block36
                                 }
                                }
                                $0_1 = ($14_1 >>> 0) % 3 | 0 ? 16 : 24;
                                break block35;
                               }
                               $0_1 = $14_1 >>> 0 < 85 ? 32 : $16_1 >>> 0 < 2 ? 32 : 40;
                              }
                              break block21;
                             }
                             $9_1 = Math_fround(Math_abs($9_1));
                             $39_1 = $41_1 << 2;
                             $29_1 = HEAPF32[$39_1 + 1052376 >> 2];
                             block44 : {
                              block41 : {
                               block39 : {
                                if (($4_1 | 0) != 3) {
                                 if (!($9_1 < Math_fround(150.0))) {
                                  break block39
                                 }
                                 if ($12_1 >>> 0 > 25) {
                                  break block40
                                 }
                                 if (1 << $12_1 & 34572160) {
                                  break block41
                                 }
                                 break block40;
                                }
                                $0_1 = 0;
                                block42 : {
                                 if (!($20_1 > Math_fround(1.0))) {
                                  break block42
                                 }
                                 if (!(HEAP8[$2_1 + 351 | 0] & 1)) {
                                  break block42
                                 }
                                 if ($30_1 & 1) {
                                  break block42
                                 }
                                 if (!($18_1 > Math_fround(204.0))) {
                                  break block42
                                 }
                                 if (!($9_1 < Math_fround($29_1 + Math_fround(24.0)))) {
                                  break block42
                                 }
                                 HEAP8[$2_1 + 351 | 0] = 0;
                                 $0_1 = $17_1 >>> 0 < 65 ? 32 : 16;
                                }
                                $115($21_1, $2_1 + 316 | 0, 36);
                                break block43;
                               }
                               if (($12_1 | 0) == 10) {
                                break block44
                               }
                               if (($12_1 | 0) != 25) {
                                break block40
                               }
                              }
                              if (($26_1 | 0) == HEAP32[$2_1 + 324 >> 2]) {
                               break block40
                              }
                              break block45;
                             }
                             if (!$38_1 & ($9_1 < Math_fround(260.0) ^ -1)) {
                              break block40
                             }
                             if (($26_1 | 0) != HEAP32[$2_1 + 324 >> 2]) {
                              break block45
                             }
                             break block40;
                            }
                            if (($22_1 | 0) == 6) {
                             break block46
                            }
                            break block47;
                           }
                           $0_1 = 0;
                           block50 : {
                            switch ($1_1 - 1 | 0) {
                            case 0:
                             $0_1 = 8;
                             break block51;
                            case 1:
                             $0_1 = HEAPU32[$3_1 + 324 >> 2] % 70 >>> 0 < 2 ? 4 : 0;
                             break block51;
                            case 2:
                             break block50;
                            default:
                             break block51;
                            };
                           }
                           $8_1 = HEAPF32[$25_1 + Math_imul($7_1, 100) >> 2];
                           $6_1 = $25_1 + Math_imul($7_1 ^ 1, 100) | 0;
                           $4_1 = 0;
                           $0_1 = HEAP32[$3_1 + 8 >> 2];
                           block52 : {
                            if (!$0_1) {
                             break block52
                            }
                            $1_1 = Math_imul($0_1, 36);
                            $0_1 = HEAP32[$3_1 + 4 >> 2];
                            while (1) {
                             block53 : {
                              if (HEAPU8[$0_1 + 30 | 0] == ($7_1 | 0)) {
                               break block53
                              }
                              if (!(Math_fround(Math_abs(Math_fround(HEAPF32[$0_1 >> 2] - $8_1))) < Math_fround(120.0))) {
                               break block53
                              }
                              $4_1 = 1;
                              break block52;
                             }
                             $0_1 = $0_1 + 36 | 0;
                             $1_1 = $1_1 - 36 | 0;
                             if ($1_1) {
                              continue
                             }
                             break;
                            };
                           }
                           $9_1 = HEAPF32[$6_1 >> 2];
                           $0_1 = HEAPU8[$6_1 + 90 | 0];
                           block54 : {
                            if (!(1 << $0_1 & 34572160 ? $0_1 >>> 0 <= 25 : 0)) {
                             if ($4_1) {
                              break block54
                             }
                             break block55;
                            }
                            if (!$4_1 & (Math_fround(Math_abs(Math_fround($9_1 - $8_1))) < Math_fround(170.0) ^ -1)) {
                             break block55
                            }
                           }
                           $0_1 = (($29($6_1) & 255) != 2 ? 8 : 0) | ($8_1 <= $9_1 ? 1 : 2);
                           break block51;
                          }
                          $0_1 = $13_1 & 65535;
                          HEAP16[$2_1 + 348 >> 1] = $0_1 >>> 0 <= 8 ? 8 : $0_1;
                          $0_1 = $6_1 | HEAPU8[$2_1 + 350 | 0] << 3 & 8;
                          break block21;
                         }
                         $92($16_1, 9, 1050420);
                         wasm2js_trap();
                        }
                        $0_1 = 0;
                        break block51;
                       }
                       if ($16_1 >>> 0 <= 8) {
                        $0_1 = 32;
                        if ($17_1 >>> 0 >= HEAP32[($16_1 << 2) + 1050472 >> 2] >>> 1 >>> 0) {
                         break block47
                        }
                        break block56;
                       }
                       $92($16_1, 9, 1050664);
                       wasm2js_trap();
                      }
                      $0_1 = 0;
                     }
                     $115($21_1, $2_1 + 316 | 0, 36);
                     break block43;
                    }
                    block57 : {
                     if ($16_1 >>> 0 <= 8) {
                      if ($22_1 >>> 0 < HEAPU16[($16_1 << 1) + 1050436 >> 1] >>> 1 >>> 0) {
                       break block40
                      }
                      HEAP32[$2_1 + 324 >> 2] = $26_1;
                      $0_1 = $21($27_1, $12_1) & 65535;
                      if ($0_1 >>> 0 <= $22_1 >>> 0) {
                       break block40
                      }
                      $4_1 = $0_1 - $22_1 | 0;
                      $0_1 = $0_1 >>> 0 >= $4_1 >>> 0 ? $4_1 : 0;
                      $4_1 = $16_1 << 2;
                      $15_1 = HEAP32[$4_1 + 1050472 >> 2];
                      if ($15_1 >>> 0 > $17_1 >>> 0) {
                       break block57
                      }
                      if (($0_1 & 65535) >>> 0 >= 12) {
                       break block40
                      }
                      if ($19_1) {
                       break block40
                      }
                      if ($17_1 >>> 0 >= $15_1 + HEAP32[$4_1 + 1050508 >> 2] >>> 0) {
                       break block40
                      }
                      $115($21_1, $2_1 + 316 | 0, 36);
                      $0_1 = 128;
                      break block43;
                     }
                     $92($16_1, 9, 1050456);
                     wasm2js_trap();
                    }
                    $13_1 = $0_1 + 6 | 0;
                    HEAP16[$2_1 + 348 >> 1] = $13_1;
                    (wasm2js_i32$0 = $2_1, wasm2js_i32$1 = ($29($2_1 + 216 | 0) & 255) != 2 ^ $14_1 >>> 0 >= Math_imul($16_1, 6) + 45 >>> 0), HEAP8[wasm2js_i32$0 + 350 | 0] = wasm2js_i32$1;
                   }
                   $4_1 = $1_1 ? 2 : 1;
                   $0_1 = HEAP32[$3_1 + 4 >> 2];
                   HEAP32[$2_1 + 368 >> 2] = $0_1;
                   HEAP32[$2_1 + 372 >> 2] = $0_1 + Math_imul(HEAP32[$3_1 + 8 >> 2], 36);
                   HEAP32[$2_1 + 380 >> 2] = $2_1 + 116;
                   HEAP32[$2_1 + 376 >> 2] = $2_1 + 112;
                   $0_1 = $2_1 + 400 | 0;
                   block60 : {
                    block59 : {
                     $15_1 = $2_1 + 368 | 0;
                     $1_1 = HEAP32[$15_1 >> 2];
                     $19_1 = HEAP32[$15_1 + 4 >> 2];
                     if (($1_1 | 0) != ($19_1 | 0)) {
                      $30_1 = HEAP32[$15_1 + 12 >> 2];
                      $38_1 = HEAP32[HEAP32[$15_1 + 8 >> 2] >> 2];
                      while (1) {
                       block58 : {
                        if (($38_1 | 0) != HEAPU8[$1_1 + 30 | 0]) {
                         break block58
                        }
                        if (!HEAPU8[$1_1 + 32 | 0]) {
                         break block58
                        }
                        $18_1 = Math_fround(Math_abs(Math_fround(HEAPF32[$1_1 >> 2] - HEAPF32[$30_1 >> 2])));
                        $20_1 = Math_fround(Math_abs(HEAPF32[$1_1 + 8 >> 2]));
                        $31_1 = HEAPU8[$1_1 + 31 | 0];
                        $31_1 = $31_1 >>> 0 > 16 | 20639 >>> $31_1;
                        if ($18_1 < ($31_1 & 1 ? Math_fround(Math_fround($20_1 * Math_fround(15.0)) + Math_fround(20.0)) : Math_fround(46.0))) {
                         break block59
                        }
                       }
                       $1_1 = $1_1 + 36 | 0;
                       if (($19_1 | 0) != ($1_1 | 0)) {
                        continue
                       }
                       break;
                      };
                      HEAP32[$15_1 >> 2] = $1_1;
                     }
                     HEAP8[$0_1 + 8 | 0] = 2;
                     break block60;
                    }
                    HEAPF32[$0_1 + 12 >> 2] = $20_1;
                    HEAP32[$15_1 >> 2] = $1_1 + 36;
                    HEAP8[$0_1 + 8 | 0] = $31_1 & 1;
                    $1_1 = $1_1 + 26 | 0;
                    $1_1 = HEAPU16[$1_1 >> 1] | HEAPU16[$1_1 + 2 >> 1] << 16;
                    HEAPF32[$0_1 >> 2] = $18_1;
                    HEAP32[$0_1 + 4 >> 2] = $1_1;
                   }
                   block66 : {
                    block65 : {
                     block61 : {
                      $1_1 = HEAPU8[$2_1 + 408 | 0];
                      if (($1_1 | 0) == 2) {
                       break block61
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
                      $1_1 = $2_1 + 384 | 0;
                      $0_1 = HEAP32[$15_1 >> 2];
                      $19_1 = HEAP32[$15_1 + 4 >> 2];
                      if (($0_1 | 0) != ($19_1 | 0)) {
                       $30_1 = ($19_1 - $0_1 >>> 0) / 36 | 0;
                       $19_1 = global$0 - 32 | 0;
                       $38_1 = $19_1 + 16 | 0;
                       $20_1 = HEAPF32[HEAP32[$15_1 + 12 >> 2] >> 2];
                       $31_1 = HEAP32[HEAP32[$15_1 + 8 >> 2] >> 2];
                       while (1) {
                        block62 : {
                         if (($31_1 | 0) != HEAPU8[$0_1 + 30 | 0]) {
                          break block62
                         }
                         if (!HEAPU8[$0_1 + 32 | 0]) {
                          break block62
                         }
                         $18_1 = Math_fround(Math_abs(Math_fround(HEAPF32[$0_1 >> 2] - $20_1)));
                         $42_1 = Math_fround(Math_abs(HEAPF32[$0_1 + 8 >> 2]));
                         $15_1 = HEAPU8[$0_1 + 31 | 0];
                         $40_1 = ($15_1 >>> 0 > 16 | 20639 >>> $15_1) & 1;
                         if (!($18_1 < ($40_1 ? Math_fround(Math_fround($42_1 * Math_fround(15.0)) + Math_fround(20.0)) : Math_fround(46.0)))) {
                          break block62
                         }
                         $15_1 = $0_1 + 26 | 0;
                         HEAP32[$19_1 + 20 >> 2] = HEAPU16[$15_1 >> 1] | HEAPU16[$15_1 + 2 >> 1] << 16;
                         $15_1 = HEAP32[$1_1 + 12 >> 2];
                         HEAP32[$19_1 + 8 >> 2] = HEAP32[$1_1 + 8 >> 2];
                         HEAP32[$19_1 + 12 >> 2] = $15_1;
                         $45_1 = HEAP32[$1_1 + 4 >> 2];
                         $15_1 = HEAP32[$1_1 >> 2];
                         HEAP32[$19_1 >> 2] = $15_1;
                         HEAP32[$19_1 + 4 >> 2] = $45_1;
                         HEAPF32[$19_1 + 16 >> 2] = $18_1;
                         $15_1 = ((wasm2js_scratch_store_f32($18_1), wasm2js_scratch_load_i32(2)) | 0) < ($15_1 ^ $15_1 >> 31 >>> 1) ? $38_1 : $19_1;
                         $45_1 = HEAP32[$15_1 >> 2];
                         $46_1 = HEAP32[$15_1 + 4 >> 2];
                         HEAP32[$1_1 >> 2] = $45_1;
                         HEAP32[$1_1 + 4 >> 2] = $46_1;
                         HEAPF32[$19_1 + 28 >> 2] = $42_1;
                         HEAP8[$19_1 + 24 | 0] = $40_1;
                         $40_1 = HEAP32[$15_1 + 12 >> 2];
                         HEAP32[$1_1 + 8 >> 2] = HEAP32[$15_1 + 8 >> 2];
                         HEAP32[$1_1 + 12 >> 2] = $40_1;
                        }
                        $0_1 = $0_1 + 36 | 0;
                        $30_1 = $30_1 - 1 | 0;
                        if ($30_1) {
                         continue
                        }
                        break;
                       };
                      }
                      $15_1 = HEAP32[$1_1 + 12 >> 2];
                      $0_1 = $2_1 + 352 | 0;
                      HEAP32[$0_1 + 8 >> 2] = HEAP32[$1_1 + 8 >> 2];
                      HEAP32[$0_1 + 12 >> 2] = $15_1;
                      $15_1 = HEAP32[$1_1 + 4 >> 2];
                      HEAP32[$0_1 >> 2] = HEAP32[$1_1 >> 2];
                      HEAP32[$0_1 + 4 >> 2] = $15_1;
                      $0_1 = HEAPU8[$2_1 + 360 | 0];
                      if (($0_1 | 0) == 2) {
                       break block61
                      }
                      $1_1 = HEAP32[$3_1 + 324 >> 2] - HEAPU16[$2_1 + 356 >> 1] | 0;
                      if (($1_1 | 0) == HEAP32[$2_1 + 336 >> 2]) {
                       break block61
                      }
                      $15_1 = HEAPU16[$2_1 + 358 >> 1];
                      HEAP32[$2_1 + 336 >> 2] = $1_1;
                      block64 : {
                       if ($16_1 >>> 0 <= 8) {
                        block63 : {
                         $1_1 = $16_1 << 2;
                         $19_1 = HEAP32[$1_1 + 1050472 >> 2];
                         if ($19_1 >>> 0 > $17_1 >>> 0) {
                          if ($0_1 & 1) {
                           break block63
                          }
                          if ($15_1 >>> 0 <= 6) {
                           break block64
                          }
                          $44_1 = 14;
                          HEAP16[$2_1 + 346 >> 1] = 14;
                          HEAP32[$2_1 + 320 >> 2] = $14_1 >>> 0 < 50 ? $6_1 : $4_1;
                          break block61;
                         }
                         if ($17_1 >>> 0 >= $19_1 + HEAP32[$1_1 + 1050508 >> 2] >>> 0) {
                          break block61
                         }
                         if (HEAPU16[$2_1 + 176 >> 1]) {
                          break block61
                         }
                         $115($21_1, $2_1 + 316 | 0, 36);
                         $0_1 = 128;
                         break block43;
                        }
                        if (!($9_1 > Math_fround(190.0))) {
                         break block64
                        }
                        if ($14_1 >>> 0 >= HEAPU32[$39_1 + 1052420 >> 2]) {
                         break block64
                        }
                        $115($21_1, $2_1 + 316 | 0, 36);
                        $0_1 = $4_1 | 4;
                        break block43;
                       }
                       $92($16_1, 9, 1050544);
                       wasm2js_trap();
                      }
                      HEAP16[$2_1 + 348 >> 1] = 18;
                      $1_1 = ($14_1 ^ -1) & 1;
                      HEAP8[$2_1 + 350 | 0] = $1_1;
                      break block65;
                     }
                     if (!($13_1 & 65535)) {
                      break block66
                     }
                     $1_1 = HEAPU8[$2_1 + 350 | 0];
                    }
                    $115($21_1, $2_1 + 316 | 0, 36);
                    $0_1 = $6_1 | $1_1 << 3 & 248;
                    break block43;
                   }
                   block76 : {
                    block77 : {
                     block68 : {
                      block75 : {
                       block73 : {
                        block74 : {
                         block70 : {
                          block67 : {
                           if ($50_1 >= Math_fround(295.5) & $8_1 >= Math_fround(0.0)) {
                            break block67
                           }
                           if (!($9_1 < Math_fround(120.0))) {
                            break block67
                           }
                           if (!($8_1 > Math_fround(-3.0))) {
                            break block67
                           }
                           if (($26_1 | 0) == HEAP32[$2_1 + 328 >> 2]) {
                            break block67
                           }
                           if ($12_1 - 11 >>> 0 < 2) {
                            break block68
                           }
                           block69 : {
                            switch ($12_1 - 21 | 0) {
                            case 0:
                             break block68;
                            case 2:
                             break block70;
                            default:
                             break block69;
                            };
                           }
                           HEAP32[$2_1 + 328 >> 2] = $26_1;
                           if ($16_1 >>> 0 <= 8) {
                            if ($17_1 >>> 0 >= HEAPU32[($16_1 << 2) + 1050560 >> 2]) {
                             break block67
                            }
                            block72 : {
                             block71 : {
                              switch ($41_1 | 0) {
                              case 0:
                              case 3:
                               break block71;
                              default:
                               break block72;
                              };
                             }
                             if (HEAPU16[$2_1 + 178 >> 1]) {
                              break block72
                             }
                             $115($21_1, $2_1 + 316 | 0, 36);
                             $0_1 = 72;
                             break block43;
                            }
                            if ($14_1 >>> 0 >= 35) {
                             HEAP8[$2_1 + 350 | 0] = 0;
                             HEAP16[$2_1 + 348 >> 1] = 20;
                             break block67;
                            }
                            $115($21_1, $2_1 + 316 | 0, 36);
                            $0_1 = 32;
                            break block43;
                           }
                           $92($16_1, 9, 1050596);
                           wasm2js_trap();
                          }
                          if ($12_1 >>> 0 > 25) {
                           break block68
                          }
                          if (1 << $12_1 & 34572160) {
                           break block73
                          }
                          if (($12_1 | 0) == 20) {
                           break block74
                          }
                          if (($12_1 | 0) != 23) {
                           break block68
                          }
                         }
                         if ($43_1 >>> 0 <= 6) {
                          break block68
                         }
                         break block75;
                        }
                        if ($22_1 >>> 0 < 7) {
                         break block68
                        }
                        if (!($48_1 & 1)) {
                         break block75
                        }
                        break block68;
                       }
                       $0_1 = $21($27_1, $12_1);
                       if ($49_1 >>> 0 <= ($22_1 + 8 & 65535) >>> 0) {
                        break block68
                       }
                       if ($22_1 >>> 0 <= ($0_1 & 65535) >>> 0) {
                        break block68
                       }
                      }
                      if (!($9_1 < Math_fround($29_1 + Math_fround(26.0)))) {
                       break block68
                      }
                      if (($26_1 | 0) == HEAP32[$2_1 + 332 >> 2]) {
                       break block68
                      }
                      HEAP32[$2_1 + 332 >> 2] = $26_1;
                      if ($16_1 >>> 0 > 8) {
                       break block76
                      }
                      if ($17_1 >>> 0 >= HEAPU32[($16_1 << 2) + 1050612 >> 2]) {
                       break block68
                      }
                      $115($21_1, $2_1 + 316 | 0, 36);
                      if (HEAP32[$2_1 + 140 >> 2] > 99) {
                       if ($14_1 >>> 0 < Math_imul($16_1, 6) + 40 >>> 0) {
                        break block77
                       }
                      }
                      $0_1 = $14_1 >>> 0 < 60 ? 32 : 16;
                      break block43;
                     }
                     block80 : {
                      block79 : {
                       block78 : {
                        if ($28_1 >>> 0 > 1) {
                         break block78
                        }
                        if (!($9_1 > Math_fround(70.0))) {
                         break block78
                        }
                        if ($44_1 & 65535) {
                         break block79
                        }
                       }
                       if ($28_1 >>> 0 >= 2) {
                        break block80
                       }
                       $14_1 = $2_1 + 316 | 0;
                       $26_1 = $2_1 + 216 | 0;
                       $19_1 = 0;
                       $41_1 = 0;
                       $8_1 = Math_fround(90.0);
                       $0_1 = 62;
                       $1_1 = 22;
                       $13_1 = 14;
                       block91 : {
                        block92 : {
                         block90 : {
                          block89 : {
                           block88 : {
                            block87 : {
                             block86 : {
                              block85 : {
                               block84 : {
                                block83 : {
                                 block82 : {
                                  block81 : {
                                   $27_1 = $2_1 + 116 | 0;
                                   $28_1 = HEAPU8[$27_1 + 91 | 0];
                                   $15_1 = $28_1;
                                   switch ($15_1 - 1 | 0) {
                                   case 0:
                                    break block81;
                                   case 1:
                                    break block82;
                                   case 2:
                                    break block83;
                                   case 3:
                                    break block84;
                                   case 4:
                                    break block85;
                                   case 5:
                                    break block86;
                                   case 6:
                                    break block87;
                                   case 7:
                                    break block88;
                                   case 8:
                                    break block89;
                                   case 9:
                                    break block90;
                                   default:
                                    break block91;
                                   };
                                  }
                                  $15_1 = 0;
                                  $8_1 = Math_fround(85.0);
                                  $1_1 = 10;
                                  $13_1 = 26;
                                  $0_1 = 58;
                                  break block92;
                                 }
                                 $19_1 = 1;
                                 $8_1 = Math_fround(85.0);
                                 $0_1 = 44;
                                 $15_1 = 34;
                                 $1_1 = 18;
                                 $13_1 = 10;
                                 break block91;
                                }
                                $41_1 = 1;
                                $15_1 = 0;
                                $8_1 = Math_fround(100.0);
                                $0_1 = 48;
                                $1_1 = 14;
                                $13_1 = 10;
                                break block91;
                               }
                               $19_1 = 1;
                               $8_1 = Math_fround(82.0);
                               $0_1 = 26;
                               $15_1 = 52;
                               $1_1 = 10;
                               $13_1 = 8;
                               $41_1 = 1;
                               break block91;
                              }
                              $19_1 = 1;
                              $8_1 = Math_fround(87.0);
                              $0_1 = 46;
                              $15_1 = 36;
                              $1_1 = 14;
                              $13_1 = 16;
                              break block91;
                             }
                             $19_1 = 1;
                             $8_1 = Math_fround(84.0);
                             $0_1 = 48;
                             $15_1 = 34;
                             $1_1 = 20;
                             $13_1 = 12;
                             break block91;
                            }
                            $15_1 = 0;
                            $8_1 = Math_fround(96.0);
                            $1_1 = 20;
                            $13_1 = 10;
                            $0_1 = 58;
                            break block92;
                           }
                           $19_1 = 1;
                           $8_1 = Math_fround(88.0);
                           $0_1 = 48;
                           $15_1 = 34;
                           $1_1 = 10;
                           $13_1 = 20;
                           break block91;
                          }
                          $19_1 = 1;
                          $8_1 = Math_fround(92.0);
                          $0_1 = 38;
                          $15_1 = 42;
                          $1_1 = 14;
                          $13_1 = 10;
                          $41_1 = 1;
                          break block91;
                         }
                         $15_1 = 0;
                         $1_1 = 10;
                         $13_1 = 20;
                         $0_1 = 54;
                        }
                       }
                       block96 : {
                        block93 : {
                         block94 : {
                          if ($16_1 >>> 0 < 9) {
                           HEAP32[$14_1 + 4 >> 2] = 0;
                           $12_1 = HEAP32[$3_1 + 332 >> 2];
                           $12_1 = $12_1 << 13 ^ $12_1;
                           $12_1 = $12_1 >>> 17 ^ $12_1;
                           $17_1 = $12_1 << 5 ^ $12_1;
                           $12_1 = $17_1 << 13 ^ $17_1;
                           $12_1 = $12_1 >>> 17 ^ $12_1;
                           $12_1 = $12_1 << 5 ^ $12_1;
                           HEAP32[$3_1 + 332 >> 2] = $12_1;
                           $12_1 = ($12_1 >>> 8 >>> 0) % 100 | 0;
                           $22_1 = HEAP32[($16_1 << 2) + 1050680 >> 2];
                           HEAP16[$14_1 + 28 >> 1] = ($12_1 >>> 0) % (($22_1 >>> 0 <= 1 ? 1 : $22_1) >>> 0) + ($22_1 >>> 1);
                           $17_1 = ($17_1 >>> 8 >>> 0) % 100 | 0;
                           $39_1 = $16_1 << 3;
                           $30_1 = HEAPU8[$27_1 + 69 | 0];
                           $22_1 = HEAPU16[$27_1 + 62 >> 1];
                           if (HEAP32[$27_1 + 28 >> 2] < 1e3) {
                            break block93
                           }
                           if ($30_1 >>> 0 >= 2) {
                            break block93
                           }
                           if (!($9_1 > Math_fround(160.0))) {
                            block95 : {
                             $43_1 = HEAPU8[$26_1 + 90 | 0];
                             switch ($43_1 - 21 | 0) {
                             case 1:
                              break block93;
                             case 0:
                             case 2:
                              break block94;
                             default:
                              break block95;
                             };
                            }
                            if ($43_1 - 11 >>> 0 >= 2) {
                             break block93
                            }
                            break block94;
                           }
                           break block94;
                          }
                          $92($16_1, 9, 1050716);
                          wasm2js_trap();
                         }
                         if ($12_1 >>> 0 >= $39_1 + 16 >>> 0) {
                          break block93
                         }
                         $0_1 = 512;
                         break block96;
                        }
                        block97 : {
                         if (HEAP32[$27_1 + 24 >> 2] <= 99) {
                          break block97
                         }
                         block98 : {
                          block99 : {
                           $27_1 = HEAPU8[$26_1 + 90 | 0];
                           switch ($27_1 - 21 | 0) {
                           case 0:
                           case 2:
                            break block97;
                           case 1:
                            break block98;
                           default:
                            break block99;
                           };
                          }
                          if ($27_1 - 11 >>> 0 < 2) {
                           break block97
                          }
                         }
                         if ($17_1 >>> 0 >= Math_imul($16_1, 3) + 10 >>> 0) {
                          break block97
                         }
                         if (!($9_1 < Math_fround(150.0) | $41_1) & $30_1 >>> 0 < 2) {
                          break block97
                         }
                         $0_1 = $30_1 >>> 0 > 1 ? 264 : 256;
                         break block96;
                        }
                        block101 : {
                         block120 : {
                          block102 : {
                           block100 : {
                            block115 : {
                             if (!($9_1 > Math_fround(250.0))) {
                              if (!($8_1 < $9_1)) {
                               $1_1 = 1;
                               if (HEAPU8[$26_1 + 44 | 0] & 8) {
                                $1_1 = !(HEAPF32[$26_1 + 4 >> 2] >= Math_fround(295.5)) | !(HEAPF32[$26_1 + 12 >> 2] >= Math_fround(0.0))
                               }
                               if (!($9_1 < Math_fround(62.0))) {
                                break block100
                               }
                               if ($17_1 >>> 0 >= (HEAPU8[$26_1 + 90 | 0] == 2 ? 12 : 0) + $13_1 >>> 0) {
                                break block100
                               }
                               $0_1 = ($12_1 >>> 0 < 65 ? $4_1 : $6_1) | 32;
                               break block96;
                              }
                              block108 : {
                               block114 : {
                                block113 : {
                                 block112 : {
                                  block111 : {
                                   block110 : {
                                    block109 : {
                                     block107 : {
                                      block106 : {
                                       block105 : {
                                        block104 : {
                                         block103 : {
                                          if ($0_1 >>> 0 <= $17_1 >>> 0) {
                                           if ($17_1 >>> 0 < $0_1 + $1_1 >>> 0) {
                                            break block101
                                           }
                                           if (!$22_1 & ($12_1 >>> 0 < 60 & $19_1)) {
                                            break block102
                                           }
                                           if ($12_1 >>> 0 < 30) {
                                            break block103
                                           }
                                           HEAP32[$14_1 + 28 >> 2] = 655360;
                                           $0_1 = $6_1 | 8;
                                           HEAP32[$14_1 + 4 >> 2] = $0_1;
                                           break block96;
                                          }
                                          if (!$22_1) {
                                           if ($12_1 >>> 0 < (($39_1 + 30 & 255) >>> 0) / 3 >>> 0) {
                                            break block104
                                           }
                                          }
                                          if ($12_1 >>> 0 > 82) {
                                           break block105
                                          }
                                          HEAP32[$14_1 + 4 >> 2] = $4_1;
                                          HEAP16[$14_1 + 28 >> 1] = 0;
                                          HEAP16[$14_1 + 30 >> 1] = (($12_1 >>> 0) % 14 | 0) + 8;
                                          $0_1 = $4_1;
                                          break block96;
                                         }
                                         HEAP32[$14_1 + 4 >> 2] = $6_1;
                                         HEAP16[$14_1 + 28 >> 1] = 0;
                                         HEAP16[$14_1 + 30 >> 1] = (($17_1 >>> 0) % 12 | 0) + 8;
                                         $0_1 = $6_1;
                                         break block96;
                                        }
                                        switch ($28_1 - 1 | 0) {
                                        case 0:
                                         break block106;
                                        case 1:
                                         break block107;
                                        case 4:
                                         break block109;
                                        case 5:
                                         break block110;
                                        case 6:
                                         break block111;
                                        case 7:
                                         break block112;
                                        case 8:
                                         break block113;
                                        case 9:
                                         break block114;
                                        default:
                                         break block108;
                                        };
                                       }
                                       $0_1 = $4_1 | 128;
                                       break block96;
                                      }
                                      if ($17_1 & 1) {
                                       break block108
                                      }
                                      break block115;
                                     }
                                     if (!($17_1 & 1)) {
                                      break block115
                                     }
                                     break block108;
                                    }
                                    if (!($17_1 & 1)) {
                                     break block115
                                    }
                                    break block108;
                                   }
                                   if (!($9_1 < Math_fround(150.0))) {
                                    break block108
                                   }
                                   if (!(($17_1 >>> 0) % 3 | 0)) {
                                    break block115
                                   }
                                   break block108;
                                  }
                                  if (!($17_1 & 1)) {
                                   break block115
                                  }
                                  break block108;
                                 }
                                 if ($9_1 < Math_fround(112.0)) {
                                  break block115
                                 }
                                 break block108;
                                }
                                if (!($17_1 & 1)) {
                                 break block115
                                }
                                break block108;
                               }
                               if (!($17_1 & 1)) {
                                break block115
                               }
                              }
                              $0_1 = $9_1 > Math_fround(175.0) ? ($19_1 ? 64 : $4_1) : 64;
                              break block96;
                             }
                             block118 : {
                              block117 : {
                               block116 : {
                                if ($15_1 >>> 0 <= $17_1 >>> 0) {
                                 if (($28_1 | 0) != 10) {
                                  break block116
                                 }
                                 if ($22_1) {
                                  break block116
                                 }
                                 if ($17_1 >>> 0 < 26) {
                                  break block115
                                 }
                                 break block116;
                                }
                                if (!$22_1) {
                                 break block117
                                }
                               }
                               if ($12_1 >>> 0 < 18) {
                                break block118
                               }
                               if ($12_1 >>> 0 >= ($1_1 >>> 1 | 0) + 18 >>> 0) {
                                HEAP32[$14_1 + 4 >> 2] = $4_1;
                                HEAP16[$14_1 + 28 >> 1] = 0;
                                HEAP16[$14_1 + 30 >> 1] = (($17_1 >>> 0) % 20 | 0) + 14;
                                $0_1 = $4_1;
                                break block96;
                               }
                               break block101;
                              }
                              $0_1 = ($28_1 | 0) != 4 ? 64 : $12_1 >>> 0 < 40 ? 72 : 64;
                              break block96;
                             }
                             $0_1 = $4_1 | 128;
                             break block96;
                            }
                            $0_1 = 72;
                            break block96;
                           }
                           $0_1 = 16;
                           if ($12_1 >>> 0 < 34) {
                            break block96
                           }
                           $0_1 = 24;
                           if ($12_1 >>> 0 < 46) {
                            break block96
                           }
                           $0_1 = 32;
                           if ($12_1 >>> 0 < 61) {
                            break block96
                           }
                           block119 : {
                            if ($12_1 >>> 0 > 68) {
                             break block119
                            }
                            if (!($16_1 >>> 0 < 3 | $1_1)) {
                             break block119
                            }
                            $0_1 = 40;
                            break block96;
                           }
                           if ($12_1 >>> 0 <= 75) {
                            break block101
                           }
                           if ($22_1) {
                            break block120
                           }
                           if ($12_1 >>> 0 >= 82) {
                            break block120
                           }
                          }
                          $0_1 = 64;
                          break block96;
                         }
                         $0_1 = $6_1 | 128;
                         if ($12_1 >>> 0 <= 86) {
                          break block96
                         }
                         HEAP16[$14_1 + 28 >> 1] = 0;
                         HEAP16[$14_1 + 30 >> 1] = (($17_1 >>> 0) % 12 | 0) + 10;
                         $0_1 = $17_1 >>> 0 < 50 ? $6_1 : $6_1 | 8;
                         HEAP32[$14_1 + 4 >> 2] = $0_1;
                         break block96;
                        }
                        HEAP8[$14_1 + 35 | 0] = 1;
                        $0_1 = $4_1 | 4;
                       }
                       $115($21_1, $14_1, 36);
                       break block43;
                      }
                      $0_1 = HEAP32[$2_1 + 320 >> 2];
                      $115($21_1, $2_1 + 316 | 0, 36);
                      break block43;
                     }
                     $0_1 = HEAP32[$2_1 + 320 >> 2];
                     $115($21_1, $2_1 + 316 | 0, 36);
                     $0_1 = $9_1 > Math_fround(300.0) ? $4_1 : $0_1 & 11;
                     break block43;
                    }
                    $0_1 = HEAPU8[$2_1 + 185 | 0] > 1 ? 264 : 256;
                    break block43;
                   }
                   $92($16_1, 9, 1050648);
                   wasm2js_trap();
                  }
                  $115($21_1, $2_1 + 316 | 0, 36);
                 }
                 $0_1 = (HEAP32[$21_1 >> 2] ^ -1 | -1009) & $0_1;
                 HEAP32[$21_1 >> 2] = $0_1;
                }
                $8($3_1, $7_1, $0_1);
               }
               HEAP32[$10_1 >> 2] = $0_1;
               $7_1 = 1;
               $1_1 = $11_1 & 1;
               $4_1 = $2_1 + 116 | 0;
               $11_1 = 0;
               $0_1 = $5_1;
               $10_1 = $23_1;
               if ($1_1) {
                continue
               }
               break;
              };
              $4_1 = HEAP32[$2_1 + 16 >> 2];
              $19($3_1, 0, $4_1);
              $5_1 = HEAP32[$2_1 + 20 >> 2];
              $19($3_1, 1, $5_1);
              $10_1 = 1;
              $7_1 = 0;
              while (1) {
               $0_1 = $25_1 + Math_imul($7_1, 100) | 0;
               block121 : {
                if (HEAPU8[$0_1 + 90 | 0] != 21) {
                 break block121
                }
                if (HEAPU8[($25_1 + Math_imul($7_1 ^ 1, 100) | 0) + 90 | 0] == 20) {
                 break block121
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
               $0_1 = $10_1 & 1;
               $10_1 = 0;
               if ($0_1) {
                continue
               }
               break;
              };
              $8_1 = Math_fround(HEAPF32[$3_1 + 220 >> 2] - HEAPF32[$3_1 + 120 >> 2]);
              if (!(Math_fround(Math_abs($8_1)) <= Math_fround(4.0))) {
               $0_1 = 0;
               HEAP32[$2_1 + 224 >> 2] = 0;
               HEAP32[$2_1 + 232 >> 2] = 1;
               $1_1 = $8_1 >= Math_fround(0.0);
               HEAP8[$2_1 + 236 | 0] = $1_1 ? -1 : 1;
               HEAP8[$2_1 + 228 | 0] = $1_1 ? 1 : -1;
               $10_1 = $2_1 + 224 | 0;
               while (1) {
                block122 : {
                 block123 : {
                  $1_1 = $0_1;
                  $11_1 = $10_1 + ($0_1 << 3) | 0;
                  $0_1 = HEAP32[$11_1 >> 2];
                  if ($0_1 >>> 0 < 2) {
                   $0_1 = $25_1 + Math_imul($0_1, 100) | 0;
                   if (!(HEAPF32[$0_1 + 4 >> 2] >= Math_fround(295.5))) {
                    break block122
                   }
                   if (!(HEAPF32[$0_1 + 12 >> 2] >= Math_fround(0.0))) {
                    break block122
                   }
                   $6_1 = HEAPU8[$0_1 + 90 | 0];
                   if ($6_1 >>> 0 > 22) {
                    break block122
                   }
                   if (1 << $6_1 & 4194351) {
                    break block123
                   }
                   break block122;
                  }
                  $92($0_1, 2, 1051052);
                  wasm2js_trap();
                 }
                 HEAP8[$0_1 + 68 | 0] = HEAPU8[$11_1 + 4 | 0];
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
              block124 : {
               if (($0_1 | 0) == 21) {
                break block124
               }
               if (HEAPU8[$3_1 + 216 | 0] ? ($0_1 | 0) == 12 : 0) {
                break block124
               }
               $0_1 = HEAPU8[$3_1 + 310 | 0];
               if (($0_1 | 0) == 21) {
                break block124
               }
               if (HEAPU8[$3_1 + 316 | 0] ? ($0_1 | 0) == 12 : 0) {
                break block124
               }
               if (Math_fround(Math_abs(Math_fround(HEAPF32[$3_1 + 124 >> 2] - HEAPF32[$3_1 + 224 >> 2]))) >= Math_fround(54.0)) {
                break block124
               }
               $9_1 = HEAPF32[$3_1 + 220 >> 2];
               $18_1 = HEAPF32[$3_1 + 120 >> 2];
               $8_1 = Math_fround($9_1 - $18_1);
               $20_1 = Math_fround(Math_abs($8_1));
               if ($20_1 >= Math_fround(44.0)) {
                break block124
               }
               $42_1 = Math_fround(Math_fround(Math_fround(44.0) - $20_1) * Math_fround(.5));
               if ($8_1 > Math_fround(0.0)) {
                $29_1 = Math_fround(1.0)
               } else {
                $29_1 = $8_1 == Math_fround(0.0) ? (HEAP8[$3_1 + 188 | 0] > 0 ? Math_fround(1.0) : Math_fround(-1.0)) : Math_fround(-1.0)
               }
               $8_1 = Math_fround($42_1 * $29_1);
               HEAPF32[$3_1 + 220 >> 2] = $9_1 + $8_1;
               HEAPF32[$3_1 + 120 >> 2] = $18_1 - $8_1;
               $0_1 = 0;
               while (1) {
                $1_1 = $25_1 + Math_imul($0_1, 100) | 0;
                $8_1 = HEAPF32[$1_1 >> 2];
                $9_1 = $8_1 < Math_fround(44.0) ? Math_fround(44.0) : $8_1;
                $9_1 = $9_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $9_1;
                if ($8_1 != $9_1) {
                 HEAPF32[$1_1 >> 2] = $9_1;
                 $0_1 = $25_1 + Math_imul($0_1 ^ 1, 100) | 0;
                 $8_1 = Math_fround(Math_fround($9_1 + HEAPF32[$0_1 >> 2]) - $8_1);
                 $8_1 = $8_1 < Math_fround(44.0) ? Math_fround(44.0) : $8_1;
                 HEAPF32[$0_1 >> 2] = $8_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $8_1;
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
               $30($3_1, 0, 1, $0_1, $5_1, $2_1 + 216 | 0);
              }
              if (HEAPU8[$2_1 + 108 | 0] != 2) {
               HEAP32[$2_1 + 220 >> 2] = -1;
               $30($3_1, 1, 0, $2_1 + 68 | 0, $4_1, $2_1 + 216 | 0);
              }
              $14_1 = HEAP32[$3_1 + 8 >> 2];
              block125 : {
               if (!$14_1) {
                break block125
               }
               $1_1 = 0;
               $4_1 = 0;
               while (1) {
                $7_1 = $1_1;
                $5_1 = $4_1;
                $4_1 = $4_1 + 1 | 0;
                $0_1 = $4_1;
                $12_1 = HEAP32[$3_1 + 8 >> 2];
                if ($0_1 >>> 0 < $12_1 >>> 0) {
                 while (1) {
                  block127 : {
                   block135 : {
                    block137 : {
                     block142 : {
                      block140 : {
                       block129 : {
                        block126 : {
                         $10_1 = HEAP32[$3_1 + 8 >> 2];
                         if ($10_1 >>> 0 > $5_1 >>> 0) {
                          if ($0_1 >>> 0 >= $10_1 >>> 0) {
                           break block126
                          }
                          $6_1 = HEAP32[$3_1 + 4 >> 2];
                          $10_1 = $6_1 + Math_imul($5_1, 36) | 0;
                          $11_1 = HEAPU8[$10_1 + 30 | 0];
                          $6_1 = $7_1 + $6_1 | 0;
                          $16_1 = HEAPU8[$6_1 + 66 | 0];
                          if (($11_1 | 0) == ($16_1 | 0)) {
                           break block127
                          }
                          $13_1 = HEAPU8[$10_1 + 31 | 0];
                          if (1 << $13_1 & 110432 ? $13_1 >>> 0 <= 16 : 0) {
                           break block127
                          }
                          $23_1 = HEAPU8[$6_1 + 67 | 0];
                          if (1 << $23_1 & 110432 ? $23_1 >>> 0 <= 16 : 0) {
                           break block127
                          }
                          if (!HEAPU16[$10_1 + 24 >> 1]) {
                           break block127
                          }
                          if (!HEAPU16[$6_1 + 60 >> 1]) {
                           break block127
                          }
                          $9_1 = HEAPF32[$10_1 >> 2];
                          $18_1 = HEAPF32[$6_1 + 36 >> 2];
                          if (!(Math_fround(Math_abs(Math_fround($9_1 - $18_1))) < Math_fround(Math_fround(HEAPF32[$10_1 + 12 >> 2] + HEAPF32[$6_1 + 48 >> 2]) * Math_fround(.5)))) {
                           break block127
                          }
                          $8_1 = HEAPF32[$10_1 + 4 >> 2];
                          $20_1 = HEAPF32[$6_1 + 40 >> 2];
                          if (!(Math_fround(Math_abs(Math_fround($8_1 - $20_1))) < Math_fround(Math_fround(HEAPF32[$10_1 + 16 >> 2] + HEAPF32[$6_1 + 52 >> 2]) * Math_fround(.5)))) {
                           break block127
                          }
                          block138 : {
                           block141 : {
                            block132 : {
                             block139 : {
                              block136 : {
                               block134 : {
                                block133 : {
                                 block130 : {
                                  block131 : {
                                   block128 : {
                                    if (!HEAPU8[$10_1 + 34 | 0]) {
                                     if (($13_1 | 0) != 12) {
                                      break block128
                                     }
                                     if ($11_1 >>> 0 >= 2) {
                                      break block129
                                     }
                                     $11_1 = $25_1 + Math_imul($11_1, 100) | 0;
                                     $11_1 = HEAPU8[$11_1 + 69 | 0] != 0 & HEAPU8[$11_1 + 91 | 0] == 8;
                                     if (!HEAPU8[$6_1 + 70 | 0]) {
                                      break block130
                                     }
                                     $8_1 = Math_fround(Math_fround($8_1 + $20_1) * Math_fround(.5));
                                     $9_1 = Math_fround(Math_fround($9_1 + $18_1) * Math_fround(.5));
                                     if (!$11_1) {
                                      break block131
                                     }
                                     break block132;
                                    }
                                    if (HEAPU8[$6_1 + 70 | 0] != 1) {
                                     break block133
                                    }
                                    $8_1 = Math_fround(Math_fround($8_1 + $20_1) * Math_fround(.5));
                                    $9_1 = Math_fround(Math_fround($9_1 + $18_1) * Math_fround(.5));
                                    break block132;
                                   }
                                   if (HEAPU8[$6_1 + 70 | 0] != 1) {
                                    break block134
                                   }
                                   $8_1 = Math_fround(Math_fround($8_1 + $20_1) * Math_fround(.5));
                                   $9_1 = Math_fround(Math_fround($9_1 + $18_1) * Math_fround(.5));
                                  }
                                  HEAP16[$10_1 + 24 >> 1] = 0;
                                  break block135;
                                 }
                                 if (($23_1 | 0) == 12) {
                                  break block136
                                 }
                                 $8_1 = Math_fround(Math_fround($8_1 + $20_1) * Math_fround(.5));
                                 $9_1 = Math_fround(Math_fround($9_1 + $18_1) * Math_fround(.5));
                                 if (!$11_1) {
                                  break block132
                                 }
                                 break block137;
                                }
                                if (($23_1 | 0) != 12) {
                                 break block138
                                }
                                $11_1 = 1;
                                break block136;
                               }
                               if (($23_1 | 0) != 12) {
                                break block139
                               }
                               $11_1 = 0;
                              }
                              if ($16_1 >>> 0 >= 2) {
                               break block140
                              }
                              $8_1 = Math_fround(Math_fround($8_1 + $20_1) * Math_fround(.5));
                              $9_1 = Math_fround(Math_fround($9_1 + $18_1) * Math_fround(.5));
                              $6_1 = $25_1 + Math_imul($16_1, 100) | 0;
                              $6_1 = HEAPU8[$6_1 + 69 | 0] != 0 & HEAPU8[$6_1 + 91 | 0] == 8;
                              if (($6_1 | 0) == ($11_1 | 0)) {
                               break block132
                              }
                              if ($6_1) {
                               break block141
                              }
                              break block142;
                             }
                             $8_1 = Math_fround(Math_fround($8_1 + $20_1) * Math_fround(.5));
                             $9_1 = Math_fround(Math_fround($9_1 + $18_1) * Math_fround(.5));
                            }
                            HEAP16[$10_1 + 24 >> 1] = 0;
                            break block137;
                           }
                           HEAP16[$10_1 + 24 >> 1] = 0;
                           break block142;
                          }
                          $8_1 = Math_fround(Math_fround($8_1 + $20_1) * Math_fround(.5));
                          $9_1 = Math_fround(Math_fround($9_1 + $18_1) * Math_fround(.5));
                          break block137;
                         }
                         $92($5_1, $10_1, 1051140);
                         wasm2js_trap();
                        }
                        $92($0_1, $10_1, 1051156);
                        wasm2js_trap();
                       }
                       $92($11_1, 2, 1050364);
                       wasm2js_trap();
                      }
                      $92($16_1, 2, 1050364);
                      wasm2js_trap();
                     }
                     if (!$11_1) {
                      break block135
                     }
                    }
                    $10_1 = HEAP32[$3_1 + 8 >> 2];
                    if ($10_1 >>> 0 > $0_1 >>> 0) {
                     HEAP16[(HEAP32[$3_1 + 4 >> 2] + $7_1 | 0) + 60 >> 1] = 0;
                     break block135;
                    }
                    $92($0_1, $10_1, 1051172);
                    wasm2js_trap();
                   }
                   $10($3_1, 2, $9_1, $8_1, 14);
                   $11($3_1, 1051028, 5);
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
                if (($4_1 | 0) != ($14_1 | 0)) {
                 continue
                }
                break;
               };
               $6_1 = HEAP32[$3_1 + 8 >> 2];
               if (!$6_1) {
                break block125
               }
               $13_1 = 0;
               while (1) {
                block143 : {
                 block147 : {
                  block144 : {
                   $5_1 = HEAP32[$3_1 + 8 >> 2];
                   if ($5_1 >>> 0 > $13_1 >>> 0) {
                    $23_1 = Math_imul($13_1, 36);
                    $0_1 = $23_1 + HEAP32[$3_1 + 4 >> 2] | 0;
                    if (HEAPU8[$0_1 + 31 | 0] != 15) {
                     break block143
                    }
                    if (HEAPU16[$0_1 + 28 >> 1]) {
                     break block143
                    }
                    if (!HEAPU16[$0_1 + 24 >> 1]) {
                     break block143
                    }
                    $8_1 = HEAPF32[$0_1 + 12 >> 2];
                    $9_1 = HEAPF32[$0_1 >> 2];
                    $7_1 = 0;
                    $10_1 = HEAPU8[$0_1 + 30 | 0];
                    $0_1 = 0;
                    while (1) {
                     $4_1 = HEAP32[$3_1 + 8 >> 2];
                     if ($4_1 >>> 0 <= $0_1 >>> 0) {
                      break block144
                     }
                     $16_1 = HEAP32[$3_1 + 4 >> 2];
                     $1_1 = $16_1 + $7_1 | 0;
                     $14_1 = $1_1 + 30 | 0;
                     block145 : {
                      if (($10_1 | 0) == HEAPU8[$14_1 | 0]) {
                       break block145
                      }
                      $11_1 = HEAPU8[$1_1 + 31 | 0];
                      if (1 << $11_1 & 110432 ? $11_1 >>> 0 <= 16 : 0) {
                       break block145
                      }
                      $12_1 = $1_1 + 24 | 0;
                      $11_1 = HEAPU16[$12_1 >> 1];
                      if (!$11_1) {
                       break block145
                      }
                      $18_1 = HEAPF32[$1_1 >> 2];
                      if (Math_fround(Math_abs(Math_fround($18_1 - $9_1))) > Math_fround(Math_fround(Math_fround($8_1 + HEAPF32[$1_1 + 12 >> 2]) * Math_fround(.5)) + Math_fround(4.0))) {
                       break block145
                      }
                      $20_1 = HEAPF32[$1_1 + 4 >> 2];
                      block146 : {
                       if (!HEAPU8[$1_1 + 34 | 0]) {
                        HEAP8[$14_1 | 0] = $10_1;
                        HEAP16[$1_1 + 32 >> 1] = 1;
                        HEAP16[$12_1 >> 1] = $11_1 >>> 0 <= 60 ? 60 : $11_1;
                        $1_1 = $1_1 + 8 | 0;
                        HEAPF32[$1_1 >> 2] = -HEAPF32[$1_1 >> 2];
                        break block146;
                       }
                       if ($4_1 >>> 0 <= $13_1 >>> 0) {
                        break block147
                       }
                       HEAP16[($16_1 + $23_1 | 0) + 24 >> 1] = 0;
                      }
                      $10($3_1, 3, $18_1, $20_1, 14);
                      $11($3_1, 1051028, 5);
                     }
                     $7_1 = $7_1 + 36 | 0;
                     $0_1 = $0_1 + 1 | 0;
                     if (($5_1 | 0) != ($0_1 | 0)) {
                      continue
                     }
                     break;
                    };
                    break block143;
                   }
                   $92($13_1, $5_1, 1050980);
                   wasm2js_trap();
                  }
                  $92($0_1, $4_1, 1050996);
                  wasm2js_trap();
                 }
                 $92($13_1, $4_1, 1051012);
                 wasm2js_trap();
                }
                $13_1 = $13_1 + 1 | 0;
                if (($6_1 | 0) != ($13_1 | 0)) {
                 continue
                }
                break;
               };
              }
              $11_1 = 1;
              $10_1 = 0;
              while (1) {
               $0_1 = $25_1 + Math_imul($10_1, 100) | 0;
               block148 : {
                if (HEAPU8[$0_1 + 91 | 0] != 3) {
                 break block148
                }
                if (HEAPU8[$0_1 + 90 | 0] != 19) {
                 break block148
                }
                if ((HEAPU16[$0_1 + 50 >> 1] - 4 & 65535) >>> 0 > 18) {
                 break block148
                }
                $4_1 = HEAP32[$3_1 + 8 >> 2];
                if (!$4_1) {
                 break block148
                }
                $8_1 = Math_fround(HEAPF32[$0_1 + 4 >> 2] + Math_fround(-46.0));
                $9_1 = HEAPF32[$0_1 >> 2];
                $7_1 = 0;
                $0_1 = 0;
                while (1) {
                 block149 : {
                  $1_1 = HEAP32[$3_1 + 8 >> 2];
                  if ($1_1 >>> 0 > $0_1 >>> 0) {
                   $1_1 = HEAP32[$3_1 + 4 >> 2] + $7_1 | 0;
                   if (HEAPU8[$1_1 + 30 | 0] == ($10_1 | 0)) {
                    break block149
                   }
                   $5_1 = HEAPU8[$1_1 + 31 | 0];
                   if (1 << $5_1 & 110432 ? $5_1 >>> 0 <= 16 : 0) {
                    break block149
                   }
                   if (HEAPU8[$1_1 + 34 | 0]) {
                    break block149
                   }
                   $5_1 = $1_1 + 24 | 0;
                   if (!HEAPU16[$5_1 >> 1]) {
                    break block149
                   }
                   $18_1 = HEAPF32[$1_1 >> 2];
                   if (!(Math_fround(Math_abs(Math_fround($18_1 - $9_1))) < Math_fround(78.0))) {
                    break block149
                   }
                   $20_1 = HEAPF32[$1_1 + 4 >> 2];
                   if (!(Math_fround(Math_abs(Math_fround($20_1 - $8_1))) < Math_fround(60.0))) {
                    break block149
                   }
                   HEAP16[$5_1 >> 1] = 0;
                   $10($3_1, 2, $18_1, $20_1, 14);
                   $11($3_1, 1051028, 5);
                   break block149;
                  }
                  $92($0_1, $1_1, 1051124);
                  wasm2js_trap();
                 }
                 $7_1 = $7_1 + 36 | 0;
                 $0_1 = $0_1 + 1 | 0;
                 if (($4_1 | 0) != ($0_1 | 0)) {
                  continue
                 }
                 break;
                };
               }
               $10_1 = 1;
               $0_1 = $11_1;
               $11_1 = 0;
               if ($0_1) {
                continue
               }
               break;
              };
              $12_1 = HEAP32[$3_1 + 8 >> 2];
              if ($12_1) {
               $23_1 = $2_1 + 220 | 0;
               $10_1 = 0;
               $7_1 = 0;
               while (1) {
                block150 : {
                 block155 : {
                  block157 : {
                   block156 : {
                    block151 : {
                     $0_1 = HEAP32[$3_1 + 8 >> 2];
                     if ($0_1 >>> 0 > $7_1 >>> 0) {
                      $0_1 = HEAP32[$3_1 + 4 >> 2] + $10_1 | 0;
                      $11_1 = $0_1 + 24 | 0;
                      $6_1 = HEAPU16[$11_1 >> 1];
                      if (!$6_1) {
                       break block150
                      }
                      $4_1 = HEAPU8[$0_1 + 30 | 0];
                      if ($4_1 >>> 0 > 1) {
                       break block151
                      }
                      $16_1 = $25_1 + Math_imul($4_1, 100) | 0;
                      $1_1 = 0;
                      $4_1 = $25_1 + Math_imul(1 - $4_1 | 0, 100) | 0;
                      block152 : {
                       if (HEAPU16[$4_1 + 56 >> 1]) {
                        break block152
                       }
                       $5_1 = HEAPU8[$4_1 + 90 | 0];
                       block153 : {
                        if ($5_1 >>> 0 > 22) {
                         break block153
                        }
                        if (1 << $5_1 & 6316032) {
                         break block152
                        }
                        if (($5_1 | 0) != 12) {
                         break block153
                        }
                        if (HEAPU8[$4_1 + 96 | 0]) {
                         break block152
                        }
                        if (HEAPU8[$4_1 + 72 | 0] >= 4) {
                         break block152
                        }
                       }
                       $1_1 = HEAPF32[$4_1 + 4 >> 2] >= Math_fround(295.5) & HEAPF32[$4_1 + 12 >> 2] >= Math_fround(0.0);
                      }
                      $8_1 = HEAPF32[$16_1 >> 2];
                      $18_1 = HEAPF32[$4_1 >> 2];
                      HEAP16[$11_1 >> 1] = $6_1 - 1;
                      $5_1 = $0_1 + 26 | 0;
                      $6_1 = HEAPU16[$5_1 >> 1] + 1 | 0;
                      HEAP16[$5_1 >> 1] = $6_1;
                      $16_1 = $0_1 + 33 | 0;
                      $5_1 = HEAPU8[$16_1 | 0];
                      HEAP8[$16_1 | 0] = $5_1 - (($5_1 | 0) != 0);
                      $14_1 = $0_1 + 28 | 0;
                      $13_1 = HEAPU16[$14_1 >> 1];
                      HEAP16[$14_1 >> 1] = $13_1 - (($13_1 | 0) != 0);
                      $13_1 = HEAPU8[$0_1 + 31 | 0];
                      block154 : {
                       if (($13_1 | 0) != 7) {
                        $9_1 = HEAPF32[$0_1 + 8 >> 2];
                        break block154;
                       }
                       $6_1 = $6_1 & 65535;
                       if ($6_1 >>> 0 >= 35) {
                        $6_1 = $0_1 + 8 | 0;
                        $20_1 = HEAPF32[$0_1 >> 2];
                        $9_1 = Math_fround(HEAPF32[$6_1 >> 2] + ($20_1 <= $8_1 ? Math_fround(.699999988079071) : Math_fround(-.699999988079071)));
                        $9_1 = $9_1 < Math_fround(-10.0) ? Math_fround(-10.0) : $9_1;
                        $9_1 = $9_1 > Math_fround(10.0) ? Math_fround(10.0) : $9_1;
                        HEAPF32[$6_1 >> 2] = $9_1;
                        if (!(Math_fround(Math_abs(Math_fround($20_1 - $8_1))) < Math_fround(16.0))) {
                         break block154
                        }
                        break block155;
                       }
                       $14_1 = $0_1 + 8 | 0;
                       $9_1 = Math_fround(HEAPF32[$14_1 >> 2] * Math_fround(.9549999833106995));
                       HEAPF32[$14_1 >> 2] = $9_1;
                       if (($6_1 | 0) == 34) {
                        break block156
                       }
                      }
                      block158 : {
                       if (!HEAPU8[$0_1 + 34 | 0]) {
                        if ($5_1 >>> 0 < 2) {
                         break block157
                        }
                        if (($13_1 | 0) == 1) {
                         break block158
                        }
                        break block157;
                       }
                       if ($5_1 >>> 0 < 2) {
                        break block157
                       }
                      }
                      $9_1 = Math_fround($9_1 * Math_fround(.30000001192092896));
                      break block157;
                     }
                     $92($7_1, $0_1, 1051068);
                     wasm2js_trap();
                    }
                    $92($4_1, 2, 1051084);
                    wasm2js_trap();
                   }
                   HEAP8[$16_1 | 0] = 0;
                   HEAP8[$0_1 + 32 | 0] = 1;
                  }
                  $8_1 = Math_fround($9_1 + HEAPF32[$0_1 >> 2]);
                  HEAPF32[$0_1 >> 2] = $8_1;
                  if ($8_1 < Math_fround(-16.0)) {
                   break block155
                  }
                  if ($8_1 > Math_fround(1096.0)) {
                   break block155
                  }
                  block160 : {
                   $11_1 = HEAP32[$3_1 + 8 >> 2];
                   if ($11_1 >>> 0 > $7_1 >>> 0) {
                    block162 : {
                     block159 : {
                      block161 : {
                       $0_1 = HEAP32[$3_1 + 4 >> 2] + $10_1 | 0;
                       switch (HEAPU8[$0_1 + 31 | 0] - 6 | 0) {
                       case 0:
                        break block159;
                       case 4:
                        break block161;
                       default:
                        break block160;
                       };
                      }
                      if ($1_1) {
                       break block162
                      }
                      break block160;
                     }
                     if (!(HEAPU16[$0_1 + 28 >> 1] != 0 & $1_1)) {
                      break block160
                     }
                    }
                    $8_1 = Math_fround(HEAPF32[$0_1 >> 2] - $18_1);
                    $9_1 = Math_fround(Math_abs($8_1));
                    if (!($9_1 < Math_fround(170.0))) {
                     break block160
                    }
                    if (!($9_1 > Math_fround(6.0))) {
                     break block160
                    }
                    $8_1 = Math_fround(Math_fround((wasm2js_scratch_store_i32(2, (wasm2js_scratch_store_f32($8_1), wasm2js_scratch_load_i32(2)) & -2147483648 | 1065353216), wasm2js_scratch_load_f32()) * Math_fround(1.899999976158142)) + HEAPF32[$4_1 >> 2]);
                    $8_1 = $8_1 < Math_fround(44.0) ? Math_fround(44.0) : $8_1;
                    HEAPF32[$4_1 >> 2] = $8_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $8_1;
                    break block160;
                   }
                   $92($7_1, $11_1, 1051100);
                   wasm2js_trap();
                  }
                  if (HEAPU16[$0_1 + 28 >> 1] == 1) {
                   $11($3_1, 1051116, 5);
                   $0_1 = HEAPU8[$3_1 + 352 | 0];
                   HEAP8[$3_1 + 352 | 0] = $0_1 >>> 0 <= 4 ? 4 : $0_1;
                   $11_1 = HEAP32[$3_1 + 8 >> 2];
                  }
                  block175 : {
                   block174 : {
                    block163 : {
                     if ($7_1 >>> 0 < $11_1 >>> 0) {
                      $0_1 = HEAP32[$3_1 + 4 >> 2] + $10_1 | 0;
                      $17_1 = HEAPU8[$0_1 + 30 | 0];
                      $16_1 = 1 - $17_1 | 0;
                      if ($16_1 >>> 0 > 1) {
                       break block163
                      }
                      if (HEAPU16[$0_1 + 28 >> 1]) {
                       break block150
                      }
                      $21_1 = $0_1 + 33 | 0;
                      if (HEAPU8[$21_1 | 0]) {
                       break block150
                      }
                      $14_1 = $0_1 + 32 | 0;
                      $13_1 = HEAPU8[$14_1 | 0];
                      if (!$13_1) {
                       break block150
                      }
                      $1_1 = $25_1 + Math_imul($16_1, 100) | 0;
                      if (HEAPU16[$1_1 + 56 >> 1]) {
                       break block150
                      }
                      $18_1 = HEAPF32[$0_1 >> 2];
                      $11_1 = HEAPU8[$0_1 + 34 | 0];
                      $6_1 = HEAPU8[$0_1 + 31 | 0];
                      $15_1 = HEAP32[$0_1 + 20 >> 2];
                      $9_1 = HEAPF32[$0_1 + 16 >> 2];
                      $8_1 = HEAPF32[$0_1 + 12 >> 2];
                      $20_1 = HEAPF32[$0_1 + 8 >> 2];
                      $29_1 = HEAPF32[$0_1 + 4 >> 2];
                      $4_1 = HEAPU8[$1_1 + 90 | 0];
                      block164 : {
                       if ($4_1 >>> 0 > 22) {
                        break block164
                       }
                       if (1 << $4_1 & 6316032) {
                        break block150
                       }
                       if (($4_1 | 0) != 12) {
                        break block164
                       }
                       if (HEAPU8[$1_1 + 96 | 0]) {
                        break block150
                       }
                       if (HEAPU8[$1_1 + 72 | 0] > 3) {
                        break block150
                       }
                      }
                      if (Math_fround(Math_abs(Math_fround($18_1 - HEAPF32[$1_1 >> 2]))) > Math_fround(Math_fround($8_1 * Math_fround(.5)) + Math_fround(20.0))) {
                       break block150
                      }
                      $42_1 = $29_1;
                      $50_1 = HEAPF32[$1_1 + 4 >> 2];
                      $29_1 = $27($1_1);
                      if (Math_fround(Math_abs(Math_fround($42_1 - Math_fround($50_1 - Math_fround($29_1 * Math_fround(.5)))))) > Math_fround(Math_fround($9_1 + $29_1) * Math_fround(.5))) {
                       break block150
                      }
                      $5_1 = 20639 >>> $6_1 | $6_1 >>> 0 > 16;
                      block172 : {
                       block170 : {
                        block169 : {
                         block173 : {
                          block168 : {
                           block171 : {
                            block165 : {
                             switch ($6_1 - 9 | 0) {
                             default:
                              if (($13_1 | 0) == 1) {
                               break block168
                              }
                              if ($5_1 & 1) {
                               break block169
                              }
                              $9_1 = Math_fround(1.7999999523162842);
                              break block170;
                             case 1:
                              $1_1 = ($13_1 | 0) != 1;
                              break block171;
                             case 0:
                              break block165;
                             };
                            }
                            $1_1 = $8_1 < Math_fround(92.0);
                           }
                           $9_1 = $1_1 ? Math_fround(0.0) : Math_fround(1.7999999523162842);
                           $4_1 = $5_1 ^ 1 | $1_1;
                           if (($13_1 | 0) != 1) {
                            if (!($4_1 & 1)) {
                             break block169
                            }
                            $4_1 = 0;
                            break block172;
                           }
                           if ($4_1 & 1) {
                            $4_1 = $1_1 ^ 1;
                            break block172;
                           }
                           $4_1 = 1;
                           if (!($11_1 & 1)) {
                            break block173
                           }
                           break block174;
                          }
                          $4_1 = 1;
                          if (!($5_1 & 1)) {
                           $1_1 = 0;
                           $9_1 = Math_fround(1.7999999523162842);
                           break block172;
                          }
                          if ($11_1 & 1) {
                           break block174
                          }
                         }
                         $4_1 = 0;
                         $9_1 = Math_fround(4.599999904632568);
                         $8_1 = Math_fround(-7.0);
                         $1_1 = 21;
                         break block175;
                        }
                        $9_1 = $11_1 & 1 ? Math_fround(2.5999999046325684) : Math_fround(4.599999904632568);
                       }
                       $4_1 = 0;
                       $1_1 = 0;
                      }
                      $4_1 = $4_1 & $11_1 | ($1_1 | $5_1) ^ 1;
                      $8_1 = $5_1 & 1 ? Math_fround(-7.0) : Math_fround(-8.399999618530273);
                      $1_1 = $11_1 & 1 ? 30 : 21;
                      break block175;
                     }
                     $92($7_1, $11_1, 1051188);
                     wasm2js_trap();
                    }
                    $92($16_1, 2, 1051204);
                    wasm2js_trap();
                   }
                   $9_1 = Math_fround(8.600000381469727);
                   $8_1 = Math_fround(-7.0);
                   $1_1 = 30;
                  }
                  HEAP32[$23_1 >> 2] = 0;
                  HEAP32[$23_1 + 4 >> 2] = 0;
                  HEAP32[$23_1 + 8 >> 2] = 0;
                  HEAP32[$23_1 + 12 >> 2] = 0;
                  $13_1 = $13_1 - 1 | 0;
                  HEAP8[$14_1 | 0] = $13_1;
                  HEAP8[$21_1 | 0] = 9;
                  HEAP32[$2_1 + 244 >> 2] = 0;
                  HEAP32[$2_1 + 216 >> 2] = $15_1;
                  HEAP8[$2_1 + 256 | 0] = $11_1;
                  HEAP16[$2_1 + 250 >> 1] = 15;
                  HEAP16[$2_1 + 252 >> 1] = 0;
                  HEAP16[$2_1 + 248 >> 1] = $1_1;
                  HEAPF32[$2_1 + 240 >> 2] = $8_1;
                  HEAPF32[$2_1 + 236 >> 2] = $9_1;
                  HEAP8[$2_1 + 255 | 0] = 1;
                  HEAP8[$2_1 + 254 | 0] = $4_1 & 1;
                  block176 : {
                   if ($13_1 & 255) {
                    break block176
                   }
                   if (!($5_1 & ($6_1 | 0) != 7)) {
                    break block176
                   }
                   HEAP16[$0_1 + 24 >> 1] = 0;
                  }
                  block177 : {
                   if (($6_1 | 0) != 7) {
                    if (($6_1 | 0) != 15) {
                     break block177
                    }
                    HEAP16[$0_1 + 24 >> 1] = 8;
                    break block177;
                   }
                   HEAP8[$14_1 | 0] = 0;
                  }
                  $0_1 = HEAP32[($2_1 + 16 | 0) + ($16_1 << 2) >> 2];
                  HEAPF32[$2_1 + 124 >> 2] = $20_1;
                  HEAP32[$2_1 + 120 >> 2] = $5_1 & 1;
                  HEAPF32[$2_1 + 116 >> 2] = $18_1;
                  if (!$30($3_1, $17_1, $16_1, $2_1 + 216 | 0, $0_1, $2_1 + 116 | 0)) {
                   break block150
                  }
                  $0_1 = HEAP32[$3_1 + 8 >> 2];
                  if ($0_1 >>> 0 > $7_1 >>> 0) {
                   HEAP16[(HEAP32[$3_1 + 4 >> 2] + $10_1 | 0) + 24 >> 1] = 0;
                   break block150;
                  }
                  $92($7_1, $0_1, 1051220);
                  wasm2js_trap();
                 }
                 HEAP16[$11_1 >> 1] = 0;
                }
                $10_1 = $10_1 + 36 | 0;
                $7_1 = $7_1 + 1 | 0;
                if (($12_1 | 0) != ($7_1 | 0)) {
                 continue
                }
                break;
               };
              }
              $0_1 = 0;
              $1_1 = HEAP32[$3_1 + 8 >> 2];
              if ($1_1) {
               block178 : {
                $5_1 = HEAP32[$3_1 + 4 >> 2];
                $4_1 = $5_1 + 60 | 0;
                while (1) {
                 if (!HEAPU16[$4_1 - 36 >> 1]) {
                  if ($1_1 >>> 0 > $0_1 + 1 >>> 0) {
                   $10_1 = $1_1 + ($0_1 ^ -1) | 0;
                   while (1) {
                    if (HEAPU16[$4_1 >> 1]) {
                     $115($5_1 + Math_imul($0_1, 36) | 0, $4_1 - 24 | 0, 36);
                     $0_1 = $0_1 + 1 | 0;
                    }
                    $4_1 = $4_1 + 36 | 0;
                    $10_1 = $10_1 - 1 | 0;
                    if ($10_1) {
                     continue
                    }
                    break;
                   };
                  }
                  HEAP32[$3_1 + 8 >> 2] = $0_1;
                  break block178;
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
              if (HEAPU8[$3_1 + 343 | 0] != 3) {
               $0_1 = HEAP32[$3_1 + 320 >> 2];
               HEAP32[$3_1 + 320 >> 2] = $0_1 - (($0_1 | 0) != 0);
               $1_1 = HEAP32[$3_1 + 236 >> 2];
               $4_1 = HEAP32[$3_1 + 136 >> 2];
               block179 : {
                if ($0_1 >>> 0 < 2) {
                 break block179
                }
                if (($4_1 | 0) <= 0) {
                 break block179
                }
                if (($1_1 | 0) > 0) {
                 break block10
                }
               }
               $10_1 = ($4_1 | 0) <= 0;
               $5_1 = ($1_1 | 0) <= 0;
               $0_1 = 0;
               $4_1 = global$0 - 16 | 0;
               global$0 = $4_1;
               HEAP16[$3_1 + 336 >> 1] = 130;
               HEAP8[$3_1 + 344 | 0] = 2;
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
               block194 : {
                block193 : {
                 block190 : {
                  block192 : {
                   block185 : {
                    if ($5_1 | $10_1) {
                     $11_1 = $3_1 + 120 | 0;
                     HEAP8[$3_1 + 352 | 0] = 16;
                     HEAP16[$3_1 + 350 >> 1] = 12302;
                     $11($3_1, 1050869, 2);
                     HEAP16[$4_1 + 8 >> 1] = $10_1 | ($5_1 ? 256 : 0);
                     $6_1 = $4_1 + 8 | 0;
                     $7_1 = 0;
                     while (1) {
                      if (HEAPU8[$7_1 + $6_1 | 0]) {
                       $1_1 = $11_1 + Math_imul($7_1, 100) | 0;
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
                     block188 : {
                      block184 : {
                       block187 : {
                        block186 : {
                         block180 : {
                          if (!$10_1) {
                           if (!$5_1) {
                            break block180
                           }
                           HEAP8[$3_1 + 195 | 0] = HEAPU8[$3_1 + 195 | 0] + 1;
                           block182 : {
                            block183 : {
                             block181 : {
                              $1_1 = HEAP32[$3_1 + 136 >> 2] == HEAP32[$3_1 + 140 >> 2];
                              $0_1 = $1_1 ? 13 : 5;
                              if ($0_1 >>> 0 <= 2147483647) {
                               if ($0_1) {
                                break block181
                               }
                               HEAP32[$4_1 + 8 >> 2] = 1;
                               HEAP32[$4_1 + 4 >> 2] = 0;
                               $5_1 = 0;
                               break block182;
                              }
                              HEAP32[$4_1 + 4 >> 2] = 0;
                              break block183;
                             }
                             $5_1 = $54($0_1, 1);
                             if (!$5_1) {
                              HEAP32[$4_1 + 8 >> 2] = $0_1;
                              HEAP32[$4_1 + 4 >> 2] = 1;
                              break block183;
                             }
                             HEAP32[$4_1 + 8 >> 2] = $5_1;
                             HEAP32[$4_1 + 4 >> 2] = $0_1;
                             $5_1 = 0;
                             break block182;
                            }
                            $5_1 = 1;
                           }
                           HEAP32[$4_1 >> 2] = $5_1;
                           $5_1 = HEAP32[$4_1 + 4 >> 2];
                           if (HEAP32[$4_1 >> 2] == 1) {
                            break block184
                           }
                           $7_1 = HEAP32[$4_1 + 8 >> 2];
                           if ($0_1) {
                            $115($7_1, $1_1 ? 1050876 : 1050871, $0_1)
                           }
                           $4($3_1 + 24 | 0, 1, 1);
                           HEAP32[$3_1 + 32 >> 2] = $0_1;
                           HEAP32[$3_1 + 28 >> 2] = $7_1;
                           HEAP32[$3_1 + 24 >> 2] = $5_1;
                           HEAP32[$3_1 + 328 >> 2] = (HEAP32[$3_1 + 328 >> 2] + (HEAP32[$3_1 + 136 >> 2] + ($1_1 ? 2500 : 1e3) | 0) | 0) + Math_imul(HEAPU32[$3_1 + 320 >> 2] / 60 | 0, 10);
                           break block185;
                          }
                          if ($5_1) {
                           break block186
                          }
                         }
                         HEAP8[$3_1 + 295 | 0] = HEAPU8[$3_1 + 295 | 0] + 1;
                         $0_1 = $54(5, 1);
                         if (!$0_1) {
                          break block187
                         }
                         HEAP8[$0_1 + 4 | 0] = HEAPU8[1050875];
                         $1_1 = HEAPU8[1050871] | HEAPU8[1050872] << 8 | (HEAPU8[1050873] << 16 | HEAPU8[1050874] << 24);
                         HEAP8[$0_1 | 0] = $1_1;
                         HEAP8[$0_1 + 1 | 0] = $1_1 >>> 8;
                         HEAP8[$0_1 + 2 | 0] = $1_1 >>> 16;
                         HEAP8[$0_1 + 3 | 0] = $1_1 >>> 24;
                         $4($3_1 + 24 | 0, 1, 1);
                         HEAP32[$3_1 + 32 >> 2] = 5;
                         HEAP32[$3_1 + 28 >> 2] = $0_1;
                         HEAP32[$3_1 + 24 >> 2] = 5;
                         break block185;
                        }
                        $0_1 = $54(12, 1);
                        if (!$0_1) {
                         break block188
                        }
                        $1_1 = HEAPU8[1050897] | HEAPU8[1050898] << 8 | (HEAPU8[1050899] << 16 | HEAPU8[1050900] << 24);
                        HEAP8[$0_1 + 8 | 0] = $1_1;
                        HEAP8[$0_1 + 9 | 0] = $1_1 >>> 8;
                        HEAP8[$0_1 + 10 | 0] = $1_1 >>> 16;
                        HEAP8[$0_1 + 11 | 0] = $1_1 >>> 24;
                        $1_1 = HEAPU8[1050893] | HEAPU8[1050894] << 8 | (HEAPU8[1050895] << 16 | HEAPU8[1050896] << 24);
                        $5_1 = HEAPU8[1050889] | HEAPU8[1050890] << 8 | (HEAPU8[1050891] << 16 | HEAPU8[1050892] << 24);
                        HEAP8[$0_1 | 0] = $5_1;
                        HEAP8[$0_1 + 1 | 0] = $5_1 >>> 8;
                        HEAP8[$0_1 + 2 | 0] = $5_1 >>> 16;
                        HEAP8[$0_1 + 3 | 0] = $5_1 >>> 24;
                        HEAP8[$0_1 + 4 | 0] = $1_1;
                        HEAP8[$0_1 + 5 | 0] = $1_1 >>> 8;
                        HEAP8[$0_1 + 6 | 0] = $1_1 >>> 16;
                        HEAP8[$0_1 + 7 | 0] = $1_1 >>> 24;
                        $4($3_1 + 24 | 0, 1, 1);
                        HEAP32[$3_1 + 32 >> 2] = 12;
                        HEAP32[$3_1 + 28 >> 2] = $0_1;
                        HEAP32[$3_1 + 24 >> 2] = 12;
                        break block185;
                       }
                       $77(1, 5);
                       wasm2js_trap();
                      }
                      $77($5_1, HEAP32[$4_1 + 8 >> 2]);
                      wasm2js_trap();
                     }
                     $77(1, 12);
                     wasm2js_trap();
                    }
                    block191 : {
                     block189 : {
                      $0_1 = HEAP32[$3_1 + 140 >> 2];
                      $0_1 = (Math_imul(HEAP32[$3_1 + 136 >> 2], 1e3) | 0) / ((($0_1 | 0) <= 1 ? 1 : $0_1) | 0) | 0;
                      $1_1 = HEAP32[$3_1 + 240 >> 2];
                      $1_1 = (Math_imul(HEAP32[$3_1 + 236 >> 2], 1e3) | 0) / ((($1_1 | 0) <= 1 ? 1 : $1_1) | 0) | 0;
                      if (($0_1 | 0) <= ($1_1 | 0)) {
                       if (($0_1 | 0) < ($1_1 | 0)) {
                        break block189
                       }
                       $0_1 = $54(4, 1);
                       if (!$0_1) {
                        break block190
                       }
                       HEAP8[$0_1 | 0] = 68;
                       HEAP8[$0_1 + 1 | 0] = 82;
                       HEAP8[$0_1 + 2 | 0] = 65;
                       HEAP8[$0_1 + 3 | 0] = 87;
                       $4($3_1 + 24 | 0, 1, 1);
                       HEAP32[$3_1 + 32 >> 2] = 4;
                       HEAP32[$3_1 + 28 >> 2] = $0_1;
                       HEAP32[$3_1 + 24 >> 2] = 4;
                       break block191;
                      }
                      HEAP8[$3_1 + 310 | 0] = 14;
                      HEAP16[$3_1 + 312 >> 1] = 0;
                      HEAP8[$3_1 + 290 | 0] = 0;
                      HEAP16[$3_1 + 270 >> 1] = 0;
                      HEAP16[$3_1 + 272 >> 1] = 0;
                      HEAP8[$3_1 + 293 | 0] = 0;
                      HEAP8[$3_1 + 195 | 0] = HEAPU8[$3_1 + 195 | 0] + 1;
                      HEAP32[$3_1 + 252 >> 2] = HEAP32[$3_1 + 252 >> 2] + 1;
                      $0_1 = $54(14, 1);
                      if (!$0_1) {
                       break block192
                      }
                      $1_1 = HEAPU8[1050865] | HEAPU8[1050866] << 8 | (HEAPU8[1050867] << 16 | HEAPU8[1050868] << 24);
                      $5_1 = HEAPU8[1050861] | HEAPU8[1050862] << 8 | (HEAPU8[1050863] << 16 | HEAPU8[1050864] << 24);
                      HEAP8[$0_1 + 6 | 0] = $5_1;
                      HEAP8[$0_1 + 7 | 0] = $5_1 >>> 8;
                      HEAP8[$0_1 + 8 | 0] = $5_1 >>> 16;
                      HEAP8[$0_1 + 9 | 0] = $5_1 >>> 24;
                      HEAP8[$0_1 + 10 | 0] = $1_1;
                      HEAP8[$0_1 + 11 | 0] = $1_1 >>> 8;
                      HEAP8[$0_1 + 12 | 0] = $1_1 >>> 16;
                      HEAP8[$0_1 + 13 | 0] = $1_1 >>> 24;
                      $1_1 = HEAPU8[1050859] | HEAPU8[1050860] << 8 | (HEAPU8[1050861] << 16 | HEAPU8[1050862] << 24);
                      $5_1 = HEAPU8[1050855] | HEAPU8[1050856] << 8 | (HEAPU8[1050857] << 16 | HEAPU8[1050858] << 24);
                      HEAP8[$0_1 | 0] = $5_1;
                      HEAP8[$0_1 + 1 | 0] = $5_1 >>> 8;
                      HEAP8[$0_1 + 2 | 0] = $5_1 >>> 16;
                      HEAP8[$0_1 + 3 | 0] = $5_1 >>> 24;
                      HEAP8[$0_1 + 4 | 0] = $1_1;
                      HEAP8[$0_1 + 5 | 0] = $1_1 >>> 8;
                      HEAP8[$0_1 + 6 | 0] = $1_1 >>> 16;
                      HEAP8[$0_1 + 7 | 0] = $1_1 >>> 24;
                      $4($3_1 + 24 | 0, 1, 1);
                      HEAP32[$3_1 + 32 >> 2] = 14;
                      HEAP32[$3_1 + 28 >> 2] = $0_1;
                      HEAP32[$3_1 + 24 >> 2] = 14;
                      HEAP32[$3_1 + 328 >> 2] = HEAP32[$3_1 + 328 >> 2] + 800;
                      break block191;
                     }
                     HEAP8[$3_1 + 210 | 0] = 14;
                     HEAP16[$3_1 + 212 >> 1] = 0;
                     HEAP8[$3_1 + 190 | 0] = 0;
                     HEAP16[$3_1 + 170 >> 1] = 0;
                     HEAP16[$3_1 + 172 >> 1] = 0;
                     HEAP8[$3_1 + 193 | 0] = 0;
                     HEAP8[$3_1 + 295 | 0] = HEAPU8[$3_1 + 295 | 0] + 1;
                     HEAP32[$3_1 + 152 >> 2] = HEAP32[$3_1 + 152 >> 2] + 1;
                     $0_1 = $54(15, 1);
                     if (!$0_1) {
                      break block193
                     }
                     $1_1 = HEAPU8[1050851] | HEAPU8[1050852] << 8 | (HEAPU8[1050853] << 16 | HEAPU8[1050854] << 24);
                     $5_1 = HEAPU8[1050847] | HEAPU8[1050848] << 8 | (HEAPU8[1050849] << 16 | HEAPU8[1050850] << 24);
                     HEAP8[$0_1 + 7 | 0] = $5_1;
                     HEAP8[$0_1 + 8 | 0] = $5_1 >>> 8;
                     HEAP8[$0_1 + 9 | 0] = $5_1 >>> 16;
                     HEAP8[$0_1 + 10 | 0] = $5_1 >>> 24;
                     HEAP8[$0_1 + 11 | 0] = $1_1;
                     HEAP8[$0_1 + 12 | 0] = $1_1 >>> 8;
                     HEAP8[$0_1 + 13 | 0] = $1_1 >>> 16;
                     HEAP8[$0_1 + 14 | 0] = $1_1 >>> 24;
                     $1_1 = HEAPU8[1050844] | HEAPU8[1050845] << 8 | (HEAPU8[1050846] << 16 | HEAPU8[1050847] << 24);
                     $5_1 = HEAPU8[1050840] | HEAPU8[1050841] << 8 | (HEAPU8[1050842] << 16 | HEAPU8[1050843] << 24);
                     HEAP8[$0_1 | 0] = $5_1;
                     HEAP8[$0_1 + 1 | 0] = $5_1 >>> 8;
                     HEAP8[$0_1 + 2 | 0] = $5_1 >>> 16;
                     HEAP8[$0_1 + 3 | 0] = $5_1 >>> 24;
                     HEAP8[$0_1 + 4 | 0] = $1_1;
                     HEAP8[$0_1 + 5 | 0] = $1_1 >>> 8;
                     HEAP8[$0_1 + 6 | 0] = $1_1 >>> 16;
                     HEAP8[$0_1 + 7 | 0] = $1_1 >>> 24;
                     $4($3_1 + 24 | 0, 1, 1);
                     HEAP32[$3_1 + 32 >> 2] = 15;
                     HEAP32[$3_1 + 28 >> 2] = $0_1;
                     HEAP32[$3_1 + 24 >> 2] = 15;
                    }
                    $11($3_1, 1050748, 10);
                   }
                   global$0 = $4_1 + 16 | 0;
                   break block194;
                  }
                  $77(1, 14);
                  wasm2js_trap();
                 }
                 $77(1, 4);
                 wasm2js_trap();
                }
                $77(1, 15);
                wasm2js_trap();
               }
               break block10;
              }
              $10_1 = 0;
              $5_1 = $3_1 + 120 | 0;
              $0_1 = 1;
              while (1) {
               $1_1 = $5_1 + Math_imul($10_1, 100) | 0;
               block195 : {
                if (HEAPU16[$1_1 + 66 >> 1]) {
                 break block195
                }
                $4_1 = HEAPU8[$1_1 + 90 | 0];
                if ($4_1 - 11 >>> 0 < 2) {
                 break block195
                }
                block196 : {
                 switch ($4_1 - 21 | 0) {
                 case 0:
                 case 2:
                  break block195;
                 default:
                  break block196;
                 };
                }
                $7_1 = HEAP32[$1_1 + 16 >> 2];
                $4_1 = HEAP32[$1_1 + 20 >> 2];
                if (($7_1 | 0) >= ($4_1 | 0)) {
                 break block195
                }
                $7_1 = $7_1 + 12 | 0;
                HEAP32[$1_1 + 16 >> 2] = ($4_1 | 0) < ($7_1 | 0) ? $4_1 : $7_1;
               }
               if (HEAP32[$1_1 + 16 >> 2] <= 0) {
                HEAP32[$1_1 + 16 >> 2] = 1
               }
               $10_1 = 1;
               $1_1 = $0_1;
               $0_1 = 0;
               if ($1_1) {
                continue
               }
               break;
              };
              block197 : {
               if (HEAPU32[$3_1 + 324 >> 2] % 6 | 0) {
                break block197
               }
               $0_1 = HEAP32[$3_1 + 144 >> 2] + 1 | 0;
               $0_1 = ($0_1 | 0) > 0 ? $0_1 : 0;
               HEAP32[$3_1 + 144 >> 2] = ($0_1 | 0) >= 100 ? 100 : $0_1;
               $0_1 = HEAPU8[$3_1 + 189 | 0];
               if ($0_1 >>> 0 > 1) {
                break block197
               }
               $0_1 = HEAP32[$3_1 + 148 >> 2] + (20 << (($0_1 | 0) == 1)) | 0;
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
            block210 : {
             block209 : {
              block208 : {
               block198 : {
                block207 : {
                 block199 : {
                  $0_1 = HEAPU8[$3_1 + 343 | 0] == 2 ? 1 : 2;
                  if ($0_1 >>> 0 > HEAPU8[$3_1 + 195 | 0]) {
                   if ($0_1 >>> 0 <= HEAPU8[$3_1 + 295 | 0]) {
                    break block198
                   }
                   $0_1 = HEAPU8[$3_1 + 349 | 0] + 1 | 0;
                   $1_1 = $0_1 >>> 0 >= 255 ? 255 : $0_1;
                   HEAP8[$3_1 + 349 | 0] = $1_1;
                   $10_1 = $3_1 + 48 | 0;
                   $4_1 = $3_1 + 349 | 0;
                   $7_1 = 0;
                   while (1) {
                    $0_1 = $25_1 + Math_imul($7_1, 100) | 0;
                    HEAP32[$0_1 + 32 >> 2] = 0;
                    HEAP32[$0_1 + 36 >> 2] = 0;
                    HEAP32[$0_1 + 12 >> 2] = 0;
                    HEAP32[$0_1 + 4 >> 2] = 1133772800;
                    HEAP32[$0_1 + 8 >> 2] = 0;
                    $5_1 = $11_1 & 1;
                    HEAPF32[$0_1 >> 2] = $5_1 ? Math_fround(420.0) : Math_fround(660.0);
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
                    HEAP8[$0_1 + 68 | 0] = $5_1 ? 1 : -1;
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
                    $11_1 = HEAP32[(HEAPU8[$0_1 + 91 | 0] << 2) + 1052464 >> 2];
                    HEAP32[$0_1 + 20 >> 2] = $11_1;
                    HEAP32[$0_1 + 16 >> 2] = $11_1;
                    $0_1 = $10_1 + Math_imul($7_1, 36) | 0;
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
                    $11_1 = 0;
                    $7_1 = 1;
                    if ($5_1) {
                     continue
                    }
                    break;
                   };
                   if (HEAPU8[$3_1 + 341 | 0] == 1) {
                    HEAP32[$2_1 + 240 >> 2] = 0;
                    HEAP32[$2_1 + 244 >> 2] = 0;
                    HEAP32[$2_1 + 232 >> 2] = 1e3;
                    HEAP32[$2_1 + 236 >> 2] = 500;
                    $5_1 = $3_1 + 148 | 0;
                    $0_1 = $2_1 + 232 | 0;
                    $7_1 = 0;
                    while (1) {
                     $10_1 = $7_1 + $5_1 | 0;
                     $1_1 = HEAP32[$10_1 >> 2];
                     $6_1 = $10_1;
                     $10_1 = HEAP32[$0_1 >> 2];
                     HEAP32[$6_1 >> 2] = ($1_1 | 0) < ($10_1 | 0) ? $10_1 : $1_1;
                     $0_1 = $0_1 + 4 | 0;
                     $7_1 = $7_1 + 100 | 0;
                     if (($7_1 | 0) != 200) {
                      continue
                     }
                     break;
                    };
                    $1_1 = HEAPU8[$4_1 | 0];
                   }
                   HEAP8[$3_1 + 342 | 0] = 0;
                   HEAP32[$3_1 + 20 >> 2] = 0;
                   HEAP32[$3_1 + 8 >> 2] = 0;
                   HEAP8[$3_1 + 344 | 0] = 0;
                   HEAP32[$3_1 + 320 >> 2] = 5940;
                   HEAP16[$3_1 + 336 >> 1] = 96;
                   if (($1_1 & 255) >>> 0 > 2) {
                    break block199
                   }
                   HEAP32[$2_1 + 120 >> 2] = 1;
                   HEAP32[$2_1 + 116 >> 2] = $4_1;
                   $5_1 = $2_1 + 216 | 0;
                   $7_1 = 0;
                   $1_1 = global$0 - 16 | 0;
                   global$0 = $1_1;
                   block206 : {
                    block203 : {
                     block205 : {
                      block204 : {
                       $6_1 = $2_1 + 116 | 0;
                       block201 : {
                        block200 : {
                         if ($6_1 & 1) {
                          $0_1 = $6_1 >>> 1 | 0;
                          break block200;
                         }
                         $0_1 = HEAPU8[1048788];
                         if (!$0_1) {
                          break block201
                         }
                         $10_1 = 1048788;
                         while (1) {
                          $4_1 = $10_1 + 1 | 0;
                          block202 : {
                           if ($0_1 << 24 >> 24 < 0) {
                            if (($0_1 & 255) == 128) {
                             $0_1 = HEAPU8[$4_1 | 0] | HEAPU8[$4_1 + 1 | 0] << 8;
                             $7_1 = $0_1 + $7_1 | 0;
                             $10_1 = ($0_1 + $4_1 | 0) + 2 | 0;
                             break block202;
                            }
                            $10_1 = ($0_1 & 3) << 24;
                            $10_1 = (($4_1 + (($10_1 << 5 & 1073741824 | $10_1 << 7) >>> 29 | 0) | 0) + ($0_1 >>> 1 & 2) | 0) + ($0_1 >>> 2 & 2) | 0;
                            $11_1 = !$7_1 | $11_1;
                            break block202;
                           }
                           $0_1 = $0_1 & 255;
                           $10_1 = $0_1 + $4_1 | 0;
                           $7_1 = $0_1 + $7_1 | 0;
                          }
                          $0_1 = HEAPU8[$10_1 | 0];
                          if ($0_1) {
                           continue
                          }
                          break;
                         };
                         $0_1 = 0;
                         if ($7_1 >>> 0 < 16 & $11_1) {
                          break block200
                         }
                         $11_1 = 0;
                         $0_1 = $7_1 << 1;
                         if (($0_1 | 0) < 0) {
                          break block203
                         }
                        }
                        if ($0_1) {
                         break block204
                        }
                       }
                       $10_1 = 1;
                       $0_1 = 0;
                       break block205;
                      }
                      $11_1 = 1;
                      $10_1 = $54($0_1, 1);
                      if (!$10_1) {
                       break block203
                      }
                     }
                     HEAP32[$1_1 + 8 >> 2] = 0;
                     HEAP32[$1_1 + 4 >> 2] = $10_1;
                     HEAP32[$1_1 >> 2] = $0_1;
                     if (!$90($1_1, 1053408, 1048788, $6_1)) {
                      break block206
                     }
                     $0_1 = global$0 - 32 | 0;
                     global$0 = $0_1;
                     HEAP32[$0_1 + 4 >> 2] = 86;
                     HEAP32[$0_1 >> 2] = 1053448;
                     HEAP32[$0_1 + 12 >> 2] = 1053432;
                     HEAP32[$0_1 + 8 >> 2] = $1_1 + 15;
                     HEAP32[$0_1 + 24 >> 2] = $0_1 + 8;
                     HEAP32[$0_1 + 28 >> 2] = 32;
                     HEAP32[$0_1 + 16 >> 2] = $0_1;
                     HEAP32[$0_1 + 20 >> 2] = 34;
                     $88(1049065, $0_1 + 16 | 0, 1053536);
                     wasm2js_trap();
                    }
                    $77($11_1, $0_1);
                    wasm2js_trap();
                   }
                   HEAP32[$5_1 + 8 >> 2] = HEAP32[$1_1 + 8 >> 2];
                   $0_1 = HEAP32[$1_1 + 4 >> 2];
                   HEAP32[$5_1 >> 2] = HEAP32[$1_1 >> 2];
                   HEAP32[$5_1 + 4 >> 2] = $0_1;
                   global$0 = $1_1 + 16 | 0;
                   $7_1 = HEAP32[$2_1 + 216 >> 2];
                   $0_1 = HEAP32[$2_1 + 220 >> 2];
                   $1_1 = HEAP32[$2_1 + 224 >> 2];
                   break block207;
                  }
                  HEAP8[$3_1 + 355 | 0] = 0;
                  HEAP8[$3_1 + 344 | 0] = 3;
                  $0_1 = $54(8, 1);
                  if (!$0_1) {
                   break block208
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
                  $11($3_1, 1051045, 7);
                  break block10;
                 }
                 $7_1 = 11;
                 $0_1 = $54(11, 1);
                 if (!$0_1) {
                  break block209
                 }
                 $1_1 = HEAPU8[1050803] | HEAPU8[1050804] << 8 | (HEAPU8[1050805] << 16 | HEAPU8[1050806] << 24);
                 HEAP8[$0_1 + 7 | 0] = $1_1;
                 HEAP8[$0_1 + 8 | 0] = $1_1 >>> 8;
                 HEAP8[$0_1 + 9 | 0] = $1_1 >>> 16;
                 HEAP8[$0_1 + 10 | 0] = $1_1 >>> 24;
                 $1_1 = HEAPU8[1050800] | HEAPU8[1050801] << 8 | (HEAPU8[1050802] << 16 | HEAPU8[1050803] << 24);
                 $4_1 = HEAPU8[1050796] | HEAPU8[1050797] << 8 | (HEAPU8[1050798] << 16 | HEAPU8[1050799] << 24);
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
                $11($3_1, 1050748, 10);
                break block10;
               }
               HEAP8[$3_1 + 355 | 0] = 1;
               HEAP8[$3_1 + 344 | 0] = 3;
               $0_1 = $54(6, 1);
               if (!$0_1) {
                break block210
               }
               $1_1 = HEAPU8[1051037] | HEAPU8[1051038] << 8;
               HEAP8[$0_1 + 4 | 0] = $1_1;
               HEAP8[$0_1 + 5 | 0] = $1_1 >>> 8;
               $1_1 = HEAPU8[1051033] | HEAPU8[1051034] << 8 | (HEAPU8[1051035] << 16 | HEAPU8[1051036] << 24);
               HEAP8[$0_1 | 0] = $1_1;
               HEAP8[$0_1 + 1 | 0] = $1_1 >>> 8;
               HEAP8[$0_1 + 2 | 0] = $1_1 >>> 16;
               HEAP8[$0_1 + 3 | 0] = $1_1 >>> 24;
               $4($3_1 + 24 | 0, 1, 1);
               HEAP32[$3_1 + 32 >> 2] = 6;
               HEAP32[$3_1 + 28 >> 2] = $0_1;
               HEAP32[$3_1 + 24 >> 2] = 6;
               $11($3_1, 1051039, 6);
               break block10;
              }
              $77(1, 8);
              wasm2js_trap();
             }
             $77(1, 11);
             wasm2js_trap();
            }
            $77(1, 6);
            wasm2js_trap();
           }
           if (($0_1 & 65535) == 36) {
            $0_1 = $54(6, 1);
            if (!$0_1) {
             break block211
            }
            $1_1 = HEAPU8[1050762] | HEAPU8[1050763] << 8;
            HEAP8[$0_1 + 4 | 0] = $1_1;
            HEAP8[$0_1 + 5 | 0] = $1_1 >>> 8;
            $1_1 = HEAPU8[1050758] | HEAPU8[1050759] << 8 | (HEAPU8[1050760] << 16 | HEAPU8[1050761] << 24);
            HEAP8[$0_1 | 0] = $1_1;
            HEAP8[$0_1 + 1 | 0] = $1_1 >>> 8;
            HEAP8[$0_1 + 2 | 0] = $1_1 >>> 16;
            HEAP8[$0_1 + 3 | 0] = $1_1 >>> 24;
            $4($3_1 + 24 | 0, 1, 1);
            HEAP32[$3_1 + 32 >> 2] = 6;
            HEAP32[$3_1 + 28 >> 2] = $0_1;
            HEAP32[$3_1 + 24 >> 2] = 6;
            $11($3_1, 1050764, 11);
            $0_1 = HEAPU16[$3_1 + 336 >> 1];
           }
           $1_1 = $0_1;
           $0_1 = $0_1 & 65535;
           HEAP16[$3_1 + 336 >> 1] = $1_1 - (($0_1 | 0) != 0);
           if ($0_1 >>> 0 > 1) {
            break block10
           }
           HEAP32[$3_1 + 32 >> 2] = 0;
           HEAP8[$3_1 + 344 | 0] = 1;
          }
          global$0 = $2_1 + 416 | 0;
          break block212;
         }
         $77(1, 6);
         wasm2js_trap();
        }
        $1($33_1 + 4 | 0, $3_1);
        HEAP32[$32_1 >> 2] = HEAP32[$32_1 >> 2] + 1;
        $0_1 = HEAP32[$33_1 + 4 >> 2];
        if (($0_1 | 0) == -1) {
         break block1
        }
       }
       $1_1 = HEAP32[$33_1 + 12 >> 2];
       HEAP32[$47_1 + 4 >> 2] = HEAP32[$33_1 + 8 >> 2];
       HEAP32[$47_1 + 8 >> 2] = $1_1;
       HEAP32[$47_1 >> 2] = $0_1;
       global$0 = $33_1 + 16 | 0;
       break block213;
      }
      $101(1050284);
      wasm2js_trap();
     }
     $77(1, 2);
     wasm2js_trap();
    }
    $61();
    wasm2js_trap();
   }
   $0_1 = $3(HEAP32[$24_1 + 20 >> 2], HEAP32[$24_1 + 24 >> 2]);
   $4($47_1, 1, 1);
  }
  global$0 = $24_1 + 48 | 0;
  return $0_1 | 0;
 }
 
 function $49() {
  return $3(1052128, 21) | 0;
 }
 
 function $50($0_1, $1_1, $2_1, $3_1) {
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
             $2_1 = $55($2_1, $3_1);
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
              if (($5_1 | 0) == HEAP32[264327]) {
               break block5
              }
              if (($5_1 | 0) != HEAP32[264326]) {
               $8_1 = HEAP32[$5_1 + 4 >> 2];
               if ($8_1 & 2) {
                break block4
               }
               $8_1 = $8_1 & -8;
               $4_1 = $8_1 + $4_1 | 0;
               if ($4_1 >>> 0 < $1_1 >>> 0) {
                break block4
               }
               $58($5_1, $8_1);
               $5_1 = $4_1 - $1_1 | 0;
               if ($5_1 >>> 0 >= 16) {
                HEAP32[$6_1 >> 2] = $1_1 | HEAP32[$6_1 >> 2] & 1 | 2;
                $1_1 = $1_1 + $7_1 | 0;
                HEAP32[$1_1 + 4 >> 2] = $5_1 | 3;
                $4_1 = $4_1 + $7_1 | 0;
                HEAP32[$4_1 + 4 >> 2] = HEAP32[$4_1 + 4 >> 2] | 1;
                $59($1_1, $5_1);
                break block6;
               }
               HEAP32[$6_1 >> 2] = $4_1 | HEAP32[$6_1 >> 2] & 1 | 2;
               $1_1 = $4_1 + $7_1 | 0;
               HEAP32[$1_1 + 4 >> 2] = HEAP32[$1_1 + 4 >> 2] | 1;
               break block6;
              }
              $4_1 = $4_1 + HEAP32[264324] | 0;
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
              HEAP32[264326] = $1_1;
              HEAP32[264324] = $5_1;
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
             $59($1_1, $4_1);
             break block6;
            }
            $4_1 = $4_1 + HEAP32[264325] | 0;
            if ($4_1 >>> 0 > $1_1 >>> 0) {
             break block8
            }
            break block4;
           }
           $3_1 = $1_1 >>> 0 > $3_1 >>> 0 ? $3_1 : $1_1;
           if ($3_1) {
            $115($2_1, $0_1, $3_1)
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
           $83(1053164, 46, 1053212);
           wasm2js_trap();
          }
          $83(1053100, 46, 1053148);
          wasm2js_trap();
         }
         $83(1053164, 46, 1053212);
         wasm2js_trap();
        }
        $83(1053100, 46, 1053148);
        wasm2js_trap();
       }
       HEAP32[$6_1 >> 2] = $1_1 | $8_1 & 1 | 2;
       $5_1 = $1_1 + $7_1 | 0;
       $1_1 = $4_1 - $1_1 | 0;
       HEAP32[$5_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[264325] = $1_1;
       HEAP32[264327] = $5_1;
      }
      if (!$7_1) {
       break block4
      }
      break block2;
     }
     $1_1 = $56($3_1);
     if (!$1_1) {
      break block3
     }
     $2_1 = HEAP32[$6_1 >> 2];
     $2_1 = ($2_1 & 3 ? -4 : -8) + ($2_1 & -8) | 0;
     $2_1 = $2_1 >>> 0 > $3_1 >>> 0 ? $3_1 : $2_1;
     if ($2_1) {
      $115($1_1, $0_1, $2_1)
     }
     $2_1 = $1_1;
    }
    $57($0_1);
   }
   $0_1 = $2_1;
  }
  return $0_1;
 }
 
 function $51($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $4_1 = $2_1;
  $2_1 = $1_1 + $2_1 | 0;
  if ($4_1 >>> 0 > $2_1 >>> 0) {
   $77(0, 0);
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
       $1_1 = $50($8_1, $6_1, 1, $2_1);
       break block1;
      }
      if (!$2_1) {
       $1_1 = 1;
       break block2;
      }
      $1_1 = $54($2_1, 1);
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
   $77(HEAP32[$3_1 + 8 >> 2], HEAP32[$3_1 + 12 >> 2]);
   wasm2js_trap();
  }
  $1_1 = HEAP32[$3_1 + 8 >> 2];
  HEAP32[$0_1 >> 2] = $4_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $3_1 + 16 | 0;
 }
 
 function $52($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $5_1 = global$0 - 32 | 0;
  global$0 = $5_1;
  $7_1 = HEAP32[264219];
  HEAP32[264219] = $7_1 + 1;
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
          if (HEAPU8[1056856]) {
           break block
          }
          HEAP8[1056856] = 1;
          HEAP32[264213] = HEAP32[264213] + 1;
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
        $6_1 = HEAP32[264216];
        if (($6_1 | 0) < 0) {
         break block1
        }
        $7_1 = $6_1 + 1 | 0;
        if (($6_1 | 0) > ($7_1 | 0)) {
         break block4
        }
        HEAP32[264216] = $7_1;
        if (!HEAP32[264217]) {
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
        FUNCTION_TABLE[HEAP32[HEAP32[264218] + 20 >> 2]](HEAP32[264217], $5_1 + 16 | 0);
        break block5;
       }
       FUNCTION_TABLE[HEAP32[$1_1 + 24 >> 2]]($5_1, $0_1);
       wasm2js_trap();
      }
      $0_1 = HEAP32[264216];
      HEAP32[264216] = $0_1 - 1;
      if (($0_1 | 0) <= 0) {
       break block6
      }
      HEAP8[1056856] = 0;
      if ($3_1) {
       break block7
      }
     }
     wasm2js_trap();
    }
    $0_1 = global$0 - 16 | 0;
    global$0 = $0_1;
    HEAP32[$0_1 + 4 >> 2] = 28;
    HEAP32[$0_1 >> 2] = 1053228;
    HEAP32[$0_1 + 8 >> 2] = $0_1;
    HEAP32[$0_1 + 12 >> 2] = 34;
    $88(1049069, $0_1 + 8 | 0, 1053256);
    wasm2js_trap();
   }
   $88(1053316, 77, 1053356);
   wasm2js_trap();
  }
  wasm2js_trap();
 }
 
 function $53($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP8[1057332] = 1;
 }
 
 function $54($0_1, $1_1) {
  if ($1_1 >>> 0 >= 9) {
   return $55($1_1, $0_1)
  }
  return $56($0_1);
 }
 
 function $55($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $0_1 = $0_1 >>> 0 <= 16 ? 16 : $0_1;
  block : {
   if (-65587 - $0_1 >>> 0 <= $1_1 >>> 0) {
    break block
   }
   $4_1 = $1_1 >>> 0 < 11 ? 16 : $1_1 + 11 & -8;
   $2_1 = $56(($4_1 + $0_1 | 0) + 12 | 0);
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
     $59($1_1, $2_1);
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
    $59($1_1, $4_1);
   }
   $3_1 = $0_1 + 8 | 0;
  }
  return $3_1;
 }
 
 function $56($0_1) {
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
      $8_1 = HEAP32[264323];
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
          $4_1 = HEAP32[264322];
          $5_1 = $0_1 >>> 0 < 11 ? 16 : $0_1 + 11 & 504;
          $0_1 = $5_1 >>> 3 | 0;
          $1_1 = $4_1 >>> $0_1 | 0;
          if ($1_1 & 3) {
           $6_1 = $0_1 + (($1_1 ^ -1) & 1) | 0;
           $1_1 = $6_1 << 3;
           $0_1 = $1_1 + 1057024 | 0;
           $2_1 = HEAP32[$1_1 + 1057032 >> 2];
           $3_1 = HEAP32[$2_1 + 8 >> 2];
           if (($0_1 | 0) == ($3_1 | 0)) {
            break block3
           }
           HEAP32[$3_1 + 12 >> 2] = $0_1;
           HEAP32[$0_1 + 8 >> 2] = $3_1;
           break block4;
          }
          if (HEAPU32[264324] >= $5_1 >>> 0) {
           break block1
          }
          if ($1_1) {
           break block5
          }
          $0_1 = HEAP32[264323];
          if (!$0_1) {
           break block1
          }
          if ($0_1) {
           $0_1 = 31 - Math_clz32($0_1 - 1 ^ $0_1) | 0
          } else {
           $0_1 = 32
          }
          $1_1 = HEAP32[($0_1 << 2) + 1056880 >> 2];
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
            $1_1 = (HEAP32[$2_1 + 28 >> 2] << 2) + 1056880 | 0;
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
         (wasm2js_i32$0 = 1057288, wasm2js_i32$1 = __wasm_rotl_i32($6_1) & $4_1), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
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
       $2_1 = $1_1 + 1057024 | 0;
       $0_1 = HEAP32[$1_1 + 1057032 >> 2];
       $3_1 = HEAP32[$0_1 + 8 >> 2];
       block12 : {
        if (($2_1 | 0) != ($3_1 | 0)) {
         HEAP32[$3_1 + 12 >> 2] = $2_1;
         HEAP32[$2_1 + 8 >> 2] = $3_1;
         break block12;
        }
        (wasm2js_i32$0 = 1057288, wasm2js_i32$1 = __wasm_rotl_i32($6_1) & $4_1), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
       }
       HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
       $7_1 = $0_1 + $5_1 | 0;
       $6_1 = $1_1 - $5_1 | 0;
       HEAP32[$7_1 + 4 >> 2] = $6_1 | 1;
       HEAP32[$0_1 + $1_1 >> 2] = $6_1;
       $2_1 = HEAP32[264324];
       if ($2_1) {
        $1_1 = HEAP32[264326];
        $4_1 = HEAP32[264322];
        $3_1 = 1 << ($2_1 >>> 3);
        block13 : {
         if (!($4_1 & $3_1)) {
          HEAP32[264322] = $3_1 | $4_1;
          $3_1 = ($2_1 & -8) + 1057024 | 0;
          $4_1 = $3_1;
          break block13;
         }
         $2_1 = $2_1 & -8;
         $4_1 = $2_1 + 1057024 | 0;
         $3_1 = HEAP32[$2_1 + 1057032 >> 2];
        }
        HEAP32[$4_1 + 8 >> 2] = $1_1;
        HEAP32[$3_1 + 12 >> 2] = $1_1;
        HEAP32[$1_1 + 12 >> 2] = $4_1;
        HEAP32[$1_1 + 8 >> 2] = $3_1;
       }
       $0_1 = $0_1 + 8 | 0;
       HEAP32[264326] = $7_1;
       HEAP32[264324] = $6_1;
       break block;
      }
      (wasm2js_i32$0 = 1057292, wasm2js_i32$1 = HEAP32[264323] & __wasm_rotl_i32(HEAP32[$2_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
     }
     block16 : {
      block14 : {
       if ($3_1 >>> 0 >= 16) {
        HEAP32[$2_1 + 4 >> 2] = $5_1 | 3;
        $6_1 = $2_1 + $5_1 | 0;
        HEAP32[$6_1 + 4 >> 2] = $3_1 | 1;
        HEAP32[$3_1 + $6_1 >> 2] = $3_1;
        $1_1 = HEAP32[264324];
        if (!$1_1) {
         break block14
        }
        $0_1 = HEAP32[264326];
        $4_1 = HEAP32[264322];
        $7_1 = 1 << ($1_1 >>> 3);
        block15 : {
         if (!($4_1 & $7_1)) {
          HEAP32[264322] = $4_1 | $7_1;
          $4_1 = ($1_1 & -8) + 1057024 | 0;
          $1_1 = $4_1;
          break block15;
         }
         $4_1 = $1_1 & -8;
         $1_1 = $4_1 + 1057024 | 0;
         $4_1 = HEAP32[$4_1 + 1057032 >> 2];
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
      HEAP32[264326] = $6_1;
      HEAP32[264324] = $3_1;
     }
     $0_1 = $2_1 + 8 | 0;
     if (!$0_1) {
      break block1
     }
     break block;
    }
    $3_1 = 0 - $5_1 | 0;
    $2_1 = HEAP32[($7_1 << 2) + 1056880 >> 2];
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
       $0_1 = HEAP32[($0_1 << 2) + 1056880 >> 2];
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
    $0_1 = HEAP32[264324];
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
      $2_1 = (HEAP32[$1_1 + 28 >> 2] << 2) + 1056880 | 0;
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
     (wasm2js_i32$0 = 1057292, wasm2js_i32$1 = HEAP32[264323] & __wasm_rotl_i32(HEAP32[$1_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
    }
    block26 : {
     if ($3_1 >>> 0 >= 16) {
      HEAP32[$1_1 + 4 >> 2] = $5_1 | 3;
      $0_1 = $1_1 + $5_1 | 0;
      HEAP32[$0_1 + 4 >> 2] = $3_1 | 1;
      HEAP32[$0_1 + $3_1 >> 2] = $3_1;
      if ($3_1 >>> 0 >= 256) {
       $60($0_1, $3_1);
       break block26;
      }
      $2_1 = HEAP32[264322];
      $4_1 = 1 << ($3_1 >>> 3);
      block27 : {
       if (!($2_1 & $4_1)) {
        HEAP32[264322] = $2_1 | $4_1;
        $3_1 = ($3_1 & 248) + 1057024 | 0;
        $2_1 = $3_1;
        break block27;
       }
       $4_1 = $3_1 & 248;
       $2_1 = $4_1 + 1057024 | 0;
       $3_1 = HEAP32[$4_1 + 1057032 >> 2];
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
        $1_1 = HEAP32[264324];
        if ($1_1 >>> 0 < $5_1 >>> 0) {
         $0_1 = HEAP32[264325];
         if ($0_1 >>> 0 <= $5_1 >>> 0) {
          $0_1 = $9_1 + 4 | 0;
          block29 : {
           block28 : {
            $1_1 = $5_1 + 65583 & -65536;
            if (!$1_1) {
             break block28
            }
            $4_1 = HEAPU8[1057333];
            HEAP8[1057333] = 1;
            $2_1 = 1057344;
            if ($1_1 >>> 0 > 56768) {
             break block28
            }
            if ($4_1) {
             break block28
            }
            $3_1 = 56768;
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
          $0_1 = $4_1 + HEAP32[264328] | 0;
          HEAP32[264328] = $0_1;
          $2_1 = HEAP32[264329];
          HEAP32[264329] = $0_1 >>> 0 > $2_1 >>> 0 ? $0_1 : $2_1;
          block31 : {
           block30 : {
            $2_1 = HEAP32[264327];
            if ($2_1) {
             $0_1 = 1057008;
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
            $0_1 = HEAP32[264331];
            if (!($0_1 >>> 0 <= $1_1 >>> 0 ? $0_1 : 0)) {
             HEAP32[264331] = $1_1
            }
            HEAP32[264332] = 4095;
            HEAP32[264255] = $6_1;
            HEAP32[264253] = $4_1;
            HEAP32[264252] = $1_1;
            HEAP32[264259] = 1057024;
            HEAP32[264261] = 1057032;
            HEAP32[264258] = 1057024;
            HEAP32[264263] = 1057040;
            HEAP32[264260] = 1057032;
            HEAP32[264265] = 1057048;
            HEAP32[264262] = 1057040;
            HEAP32[264267] = 1057056;
            HEAP32[264264] = 1057048;
            HEAP32[264269] = 1057064;
            HEAP32[264266] = 1057056;
            HEAP32[264271] = 1057072;
            HEAP32[264268] = 1057064;
            HEAP32[264273] = 1057080;
            HEAP32[264270] = 1057072;
            HEAP32[264275] = 1057088;
            HEAP32[264272] = 1057080;
            HEAP32[264274] = 1057088;
            HEAP32[264277] = 1057096;
            HEAP32[264276] = 1057096;
            HEAP32[264279] = 1057104;
            HEAP32[264278] = 1057104;
            HEAP32[264281] = 1057112;
            HEAP32[264280] = 1057112;
            HEAP32[264283] = 1057120;
            HEAP32[264282] = 1057120;
            HEAP32[264285] = 1057128;
            HEAP32[264284] = 1057128;
            HEAP32[264287] = 1057136;
            HEAP32[264286] = 1057136;
            HEAP32[264289] = 1057144;
            HEAP32[264288] = 1057144;
            HEAP32[264291] = 1057152;
            HEAP32[264293] = 1057160;
            HEAP32[264290] = 1057152;
            HEAP32[264295] = 1057168;
            HEAP32[264292] = 1057160;
            HEAP32[264297] = 1057176;
            HEAP32[264294] = 1057168;
            HEAP32[264299] = 1057184;
            HEAP32[264296] = 1057176;
            HEAP32[264301] = 1057192;
            HEAP32[264298] = 1057184;
            HEAP32[264303] = 1057200;
            HEAP32[264300] = 1057192;
            HEAP32[264305] = 1057208;
            HEAP32[264302] = 1057200;
            HEAP32[264307] = 1057216;
            HEAP32[264304] = 1057208;
            HEAP32[264309] = 1057224;
            HEAP32[264306] = 1057216;
            HEAP32[264311] = 1057232;
            HEAP32[264308] = 1057224;
            HEAP32[264313] = 1057240;
            HEAP32[264310] = 1057232;
            HEAP32[264315] = 1057248;
            HEAP32[264312] = 1057240;
            HEAP32[264317] = 1057256;
            HEAP32[264314] = 1057248;
            HEAP32[264319] = 1057264;
            HEAP32[264316] = 1057256;
            HEAP32[264321] = 1057272;
            HEAP32[264318] = 1057264;
            $0_1 = $1_1 + 15 & -8;
            $2_1 = $0_1 - 8 | 0;
            HEAP32[264327] = $2_1;
            HEAP32[264320] = 1057272;
            $4_1 = $4_1 - 40 | 0;
            $0_1 = ($4_1 + ($1_1 - $0_1 | 0) | 0) + 8 | 0;
            HEAP32[264325] = $0_1;
            HEAP32[$2_1 + 4 >> 2] = $0_1 | 1;
            HEAP32[($1_1 + $4_1 | 0) + 4 >> 2] = 40;
            HEAP32[264330] = 2097152;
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
          $0_1 = HEAP32[264331];
          HEAP32[264331] = $0_1 >>> 0 < $1_1 >>> 0 ? $0_1 : $1_1;
          $3_1 = $1_1 + $4_1 | 0;
          $0_1 = 1057008;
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
           $0_1 = 1057008;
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
           HEAP32[264327] = $3_1;
           $8_1 = $4_1 - 40 | 0;
           $0_1 = ($8_1 + ($1_1 - $0_1 | 0) | 0) + 8 | 0;
           HEAP32[264325] = $0_1;
           HEAP32[$3_1 + 4 >> 2] = $0_1 | 1;
           HEAP32[($1_1 + $8_1 | 0) + 4 >> 2] = 40;
           HEAP32[264330] = 2097152;
           $0_1 = ($7_1 - 32 & -8) - 8 | 0;
           $3_1 = $0_1 >>> 0 < $2_1 + 16 >>> 0 ? $2_1 : $0_1;
           HEAP32[$3_1 + 4 >> 2] = 27;
           $8_1 = HEAP32[264253];
           $11_1 = HEAP32[264252];
           $0_1 = HEAP32[264255];
           $10_1 = $3_1 + 16 | 0;
           HEAP32[$10_1 >> 2] = HEAP32[264254];
           HEAP32[$10_1 + 4 >> 2] = $0_1;
           $0_1 = $3_1 + 8 | 0;
           HEAP32[$0_1 >> 2] = $11_1;
           HEAP32[$0_1 + 4 >> 2] = $8_1;
           HEAP32[264255] = $6_1;
           HEAP32[264253] = $4_1;
           HEAP32[264252] = $1_1;
           HEAP32[264254] = $0_1;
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
            $60($2_1, $0_1);
            break block32;
           }
           $1_1 = HEAP32[264322];
           $4_1 = 1 << ($0_1 >>> 3);
           block37 : {
            if (!($1_1 & $4_1)) {
             HEAP32[264322] = $1_1 | $4_1;
             $0_1 = ($0_1 & 248) + 1057024 | 0;
             $1_1 = $0_1;
             break block37;
            }
            $0_1 = $0_1 & 248;
            $1_1 = $0_1 + 1057024 | 0;
            $0_1 = HEAP32[$0_1 + 1057032 >> 2];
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
          if (HEAP32[264327] == ($3_1 | 0)) {
           break block38
          }
          if (HEAP32[264326] == ($3_1 | 0)) {
           break block39
          }
          $2_1 = HEAP32[$3_1 + 4 >> 2];
          if (($2_1 & 3) == 1) {
           $1_1 = $2_1 & -8;
           $58($3_1, $1_1);
           $5_1 = $1_1 + $5_1 | 0;
           $3_1 = $1_1 + $3_1 | 0;
           $2_1 = HEAP32[$3_1 + 4 >> 2];
          }
          HEAP32[$3_1 + 4 >> 2] = $2_1 & -2;
          HEAP32[$0_1 + 4 >> 2] = $5_1 | 1;
          HEAP32[$0_1 + $5_1 >> 2] = $5_1;
          if ($5_1 >>> 0 >= 256) {
           $60($0_1, $5_1);
           break block40;
          }
          $1_1 = HEAP32[264322];
          $2_1 = 1 << ($5_1 >>> 3);
          block41 : {
           if (!($1_1 & $2_1)) {
            HEAP32[264322] = $1_1 | $2_1;
            $5_1 = ($5_1 & 248) + 1057024 | 0;
            $3_1 = $5_1;
            break block41;
           }
           $1_1 = $5_1 & 248;
           $3_1 = $1_1 + 1057024 | 0;
           $5_1 = HEAP32[$1_1 + 1057032 >> 2];
          }
          HEAP32[$3_1 + 8 >> 2] = $0_1;
          HEAP32[$5_1 + 12 >> 2] = $0_1;
          HEAP32[$0_1 + 12 >> 2] = $3_1;
          HEAP32[$0_1 + 8 >> 2] = $5_1;
          break block40;
         }
         $1_1 = $0_1 - $5_1 | 0;
         HEAP32[264325] = $1_1;
         $0_1 = HEAP32[264327];
         $2_1 = $0_1 + $5_1 | 0;
         HEAP32[264327] = $2_1;
         HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
         HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
         $0_1 = $0_1 + 8 | 0;
         break block;
        }
        $0_1 = HEAP32[264326];
        $2_1 = $1_1 - $5_1 | 0;
        block42 : {
         if ($2_1 >>> 0 <= 15) {
          HEAP32[264326] = 0;
          HEAP32[264324] = 0;
          HEAP32[$0_1 + 4 >> 2] = $1_1 | 3;
          $1_1 = $0_1 + $1_1 | 0;
          HEAP32[$1_1 + 4 >> 2] = HEAP32[$1_1 + 4 >> 2] | 1;
          break block42;
         }
         HEAP32[264324] = $2_1;
         $4_1 = $0_1 + $5_1 | 0;
         HEAP32[264326] = $4_1;
         HEAP32[$4_1 + 4 >> 2] = $2_1 | 1;
         HEAP32[$0_1 + $1_1 >> 2] = $2_1;
         HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
        }
        $0_1 = $0_1 + 8 | 0;
        break block;
       }
       HEAP32[$0_1 + 4 >> 2] = $4_1 + $7_1;
       $0_1 = HEAP32[264327];
       $1_1 = $0_1 + 15 & -8;
       $2_1 = $1_1 - 8 | 0;
       HEAP32[264327] = $2_1;
       $4_1 = $4_1 + HEAP32[264325] | 0;
       $1_1 = ($4_1 + ($0_1 - $1_1 | 0) | 0) + 8 | 0;
       HEAP32[264325] = $1_1;
       HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[($0_1 + $4_1 | 0) + 4 >> 2] = 40;
       HEAP32[264330] = 2097152;
       break block32;
      }
      HEAP32[264327] = $0_1;
      $1_1 = HEAP32[264325] + $5_1 | 0;
      HEAP32[264325] = $1_1;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      break block40;
     }
     HEAP32[264326] = $0_1;
     $1_1 = HEAP32[264324] + $5_1 | 0;
     HEAP32[264324] = $1_1;
     HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
     HEAP32[$0_1 + $1_1 >> 2] = $1_1;
    }
    $0_1 = $4_1 + 8 | 0;
    break block;
   }
   $0_1 = 0;
   $1_1 = HEAP32[264325];
   if ($1_1 >>> 0 <= $5_1 >>> 0) {
    break block
   }
   $1_1 = $1_1 - $5_1 | 0;
   HEAP32[264325] = $1_1;
   $0_1 = HEAP32[264327];
   $2_1 = $0_1 + $5_1 | 0;
   HEAP32[264327] = $2_1;
   HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
   HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
   $0_1 = $0_1 + 8 | 0;
  }
  global$0 = $9_1 + 16 | 0;
  return $0_1;
 }
 
 function $57($0_1) {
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
    if (($1_1 | 0) == HEAP32[264326]) {
     if ((HEAP32[$2_1 + 4 >> 2] & 3) != 3) {
      break block
     }
     HEAP32[264324] = $0_1;
     HEAP32[$2_1 + 4 >> 2] = HEAP32[$2_1 + 4 >> 2] & -2;
     HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
     HEAP32[$2_1 >> 2] = $0_1;
     return;
    }
    $58($1_1, $3_1);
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
           if (($2_1 | 0) == HEAP32[264327]) {
            break block2
           }
           if (($2_1 | 0) == HEAP32[264326]) {
            break block3
           }
           $4_1 = $2_1;
           $2_1 = $3_1 & -8;
           $58($4_1, $2_1);
           $0_1 = $0_1 + $2_1 | 0;
           HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
           HEAP32[$0_1 + $1_1 >> 2] = $0_1;
           if (HEAP32[264326] != ($1_1 | 0)) {
            break block4
           }
           HEAP32[264324] = $0_1;
           return;
          }
          HEAP32[$2_1 + 4 >> 2] = $3_1 & -2;
          HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
          HEAP32[$0_1 + $1_1 >> 2] = $0_1;
         }
         if ($0_1 >>> 0 < 256) {
          break block5
         }
         $60($1_1, $0_1);
         $0_1 = HEAP32[264332] - 1 | 0;
         HEAP32[264332] = $0_1;
         if ($0_1) {
          break block1
         }
         $0_1 = HEAP32[264254];
         if ($0_1) {
          break block6
         }
         $0_1 = 4095;
         break block7;
        }
        HEAP32[264327] = $1_1;
        $0_1 = HEAP32[264325] + $0_1 | 0;
        HEAP32[264325] = $0_1;
        HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
        if (HEAP32[264326] == ($1_1 | 0)) {
         HEAP32[264324] = 0;
         HEAP32[264326] = 0;
        }
        $2_1 = HEAP32[264330];
        if ($2_1 >>> 0 >= $0_1 >>> 0) {
         break block1
        }
        $0_1 = HEAP32[264327];
        if (!$0_1) {
         break block1
        }
        $3_1 = HEAP32[264325];
        if ($3_1 >>> 0 < 41) {
         break block8
        }
        $1_1 = 1057008;
        while (1) {
         $4_1 = HEAP32[$1_1 >> 2];
         if ($0_1 >>> 0 >= $4_1 >>> 0 & $0_1 >>> 0 < HEAP32[$1_1 + 4 >> 2] + $4_1 >>> 0) {
          break block8
         }
         $1_1 = HEAP32[$1_1 + 8 >> 2];
         continue;
        };
       }
       HEAP32[264326] = $1_1;
       $0_1 = HEAP32[264324] + $0_1 | 0;
       HEAP32[264324] = $0_1;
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
     HEAP32[264332] = $0_1;
     return;
    }
    $2_1 = HEAP32[264322];
    $3_1 = 1 << ($0_1 >>> 3);
    block9 : {
     if (!($2_1 & $3_1)) {
      HEAP32[264322] = $2_1 | $3_1;
      $0_1 = ($0_1 & 248) + 1057024 | 0;
      $2_1 = $0_1;
      break block9;
     }
     $0_1 = $0_1 & 248;
     $2_1 = $0_1 + 1057024 | 0;
     $0_1 = HEAP32[$0_1 + 1057032 >> 2];
    }
    HEAP32[$2_1 + 8 >> 2] = $1_1;
    HEAP32[$0_1 + 12 >> 2] = $1_1;
    HEAP32[$1_1 + 12 >> 2] = $2_1;
    HEAP32[$1_1 + 8 >> 2] = $0_1;
    return;
   }
   $0_1 = HEAP32[264254];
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
   HEAP32[264332] = $0_1;
   if ($2_1 >>> 0 >= $3_1 >>> 0) {
    break block1
   }
   HEAP32[264330] = -1;
  }
 }
 
 function $58($0_1, $1_1) {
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
       $1_1 = (HEAP32[$0_1 + 28 >> 2] << 2) + 1056880 | 0;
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
     (wasm2js_i32$0 = 1057288, wasm2js_i32$1 = HEAP32[264322] & __wasm_rotl_i32($1_1 >>> 3 | 0)), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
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
  (wasm2js_i32$0 = 1057292, wasm2js_i32$1 = HEAP32[264323] & __wasm_rotl_i32(HEAP32[$0_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
 }
 
 function $59($0_1, $1_1) {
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
     if (($0_1 | 0) == HEAP32[264326]) {
      if ((HEAP32[$2_1 + 4 >> 2] & 3) != 3) {
       break block
      }
      HEAP32[264324] = $1_1;
      HEAP32[$2_1 + 4 >> 2] = HEAP32[$2_1 + 4 >> 2] & -2;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      HEAP32[$2_1 >> 2] = $1_1;
      return;
     }
     $58($0_1, $3_1);
    }
    block2 : {
     $3_1 = HEAP32[$2_1 + 4 >> 2];
     block4 : {
      if (!($3_1 & 2)) {
       if (($2_1 | 0) == HEAP32[264327]) {
        break block2
       }
       if (($2_1 | 0) == HEAP32[264326]) {
        break block3
       }
       $4_1 = $2_1;
       $2_1 = $3_1 & -8;
       $58($4_1, $2_1);
       $1_1 = $1_1 + $2_1 | 0;
       HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[$0_1 + $1_1 >> 2] = $1_1;
       if (HEAP32[264326] != ($0_1 | 0)) {
        break block4
       }
       HEAP32[264324] = $1_1;
       return;
      }
      HEAP32[$2_1 + 4 >> 2] = $3_1 & -2;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      HEAP32[$0_1 + $1_1 >> 2] = $1_1;
     }
     if ($1_1 >>> 0 >= 256) {
      $60($0_1, $1_1);
      return;
     }
     $2_1 = HEAP32[264322];
     $3_1 = 1 << ($1_1 >>> 3);
     block5 : {
      if (!($2_1 & $3_1)) {
       HEAP32[264322] = $2_1 | $3_1;
       $1_1 = ($1_1 & 248) + 1057024 | 0;
       $2_1 = $1_1;
       break block5;
      }
      $1_1 = $1_1 & 248;
      $2_1 = $1_1 + 1057024 | 0;
      $1_1 = HEAP32[$1_1 + 1057032 >> 2];
     }
     HEAP32[$2_1 + 8 >> 2] = $0_1;
     HEAP32[$1_1 + 12 >> 2] = $0_1;
     HEAP32[$0_1 + 12 >> 2] = $2_1;
     HEAP32[$0_1 + 8 >> 2] = $1_1;
     return;
    }
    HEAP32[264327] = $0_1;
    $1_1 = HEAP32[264325] + $1_1 | 0;
    HEAP32[264325] = $1_1;
    HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
    if (HEAP32[264326] != ($0_1 | 0)) {
     break block1
    }
    HEAP32[264324] = 0;
    HEAP32[264326] = 0;
   }
   return;
  }
  HEAP32[264326] = $0_1;
  $1_1 = HEAP32[264324] + $1_1 | 0;
  HEAP32[264324] = $1_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
  HEAP32[$0_1 + $1_1 >> 2] = $1_1;
 }
 
 function $60($0_1, $1_1) {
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
  $3_1 = ($0_1 << 2) + 1056880 | 0;
  $4_1 = 1 << $0_1;
  if (!($4_1 & HEAP32[264323])) {
   HEAP32[$3_1 >> 2] = $2_1;
   HEAP32[$2_1 + 24 >> 2] = $3_1;
   HEAP32[$2_1 + 12 >> 2] = $2_1;
   HEAP32[$2_1 + 8 >> 2] = $2_1;
   HEAP32[264323] = $4_1 | HEAP32[264323];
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
 
 function $61() {
  var $0_1 = 0;
  $0_1 = global$0 - 16 | 0;
  global$0 = $0_1;
  HEAP32[$0_1 >> 2] = $0_1 + 15;
  HEAP32[$0_1 + 4 >> 2] = 11;
  $88(1048990, $0_1, 1050104);
  wasm2js_trap();
 }
 
 function $62($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0;
  $0_1 = global$0 - 16 | 0;
  global$0 = $0_1;
  $3_1 = FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1053288, 11) | 0;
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
     $3_1 = FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1053817, 2) | 0;
     break block;
    }
    $3_1 = FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1053744, 1) | 0;
   }
   $1_1 = $3_1;
   HEAP8[$2_1 + 4 | 0] = $1_1;
  }
  global$0 = $0_1 + 16 | 0;
  return $1_1 & 1;
 }
 
 function $63($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $1_1 = HEAP32[263274];
  HEAP32[$0_1 + 8 >> 2] = 0 | HEAP32[263273];
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $1_1 = HEAP32[263272];
  HEAP32[$0_1 >> 2] = HEAP32[263271];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
 }
 
 function $64($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $1_1 = HEAP32[263270];
  HEAP32[$0_1 + 8 >> 2] = 0 | HEAP32[263269];
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $1_1 = HEAP32[263268];
  HEAP32[$0_1 >> 2] = HEAP32[263267];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
 }
 
 function $65($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  if (HEAP32[$0_1 >> 2] != -1) {
   return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], HEAP32[$0_1 + 4 >> 2], HEAP32[$0_1 + 8 >> 2]) | 0
  }
  $0_1 = HEAP32[HEAP32[$0_1 + 12 >> 2] >> 2];
  return $90(HEAP32[$1_1 >> 2], HEAP32[$1_1 + 4 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $66($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP32[$0_1 + 4 >> 2] = 1053272;
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $67($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0;
  $2_1 = $0_1;
  $0_1 = HEAP32[$1_1 + 4 >> 2];
  HEAP32[$2_1 >> 2] = HEAP32[$1_1 >> 2];
  HEAP32[$2_1 + 4 >> 2] = $0_1;
 }
 
 function $68($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0;
  $2_1 = HEAP32[$1_1 + 4 >> 2];
  $3_1 = HEAP32[$1_1 >> 2];
  $1_1 = $54(8, 4);
  if (!$1_1) {
   $78(4, 8);
   wasm2js_trap();
  }
  HEAP32[$1_1 + 4 >> 2] = $2_1;
  HEAP32[$1_1 >> 2] = $3_1;
  HEAP32[$0_1 + 4 >> 2] = 1053272;
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $69($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $70($0_1, $1_1) {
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
   $51($0_1, $5_1, $3_1)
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
 
 function $71($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0;
  $3_1 = HEAP32[$0_1 + 8 >> 2];
  block1 : {
   block : {
    if (HEAP32[$0_1 >> 2] - $3_1 >>> 0 < $2_1 >>> 0) {
     $51($0_1, $3_1, $2_1);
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
   $115(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1);
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
  return 0;
 }
 
 function $72($0_1, $1_1) {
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
   $90($2_1 + 20 | 0, 1052988, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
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
  HEAP32[$0_1 + 4 >> 2] = 1053300;
  HEAP32[$0_1 >> 2] = $1_1;
  global$0 = $2_1 + 32 | 0;
 }
 
 function $73($0_1, $1_1) {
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
   $90($2_1 + 16 | 0, 1052988, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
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
  $1_1 = $54(12, 4);
  if (!$1_1) {
   $78(4, 12);
   wasm2js_trap();
  }
  HEAP32[$1_1 + 8 >> 2] = HEAP32[$2_1 + 24 >> 2];
  $4_1 = HEAP32[$2_1 + 20 >> 2];
  HEAP32[$1_1 >> 2] = HEAP32[$2_1 + 16 >> 2];
  HEAP32[$1_1 + 4 >> 2] = $4_1;
  HEAP32[$0_1 + 4 >> 2] = 1053300;
  HEAP32[$0_1 >> 2] = $1_1;
  global$0 = $2_1 + 32 | 0;
 }
 
 function $74($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP32[$0_1 >> 2] = 0;
 }
 
 function $75($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $90($0_1, 1052988, $1_1, $2_1) | 0;
 }
 
 function $76($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $1_1 = $1_1 + $2_1 | 0;
  if ($1_1 >>> 0 < $2_1 >>> 0) {
   $77(0, 0);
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
       $2_1 = $50($5_1, $2_1, 1, $1_1);
       break block1;
      }
      if (!$1_1) {
       $2_1 = 1;
       break block2;
      }
      $2_1 = $54($1_1, 1);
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
   $77(HEAP32[$3_1 + 8 >> 2], HEAP32[$3_1 + 12 >> 2]);
   wasm2js_trap();
  }
  $1_1 = HEAP32[$3_1 + 8 >> 2];
  HEAP32[$0_1 >> 2] = $4_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $3_1 + 16 | 0;
 }
 
 function $77($0_1, $1_1) {
  if ($0_1) {
   $78($0_1, $1_1);
   wasm2js_trap();
  }
  $88(1053372, 35, 1053392);
  wasm2js_trap();
 }
 
 function $78($0_1, $1_1) {
  var $2_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 + 12 >> 2] = $1_1;
  HEAP32[$2_1 + 8 >> 2] = $0_1;
  $0_1 = $2_1 + 8 | 0;
  $1_1 = HEAP32[$0_1 >> 2];
  $2_1 = HEAP32[$0_1 + 4 >> 2];
  $0_1 = HEAP32[264215];
  FUNCTION_TABLE[($0_1 ? $0_1 : 10) | 0]($1_1, $2_1);
  wasm2js_trap();
 }
 
 function $79($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1053552, 5) | 0;
 }
 
 function $80($0_1, $1_1) {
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
   $76($0_1, $5_1, $3_1)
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
 
 function $81($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0;
  $3_1 = HEAP32[$0_1 + 8 >> 2];
  block1 : {
   block : {
    if (HEAP32[$0_1 >> 2] - $3_1 >>> 0 < $2_1 >>> 0) {
     $76($0_1, $3_1, $2_1);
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
   $115(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1);
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
  return 0;
 }
 
 function $82($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $90($0_1, 1053408, $1_1, $2_1) | 0;
 }
 
 function $83($0_1, $1_1, $2_1) {
  $88($0_1, $1_1 << 1 | 1, $2_1);
  wasm2js_trap();
 }
 
 function $84($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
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
        HEAP32[$5_1 + 4 >> 2] = 1053680;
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
       HEAP32[$5_1 + 28 >> 2] = 1054140;
       HEAP16[$5_1 + 24 >> 1] = 2;
       break block4;
      }
      HEAP16[$5_1 + 24 >> 1] = 2;
      HEAP32[$5_1 + 20 >> 2] = 1;
      HEAP32[$5_1 + 16 >> 2] = 1054140;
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
   $83(1054166, 33, 1054200);
   wasm2js_trap();
  }
  $83(1054216, 31, 1054248);
  wasm2js_trap();
 }
 
 function $85($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $4_1 = HEAPU16[$0_1 + 12 >> 1];
  block : {
   if (!$4_1) {
    $1_1 = $98(HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2], $1_1);
    break block;
   }
   $5_1 = HEAP32[$1_1 + 12 >> 2];
   HEAP32[$3_1 + 8 >> 2] = 0 | HEAP32[$1_1 + 8 >> 2];
   HEAP32[$3_1 + 12 >> 2] = $5_1;
   $2_1 = HEAP32[$1_1 >> 2];
   $1_1 = HEAP32[$1_1 + 4 >> 2];
   HEAP32[$3_1 >> 2] = $2_1;
   HEAP32[$3_1 + 4 >> 2] = $1_1;
   block2 : {
    $10_1 = HEAP32[$0_1 + 12 >> 2];
    $9_1 = HEAP32[$0_1 + 8 >> 2];
    $5_1 = $9_1;
    $2_1 = HEAP32[$3_1 + 4 >> 2];
    block1 : {
     if (!($5_1 & 16777216)) {
      break block1
     }
     $1_1 = HEAP32[$3_1 + 4 >> 2];
     if (FUNCTION_TABLE[HEAP32[HEAP32[$0_1 + 4 >> 2] + 12 >> 2]](HEAP32[$0_1 >> 2], HEAP32[$3_1 >> 2], $1_1) | 0) {
      break block2
     }
     $5_1 = $5_1 & -1612709888 | 536870960;
     HEAP32[$0_1 + 8 >> 2] = $5_1;
     HEAP32[$3_1 >> 2] = 1;
     HEAP32[$3_1 + 4 >> 2] = 0;
     $1_1 = $4_1 - ($1_1 & 65535) | 0;
     $4_1 = $1_1 >>> 0 <= $4_1 >>> 0 ? $1_1 : 0;
     $2_1 = 0;
    }
    $7_1 = HEAP32[$3_1 + 12 >> 2];
    if ($7_1) {
     $1_1 = HEAP32[$3_1 + 8 >> 2];
     while (1) {
      block6 : {
       block7 : {
        block4 : {
         switch (HEAPU16[$1_1 >> 1] - 1 | 0) {
         default:
          $8_1 = HEAP32[$1_1 + 4 >> 2];
          break block6;
         case 0:
          $6_1 = HEAPU16[$1_1 + 2 >> 1];
          if ($6_1) {
           break block7
          }
          $8_1 = 1;
          break block6;
         case 1:
          break block4;
         };
        }
        $8_1 = HEAP32[$1_1 + 8 >> 2];
        break block6;
       }
       $8_1 = (($6_1 + 393206 & $6_1 + 524188 ^ $6_1 + 916504 & $6_1 + 514288) >>> 17 | 0) + 1 | 0;
      }
      $6_1 = $8_1 + $2_1 | 0;
      $2_1 = $2_1 >>> 0 > $6_1 >>> 0 ? -1 : $6_1;
      $1_1 = $1_1 + 12 | 0;
      $7_1 = $7_1 - 1 | 0;
      if ($7_1) {
       continue
      }
      break;
     };
    }
    if (($4_1 & 65535) >>> 0 <= $2_1 >>> 0) {
     $1_1 = $98(HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2], $3_1);
     HEAP32[$0_1 + 8 >> 2] = $9_1;
     HEAP32[$0_1 + 12 >> 2] = $10_1;
     break block;
    }
    $2_1 = $4_1 - $2_1 | 0;
    $1_1 = 0;
    $4_1 = 0;
    block10 : {
     block9 : {
      switch (($5_1 >>> 29 & 3) - 1 | 0) {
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
    $8_1 = $5_1 & 2097151;
    $6_1 = HEAP32[$0_1 + 4 >> 2];
    $7_1 = HEAP32[$0_1 >> 2];
    while (1) {
     if (($1_1 & 65535) >>> 0 < ($4_1 & 65535) >>> 0) {
      $1_1 = $1_1 + 1 | 0;
      if (!(FUNCTION_TABLE[HEAP32[$6_1 + 16 >> 2]]($7_1, $8_1) | 0)) {
       continue
      }
      break block2;
     }
     break;
    };
    if ($98($7_1, $6_1, $3_1)) {
     break block2
    }
    $5_1 = 0;
    $4_1 = $2_1 - $4_1 & 65535;
    while (1) {
     block11 : {
      $2_1 = $5_1 & 65535;
      $1_1 = $2_1 >>> 0 < $4_1 >>> 0;
      if ($2_1 >>> 0 >= $4_1 >>> 0) {
       break block11
      }
      $5_1 = $5_1 + 1 | 0;
      if (!(FUNCTION_TABLE[HEAP32[$6_1 + 16 >> 2]]($7_1, $8_1) | 0)) {
       continue
      }
     }
     break;
    };
    HEAP32[$0_1 + 8 >> 2] = $9_1;
    HEAP32[$0_1 + 12 >> 2] = $10_1;
    break block;
   }
   $1_1 = 1;
  }
  global$0 = $3_1 + 16 | 0;
  return $1_1;
 }
 
 function $86($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = 0, $21_1 = 0, $22_1 = 0, $23_1 = 0, $24_1 = 0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28_1 = 0, $29_1 = 0, $30_1 = 0, $31_1 = 0, $32_1 = 0, $33_1 = 0, $34_1 = 0, $35_1 = 0, $36_1 = 0, $37_1 = 0, $38_1 = 0, $39_1 = 0, $40_1 = 0;
  $15_1 = global$0 - 80 | 0;
  global$0 = $15_1;
  $4_1 = HEAP32[$1_1 + 4 >> 2];
  $6_1 = $4_1;
  block5 : {
   block8 : {
    block6 : {
     block7 : {
      block4 : {
       block3 : {
        block2 : {
         block1 : {
          block : {
           $5_1 = HEAP32[$1_1 >> 2];
           if ($4_1 | $5_1) {
            $4_1 = HEAP32[$1_1 + 12 >> 2];
            $10_1 = $4_1;
            $7_1 = HEAP32[$1_1 + 8 >> 2];
            if (!($4_1 | $7_1)) {
             break block
            }
            $9_1 = HEAP32[$1_1 + 16 >> 2];
            $4_1 = HEAP32[$1_1 + 20 >> 2];
            $13_1 = $4_1;
            if (!($4_1 | $9_1)) {
             break block1
            }
            $3_1 = $6_1 + $4_1 | 0;
            $4_1 = $5_1 + $9_1 | 0;
            $3_1 = $4_1 >>> 0 < $5_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
            $12_1 = $4_1;
            $4_1 = $3_1;
            if (($13_1 | 0) == ($3_1 | 0) & $9_1 >>> 0 > $12_1 >>> 0 | $3_1 >>> 0 < $13_1 >>> 0) {
             break block2
            }
            if (($6_1 | 0) == ($10_1 | 0) & $5_1 >>> 0 < $7_1 >>> 0 | $6_1 >>> 0 < $10_1 >>> 0) {
             break block3
            }
            if (($3_1 | 0) == 536870912 | $3_1 >>> 0 > 536870912) {
             break block4
            }
            $13_1 = HEAPU16[$1_1 + 24 >> 1];
            HEAP16[$15_1 + 64 >> 1] = $13_1;
            $9_1 = $5_1 - $7_1 | 0;
            $1_1 = $6_1 - (($5_1 >>> 0 < $7_1 >>> 0) + $10_1 | 0) | 0;
            $17_1 = $1_1;
            HEAP32[$15_1 + 56 >> 2] = $9_1;
            HEAP32[$15_1 + 60 >> 2] = $1_1;
            $14_1 = $9_1;
            $3_1 = Math_clz32($3_1);
            $10_1 = ($3_1 | 0) == 32 ? Math_clz32($12_1) + 32 | 0 : $3_1;
            $3_1 = $10_1;
            $7_1 = $3_1 & 31;
            if (($3_1 & 63) >>> 0 >= 32) {
             $3_1 = $9_1 << $7_1;
             $14_1 = 0;
            } else {
             $3_1 = (1 << $7_1) - 1 & $14_1 >>> 32 - $7_1 | $1_1 << $7_1;
             $14_1 = $14_1 << $7_1;
            }
            $7_1 = $3_1;
            $8_1 = $14_1;
            $1_1 = $10_1 & 31;
            if (($10_1 & 63) >>> 0 >= 32) {
             $3_1 = 0;
             $1_1 = $7_1 >>> $1_1 | 0;
            } else {
             $3_1 = $7_1 >>> $1_1 | 0;
             $1_1 = ((1 << $1_1) - 1 & $7_1) << 32 - $1_1 | $8_1 >>> $1_1;
            }
            HEAP32[$15_1 + 72 >> 2] = $1_1;
            HEAP32[$15_1 + 76 >> 2] = $3_1;
            if (($1_1 | 0) != ($9_1 | 0) | ($3_1 | 0) != ($17_1 | 0)) {
             break block5
            }
            HEAP16[$15_1 + 64 >> 1] = $13_1;
            HEAP32[$15_1 + 56 >> 2] = $5_1;
            HEAP32[$15_1 + 60 >> 2] = $6_1;
            $9_1 = $5_1;
            $1_1 = $10_1 & 31;
            if (($10_1 & 63) >>> 0 >= 32) {
             $3_1 = $5_1 << $1_1;
             $17_1 = 0;
            } else {
             $3_1 = (1 << $1_1) - 1 & $9_1 >>> 32 - $1_1 | $6_1 << $1_1;
             $17_1 = $9_1 << $1_1;
            }
            $9_1 = $3_1;
            $8_1 = $17_1;
            $1_1 = $10_1 & 31;
            if (($10_1 & 63) >>> 0 >= 32) {
             $3_1 = 0;
             $1_1 = $9_1 >>> $1_1 | 0;
            } else {
             $3_1 = $9_1 >>> $1_1 | 0;
             $1_1 = ((1 << $1_1) - 1 & $9_1) << 32 - $1_1 | $8_1 >>> $1_1;
            }
            HEAP32[$15_1 + 72 >> 2] = $1_1;
            HEAP32[$15_1 + 76 >> 2] = $3_1;
            if (($1_1 | 0) != ($5_1 | 0) | ($3_1 | 0) != ($6_1 | 0)) {
             break block5
            }
            $26_1 = $13_1 - $10_1 | 0;
            $1_1 = (Math_imul(-96 - $26_1 << 16 >> 16, 80) + 86960 | 0) / 2126 | 0;
            if ($1_1 >>> 0 > 80) {
             break block6
            }
            $13_1 = $1_1 << 4;
            $5_1 = $13_1;
            $1_1 = HEAP32[$5_1 + 1054320 >> 2];
            $5_1 = HEAP32[$5_1 + 1054324 >> 2];
            $8_1 = $5_1;
            $11_1 = $15_1 + 32 | 0;
            $8_1 = $5_1;
            $6_1 = $12_1;
            $5_1 = $10_1 & 31;
            if (($10_1 & 63) >>> 0 >= 32) {
             $3_1 = $6_1 << $5_1;
             $4_1 = 0;
            } else {
             $3_1 = (1 << $5_1) - 1 & $6_1 >>> 32 - $5_1 | $4_1 << $5_1;
             $4_1 = $6_1 << $5_1;
            }
            $114($11_1, $1_1, $8_1, $4_1, $3_1);
            $114($15_1 + 16 | 0, $1_1, $8_1, $14_1, $7_1);
            $114($15_1, $1_1, $8_1, $17_1, $9_1);
            $1_1 = 0 - ($26_1 + HEAPU16[$13_1 + 1054328 >> 1] | 0) | 0;
            $4_1 = $1_1 & 31;
            if (($1_1 & 63) >>> 0 >= 32) {
             $3_1 = 1 << $4_1;
             $5_1 = 0;
            } else {
             $5_1 = 1 << $4_1;
             $3_1 = $5_1 - 1 & 1 >>> 32 - $4_1;
            }
            $11_1 = $5_1;
            $19_1 = $11_1 - 1 | 0;
            $16_1 = $3_1;
            $32_1 = $3_1 - !$11_1 | 0;
            $3_1 = HEAP32[$15_1 + 20 >> 2] >> 31;
            $27_1 = $3_1;
            $27_1 = $3_1;
            $33_1 = HEAP32[$15_1 + 4 >> 2] >>> 31 | 0;
            $24_1 = HEAP32[$15_1 + 8 >> 2];
            $36_1 = HEAP32[$15_1 + 12 >> 2];
            $5_1 = HEAPU16[$13_1 + 1054330 >> 1];
            $14_1 = $1_1 & 63;
            $25_1 = HEAP32[$15_1 + 24 >> 2];
            $37_1 = HEAP32[$15_1 + 28 >> 2];
            $4_1 = HEAP32[$15_1 + 44 >> 2];
            $40_1 = $4_1;
            $34_1 = HEAP32[$15_1 + 40 >> 2];
            $35_1 = HEAP32[$15_1 + 36 >> 2] >>> 31 | 0;
            $6_1 = $35_1;
            $20_1 = $34_1 + $6_1 | 0;
            $3_1 = 0 + $4_1 | 0;
            $3_1 = $6_1 >>> 0 > $20_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
            $17_1 = $3_1;
            $12_1 = $20_1 + 1 | 0;
            $3_1 = $12_1 ? $3_1 : $3_1 + 1 | 0;
            $21_1 = $3_1;
            $6_1 = $12_1;
            $4_1 = $1_1 & 31;
            if (($1_1 & 63) >>> 0 >= 32) {
             $8_1 = $3_1 >>> $4_1 | 0
            } else {
             $8_1 = ((1 << $4_1) - 1 & $3_1) << 32 - $4_1 | $6_1 >>> $4_1
            }
            if ($8_1 >>> 0 >= 1e4) {
             if ($8_1 >>> 0 < 1e6) {
              break block7
             }
             if ($8_1 >>> 0 >= 1e8) {
              $1_1 = $8_1 >>> 0 < 1e9;
              $22_1 = $1_1 ? 8 : 9;
              $18_1 = $1_1 ? 1e8 : 1e9;
              break block8;
             }
             $1_1 = $8_1 >>> 0 < 1e7;
             $22_1 = $1_1 ? 6 : 7;
             $18_1 = $1_1 ? 1e6 : 1e7;
             break block8;
            }
            if ($8_1 >>> 0 >= 100) {
             $1_1 = $8_1 >>> 0 < 1e3;
             $22_1 = $1_1 ? 2 : 3;
             $18_1 = $1_1 ? 100 : 1e3;
             break block8;
            }
            $22_1 = $8_1 >>> 0 > 9;
            $18_1 = $22_1 ? 10 : 1;
            break block8;
           }
           $83(1055616, 28, 1055792);
           wasm2js_trap();
          }
          $83(1055808, 29, 1055840);
          wasm2js_trap();
         }
         $83(1055856, 28, 1055884);
         wasm2js_trap();
        }
        $83(1056100, 54, 1056156);
        wasm2js_trap();
       }
       $83(1056028, 55, 1056084);
       wasm2js_trap();
      }
      $83(1055916, 45, 1055964);
      wasm2js_trap();
     }
     $1_1 = $8_1 >>> 0 < 1e5;
     $22_1 = $1_1 ? 4 : 5;
     $18_1 = $1_1 ? 1e4 : 1e5;
     break block8;
    }
    $92($1_1, 81, 1055728);
    wasm2js_trap();
   }
   $7_1 = $12_1 & $19_1;
   $10_1 = $21_1 & $32_1;
   $3_1 = $36_1;
   $23_1 = $24_1 + $33_1 | 0;
   $30_1 = $23_1 >>> 0 < $24_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
   $38_1 = ($22_1 - $5_1 | 0) + 1 | 0;
   $3_1 = $21_1 + ($27_1 - (($25_1 >>> 0 > $27_1 >>> 0) + $37_1 | 0) | 0) | 0;
   $1_1 = $12_1 + ($27_1 - $25_1 | 0) | 0;
   $3_1 = $1_1 >>> 0 < $12_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
   $13_1 = $1_1 + 1 | 0;
   $3_1 = $13_1 ? $3_1 : $3_1 + 1 | 0;
   $6_1 = $13_1 & $19_1;
   $26_1 = $3_1;
   $9_1 = $32_1 & $3_1;
   $1_1 = 0;
   block20 : {
    block21 : {
     block15 : {
      block12 : {
       block18 : {
        block16 : {
         block11 : {
          block9 : {
           block10 : {
            block13 : {
             while (1) {
              if (($1_1 | 0) == 17) {
               break block9
              }
              $39_1 = $1_1 + $2_1 | 0;
              $4_1 = ($8_1 >>> 0) / ($18_1 >>> 0) | 0;
              $31_1 = $4_1 + 48 | 0;
              HEAP8[$39_1 | 0] = $31_1;
              $8_1 = $8_1 - Math_imul($4_1, $18_1) | 0;
              $4_1 = $14_1 & 31;
              if (($14_1 & 63) >>> 0 >= 32) {
               $3_1 = $8_1 << $4_1;
               $29_1 = 0;
              } else {
               $3_1 = (1 << $4_1) - 1 & $8_1 >>> 32 - $4_1;
               $29_1 = $8_1 << $4_1;
              }
              $4_1 = $7_1 + $29_1 | 0;
              $28_1 = $3_1;
              $3_1 = $10_1 + $3_1 | 0;
              $5_1 = $4_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
              if (($5_1 | 0) == ($26_1 | 0) & $4_1 >>> 0 < $13_1 >>> 0 | $5_1 >>> 0 < $26_1 >>> 0) {
               break block10
              }
              if (($1_1 | 0) == ($22_1 | 0)) {
               $1_1 = $1_1 + 1 | 0;
               $4_1 = 1;
               $5_1 = 0;
               while (1) {
                $25_1 = $6_1;
                $20_1 = $9_1;
                $26_1 = $4_1;
                $24_1 = $5_1;
                if ($1_1 >>> 0 >= 17) {
                 break block11
                }
                $4_1 = __wasm_i64_mul($7_1, $10_1, 10, 0);
                $7_1 = i64toi32_i32$HIGH_BITS;
                $5_1 = $7_1;
                $3_1 = $4_1;
                $6_1 = $3_1;
                $4_1 = $14_1 & 31;
                $8_1 = $1_1 + $2_1 | 0;
                if (($14_1 & 63) >>> 0 >= 32) {
                 $4_1 = $5_1 >>> $4_1 | 0
                } else {
                 $4_1 = ((1 << $4_1) - 1 & $5_1) << 32 - $4_1 | $6_1 >>> $4_1
                }
                $18_1 = $4_1 + 48 | 0;
                HEAP8[$8_1 | 0] = $18_1;
                $1_1 = $1_1 + 1 | 0;
                $4_1 = __wasm_i64_mul($26_1, $24_1, 10, 0);
                $5_1 = i64toi32_i32$HIGH_BITS;
                $6_1 = __wasm_i64_mul($25_1, $20_1, 10, 0);
                $9_1 = i64toi32_i32$HIGH_BITS;
                $10_1 = $7_1 & $32_1;
                $7_1 = $3_1 & $19_1;
                if (($9_1 | 0) == ($10_1 | 0) & $7_1 >>> 0 >= $6_1 >>> 0 | $9_1 >>> 0 < $10_1 >>> 0) {
                 continue
                }
                break;
               };
               $28_1 = $9_1 - (($6_1 >>> 0 < $7_1 >>> 0) + $10_1 | 0) | 0;
               $13_1 = $28_1;
               $19_1 = $6_1 - $7_1 | 0;
               $8_1 = ($16_1 | 0) == ($13_1 | 0) & $11_1 >>> 0 > $19_1 >>> 0 | $13_1 >>> 0 < $16_1 >>> 0;
               $12_1 = __wasm_i64_mul($4_1, $5_1, $12_1 - $23_1 | 0, $21_1 - (($12_1 >>> 0 < $23_1 >>> 0) + $30_1 | 0) | 0);
               $23_1 = i64toi32_i32$HIGH_BITS;
               $3_1 = $5_1 + $23_1 | 0;
               $13_1 = $4_1 + $12_1 | 0;
               $14_1 = $13_1 >>> 0 < $4_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
               $17_1 = $12_1 - $4_1 | 0;
               $21_1 = $23_1 - (($4_1 >>> 0 > $12_1 >>> 0) + $5_1 | 0) | 0;
               $4_1 = $21_1;
               if (($4_1 | 0) == ($10_1 | 0) & $7_1 >>> 0 >= $17_1 >>> 0 | $4_1 >>> 0 < $10_1 >>> 0) {
                break block12
               }
               if (($16_1 | 0) == ($28_1 | 0) & $11_1 >>> 0 <= $19_1 >>> 0 | $16_1 >>> 0 < $28_1 >>> 0) {
                break block13
               }
               break block12;
              }
              $1_1 = $1_1 + 1 | 0;
              $4_1 = $18_1 >>> 0 < 10;
              $18_1 = ($18_1 >>> 0) / 10 | 0;
              if (!$4_1) {
               continue
              }
              break;
             };
             $107(1055980);
             wasm2js_trap();
            }
            $30_1 = ($1_1 + $2_1 | 0) - 1 | 0;
            $23_1 = $11_1 - $17_1 | 0;
            $28_1 = $16_1 - (($11_1 >>> 0 < $17_1 >>> 0) + $21_1 | 0) | 0;
            $12_1 = 0 - $7_1 | 0;
            $19_1 = 0 - ((($7_1 | 0) != 0) + $10_1 | 0) | 0;
            $5_1 = __wasm_i64_mul($25_1, $20_1, 10, 0);
            $25_1 = $5_1 - $11_1 | 0;
            $27_1 = i64toi32_i32$HIGH_BITS - (($5_1 >>> 0 < $11_1 >>> 0) + $16_1 | 0) | 0;
            while (1) {
             $3_1 = $10_1 + $16_1 | 0;
             block14 : {
              $4_1 = $7_1 + $11_1 | 0;
              $5_1 = $4_1 >>> 0 < $11_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
              if (($21_1 | 0) == ($5_1 | 0) & $4_1 >>> 0 < $17_1 >>> 0 | $5_1 >>> 0 < $21_1 >>> 0) {
               break block14
              }
              $3_1 = $19_1 + $21_1 | 0;
              $8_1 = $12_1 + $17_1 | 0;
              $3_1 = $8_1 >>> 0 < $12_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
              $20_1 = $8_1;
              $8_1 = $3_1;
              $3_1 = $10_1 + $28_1 | 0;
              $22_1 = $7_1 + $23_1 | 0;
              $3_1 = $22_1 >>> 0 < $23_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
              if (($3_1 | 0) == ($8_1 | 0) & $20_1 >>> 0 >= $22_1 >>> 0 | $3_1 >>> 0 < $8_1 >>> 0) {
               break block14
              }
              $8_1 = 0;
              break block12;
             }
             $18_1 = $18_1 - 1 | 0;
             HEAP8[$30_1 | 0] = $18_1;
             $3_1 = $19_1 + $27_1 | 0;
             $20_1 = $12_1 + $25_1 | 0;
             $3_1 = $20_1 >>> 0 < $12_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
             $8_1 = ($16_1 | 0) == ($3_1 | 0) & $11_1 >>> 0 > $20_1 >>> 0 | $3_1 >>> 0 < $16_1 >>> 0;
             if (($5_1 | 0) == ($21_1 | 0) & $4_1 >>> 0 >= $17_1 >>> 0 | $5_1 >>> 0 > $21_1 >>> 0) {
              break block15
             }
             $7_1 = $12_1;
             $12_1 = $7_1 - $11_1 | 0;
             $19_1 = $19_1 - (($7_1 >>> 0 < $11_1 >>> 0) + $16_1 | 0) | 0;
             $7_1 = $4_1;
             $10_1 = $5_1;
             if (($3_1 | 0) == ($16_1 | 0) & $11_1 >>> 0 <= $20_1 >>> 0 | $3_1 >>> 0 > $16_1 >>> 0) {
              continue
             }
             break;
            };
            break block15;
           }
           $6_1 = $26_1 - (($4_1 >>> 0 > $13_1 >>> 0) + $5_1 | 0) | 0;
           $19_1 = $6_1;
           $9_1 = $13_1 - $4_1 | 0;
           $8_1 = $14_1 & 31;
           if (($14_1 & 63) >>> 0 >= 32) {
            $3_1 = $18_1 << $8_1;
            $11_1 = 0;
           } else {
            $3_1 = (1 << $8_1) - 1 & $18_1 >>> 32 - $8_1;
            $11_1 = $18_1 << $8_1;
           }
           $16_1 = $3_1;
           $18_1 = ($3_1 | 0) == ($6_1 | 0) & $9_1 >>> 0 < $11_1 >>> 0 | $3_1 >>> 0 > $6_1 >>> 0;
           $3_1 = $21_1 - (($12_1 >>> 0 < $23_1 >>> 0) + $30_1 | 0) | 0;
           $6_1 = $12_1 - $23_1 | 0;
           $12_1 = $6_1 + 1 | 0;
           $14_1 = $12_1 ? $3_1 : $3_1 + 1 | 0;
           $22_1 = $3_1 - !$6_1 | 0;
           $3_1 = $22_1;
           $21_1 = $6_1 - 1 | 0;
           if (($3_1 | 0) == ($5_1 | 0) & $4_1 >>> 0 >= $21_1 >>> 0 | $3_1 >>> 0 < $5_1 >>> 0) {
            break block16
           }
           if (($16_1 | 0) == ($19_1 | 0) & $9_1 >>> 0 < $11_1 >>> 0 | $16_1 >>> 0 > $19_1 >>> 0) {
            break block16
           }
           $6_1 = $20_1 - $23_1 | 0;
           $8_1 = $17_1 - (($20_1 >>> 0 < $23_1 >>> 0) + $30_1 | 0) | 0;
           $3_1 = $10_1 + $28_1 | 0;
           $9_1 = $7_1 + $29_1 | 0;
           $3_1 = $9_1 >>> 0 < $29_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
           $23_1 = $6_1 - $9_1 | 0;
           $30_1 = $8_1 - (($6_1 >>> 0 < $9_1 >>> 0) + $3_1 | 0) | 0;
           $3_1 = $17_1 + $27_1 | 0;
           $6_1 = $20_1 + $27_1 | 0;
           $3_1 = $6_1 >>> 0 < $27_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
           $9_1 = $6_1 - $25_1 | 0;
           $17_1 = $3_1 - (($6_1 >>> 0 < $25_1 >>> 0) + $37_1 | 0) | 0;
           $3_1 = $10_1 + $16_1 | 0;
           $6_1 = $7_1 + $11_1 | 0;
           $7_1 = $6_1 >>> 0 < $11_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
           $3_1 = $28_1 + $7_1 | 0;
           $10_1 = $6_1 + $29_1 | 0;
           $3_1 = $17_1 - (($10_1 >>> 0 < $29_1 >>> 0 ? $3_1 + 1 | 0 : $3_1) + ($9_1 >>> 0 < $10_1 >>> 0) | 0) | 0;
           $25_1 = ($9_1 - $10_1 | 0) + 2 | 0;
           $19_1 = $25_1 >>> 0 < 2 ? $3_1 + 1 | 0 : $3_1;
           $3_1 = $7_1;
           $6_1 = $6_1 + $33_1 | 0;
           $3_1 = $36_1 + ($6_1 >>> 0 < $33_1 >>> 0 ? $3_1 + 1 | 0 : $3_1) | 0;
           $6_1 = $6_1 + $24_1 | 0;
           $3_1 = $6_1 >>> 0 < $24_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
           $7_1 = $6_1 - $35_1 | 0;
           $9_1 = $7_1 - $34_1 | 0;
           $3_1 = $28_1 + ($3_1 - ($6_1 >>> 0 < $35_1 >>> 0) - (($7_1 >>> 0 < $34_1 >>> 0) + $40_1) | 0) | 0;
           $17_1 = $9_1 + $29_1 | 0;
           $8_1 = $17_1 >>> 0 < $29_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
           $7_1 = 0;
           $10_1 = 0;
           while (1) {
            $3_1 = $5_1 + $16_1 | 0;
            block17 : {
             $6_1 = $4_1 + $11_1 | 0;
             $9_1 = $6_1 >>> 0 < $11_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
             if (($22_1 | 0) == ($9_1 | 0) & $6_1 >>> 0 < $21_1 >>> 0 | $9_1 >>> 0 < $22_1 >>> 0) {
              break block17
             }
             $3_1 = $10_1 + $30_1 | 0;
             $18_1 = $7_1 + $23_1 | 0;
             $3_1 = $18_1 >>> 0 < $23_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
             if (($8_1 | 0) == ($3_1 | 0) & $17_1 >>> 0 <= $18_1 >>> 0 | $3_1 >>> 0 > $8_1 >>> 0) {
              break block17
             }
             $18_1 = 0;
             break block16;
            }
            $31_1 = $31_1 - 1 | 0;
            HEAP8[$39_1 | 0] = $31_1;
            $3_1 = $10_1 + $19_1 | 0;
            $4_1 = $7_1 + $25_1 | 0;
            $24_1 = $4_1 >>> 0 < $25_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
            $20_1 = $4_1;
            $18_1 = ($16_1 | 0) == ($24_1 | 0) & $11_1 >>> 0 > $4_1 >>> 0 | $16_1 >>> 0 > $24_1 >>> 0;
            if (($9_1 | 0) == ($22_1 | 0) & $6_1 >>> 0 >= $21_1 >>> 0 | $9_1 >>> 0 > $22_1 >>> 0) {
             break block18
            }
            $3_1 = $8_1 + $16_1 | 0;
            $4_1 = $17_1;
            $17_1 = $11_1 + $17_1 | 0;
            $8_1 = $4_1 >>> 0 > $17_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
            $4_1 = $7_1;
            $7_1 = $4_1 - $11_1 | 0;
            $10_1 = $10_1 - (($4_1 >>> 0 < $11_1 >>> 0) + $16_1 | 0) | 0;
            $4_1 = $6_1;
            $5_1 = $9_1;
            if (($16_1 | 0) == ($24_1 | 0) & $11_1 >>> 0 <= $20_1 >>> 0 | $16_1 >>> 0 < $24_1 >>> 0) {
             continue
            }
            break;
           };
           break block18;
          }
          $92(17, 17, 1055996);
          wasm2js_trap();
         }
         $92($1_1, 17, 1056012);
         wasm2js_trap();
        }
        $6_1 = $4_1;
        $9_1 = $5_1;
       }
       block19 : {
        if (($9_1 | 0) == ($14_1 | 0) & $6_1 >>> 0 >= $12_1 >>> 0 | $9_1 >>> 0 > $14_1 >>> 0) {
         break block19
        }
        if ($18_1) {
         break block19
        }
        $3_1 = $9_1 + $16_1 | 0;
        $4_1 = $6_1 + $11_1 | 0;
        $3_1 = $4_1 >>> 0 < $11_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
        $5_1 = $4_1 - $12_1 | 0;
        $8_1 = ($3_1 | 0) == ($14_1 | 0) & $4_1 >>> 0 >= $12_1 >>> 0 | $3_1 >>> 0 > $14_1 >>> 0;
        $7_1 = $14_1 - (($6_1 >>> 0 > $12_1 >>> 0) + $9_1 | 0) | 0;
        $4_1 = $3_1 - (($4_1 >>> 0 < $12_1 >>> 0) + $14_1 | 0) | 0;
        if ($8_1 & (($7_1 | 0) == ($4_1 | 0) & $5_1 >>> 0 > $12_1 - $6_1 >>> 0 | $4_1 >>> 0 > $7_1 >>> 0)) {
         break block19
        }
        HEAP32[$0_1 >> 2] = 0;
        break block20;
       }
       $5_1 = $26_1 - ($13_1 >>> 0 < 4) | 0;
       if (!((($5_1 | 0) == ($9_1 | 0) & $13_1 - 4 >>> 0 >= $6_1 >>> 0 | $5_1 >>> 0 > $9_1 >>> 0) & (!$9_1 & $6_1 >>> 0 >= 2 | ($9_1 | 0) != 0))) {
        HEAP32[$0_1 >> 2] = 0;
        break block20;
       }
       HEAP16[$0_1 + 8 >> 1] = $38_1;
       HEAP32[$0_1 + 4 >> 2] = $1_1 + 1;
       break block21;
      }
      $4_1 = $7_1;
      $5_1 = $10_1;
     }
     block22 : {
      if (($5_1 | 0) == ($14_1 | 0) & $4_1 >>> 0 >= $13_1 >>> 0 | $5_1 >>> 0 > $14_1 >>> 0) {
       break block22
      }
      if ($8_1) {
       break block22
      }
      $3_1 = $5_1 + $16_1 | 0;
      $7_1 = $4_1 + $11_1 | 0;
      $3_1 = $7_1 >>> 0 < $11_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
      $8_1 = ($3_1 | 0) == ($14_1 | 0) & $7_1 >>> 0 >= $13_1 >>> 0 | $3_1 >>> 0 > $14_1 >>> 0;
      $10_1 = $14_1 - (($4_1 >>> 0 > $13_1 >>> 0) + $5_1 | 0) | 0;
      $3_1 = $3_1 - (($7_1 >>> 0 < $13_1 >>> 0) + $14_1 | 0) | 0;
      if ($8_1 & (($10_1 | 0) == ($3_1 | 0) & $7_1 - $13_1 >>> 0 > $13_1 - $4_1 >>> 0 | $3_1 >>> 0 > $10_1 >>> 0)) {
       break block22
      }
      HEAP32[$0_1 >> 2] = 0;
      break block20;
     }
     $3_1 = __wasm_i64_mul($26_1, $24_1, 20, 0);
     block23 : {
      $7_1 = i64toi32_i32$HIGH_BITS;
      if (($7_1 | 0) == ($5_1 | 0) & $3_1 >>> 0 <= $4_1 >>> 0 | $5_1 >>> 0 > $7_1 >>> 0) {
       $7_1 = __wasm_i64_mul($26_1, $24_1, -40, -1);
       $6_1 = $7_1 + $6_1 | 0;
       $3_1 = i64toi32_i32$HIGH_BITS + $9_1 | 0;
       $3_1 = $6_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
       if (($3_1 | 0) == ($5_1 | 0) & $4_1 >>> 0 <= $6_1 >>> 0 | $3_1 >>> 0 > $5_1 >>> 0) {
        break block23
       }
      }
      HEAP32[$0_1 >> 2] = 0;
      break block20;
     }
     HEAP16[$0_1 + 8 >> 1] = $38_1;
     HEAP32[$0_1 + 4 >> 2] = $1_1;
    }
    HEAP32[$0_1 >> 2] = $2_1;
   }
   global$0 = $15_1 + 80 | 0;
   return;
  }
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  HEAP32[$1_1 + 12 >> 2] = $15_1 + 56;
  HEAP32[$1_1 + 8 >> 2] = $15_1 + 72;
  $0_1 = global$0 + -64 | 0;
  global$0 = $0_1;
  HEAP32[$0_1 + 4 >> 2] = 1053576;
  HEAP32[$0_1 >> 2] = $1_1 + 8;
  HEAP32[$0_1 + 12 >> 2] = 1053576;
  HEAP32[$0_1 + 8 >> 2] = $1_1 + 12;
  HEAP32[$0_1 + 20 >> 2] = HEAP32[264202];
  HEAP32[$0_1 + 16 >> 2] = HEAP32[264199];
  HEAP32[$0_1 + 48 >> 2] = $0_1 + 8;
  HEAP32[$0_1 + 52 >> 2] = 32;
  HEAP32[$0_1 + 40 >> 2] = $0_1;
  HEAP32[$0_1 + 44 >> 2] = 32;
  HEAP32[$0_1 + 32 >> 2] = $0_1 + 16;
  HEAP32[$0_1 + 36 >> 2] = 34;
  $88(1048876, $0_1 + 32 | 0, 1053748);
  wasm2js_trap();
 }
 
 function $87($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = 0, $21_1 = 0, $22_1 = 0, $23_1 = 0, $24_1 = 0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28_1 = 0, $29_1 = 0, $30_1 = 0, $31_1 = 0, $32_1 = 0, $33_1 = 0, $34_1 = 0;
  $8_1 = global$0 - 1312 | 0;
  global$0 = $8_1;
  $3_1 = HEAP32[$1_1 + 4 >> 2];
  $11_1 = $3_1;
  folding_inner0 : {
   block27 : {
    block10 : {
     block9 : {
      block19 : {
       block57 : {
        block56 : {
         block38 : {
          block3 : {
           block2 : {
            block1 : {
             block : {
              $6_1 = HEAP32[$1_1 >> 2];
              if ($3_1 | $6_1) {
               $3_1 = HEAP32[$1_1 + 12 >> 2];
               $13_1 = $3_1;
               $7_1 = HEAP32[$1_1 + 8 >> 2];
               if (!($3_1 | $7_1)) {
                break block
               }
               $3_1 = HEAP32[$1_1 + 20 >> 2];
               $4_1 = $3_1;
               $12_1 = HEAP32[$1_1 + 16 >> 2];
               if (!($3_1 | $12_1)) {
                break block1
               }
               $3_1 = $3_1 + $11_1 | 0;
               $9_1 = $6_1 + $12_1 | 0;
               $15_1 = $9_1 >>> 0 < $12_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
               if (($4_1 | 0) == ($15_1 | 0) & $9_1 >>> 0 < $12_1 >>> 0 | $4_1 >>> 0 > $15_1 >>> 0) {
                break block2
               }
               $3_1 = $11_1;
               if (($13_1 | 0) == ($3_1 | 0) & $6_1 >>> 0 < $7_1 >>> 0 | $3_1 >>> 0 < $13_1 >>> 0) {
                break block3
               }
               $18_1 = HEAP8[$1_1 + 26 | 0];
               $11_1 = HEAP16[$1_1 + 24 >> 1];
               HEAP32[$8_1 >> 2] = $6_1;
               HEAP32[$8_1 + 4 >> 2] = $3_1;
               HEAP32[$8_1 + 160 >> 2] = $3_1 ? 2 : 1;
               $116($8_1 + 8 | 0, 0, 152);
               HEAP32[$8_1 + 164 >> 2] = $7_1;
               $1_1 = $13_1;
               HEAP32[$8_1 + 168 >> 2] = $1_1;
               HEAP32[$8_1 + 324 >> 2] = $1_1 ? 2 : 1;
               $116($8_1 + 172 | 0, 0, 152);
               HEAP32[$8_1 + 328 >> 2] = $12_1;
               $1_1 = $4_1;
               HEAP32[$8_1 + 332 >> 2] = $1_1;
               HEAP32[$8_1 + 488 >> 2] = $1_1 ? 2 : 1;
               $116($8_1 + 336 | 0, 0, 152);
               $116($8_1 + 496 | 0, 0, 156);
               HEAP32[$8_1 + 492 >> 2] = 1;
               HEAP32[$8_1 + 652 >> 2] = 1;
               $1_1 = Math_clz32($15_1 - !$9_1 | 0);
               $1_1 = ($1_1 | 0) == 32 ? Math_clz32($9_1 - 1 | 0) + 32 | 0 : $1_1;
               $1_1 = __wasm_i64_mul($11_1 - $1_1 | 0, ($11_1 >> 31) - ($1_1 >>> 0 > $11_1 >>> 0) | 0, 1292913986, 0);
               $3_1 = i64toi32_i32$HIGH_BITS + 19 | 0;
               $3_1 = $1_1 + 1142116480 >>> 0 < 1142116480 ? $3_1 + 1 | 0 : $3_1;
               $15_1 = $3_1 << 16 >> 16;
               block4 : {
                if (($11_1 | 0) >= 0) {
                 $94($8_1, $11_1);
                 $94($8_1 + 164 | 0, $11_1);
                 $94($8_1 + 328 | 0, $11_1);
                 break block4;
                }
                $94($8_1 + 492 | 0, 0 - $11_1 << 16 >> 16);
               }
               block5 : {
                if (($15_1 | 0) < 0) {
                 $1_1 = 0 - $15_1 & 65535;
                 $109($8_1, $1_1);
                 $109($8_1 + 164 | 0, $1_1);
                 $109($8_1 + 328 | 0, $1_1);
                 break block5;
                }
                $109($8_1 + 492 | 0, $3_1 & 32767);
               }
               $115($8_1 + 1148 | 0, $8_1, 164);
               $13_1 = HEAP32[$8_1 + 488 >> 2];
               $1_1 = HEAP32[$8_1 + 1308 >> 2];
               $3_1 = $1_1 >>> 0 < $13_1 >>> 0 ? $13_1 : $1_1;
               if ($3_1 >>> 0 > 40) {
                break folding_inner0
               }
               block7 : {
                if (!$3_1) {
                 $3_1 = 0;
                 break block7;
                }
                block8 : {
                 if (($3_1 | 0) != 1) {
                  $12_1 = $3_1 & 1;
                  $11_1 = $3_1 & 62;
                  $1_1 = $8_1 + 1148 | 0;
                  $9_1 = $8_1 + 328 | 0;
                  while (1) {
                   $6_1 = HEAP32[$9_1 >> 2];
                   $4_1 = $6_1 + HEAP32[$1_1 >> 2] | 0;
                   $5_1 = $4_1 + ($5_1 & 1) | 0;
                   HEAP32[$1_1 >> 2] = $5_1;
                   $6_1 = $4_1 >>> 0 < $6_1 >>> 0 | $4_1 >>> 0 > $5_1 >>> 0;
                   $7_1 = HEAP32[$9_1 + 4 >> 2];
                   $5_1 = $1_1 + 4 | 0;
                   $4_1 = $7_1 + HEAP32[$5_1 >> 2] | 0;
                   $6_1 = $6_1 + $4_1 | 0;
                   HEAP32[$5_1 >> 2] = $6_1;
                   $5_1 = $4_1 >>> 0 < $7_1 >>> 0 | $4_1 >>> 0 > $6_1 >>> 0;
                   $9_1 = $9_1 + 8 | 0;
                   $1_1 = $1_1 + 8 | 0;
                   $10_1 = $10_1 + 2 | 0;
                   if (($11_1 | 0) != ($10_1 | 0)) {
                    continue
                   }
                   break;
                  };
                  if (!$12_1) {
                   break block8
                  }
                 }
                 $1_1 = $10_1 << 2;
                 $4_1 = $1_1 + ($8_1 + 1148 | 0) | 0;
                 $7_1 = $4_1;
                 $6_1 = HEAP32[$4_1 >> 2];
                 $4_1 = HEAP32[$1_1 + ($8_1 + 328 | 0) >> 2];
                 $1_1 = $6_1 + $4_1 | 0;
                 $6_1 = $1_1 + $5_1 | 0;
                 HEAP32[$7_1 >> 2] = $6_1;
                 $5_1 = $1_1 >>> 0 < $4_1 >>> 0 | $1_1 >>> 0 > $6_1 >>> 0;
                }
                if (!$5_1) {
                 break block7
                }
                if (($3_1 | 0) == 40) {
                 break block9
                }
                HEAP32[($8_1 + 1148 | 0) + ($3_1 << 2) >> 2] = 1;
                $3_1 = $3_1 + 1 | 0;
               }
               HEAP32[$8_1 + 1308 >> 2] = $3_1;
               $17_1 = HEAP32[$8_1 + 652 >> 2];
               $1_1 = $3_1 >>> 0 > $17_1 >>> 0 ? $3_1 : $17_1;
               if ($1_1 >>> 0 >= 41) {
                break block10
               }
               $1_1 = $1_1 << 2;
               $6_1 = $8_1 + 1144 | 0;
               block11 : {
                while (1) {
                 $3_1 = 0;
                 if (!$1_1) {
                  break block11
                 }
                 $4_1 = $1_1 + $6_1 | 0;
                 $1_1 = $1_1 - 4 | 0;
                 $3_1 = HEAP32[$1_1 + ($8_1 + 492 | 0) >> 2];
                 $4_1 = HEAP32[$4_1 >> 2];
                 if (($3_1 | 0) == ($4_1 | 0)) {
                  continue
                 }
                 break;
                };
                $3_1 = ($3_1 >>> 0 > $4_1 >>> 0) - ($3_1 >>> 0 < $4_1 >>> 0) | 0;
               }
               block23 : {
                if (($3_1 | 0) >= ($18_1 | 0)) {
                 block12 : {
                  block15 : {
                   block14 : {
                    block13 : {
                     $5_1 = HEAP32[$8_1 + 160 >> 2];
                     if ($5_1 >>> 0 <= 40) {
                      if (!$5_1) {
                       $5_1 = 0;
                       break block12;
                      }
                      $12_1 = $5_1 << 2;
                      $1_1 = $12_1 - 4 | 0;
                      $3_1 = ($1_1 >>> 2 | 0) + 1 | 0;
                      $10_1 = $3_1 & 3;
                      if ($1_1 >>> 0 >= 12) {
                       break block13
                      }
                      $7_1 = 0;
                      $1_1 = $8_1;
                      break block14;
                     }
                     $91(0, $5_1, 40, 1053820);
                     wasm2js_trap();
                    }
                    $9_1 = $3_1 & 2147483644;
                    $7_1 = 0;
                    $1_1 = $8_1;
                    while (1) {
                     $4_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                     $3_1 = i64toi32_i32$HIGH_BITS;
                     $4_1 = $4_1 + $7_1 | 0;
                     $3_1 = $4_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                     HEAP32[$1_1 >> 2] = $4_1;
                     $4_1 = $1_1 + 4 | 0;
                     $6_1 = $4_1;
                     $11_1 = $3_1;
                     $4_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $3_1 | 0;
                     $3_1 = i64toi32_i32$HIGH_BITS;
                     $3_1 = $4_1 >>> 0 < $11_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                     HEAP32[$6_1 >> 2] = $4_1;
                     $4_1 = $1_1 + 8 | 0;
                     $11_1 = $4_1;
                     $4_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $3_1 | 0;
                     $6_1 = i64toi32_i32$HIGH_BITS;
                     $6_1 = $4_1 >>> 0 < $3_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                     HEAP32[$11_1 >> 2] = $4_1;
                     $3_1 = $1_1 + 12 | 0;
                     $4_1 = $3_1;
                     $11_1 = $6_1;
                     $3_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, 10, 0) + $6_1 | 0;
                     $6_1 = i64toi32_i32$HIGH_BITS;
                     $6_1 = $3_1 >>> 0 < $11_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                     HEAP32[$4_1 >> 2] = $3_1;
                     $7_1 = $6_1;
                     $1_1 = $1_1 + 16 | 0;
                     $9_1 = $9_1 - 4 | 0;
                     if ($9_1) {
                      continue
                     }
                     break;
                    };
                    if (!$10_1) {
                     break block15
                    }
                   }
                   $9_1 = $10_1 << 2;
                   while (1) {
                    $4_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                    $3_1 = i64toi32_i32$HIGH_BITS;
                    $4_1 = $4_1 + $7_1 | 0;
                    $3_1 = $4_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                    HEAP32[$1_1 >> 2] = $4_1;
                    $1_1 = $1_1 + 4 | 0;
                    $7_1 = $3_1;
                    $9_1 = $9_1 - 4 | 0;
                    if ($9_1) {
                     continue
                    }
                    break;
                   };
                  }
                  if (!$7_1) {
                   break block12
                  }
                  if (($5_1 | 0) == 40) {
                   break block9
                  }
                  HEAP32[$8_1 + $12_1 >> 2] = $7_1;
                  $5_1 = $5_1 + 1 | 0;
                 }
                 HEAP32[$8_1 + 160 >> 2] = $5_1;
                 block16 : {
                  block20 : {
                   block18 : {
                    block17 : {
                     $4_1 = HEAP32[$8_1 + 324 >> 2];
                     if ($4_1 >>> 0 <= 40) {
                      $1_1 = 0;
                      if (!$4_1) {
                       break block16
                      }
                      $12_1 = $4_1 << 2;
                      $1_1 = $12_1 - 4 | 0;
                      $3_1 = ($1_1 >>> 2 | 0) + 1 | 0;
                      $5_1 = $3_1 & 3;
                      if ($1_1 >>> 0 >= 12) {
                       break block17
                      }
                      $7_1 = 0;
                      $1_1 = $8_1 + 164 | 0;
                      break block18;
                     }
                     break block19;
                    }
                    $9_1 = $3_1 & 2147483644;
                    $7_1 = 0;
                    $1_1 = $8_1 + 164 | 0;
                    while (1) {
                     $6_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                     $3_1 = i64toi32_i32$HIGH_BITS;
                     $6_1 = $6_1 + $7_1 | 0;
                     $3_1 = $6_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                     HEAP32[$1_1 >> 2] = $6_1;
                     $6_1 = $1_1 + 4 | 0;
                     $10_1 = $6_1;
                     $11_1 = $3_1;
                     $6_1 = __wasm_i64_mul(HEAP32[$6_1 >> 2], 0, 10, 0) + $3_1 | 0;
                     $3_1 = i64toi32_i32$HIGH_BITS;
                     $3_1 = $6_1 >>> 0 < $11_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                     HEAP32[$10_1 >> 2] = $6_1;
                     $6_1 = $1_1 + 8 | 0;
                     $11_1 = $6_1;
                     $10_1 = __wasm_i64_mul(HEAP32[$6_1 >> 2], 0, 10, 0) + $3_1 | 0;
                     $6_1 = i64toi32_i32$HIGH_BITS;
                     $6_1 = $10_1 >>> 0 < $3_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                     HEAP32[$11_1 >> 2] = $10_1;
                     $3_1 = $1_1 + 12 | 0;
                     $10_1 = $3_1;
                     $11_1 = $6_1;
                     $3_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, 10, 0) + $6_1 | 0;
                     $6_1 = i64toi32_i32$HIGH_BITS;
                     $6_1 = $3_1 >>> 0 < $11_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                     HEAP32[$10_1 >> 2] = $3_1;
                     $7_1 = $6_1;
                     $1_1 = $1_1 + 16 | 0;
                     $9_1 = $9_1 - 4 | 0;
                     if ($9_1) {
                      continue
                     }
                     break;
                    };
                    if (!$5_1) {
                     break block20
                    }
                   }
                   $9_1 = $5_1 << 2;
                   while (1) {
                    $6_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                    $3_1 = i64toi32_i32$HIGH_BITS;
                    $6_1 = $6_1 + $7_1 | 0;
                    $3_1 = $6_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                    HEAP32[$1_1 >> 2] = $6_1;
                    $1_1 = $1_1 + 4 | 0;
                    $7_1 = $3_1;
                    $9_1 = $9_1 - 4 | 0;
                    if ($9_1) {
                     continue
                    }
                    break;
                   };
                  }
                  $1_1 = $4_1;
                  if (!$7_1) {
                   break block16
                  }
                  if (($1_1 | 0) == 40) {
                   break block9
                  }
                  HEAP32[$12_1 + ($8_1 + 164 | 0) >> 2] = $7_1;
                  $1_1 = $1_1 + 1 | 0;
                 }
                 HEAP32[$8_1 + 324 >> 2] = $1_1;
                 if ($13_1) {
                  $10_1 = $13_1 << 2;
                  $1_1 = $10_1 - 4 | 0;
                  $3_1 = ($1_1 >>> 2 | 0) + 1 | 0;
                  $5_1 = $3_1 & 3;
                  block22 : {
                   block21 : {
                    if ($1_1 >>> 0 < 12) {
                     $7_1 = 0;
                     $1_1 = $8_1 + 328 | 0;
                     break block21;
                    }
                    $9_1 = $3_1 & 2147483644;
                    $7_1 = 0;
                    $1_1 = $8_1 + 328 | 0;
                    while (1) {
                     $4_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                     $3_1 = i64toi32_i32$HIGH_BITS;
                     $4_1 = $4_1 + $7_1 | 0;
                     $3_1 = $4_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                     HEAP32[$1_1 >> 2] = $4_1;
                     $4_1 = $1_1 + 4 | 0;
                     $6_1 = $4_1;
                     $12_1 = $3_1;
                     $4_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $3_1 | 0;
                     $3_1 = i64toi32_i32$HIGH_BITS;
                     $3_1 = $4_1 >>> 0 < $12_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                     HEAP32[$6_1 >> 2] = $4_1;
                     $4_1 = $1_1 + 8 | 0;
                     $12_1 = $4_1;
                     $4_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $3_1 | 0;
                     $6_1 = i64toi32_i32$HIGH_BITS;
                     $6_1 = $4_1 >>> 0 < $3_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                     HEAP32[$12_1 >> 2] = $4_1;
                     $3_1 = $1_1 + 12 | 0;
                     $4_1 = $3_1;
                     $12_1 = $6_1;
                     $3_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, 10, 0) + $6_1 | 0;
                     $6_1 = i64toi32_i32$HIGH_BITS;
                     $6_1 = $3_1 >>> 0 < $12_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                     HEAP32[$4_1 >> 2] = $3_1;
                     $7_1 = $6_1;
                     $1_1 = $1_1 + 16 | 0;
                     $9_1 = $9_1 - 4 | 0;
                     if ($9_1) {
                      continue
                     }
                     break;
                    };
                    if (!$5_1) {
                     break block22
                    }
                   }
                   $9_1 = $5_1 << 2;
                   while (1) {
                    $4_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                    $3_1 = i64toi32_i32$HIGH_BITS;
                    $4_1 = $4_1 + $7_1 | 0;
                    $3_1 = $4_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                    HEAP32[$1_1 >> 2] = $4_1;
                    $1_1 = $1_1 + 4 | 0;
                    $7_1 = $3_1;
                    $9_1 = $9_1 - 4 | 0;
                    if ($9_1) {
                     continue
                    }
                    break;
                   };
                  }
                  if (!$7_1) {
                   HEAP32[$8_1 + 488 >> 2] = $13_1;
                   break block23;
                  }
                  if (($13_1 | 0) == 40) {
                   break block9
                  }
                  HEAP32[$10_1 + ($8_1 + 328 | 0) >> 2] = $7_1;
                  $1_1 = $13_1 + 1 | 0;
                 } else {
                  $1_1 = 0
                 }
                 HEAP32[$8_1 + 488 >> 2] = $1_1;
                 break block23;
                }
                $15_1 = $15_1 + 1 | 0;
               }
               $3_1 = $8_1 + 656 | 0;
               $1_1 = $8_1 + 492 | 0;
               $115($3_1, $1_1, 164);
               $21_1 = $94($3_1, 1);
               $3_1 = $8_1 + 820 | 0;
               $115($3_1, $1_1, 164);
               $22_1 = $94($3_1, 2);
               $3_1 = $8_1 + 984 | 0;
               $115($3_1, $1_1, 164);
               block54 : {
                block44 : {
                 block43 : {
                  $23_1 = $94($3_1, 3);
                  $19_1 = HEAP32[$23_1 + 160 >> 2];
                  $5_1 = HEAP32[$8_1 + 160 >> 2];
                  $4_1 = $5_1 >>> 0 < $19_1 >>> 0 ? $19_1 : $5_1;
                  if ($4_1 >>> 0 <= 40) {
                   $29_1 = $8_1 + 488 | 0;
                   $30_1 = $8_1 + 1144 | 0;
                   $31_1 = $8_1 + 652 | 0;
                   $32_1 = $8_1 + 816 | 0;
                   $33_1 = $8_1 + 980 | 0;
                   $24_1 = HEAP32[$21_1 + 160 >> 2];
                   $25_1 = HEAP32[$22_1 + 160 >> 2];
                   $12_1 = 0;
                   while (1) {
                    $6_1 = $12_1;
                    $1_1 = $4_1 << 2;
                    block25 : {
                     block24 : {
                      while (1) {
                       if (!$1_1) {
                        break block24
                       }
                       $3_1 = $1_1 + $33_1 | 0;
                       $1_1 = $1_1 - 4 | 0;
                       $10_1 = HEAP32[$8_1 + $1_1 >> 2];
                       $3_1 = HEAP32[$3_1 >> 2];
                       if (($10_1 | 0) == ($3_1 | 0)) {
                        continue
                       }
                       break;
                      };
                      $13_1 = 0;
                      if ($3_1 >>> 0 > $10_1 >>> 0) {
                       break block25
                      }
                     }
                     if ($4_1) {
                      $5_1 = 1;
                      $10_1 = 0;
                      block26 : {
                       if (($4_1 | 0) != 1) {
                        $13_1 = $4_1 & 1;
                        $12_1 = $4_1 & 62;
                        $1_1 = $8_1;
                        $9_1 = $1_1 + 984 | 0;
                        while (1) {
                         $7_1 = $5_1 & 1;
                         $5_1 = HEAP32[$1_1 >> 2];
                         $3_1 = $5_1 + (HEAP32[$9_1 >> 2] ^ -1) | 0;
                         $11_1 = $7_1 + $3_1 | 0;
                         HEAP32[$1_1 >> 2] = $11_1;
                         $5_1 = $3_1 >>> 0 < $5_1 >>> 0 | $3_1 >>> 0 > $11_1 >>> 0;
                         $11_1 = $1_1 + 4 | 0;
                         $7_1 = HEAP32[$11_1 >> 2];
                         $3_1 = $7_1 + (HEAP32[$9_1 + 4 >> 2] ^ -1) | 0;
                         $5_1 = $5_1 + $3_1 | 0;
                         HEAP32[$11_1 >> 2] = $5_1;
                         $5_1 = $3_1 >>> 0 < $7_1 >>> 0 | $3_1 >>> 0 > $5_1 >>> 0;
                         $9_1 = $9_1 + 8 | 0;
                         $1_1 = $1_1 + 8 | 0;
                         $10_1 = $10_1 + 2 | 0;
                         if (($12_1 | 0) != ($10_1 | 0)) {
                          continue
                         }
                         break;
                        };
                        if (!$13_1) {
                         break block26
                        }
                       }
                       $3_1 = $10_1 << 2;
                       $10_1 = $3_1 + $8_1 | 0;
                       $1_1 = HEAP32[$10_1 >> 2];
                       $3_1 = $1_1 + (HEAP32[$3_1 + $23_1 >> 2] ^ -1) | 0;
                       $5_1 = $3_1 + $5_1 | 0;
                       HEAP32[$10_1 >> 2] = $5_1;
                       $5_1 = $3_1 >>> 0 > $5_1 >>> 0 | $1_1 >>> 0 > $3_1 >>> 0;
                      }
                      if (!$5_1) {
                       break block27
                      }
                     }
                     HEAP32[$8_1 + 160 >> 2] = $4_1;
                     $5_1 = $4_1;
                     $13_1 = 8;
                    }
                    $4_1 = $5_1 >>> 0 < $25_1 >>> 0 ? $25_1 : $5_1;
                    if ($4_1 >>> 0 >= 41) {
                     break block19
                    }
                    $1_1 = $4_1 << 2;
                    block29 : {
                     block28 : {
                      while (1) {
                       if (!$1_1) {
                        break block28
                       }
                       $3_1 = $1_1 + $32_1 | 0;
                       $1_1 = $1_1 - 4 | 0;
                       $10_1 = HEAP32[$8_1 + $1_1 >> 2];
                       $3_1 = HEAP32[$3_1 >> 2];
                       if (($10_1 | 0) == ($3_1 | 0)) {
                        continue
                       }
                       break;
                      };
                      if ($3_1 >>> 0 <= $10_1 >>> 0) {
                       break block28
                      }
                      $4_1 = $5_1;
                      break block29;
                     }
                     if ($4_1) {
                      $5_1 = 1;
                      $10_1 = 0;
                      block30 : {
                       if (($4_1 | 0) != 1) {
                        $12_1 = $4_1 & 1;
                        $11_1 = $4_1 & 62;
                        $1_1 = $8_1;
                        $9_1 = $1_1 + 820 | 0;
                        while (1) {
                         $7_1 = $5_1 & 1;
                         $5_1 = HEAP32[$1_1 >> 2];
                         $3_1 = $5_1 + (HEAP32[$9_1 >> 2] ^ -1) | 0;
                         $7_1 = $7_1 + $3_1 | 0;
                         HEAP32[$1_1 >> 2] = $7_1;
                         $5_1 = $3_1 >>> 0 < $5_1 >>> 0 | $3_1 >>> 0 > $7_1 >>> 0;
                         $7_1 = $1_1 + 4 | 0;
                         $14_1 = HEAP32[$7_1 >> 2];
                         $3_1 = $14_1 + (HEAP32[$9_1 + 4 >> 2] ^ -1) | 0;
                         $5_1 = $5_1 + $3_1 | 0;
                         HEAP32[$7_1 >> 2] = $5_1;
                         $5_1 = $3_1 >>> 0 < $14_1 >>> 0 | $3_1 >>> 0 > $5_1 >>> 0;
                         $9_1 = $9_1 + 8 | 0;
                         $1_1 = $1_1 + 8 | 0;
                         $10_1 = $10_1 + 2 | 0;
                         if (($11_1 | 0) != ($10_1 | 0)) {
                          continue
                         }
                         break;
                        };
                        if (!$12_1) {
                         break block30
                        }
                       }
                       $3_1 = $10_1 << 2;
                       $10_1 = $3_1 + $8_1 | 0;
                       $1_1 = HEAP32[$10_1 >> 2];
                       $3_1 = $1_1 + (HEAP32[$3_1 + $22_1 >> 2] ^ -1) | 0;
                       $5_1 = $3_1 + $5_1 | 0;
                       HEAP32[$10_1 >> 2] = $5_1;
                       $5_1 = $3_1 >>> 0 > $5_1 >>> 0 | $1_1 >>> 0 > $3_1 >>> 0;
                      }
                      if (!$5_1) {
                       break block27
                      }
                     }
                     HEAP32[$8_1 + 160 >> 2] = $4_1;
                     $13_1 = $13_1 | 4;
                    }
                    $3_1 = $4_1 >>> 0 < $24_1 >>> 0 ? $24_1 : $4_1;
                    if ($3_1 >>> 0 >= 41) {
                     break folding_inner0
                    }
                    $1_1 = $3_1 << 2;
                    block33 : {
                     block32 : {
                      while (1) {
                       if (!$1_1) {
                        break block32
                       }
                       $5_1 = $1_1 + $31_1 | 0;
                       $1_1 = $1_1 - 4 | 0;
                       $10_1 = HEAP32[$8_1 + $1_1 >> 2];
                       $5_1 = HEAP32[$5_1 >> 2];
                       if (($10_1 | 0) == ($5_1 | 0)) {
                        continue
                       }
                       break;
                      };
                      if ($5_1 >>> 0 <= $10_1 >>> 0) {
                       break block32
                      }
                      $3_1 = $4_1;
                      break block33;
                     }
                     if ($3_1) {
                      $5_1 = 1;
                      $10_1 = 0;
                      block34 : {
                       if (($3_1 | 0) != 1) {
                        $12_1 = $3_1 & 1;
                        $11_1 = $3_1 & 62;
                        $1_1 = $8_1;
                        $9_1 = $1_1 + 656 | 0;
                        while (1) {
                         $7_1 = $5_1 & 1;
                         $5_1 = HEAP32[$1_1 >> 2];
                         $4_1 = $5_1 + (HEAP32[$9_1 >> 2] ^ -1) | 0;
                         $7_1 = $7_1 + $4_1 | 0;
                         HEAP32[$1_1 >> 2] = $7_1;
                         $5_1 = $4_1 >>> 0 < $5_1 >>> 0 | $4_1 >>> 0 > $7_1 >>> 0;
                         $7_1 = $1_1 + 4 | 0;
                         $14_1 = HEAP32[$7_1 >> 2];
                         $4_1 = $14_1 + (HEAP32[$9_1 + 4 >> 2] ^ -1) | 0;
                         $5_1 = $5_1 + $4_1 | 0;
                         HEAP32[$7_1 >> 2] = $5_1;
                         $5_1 = $4_1 >>> 0 < $14_1 >>> 0 | $4_1 >>> 0 > $5_1 >>> 0;
                         $9_1 = $9_1 + 8 | 0;
                         $1_1 = $1_1 + 8 | 0;
                         $10_1 = $10_1 + 2 | 0;
                         if (($11_1 | 0) != ($10_1 | 0)) {
                          continue
                         }
                         break;
                        };
                        if (!$12_1) {
                         break block34
                        }
                       }
                       $4_1 = $10_1 << 2;
                       $10_1 = $4_1 + $8_1 | 0;
                       $1_1 = HEAP32[$10_1 >> 2];
                       $4_1 = $1_1 + (HEAP32[$4_1 + $21_1 >> 2] ^ -1) | 0;
                       $5_1 = $4_1 + $5_1 | 0;
                       HEAP32[$10_1 >> 2] = $5_1;
                       $5_1 = $4_1 >>> 0 > $5_1 >>> 0 | $1_1 >>> 0 > $4_1 >>> 0;
                      }
                      if (!$5_1) {
                       break block27
                      }
                     }
                     HEAP32[$8_1 + 160 >> 2] = $3_1;
                     $13_1 = $13_1 + 2 | 0;
                    }
                    $4_1 = $3_1 >>> 0 < $17_1 >>> 0 ? $17_1 : $3_1;
                    if ($4_1 >>> 0 >= 41) {
                     break block19
                    }
                    $1_1 = $4_1 << 2;
                    block36 : {
                     block35 : {
                      while (1) {
                       if (!$1_1) {
                        break block35
                       }
                       $1_1 = $1_1 - 4 | 0;
                       $5_1 = HEAP32[$8_1 + $1_1 >> 2];
                       $10_1 = HEAP32[($8_1 + 492 | 0) + $1_1 >> 2];
                       if (($5_1 | 0) == ($10_1 | 0)) {
                        continue
                       }
                       break;
                      };
                      if ($5_1 >>> 0 >= $10_1 >>> 0) {
                       break block35
                      }
                      $4_1 = $3_1;
                      break block36;
                     }
                     if ($4_1) {
                      $5_1 = 1;
                      $10_1 = 0;
                      block37 : {
                       if (($4_1 | 0) != 1) {
                        $12_1 = $4_1 & 1;
                        $11_1 = $4_1 & 62;
                        $1_1 = $8_1;
                        $9_1 = $1_1 + 492 | 0;
                        while (1) {
                         $7_1 = $5_1 & 1;
                         $5_1 = HEAP32[$1_1 >> 2];
                         $3_1 = $5_1 + (HEAP32[$9_1 >> 2] ^ -1) | 0;
                         $7_1 = $7_1 + $3_1 | 0;
                         HEAP32[$1_1 >> 2] = $7_1;
                         $5_1 = $3_1 >>> 0 < $5_1 >>> 0 | $3_1 >>> 0 > $7_1 >>> 0;
                         $7_1 = $1_1 + 4 | 0;
                         $14_1 = HEAP32[$7_1 >> 2];
                         $3_1 = $14_1 + (HEAP32[$9_1 + 4 >> 2] ^ -1) | 0;
                         $5_1 = $5_1 + $3_1 | 0;
                         HEAP32[$7_1 >> 2] = $5_1;
                         $5_1 = $3_1 >>> 0 < $14_1 >>> 0 | $3_1 >>> 0 > $5_1 >>> 0;
                         $9_1 = $9_1 + 8 | 0;
                         $1_1 = $1_1 + 8 | 0;
                         $10_1 = $10_1 + 2 | 0;
                         if (($11_1 | 0) != ($10_1 | 0)) {
                          continue
                         }
                         break;
                        };
                        if (!$12_1) {
                         break block37
                        }
                       }
                       $3_1 = $10_1 << 2;
                       $10_1 = $3_1 + $8_1 | 0;
                       $1_1 = HEAP32[$10_1 >> 2];
                       $3_1 = $1_1 + (HEAP32[$3_1 + ($8_1 + 492 | 0) >> 2] ^ -1) | 0;
                       $5_1 = $3_1 + $5_1 | 0;
                       HEAP32[$10_1 >> 2] = $5_1;
                       $5_1 = $3_1 >>> 0 > $5_1 >>> 0 | $1_1 >>> 0 > $3_1 >>> 0;
                      }
                      if (!$5_1) {
                       break block27
                      }
                     }
                     HEAP32[$8_1 + 160 >> 2] = $4_1;
                     $13_1 = $13_1 + 1 | 0;
                    }
                    if (($6_1 | 0) == 17) {
                     break block38
                    }
                    HEAP8[$2_1 + $6_1 | 0] = $13_1 + 48;
                    $11_1 = HEAP32[$8_1 + 324 >> 2];
                    $1_1 = $4_1 >>> 0 < $11_1 >>> 0 ? $11_1 : $4_1;
                    if ($1_1 >>> 0 >= 41) {
                     break block10
                    }
                    $12_1 = $6_1 + 1 | 0;
                    $1_1 = $1_1 << 2;
                    block39 : {
                     while (1) {
                      $5_1 = 0;
                      if (!$1_1) {
                       break block39
                      }
                      $1_1 = $1_1 - 4 | 0;
                      $3_1 = HEAP32[$8_1 + $1_1 >> 2];
                      $5_1 = HEAP32[($8_1 + 164 | 0) + $1_1 >> 2];
                      if (($3_1 | 0) == ($5_1 | 0)) {
                       continue
                      }
                      break;
                     };
                     $5_1 = ($3_1 >>> 0 > $5_1 >>> 0) - ($3_1 >>> 0 < $5_1 >>> 0) | 0;
                    }
                    $115($8_1 + 1148 | 0, $8_1, 164);
                    $13_1 = HEAP32[$8_1 + 488 >> 2];
                    $1_1 = HEAP32[$8_1 + 1308 >> 2];
                    $3_1 = $1_1 >>> 0 < $13_1 >>> 0 ? $13_1 : $1_1;
                    if ($3_1 >>> 0 > 40) {
                     break folding_inner0
                    }
                    $7_1 = $5_1;
                    block40 : {
                     if (!$3_1) {
                      $3_1 = 0;
                      break block40;
                     }
                     $5_1 = 0;
                     $10_1 = 0;
                     block41 : {
                      if (($3_1 | 0) != 1) {
                       $16_1 = $3_1 & 1;
                       $34_1 = $3_1 & 62;
                       $1_1 = $8_1 + 1148 | 0;
                       $9_1 = $8_1 + 328 | 0;
                       while (1) {
                        $20_1 = HEAP32[$9_1 >> 2];
                        $14_1 = $20_1 + HEAP32[$1_1 >> 2] | 0;
                        $26_1 = $14_1 + ($5_1 & 1) | 0;
                        HEAP32[$1_1 >> 2] = $26_1;
                        $27_1 = HEAP32[$9_1 + 4 >> 2];
                        $28_1 = $1_1 + 4 | 0;
                        $5_1 = $27_1 + HEAP32[$28_1 >> 2] | 0;
                        $14_1 = $5_1 + ($14_1 >>> 0 < $20_1 >>> 0 | $14_1 >>> 0 > $26_1 >>> 0) | 0;
                        HEAP32[$28_1 >> 2] = $14_1;
                        $5_1 = $5_1 >>> 0 < $27_1 >>> 0 | $5_1 >>> 0 > $14_1 >>> 0;
                        $9_1 = $9_1 + 8 | 0;
                        $1_1 = $1_1 + 8 | 0;
                        $10_1 = $10_1 + 2 | 0;
                        if (($34_1 | 0) != ($10_1 | 0)) {
                         continue
                        }
                        break;
                       };
                       if (!$16_1) {
                        break block41
                       }
                      }
                      $1_1 = $10_1 << 2;
                      $10_1 = $1_1 + ($8_1 + 1148 | 0) | 0;
                      $16_1 = $10_1;
                      $20_1 = $5_1;
                      $5_1 = HEAP32[$1_1 + ($8_1 + 328 | 0) >> 2];
                      $1_1 = $5_1 + HEAP32[$10_1 >> 2] | 0;
                      $10_1 = $20_1 + $1_1 | 0;
                      HEAP32[$16_1 >> 2] = $10_1;
                      $5_1 = $1_1 >>> 0 < $5_1 >>> 0 | $1_1 >>> 0 > $10_1 >>> 0;
                     }
                     if (!$5_1) {
                      break block40
                     }
                     if (($3_1 | 0) == 40) {
                      break block9
                     }
                     HEAP32[($8_1 + 1148 | 0) + ($3_1 << 2) >> 2] = 1;
                     $3_1 = $3_1 + 1 | 0;
                    }
                    HEAP32[$8_1 + 1308 >> 2] = $3_1;
                    $1_1 = $3_1 >>> 0 > $17_1 >>> 0 ? $3_1 : $17_1;
                    if ($1_1 >>> 0 >= 41) {
                     break block10
                    }
                    $1_1 = $1_1 << 2;
                    block42 : {
                     while (1) {
                      $3_1 = 0;
                      if (!$1_1) {
                       break block42
                      }
                      $5_1 = $1_1 + $30_1 | 0;
                      $3_1 = $1_1 + $29_1 | 0;
                      $1_1 = $1_1 - 4 | 0;
                      $3_1 = HEAP32[$3_1 >> 2];
                      $5_1 = HEAP32[$5_1 >> 2];
                      if (($3_1 | 0) == ($5_1 | 0)) {
                       continue
                      }
                      break;
                     };
                     $3_1 = ($3_1 >>> 0 > $5_1 >>> 0) - ($3_1 >>> 0 < $5_1 >>> 0) | 0;
                    }
                    if (($7_1 | 0) < ($18_1 | 0)) {
                     break block43
                    }
                    if (($3_1 | 0) < ($18_1 | 0)) {
                     break block44
                    }
                    $10_1 = 0;
                    $5_1 = 0;
                    block45 : {
                     if (!$4_1) {
                      break block45
                     }
                     $14_1 = $4_1 << 2;
                     $1_1 = $14_1 - 4 | 0;
                     $3_1 = ($1_1 >>> 2 | 0) + 1 | 0;
                     $5_1 = $3_1 & 3;
                     block47 : {
                      block46 : {
                       if ($1_1 >>> 0 < 12) {
                        $7_1 = 0;
                        $1_1 = $8_1;
                        break block46;
                       }
                       $9_1 = $3_1 & 2147483644;
                       $7_1 = 0;
                       $1_1 = $8_1;
                       while (1) {
                        $6_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                        $3_1 = i64toi32_i32$HIGH_BITS;
                        $6_1 = $6_1 + $7_1 | 0;
                        $3_1 = $6_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                        HEAP32[$1_1 >> 2] = $6_1;
                        $6_1 = $1_1 + 4 | 0;
                        $7_1 = $6_1;
                        $16_1 = $3_1;
                        $6_1 = __wasm_i64_mul(HEAP32[$6_1 >> 2], 0, 10, 0) + $3_1 | 0;
                        $3_1 = i64toi32_i32$HIGH_BITS;
                        $3_1 = $6_1 >>> 0 < $16_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                        HEAP32[$7_1 >> 2] = $6_1;
                        $6_1 = $1_1 + 8 | 0;
                        $16_1 = $6_1;
                        $7_1 = __wasm_i64_mul(HEAP32[$6_1 >> 2], 0, 10, 0) + $3_1 | 0;
                        $6_1 = i64toi32_i32$HIGH_BITS;
                        $6_1 = $7_1 >>> 0 < $3_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                        HEAP32[$16_1 >> 2] = $7_1;
                        $3_1 = $1_1 + 12 | 0;
                        $7_1 = $3_1;
                        $16_1 = $6_1;
                        $3_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, 10, 0) + $6_1 | 0;
                        $6_1 = i64toi32_i32$HIGH_BITS;
                        $6_1 = $3_1 >>> 0 < $16_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                        HEAP32[$7_1 >> 2] = $3_1;
                        $7_1 = $6_1;
                        $1_1 = $1_1 + 16 | 0;
                        $9_1 = $9_1 - 4 | 0;
                        if ($9_1) {
                         continue
                        }
                        break;
                       };
                       if (!$5_1) {
                        break block47
                       }
                      }
                      $9_1 = $5_1 << 2;
                      while (1) {
                       $6_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                       $3_1 = i64toi32_i32$HIGH_BITS;
                       $6_1 = $6_1 + $7_1 | 0;
                       $3_1 = $6_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                       HEAP32[$1_1 >> 2] = $6_1;
                       $1_1 = $1_1 + 4 | 0;
                       $7_1 = $3_1;
                       $9_1 = $9_1 - 4 | 0;
                       if ($9_1) {
                        continue
                       }
                       break;
                      };
                     }
                     $5_1 = $4_1;
                     if (!$7_1) {
                      break block45
                     }
                     if (($4_1 | 0) == 40) {
                      break block9
                     }
                     HEAP32[$8_1 + $14_1 >> 2] = $7_1;
                     $5_1 = $4_1 + 1 | 0;
                    }
                    HEAP32[$8_1 + 160 >> 2] = $5_1;
                    block48 : {
                     if (!$11_1) {
                      break block48
                     }
                     $14_1 = $11_1 << 2;
                     $1_1 = $14_1 - 4 | 0;
                     $3_1 = ($1_1 >>> 2 | 0) + 1 | 0;
                     $10_1 = $3_1 & 3;
                     block50 : {
                      block49 : {
                       if ($1_1 >>> 0 < 12) {
                        $7_1 = 0;
                        $1_1 = $8_1 + 164 | 0;
                        break block49;
                       }
                       $9_1 = $3_1 & 2147483644;
                       $7_1 = 0;
                       $1_1 = $8_1 + 164 | 0;
                       while (1) {
                        $4_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                        $3_1 = i64toi32_i32$HIGH_BITS;
                        $4_1 = $4_1 + $7_1 | 0;
                        $3_1 = $4_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                        HEAP32[$1_1 >> 2] = $4_1;
                        $4_1 = $1_1 + 4 | 0;
                        $6_1 = $4_1;
                        $7_1 = $3_1;
                        $4_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $3_1 | 0;
                        $3_1 = i64toi32_i32$HIGH_BITS;
                        $3_1 = $4_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                        HEAP32[$6_1 >> 2] = $4_1;
                        $4_1 = $1_1 + 8 | 0;
                        $7_1 = $4_1;
                        $4_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $3_1 | 0;
                        $6_1 = i64toi32_i32$HIGH_BITS;
                        $6_1 = $4_1 >>> 0 < $3_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                        HEAP32[$7_1 >> 2] = $4_1;
                        $3_1 = $1_1 + 12 | 0;
                        $4_1 = $3_1;
                        $7_1 = $6_1;
                        $3_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, 10, 0) + $6_1 | 0;
                        $6_1 = i64toi32_i32$HIGH_BITS;
                        $6_1 = $3_1 >>> 0 < $7_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                        HEAP32[$4_1 >> 2] = $3_1;
                        $7_1 = $6_1;
                        $1_1 = $1_1 + 16 | 0;
                        $9_1 = $9_1 - 4 | 0;
                        if ($9_1) {
                         continue
                        }
                        break;
                       };
                       if (!$10_1) {
                        break block50
                       }
                      }
                      $9_1 = $10_1 << 2;
                      while (1) {
                       $4_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                       $3_1 = i64toi32_i32$HIGH_BITS;
                       $4_1 = $4_1 + $7_1 | 0;
                       $3_1 = $4_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                       HEAP32[$1_1 >> 2] = $4_1;
                       $1_1 = $1_1 + 4 | 0;
                       $7_1 = $3_1;
                       $9_1 = $9_1 - 4 | 0;
                       if ($9_1) {
                        continue
                       }
                       break;
                      };
                     }
                     if (!$7_1) {
                      $10_1 = $11_1;
                      break block48;
                     }
                     if (($11_1 | 0) == 40) {
                      break block9
                     }
                     HEAP32[$14_1 + ($8_1 + 164 | 0) >> 2] = $7_1;
                     $10_1 = $11_1 + 1 | 0;
                    }
                    HEAP32[$8_1 + 324 >> 2] = $10_1;
                    block51 : {
                     if (!$13_1) {
                      $13_1 = 0;
                      break block51;
                     }
                     $11_1 = $13_1 << 2;
                     $1_1 = $11_1 - 4 | 0;
                     $3_1 = ($1_1 >>> 2 | 0) + 1 | 0;
                     $10_1 = $3_1 & 3;
                     block53 : {
                      block52 : {
                       if ($1_1 >>> 0 < 12) {
                        $7_1 = 0;
                        $1_1 = $8_1 + 328 | 0;
                        break block52;
                       }
                       $9_1 = $3_1 & 2147483644;
                       $7_1 = 0;
                       $1_1 = $8_1 + 328 | 0;
                       while (1) {
                        $4_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                        $3_1 = i64toi32_i32$HIGH_BITS;
                        $4_1 = $4_1 + $7_1 | 0;
                        $3_1 = $4_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                        HEAP32[$1_1 >> 2] = $4_1;
                        $4_1 = $1_1 + 4 | 0;
                        $6_1 = $4_1;
                        $7_1 = $3_1;
                        $4_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $3_1 | 0;
                        $3_1 = i64toi32_i32$HIGH_BITS;
                        $3_1 = $4_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                        HEAP32[$6_1 >> 2] = $4_1;
                        $4_1 = $1_1 + 8 | 0;
                        $7_1 = $4_1;
                        $4_1 = __wasm_i64_mul(HEAP32[$4_1 >> 2], 0, 10, 0) + $3_1 | 0;
                        $6_1 = i64toi32_i32$HIGH_BITS;
                        $6_1 = $4_1 >>> 0 < $3_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                        HEAP32[$7_1 >> 2] = $4_1;
                        $3_1 = $1_1 + 12 | 0;
                        $4_1 = $3_1;
                        $7_1 = $6_1;
                        $3_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, 10, 0) + $6_1 | 0;
                        $6_1 = i64toi32_i32$HIGH_BITS;
                        $6_1 = $3_1 >>> 0 < $7_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                        HEAP32[$4_1 >> 2] = $3_1;
                        $7_1 = $6_1;
                        $1_1 = $1_1 + 16 | 0;
                        $9_1 = $9_1 - 4 | 0;
                        if ($9_1) {
                         continue
                        }
                        break;
                       };
                       if (!$10_1) {
                        break block53
                       }
                      }
                      $9_1 = $10_1 << 2;
                      while (1) {
                       $4_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0);
                       $3_1 = i64toi32_i32$HIGH_BITS;
                       $4_1 = $4_1 + $7_1 | 0;
                       $3_1 = $4_1 >>> 0 < $7_1 >>> 0 ? $3_1 + 1 | 0 : $3_1;
                       HEAP32[$1_1 >> 2] = $4_1;
                       $1_1 = $1_1 + 4 | 0;
                       $7_1 = $3_1;
                       $9_1 = $9_1 - 4 | 0;
                       if ($9_1) {
                        continue
                       }
                       break;
                      };
                     }
                     if (!$7_1) {
                      break block51
                     }
                     if (($13_1 | 0) == 40) {
                      break block9
                     }
                     HEAP32[$11_1 + ($8_1 + 328 | 0) >> 2] = $7_1;
                     $13_1 = $13_1 + 1 | 0;
                    }
                    HEAP32[$8_1 + 488 >> 2] = $13_1;
                    $4_1 = $5_1 >>> 0 < $19_1 >>> 0 ? $19_1 : $5_1;
                    if ($4_1 >>> 0 < 41) {
                     continue
                    }
                    break;
                   };
                  }
                  break block19;
                 }
                 if (($3_1 | 0) >= ($18_1 | 0)) {
                  break block54
                 }
                 $94($8_1, 1);
                 $1_1 = HEAP32[$8_1 + 160 >> 2];
                 $1_1 = $1_1 >>> 0 < $17_1 >>> 0 ? $17_1 : $1_1;
                 if ($1_1 >>> 0 >= 41) {
                  break block10
                 }
                 $1_1 = $1_1 << 2;
                 $3_1 = $8_1 - 4 | 0;
                 $4_1 = $8_1 + 488 | 0;
                 while (1) {
                  if (!$1_1) {
                   break block44
                  }
                  $5_1 = $1_1 + $4_1 | 0;
                  $10_1 = $1_1 + $3_1 | 0;
                  $1_1 = $1_1 - 4 | 0;
                  $10_1 = HEAP32[$10_1 >> 2];
                  $5_1 = HEAP32[$5_1 >> 2];
                  if (($10_1 | 0) == ($5_1 | 0)) {
                   continue
                  }
                  break;
                 };
                 if ($5_1 >>> 0 > $10_1 >>> 0) {
                  break block54
                 }
                }
                $3_1 = $2_1 + $12_1 | 0;
                $9_1 = -1;
                $1_1 = $6_1;
                block55 : {
                 while (1) {
                  if (($1_1 | 0) == -1) {
                   break block55
                  }
                  $9_1 = $9_1 + 1 | 0;
                  $4_1 = $1_1 + $2_1 | 0;
                  $1_1 = $1_1 - 1 | 0;
                  if (HEAPU8[$4_1 | 0] == 57) {
                   continue
                  }
                  break;
                 };
                 $1_1 = $1_1 + $2_1 | 0;
                 $3_1 = $1_1 + 1 | 0;
                 HEAP8[$3_1 | 0] = HEAPU8[$3_1 | 0] + 1;
                 if (!$9_1) {
                  break block54
                 }
                 $116($1_1 + 2 | 0, 48, $9_1);
                 break block54;
                }
                HEAP8[$2_1 | 0] = 49;
                if ($6_1) {
                 $116($2_1 + 1 | 0, 48, $6_1)
                }
                if ($12_1 >>> 0 >= 17) {
                 break block56
                }
                HEAP8[$3_1 | 0] = 48;
                $15_1 = $15_1 + 1 | 0;
                $12_1 = $6_1 + 2 | 0;
               }
               if ($12_1 >>> 0 <= 17) {
                break block57
               }
               $91(0, $12_1, 17, 1056428);
               wasm2js_trap();
              }
              $83(1055616, 28, 1056332);
              wasm2js_trap();
             }
             $83(1055808, 29, 1056348);
             wasm2js_trap();
            }
            $83(1055856, 28, 1056364);
            wasm2js_trap();
           }
           $83(1056100, 54, 1056460);
           wasm2js_trap();
          }
          $83(1056028, 55, 1056444);
          wasm2js_trap();
         }
         $92(17, 17, 1056396);
         wasm2js_trap();
        }
        $92($12_1, 17, 1056412);
        wasm2js_trap();
       }
       HEAP16[$0_1 + 8 >> 1] = $15_1;
       HEAP32[$0_1 + 4 >> 2] = $12_1;
       HEAP32[$0_1 >> 2] = $2_1;
       global$0 = $8_1 + 1312 | 0;
       return;
      }
      $91(0, $4_1, 40, 1053820);
      wasm2js_trap();
     }
     $92(40, 40, 1053820);
     wasm2js_trap();
    }
    $91(0, $1_1, 40, 1053820);
    wasm2js_trap();
   }
   $83(1053791, 26, 1053820);
   wasm2js_trap();
  }
  $91(0, $3_1, 40, 1053820);
  wasm2js_trap();
 }
 
 function $88($0_1, $1_1, $2_1) {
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
   $52($2_1, 1053012, HEAP32[$1_1 + 4 >> 2], HEAPU8[$0_1 + 8 | 0], HEAPU8[$0_1 + 9 | 0]);
   wasm2js_trap();
  }
  HEAP32[$0_1 >> 2] = -1;
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $2_1 = $0_1;
  $0_1 = HEAP32[$1_1 + 8 >> 2];
  $52($2_1, 1053040, HEAP32[$1_1 + 4 >> 2], HEAPU8[$0_1 + 8 | 0], HEAPU8[$0_1 + 9 | 0]);
  wasm2js_trap();
 }
 
 function $89($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return $99($1_1, HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $90($0_1, $1_1, $2_1, $3_1) {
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
 
 function $91($0_1, $1_1, $2_1, $3_1) {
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
    $88(1048581, $4_1 + 16 | 0, $3_1);
    wasm2js_trap();
   }
   HEAP32[$4_1 + 8 >> 2] = $0_1;
   HEAP32[$4_1 + 12 >> 2] = $2_1;
   HEAP32[$4_1 + 24 >> 2] = $4_1 + 12;
   HEAP32[$4_1 + 28 >> 2] = 35;
   HEAP32[$4_1 + 16 >> 2] = $4_1 + 8;
   HEAP32[$4_1 + 20 >> 2] = 35;
   $88(1048676, $4_1 + 16 | 0, $3_1);
   wasm2js_trap();
  }
  HEAP32[$4_1 + 8 >> 2] = $1_1;
  HEAP32[$4_1 + 12 >> 2] = $2_1;
  HEAP32[$4_1 + 24 >> 2] = $4_1 + 12;
  HEAP32[$4_1 + 28 >> 2] = 35;
  HEAP32[$4_1 + 16 >> 2] = $4_1 + 8;
  HEAP32[$4_1 + 20 >> 2] = 35;
  $88(1048733, $4_1 + 16 | 0, $3_1);
  wasm2js_trap();
 }
 
 function $92($0_1, $1_1, $2_1) {
  var $3_1 = 0;
  $3_1 = global$0 - 32 | 0;
  global$0 = $3_1;
  HEAP32[$3_1 + 12 >> 2] = $1_1;
  HEAP32[$3_1 + 8 >> 2] = $0_1;
  HEAP32[$3_1 + 24 >> 2] = $3_1 + 8;
  HEAP32[$3_1 + 28 >> 2] = 35;
  HEAP32[$3_1 + 16 >> 2] = $3_1 + 12;
  HEAP32[$3_1 + 20 >> 2] = 35;
  $88(1048621, $3_1 + 16 | 0, $2_1);
  wasm2js_trap();
 }
 
 function $93($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0;
  $9_1 = global$0 - 160 | 0;
  global$0 = $9_1;
  $116($9_1, 0, 160);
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
      $92($1_1, 40, 1053820);
      wasm2js_trap();
     }
     $92($1_1, 40, 1053820);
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
     $92($3_1, 40, 1053820);
     wasm2js_trap();
    }
    $92($3_1, 40, 1053820);
    wasm2js_trap();
   }
   $115($0_1, $9_1, 160);
   HEAP32[$0_1 + 160 >> 2] = $8_1;
   global$0 = $9_1 + 160 | 0;
   return;
  }
  $91(0, $5_1, 40, 1053820);
  wasm2js_trap();
 }
 
 function $94($0_1, $1_1) {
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
        $116($0_1, 0, $1_1);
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
       $92($1_1, 40, 1053820);
       wasm2js_trap();
      }
      $92($3_1, 40, 1053820);
      wasm2js_trap();
     }
     $92($6_1, 40, 1053820);
     wasm2js_trap();
    }
    $83(1053836, 29, 1053820);
    wasm2js_trap();
   }
   $92($2_1, 40, 1053820);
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
 
 function $95($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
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
     $6_1 = $96($2_1, $3_1);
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
      if ($97($12_1, $13_1, $11_1, $2_1, $3_1)) {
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
     if ($97($0_1, $8_1, $11_1, $2_1, $3_1)) {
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
   if ($97($1_1, $0_1, $11_1, $2_1, $3_1)) {
    break block6
   }
   $7_1 = FUNCTION_TABLE[HEAP32[$0_1 + 12 >> 2]]($1_1, $4_1, $5_1) | 0;
  }
  return $7_1;
 }
 
 function $96($0_1, $1_1) {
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
 
 function $97($0_1, $1_1, $2_1, $3_1, $4_1) {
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
 
 function $98($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0;
  $6_1 = global$0 - 16 | 0;
  global$0 = $6_1;
  block1 : {
   block : {
    $3_1 = HEAP32[$2_1 + 4 >> 2];
    if ($3_1) {
     if (FUNCTION_TABLE[HEAP32[$1_1 + 12 >> 2]]($0_1, HEAP32[$2_1 >> 2], $3_1) | 0) {
      break block
     }
    }
    $4_1 = HEAP32[$2_1 + 12 >> 2];
    $3_1 = 0;
    if (!$4_1) {
     break block1
    }
    $5_1 = HEAP32[$2_1 + 8 >> 2];
    $9_1 = $5_1 + Math_imul($4_1, 12) | 0;
    while (1) {
     block9 : {
      block6 : {
       block8 : {
        block7 : {
         block5 : {
          block3 : {
           switch (HEAPU16[$5_1 >> 1] - 1 | 0) {
           default:
            $2_1 = HEAP32[$5_1 + 4 >> 2];
            if ($2_1 >>> 0 < 65) {
             break block5
            }
            $3_1 = HEAP32[$1_1 + 12 >> 2];
            while (1) {
             if (FUNCTION_TABLE[$3_1 | 0]($0_1, 1053865, 64) | 0) {
              break block
             }
             $2_1 = $2_1 + -64 | 0;
             if ($2_1 >>> 0 > 64) {
              continue
             }
             break;
            };
            break block6;
           case 0:
            $3_1 = HEAPU16[$5_1 + 2 >> 1];
            HEAP8[$6_1 + 12 | 0] = 0;
            HEAP32[$6_1 + 8 >> 2] = 0;
            if ($3_1) {
             break block7
            }
            $2_1 = 1;
            break block8;
           case 1:
            break block3;
           };
          }
          if (!(FUNCTION_TABLE[HEAP32[$1_1 + 12 >> 2]]($0_1, HEAP32[$5_1 + 4 >> 2], HEAP32[$5_1 + 8 >> 2]) | 0)) {
           break block9
          }
          break block;
         }
         if ($2_1) {
          break block6
         }
         break block9;
        }
        $2_1 = (($3_1 + 393206 & $3_1 + 524188 ^ $3_1 + 916504 & $3_1 + 514288) >>> 17 | 0) + 1 | 0;
       }
       $7_1 = $2_1 - 1 | 0;
       $4_1 = $7_1 + ($6_1 + 8 | 0) | 0;
       $8_1 = ($3_1 >>> 0) / 10 | 0;
       HEAP8[$4_1 | 0] = $3_1 - Math_imul($8_1, 10) | 48;
       block10 : {
        if (!$7_1) {
         break block10
        }
        HEAP8[$4_1 - 1 | 0] = ($8_1 >>> 0) % 10 | 48;
        if (($2_1 | 0) == 2) {
         break block10
        }
        HEAP8[$4_1 - 2 | 0] = (($3_1 >>> 0) / 100 >>> 0) % 10 | 48;
        if (($2_1 | 0) == 3) {
         break block10
        }
        HEAP8[$4_1 - 3 | 0] = (($3_1 >>> 0) / 1e3 >>> 0) % 10 | 48;
        if (($2_1 | 0) == 4) {
         break block10
        }
        HEAP8[$4_1 - 4 | 0] = ($3_1 >>> 0) / 1e4 | 48;
        if (($2_1 | 0) == 5) {
         break block10
        }
        HEAP8[$4_1 - 5 | 0] = 48;
        if (($2_1 | 0) == 6) {
         break block10
        }
        HEAP8[$4_1 - 6 | 0] = 48;
        if (($2_1 | 0) == 7) {
         break block10
        }
        HEAP8[$4_1 - 7 | 0] = 48;
       }
       if (!(FUNCTION_TABLE[HEAP32[$1_1 + 12 >> 2]]($0_1, $6_1 + 8 | 0, $2_1) | 0)) {
        break block9
       }
       break block;
      }
      if (FUNCTION_TABLE[HEAP32[$1_1 + 12 >> 2]]($0_1, 1053865, $2_1) | 0) {
       break block
      }
     }
     $5_1 = $5_1 + 12 | 0;
     if (($9_1 | 0) != ($5_1 | 0)) {
      continue
     }
     break;
    };
    $3_1 = 0;
    break block1;
   }
   $3_1 = 1;
  }
  global$0 = $6_1 + 16 | 0;
  return $3_1;
 }
 
 function $99($0_1, $1_1, $2_1) {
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
         $4_1 = $96($1_1, $2_1);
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
 
 function $100($0_1, $1_1) {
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
    $7_1 = HEAPU8[$7_1 + 1053940 | 0] | HEAPU8[$7_1 + 1053941 | 0] << 8;
    HEAP8[$4_1 | 0] = $7_1;
    HEAP8[$4_1 + 1 | 0] = $7_1 >>> 8;
    $2_1 = $2_1 - 2 | 0;
    $4_1 = ($9_1 - Math_imul($10_1, 100) & 65535) << 1;
    $4_1 = HEAPU8[$4_1 + 1053940 | 0] | HEAPU8[$4_1 + 1053941 | 0] << 8;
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
   $2_1 = HEAPU8[$2_1 + 1053940 | 0] | HEAPU8[$2_1 + 1053941 | 0] << 8;
   HEAP8[$6_1 | 0] = $2_1;
   HEAP8[$6_1 + 1 | 0] = $2_1 >>> 8;
  }
  if (!($0_1 ? 0 : $8_1)) {
   $3_1 = $3_1 - 1 | 0;
   HEAP8[$3_1 + ($5_1 + 6 | 0) | 0] = HEAPU8[($0_1 << 1) + 1053941 | 0];
  }
  $0_1 = $95($1_1, 1, 1, 0, ($5_1 + 6 | 0) + $3_1 | 0, 10 - $3_1 | 0);
  global$0 = $5_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $101($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  HEAP32[$1_1 >> 2] = $1_1 + 15;
  HEAP32[$1_1 + 4 >> 2] = 36;
  $88(1049069, $1_1, $0_1);
  wasm2js_trap();
 }
 
 function $102($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return $99($1_1, 1056770, 24) | 0;
 }
 
 function $103($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  HEAP32[$1_1 >> 2] = $1_1 + 15;
  HEAP32[$1_1 + 4 >> 2] = 37;
  $88(1049069, $1_1, $0_1);
  wasm2js_trap();
 }
 
 function $104($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return $99($1_1, 1056738, 32) | 0;
 }
 
 function $105($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$0_1 + 4 >> 2] + 12 >> 2]](HEAP32[$0_1 >> 2], $1_1) | 0;
 }
 
 function $106($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return $90(HEAP32[$1_1 >> 2], HEAP32[$1_1 + 4 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $107($0_1) {
  $88(1054141, 51, $0_1);
  wasm2js_trap();
 }
 
 function $108($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1, $9_1, $10_1, $11_1) {
  var $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0;
  block2 : {
   block7 : {
    block3 : {
     block : {
      block1 : {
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
           $13_1 = $9_1 - (($7_1 << 1 | $6_1 >>> 31) + ($8_1 >>> 0 < $12_1 >>> 0) | 0) | 0;
           $12_1 = $11_1 << 1 | $10_1 >>> 31;
           if (($13_1 | 0) == ($12_1 | 0) & $10_1 << 1 >>> 0 <= $15_1 >>> 0 | $12_1 >>> 0 < $13_1 >>> 0) {
            break block1
           }
          }
          if (($7_1 | 0) == ($11_1 | 0) & $6_1 >>> 0 <= $10_1 >>> 0 | $7_1 >>> 0 < $11_1 >>> 0) {
           break block2
          }
          $13_1 = $6_1 - $10_1 | 0;
          $12_1 = $8_1 - $13_1 | 0;
          $6_1 = $7_1 - (($6_1 >>> 0 < $10_1 >>> 0) + $11_1 | 0) | 0;
          $7_1 = $9_1 - ($6_1 + ($8_1 >>> 0 < $13_1 >>> 0) | 0) | 0;
          if (($7_1 | 0) == ($6_1 | 0) & $12_1 >>> 0 > $13_1 >>> 0 | $6_1 >>> 0 < $7_1 >>> 0) {
           break block2
          }
          if ($2_1 >>> 0 < $3_1 >>> 0) {
           break block3
          }
          $8_1 = $1_1 + $3_1 | 0;
          $6_1 = $1_1;
          while (1) {
           if (($3_1 | 0) == ($14_1 | 0)) {
            break block4
           }
           $14_1 = $14_1 + 1 | 0;
           $6_1 = $6_1 - 1 | 0;
           $7_1 = $6_1 + $3_1 | 0;
           if (HEAPU8[$7_1 | 0] == 57) {
            continue
           }
           break;
          };
          HEAP8[$7_1 | 0] = HEAPU8[$7_1 | 0] + 1;
          $5_1 = $14_1 - 1 | 0;
          if (!$5_1) {
           break block5
          }
          $116($7_1 + 1 | 0, 48, $5_1);
          break block5;
         }
         HEAP32[$0_1 >> 2] = 0;
         return;
        }
        block6 : {
         if (!$3_1) {
          $14_1 = 49;
          break block6;
         }
         HEAP8[$1_1 | 0] = 49;
         $14_1 = 48;
         $6_1 = $3_1 - 1 | 0;
         if (!$6_1) {
          break block6
         }
         $116($1_1 + 1 | 0, 48, $6_1);
        }
        $4_1 = $4_1 + 1 << 16 >> 16;
        if (($4_1 | 0) <= $5_1 << 16 >> 16) {
         break block5
        }
        if ($2_1 >>> 0 <= $3_1 >>> 0) {
         break block5
        }
        HEAP8[$8_1 | 0] = $14_1;
        $3_1 = $3_1 + 1 | 0;
       }
       if ($2_1 >>> 0 >= $3_1 >>> 0) {
        break block7
       }
       $91(0, $3_1, $2_1, 1056672);
       wasm2js_trap();
      }
      if ($2_1 >>> 0 >= $3_1 >>> 0) {
       break block7
      }
      $91(0, $3_1, $2_1, 1056704);
      wasm2js_trap();
     }
     HEAP32[$0_1 >> 2] = 0;
     return;
    }
    $91(0, $3_1, $2_1, 1056688);
    wasm2js_trap();
   }
   HEAP16[$0_1 + 8 >> 1] = $4_1;
   HEAP32[$0_1 + 4 >> 2] = $3_1;
   HEAP32[$0_1 >> 2] = $1_1;
   return;
  }
  HEAP32[$0_1 >> 2] = 0;
 }
 
 function $109($0_1, $1_1) {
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
      $9_1 = HEAP32[($2_1 << 2) + 1056476 >> 2] >>> $2_1 | 0;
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
     $1_1 = HEAP32[($1_1 << 2) + 1056476 >> 2];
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
      $93($0_1, 1056516, 2)
     }
     if ($1_1 & 32) {
      $93($0_1, 1056524, 3)
     }
     if ($1_1 & 64) {
      $93($0_1, 1056536, 5)
     }
     if ($1_1 & 128) {
      $93($0_1, 1056556, 10)
     }
     if ($1_1 & 256) {
      $93($0_1, 1056596, 19)
     }
     $94($0_1, $1_1);
     return;
    }
    break block3;
   }
   $91(0, $7_1, 40, 1053820);
   wasm2js_trap();
  }
  $92(40, 40, 1053820);
  wasm2js_trap();
 }
 
 function $110($0_1, $1_1) {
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
   $2_1 = HEAPU8[$2_1 + 1053940 | 0] | HEAPU8[$2_1 + 1053941 | 0] << 8;
   HEAP8[$3_1 + 14 | 0] = $2_1;
   HEAP8[$3_1 + 15 | 0] = $2_1 >>> 8;
   $2_1 = 1;
  }
  if (!($4_1 ? 0 : $0_1)) {
   $2_1 = $2_1 - 1 | 0;
   HEAP8[$2_1 + ($3_1 + 13 | 0) | 0] = HEAPU8[($4_1 << 1) + 1053941 | 0];
  }
  $0_1 = $95($1_1, 1, 1, 0, ($3_1 + 13 | 0) + $2_1 | 0, 3 - $2_1 | 0);
  global$0 = $3_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $111($0_1, $1_1) {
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
    $3_1 = HEAPU8[$3_1 + 1053940 | 0] | HEAPU8[$3_1 + 1053941 | 0] << 8;
    HEAP8[$8_1 | 0] = $3_1;
    HEAP8[$8_1 + 1 | 0] = $3_1 >>> 8;
    $8_1 = $11_1 - 2 | 0;
    $3_1 = ($12_1 - Math_imul($13_1, 100) & 65535) << 1;
    $3_1 = HEAPU8[$3_1 + 1053940 | 0] | HEAPU8[$3_1 + 1053941 | 0] << 8;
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
   $2_1 = HEAPU8[$2_1 + 1053940 | 0] | HEAPU8[$2_1 + 1053941 | 0] << 8;
   HEAP8[$6_1 | 0] = $2_1;
   HEAP8[$6_1 + 1 | 0] = $2_1 >>> 8;
   $5_1 = 0;
  }
  if (!(!($0_1 | $5_1) & ($9_1 | $10_1) != 0)) {
   $4_1 = $4_1 - 1 | 0;
   HEAP8[$4_1 + ($7_1 + 12 | 0) | 0] = HEAPU8[($0_1 << 1) + 1053941 | 0];
  }
  $0_1 = $9_1;
  if (($0_1 | 0) > 0) {
   $0_1 = 1
  } else {
   $0_1 = ($0_1 | 0) >= 0
  }
  $0_1 = $95($1_1, $0_1, 1, 0, ($7_1 + 12 | 0) + $4_1 | 0, 20 - $4_1 | 0);
  global$0 = $7_1 + 32 | 0;
  return $0_1 | 0;
 }
 
 function $112($0_1, $1_1) {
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
       $4_1 = HEAPU8[$4_1 + 1053940 | 0] | HEAPU8[$4_1 + 1053941 | 0] << 8;
       HEAP8[$8_1 | 0] = $4_1;
       HEAP8[$8_1 + 1 | 0] = $4_1 >>> 8;
       $8_1 = $10_1 - 2 | 0;
       $4_1 = ($12_1 - Math_imul($13_1, 100) & 65535) << 1;
       $4_1 = HEAPU8[$4_1 + 1053940 | 0] | HEAPU8[$4_1 + 1053941 | 0] << 8;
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
      $2_1 = HEAPU8[$2_1 + 1053940 | 0] | HEAPU8[$2_1 + 1053941 | 0] << 8;
      HEAP8[$5_1 | 0] = $2_1;
      HEAP8[$5_1 + 1 | 0] = $2_1 >>> 8;
      $2_1 = 0;
     }
     if (!(!($2_1 | $3_1) & ($9_1 | $14_1) != 0)) {
      $0_1 = $0_1 - 1 | 0;
      HEAP8[$0_1 + ($7_1 + 12 | 0) | 0] = HEAPU8[($3_1 << 1) + 1053941 | 0];
     }
     $0_1 = $95($1_1, 1, 1, 0, ($7_1 + 12 | 0) + $0_1 | 0, 20 - $0_1 | 0);
     global$0 = $7_1 + 32 | 0;
     break block1;
    }
    $3_1 = HEAP32[$2_1 >> 2];
    $2_1 = HEAP32[$2_1 + 4 >> 2];
    $0_1 = 0;
    while (1) {
     HEAP8[($0_1 + $6_1 | 0) + 15 | 0] = HEAPU8[($3_1 & 15) + 1053557 | 0];
     $0_1 = $0_1 - 1 | 0;
     $5_1 = $2_1;
     $2_1 = $2_1 >>> 4 | 0;
     $3_1 = ($5_1 & 15) << 28 | $3_1 >>> 4;
     if ($2_1 | $3_1) {
      continue
     }
     break;
    };
    $0_1 = $95($1_1, 1, 1056720, 2, ($0_1 + $6_1 | 0) + 16 | 0, 0 - $0_1 | 0);
    break block1;
   }
   $3_1 = HEAP32[$2_1 >> 2];
   $2_1 = HEAP32[$2_1 + 4 >> 2];
   $0_1 = 0;
   while (1) {
    HEAP8[($0_1 + $6_1 | 0) + 15 | 0] = HEAPU8[($3_1 & 15) + 1056722 | 0];
    $0_1 = $0_1 - 1 | 0;
    $5_1 = $2_1;
    $2_1 = $2_1 >>> 4 | 0;
    $3_1 = ($5_1 & 15) << 28 | $3_1 >>> 4;
    if ($2_1 | $3_1) {
     continue
    }
    break;
   };
   $0_1 = $95($1_1, 1, 1056720, 2, ($0_1 + $6_1 | 0) + 16 | 0, 0 - $0_1 | 0);
  }
  global$0 = $6_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $113($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = 0, $21_1 = 0, $22_1 = 0, $23_1 = 0, $24_1 = 0, $25_1 = 0, $26_1 = 0, $27_1 = Math_fround(0), $28_1 = Math_fround(0), $29_1 = 0, $30_1 = 0, $31_1 = 0, $32_1 = 0, $33_1 = 0, $34_1 = 0, $35_1 = 0, $36_1 = 0, $37_1 = 0, $38_1 = 0, $39_1 = 0, $40_1 = 0, $41_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $5_1 = HEAP32[$1_1 + 8 >> 2];
  $2_1 = $5_1 & 2097152;
  $3_1 = HEAP32[$0_1 >> 2];
  $27_1 = HEAPF32[$0_1 >> 2];
  if (!($5_1 & 268435456)) {
   block : {
    $28_1 = Math_fround(Math_abs($27_1));
    if ($28_1 >= Math_fround(10000000272564224.0)) {
     break block
    }
    if ($27_1 != Math_fround(0.0) & $28_1 < Math_fround(9.999999747378752e-05)) {
     break block
    }
    $4_1 = ($2_1 | 0) != 0;
    $0_1 = global$0 - 128 | 0;
    global$0 = $0_1;
    $5_1 = 0;
    $2_1 = $3_1;
    $6_1 = $2_1 & 8388607;
    $10_1 = $2_1 >>> 23 & 255;
    $3_1 = $10_1 ? $6_1 | 8388608 : $2_1 << 1 & 16777214;
    $12_1 = $3_1 & 1;
    $9_1 = 2;
    block5 : {
     block4 : {
      block3 : {
       block2 : {
        block1 : {
         $14_1 = !$6_1;
         $8_1 = $6_1 ? 3 : 2;
         $6_1 = $2_1 & 2139095040;
         switch ((($6_1 | 0) == 2139095040 ? $14_1 : $6_1 ? 4 : $8_1) - 1 | 0) {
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
        $9_1 = 3;
        break block5;
       }
       $9_1 = 4;
       break block5;
      }
      $7_1 = $10_1 - 150 | 0;
      $9_1 = !$12_1;
      $11_1 = 1;
      break block5;
     }
     $5_1 = $3_1 >>> 31 | 0;
     $6_1 = ($3_1 | 0) == 8388608;
     $3_1 = $6_1 ? 33554432 : $3_1 << 1;
     $5_1 = $6_1 ? 0 : $5_1;
     $11_1 = $6_1 ? 2 : 1;
     $9_1 = !$12_1;
     $7_1 = $10_1 + ($6_1 ? -152 : -151) | 0;
    }
    HEAP16[$0_1 + 120 >> 1] = $7_1;
    HEAP32[$0_1 + 112 >> 2] = $11_1;
    HEAP32[$0_1 + 116 >> 2] = 0;
    HEAP32[$0_1 + 104 >> 2] = 1;
    HEAP32[$0_1 + 108 >> 2] = 0;
    HEAP32[$0_1 + 96 >> 2] = $3_1;
    HEAP32[$0_1 + 100 >> 2] = $5_1;
    HEAP8[$0_1 + 122 | 0] = $9_1;
    block11 : {
     block10 : {
      block9 : {
       block8 : {
        block7 : {
         block6 : {
          if (($9_1 & 255) >>> 0 <= 1) {
           $86($0_1 + 32 | 0, $0_1 + 96 | 0, $0_1 + 15 | 0);
           $3_1 = ($2_1 | 0) < 0;
           $11_1 = $3_1 ? 1053671 : 1;
           $3_1 = $3_1 ? 1053671 : 1053672;
           $2_1 = $2_1 >>> 31 | 0;
           if (!HEAP32[$0_1 + 32 >> 2]) {
            break block6
           }
           HEAP32[$0_1 + 88 >> 2] = HEAP32[$0_1 + 40 >> 2];
           $5_1 = HEAP32[$0_1 + 36 >> 2];
           HEAP32[$0_1 + 80 >> 2] = HEAP32[$0_1 + 32 >> 2];
           HEAP32[$0_1 + 84 >> 2] = $5_1;
           break block7;
          }
          $3_1 = $9_1 - 2 & 255;
          if (!$3_1) {
           break block8
          }
          $9_1 = 1;
          $5_1 = ($2_1 | 0) < 0;
          $7_1 = $4_1 ? ($5_1 ? 1053671 : 1053672) : $5_1 ? 1053671 : 1;
          $4_1 = $4_1 | $2_1 >>> 31;
          if (($3_1 | 0) != 2) {
           break block9
          }
          HEAP16[$0_1 + 32 >> 1] = 2;
          break block10;
         }
         $87($0_1 + 80 | 0, $0_1 + 96 | 0, $0_1 + 15 | 0);
        }
        $7_1 = $4_1 ? $3_1 : $11_1;
        $4_1 = $2_1 | $4_1;
        $84($0_1, HEAP32[$0_1 + 80 >> 2], HEAP32[$0_1 + 84 >> 2], HEAPU16[$0_1 + 88 >> 1], 1, $0_1 + 32 | 0);
        $9_1 = HEAP32[$0_1 + 4 >> 2];
        $3_1 = HEAP32[$0_1 >> 2];
        break block11;
       }
       HEAP32[$0_1 + 40 >> 2] = 3;
       HEAP32[$0_1 + 36 >> 2] = 1053673;
       HEAP16[$0_1 + 32 >> 1] = 2;
       $7_1 = 1;
       $4_1 = 0;
       $9_1 = 1;
       $3_1 = $0_1 + 32 | 0;
       break block11;
      }
      HEAP32[$0_1 + 40 >> 2] = 3;
      HEAP32[$0_1 + 36 >> 2] = 1053676;
      HEAP16[$0_1 + 32 >> 1] = 2;
      $3_1 = $0_1 + 32 | 0;
      break block11;
     }
     HEAP32[$0_1 + 48 >> 2] = 1;
     HEAP16[$0_1 + 44 >> 1] = 0;
     $9_1 = 2;
     HEAP32[$0_1 + 40 >> 2] = 2;
     HEAP32[$0_1 + 36 >> 2] = 1053680;
     $3_1 = $0_1 + 32 | 0;
    }
    HEAP32[$0_1 + 92 >> 2] = $9_1;
    HEAP32[$0_1 + 88 >> 2] = $3_1;
    HEAP32[$0_1 + 84 >> 2] = $4_1;
    HEAP32[$0_1 + 80 >> 2] = $7_1;
    $1_1 = $85($1_1, $0_1 + 80 | 0);
    global$0 = $0_1 + 128 | 0;
    return $1_1 | 0;
   }
   $6_1 = ($2_1 | 0) != 0;
   $0_1 = global$0 - 160 | 0;
   global$0 = $0_1;
   $5_1 = 0;
   $2_1 = $3_1;
   $10_1 = $2_1 & 8388607;
   $7_1 = $2_1 >>> 23 & 255;
   $3_1 = $7_1 ? $10_1 | 8388608 : $2_1 << 1 & 16777214;
   $12_1 = $3_1 & 1;
   $9_1 = 2;
   block16 : {
    block15 : {
     block14 : {
      block13 : {
       block12 : {
        $14_1 = !$10_1;
        $8_1 = $10_1 ? 3 : 2;
        $10_1 = $2_1 & 2139095040;
        switch ((($10_1 | 0) == 2139095040 ? $14_1 : $10_1 ? 4 : $8_1) - 1 | 0) {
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
       $9_1 = 3;
       break block16;
      }
      $9_1 = 4;
      break block16;
     }
     $4_1 = $7_1 - 150 | 0;
     $9_1 = !$12_1;
     $11_1 = 1;
     break block16;
    }
    $5_1 = $3_1 >>> 31 | 0;
    $4_1 = ($3_1 | 0) == 8388608;
    $3_1 = $4_1 ? 33554432 : $3_1 << 1;
    $5_1 = $4_1 ? 0 : $5_1;
    $11_1 = $4_1 ? 2 : 1;
    $9_1 = !$12_1;
    $4_1 = $7_1 + ($4_1 ? -152 : -151) | 0;
   }
   HEAP16[$0_1 + 136 >> 1] = $4_1;
   HEAP32[$0_1 + 128 >> 2] = $11_1;
   HEAP32[$0_1 + 132 >> 2] = 0;
   HEAP32[$0_1 + 120 >> 2] = 1;
   HEAP32[$0_1 + 124 >> 2] = 0;
   HEAP32[$0_1 + 112 >> 2] = $3_1;
   HEAP32[$0_1 + 116 >> 2] = $5_1;
   HEAP8[$0_1 + 138 | 0] = $9_1;
   block21 : {
    block24 : {
     block23 : {
      block22 : {
       block20 : {
        block19 : {
         block18 : {
          block17 : {
           if ($9_1 >>> 0 <= 1) {
            $86($0_1 + 96 | 0, $0_1 + 112 | 0, $0_1 + 7 | 0);
            if (!HEAP32[$0_1 + 96 >> 2]) {
             break block17
            }
            HEAP32[$0_1 + 152 >> 2] = HEAP32[$0_1 + 104 >> 2];
            $5_1 = HEAP32[$0_1 + 100 >> 2];
            HEAP32[$0_1 + 144 >> 2] = HEAP32[$0_1 + 96 >> 2];
            HEAP32[$0_1 + 148 >> 2] = $5_1;
            break block18;
           }
           $5_1 = $9_1 - 2 & 255;
           if (!$5_1) {
            break block19
           }
           $9_1 = 1;
           $3_1 = ($2_1 | 0) < 0;
           $3_1 = $6_1 ? ($3_1 ? 1053671 : 1053672) : $3_1 ? 1053671 : 1;
           $4_1 = $6_1 | $2_1 >>> 31;
           if (($5_1 | 0) == 2) {
            break block20
           }
           HEAP32[$0_1 + 32 >> 2] = 3;
           HEAP32[$0_1 + 28 >> 2] = 1053676;
           HEAP16[$0_1 + 24 >> 1] = 2;
           break block21;
          }
          $87($0_1 + 144 | 0, $0_1 + 112 | 0, $0_1 + 7 | 0);
         }
         $5_1 = HEAP32[$0_1 + 148 >> 2];
         if (!$5_1) {
          break block22
         }
         $3_1 = HEAP32[$0_1 + 144 >> 2];
         if (HEAPU8[$3_1 | 0] <= 48) {
          break block23
         }
         $11_1 = ($2_1 | 0) < 0;
         $4_1 = $11_1 ? 1053671 : 1;
         $11_1 = $11_1 ? 1053671 : 1053672;
         $10_1 = $2_1 >>> 31 | 0;
         $2_1 = HEAP16[$0_1 + 152 >> 1];
         HEAP32[$0_1 + 32 >> 2] = 1;
         HEAP32[$0_1 + 28 >> 2] = $3_1;
         HEAP16[$0_1 + 24 >> 1] = 2;
         $5_1 = $5_1 - 1 | 0;
         if (!$5_1) {
          $7_1 = $0_1 + 36 | 0;
          $9_1 = 3;
          break block24;
         }
         $7_1 = $0_1 + 60 | 0;
         HEAP32[$0_1 + 56 >> 2] = $5_1;
         HEAP16[$0_1 + 48 >> 1] = 2;
         HEAP32[$0_1 + 40 >> 2] = 1054140;
         HEAP16[$0_1 + 36 >> 1] = 2;
         HEAP32[$0_1 + 44 >> 2] = 1;
         HEAP32[$0_1 + 52 >> 2] = $3_1 + 1;
         $9_1 = 5;
         break block24;
        }
        HEAP32[$0_1 + 32 >> 2] = 3;
        HEAP32[$0_1 + 28 >> 2] = 1053673;
        HEAP16[$0_1 + 24 >> 1] = 2;
        $3_1 = 1;
        $4_1 = 0;
        $9_1 = 1;
        break block21;
       }
       HEAP32[$0_1 + 32 >> 2] = 3;
       HEAP16[$0_1 + 24 >> 1] = 2;
       HEAP32[$0_1 + 28 >> 2] = 1053682;
       break block21;
      }
      $83(1054166, 33, 1054280);
      wasm2js_trap();
     }
     $83(1054216, 31, 1054296);
     wasm2js_trap();
    }
    $3_1 = $6_1 ? $11_1 : $4_1;
    $4_1 = $6_1 | $10_1;
    HEAP16[$7_1 + 12 >> 1] = 1;
    HEAP16[$7_1 >> 1] = 2;
    $5_1 = ($2_1 | 0) <= 0;
    HEAP32[$7_1 + 8 >> 2] = $5_1 ? 2 : 1;
    HEAP32[$7_1 + 4 >> 2] = $5_1 ? 1054314 : 1054312;
    $5_1 = $2_1 - 1 | 0;
    $2_1 = $5_1 >> 31;
    HEAP16[$7_1 + 14 >> 1] = ($2_1 ^ $5_1) - $2_1;
   }
   HEAP32[$0_1 + 108 >> 2] = $9_1;
   HEAP32[$0_1 + 100 >> 2] = $4_1;
   HEAP32[$0_1 + 96 >> 2] = $3_1;
   HEAP32[$0_1 + 104 >> 2] = $0_1 + 24;
   $1_1 = $85($1_1, $0_1 + 96 | 0);
   global$0 = $0_1 + 160 | 0;
   return $1_1 | 0;
  }
  $26_1 = ($2_1 | 0) != 0;
  $34_1 = $1_1;
  $24_1 = HEAPU16[$1_1 + 14 >> 1];
  $1_1 = 0;
  $10_1 = global$0 - 1136 | 0;
  global$0 = $10_1;
  $5_1 = 0;
  $2_1 = $3_1;
  $4_1 = $2_1 & 8388607;
  $6_1 = $2_1 >>> 23 & 255;
  $3_1 = $6_1 ? $4_1 | 8388608 : $2_1 << 1 & 16777214;
  $9_1 = $3_1 & 1;
  $0_1 = 2;
  block29 : {
   block28 : {
    block27 : {
     block26 : {
      block25 : {
       $14_1 = !$4_1;
       $12_1 = $4_1 ? 3 : 2;
       $4_1 = $2_1 & 2139095040;
       switch ((($4_1 | 0) == 2139095040 ? $14_1 : $4_1 ? 4 : $12_1) - 1 | 0) {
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
      $0_1 = 3;
      break block29;
     }
     $0_1 = 4;
     break block29;
    }
    $1_1 = $6_1 - 150 | 0;
    $0_1 = !$9_1;
    $11_1 = 1;
    break block29;
   }
   $0_1 = $3_1;
   $5_1 = $0_1 >>> 31 | 0;
   $1_1 = ($0_1 | 0) == 8388608;
   $3_1 = $1_1 ? 33554432 : $0_1 << 1;
   $5_1 = $1_1 ? 0 : $5_1;
   $11_1 = $1_1 ? 2 : 1;
   $0_1 = !$9_1;
   $1_1 = $6_1 + ($1_1 ? -152 : -151) | 0;
  }
  HEAP16[$10_1 + 1128 >> 1] = $1_1;
  HEAP32[$10_1 + 1120 >> 2] = $11_1;
  HEAP32[$10_1 + 1124 >> 2] = 0;
  HEAP32[$10_1 + 1112 >> 2] = 1;
  HEAP32[$10_1 + 1116 >> 2] = 0;
  HEAP32[$10_1 + 1104 >> 2] = $3_1;
  HEAP32[$10_1 + 1108 >> 2] = $5_1;
  HEAP8[$10_1 + 1130 | 0] = $0_1;
  block33 : {
   block30 : {
    if (($0_1 & 255) >>> 0 <= 1) {
     $0_1 = $1_1 << 16 >> 16;
     $0_1 = Math_imul(($0_1 | 0) < 0 ? -12 : 5, $0_1);
     if ($0_1 >>> 0 < 16064) {
      break block30
     }
     $83(1053688, 37, 1053728);
     wasm2js_trap();
    }
    block32 : {
     block31 : {
      $3_1 = $0_1 - 2 & 255;
      if ($3_1) {
       $0_1 = 1;
       $1_1 = ($2_1 | 0) < 0;
       $1_1 = $26_1 ? ($1_1 ? 1053671 : 1053672) : $1_1 ? 1053671 : 1;
       $9_1 = $2_1 >>> 31 | $26_1;
       if (($3_1 | 0) != 2) {
        break block31
       }
       HEAP16[$10_1 + 1040 >> 1] = 2;
       if ($24_1) {
        break block32
       }
       HEAP32[$10_1 + 1048 >> 2] = 1;
       HEAP32[$10_1 + 1044 >> 2] = 1053679;
       $3_1 = $10_1 + 1040 | 0;
       break block33;
      }
      HEAP32[$10_1 + 1048 >> 2] = 3;
      HEAP32[$10_1 + 1044 >> 2] = 1053673;
      HEAP16[$10_1 + 1040 >> 1] = 2;
      $1_1 = 1;
      $9_1 = 0;
      $0_1 = 1;
      $3_1 = $10_1 + 1040 | 0;
      break block33;
     }
     HEAP32[$10_1 + 1048 >> 2] = 3;
     HEAP32[$10_1 + 1044 >> 2] = 1053676;
     HEAP16[$10_1 + 1040 >> 1] = 2;
     $3_1 = $10_1 + 1040 | 0;
     break block33;
    }
    HEAP32[$10_1 + 1056 >> 2] = $24_1;
    HEAP16[$10_1 + 1052 >> 1] = 0;
    $0_1 = 2;
    HEAP32[$10_1 + 1048 >> 2] = 2;
    HEAP32[$10_1 + 1044 >> 2] = 1053680;
    $3_1 = $10_1 + 1040 | 0;
    break block33;
   }
   $1_1 = ($2_1 | 0) < 0;
   $35_1 = $1_1 ? 1053671 : 1;
   $36_1 = $1_1 ? 1053671 : 1053672;
   $37_1 = $2_1 >>> 31 | 0;
   $8_1 = $10_1 + 1040 | 0;
   $17_1 = $10_1 + 16 | 0;
   $12_1 = ($0_1 >>> 4 | 0) + 21 | 0;
   $14_1 = $24_1 << 16 >> 16 < 0 ? -32768 : 0 - $24_1 | 0;
   $21_1 = global$0 - 16 | 0;
   global$0 = $21_1;
   block43 : {
    block37 : {
     block39 : {
      block38 : {
       block36 : {
        block35 : {
         block34 : {
          $3_1 = $10_1 + 1104 | 0;
          $1_1 = $3_1;
          $0_1 = HEAP32[$1_1 >> 2];
          $1_1 = HEAP32[$1_1 + 4 >> 2];
          if ($0_1 | $1_1) {
           if (($1_1 | 0) == 536870912 | $1_1 >>> 0 > 536870912) {
            break block34
           }
           if (!$12_1) {
            break block35
           }
           $5_1 = HEAPU16[$3_1 + 24 >> 1];
           $3_1 = Math_clz32($1_1);
           $2_1 = ($3_1 | 0) == 32 ? Math_clz32($0_1) + 32 | 0 : $3_1;
           $4_1 = $5_1 - $2_1 | 0;
           $3_1 = (Math_imul(-96 - $4_1 << 16 >> 16, 80) + 86960 | 0) / 2126 | 0;
           if ($3_1 >>> 0 > 80) {
            break block36
           }
           $5_1 = $3_1 << 4;
           $3_1 = $5_1;
           $6_1 = HEAP32[$3_1 + 1054320 >> 2];
           $9_1 = HEAP32[$3_1 + 1054324 >> 2];
           $11_1 = $0_1;
           $3_1 = $2_1 & 31;
           if (($2_1 & 63) >>> 0 >= 32) {
            $1_1 = $0_1 << $3_1;
            $0_1 = 0;
           } else {
            $1_1 = (1 << $3_1) - 1 & $11_1 >>> 32 - $3_1 | $1_1 << $3_1;
            $0_1 = $11_1 << $3_1;
           }
           $114($21_1, $6_1, $9_1, $0_1, $1_1);
           $2_1 = HEAP32[$21_1 + 4 >> 2] >>> 31 | 0;
           $3_1 = $2_1 + HEAP32[$21_1 + 8 >> 2] | 0;
           $1_1 = HEAP32[$21_1 + 12 >> 2];
           $1_1 = $2_1 >>> 0 > $3_1 >>> 0 ? $1_1 + 1 | 0 : $1_1;
           $11_1 = $1_1;
           $6_1 = $3_1;
           $15_1 = -64 - ($4_1 + HEAPU16[$5_1 + 1054328 >> 1] | 0) | 0;
           $0_1 = $15_1 & 31;
           if (($15_1 & 63) >>> 0 >= 32) {
            $0_1 = $1_1 >>> $0_1 | 0
           } else {
            $0_1 = ((1 << $0_1) - 1 & $1_1) << 32 - $0_1 | $3_1 >>> $0_1
           }
           $18_1 = HEAPU16[$5_1 + 1054330 >> 1];
           $3_1 = $15_1 & 31;
           if (($15_1 & 63) >>> 0 >= 32) {
            $1_1 = 1 << $3_1;
            $5_1 = 0;
           } else {
            $5_1 = 1 << $3_1;
            $1_1 = $5_1 - 1 & 1 >>> 32 - $3_1;
           }
           $19_1 = $5_1;
           $9_1 = $1_1;
           $25_1 = $1_1 - !$19_1 | 0;
           $2_1 = $11_1 & $25_1;
           $5_1 = $2_1;
           $16_1 = $19_1 - 1 | 0;
           $3_1 = $6_1 & $16_1;
           if (!($2_1 | $3_1)) {
            if ($12_1 >>> 0 > 10) {
             break block37
            }
            if (HEAPU32[($12_1 << 2) + 1056472 >> 2] > $0_1 >>> 0) {
             break block37
            }
           }
           $2_1 = $15_1 & 63;
           if ($0_1 >>> 0 >= 1e4) {
            if ($0_1 >>> 0 < 1e6) {
             break block38
            }
            if ($0_1 >>> 0 >= 1e8) {
             $1_1 = $0_1 >>> 0 < 1e9;
             $7_1 = $1_1 ? 8 : 9;
             $4_1 = $1_1 ? 1e8 : 1e9;
             break block39;
            }
            $1_1 = $0_1 >>> 0 < 1e7;
            $7_1 = $1_1 ? 6 : 7;
            $4_1 = $1_1 ? 1e6 : 1e7;
            break block39;
           }
           if ($0_1 >>> 0 >= 100) {
            $1_1 = $0_1 >>> 0 < 1e3;
            $7_1 = $1_1 ? 2 : 3;
            $4_1 = $1_1 ? 100 : 1e3;
            break block39;
           }
           $7_1 = $0_1 >>> 0 > 9;
           $4_1 = $7_1 ? 10 : 1;
           break block39;
          }
          $83(1055616, 28, 1055644);
          wasm2js_trap();
         }
         $83(1055660, 36, 1055696);
         wasm2js_trap();
        }
        $83(1054166, 33, 1055712);
        wasm2js_trap();
       }
       $92($3_1, 81, 1055728);
       wasm2js_trap();
      }
      $1_1 = $0_1 >>> 0 < 1e5;
      $7_1 = $1_1 ? 4 : 5;
      $4_1 = $1_1 ? 1e4 : 1e5;
     }
     block44 : {
      block41 : {
       block40 : {
        block42 : {
         $18_1 = ($7_1 - $18_1 | 0) + 1 << 16 >> 16;
         $1_1 = $14_1 << 16 >> 16;
         if (($18_1 | 0) > ($1_1 | 0)) {
          $11_1 = $15_1 & 65535;
          $15_1 = $12_1 >>> 0 > $18_1 - $1_1 >>> 0 ? $18_1 - $14_1 << 16 >> 16 : $12_1;
          $6_1 = $15_1 - 1 | 0;
          $1_1 = 0;
          while (1) {
           if (($1_1 | 0) == ($12_1 | 0)) {
            break block40
           }
           $20_1 = ($0_1 >>> 0) / ($4_1 >>> 0) | 0;
           $0_1 = $0_1 - Math_imul($20_1, $4_1) | 0;
           HEAP8[$1_1 + $17_1 | 0] = $20_1 + 48;
           if (($1_1 | 0) == ($6_1 | 0)) {
            break block41
           }
           if (($1_1 | 0) == ($7_1 | 0)) {
            break block42
           }
           $1_1 = $1_1 + 1 | 0;
           $20_1 = $4_1 >>> 0 < 10;
           $4_1 = ($4_1 >>> 0) / 10 | 0;
           if (!$20_1) {
            continue
           }
           break;
          };
          $107(1055744);
          wasm2js_trap();
         }
         $0_1 = $2_1 & 31;
         $3_1 = __wasm_i64_udiv($6_1, $11_1, 10, 0);
         $5_1 = i64toi32_i32$HIGH_BITS;
         if (($2_1 & 63) >>> 0 >= 32) {
          $1_1 = $4_1 << $0_1;
          $0_1 = 0;
         } else {
          $1_1 = (1 << $0_1) - 1 & $4_1 >>> 32 - $0_1;
          $0_1 = $4_1 << $0_1;
         }
         $108($8_1, $17_1, $12_1, 0, $18_1, $14_1, $3_1, $5_1, $0_1, $1_1, $19_1, $9_1);
         break block43;
        }
        $1_1 = $1_1 + 1 | 0;
        $4_1 = $11_1 - 1 & 63;
        $11_1 = 1;
        $0_1 = 0;
        while (1) {
         $20_1 = $11_1;
         $7_1 = $4_1 & 31;
         if (($4_1 & 63) >>> 0 >= 32) {
          $6_1 = 0;
          $7_1 = $0_1 >>> $7_1 | 0;
         } else {
          $6_1 = $0_1 >>> $7_1 | 0;
          $7_1 = ((1 << $7_1) - 1 & $0_1) << 32 - $7_1 | $20_1 >>> $7_1;
         }
         if ($7_1 | $6_1) {
          HEAP32[$8_1 >> 2] = 0;
          break block43;
         }
         if ($1_1 >>> 0 >= $12_1 >>> 0) {
          break block44
         }
         $3_1 = __wasm_i64_mul($3_1, $5_1, 10, 0);
         $6_1 = i64toi32_i32$HIGH_BITS;
         $7_1 = $3_1;
         $5_1 = $2_1 & 31;
         $20_1 = $1_1 + $17_1 | 0;
         if (($2_1 & 63) >>> 0 >= 32) {
          $5_1 = $6_1 >>> $5_1 | 0
         } else {
          $5_1 = ((1 << $5_1) - 1 & $6_1) << 32 - $5_1 | $7_1 >>> $5_1
         }
         HEAP8[$20_1 | 0] = $5_1 + 48;
         $11_1 = __wasm_i64_mul($11_1, $0_1, 10, 0);
         $0_1 = i64toi32_i32$HIGH_BITS;
         $3_1 = $3_1 & $16_1;
         $5_1 = $6_1 & $25_1;
         $1_1 = $1_1 + 1 | 0;
         if (($15_1 | 0) != ($1_1 | 0)) {
          continue
         }
         break;
        };
        $108($8_1, $17_1, $12_1, $15_1, $18_1, $14_1, $3_1, $5_1, $19_1, $9_1, $11_1, $0_1);
        break block43;
       }
       $92($12_1, $12_1, 1055760);
       wasm2js_trap();
      }
      $1_1 = $0_1;
      $11_1 = $2_1 & 31;
      if (($2_1 & 63) >>> 0 >= 32) {
       $0_1 = $0_1 << $11_1;
       $1_1 = 0;
      } else {
       $0_1 = (1 << $11_1) - 1 & $1_1 >>> 32 - $11_1;
       $1_1 = $1_1 << $11_1;
      }
      $11_1 = $1_1 + $3_1 | 0;
      $1_1 = $0_1 + $5_1 | 0;
      $0_1 = $2_1 & 31;
      $1_1 = $3_1 >>> 0 > $11_1 >>> 0 ? $1_1 + 1 | 0 : $1_1;
      if (($2_1 & 63) >>> 0 >= 32) {
       $6_1 = $4_1 << $0_1;
       $0_1 = 0;
      } else {
       $6_1 = (1 << $0_1) - 1 & $4_1 >>> 32 - $0_1;
       $0_1 = $4_1 << $0_1;
      }
      $108($8_1, $17_1, $12_1, $15_1, $18_1, $14_1, $11_1, $1_1, $0_1, $6_1, $19_1, $9_1);
      break block43;
     }
     $92($1_1, $12_1, 1055776);
     wasm2js_trap();
    }
    HEAP32[$8_1 >> 2] = 0;
   }
   global$0 = $21_1 + 16 | 0;
   $18_1 = $14_1 << 16 >> 16;
   block45 : {
    if (HEAP32[$10_1 + 1040 >> 2]) {
     HEAP32[$10_1 + 1096 >> 2] = HEAP32[$10_1 + 1048 >> 2];
     $0_1 = HEAP32[$10_1 + 1044 >> 2];
     HEAP32[$10_1 + 1088 >> 2] = HEAP32[$10_1 + 1040 >> 2];
     HEAP32[$10_1 + 1092 >> 2] = $0_1;
     break block45;
    }
    $19_1 = $10_1 + 1088 | 0;
    $15_1 = $10_1 + 16 | 0;
    $8_1 = global$0 - 832 | 0;
    global$0 = $8_1;
    block105 : {
     block76 : {
      block72 : {
       block70 : {
        block64 : {
         block61 : {
          block55 : {
           block92 : {
            block69 : {
             block90 : {
              block56 : {
               block49 : {
                block48 : {
                 block47 : {
                  block46 : {
                   $3_1 = $10_1 + 1104 | 0;
                   $0_1 = $3_1;
                   $1_1 = HEAP32[$0_1 >> 2];
                   $0_1 = HEAP32[$0_1 + 4 >> 2];
                   if ($1_1 | $0_1) {
                    $2_1 = HEAP32[$3_1 + 8 >> 2];
                    $5_1 = HEAP32[$3_1 + 12 >> 2];
                    if (!($2_1 | $5_1)) {
                     break block46
                    }
                    $11_1 = HEAP32[$3_1 + 16 >> 2];
                    $4_1 = HEAP32[$3_1 + 20 >> 2];
                    if (!($11_1 | $4_1)) {
                     break block47
                    }
                    $6_1 = $0_1 ^ -1;
                    if (($6_1 | 0) == ($4_1 | 0) & ($1_1 ^ -1) >>> 0 < $11_1 >>> 0 | $4_1 >>> 0 > $6_1 >>> 0) {
                     break block48
                    }
                    if (($0_1 | 0) == ($5_1 | 0) & $1_1 >>> 0 < $2_1 >>> 0 | $0_1 >>> 0 < $5_1 >>> 0) {
                     break block49
                    }
                    $2_1 = HEAP16[$3_1 + 24 >> 1];
                    HEAP32[$8_1 + 12 >> 2] = $1_1;
                    HEAP32[$8_1 + 16 >> 2] = $0_1;
                    HEAP32[$8_1 + 172 >> 2] = $0_1 ? 2 : 1;
                    $116($8_1 + 20 | 0, 0, 152);
                    $116($8_1 + 180 | 0, 0, 156);
                    HEAP32[$8_1 + 176 >> 2] = 1;
                    HEAP32[$8_1 + 336 >> 2] = 1;
                    $0_1 = Math_clz32($0_1 - !$1_1 | 0);
                    $0_1 = ($0_1 | 0) == 32 ? Math_clz32($1_1 - 1 | 0) + 32 | 0 : $0_1;
                    $0_1 = __wasm_i64_mul($2_1 - $0_1 | 0, ($2_1 >> 31) - ($0_1 >>> 0 > $2_1 >>> 0) | 0, 1292913986, 0);
                    $1_1 = i64toi32_i32$HIGH_BITS + 19 | 0;
                    $1_1 = $0_1 + 1142116480 >>> 0 < 1142116480 ? $1_1 + 1 | 0 : $1_1;
                    $17_1 = $1_1 << 16 >> 16;
                    block50 : {
                     if (($2_1 | 0) >= 0) {
                      $94($8_1 + 12 | 0, $2_1);
                      break block50;
                     }
                     $94($8_1 + 176 | 0, 0 - $2_1 << 16 >> 16);
                    }
                    block51 : {
                     if (($17_1 | 0) < 0) {
                      $109($8_1 + 12 | 0, 0 - $17_1 & 65535);
                      break block51;
                     }
                     $109($8_1 + 176 | 0, $1_1 & 32767);
                    }
                    $115($8_1 + 668 | 0, $8_1 + 176 | 0, 164);
                    $7_1 = $12_1;
                    if ($7_1 >>> 0 >= 10) {
                     $11_1 = $8_1 + 660 | 0;
                     while (1) {
                      block52 : {
                       block54 : {
                        block53 : {
                         $2_1 = HEAP32[$8_1 + 828 >> 2];
                         if ($2_1 >>> 0 <= 40) {
                          if (!$2_1) {
                           break block52
                          }
                          $0_1 = $2_1 << 2;
                          $1_1 = $0_1 - 4 | 0;
                          if ($1_1) {
                           break block53
                          }
                          $3_1 = 0;
                          $0_1 = $0_1 + ($8_1 + 668 | 0) | 0;
                          break block54;
                         }
                         break block55;
                        }
                        $1_1 = ($1_1 >>> 2 | 0) + 1 | 0;
                        $6_1 = $1_1 & 1;
                        $2_1 = $0_1 + $11_1 | 0;
                        $4_1 = $1_1 & 2147483646;
                        $3_1 = 0;
                        while (1) {
                         $0_1 = $2_1 + 4 | 0;
                         $5_1 = $0_1;
                         $1_1 = HEAP32[$0_1 >> 2];
                         $0_1 = $3_1;
                         $9_1 = 0;
                         $3_1 = $1_1 | $9_1;
                         $1_1 = __wasm_i64_udiv($3_1, $0_1, 1e9, 0);
                         HEAP32[$5_1 >> 2] = $1_1;
                         $5_1 = HEAP32[$2_1 >> 2];
                         $1_1 = $3_1 - __wasm_i64_mul($1_1, i64toi32_i32$HIGH_BITS, 1e9, 0) | 0;
                         $0_1 = $1_1;
                         $1_1 = $5_1;
                         $3_1 = __wasm_i64_udiv($1_1, $0_1, 1e9, 0);
                         HEAP32[$2_1 >> 2] = $3_1;
                         $5_1 = __wasm_i64_mul($3_1, i64toi32_i32$HIGH_BITS, 1e9, 0);
                         $3_1 = $1_1 - $5_1 | 0;
                         $2_1 = $2_1 - 8 | 0;
                         $4_1 = $4_1 - 2 | 0;
                         if ($4_1) {
                          continue
                         }
                         break;
                        };
                        if (!$6_1) {
                         break block52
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
                    $3_1 = HEAP32[($7_1 << 2) + 1056476 >> 2] << 1;
                    if (!$3_1) {
                     break block56
                    }
                    block57 : {
                     block60 : {
                      block59 : {
                       block58 : {
                        $2_1 = HEAP32[$8_1 + 828 >> 2];
                        if ($2_1 >>> 0 <= 40) {
                         $0_1 = 0;
                         if (!$2_1) {
                          break block57
                         }
                         $1_1 = $2_1 << 2;
                         $0_1 = $1_1 - 4 | 0;
                         if ($0_1) {
                          break block58
                         }
                         $11_1 = 0;
                         $0_1 = $1_1 + ($8_1 + 668 | 0) | 0;
                         break block59;
                        }
                        break block55;
                       }
                       $0_1 = ($0_1 >>> 2 | 0) + 1 | 0;
                       $6_1 = $0_1 & 1;
                       $4_1 = $0_1 & 2147483646;
                       $2_1 = ($1_1 + $8_1 | 0) + 660 | 0;
                       $11_1 = 0;
                       while (1) {
                        $1_1 = $2_1 + 4 | 0;
                        $5_1 = $1_1;
                        $9_1 = 0;
                        $1_1 = $9_1 | HEAP32[$1_1 >> 2];
                        $0_1 = __wasm_i64_udiv($1_1, $11_1, $3_1, 0);
                        HEAP32[$5_1 >> 2] = $0_1;
                        $11_1 = HEAP32[$2_1 >> 2];
                        $0_1 = $1_1 - __wasm_i64_mul($3_1, 0, $0_1, i64toi32_i32$HIGH_BITS) | 0;
                        $5_1 = $0_1;
                        $0_1 = $11_1;
                        $1_1 = __wasm_i64_udiv($0_1, $5_1, $3_1, 0);
                        HEAP32[$2_1 >> 2] = $1_1;
                        $1_1 = __wasm_i64_mul($3_1, 0, $1_1, i64toi32_i32$HIGH_BITS);
                        $11_1 = $0_1 - $1_1 | 0;
                        $2_1 = $2_1 - 8 | 0;
                        $4_1 = $4_1 - 2 | 0;
                        if ($4_1) {
                         continue
                        }
                        break;
                       };
                       if (!$6_1) {
                        break block60
                       }
                       $0_1 = $2_1 + 8 | 0;
                      }
                      $1_1 = $0_1 - 4 | 0;
                      (wasm2js_i32$0 = $1_1, wasm2js_i32$1 = __wasm_i64_udiv(HEAP32[$1_1 >> 2], $11_1, $3_1, 0)), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
                     }
                     $0_1 = HEAP32[$8_1 + 828 >> 2];
                    }
                    $9_1 = HEAP32[$8_1 + 172 >> 2];
                    $0_1 = $0_1 >>> 0 < $9_1 >>> 0 ? $9_1 : $0_1;
                    if ($0_1 >>> 0 > 40) {
                     break block61
                    }
                    block62 : {
                     if (!$0_1) {
                      $0_1 = 0;
                      break block62;
                     }
                     $7_1 = 0;
                     block63 : {
                      if (($0_1 | 0) != 1) {
                       $5_1 = $0_1 & 1;
                       $11_1 = $0_1 & 62;
                       $2_1 = $8_1 + 668 | 0;
                       $4_1 = $8_1 + 12 | 0;
                       while (1) {
                        $3_1 = HEAP32[$4_1 >> 2];
                        $1_1 = $3_1 + HEAP32[$2_1 >> 2] | 0;
                        $6_1 = $1_1 + ($7_1 & 1) | 0;
                        HEAP32[$2_1 >> 2] = $6_1;
                        $3_1 = $1_1 >>> 0 < $3_1 >>> 0 | $1_1 >>> 0 > $6_1 >>> 0;
                        $7_1 = HEAP32[$4_1 + 4 >> 2];
                        $6_1 = $2_1 + 4 | 0;
                        $1_1 = $7_1 + HEAP32[$6_1 >> 2] | 0;
                        $3_1 = $3_1 + $1_1 | 0;
                        HEAP32[$6_1 >> 2] = $3_1;
                        $7_1 = $1_1 >>> 0 < $7_1 >>> 0 | $1_1 >>> 0 > $3_1 >>> 0;
                        $4_1 = $4_1 + 8 | 0;
                        $2_1 = $2_1 + 8 | 0;
                        $13_1 = $13_1 + 2 | 0;
                        if (($11_1 | 0) != ($13_1 | 0)) {
                         continue
                        }
                        break;
                       };
                       if (!$5_1) {
                        break block63
                       }
                      }
                      $1_1 = $13_1 << 2;
                      $3_1 = $1_1 + ($8_1 + 668 | 0) | 0;
                      $5_1 = $3_1;
                      $6_1 = HEAP32[$3_1 >> 2];
                      $3_1 = HEAP32[$1_1 + ($8_1 + 12 | 0) >> 2];
                      $1_1 = $6_1 + $3_1 | 0;
                      $2_1 = $1_1 + $7_1 | 0;
                      HEAP32[$5_1 >> 2] = $2_1;
                      $7_1 = $1_1 >>> 0 < $3_1 >>> 0 | $1_1 >>> 0 > $2_1 >>> 0;
                     }
                     if (!$7_1) {
                      break block62
                     }
                     if (($0_1 | 0) == 40) {
                      break block64
                     }
                     HEAP32[($8_1 + 668 | 0) + ($0_1 << 2) >> 2] = 1;
                     $0_1 = $0_1 + 1 | 0;
                    }
                    HEAP32[$8_1 + 828 >> 2] = $0_1;
                    $11_1 = HEAP32[$8_1 + 336 >> 2];
                    $2_1 = $0_1 >>> 0 < $11_1 >>> 0 ? $11_1 : $0_1;
                    if ($2_1 >>> 0 >= 41) {
                     break block55
                    }
                    $2_1 = $2_1 << 2;
                    $0_1 = $8_1 + 664 | 0;
                    block66 : {
                     block65 : {
                      while (1) {
                       if (!$2_1) {
                        break block65
                       }
                       $1_1 = HEAP32[$0_1 + $2_1 >> 2];
                       $2_1 = $2_1 - 4 | 0;
                       $3_1 = HEAP32[$2_1 + ($8_1 + 176 | 0) >> 2];
                       if (($1_1 | 0) == ($3_1 | 0)) {
                        continue
                       }
                       break;
                      };
                      if ($1_1 >>> 0 >= $3_1 >>> 0) {
                       break block65
                      }
                      if (!$9_1) {
                       $9_1 = 0;
                       HEAP32[$8_1 + 172 >> 2] = 0;
                       break block66;
                      }
                      $16_1 = $9_1 << 2;
                      $0_1 = $16_1 - 4 | 0;
                      $1_1 = ($0_1 >>> 2 | 0) + 1 | 0;
                      $7_1 = $1_1 & 3;
                      block68 : {
                       block67 : {
                        if ($0_1 >>> 0 < 12) {
                         $3_1 = 0;
                         $2_1 = $8_1 + 12 | 0;
                         break block67;
                        }
                        $4_1 = $1_1 & 2147483644;
                        $3_1 = 0;
                        $2_1 = $8_1 + 12 | 0;
                        while (1) {
                         $0_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, 10, 0);
                         $6_1 = i64toi32_i32$HIGH_BITS;
                         $0_1 = $0_1 + $3_1 | 0;
                         $6_1 = $0_1 >>> 0 < $3_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                         HEAP32[$2_1 >> 2] = $0_1;
                         $0_1 = $2_1 + 4 | 0;
                         $3_1 = $0_1;
                         $0_1 = __wasm_i64_mul(HEAP32[$0_1 >> 2], 0, 10, 0) + $6_1 | 0;
                         $1_1 = i64toi32_i32$HIGH_BITS;
                         $1_1 = $0_1 >>> 0 < $6_1 >>> 0 ? $1_1 + 1 | 0 : $1_1;
                         HEAP32[$3_1 >> 2] = $0_1;
                         $0_1 = $2_1 + 8 | 0;
                         $5_1 = $0_1;
                         $3_1 = __wasm_i64_mul(HEAP32[$0_1 >> 2], 0, 10, 0) + $1_1 | 0;
                         $0_1 = i64toi32_i32$HIGH_BITS;
                         $0_1 = $3_1 >>> 0 < $1_1 >>> 0 ? $0_1 + 1 | 0 : $0_1;
                         HEAP32[$5_1 >> 2] = $3_1;
                         $1_1 = $2_1 + 12 | 0;
                         $3_1 = $1_1;
                         $1_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 10, 0) + $0_1 | 0;
                         $5_1 = i64toi32_i32$HIGH_BITS;
                         HEAP32[$3_1 >> 2] = $1_1;
                         $3_1 = $1_1 >>> 0 < $0_1 >>> 0 ? $5_1 + 1 | 0 : $5_1;
                         $2_1 = $2_1 + 16 | 0;
                         $4_1 = $4_1 - 4 | 0;
                         if ($4_1) {
                          continue
                         }
                         break;
                        };
                        if (!$7_1) {
                         break block68
                        }
                       }
                       $4_1 = $7_1 << 2;
                       while (1) {
                        $0_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, 10, 0);
                        $6_1 = i64toi32_i32$HIGH_BITS;
                        $0_1 = $0_1 + $3_1 | 0;
                        $6_1 = $0_1 >>> 0 < $3_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                        HEAP32[$2_1 >> 2] = $0_1;
                        $2_1 = $2_1 + 4 | 0;
                        $3_1 = $6_1;
                        $4_1 = $4_1 - 4 | 0;
                        if ($4_1) {
                         continue
                        }
                        break;
                       };
                      }
                      if ($3_1) {
                       if (($9_1 | 0) == 40) {
                        break block64
                       }
                       HEAP32[$16_1 + ($8_1 + 12 | 0) >> 2] = $3_1;
                       $9_1 = $9_1 + 1 | 0;
                      }
                      HEAP32[$8_1 + 172 >> 2] = $9_1;
                      break block66;
                     }
                     $17_1 = $17_1 + 1 | 0;
                    }
                    $14_1 = 0;
                    $7_1 = 1;
                    $1_1 = $17_1 << 16 >> 16;
                    $29_1 = ($1_1 | 0) < ($18_1 | 0);
                    if ($29_1) {
                     $0_1 = 0;
                     break block69;
                    }
                    $0_1 = 0;
                    $16_1 = $12_1 >>> 0 > $1_1 - $18_1 >>> 0 ? $17_1 - $18_1 << 16 >> 16 : $12_1;
                    if (!$16_1) {
                     break block69
                    }
                    $1_1 = $8_1 + 340 | 0;
                    $0_1 = $8_1 + 176 | 0;
                    $115($1_1, $0_1, 164);
                    $25_1 = $94($1_1, 1);
                    $1_1 = $8_1 + 504 | 0;
                    $115($1_1, $0_1, 164);
                    $20_1 = $94($1_1, 2);
                    $1_1 = $8_1 + 668 | 0;
                    $115($1_1, $0_1, 164);
                    $38_1 = $8_1 + 172 | 0;
                    $39_1 = $8_1 + 336 | 0;
                    $40_1 = $8_1 + 500 | 0;
                    $41_1 = $8_1 + 664 | 0;
                    $30_1 = $94($1_1, 3);
                    $31_1 = HEAP32[$25_1 + 160 >> 2];
                    $32_1 = HEAP32[$20_1 + 160 >> 2];
                    $33_1 = HEAP32[$30_1 + 160 >> 2];
                    $21_1 = 0;
                    $9_1 = HEAP32[$8_1 + 172 >> 2];
                    block71 : {
                     block86 : {
                      while (1) {
                       $3_1 = $21_1;
                       if ($9_1 >>> 0 >= 41) {
                        break block70
                       }
                       $21_1 = $3_1 + 1 | 0;
                       $0_1 = $9_1 << 2;
                       $2_1 = 0;
                       while (1) {
                        if (($0_1 | 0) == ($2_1 | 0)) {
                         break block71
                        }
                        $1_1 = ($8_1 + 12 | 0) + $2_1 | 0;
                        $2_1 = $2_1 + 4 | 0;
                        if (!HEAP32[$1_1 >> 2]) {
                         continue
                        }
                        break;
                       };
                       $1_1 = $9_1 >>> 0 < $33_1 >>> 0 ? $33_1 : $9_1;
                       if ($1_1 >>> 0 >= 41) {
                        break block72
                       }
                       $2_1 = $1_1 << 2;
                       block74 : {
                        block73 : {
                         while (1) {
                          if (!$2_1) {
                           break block73
                          }
                          $0_1 = $2_1 + $41_1 | 0;
                          $2_1 = $2_1 - 4 | 0;
                          $4_1 = HEAP32[$2_1 + ($8_1 + 12 | 0) >> 2];
                          $0_1 = HEAP32[$0_1 >> 2];
                          if (($4_1 | 0) == ($0_1 | 0)) {
                           continue
                          }
                          break;
                         };
                         $5_1 = 0;
                         if ($0_1 >>> 0 > $4_1 >>> 0) {
                          break block74
                         }
                        }
                        $7_1 = 1;
                        $13_1 = 0;
                        block75 : {
                         if (($1_1 | 0) != 1) {
                          $6_1 = $1_1 & 1;
                          $9_1 = $1_1 & 62;
                          $2_1 = $8_1 + 12 | 0;
                          $4_1 = $8_1 + 668 | 0;
                          while (1) {
                           $5_1 = HEAP32[$2_1 >> 2];
                           $0_1 = $5_1 + (HEAP32[$4_1 >> 2] ^ -1) | 0;
                           $7_1 = $0_1 + ($7_1 & 1) | 0;
                           HEAP32[$2_1 >> 2] = $7_1;
                           $5_1 = $0_1 >>> 0 < $5_1 >>> 0 | $0_1 >>> 0 > $7_1 >>> 0;
                           $7_1 = $2_1 + 4 | 0;
                           $22_1 = HEAP32[$7_1 >> 2];
                           $0_1 = $22_1 + (HEAP32[$4_1 + 4 >> 2] ^ -1) | 0;
                           $5_1 = $5_1 + $0_1 | 0;
                           HEAP32[$7_1 >> 2] = $5_1;
                           $7_1 = $0_1 >>> 0 < $22_1 >>> 0 | $0_1 >>> 0 > $5_1 >>> 0;
                           $4_1 = $4_1 + 8 | 0;
                           $2_1 = $2_1 + 8 | 0;
                           $13_1 = $13_1 + 2 | 0;
                           if (($9_1 | 0) != ($13_1 | 0)) {
                            continue
                           }
                           break;
                          };
                          if (!$6_1) {
                           break block75
                          }
                         }
                         $2_1 = $13_1 << 2;
                         $5_1 = $2_1 + ($8_1 + 12 | 0) | 0;
                         $0_1 = HEAP32[$5_1 >> 2];
                         $6_1 = $5_1;
                         $2_1 = $0_1 + (HEAP32[$2_1 + $30_1 >> 2] ^ -1) | 0;
                         $5_1 = $2_1 + $7_1 | 0;
                         HEAP32[$6_1 >> 2] = $5_1;
                         $7_1 = $0_1 >>> 0 > $2_1 >>> 0 | $2_1 >>> 0 > $5_1 >>> 0;
                        }
                        if (!$7_1) {
                         break block76
                        }
                        HEAP32[$8_1 + 172 >> 2] = $1_1;
                        $9_1 = $1_1;
                        $5_1 = 8;
                       }
                       $1_1 = $9_1 >>> 0 < $32_1 >>> 0 ? $32_1 : $9_1;
                       if ($1_1 >>> 0 >= 41) {
                        break block72
                       }
                       $2_1 = $1_1 << 2;
                       block78 : {
                        block77 : {
                         while (1) {
                          if (!$2_1) {
                           break block77
                          }
                          $0_1 = $2_1 + $40_1 | 0;
                          $2_1 = $2_1 - 4 | 0;
                          $4_1 = HEAP32[$2_1 + ($8_1 + 12 | 0) >> 2];
                          $0_1 = HEAP32[$0_1 >> 2];
                          if (($4_1 | 0) == ($0_1 | 0)) {
                           continue
                          }
                          break;
                         };
                         if ($0_1 >>> 0 <= $4_1 >>> 0) {
                          break block77
                         }
                         $1_1 = $9_1;
                         break block78;
                        }
                        if ($1_1) {
                         $7_1 = 1;
                         $13_1 = 0;
                         block79 : {
                          if (($1_1 | 0) != 1) {
                           $9_1 = $1_1 & 1;
                           $22_1 = $1_1 & 62;
                           $2_1 = $8_1 + 12 | 0;
                           $4_1 = $8_1 + 504 | 0;
                           while (1) {
                            $6_1 = HEAP32[$2_1 >> 2];
                            $0_1 = $6_1 + (HEAP32[$4_1 >> 2] ^ -1) | 0;
                            $7_1 = $0_1 + ($7_1 & 1) | 0;
                            HEAP32[$2_1 >> 2] = $7_1;
                            $6_1 = $0_1 >>> 0 < $6_1 >>> 0 | $0_1 >>> 0 > $7_1 >>> 0;
                            $7_1 = $2_1 + 4 | 0;
                            $23_1 = HEAP32[$7_1 >> 2];
                            $0_1 = $23_1 + (HEAP32[$4_1 + 4 >> 2] ^ -1) | 0;
                            $6_1 = $6_1 + $0_1 | 0;
                            HEAP32[$7_1 >> 2] = $6_1;
                            $7_1 = $0_1 >>> 0 < $23_1 >>> 0 | $0_1 >>> 0 > $6_1 >>> 0;
                            $4_1 = $4_1 + 8 | 0;
                            $2_1 = $2_1 + 8 | 0;
                            $13_1 = $13_1 + 2 | 0;
                            if (($22_1 | 0) != ($13_1 | 0)) {
                             continue
                            }
                            break;
                           };
                           if (!$9_1) {
                            break block79
                           }
                          }
                          $2_1 = $13_1 << 2;
                          $4_1 = $2_1 + ($8_1 + 12 | 0) | 0;
                          $0_1 = HEAP32[$4_1 >> 2];
                          $6_1 = $4_1;
                          $2_1 = $0_1 + (HEAP32[$2_1 + $20_1 >> 2] ^ -1) | 0;
                          $4_1 = $2_1 + $7_1 | 0;
                          HEAP32[$6_1 >> 2] = $4_1;
                          $7_1 = $0_1 >>> 0 > $2_1 >>> 0 | $2_1 >>> 0 > $4_1 >>> 0;
                         }
                         if (!$7_1) {
                          break block76
                         }
                        }
                        HEAP32[$8_1 + 172 >> 2] = $1_1;
                        $5_1 = $5_1 | 4;
                       }
                       $0_1 = $1_1 >>> 0 < $31_1 >>> 0 ? $31_1 : $1_1;
                       if ($0_1 >>> 0 >= 41) {
                        break block61
                       }
                       $2_1 = $0_1 << 2;
                       block81 : {
                        block80 : {
                         while (1) {
                          if (!$2_1) {
                           break block80
                          }
                          $4_1 = $2_1 + $39_1 | 0;
                          $2_1 = $2_1 - 4 | 0;
                          $6_1 = HEAP32[$2_1 + ($8_1 + 12 | 0) >> 2];
                          $4_1 = HEAP32[$4_1 >> 2];
                          if (($6_1 | 0) == ($4_1 | 0)) {
                           continue
                          }
                          break;
                         };
                         if ($4_1 >>> 0 <= $6_1 >>> 0) {
                          break block80
                         }
                         $0_1 = $1_1;
                         break block81;
                        }
                        if ($0_1) {
                         $7_1 = 1;
                         $13_1 = 0;
                         block82 : {
                          if (($0_1 | 0) != 1) {
                           $9_1 = $0_1 & 1;
                           $22_1 = $0_1 & 62;
                           $2_1 = $8_1 + 12 | 0;
                           $4_1 = $8_1 + 340 | 0;
                           while (1) {
                            $6_1 = HEAP32[$2_1 >> 2];
                            $1_1 = $6_1 + (HEAP32[$4_1 >> 2] ^ -1) | 0;
                            $7_1 = $1_1 + ($7_1 & 1) | 0;
                            HEAP32[$2_1 >> 2] = $7_1;
                            $6_1 = $1_1 >>> 0 < $6_1 >>> 0 | $1_1 >>> 0 > $7_1 >>> 0;
                            $7_1 = $2_1 + 4 | 0;
                            $23_1 = HEAP32[$7_1 >> 2];
                            $1_1 = $23_1 + (HEAP32[$4_1 + 4 >> 2] ^ -1) | 0;
                            $6_1 = $6_1 + $1_1 | 0;
                            HEAP32[$7_1 >> 2] = $6_1;
                            $7_1 = $1_1 >>> 0 < $23_1 >>> 0 | $1_1 >>> 0 > $6_1 >>> 0;
                            $4_1 = $4_1 + 8 | 0;
                            $2_1 = $2_1 + 8 | 0;
                            $13_1 = $13_1 + 2 | 0;
                            if (($22_1 | 0) != ($13_1 | 0)) {
                             continue
                            }
                            break;
                           };
                           if (!$9_1) {
                            break block82
                           }
                          }
                          $2_1 = $13_1 << 2;
                          $4_1 = $2_1 + ($8_1 + 12 | 0) | 0;
                          $1_1 = HEAP32[$4_1 >> 2];
                          $6_1 = $4_1;
                          $2_1 = $1_1 + (HEAP32[$2_1 + $25_1 >> 2] ^ -1) | 0;
                          $4_1 = $2_1 + $7_1 | 0;
                          HEAP32[$6_1 >> 2] = $4_1;
                          $7_1 = $1_1 >>> 0 > $2_1 >>> 0 | $2_1 >>> 0 > $4_1 >>> 0;
                         }
                         if (!$7_1) {
                          break block76
                         }
                        }
                        HEAP32[$8_1 + 172 >> 2] = $0_1;
                        $5_1 = $5_1 + 2 | 0;
                       }
                       $9_1 = $0_1 >>> 0 < $11_1 >>> 0 ? $11_1 : $0_1;
                       if ($9_1 >>> 0 >= 41) {
                        break block70
                       }
                       $2_1 = $9_1 << 2;
                       block84 : {
                        block83 : {
                         while (1) {
                          if (!$2_1) {
                           break block83
                          }
                          $1_1 = $2_1 + $38_1 | 0;
                          $2_1 = $2_1 - 4 | 0;
                          $4_1 = HEAP32[$2_1 + ($8_1 + 12 | 0) >> 2];
                          $1_1 = HEAP32[$1_1 >> 2];
                          if (($4_1 | 0) == ($1_1 | 0)) {
                           continue
                          }
                          break;
                         };
                         if ($1_1 >>> 0 <= $4_1 >>> 0) {
                          break block83
                         }
                         $9_1 = $0_1;
                         break block84;
                        }
                        if ($9_1) {
                         $7_1 = 1;
                         $13_1 = 0;
                         block85 : {
                          if (($9_1 | 0) != 1) {
                           $6_1 = $9_1 & 1;
                           $22_1 = $9_1 & 62;
                           $2_1 = $8_1 + 12 | 0;
                           $4_1 = $8_1 + 176 | 0;
                           while (1) {
                            $1_1 = HEAP32[$2_1 >> 2];
                            $0_1 = $1_1 + (HEAP32[$4_1 >> 2] ^ -1) | 0;
                            $7_1 = $0_1 + ($7_1 & 1) | 0;
                            HEAP32[$2_1 >> 2] = $7_1;
                            $1_1 = $0_1 >>> 0 < $1_1 >>> 0 | $0_1 >>> 0 > $7_1 >>> 0;
                            $7_1 = $2_1 + 4 | 0;
                            $23_1 = HEAP32[$7_1 >> 2];
                            $0_1 = $23_1 + (HEAP32[$4_1 + 4 >> 2] ^ -1) | 0;
                            $1_1 = $1_1 + $0_1 | 0;
                            HEAP32[$7_1 >> 2] = $1_1;
                            $7_1 = $0_1 >>> 0 < $23_1 >>> 0 | $0_1 >>> 0 > $1_1 >>> 0;
                            $4_1 = $4_1 + 8 | 0;
                            $2_1 = $2_1 + 8 | 0;
                            $13_1 = $13_1 + 2 | 0;
                            if (($22_1 | 0) != ($13_1 | 0)) {
                             continue
                            }
                            break;
                           };
                           if (!$6_1) {
                            break block85
                           }
                          }
                          $1_1 = $13_1 << 2;
                          $2_1 = $1_1 + ($8_1 + 12 | 0) | 0;
                          $0_1 = HEAP32[$2_1 >> 2];
                          $6_1 = $2_1;
                          $1_1 = $0_1 + (HEAP32[$1_1 + ($8_1 + 176 | 0) >> 2] ^ -1) | 0;
                          $2_1 = $1_1 + $7_1 | 0;
                          HEAP32[$6_1 >> 2] = $2_1;
                          $7_1 = $0_1 >>> 0 > $1_1 >>> 0 | $1_1 >>> 0 > $2_1 >>> 0;
                         }
                         if (!$7_1) {
                          break block76
                         }
                        }
                        HEAP32[$8_1 + 172 >> 2] = $9_1;
                        $5_1 = $5_1 + 1 | 0;
                       }
                       if (($3_1 | 0) == ($12_1 | 0)) {
                        break block86
                       }
                       HEAP8[$3_1 + $15_1 | 0] = $5_1 + 48;
                       block87 : {
                        if (!$9_1) {
                         $9_1 = 0;
                         break block87;
                        }
                        $13_1 = $9_1 << 2;
                        $0_1 = $13_1 - 4 | 0;
                        $1_1 = ($0_1 >>> 2 | 0) + 1 | 0;
                        $7_1 = $1_1 & 3;
                        block89 : {
                         block88 : {
                          if ($0_1 >>> 0 < 12) {
                           $3_1 = 0;
                           $2_1 = $8_1 + 12 | 0;
                           break block88;
                          }
                          $4_1 = $1_1 & 2147483644;
                          $3_1 = 0;
                          $2_1 = $8_1 + 12 | 0;
                          while (1) {
                           $0_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, 10, 0);
                           $1_1 = i64toi32_i32$HIGH_BITS;
                           $0_1 = $0_1 + $3_1 | 0;
                           $1_1 = $0_1 >>> 0 < $3_1 >>> 0 ? $1_1 + 1 | 0 : $1_1;
                           HEAP32[$2_1 >> 2] = $0_1;
                           $0_1 = $2_1 + 4 | 0;
                           $3_1 = $0_1;
                           $5_1 = $1_1;
                           $0_1 = __wasm_i64_mul(HEAP32[$0_1 >> 2], 0, 10, 0) + $1_1 | 0;
                           $1_1 = i64toi32_i32$HIGH_BITS;
                           $1_1 = $0_1 >>> 0 < $5_1 >>> 0 ? $1_1 + 1 | 0 : $1_1;
                           HEAP32[$3_1 >> 2] = $0_1;
                           $0_1 = $2_1 + 8 | 0;
                           $3_1 = $0_1;
                           $0_1 = __wasm_i64_mul(HEAP32[$0_1 >> 2], 0, 10, 0) + $1_1 | 0;
                           $6_1 = i64toi32_i32$HIGH_BITS;
                           $6_1 = $0_1 >>> 0 < $1_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                           HEAP32[$3_1 >> 2] = $0_1;
                           $0_1 = $2_1 + 12 | 0;
                           $1_1 = $0_1;
                           $3_1 = $6_1;
                           $0_1 = __wasm_i64_mul(HEAP32[$0_1 >> 2], 0, 10, 0) + $3_1 | 0;
                           $5_1 = i64toi32_i32$HIGH_BITS;
                           HEAP32[$1_1 >> 2] = $0_1;
                           $3_1 = $0_1 >>> 0 < $3_1 >>> 0 ? $5_1 + 1 | 0 : $5_1;
                           $2_1 = $2_1 + 16 | 0;
                           $4_1 = $4_1 - 4 | 0;
                           if ($4_1) {
                            continue
                           }
                           break;
                          };
                          if (!$7_1) {
                           break block89
                          }
                         }
                         $4_1 = $7_1 << 2;
                         while (1) {
                          $0_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, 10, 0);
                          $1_1 = i64toi32_i32$HIGH_BITS;
                          $0_1 = $0_1 + $3_1 | 0;
                          $1_1 = $0_1 >>> 0 < $3_1 >>> 0 ? $1_1 + 1 | 0 : $1_1;
                          HEAP32[$2_1 >> 2] = $0_1;
                          $2_1 = $2_1 + 4 | 0;
                          $3_1 = $1_1;
                          $4_1 = $4_1 - 4 | 0;
                          if ($4_1) {
                           continue
                          }
                          break;
                         };
                        }
                        if (!$3_1) {
                         break block87
                        }
                        if (($9_1 | 0) == 40) {
                         break block64
                        }
                        HEAP32[$13_1 + ($8_1 + 12 | 0) >> 2] = $3_1;
                        $9_1 = $9_1 + 1 | 0;
                       }
                       HEAP32[$8_1 + 172 >> 2] = $9_1;
                       if (($16_1 | 0) != ($21_1 | 0)) {
                        continue
                       }
                       break;
                      };
                      $7_1 = 0;
                      $0_1 = $16_1;
                      break block69;
                     }
                     $92($12_1, $12_1, 1056268);
                     wasm2js_trap();
                    }
                    if ($12_1 >>> 0 < $16_1 >>> 0) {
                     break block90
                    }
                    block91 : {
                     if (($3_1 | 0) == ($16_1 | 0)) {
                      break block91
                     }
                     $0_1 = $16_1 - $3_1 | 0;
                     if (!$0_1) {
                      break block91
                     }
                     $116($3_1 + $15_1 | 0, 48, $0_1);
                    }
                    HEAP16[$19_1 + 8 >> 1] = $17_1;
                    HEAP32[$19_1 + 4 >> 2] = $16_1;
                    break block92;
                   }
                   $83(1055616, 28, 1056172);
                   wasm2js_trap();
                  }
                  $83(1055808, 29, 1056188);
                  wasm2js_trap();
                 }
                 $83(1055856, 28, 1056204);
                 wasm2js_trap();
                }
                $83(1056100, 54, 1056316);
                wasm2js_trap();
               }
               $83(1056028, 55, 1056300);
               wasm2js_trap();
              }
              $83(1053764, 27, 1053820);
              wasm2js_trap();
             }
             $91($3_1, $16_1, $12_1, 1056284);
             wasm2js_trap();
            }
            block104 : {
             block93 : {
              if (!$11_1) {
               break block93
              }
              $14_1 = $11_1 << 2;
              $1_1 = $14_1 - 4 | 0;
              $3_1 = ($1_1 >>> 2 | 0) + 1 | 0;
              $16_1 = $3_1 & 3;
              block95 : {
               block94 : {
                if ($1_1 >>> 0 < 12) {
                 $3_1 = 0;
                 $2_1 = $8_1 + 176 | 0;
                 break block94;
                }
                $4_1 = $3_1 & 2147483644;
                $3_1 = 0;
                $2_1 = $8_1 + 176 | 0;
                while (1) {
                 $6_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, 5, 0);
                 $1_1 = i64toi32_i32$HIGH_BITS;
                 $5_1 = $3_1;
                 $3_1 = $3_1 + $6_1 | 0;
                 $1_1 = $5_1 >>> 0 > $3_1 >>> 0 ? $1_1 + 1 | 0 : $1_1;
                 HEAP32[$2_1 >> 2] = $3_1;
                 $3_1 = $2_1 + 4 | 0;
                 $5_1 = $3_1;
                 $6_1 = $1_1;
                 $3_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, 5, 0) + $1_1 | 0;
                 $1_1 = i64toi32_i32$HIGH_BITS;
                 $1_1 = $3_1 >>> 0 < $6_1 >>> 0 ? $1_1 + 1 | 0 : $1_1;
                 HEAP32[$5_1 >> 2] = $3_1;
                 $3_1 = $2_1 + 8 | 0;
                 $6_1 = $3_1;
                 $3_1 = __wasm_i64_mul(HEAP32[$3_1 >> 2], 0, 5, 0) + $1_1 | 0;
                 $5_1 = i64toi32_i32$HIGH_BITS;
                 $5_1 = $3_1 >>> 0 < $1_1 >>> 0 ? $5_1 + 1 | 0 : $5_1;
                 HEAP32[$6_1 >> 2] = $3_1;
                 $1_1 = $2_1 + 12 | 0;
                 $3_1 = $1_1;
                 $1_1 = __wasm_i64_mul(HEAP32[$1_1 >> 2], 0, 5, 0) + $5_1 | 0;
                 $6_1 = i64toi32_i32$HIGH_BITS;
                 HEAP32[$3_1 >> 2] = $1_1;
                 $3_1 = $1_1 >>> 0 < $5_1 >>> 0 ? $6_1 + 1 | 0 : $6_1;
                 $2_1 = $2_1 + 16 | 0;
                 $4_1 = $4_1 - 4 | 0;
                 if ($4_1) {
                  continue
                 }
                 break;
                };
                if (!$16_1) {
                 break block95
                }
               }
               $4_1 = $16_1 << 2;
               while (1) {
                $6_1 = __wasm_i64_mul(HEAP32[$2_1 >> 2], 0, 5, 0);
                $1_1 = i64toi32_i32$HIGH_BITS;
                $5_1 = $3_1;
                $3_1 = $3_1 + $6_1 | 0;
                $1_1 = $5_1 >>> 0 > $3_1 >>> 0 ? $1_1 + 1 | 0 : $1_1;
                HEAP32[$2_1 >> 2] = $3_1;
                $2_1 = $2_1 + 4 | 0;
                $3_1 = $1_1;
                $4_1 = $4_1 - 4 | 0;
                if ($4_1) {
                 continue
                }
                break;
               };
              }
              if (!$3_1) {
               $14_1 = $11_1;
               break block93;
              }
              if (($11_1 | 0) == 40) {
               break block64
              }
              HEAP32[$14_1 + ($8_1 + 176 | 0) >> 2] = $3_1;
              $14_1 = $11_1 + 1 | 0;
             }
             HEAP32[$8_1 + 336 >> 2] = $14_1;
             $2_1 = $9_1 >>> 0 < $14_1 >>> 0 ? $14_1 : $9_1;
             if ($2_1 >>> 0 >= 41) {
              break block55
             }
             $2_1 = $2_1 << 2;
             $5_1 = $8_1 + 8 | 0;
             $11_1 = $8_1 + 172 | 0;
             block99 : {
              block98 : {
               block101 : {
                block100 : {
                 block97 : {
                  block96 : {
                   while (1) {
                    if (!$2_1) {
                     break block96
                    }
                    $3_1 = $2_1 + $11_1 | 0;
                    $1_1 = $2_1 + $5_1 | 0;
                    $2_1 = $2_1 - 4 | 0;
                    $1_1 = HEAP32[$1_1 >> 2];
                    $3_1 = HEAP32[$3_1 >> 2];
                    if (($1_1 | 0) == ($3_1 | 0)) {
                     continue
                    }
                    break;
                   };
                   switch (($1_1 >>> 0 > $3_1 >>> 0) - ($1_1 >>> 0 < $3_1 >>> 0) & 255) {
                   case 0:
                    break block96;
                   case 1:
                    break block97;
                   default:
                    break block98;
                   };
                  }
                  $1_1 = 0;
                  if ($7_1) {
                   break block99
                  }
                  $1_1 = $0_1 - 1 | 0;
                  if ($1_1 >>> 0 >= $12_1 >>> 0) {
                   break block100
                  }
                  if (!(HEAP8[$1_1 + $15_1 | 0] & 1)) {
                   break block98
                  }
                 }
                 if ($0_1 >>> 0 > $12_1 >>> 0) {
                  break block101
                 }
                 $3_1 = $0_1 + $15_1 | 0;
                 $2_1 = 0;
                 $4_1 = $15_1;
                 block102 : {
                  while (1) {
                   if (($0_1 | 0) == ($2_1 | 0)) {
                    break block102
                   }
                   $2_1 = $2_1 + 1 | 0;
                   $4_1 = $4_1 - 1 | 0;
                   $1_1 = $4_1 + $0_1 | 0;
                   if (HEAPU8[$1_1 | 0] == 57) {
                    continue
                   }
                   break;
                  };
                  HEAP8[$1_1 | 0] = HEAPU8[$1_1 | 0] + 1;
                  $3_1 = $2_1 - 1 | 0;
                  if (!$3_1) {
                   break block98
                  }
                  $116($1_1 + 1 | 0, 48, $3_1);
                  break block98;
                 }
                 $2_1 = 49;
                 block103 : {
                  if ($7_1) {
                   break block103
                  }
                  HEAP8[$15_1 | 0] = 49;
                  $2_1 = 48;
                  $1_1 = $0_1 - 1 | 0;
                  if (!$1_1) {
                   break block103
                  }
                  $116($15_1 + 1 | 0, 48, $1_1);
                 }
                 $17_1 = $17_1 + 1 | 0;
                 if ($29_1) {
                  break block98
                 }
                 if ($0_1 >>> 0 >= $12_1 >>> 0) {
                  break block98
                 }
                 HEAP8[$3_1 | 0] = $2_1;
                 $0_1 = $0_1 + 1 | 0;
                 break block98;
                }
                $92($1_1, $12_1, 1056220);
                wasm2js_trap();
               }
               $91(0, $0_1, $12_1, 1056236);
               wasm2js_trap();
              }
              if ($0_1 >>> 0 > $12_1 >>> 0) {
               break block104
              }
              $1_1 = $0_1;
             }
             HEAP16[$19_1 + 8 >> 1] = $17_1;
             HEAP32[$19_1 + 4 >> 2] = $1_1;
             break block92;
            }
            $91(0, $0_1, $12_1, 1056252);
            wasm2js_trap();
           }
           HEAP32[$19_1 >> 2] = $15_1;
           global$0 = $8_1 + 832 | 0;
           break block105;
          }
          $91(0, $2_1, 40, 1053820);
          wasm2js_trap();
         }
         $91(0, $0_1, 40, 1053820);
         wasm2js_trap();
        }
        $92(40, 40, 1053820);
        wasm2js_trap();
       }
       $91(0, $9_1, 40, 1053820);
       wasm2js_trap();
      }
      $91(0, $1_1, 40, 1053820);
      wasm2js_trap();
     }
     $83(1053791, 26, 1053820);
     wasm2js_trap();
    }
   }
   $1_1 = $26_1 ? $36_1 : $35_1;
   $9_1 = $26_1 | $37_1;
   $0_1 = HEAP16[$10_1 + 1096 >> 1];
   if (($0_1 | 0) > ($18_1 | 0)) {
    $84($10_1 + 8 | 0, HEAP32[$10_1 + 1088 >> 2], HEAP32[$10_1 + 1092 >> 2], $0_1, $24_1, $10_1 + 1040 | 0);
    $0_1 = HEAP32[$10_1 + 12 >> 2];
    $3_1 = HEAP32[$10_1 + 8 >> 2];
    break block33;
   }
   $0_1 = 2;
   HEAP16[$10_1 + 1040 >> 1] = 2;
   if (!$24_1) {
    $0_1 = 1;
    HEAP32[$10_1 + 1048 >> 2] = 1;
    HEAP32[$10_1 + 1044 >> 2] = 1053679;
    $3_1 = $10_1 + 1040 | 0;
    break block33;
   }
   HEAP32[$10_1 + 1056 >> 2] = $24_1;
   HEAP16[$10_1 + 1052 >> 1] = 0;
   HEAP32[$10_1 + 1048 >> 2] = 2;
   HEAP32[$10_1 + 1044 >> 2] = 1053680;
   $3_1 = $10_1 + 1040 | 0;
  }
  HEAP32[$10_1 + 1100 >> 2] = $0_1;
  HEAP32[$10_1 + 1096 >> 2] = $3_1;
  HEAP32[$10_1 + 1092 >> 2] = $9_1;
  HEAP32[$10_1 + 1088 >> 2] = $1_1;
  $0_1 = $85($34_1, $10_1 + 1088 | 0);
  global$0 = $10_1 + 1136 | 0;
  return $0_1 | 0;
 }
 
 function $114($0_1, $1_1, $2_1, $3_1, $4_1) {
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
 
 function $115($0_1, $1_1, $2_1) {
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
 
 function $116($0_1, $1_1, $2_1) {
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
 var FUNCTION_TABLE = [null, $110, $2, $113, $111, $39, $5, $38, $37, $40, $53, $62, $5, $71, $70, $75, $69, $68, $66, $67, $5, $65, $73, $72, $74, $64, $63, $5, $81, $80, $82, $79, $105, $106, $89, $100, $102, $104, $112];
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
  "ce_set_boss": $44, 
  "ce_set_dummy": $45, 
  "ce_set_hp": $46, 
  "ce_snapshot": $47, 
  "ce_step": $48, 
  "ce_version": $49
 };
}

var retasmFunc = asmFunc({
});
export var memory = retasmFunc.memory;
export var ce_create = retasmFunc.ce_create;
export var ce_destroy = retasmFunc.ce_destroy;
export var ce_out_ptr = retasmFunc.ce_out_ptr;
export var ce_set_boss = retasmFunc.ce_set_boss;
export var ce_set_dummy = retasmFunc.ce_set_dummy;
export var ce_set_hp = retasmFunc.ce_set_hp;
export var ce_snapshot = retasmFunc.ce_snapshot;
export var ce_step = retasmFunc.ce_step;
export var ce_version = retasmFunc.ce_version;
