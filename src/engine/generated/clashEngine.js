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
  base64DecodeToExistingUint8Array(bufferView, 1048576, "wAEuwAAWc2xpY2UgaW5kZXggc3RhcnRzIGF0IMANIGJ1dCBlbmRzIGF0IMAAIGluZGV4IG91dCBvZiBib3VuZHM6IHRoZSBsZW4gaXMgwBIgYnV0IHRoZSBpbmRleCBpcyDAABJyYW5nZSBzdGFydCBpbmRleCDAIiBvdXQgb2YgcmFuZ2UgZm9yIHNsaWNlIG9mIGxlbmd0aCDAABByYW5nZSBlbmQgaW5kZXggwCIgb3V0IG9mIHJhbmdlIGZvciBzbGljZSBvZiBsZW5ndGggwAAGUk9VTkQgwAARbWluID4gbWF4LiBtaW4gPSDACCwgbWF4ID0gwAAkbWluID4gbWF4LCBvciBlaXRoZXIgd2FzIE5hTi4gbWluID0gwAgsIG1heCA9IMAAEGFzc2VydGlvbiBgbGVmdCDAFyByaWdodGAgZmFpbGVkCiAgbGVmdDogwAkKIHJpZ2h0OiDAABBhc3NlcnRpb24gYGxlZnQgwBAgcmlnaHRgIGZhaWxlZDogwAkKICBsZWZ0OiDACQogcmlnaHQ6IMAASGNhbm5vdCBhY2Nlc3MgYSBUaHJlYWQgTG9jYWwgU3RvcmFnZSB2YWx1ZSBkdXJpbmcgb3IgYWZ0ZXIgZGVzdHJ1Y3Rpb246IMAAwAI6IMAAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9jb3JlL3NyYy9udW0vaW1wL2ZsdDJkZWMvc3RyYXRlZ3kvZ3Jpc3UucnMAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9hbGxvYy9zcmMvZm10LnJzAC9ydXN0Yy8yZDgxNDRiNzg4MDU5N2I2ZTZkM2RmZDYzYTlhOWVmYWUzZjUzM2QzL2xpYnJhcnkvY29yZS9zcmMvbnVtL2ltcC9kaXlfZmxvYXQucnMAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9zdGQvc3JjL3N5cy90aHJlYWRfbG9jYWwvbm9fdGhyZWFkcy5ycwAvcnVzdGMvMmQ4MTQ0Yjc4ODA1OTdiNmU2ZDNkZmQ2M2E5YTllZmFlM2Y1MzNkMy9saWJyYXJ5L3N0ZC9zcmMvc3lzL3N5bmMvcndsb2NrL25vX3RocmVhZHMucnMAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9jb3JlL3NyYy9udW0vaW1wL2ZsdDJkZWMvc3RyYXRlZ3kvZHJhZ29uLnJzAC9ydXN0Yy8yZDgxNDRiNzg4MDU5N2I2ZTZkM2RmZDYzYTlhOWVmYWUzZjUzM2QzL2xpYnJhcnkvY29yZS9zcmMvbnVtL2ltcC9iaWdudW0ucnMAc3JjL3NpbS5ycwAvcnVzdGMvMmQ4MTQ0Yjc4ODA1OTdiNmU2ZDNkZmQ2M2E5YTllZmFlM2Y1MzNkMy9saWJyYXJ5L3N0ZC9zcmMvdGhyZWFkL2xvY2FsLnJzAHNyYy9haS5ycwAvcnVzdGMvMmQ4MTQ0Yjc4ODA1OTdiNmU2ZDNkZmQ2M2E5YTllZmFlM2Y1MzNkMy9saWJyYXJ5L2FsbG9jL3NyYy9yYXdfdmVjL21vZC5ycwAvcnVzdGMvMmQ4MTQ0Yjc4ODA1OTdiNmU2ZDNkZmQ2M2E5YTllZmFlM2Y1MzNkMy9saWJyYXJ5L2NvcmUvc3JjL251bS9pbXAvZmx0MmRlYy9tb2QucnMAL3J1c3QvZGVwcy9kbG1hbGxvYy0wLjIuMTMvc3JjL2RsbWFsbG9jLnJzAHNyYy9saWIucnMAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9jb3JlL3NyYy9udW0vZjMyLnJzAAAAAHAEEABPAAAArAEAABkAAABBdHRlbXB0ZWQgdG8gaW5pdGlhbGl6ZSB0aHJlYWQtbG9jYWwgd2hpbGUgaXQgaXMgYmVpbmcgZHJvcHBlZAAA8QIQAF4AAABrAAAADQAAAHt9AACeBRAACgAAAFgAAAAZAAAAngUQAAoAAAAwAAAAGAAAAJ4FEAAKAAAAZQAAABUAAACeBRAACgAAAJkAAAAZAAAAngUQAAoAAAB4AAAAGQAAAJ4FEAAKAAAARgAAABkAAACeBRAACgAAAIoAAAAZAAAAngUQAAoAAACMAAAALwAAAJ4FEAAKAAAAJwAAABkAAAAFAAAACgAAABoAAAAsAAAAOgAAAEYAAABOAAAAVQAAAFoAAABeAAAAwAQQAAkAAABjAAAAGAAAABYAEwAQAA4ADAAKAAkACAAHAAAAwAQQAAkAAAB4AAAAXwAAABYAAAAgAAAALAAAADYAAAA+AAAARgAAAEwAAABSAAAAVgAAAAAAAAABAAAAAgAAAAMAAAAFAAAABwAAAAkAAAALAAAADQAAAMAEEAAJAAAAkAAAABgAAAAFAAAADgAAABoAAAAmAAAAMgAAADwAAABEAAAATAAAAFIAAADABBAACQAAAKoAAAAUAAAADAAAABgAAAAoAAAANgAAAEIAAABMAAAAVAAAAFoAAABeAAAAwAQQAAkAAADDAAAAFAAAAMAEEAAJAAAAVgAAADgAAAAiAAAAGgAAABMAAAAPAAAADAAAAAkAAAAHAAAABgAAAAUAAADABBAACQAAAAYBAAAVAAAAZQQQAAoAAAB6AQAAEQAAAHJvdW5kX2JlbGxGSUdIVCFmaWdodF9zdGFydHRlY2gAZQQQAAoAAAD3AwAAGwAAAEZJTkFMIFJPVU5EcHJvamVjdGlsZXNwZWNpYWxfY2FzdHN1cGVyX2ZsYXNoVElNRSBPVkVSIC0gQ1BVVElNRSBPVkVSIC0gUDFrb0suTy4hUEVSRkVDVCBLLk8uIURPVUJMRSBLLk8uIXdob29zaF9saWdodHdob29zaF9oZWF2eVJPVU5EIDF3YXJwZHJpbGx0aHJvd2hpdF9oZWF2eURFRkVBVGRlZmVhdHZpY3RvcnkAAGUEEAAKAAAACQUAABoAAABlBBAACgAAAJEEAAAgAAAAZQQQAAoAAACVBAAAGwAAAGUEEAAKAAAAtgQAAC8AAABidXJzdAAAAGUEEAAKAAAAhAQAAC4AAABjbGFzaAAAAGUEEAAKAAAAaQQAADAAAABlBBAACgAAAGkEAABGAAAAZQQQAAoAAAB0BAAAKQAAAGUEEAAKAAAAzQQAACEAAABlBBAACgAAAM8EAAAUAAAAZQQQAAoAAAD8BAAAHQAAAHBhcnJ5X3N0YW5jZWRhc2hqdW1wZQQQAAoAAAChBQAAHwAAAGFybW9yaGl0X2xpZ2h0aGl0X3N1cGVyY291bnRlcmJsb2NrcGFycnllBBAACgAAABgFAAAWAAAAbGFuZHRodWR9AAAAheuRP9ACAACMAAAA9iicP9ACAABrYWlyb2JyYW12ZXNwZXJjb3Jhc29saXN1bWJyYXJ1bWJvAACpBRAASwAAAB0GAAAJAAAAc2t5X3BhZ29kYW1vbHRlbl9hbnZpbGN5YmVyX3Jvb2Z0b3Bjb3JhbF9oYXJib3JhbWJlcl9vYnNlcnZhdG9yeWNsb2Nrd29ya19zYW5jdHVtcm9vdF92aWxsYWdlaWRsZXdhbGtjcm91Y2hsaWdodGhlYXZ5c3BlY2lhbHN1cGVyaGl0c3R1bmtub2NrZG93bmxvd3N3ZWVwYWlyX2xpZ2h0YWlyX2hlYXZ5c2tpbGx0aHJvd25nZXR1cHN0YWdnZXJwb3dlcnVsdHJhaW50cm9maWdodHJvdW5kX2VuZG1hdGNoX2VuZHtmcmFtZW1vZGVzdGFnZXBoYXNlcGhhc2VUaW1lcnJvdW5kdGltZXJTZWNoaXRzdG9wc2xvd21vc2hha2VzdXBlckZyZWV6ZXN1cGVyT3duZXJiYW5uZXJ3aW5uZXJzY29yZWZpZ2h0ZXJzW10scHJvamVjdGlsZXNzcGFya3NldmVudHNdfSxraW5keHlsaWZlbWF4TGlmZX1vd25lcnZ4d2hhZ2VkZWxheXZ5ZmFjaW5naHBtYXhIcG1ldGVyc3Bpcml0cG93ZXJUaW1lcnBvd2VyVG90YWxhY3Rpb25hY3Rpb25GcmFtZWFjdGlvblRvdGFsY29tYm9IaXRzY29tYm9EbWdjb21ib1RpbWVybGFzdEhpdERtZ3dpbnNmbGFzaGludnVsbmRvd25zdHVudGhyb3dEaXJub3Rlbm90ZVRpbWVycG93ZXJfZG93bnBvd2VyX3Vw");
  base64DecodeToExistingUint8Array(bufferView, 1051898, "wEAAAJRCAADQQTMzs0AAAAAACAANABcADwABAAABAAAAAAYAAAAMAAAABAAAAAcAAAAIAAAACQAAAG9wZW4tY2xhc2gtcnVzdCAyLjIuMAAAAIIAAACBAAAAfgAAAH4AAAB6AAAAgQAAAHsAAADNzBxBmpn5QAAAMEEzMxNBzcwMQTMzI0EAACBBmpmZQM3MbEBmZqZAzcyMQJqZiUAzM5NAZmaWQJqZWcFmZkbBMzNjwTMzU8EAAFDBmplZwQAAYMEAAJhCAACOQgAAjkIAAKxCAACIQgAAkkIAAIxCNAAAACgAAAAwAAAALAAAACgAAAAsAAAAMgAAADgEAABCBAAA3gMAAPwDAADKAwAAGgQAAN4DAAAKAAAADAAAAA0AAAAMAAAAEQAAABEAAAAMAAAAsAoQALoKEADGChAA0woQAN8KEADwChAAAQsQAAUAAAAEAAAABgAAAAQAAAAFAAAABQAAAAUAAAB8ChAAgQoQAIUKEACLChAAjwoQAJQKEACZChAABQAAAAUAAAAJAAAACQAAAHwLEACBCxAAhgsQAI8LEAAEAAAABAAAAAYAAAAEAAAABAAAAAUAAAAFAAAABQAAAAUAAAAHAAAABQAAAAcAAAAJAAAABwAAAAYAAAADAAAABQAAAAkAAAAJAAAABQAAAAUAAAAGAAAABQAAAAcAAAAFAAAABQAAAA0LEAARCxAAFQsQABAKEAAMChAAQgoQAEcKEAAbCxAAIAsQACULEAAsCxAAMQsQADgLEAA3CRAAMQkQAEELEABECxAASQsQAFILEABbCxAAHQkQAGALEABmCxAAawsQAHILEAB3CxAAIgAiACAAIgAgACAAIAAmACgAJAAmACIAIgAuAAwAAAAMAAAABAAAAA0AAAAOAAAADwAAAAAAAAAIAAAABAAAABAAAAARAAAAEgAAABMAAAAUAAAAEAAAAAQAAAAVAAAAFgAAABcAAAAYAAAAXPbpX9wC9rnxwXBs8mHBJEr+DDRxT/df3zjkeSX+HHRhc3NlcnRpb24gZmFpbGVkOiBwc2l6ZSA+PSBzaXplICsgbWluX292ZXJoZWFkAABzBRAAKgAAALEEAAAJAAAAYXNzZXJ0aW9uIGZhaWxlZDogcHNpemUgPD0gc2l6ZSArIG1heF9vdmVyaGVhZAAAcwUQACoAAAC3BAAADQAAAHJ3bG9jayBvdmVyZmxvd2VkIHJlYWQgbG9ja3NQAxAAXQAAABUAAAAsAAAAAAAAAAgAAAAEAAAAGQAAAEFjY2Vzc0Vycm9yAAwAAAAMAAAABAAAABoAAAByd2xvY2sgaGFzIG5vdCBiZWVuIGxvY2tlZCBmb3IgcmVhZGluZwAAUAMQAF0AAAA+AAAACQAAAGNhcGFjaXR5IG92ZXJmbG93AAAAygQQAFAAAAAcAAAABQAAABsAAAAMAAAABAAAABwAAAAdAAAAHg==");
  base64DecodeToExistingUint8Array(bufferView, 1053008, "AQAAAB8AAABhIGZvcm1hdHRpbmcgdHJhaXQgaW1wbGVtZW50YXRpb24gcmV0dXJuZWQgYW4gZXJyb3Igd2hlbiB0aGUgdW5kZXJseWluZyBzdHJlYW0gZGlkIG5vdAAAUgIQAEgAAACPAgAADgAAAEVycm9yMDEyMzQ1Njc4OWFiY2RlZgAAAAAAAAAEAAAABAAAACYAAABhc3NlcnRpb24gZmFpbGVkOiBwYXJ0cy5sZW4oKSA+PSA0YXNzZXJ0aW9uIGZhaWxlZDogYnVmLmxlbigpID49IE1BWF9TSUdfRElHSVRTLStOYU5pbmYwMC4wZTAwRTBhc3NlcnRpb24gZmFpbGVkOiBidWYubGVuKCkgPj0gbWF4bGVuAAAAGwUQAFcAAACLAgAADQAAAH0AAACbAhAAVQAAAC4AAAAJAAAAYXNzZXJ0aW9uIGZhaWxlZDogb3RoZXIgPiAwYXNzZXJ0aW9uIGZhaWxlZDogbm9ib3Jyb3cgfQASBBAAUgAAAIQBAAABAAAAYXNzZXJ0aW9uIGZhaWxlZDogZGlnaXRzIDwgNDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwPT0hPW1hdGNoZXMwMDAxMDIwMzA0MDUwNjA3MDgwOTEwMTExMjEzMTQxNTE2MTcxODE5MjAyMTIyMjMyNDI1MjYyNzI4MjkzMDMxMzIzMzM0MzUzNjM3MzgzOTQwNDE0MjQzNDQ0NTQ2NDc0ODQ5NTA1MTUyNTM1NDU1NTY1NzU4NTk2MDYxNjI2MzY0NjU2NjY3Njg2OTcwNzE3MjczNzQ3NTc2Nzc3ODc5ODA4MTgyODM4NDg1ODY4Nzg4ODk5MDkxOTI5Mzk0OTU5Njk3OTg5OS5hdHRlbXB0IHRvIGRpdmlkZSBieSB6ZXJvYXNzZXJ0aW9uIGZhaWxlZDogIWJ1Zi5pc19lbXB0eSgpABsFEABXAAAAtwAAAAUAAABhc3NlcnRpb24gZmFpbGVkOiBidWZbMF0gPiBiJzAnABsFEABXAAAAuAAAAAUAAAAbBRAAVwAAALkAAAAFAAAAGwUQAFcAAAAJAQAABQAAABsFEABXAAAACgEAAAUAAABlRWUtRS0AAN9FGj0DzxrmwfvM/gAAAADKxprHF/5wq9z71P4AAAAAT9y8vvyxd//2+9z+AAAAAAzWa0HvkVa+Efzk/gAAAAA8/H+QrR/QjSz87P4AAAAAg5pVMShcUdNG/PT+AAAAALXJpq2PrHGdYfz8/gAAAADLi+4jdyKc6nv8BP8AAAAAbVN4QJFJzK6W/Az/AAAAAFfOtl15EjyCsfwU/wAAAAA3VvtNNpQQwsv8HP8AAAAAT5hIOG/qlpDm/CT/AAAAAMc6giXLhXTXAP0s/wAAAAD0l7+Xzc+GoBv9NP8AAAAA5awqF5gKNO81/Tz/AAAAAI6yNSr7ZziyUP1E/wAAAAA7P8bS39TIhGv9TP8AAAAAus3TGidE3cWF/VT/AAAAAJbJJbvOn2uToP1c/wAAAACEpWJ9JGys27r9ZP8AAAAA9tpfDVhmq6PV/Wz/AAAAACbxw96T+OLz7/10/wAAAAC4gP+qqK21tQr+fP8AAAAAi0p8bAVfYocl/oT/AAAAAFMwwTRg/7zJP/6M/wAAAABVJrqRjIVOllr+lP8AAAAAvX4pcCR3+d90/pz/AAAAAI+45bifvd+mj/6k/wAAAACUfXSIz1+p+Kn+rP8AAAAAz5uoj5NwRLnE/rT/AAAAAGsVD7/48AiK3/68/wAAAAC2MTFlVSWwzfn+xP8AAAAArH970MbiP5kU/8z/AAAAAAY7KyrEEFzkLv/U/wAAAADTknNpmSQkqkn/3P8AAAAADsoAg/K1h/1j/+T/AAAAAOsaEZJkCOW8fv/s/wAAAADMiFBvCcy8jJn/9P8AAAAALGUZ4lgXt9Gz//z/");
  base64DecodeToExistingUint8Array(bufferView, 1054518, "QJzO/wQ=");
  base64DecodeToExistingUint8Array(bufferView, 1054532, "EKXU6Oj/DAAAAAAAAABirMXreK0DABQAAAAAAIQJlPh4OT+BHgAcAAAAAACzFQfJe86XwDgAJAAAAAAAcFzqe84yfo9TACwAAAAAAGiA6aukONLVbQA0AAAAAABFIpoXJidPn4gAPAAAAAAAJ/vE1DGiY+2iAEQAAAAAAKityIw4Zd6wvQBMAAAAAADbZasajgjHg9gAVAAAAAAAmh1xQvkdXcTyAFwAAAAAAFjnG6YsaU2SDQFkAAAAAADqjXAaZO4B2icBbAAAAAAASnfvmpmjbaJCAXQAAAAAAIVrfbR7eAnyXAF8AAAAAAB3GN15oeRUtHcBhAAAAAAAwsWbW5KGW4aSAYwAAAAAAD1dlsjFUzXIrAGUAAAAAACzoJf6XLQqlccBnAAAAAAA41+gmb2fRt7hAaQAAAAAACWMOds0wpul/AGsAAAAAABcn5ijcprG9hYCtAAAAAAAzr7pVFO/3LcxArwAAAAAAOJBIvIX8/yITALEAAAAAACleFzTm84gzGYCzAAAAAAA31Mhe/NaFpiBAtQAAAAAADowH5fctaDimwLcAAAAAACWs+NcU9HZqLYC5AAAAAAAPESnpNl8m/vQAuwAAAAAABBEpKdMTHa76wL0AAAAAAAanEC2746riwYD/AAAAAAALIRXphDvH9AgAwQBAAAAACkxkenlpBCbOwMMAQAAAACdDJyh+5sQ51UDFAEAAAAAKfQ7YtkgKKxwAxwBAAAAAIXPp3peS0SAiwMkAQAAAAAt3awDQOQhv6UDLAEAAAAAj/9EXi+cZ47AAzQBAAAAAEG4jJydFzPU2gM8AQAAAACpG+O0ktsZnvUDRAEAAAAA2Xffum6/lusPBEwBAAAAAGFzc2VydGlvbiBmYWlsZWQ6IGQubWFudCA+IDDvARAAYgAAAN4BAAAFAAAAYXNzZXJ0aW9uIGZhaWxlZDogZC5tYW50IDwgKDEgPDwgNjEp7wEQAGIAAADfAQAABQAAAO8BEABiAAAA4AEAAAUAAADvARAAYgAAAH8AAAAVAAAA7wEQAGIAAAA1AgAAEQAAAO8BEABiAAAAOAIAAAkAAADvARAAYgAAAG4CAAAJAAAA7wEQAGIAAACrAAAABQAAAGFzc2VydGlvbiBmYWlsZWQ6IGQubWludXMgPiAwAAAA7wEQAGIAAACsAAAABQAAAGFzc2VydGlvbiBmYWlsZWQ6IGQucGx1cyA+IDDvARAAYgAAAK0AAAAFAAAA7wEQAGIAAACwAAAABQAAAGFzc2VydGlvbiBmYWlsZWQ6IGQubWFudCArIGQucGx1cyA8ICgxIDw8IDYxKQAAAO8BEABiAAAAsQAAAAUAAADvARAAYgAAAAwBAAARAAAA7wEQAGIAAAAPAQAACQAAAO8BEABiAAAAQgEAAAkAAABhc3NlcnRpb24gZmFpbGVkOiBkLm1hbnQuY2hlY2tlZF9zdWIoZC5taW51cykuaXNfc29tZSgpAO8BEABiAAAArwAAAAUAAABhc3NlcnRpb24gZmFpbGVkOiBkLm1hbnQuY2hlY2tlZF9hZGQoZC5wbHVzKS5pc19zb21lKCkAAO8BEABiAAAArgAAAAUAAACuAxAAYwAAAA0BAAAFAAAArgMQAGMAAAAOAQAABQAAAK4DEABjAAAADwEAAAUAAACuAxAAYwAAAHQBAAAkAAAArgMQAGMAAAB5AQAALwAAAK4DEABjAAAAhgEAABIAAACuAxAAYwAAAGgBAAANAAAArgMQAGMAAABOAQAAIgAAAK4DEABjAAAAEQEAAAUAAACuAxAAYwAAABABAAAFAAAArgMQAGMAAAB4AAAABQAAAK4DEABjAAAAeQAAAAUAAACuAxAAYwAAAHoAAAAFAAAArgMQAGMAAAB9AAAABQAAAK4DEABjAAAAxAAAAAkAAACuAxAAYwAAAP0AAAANAAAArgMQAGMAAAAEAQAAEgAAAK4DEABjAAAAfAAAAAUAAACuAxAAYwAAAHsAAAAFAAAAAQAAAAoAAABkAAAA6AMAABAnAACghgEAQEIPAICWmAAA4fUFAMqaO8Fv8oYjAAAAge+shVtBbS3uBAAAAR9qv2TtOG7tl6fa9Pk/6QNPGAABPpUuCZnfA/04FQ8v5HQj7PXP0wjcBMTasM28GX8zpgMmH+lOAgAAAXwumFuH075yn9nYhy8VEsZQ3mtwbkrPD9iV1W5xsiawZsatJDYVHVrTQjwOVP9jwHNVzBfv+WXyKLxV98fcgNztbvTO79xf91MFAO8BEABiAAAA8QIAACYAAADvARAAYgAAAOUCAAAmAAAA7wEQAGIAAADOAgAAJgAAADB4MDEyMzQ1Njc4OUFCQ0RFRlJlZkNlbGwgYWxyZWFkeSBtdXRhYmx5IGJvcnJvd2VkUmVmQ2VsbCBhbHJlYWR5IGJvcnJvd2VkAAA5ExAAOxMQAD0TEAACAAAAAgAAAAc=");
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
   $2_1 = $53(1536, 1);
   if ($2_1) {
    HEAP32[$6_1 + 12 >> 2] = 0;
    HEAP32[$6_1 + 8 >> 2] = $2_1;
    HEAP32[$6_1 + 4 >> 2] = 1536;
    $4_1 = $6_1 + 4 | 0;
    $33($4_1, 1051544, 1);
    $34($4_1, 1051545, 5, HEAP32[$1_1 + 324 >> 2], 0);
    $34($4_1, 1051550, 4, HEAPU8[$1_1 + 342 | 0], 0);
    $2_1 = HEAPU8[$1_1 + 344 | 0] << 2;
    $35($4_1, 1051554, 5, HEAP32[$2_1 + 1052204 >> 2], HEAP32[$2_1 + 1052176 >> 2]);
    $2_1 = HEAPU8[$1_1 + 343 | 0] << 2;
    $35($4_1, 1051559, 5, HEAP32[$2_1 + 1052304 >> 2], HEAP32[$2_1 + 1052288 >> 2]);
    $34($4_1, 1051564, 10, HEAPU16[$1_1 + 336 >> 1], 0);
    $34($4_1, 1051574, 5, HEAPU8[$1_1 + 348 | 0], 0);
    $34($4_1, 1051579, 8, (HEAP32[$1_1 + 320 >> 2] + 59 >>> 0) / 60 | 0, 0);
    $34($4_1, 1051587, 7, HEAPU8[$1_1 + 349 | 0], 0);
    $34($4_1, 1051594, 6, HEAPU8[$1_1 + 350 | 0], 0);
    $34($4_1, 1051600, 5, HEAPU8[$1_1 + 351 | 0], 0);
    $34($4_1, 1051605, 11, HEAPU8[$1_1 + 352 | 0], 0);
    $34($4_1, 1051616, 10, HEAPU8[$1_1 + 353 | 0], 0);
    $35($4_1, 1051626, 6, HEAP32[$1_1 + 28 >> 2], HEAP32[$1_1 + 32 >> 2]);
    $2_1 = HEAP8[$1_1 + 354 | 0];
    $34($4_1, 1051632, 6, $2_1, $2_1 >> 31);
    $34($4_1, 1051638, 5, HEAP32[$1_1 + 328 >> 2], 0);
    $31($4_1, 1051643, 8);
    $33($4_1, 1051651, 1);
    $7_1 = -200;
    while (1) {
     if (($7_1 | 0) != -200) {
      $33($6_1 + 4 | 0, 1051679, 1)
     }
     $3_1 = $6_1 + 4 | 0;
     $33($3_1, 1051544, 1);
     $5_1 = $1_1 + $7_1 | 0;
     $2_1 = HEAPU8[$5_1 + 411 | 0] << 2;
     $35($3_1, 1051680, 4, HEAP32[$2_1 + 1052260 >> 2], HEAP32[$2_1 + 1052232 >> 2]);
     $32($3_1, 1051684, 1, HEAPF32[$5_1 + 320 >> 2]);
     $32($3_1, 1051685, 1, HEAPF32[$5_1 + 324 >> 2]);
     $32($3_1, 1051703, 2, HEAPF32[$5_1 + 328 >> 2]);
     $32($3_1, 1051715, 2, HEAPF32[$5_1 + 332 >> 2]);
     $2_1 = HEAP8[$5_1 + 388 | 0];
     $34($3_1, 1051717, 6, $2_1, $2_1 >> 31);
     $2_1 = HEAP32[$5_1 + 336 >> 2];
     $34($3_1, 1051723, 2, $2_1, $2_1 >> 31);
     $2_1 = HEAP32[$5_1 + 340 >> 2];
     $34($3_1, 1051725, 5, $2_1, $2_1 >> 31);
     $2_1 = HEAP32[$5_1 + 344 >> 2];
     $34($3_1, 1051730, 5, $2_1, $2_1 >> 31);
     $2_1 = HEAP32[$5_1 + 348 >> 2] / 10 | 0;
     $34($3_1, 1051735, 6, $2_1, $2_1 >> 31);
     $4_1 = HEAPU8[$5_1 + 389 | 0];
     $34($3_1, 1051506, 5, $4_1, 0);
     $34($3_1, 1051741, 10, HEAPU16[$5_1 + 368 >> 1], 0);
     $34($3_1, 1051751, 10, ($4_1 - 3 & 255) >>> 0 >= 254 ? 720 : 0, 0);
     $4_1 = HEAPU8[$5_1 + 410 | 0];
     $2_1 = $4_1 << 2;
     $35($3_1, 1051761, 6, HEAP32[$2_1 + 1052424 >> 2], HEAP32[$2_1 + 1052320 >> 2]);
     $34($3_1, 1051767, 11, HEAPU16[$5_1 + 370 >> 1], 0);
     $34($3_1, 1051778, 11, HEAPU16[$5_1 + 372 >> 1], 0);
     $34($3_1, 1051789, 9, HEAPU16[$5_1 + 384 >> 1], 0);
     $2_1 = HEAP32[$5_1 + 356 >> 2];
     $34($3_1, 1051798, 8, $2_1, $2_1 >> 31);
     $34($3_1, 1051806, 10, HEAPU16[$5_1 + 386 >> 1], 0);
     $2_1 = HEAP32[$5_1 + 360 >> 2];
     $34($3_1, 1051816, 10, $2_1, $2_1 >> 31);
     $34($3_1, 1051826, 4, HEAPU8[$5_1 + 395 | 0], 0);
     $34($3_1, 1051830, 5, HEAPU8[$5_1 + 396 | 0], 0);
     $34($3_1, 1051835, 6, HEAPU16[$5_1 + 376 >> 1], 0);
     $34($3_1, 1051172, 5, HEAPU8[$5_1 + 393 | 0], 0);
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
     $34($3_1, 1051457, 3, $2_1, 0);
     $34($3_1, 1051841, 4, HEAPU8[$5_1 + 416 | 0], 0);
     $34($3_1, 1051845, 4, HEAPU16[$5_1 + 374 >> 1], 0);
     $2_1 = HEAP8[$5_1 + 394 | 0];
     $34($3_1, 1051849, 8, $2_1, $2_1 >> 31);
     $4_1 = HEAPU8[$5_1 + 398 | 0];
     $34($3_1, 1051857, 4, $4_1 ? HEAPU8[$5_1 + 397 | 0] : 0, 0);
     $34($3_1, 1051861, 9, $4_1, 0);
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
     $33($6_1 + 4 | 0, 1051697, 1);
     $7_1 = $7_1 + 100 | 0;
     if ($7_1) {
      continue
     }
     break;
    };
    break block5;
   }
   $76(1, 1536);
   wasm2js_trap();
  }
  $2_1 = $6_1 + 4 | 0;
  $33($2_1, 1051652, 2);
  $31($2_1, 1051654, 11);
  $33($2_1, 1051651, 1);
  $2_1 = HEAP32[$1_1 + 8 >> 2];
  if ($2_1) {
   $3_1 = Math_imul($2_1, 36);
   $4_1 = HEAP32[$1_1 + 4 >> 2];
   $7_1 = 0;
   $5_1 = 0;
   while (1) {
    if ($5_1) {
     $33($6_1 + 4 | 0, 1051679, 1)
    }
    $2_1 = $6_1 + 4 | 0;
    $33($2_1, 1051544, 1);
    $8_1 = $4_1 + $7_1 | 0;
    $34($2_1, 1051698, 5, HEAPU8[$8_1 + 30 | 0], 0);
    $34($2_1, 1051680, 4, HEAPU8[$8_1 + 31 | 0], 0);
    $32($2_1, 1051684, 1, HEAPF32[$8_1 >> 2]);
    $32($2_1, 1051685, 1, HEAPF32[$8_1 + 4 >> 2]);
    $32($2_1, 1051703, 2, HEAPF32[$8_1 + 8 >> 2]);
    $32($2_1, 1051705, 1, HEAPF32[$8_1 + 12 >> 2]);
    $32($2_1, 1051706, 1, HEAPF32[$8_1 + 16 >> 2]);
    $34($2_1, 1051707, 3, HEAPU16[$8_1 + 26 >> 1], 0);
    $34($2_1, 1051710, 5, HEAPU16[$8_1 + 28 >> 1], 0);
    $34($2_1, 1051686, 4, HEAPU16[$8_1 + 24 >> 1], 0);
    $34($2_1, 1051436, 5, HEAPU8[$8_1 + 34 | 0], 0);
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
    $33($6_1 + 4 | 0, 1051697, 1);
    $5_1 = $5_1 - 1 | 0;
    $7_1 = $7_1 + 36 | 0;
    if (($3_1 | 0) != ($7_1 | 0)) {
     continue
    }
    break;
   };
  }
  $2_1 = $6_1 + 4 | 0;
  $33($2_1, 1051652, 2);
  $31($2_1, 1051665, 6);
  $33($2_1, 1051651, 1);
  $2_1 = HEAP32[$1_1 + 20 >> 2];
  if ($2_1) {
   $5_1 = Math_imul($2_1, 12);
   $3_1 = HEAP32[$1_1 + 16 >> 2];
   $7_1 = 0;
   while (1) {
    if ($7_1) {
     $33($6_1 + 4 | 0, 1051679, 1)
    }
    $4_1 = $6_1 + 4 | 0;
    $33($4_1, 1051544, 1);
    $34($4_1, 1051680, 4, HEAPU8[$3_1 + 8 | 0], 0);
    $32($4_1, 1051684, 1, HEAPF32[$3_1 >> 2]);
    $32($4_1, 1051685, 1, HEAPF32[$3_1 + 4 >> 2]);
    $34($4_1, 1051686, 4, HEAPU8[$3_1 + 9 | 0], 0);
    $34($4_1, 1051690, 7, HEAPU8[$3_1 + 10 | 0], 0);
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
    $33($6_1 + 4 | 0, 1051697, 1);
    $7_1 = $7_1 - 1 | 0;
    $5_1 = $5_1 - 12 | 0;
    if ($5_1) {
     continue
    }
    break;
   };
  }
  $2_1 = $6_1 + 4 | 0;
  $33($2_1, 1051652, 2);
  $31($2_1, 1051671, 6);
  $33($2_1, 1051651, 1);
  $2_1 = HEAP32[$1_1 + 44 >> 2];
  if ($2_1) {
   $3_1 = HEAP32[$1_1 + 40 >> 2];
   $1_1 = $3_1 + ($2_1 << 3) | 0;
   $7_1 = 0;
   while (1) {
    if ($7_1) {
     $33($6_1 + 4 | 0, 1051679, 1)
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
  $33($6_1 + 4 | 0, 1051677, 2);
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
      $7_1 = HEAPU8[$7_1 + 1053508 | 0] | HEAPU8[$7_1 + 1053509 | 0] << 8;
      HEAP8[$5_1 | 0] = $7_1;
      HEAP8[$5_1 + 1 | 0] = $7_1 >>> 8;
      $4_1 = $4_1 - 2 | 0;
      $5_1 = ($9_1 - Math_imul($10_1, 100) & 65535) << 1;
      $5_1 = HEAPU8[$5_1 + 1053508 | 0] | HEAPU8[$5_1 + 1053509 | 0] << 8;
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
     $4_1 = HEAPU8[$4_1 + 1053508 | 0] | HEAPU8[$4_1 + 1053509 | 0] << 8;
     HEAP8[$3_1 | 0] = $4_1;
     HEAP8[$3_1 + 1 | 0] = $4_1 >>> 8;
    }
    if (!($0_1 ? 0 : $8_1)) {
     $2_1 = $2_1 - 1 | 0;
     HEAP8[$2_1 + ($6_1 + 6 | 0) | 0] = HEAPU8[($0_1 << 1) + 1053509 | 0];
    }
    $0_1 = $94($1_1, ($8_1 ^ -1) >>> 31 | 0, 1, 0, ($6_1 + 6 | 0) + $2_1 | 0, 10 - $2_1 | 0);
    global$0 = $6_1 + 16 | 0;
    return $0_1 | 0;
   }
   $3_1 = global$0 - 16 | 0;
   global$0 = $3_1;
   $2_1 = HEAP32[$0_1 >> 2];
   $0_1 = 0;
   while (1) {
    HEAP8[($0_1 + $3_1 | 0) + 15 | 0] = HEAPU8[($2_1 & 15) + 1056290 | 0];
    $0_1 = $0_1 - 1 | 0;
    $2_1 = $2_1 >>> 4 | 0;
    if ($2_1) {
     continue
    }
    break;
   };
   $0_1 = $94($1_1, 1, 1056288, 2, ($0_1 + $3_1 | 0) + 16 | 0, 0 - $0_1 | 0);
   global$0 = $3_1 + 16 | 0;
   return $0_1 | 0;
  }
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $2_1 = HEAP32[$0_1 >> 2];
  $0_1 = 0;
  while (1) {
   HEAP8[($0_1 + $3_1 | 0) + 15 | 0] = HEAPU8[($2_1 & 15) + 1053125 | 0];
   $0_1 = $0_1 - 1 | 0;
   $2_1 = $2_1 >>> 4 | 0;
   if ($2_1) {
    continue
   }
   break;
  };
  $0_1 = $94($1_1, 1, 1056288, 2, ($0_1 + $3_1 | 0) + 16 | 0, 0 - $0_1 | 0);
  global$0 = $3_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $3($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  block : {
   $2_1 = FUNCTION_TABLE[HEAP32[262587]](0) | 0;
   if ($2_1) {
    if (!HEAP32[$2_1 >> 2]) {
     break block
    }
    $100(1050332);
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
   $114(HEAP32[$3_1 + 4 >> 2] + $4_1 | 0, $0_1, $1_1);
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
     $82(1052668, 46, 1052716);
     wasm2js_trap();
    }
    $82(1052732, 46, 1052780);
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
  $91($4_1, 7, 1050700);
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
      $3_1 = HEAPU8[$0_1 - 3 | 0] - 5 & 255;
      if ($3_1 >>> 0 <= 5) {
       $4_1 = 0;
       if (59 >>> $3_1 & 1) {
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
  HEAP16[$1_1 + 172 >> 1] = HEAPU16[($3_1 << 1) + 1052542 >> 1];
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
  $11($0_1, 1050785, 12);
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
          break block3;
         case 3:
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
   block8 : {
    if ($6_1 - 3 >>> 0 < 2) {
     $4_1 = 44;
     break block8;
    }
    $4_1 = 52;
    $5_1 = 10;
    $2_1 = 27;
    block11 : {
     block9 : {
      switch ($6_1 | 0) {
      case 2:
       $5_1 = 9;
       $2_1 = 28;
       break block11;
      case 6:
       $5_1 = 8;
       break;
      case 1:
       break block8;
      case 0:
       break block9;
      default:
       break block11;
      };
     }
     $2_1 = 30;
    }
    $4_1 = $2_1 + $5_1 | 16;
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
  HEAP8[$0_1 + 353 | 0] = $1_1;
  HEAP8[$0_1 + 352 | 0] = 34;
  HEAP8[$0_1 + 351 | 0] = $4_1;
  $10($0_1, 5, HEAPF32[$3_1 >> 2], Math_fround(HEAPF32[$3_1 + 4 >> 2] + Math_fround(-42.0)), 24);
  $11($0_1, 1050797, 11);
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
          if ($8_1 >>> 0 > 10) {
           break block8
          }
          if (1 << $8_1 & 1888) {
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
        $11($0_1, 1050869, 12);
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
  $11($0_1, 1050785, 12);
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
  $3_1 = 1050869;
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
   $3_1 = 1050881;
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
  block4 : {
   block11 : {
    block8 : {
     switch (($1_1 & 255) - 7 | 0) {
     case 0:
     case 8:
      return 15;
     case 1:
      return $0_1 & 5 ? 27 : 24;
     case 3:
      if (($0_1 - 3 & 255) >>> 0 >= 2) {
       break block11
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
     case 18:
      $3_1 = 58;
      $2_1 = 73;
      $1_1 = 78;
      block12 : {
       block14 : {
        block16 : {
         block15 : {
          switch (($0_1 & 255) - 1 | 0) {
          case 1:
           $1_1 = 79;
           break block16;
          case 0:
           break block12;
          case 3:
           break block14;
          case 5:
           break block15;
          case 2:
          case 4:
           break block4;
          default:
           break block16;
          };
         }
         $1_1 = 72;
        }
        return $1_1;
       }
       $2_1 = 70;
      }
      return $2_1;
     case 2:
      return HEAPU16[(($0_1 & 255) << 1) + 1052528 >> 1];
     case 12:
      break block8;
     default:
      break block4;
     };
    }
    $3_1 = HEAPU16[(($0_1 & 255) << 1) + 1052542 >> 1];
    break block4;
   }
   $3_1 = 52;
   $2_1 = 10;
   $1_1 = 27;
   block19 : {
    block17 : {
     switch ($0_1 & 255) {
     case 2:
      $2_1 = 9;
      $1_1 = 28;
      break block19;
     case 6:
      $2_1 = 8;
      break;
     case 0:
      break block17;
     case 1:
      break block4;
     default:
      break block19;
     };
    }
    $1_1 = 30;
   }
   return $1_1 + $2_1 | 16;
  }
  return $3_1;
 }
 
 function $19($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = Math_fround(0), $6_1 = 0, $7_1 = Math_fround(0), $8_1 = 0, $9_1 = 0, $10_1 = Math_fround(0), $11_1 = 0, $12_1 = 0, $13_1 = Math_fround(0), $14_1 = 0, $15_1 = 0, $16_1 = Math_fround(0), $17_1 = 0, $18_1 = Math_fround(0), $19_1 = Math_fround(0), $20_1 = 0, $21_1 = 0;
  $14_1 = global$0 - 32 | 0;
  global$0 = $14_1;
  $6_1 = $0_1 + 120 | 0;
  $3_1 = $6_1 + Math_imul($1_1, 100) | 0;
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
   $11($0_1, 1051870, 10);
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
        block22 : {
         block20 : {
          block7 : {
           block8 : {
            block10 : {
             block11 : {
              block30 : {
               block32 : {
                block31 : {
                 block28 : {
                  block27 : {
                   block17 : {
                    block15 : {
                     block4 : {
                      block2 : {
                       block3 : {
                        block1 : {
                         $17_1 = HEAPU8[$3_1 + 90 | 0];
                         switch ($17_1 - 4 | 0) {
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
                        $8_1 = HEAPU16[$3_1 + 50 >> 1];
                        $11_1 = $8_1 + 1 | 0;
                        HEAP16[$3_1 + 50 >> 1] = $11_1;
                        block12 : {
                         switch ($17_1 - 19 | 0) {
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
                         switch ($17_1 - 9 | 0) {
                         case 0:
                          if (($8_1 | 0) == 10) {
                           break block15
                          }
                          if (($8_1 | 0) != 17) {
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
                          block21 : {
                           $9_1 = HEAPU8[$3_1 + 91 | 0];
                           switch ($9_1 - 1 | 0) {
                           case 0:
                            break block18;
                           case 2:
                            break block20;
                           case 3:
                            break block21;
                           default:
                            break block19;
                           };
                          }
                          if (($11_1 & 65535) != 14) {
                           break block16
                          }
                          $13_1 = Math_fround(HEAPF32[$3_1 + 4 >> 2] + Math_fround(-46.0));
                          $5_1 = Math_fround(HEAP8[$3_1 + 68 | 0]);
                          $7_1 = Math_fround($5_1 * Math_fround(7.0));
                          $10_1 = Math_fround(56.0);
                          $4_1 = 81;
                          break block22;
                         }
                         $5_1 = Math_fround(HEAP8[$3_1 + 68 | 0]);
                         $4_1 = $20($9_1, 10);
                         $6_1 = $11_1 & 65535;
                         if (($6_1 | 0) == 3) {
                          break block23
                         }
                         if ($6_1 >>> 0 < 8) {
                          break block16
                         }
                         if (($8_1 + 6 & 65535) >>> 0 >= ($4_1 & 65535) >>> 0) {
                          break block16
                         }
                         $7_1 = Math_fround(Math_abs(HEAPF32[$3_1 + 8 >> 2]));
                         $7_1 = $7_1 != $7_1 ? Math_fround(3.5999999046325684) : $7_1;
                         HEAPF32[$3_1 + 8 >> 2] = ($7_1 > Math_fround(3.5999999046325684) ? $7_1 : Math_fround(3.5999999046325684)) * $5_1;
                         break block16;
                        }
                        $5_1 = Math_fround(HEAP8[$3_1 + 68 | 0]);
                        $6_1 = $11_1 & 65535;
                        if (($6_1 | 0) == 6) {
                         HEAPF32[$3_1 + 8 >> 2] = $5_1 * Math_fround(7.0)
                        }
                        $10_1 = HEAPF32[$3_1 >> 2];
                        $4_1 = 0;
                        HEAP32[$14_1 + 16 >> 2] = 0;
                        HEAP16[$14_1 + 12 >> 1] = 30;
                        HEAP32[$14_1 + 8 >> 2] = 1441806;
                        $9_1 = $14_1 + 8 | 0;
                        while (1) {
                         block24 : {
                          if (($6_1 | 0) != HEAPU16[$9_1 >> 1]) {
                           break block24
                          }
                          $7_1 = Math_fround($10_1 + Math_fround(Math_fround(Math_fround(Math_fround($4_1 >>> 0) * Math_fround(78.0)) + Math_fround(84.0)) * $5_1));
                          if (!($7_1 >= Math_fround(24.0))) {
                           break block24
                          }
                          if (!($7_1 <= Math_fround(1056.0))) {
                           break block24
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
                      $4_1 = 72;
                      $15_1 = 7;
                      $7_1 = Math_fround(12.0);
                      $10_1 = Math_fround(24.0);
                      $5_1 = Math_fround(16.0);
                      $12_1 = 120;
                      $9_1 = 2;
                      break block30;
                     case 0:
                      break block26;
                     case 2:
                      break block27;
                     case 3:
                      break block28;
                     default:
                      break block16;
                     };
                    }
                    $4_1 = HEAPU8[$3_1 + 69 | 0] ? 70 : 94;
                   }
                   $6_1 = HEAPU8[$3_1 + 68 | 0];
                   $7_1 = Math_fround(10.5);
                   $10_1 = Math_fround(24.0);
                   $12_1 = 62;
                   $5_1 = Math_fround(14.0);
                   break block31;
                  }
                  $6_1 = HEAPU8[$3_1 + 68 | 0];
                  $7_1 = Math_fround(6.400000095367432);
                  $12_1 = 100;
                  $15_1 = 1;
                  if (HEAPU8[$3_1 + 69 | 0]) {
                   break block32
                  }
                  $4_1 = 90;
                  $5_1 = Math_fround(24.0);
                  $10_1 = Math_fround(24.0);
                  $9_1 = 1;
                  break block30;
                 }
                 $6_1 = HEAPU8[$3_1 + 68 | 0];
                 $4_1 = 110;
                 $15_1 = 2;
                 $7_1 = Math_fround(8.0);
                 $10_1 = Math_fround(26.0);
                 $12_1 = 76;
                 $5_1 = Math_fround(24.0);
                }
                $9_1 = 1;
                break block30;
               }
               $4_1 = 63;
               $5_1 = Math_fround(42.0);
               $10_1 = Math_fround(42.0);
               $9_1 = 2;
              }
              $13_1 = HEAPF32[$3_1 + 4 >> 2];
              $16_1 = HEAPF32[$3_1 >> 2];
              $8_1 = HEAP32[$0_1 + 8 >> 2];
              if (($8_1 | 0) == HEAP32[$0_1 >> 2]) {
               $22($0_1)
              }
              HEAP32[$0_1 + 8 >> 2] = $8_1 + 1;
              $8_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($8_1, 36) | 0;
              HEAP8[$8_1 + 33 | 0] = 0;
              HEAP8[$8_1 + 34 | 0] = 0;
              HEAP8[$8_1 + 32 | 0] = $9_1;
              HEAP8[$8_1 + 31 | 0] = $15_1;
              HEAP8[$8_1 + 30 | 0] = $1_1;
              HEAP16[$8_1 + 26 >> 1] = 0;
              HEAP16[$8_1 + 28 >> 1] = 0;
              HEAP16[$8_1 + 24 >> 1] = $12_1;
              HEAP32[$8_1 + 20 >> 2] = $4_1;
              HEAPF32[$8_1 + 16 >> 2] = $5_1;
              HEAPF32[$8_1 + 12 >> 2] = $10_1;
              HEAPF32[$8_1 + 4 >> 2] = $13_1 + Math_fround(-44.0);
              $5_1 = Math_fround($6_1 << 24 >> 24);
              HEAPF32[$8_1 + 8 >> 2] = $7_1 * $5_1;
              HEAPF32[$8_1 >> 2] = Math_fround($5_1 * Math_fround(32.0)) + $16_1;
              $11($0_1, 1050775, 10);
              break block16;
             }
             $7_1 = HEAPF32[$6_1 + Math_imul($1_1 ^ 1, 100) >> 2];
             $6_1 = 9;
             $15_1 = 5;
             $9_1 = 6;
             $12_1 = 60;
             block40 : {
              block41 : {
               block35 : {
                block37 : {
                 block33 : {
                  block36 : {
                   block39 : {
                    block38 : {
                     block34 : {
                      $4_1 = HEAPU8[$3_1 + 91 | 0];
                      switch ($4_1 - 1 | 0) {
                      case 0:
                       break block33;
                      case 1:
                       break block34;
                      case 2:
                       break block35;
                      case 3:
                       break block36;
                      case 4:
                       break block37;
                      case 5:
                       break block38;
                      default:
                       break block39;
                      };
                     }
                     $9_1 = 7;
                     $12_1 = 61;
                     break block39;
                    }
                    $12_1 = 54;
                   }
                   $6_1 = $11_1 & 65535;
                   if ($6_1 >>> 0 < 4) {
                    break block16
                   }
                   if ($6_1 >>> 0 >= $12_1 >>> 0) {
                    break block16
                   }
                   $10_1 = HEAPF32[$3_1 >> 2];
                   $5_1 = $10_1 <= $7_1 ? Math_fround(1.0) : Math_fround(-1.0);
                   $6_1 = $6_1 >>> 0 < 12;
                   if ($6_1) {
                    break block40
                   }
                   if (($4_1 | 0) == 2) {
                    break block41
                   }
                   break block40;
                  }
                  $6_1 = 7;
                  $15_1 = 6;
                 }
                 if (($11_1 & 65535) >>> 0 <= 11) {
                  break block16
                 }
                 $8_1 = $8_1 - 11 | 0;
                 $9_1 = (($8_1 & 65535) >>> 0) / ($6_1 >>> 0) | 0;
                 if ($8_1 - Math_imul($6_1, $9_1) & 65535) {
                  break block16
                 }
                 if ($9_1 >>> 0 >= $15_1 >>> 0) {
                  break block16
                 }
                 $5_1 = $7_1 < Math_fround(44.0) ? Math_fround(44.0) : $7_1;
                 $6_1 = ($9_1 | 0) == ($15_1 - 1 & 65535);
                 $21($0_1, $1_1, 9, $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1, $6_1 ? Math_fround(92.0) : Math_fround(62.0), Math_fround(130.0), ((($4_1 | 0) == 1 ? 360 : 320) >>> 0) / ($15_1 + 1 >>> 0) << $6_1, 15);
                 HEAP8[$0_1 + 351 | 0] = 8;
                 break block16;
                }
                $9_1 = 5;
               }
               if (($11_1 & 65535) != 12) {
                break block16
               }
               $5_1 = $7_1 < Math_fround(44.0) ? Math_fround(44.0) : $7_1;
               $21($0_1, $1_1, 10, $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1, Math_fround(128.0), Math_fround(150.0), ((($4_1 | 0) == 5 ? 310 : 320) >>> 0) / ($9_1 >>> 0) | 0, 17);
               $4_1 = HEAP32[$0_1 + 8 >> 2];
               if (!$4_1) {
                break block16
               }
               $4_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($4_1, 36) | 0;
               if (($4_1 | 0) == 36) {
                break block16
               }
               HEAP8[$4_1 - 4 | 0] = $9_1;
               HEAP16[$4_1 - 12 >> 1] = Math_imul($9_1, 10) + 25;
               break block16;
              }
              if ((($11_1 - 12 & 255) >>> 0) % ($9_1 >>> 0) | 0) {
               break block40
              }
              $10_1 = Math_fround($5_1 * Math_fround(46.0));
              block42 : {
               block43 : {
                if (($11_1 & 65535) == 12) {
                 $7_1 = Math_fround($7_1 - $10_1);
                 if (!($7_1 >= Math_fround(44.0))) {
                  break block42
                 }
                 if (!($7_1 <= Math_fround(1036.0))) {
                  break block42
                 }
                 HEAPF32[$3_1 >> 2] = $7_1;
                 break block43;
                }
                $7_1 = Math_fround($7_1 + $10_1);
                if (!($7_1 >= Math_fround(44.0))) {
                 break block42
                }
                if (!($7_1 <= Math_fround(1036.0))) {
                 break block42
                }
                HEAPF32[$3_1 >> 2] = $7_1;
                $5_1 = Math_fround(-$5_1);
               }
               HEAP8[$3_1 + 68 | 0] = $5_1 == $5_1 ? ($5_1 > Math_fround(127.0) ? 127 : $5_1 >= Math_fround(-128.0) ? (Math_fround(Math_abs($5_1)) < Math_fround(2147483648.0) ? ~~$5_1 : -2147483648) : -128) : 0;
              }
              HEAP32[$3_1 + 8 >> 2] = 0;
              $11($0_1, 1050900, 4);
              break block16;
             }
             HEAP8[$3_1 + 68 | 0] = $5_1 == $5_1 ? ($5_1 > Math_fround(127.0) ? 127 : $5_1 >= Math_fround(-128.0) ? (Math_fround(Math_abs($5_1)) < Math_fround(2147483648.0) ? ~~$5_1 : -2147483648) : -128) : 0;
             $13_1 = $5_1;
             $5_1 = $6_1 ? Math_fround(26.0) : Math_fround(14.0);
             $7_1 = Math_fround(Math_fround(Math_fround(Math_abs(Math_fround($7_1 - $10_1))) + Math_fround(-46.0)) * Math_fround(.30000001192092896));
             $7_1 = $7_1 < Math_fround(0.0) ? Math_fround(0.0) : $7_1;
             HEAPF32[$3_1 + 8 >> 2] = $13_1 * ($5_1 < $7_1 ? $5_1 : $7_1);
             break block16;
            }
            if (($11_1 & 65535) != 20) {
             break block16
            }
            HEAP32[$3_1 + 28 >> 2] = 0;
            $4_1 = HEAPU8[$3_1 + 69 | 0];
            $9_1 = $4_1 + 1 | 0;
            HEAP8[$3_1 + 69 | 0] = $9_1;
            HEAP16[$3_1 + 48 >> 1] = $4_1 >>> 0 <= 1 ? 720 : 0;
            if (($9_1 & 255) >>> 0 >= 2) {
             HEAP32[$3_1 + 24 >> 2] = 100
            }
            $5_1 = HEAPF32[$3_1 >> 2];
            $7_1 = HEAPF32[$3_1 + 4 >> 2];
            $10($0_1, 5, $5_1, Math_fround($7_1 + Math_fround(-42.0)), 24);
            $10($0_1, 4, $5_1, Math_fround($7_1 + Math_fround(-6.0)), 14);
            HEAP8[$0_1 + 351 | 0] = 13;
            HEAP8[$0_1 + 349 | 0] = 9;
            $4_1 = $6_1 + Math_imul($1_1 ^ 1, 100) | 0;
            $7_1 = HEAPF32[$4_1 >> 2];
            if (Math_fround(Math_abs(Math_fround($7_1 - $5_1))) > Math_fround(150.0)) {
             break block16
            }
            if (HEAPU16[$4_1 + 56 >> 1]) {
             break block16
            }
            $6_1 = HEAPU8[$4_1 + 90 | 0];
            block44 : {
             if ($6_1 >>> 0 > 22) {
              break block44
             }
             if (1 << $6_1 & 6316032) {
              break block16
             }
             if (($6_1 | 0) != 12) {
              break block44
             }
             if (HEAPU8[$4_1 + 96 | 0]) {
              break block16
             }
             if (HEAPU8[$4_1 + 72 | 0] > 3) {
              break block16
             }
            }
            $5_1 = $5_1 <= $7_1 ? Math_fround(10.0) : Math_fround(-10.0);
            block45 : {
             if (!(HEAPF32[$4_1 + 4 >> 2] >= Math_fround(295.5))) {
              break block45
             }
             if (!(HEAPF32[$4_1 + 12 >> 2] >= Math_fround(0.0))) {
              break block45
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
           $9_1 = $1_1 ^ 1;
           block47 : {
            block49 : {
             block48 : {
              block46 : {
               if (($11_1 & 65535) == 4) {
                $4_1 = $6_1 + Math_imul($9_1, 100) | 0;
                if (HEAPU8[$4_1 + 90 | 0] == 20) {
                 break block46
                }
                if (!$17($0_1, $1_1)) {
                 break block47
                }
                if (HEAPU8[$4_1 + 80 | 0]) {
                 break block46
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
                $11($0_1, 1050909, 5);
               }
               if (HEAPU8[$3_1 + 93 | 0] != 1) {
                break block47
               }
               if (($8_1 - 4 & 65535) >>> 0 > 6) {
                break block48
               }
               if (HEAPU8[($6_1 + Math_imul($9_1, 100) | 0) + 80 | 0]) {
                break block46
               }
               $7_1 = HEAPF32[$3_1 >> 2];
               $5_1 = Math_fround(HEAP8[$3_1 + 74 | 0]);
               break block49;
              }
              $6_1 = 0;
              $8_1 = global$0 - 16 | 0;
              global$0 = $8_1;
              HEAP32[$8_1 + 8 >> 2] = $1_1;
              HEAP32[$8_1 + 12 >> 2] = $9_1;
              $12_1 = $0_1 + 120 | 0;
              $20_1 = $8_1 + 8 | 0;
              block51 : {
               block50 : {
                while (1) {
                 $15_1 = HEAP32[($21_1 << 2) + $20_1 >> 2];
                 if ($15_1 >>> 0 >= 2) {
                  break block50
                 }
                 $4_1 = $12_1 + Math_imul($15_1, 100) | 0;
                 HEAP8[$4_1 + 90 | 0] = 11;
                 HEAP16[$4_1 + 92 >> 1] = 0;
                 HEAP8[$4_1 + 70 | 0] = 0;
                 HEAP8[$4_1 + 73 | 0] = 0;
                 HEAP16[$4_1 + 64 >> 1] = 0;
                 HEAP8[$4_1 + 79 | 0] = 0;
                 HEAP8[$4_1 + 80 | 0] = 0;
                 HEAP8[$4_1 + 81 | 0] = 0;
                 HEAP8[$4_1 + 82 | 0] = 0;
                 HEAP16[$4_1 + 50 >> 1] = 0;
                 HEAP16[$4_1 + 52 >> 1] = 0;
                 HEAP16[$4_1 + 54 >> 1] = 10;
                 HEAP16[$4_1 + 56 >> 1] = 10;
                 HEAP8[$4_1 + 82 | 0] = 0;
                 HEAP8[$4_1 + 83 | 0] = 0;
                 HEAP8[$4_1 + 84 | 0] = 0;
                 HEAP8[$4_1 + 85 | 0] = 0;
                 HEAP8[$4_1 + 77 | 0] = 3;
                 HEAP8[$4_1 + 78 | 0] = 54;
                 $21_1 = 1;
                 HEAP32[$4_1 + 32 >> 2] = HEAP32[$4_1 + 32 >> 2] + 1;
                 HEAPF32[$4_1 + 8 >> 2] = HEAPF32[$4_1 >> 2] >= HEAPF32[$12_1 + Math_imul(1 - $15_1 | 0, 100) >> 2] ? Math_fround(7.0) : Math_fround(-7.0);
                 $4_1 = $6_1;
                 $6_1 = 1;
                 if (!$4_1) {
                  continue
                 }
                 break;
                };
                HEAP8[$0_1 + 349 | 0] = 6;
                $10($0_1, 2, Math_fround(Math_fround(HEAPF32[$12_1 + Math_imul($1_1, 100) >> 2] + HEAPF32[$12_1 + Math_imul($9_1, 100) >> 2]) * Math_fround(.5)), Math_fround(250.0), 14);
                $11($0_1, 1050743, 4);
                global$0 = $8_1 + 16 | 0;
                break block51;
               }
               $91($15_1, 2, 1050748);
               wasm2js_trap();
              }
              break block47;
             }
             $7_1 = HEAPF32[$3_1 >> 2];
             $5_1 = Math_fround(HEAP8[$3_1 + 74 | 0]);
             $4_1 = $11_1 & 65535;
             if ($4_1 >>> 0 < 18) {
              break block49
             }
             if (($4_1 | 0) != 18) {
              break block47
             }
             $8_1 = HEAP32[(HEAPU8[$3_1 + 91 | 0] << 2) + 1051980 >> 2];
             $4_1 = 100;
             $12_1 = HEAPU8[$3_1 + 69 | 0] - 1 | 0;
             if ($12_1 >>> 0 <= 1) {
              $4_1 = HEAP32[Math_imul($12_1, 12) + 1051236 >> 2]
             }
             $6_1 = $6_1 + Math_imul($9_1, 100) | 0;
             HEAP16[$6_1 + 64 >> 1] = 1;
             HEAP8[$6_1 + 90 | 0] = 12;
             HEAP8[$6_1 + 76 | 0] = 8;
             $4_1 = (Math_imul($4_1, $8_1) | 0) / 100 | 0;
             HEAP32[$6_1 + 40 >> 2] = $4_1;
             HEAP32[$6_1 + 36 >> 2] = $4_1;
             HEAP16[$6_1 + 92 >> 1] = 0;
             HEAP8[$6_1 + 70 | 0] = 0;
             HEAP16[$6_1 + 50 >> 1] = 0;
             HEAP16[$6_1 + 52 >> 1] = 0;
             HEAP8[$6_1 + 96 | 0] = 0;
             HEAP16[$6_1 + 72 >> 1] = 4;
             HEAP32[$6_1 + 12 >> 2] = -1060320051;
             HEAPF32[$6_1 + 8 >> 2] = $5_1 * Math_fround(6.0);
             HEAP32[$6_1 + 32 >> 2] = HEAP32[$6_1 + 32 >> 2] + 1;
             $5_1 = Math_fround($7_1 + Math_fround($5_1 * Math_fround(44.0)));
             $5_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
             $5_1 = $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1;
             HEAPF32[$6_1 >> 2] = $5_1;
             $8_1 = HEAP32[$6_1 + 16 >> 2] - $4_1 | 0;
             HEAP32[$6_1 + 16 >> 2] = ($8_1 | 0) > 0 ? $8_1 : 0;
             $8_1 = HEAP32[$6_1 + 24 >> 2] + 8 | 0;
             $8_1 = ($8_1 | 0) > 0 ? $8_1 : 0;
             HEAP32[$6_1 + 24 >> 2] = ($8_1 | 0) >= 100 ? 100 : $8_1;
             $7_1 = HEAPF32[$6_1 + 4 >> 2];
             $6_1 = HEAP32[$3_1 + 24 >> 2] + 10 | 0;
             $6_1 = ($6_1 | 0) > 0 ? $6_1 : 0;
             HEAP32[$3_1 + 24 >> 2] = ($6_1 | 0) >= 100 ? 100 : $6_1;
             $23($0_1, $1_1, $9_1, $4_1);
             if (!$1_1) {
              HEAP32[$0_1 + 328 >> 2] = $4_1 + HEAP32[$0_1 + 328 >> 2]
             }
             HEAP8[$0_1 + 351 | 0] = 9;
             HEAP8[$0_1 + 349 | 0] = 7;
             $10($0_1, 1, $5_1, Math_fround($7_1 + Math_fround(-40.0)), 16);
             $11($0_1, 1050914, 9);
             break block47;
            }
            $4_1 = $6_1 + Math_imul($9_1, 100) | 0;
            $10_1 = Math_fround(HEAP8[$3_1 + 68 | 0]);
            if (Math_fround(Math_abs($10_1)) < Math_fround(2147483648.0)) {
             $6_1 = ~~$10_1
            } else {
             $6_1 = -2147483648
            }
            HEAP8[$4_1 + 68 | 0] = 0 - ($10_1 == $10_1 ? ($10_1 > Math_fround(127.0) ? 127 : $10_1 >= Math_fround(-128.0) ? $6_1 : -128) : 0);
            $13_1 = HEAPF32[$4_1 >> 2];
            $5_1 = Math_fround($7_1 + Math_fround((($11_1 & 65535) >>> 0 < 12 ? $10_1 : $5_1) * Math_fround(30.0)));
            $5_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
            HEAPF32[$4_1 >> 2] = $13_1 + Math_fround(Math_fround(($5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1) - $13_1) * Math_fround(.3499999940395355));
           }
           if (HEAPU8[$3_1 + 90 | 0] == 20) {
            break block16
           }
           break block5;
          }
          $5_1 = HEAPF32[$6_1 + Math_imul($1_1 ^ 1, 100) >> 2];
          $13_1 = HEAPF32[$3_1 + 4 >> 2];
          $10_1 = HEAPF32[$3_1 >> 2];
          $7_1 = Math_fround(HEAP8[$3_1 + 68 | 0]);
          block61 : {
           block60 : {
            block56 : {
             block55 : {
              block54 : {
               block59 : {
                block52 : {
                 switch (HEAPU8[$3_1 + 91 | 0] - 1 | 0) {
                 case 1:
                  if (($8_1 | 0) == 6) {
                   break block59
                  }
                  if (($8_1 | 0) != 12) {
                   break block16
                  }
                  $16_1 = $5_1 >= $10_1 ? Math_fround(50.0) : Math_fround(-50.0);
                  $7_1 = Math_fround($5_1 + $16_1);
                  $16_1 = Math_fround($5_1 - $16_1);
                  $7_1 = $7_1 >= Math_fround(44.0) ? ($7_1 <= Math_fround(1036.0) ? $7_1 : $16_1) : $16_1;
                  HEAPF32[$3_1 >> 2] = $7_1;
                  HEAP8[$3_1 + 68 | 0] = $5_1 >= $7_1 ? 1 : -1;
                  $5_1 = Math_fround($13_1 + Math_fround(-42.0));
                  $10($0_1, 5, $10_1, $5_1, 14);
                  $10($0_1, 5, $7_1, $5_1, 14);
                  $11($0_1, 1050900, 4);
                  break block16;
                 case 5:
                  if (!$8_1) {
                   break block60
                  }
                  if (($8_1 | 0) != 14) {
                   break block16
                  }
                  HEAP32[$3_1 + 12 >> 2] = 1091567616;
                  HEAPF32[$3_1 + 8 >> 2] = $7_1 * Math_fround(5.400000095367432);
                  $11($0_1, 1050904, 5);
                  break block16;
                 default:
                  if (($11_1 & 65535) != 4) {
                   break block16
                  }
                  HEAP32[$3_1 + 12 >> 2] = -1052770304;
                  $11($0_1, 1050881, 12);
                  break block16;
                 case 0:
                  break block52;
                 case 2:
                  break block54;
                 case 3:
                  break block55;
                 case 4:
                  break block56;
                 };
                }
                $4_1 = $11_1 & 65535;
                if (($4_1 | 0) == 3) {
                 break block61
                }
                if ($4_1 >>> 0 < 4) {
                 break block16
                }
                if ($4_1 >>> 0 <= 20) {
                 HEAPF32[$3_1 + 8 >> 2] = $7_1 * Math_fround(7.599999904632568);
                 if ((($11_1 & 255) >>> 0) % 6 | 0) {
                  break block16
                 }
                 $10($0_1, 4, Math_fround($10_1 + Math_fround($7_1 * Math_fround(-18.0))), Math_fround($13_1 + Math_fround(-4.0)), 12);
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
              if (($11_1 & 65535) != 5) {
               break block16
              }
              $11($0_1, 1050881, 12);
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
            $5_1 = Math_fround($10_1 + Math_fround($7_1 * Math_fround(150.0)));
            $5_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
            $21($0_1, $1_1, 6, $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1, Math_fround(46.0), Math_fround(70.0), 74, 34);
            break block16;
           }
           HEAP32[$3_1 + 12 >> 2] = -1054238310;
           HEAPF32[$3_1 + 8 >> 2] = $7_1 * Math_fround(3.200000047683716);
           break block16;
          }
          HEAP8[$3_1 + 73 | 0] = 1;
          break block16;
         }
         if (($11_1 & 65535) != 14) {
          break block16
         }
         $5_1 = Math_fround(HEAP8[$3_1 + 68 | 0]);
         $7_1 = Math_fround($5_1 * Math_fround(8.0));
         $10_1 = Math_fround(88.0);
         $13_1 = Math_fround(252.0);
         $4_1 = 80;
        }
        $16_1 = HEAPF32[$3_1 >> 2];
        $6_1 = HEAP32[$0_1 + 8 >> 2];
        if (($6_1 | 0) == HEAP32[$0_1 >> 2]) {
         $22($0_1)
        }
        HEAP8[$0_1 + 351 | 0] = 9;
        HEAP32[$0_1 + 8 >> 2] = $6_1 + 1;
        $6_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($6_1, 36) | 0;
        HEAP8[$6_1 + 34 | 0] = 1;
        HEAP16[$6_1 + 32 >> 1] = 3;
        HEAP8[$6_1 + 31 | 0] = $9_1;
        HEAP8[$6_1 + 30 | 0] = $1_1;
        HEAP16[$6_1 + 28 >> 1] = 0;
        HEAP32[$6_1 + 24 >> 2] = 110;
        HEAP32[$6_1 + 20 >> 2] = $4_1;
        HEAPF32[$6_1 + 16 >> 2] = $10_1;
        HEAP32[$6_1 + 12 >> 2] = 1112539136;
        HEAPF32[$6_1 + 8 >> 2] = $7_1;
        HEAPF32[$6_1 + 4 >> 2] = $13_1;
        HEAPF32[$6_1 >> 2] = Math_fround($5_1 * Math_fround(44.0)) + $16_1;
        $11($0_1, 1050775, 10);
        break block16;
       }
       HEAPF32[$3_1 + 8 >> 2] = $5_1 * Math_fround(9.5);
       break block16;
      }
      if (($17_1 | 0) != 4) {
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
       break block5
      }
     }
     block68 : {
      block72 : {
       block62 : {
        if (HEAPU8[$3_1 + 92 | 0] != 1) {
         break block62
        }
        $4_1 = HEAPF32[$3_1 + 4 >> 2] >= Math_fround(295.5) & HEAPF32[$3_1 + 12 >> 2] >= Math_fround(0.0);
        block69 : {
         block66 : {
          block65 : {
           block70 : {
            block67 : {
             block64 : {
              switch ($17_1 - 7 | 0) {
              case 0:
              case 1:
              case 8:
               if (!$4_1) {
                break block62
               }
               $6_1 = $2_1 & 8;
               if (HEAP32[$3_1 + 24 >> 2] < 100) {
                break block67
               }
               if (HEAPU8[$3_1 + 83 | 0]) {
                break block68
               }
               if (!HEAPU8[$3_1 + 81 | 0]) {
                $12_1 = $3_1 + 79 | 0;
                break block69;
               }
               if (HEAPU8[$3_1 + 82 | 0]) {
                break block68
               }
               $12_1 = $3_1 + 79 | 0;
               break block70;
              case 2:
               break block64;
              case 10:
               break block65;
              case 12:
               break block66;
              default:
               break block62;
              };
             }
             if (!$4_1) {
              break block62
             }
             if (HEAPU8[$3_1 + 93 | 0] != 1) {
              break block62
             }
             if (HEAP32[$3_1 + 24 >> 2] < 100) {
              break block62
             }
             if (HEAPU8[$3_1 + 83 | 0]) {
              break block68
             }
             if (!HEAPU8[$3_1 + 81 | 0]) {
              break block62
             }
             if (!HEAPU8[$3_1 + 82 | 0]) {
              break block62
             }
             break block68;
            }
            $12_1 = $3_1 + 79 | 0;
            if (!HEAPU8[$3_1 + 81 | 0]) {
             break block69
            }
           }
           if (HEAPU16[$3_1 + 62 >> 1]) {
            break block69
           }
           if ($6_1) {
            $2_1 = HEAP32[$0_1 + 8 >> 2];
            if ($2_1) {
             $4_1 = Math_imul($2_1, 36);
             $2_1 = HEAP32[$0_1 + 4 >> 2] + 31 | 0;
             while (1) {
              block71 : {
               if (HEAPU8[$2_1 - 1 | 0] != ($1_1 | 0)) {
                break block71
               }
               $9_1 = HEAPU8[$2_1 | 0];
               if ($9_1 >>> 0 > 10) {
                break block71
               }
               if (1 << $9_1 & 1888) {
                break block69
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
            break block69
           }
           $15($0_1, $1_1);
           break block5;
          }
          if (!HEAPU8[$3_1 + 80 | 0]) {
           break block62
          }
          $16($0_1, $1_1, 18);
          break block5;
         }
         if (!$4_1) {
          break block62
         }
         if (HEAPU8[$3_1 + 93 | 0] != 1) {
          break block62
         }
         if (HEAP32[$3_1 + 24 >> 2] < 100) {
          break block62
         }
         if (HEAPU8[$3_1 + 83 | 0]) {
          break block68
         }
         if (!HEAPU8[$3_1 + 81 | 0]) {
          break block62
         }
         if (HEAPU8[$3_1 + 82 | 0]) {
          break block68
         }
         break block62;
        }
        if (($17_1 | 0) == 8) {
         break block62
        }
        if (HEAPU8[$3_1 + 80 | 0]) {
         break block72
        }
        if (!HEAPU8[$12_1 | 0]) {
         break block62
        }
        if (($11_1 & 65535) >>> 0 < 7) {
         break block62
        }
        $2_1 = HEAPU8[$3_1 + 71 | 0];
        if ($2_1 >>> 0 > 2) {
         break block62
        }
        HEAP8[$3_1 + 71 | 0] = $2_1 + 1;
        $16($0_1, $1_1, $6_1 ? 15 : 7);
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
      $16($0_1, $1_1, $6_1 ? 16 : 8);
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
   block73 : {
    if (!HEAPU8[$3_1 + 85 | 0]) {
     break block73
    }
    if (HEAP32[$3_1 + 28 >> 2] < 1e3) {
     break block73
    }
    if (HEAPU8[$3_1 + 69 | 0] > 1) {
     break block73
    }
    if (!(HEAPF32[$3_1 + 4 >> 2] >= Math_fround(295.5))) {
     break block73
    }
    if (!(HEAPF32[$3_1 + 12 >> 2] >= Math_fround(0.0))) {
     break block73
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
    $11($0_1, 1051880, 8);
    break block5;
   }
   if ($14($0_1, $1_1, $2_1)) {
    break block5
   }
   block74 : {
    if (HEAPU16[$3_1 + 60 >> 1]) {
     break block74
    }
    $10_1 = HEAPF32[$3_1 + 4 >> 2];
    if (!($10_1 >= Math_fround(295.5))) {
     break block74
    }
    if (!(HEAPF32[$3_1 + 12 >> 2] >= Math_fround(0.0))) {
     break block74
    }
    block75 : {
     if (!HEAPU8[$3_1 + 89 | 0]) {
      if (!HEAPU8[$3_1 + 82 | 0]) {
       break block74
      }
      $2_1 = $2_1 & 1 ? -1 : $2_1 >>> 1 & 1;
      break block75;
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
     $11($0_1, 1051136, 12);
     break block5;
    }
    $5_1 = HEAPF32[(HEAPU8[$3_1 + 91 | 0] << 2) + 1052008 >> 2];
    $13_1 = HEAPF32[$3_1 >> 2];
    HEAP8[$3_1 + 90 | 0] = 4;
    HEAP16[$3_1 + 92 >> 1] = 0;
    HEAP8[$3_1 + 70 | 0] = 0;
    HEAP16[$3_1 + 50 >> 1] = 0;
    HEAP8[$3_1 + 73 | 0] = 0;
    HEAP32[$3_1 + 32 >> 2] = HEAP32[$3_1 + 32 >> 2] + 1;
    $6_1 = HEAPU8[$3_1 + 68 | 0];
    HEAP16[$3_1 + 52 >> 1] = ($6_1 | 0) == ($4_1 | 0) ? 13 : 15;
    $5_1 = Math_fround($5_1 * Math_fround($2_1 << 24 >> 24));
    block76 : {
     if (($4_1 | 0) == ($6_1 | 0)) {
      HEAP16[$3_1 + 60 >> 1] = 24;
      HEAP16[$3_1 + 56 >> 1] = 5;
      $2_1 = HEAPU8[$3_1 + 69 | 0] - 1 | 0;
      if ($2_1 >>> 0 <= 1) {
       $7_1 = HEAPF32[Math_imul($2_1, 12) + 1051240 >> 2]
      } else {
       $7_1 = Math_fround(1.0)
      }
      $5_1 = Math_fround($5_1 * $7_1);
      break block76;
     }
     HEAP16[$3_1 + 60 >> 1] = 24;
     HEAP16[$3_1 + 56 >> 1] = 9;
     $2_1 = HEAPU8[$3_1 + 69 | 0] - 1 | 0;
     if ($2_1 >>> 0 <= 1) {
      $7_1 = HEAPF32[Math_imul($2_1, 12) + 1051240 >> 2]
     } else {
      $7_1 = Math_fround(1.0)
     }
     $5_1 = Math_fround(Math_fround($5_1 * $7_1) * Math_fround(.8199999928474426));
    }
    HEAPF32[$3_1 + 8 >> 2] = $5_1;
    $10($0_1, 4, $13_1, Math_fround($10_1 + Math_fround(-6.0)), 12);
    $11($0_1, 1051148, 4);
    break block5;
   }
   $6_1 = HEAPU8[$3_1 + 91 | 0];
   $9_1 = $6_1 << 2;
   $5_1 = HEAPF32[$9_1 + 1052036 >> 2];
   $13_1 = Math_fround(1.0);
   $11_1 = HEAPU8[$3_1 + 69 | 0];
   $4_1 = $11_1 - 1 | 0;
   if ($4_1 >>> 0 <= 1) {
    $13_1 = HEAPF32[Math_imul($4_1, 12) + 1051240 >> 2]
   }
   $8_1 = $2_1 >>> 1 & 1;
   $12_1 = $2_1 & 1;
   $4_1 = $8_1 - $12_1 | 0;
   $16_1 = HEAPF32[$9_1 + 1052064 >> 2];
   HEAP16[$3_1 + 50 >> 1] = HEAPU16[$3_1 + 50 >> 1] + 1;
   $5_1 = Math_fround($5_1 * $13_1);
   block79 : {
    block80 : {
     block78 : {
      $13_1 = HEAPF32[$3_1 + 4 >> 2];
      if (!($13_1 >= Math_fround(295.5) & HEAPF32[$3_1 + 12 >> 2] >= Math_fround(0.0))) {
       $7_1 = Math_fround($5_1 * Math_fround(1.149999976158142));
       $10_1 = Math_fround(-$7_1);
       if (!($7_1 >= Math_fround(0.0))) {
        break block78
       }
       HEAP8[$3_1 + 90 | 0] = 3;
       $18_1 = Math_fround($4_1 | 0);
       $19_1 = Math_fround(Math_fround($18_1 * Math_fround(.18000000715255737)) + HEAPF32[$3_1 + 8 >> 2]);
       $10_1 = $10_1 > $19_1 ? $10_1 : $19_1;
       HEAPF32[$3_1 + 8 >> 2] = $7_1 < $10_1 ? $7_1 : $10_1;
       if (!HEAPU8[$3_1 + 84 | 0]) {
        break block5
       }
       if (HEAPU8[$3_1 + 95 | 0]) {
        break block5
       }
       if ($6_1) {
        break block5
       }
       if (!$11_1) {
        break block5
       }
       HEAP8[$3_1 + 95 | 0] = 1;
       HEAP8[$3_1 + 84 | 0] = 0;
       HEAPF32[$3_1 + 12 >> 2] = $16_1 * Math_fround(.8600000143051147);
       HEAPF32[$3_1 + 8 >> 2] = $5_1 * $18_1;
       $10($0_1, 5, HEAPF32[$3_1 >> 2], Math_fround($13_1 + Math_fround(-6.0)), 12);
       $11($0_1, 1051152, 4);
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
       HEAPF32[$3_1 + 12 >> 2] = $16_1;
       HEAP32[$3_1 + 32 >> 2] = HEAP32[$3_1 + 32 >> 2] + 1;
       HEAPF32[$3_1 + 8 >> 2] = Math_fround($5_1 * Math_fround($4_1 | 0)) * Math_fround(.949999988079071);
       $11($0_1, 1051152, 4);
       break block5;
      }
      if ($2_1 & 8) {
       HEAPF32[$3_1 + 8 >> 2] = HEAPF32[$3_1 + 8 >> 2] * Math_fround(.5);
       $2_1 = 2;
       break block79;
      }
      if (($8_1 | 0) == ($12_1 | 0)) {
       break block80
      }
      HEAPF32[$3_1 + 8 >> 2] = Math_fround($5_1 * Math_fround($4_1 | 0)) * (HEAPU8[$3_1 + 68 | 0] == ($4_1 & 255) ? Math_fround(1.0) : Math_fround(.800000011920929));
      $2_1 = 1;
      break block79;
     }
     HEAPF32[$14_1 + 24 >> 2] = $10_1;
     HEAPF32[$14_1 + 28 >> 2] = $7_1;
     HEAP32[$14_1 + 8 >> 2] = $14_1 + 28;
     HEAP32[$14_1 + 12 >> 2] = 3;
     HEAP32[$14_1 >> 2] = $14_1 + 24;
     HEAP32[$14_1 + 4 >> 2] = 3;
     $87(1048827, $14_1, 1051296);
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
  global$0 = $14_1 + 32 | 0;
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
  HEAP8[$8_1 + 34 | 0] = ($2_1 - 8 & 255) >>> 0 < 3;
  $11($0_1, 1050775, 10);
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
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = Math_fround(0), $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = Math_fround(0), $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = Math_fround(0), $19_1 = Math_fround(0), $20_1 = 0, $21_1 = 0, $22_1 = 0, $23_1 = 0;
  $4_1 = global$0 - 48 | 0;
  global$0 = $4_1;
  $10_1 = Math_fround(86.0999984741211);
  $6_1 = 140;
  $8_1 = Math_fround(76.0);
  $15_1 = 120;
  $9_1 = Math_fround(62.0);
  $7_1 = 60;
  block6 : {
   block7 : {
    block5 : {
     switch (($1_1 & 255) - 1 | 0) {
     case 0:
      $10_1 = Math_fround(88.19999694824219);
      $6_1 = 145;
      $8_1 = Math_fround(71.0);
      $15_1 = 118;
      $9_1 = Math_fround(56.0);
      $7_1 = 59;
      break block6;
     case 1:
      $5_1 = 1;
      $10_1 = Math_fround(52.499996185302734);
      $6_1 = 94;
      $8_1 = Math_fround(71.0);
      $15_1 = 112;
      $9_1 = Math_fround(57.0);
      $7_1 = 54;
      break block6;
     case 2:
      $6_1 = 125;
      $8_1 = Math_fround(86.0);
      $15_1 = 112;
      $9_1 = Math_fround(66.0);
      $7_1 = 54;
      break block6;
     case 3:
      $10_1 = Math_fround(52.499996185302734);
      $6_1 = 90;
      $8_1 = Math_fround(68.0);
      $15_1 = 104;
      break block7;
     case 4:
      $5_1 = 1;
      $10_1 = Math_fround(62.999996185302734);
      $6_1 = 110;
      $8_1 = Math_fround(73.0);
      $15_1 = 118;
      $7_1 = 58;
      break block6;
     case 5:
      break block5;
     default:
      break block6;
     };
    }
    $10_1 = Math_fround(52.499996185302734);
    $6_1 = 72;
    $8_1 = Math_fround(70.0);
    $15_1 = 106;
   }
   $5_1 = 1;
   $9_1 = Math_fround(54.0);
   $7_1 = 50;
  }
  block21 : {
   block19 : {
    block34 : {
     block32 : {
      block35 : {
       block18 : {
        block30 : {
         block23 : {
          block20 : {
           block8 : {
            switch (($2_1 & 255) - 7 | 0) {
            case 1:
             $10_1 = Math_fround($8_1 * Math_fround(1.0499999523162842));
             $8_1 = Math_fround(6.0);
             $9_1 = Math_fround(74.0);
             $18_1 = Math_fround(26.0);
             $14_1 = Math_fround(5.599999904632568);
             $2_1 = 8;
             $6_1 = 13;
             $16_1 = 23;
             $17_1 = 15;
             $13_1 = 1;
             $5_1 = 0;
             $11_1 = 1;
             $7_1 = $15_1;
             break block19;
            case 2:
             if (!$5_1) {
              break block20
             }
            default:
             HEAP8[$0_1 + 40 | 0] = 2;
             break block21;
            case 3:
             $21_1 = 9;
             $15_1 = 10;
             $22_1 = 3;
             $23_1 = 260;
             $7_1 = 135;
             $10_1 = Math_fround(92.0);
             $8_1 = Math_fround(6.0);
             $9_1 = Math_fround(86.0);
             $14_1 = Math_fround(6.599999904632568);
             $19_1 = Math_fround(-8.399999618530273);
             $2_1 = 12;
             $6_1 = 16;
             $16_1 = 23;
             $17_1 = 18;
             $12_1 = $1_1;
             $13_1 = $1_1;
             $5_1 = $1_1;
             $11_1 = $1_1;
             block24 : {
              block25 : {
               switch (($1_1 & 255) - 1 | 0) {
               default:
                $21_1 = 6;
                $22_1 = 5;
                $23_1 = 230;
                break block24;
               case 1:
                $21_1 = 7;
                $15_1 = 9;
                $22_1 = 4;
                $23_1 = 225;
                break block24;
               case 0:
                break block19;
               case 2:
               case 3:
                break block23;
               case 4:
                break block24;
               case 5:
                break block25;
               };
              }
              $21_1 = 6;
              $15_1 = 8;
              $22_1 = 5;
              $23_1 = 235;
             }
             if (($3_1 & 65535) >>> 0 < $15_1 >>> 0) {
              break block23
             }
             $12_1 = $22_1 - 1 | 0;
             $2_1 = $12_1 & 65535;
             $13_1 = (($3_1 - $15_1 & 65535) >>> 0) / ($21_1 >>> 0) | 0;
             $5_1 = $2_1 >>> 0 <= $13_1 >>> 0;
             $11_1 = $12_1;
             $12_1 = ($23_1 >>> 0) / ($22_1 >>> 0) | 0;
             $7_1 = $5_1 ? $23_1 - Math_imul($11_1, $12_1) | 0 : $12_1;
             $19_1 = $5_1 ? Math_fround(-8.199999809265137) : Math_fround(0.0);
             $14_1 = $5_1 ? Math_fround(9.600000381469727) : Math_fround(2.4000000953674316);
             $12_1 = 1;
             $2_1 = $2_1 >>> 0 < $13_1 >>> 0 ? $2_1 : $13_1;
             $11_1 = 1 << $2_1;
             $2_1 = Math_imul($2_1, $21_1) + $15_1 | 0;
             $6_1 = ($21_1 + $2_1 | 0) - 2 | 0;
             $8_1 = $1_1 & 255 ? Math_fround(20.0) : Math_fround(70.0);
             $9_1 = Math_fround(92.0);
             $16_1 = 26;
             $17_1 = 16;
             $13_1 = 1;
             break block19;
            case 8:
             $10_1 = Math_fround($9_1 * Math_fround(1.0800000429153442));
             $17_1 = 10;
             $7_1 = ($7_1 << 3 >>> 0) / 10 | 0;
             $8_1 = Math_fround(6.0);
             $9_1 = Math_fround(24.0);
             $14_1 = Math_fround(2.799999952316284);
             $2_1 = 5;
             $6_1 = 8;
             $16_1 = 15;
             $20_1 = 1;
             $5_1 = 0;
             $11_1 = 1;
             break block19;
            case 9:
             $10_1 = Math_fround($8_1 * Math_fround(1.0499999523162842));
             $7_1 = (Math_imul($15_1, 85) >>> 0) / 100 | 0;
             $8_1 = Math_fround(6.0);
             $9_1 = Math_fround(22.0);
             $14_1 = Math_fround(3.4000000953674316);
             $19_1 = Math_fround(-5.0);
             $2_1 = 9;
             $6_1 = 13;
             $16_1 = 23;
             $17_1 = 15;
             $13_1 = 1;
             $5_1 = 1;
             $20_1 = 1;
             $11_1 = 1;
             break block19;
            case 10:
             $10_1 = Math_fround($9_1 * Math_fround(.949999988079071));
             $17_1 = 10;
             $7_1 = (Math_imul($7_1, 9) >>> 0) / 10 | 0;
             $8_1 = Math_fround(6.0);
             $9_1 = Math_fround(48.0);
             $18_1 = Math_fround(-12.0);
             $14_1 = Math_fround(2.799999952316284);
             $2_1 = 4;
             $6_1 = 18;
             $16_1 = 17;
             $11_1 = 1;
             $20_1 = 2;
             $5_1 = 0;
             break block19;
            case 11:
             $10_1 = Math_fround($8_1 * Math_fround(.9200000166893005));
             $7_1 = (Math_imul($15_1, 85) >>> 0) / 100 | 0;
             $8_1 = Math_fround(6.0);
             $9_1 = Math_fround(48.0);
             $18_1 = Math_fround(-18.0);
             $14_1 = Math_fround(4.599999904632568);
             $2_1 = 7;
             $6_1 = 18;
             $16_1 = 23;
             $17_1 = 15;
             $20_1 = 2;
             $13_1 = 1;
             $5_1 = 0;
             $11_1 = 1;
             break block19;
            case 12:
             $7_1 = 122;
             $10_1 = Math_fround(54.0);
             $8_1 = Math_fround(16.0);
             $9_1 = Math_fround(100.0);
             $18_1 = Math_fround(14.0);
             $14_1 = Math_fround(3.200000047683716);
             $19_1 = Math_fround(-9.199999809265137);
             $2_1 = 4;
             $16_1 = 23;
             $17_1 = 15;
             $13_1 = 1;
             $5_1 = 1;
             $11_1 = 1;
             $6_1 = 15;
             block33 : {
              block31 : {
               block29 : {
                block28 : {
                 block27 : {
                  $12_1 = $1_1;
                  $20_1 = $1_1;
                  switch (($1_1 & 255) - 1 | 0) {
                  case 0:
                   break block27;
                  case 1:
                   break block28;
                  case 2:
                   break block29;
                  case 3:
                  case 4:
                   break block30;
                  case 5:
                   break block31;
                  default:
                   break block19;
                  };
                 }
                 $7_1 = 128;
                 $10_1 = Math_fround(56.0);
                 $8_1 = Math_fround(6.0);
                 $9_1 = Math_fround(74.0);
                 $18_1 = Math_fround(26.0);
                 $14_1 = Math_fround(8.0);
                 $19_1 = Math_fround(-5.599999904632568);
                 $2_1 = 11;
                 $6_1 = 20;
                 $17_1 = 16;
                 $12_1 = 0;
                 $13_1 = $20_1;
                 $5_1 = $13_1;
                 $20_1 = 0;
                 $11_1 = $5_1;
                 break block19;
                }
                $7_1 = 78;
                $10_1 = Math_fround(71.0);
                $8_1 = Math_fround(6.0);
                $9_1 = Math_fround(74.0);
                $18_1 = Math_fround(26.0);
                $14_1 = Math_fround(4.0);
                $19_1 = Math_fround(0.0);
                $2_1 = 18;
                $6_1 = 22;
                $16_1 = 24;
                break block32;
               }
               $10_1 = Math_fround(66.0);
               $8_1 = Math_fround(58.0);
               $9_1 = Math_fround(92.0);
               $16_1 = 18;
               $12_1 = 0;
               $1_1 = $3_1 & 65535;
               if ($1_1 >>> 0 >= 10) {
                break block33
               }
               $7_1 = 32;
               $14_1 = Math_fround(1.2000000476837158);
               $19_1 = Math_fround(0.0);
               $2_1 = 5;
               $6_1 = 8;
               break block34;
              }
              $7_1 = 108;
              $10_1 = Math_fround(38.0);
              $8_1 = Math_fround(24.0);
              $9_1 = Math_fround(40.0);
              $18_1 = Math_fround(-14.0);
              $14_1 = Math_fround(4.400000095367432);
              $19_1 = Math_fround(-5.400000095367432);
              $6_1 = 40;
              $20_1 = 2;
              $12_1 = 0;
              $2_1 = 15;
              break block19;
             }
             $5_1 = $1_1 >>> 0 > 15;
             $11_1 = $5_1 ? 4 : 2;
             $6_1 = $5_1 ? 21 : 14;
             $2_1 = $5_1 ? 17 : 11;
             $19_1 = $5_1 ? Math_fround(-6.800000190734863) : Math_fround(0.0);
             $14_1 = $5_1 ? Math_fround(6.400000095367432) : Math_fround(1.2000000476837158);
             $7_1 = $5_1 ? 48 : 32;
             break block35;
            case 18:
             break block18;
            case 0:
             break block8;
            };
           }
           $10_1 = Math_fround($9_1 * Math_fround(1.0499999523162842));
           $8_1 = Math_fround(6.0);
           $9_1 = Math_fround(66.0);
           $18_1 = Math_fround(34.0);
           $14_1 = Math_fround(2.799999952316284);
           $2_1 = 4;
           $6_1 = 8;
           $16_1 = 15;
           $17_1 = 10;
           $11_1 = 1;
           $5_1 = 0;
           break block35;
          }
          $17_1 = 15;
          if (($3_1 & 65535) >>> 0 >= 15) {
           $10_1 = Math_fround($10_1 + Math_fround(8.0));
           $13_1 = 1;
           $7_1 = ($6_1 + 1 & 254) >>> 1 | 0;
           $8_1 = Math_fround(6.0);
           $9_1 = Math_fround(74.0);
           $18_1 = Math_fround(26.0);
           $14_1 = Math_fround(7.0);
           $19_1 = Math_fround(-6.0);
           $2_1 = 16;
           $6_1 = 21;
           $16_1 = 23;
           $11_1 = 2;
           $5_1 = 1;
           break block35;
          }
          $13_1 = 1;
          $7_1 = $6_1 >>> 1 | 0;
          $8_1 = Math_fround(6.0);
          $9_1 = Math_fround(74.0);
          $18_1 = Math_fround(26.0);
          $14_1 = Math_fround(3.5999999046325684);
          $2_1 = 9;
          $6_1 = 13;
          $16_1 = 20;
          break block32;
         }
         HEAP8[$0_1 + 40 | 0] = 2;
         break block21;
        }
        HEAP8[$0_1 + 40 | 0] = 2;
        break block21;
       }
       $7_1 = 2;
       $2_1 = 6;
       $12_1 = 8;
       block36 : {
        block39 : {
         block38 : {
          switch (($1_1 & 255) - 1 | 0) {
          case 1:
           $12_1 = 7;
           $2_1 = 7;
           break block39;
          case 0:
          case 2:
          case 3:
          case 4:
           break block36;
          case 5:
           break block38;
          default:
           break block39;
          };
         }
         $12_1 = 7;
        }
        if (($3_1 & 65535) >>> 0 < 12) {
         break block36
        }
        HEAP8[$4_1 + 37 | 0] = 0;
        HEAP32[$4_1 + 32 >> 2] = 1048604;
        HEAP32[$4_1 + 12 >> 2] = 1123024896;
        HEAP32[$4_1 + 16 >> 2] = -1054867456;
        HEAP32[$4_1 + 4 >> 2] = 1120403456;
        HEAP32[$4_1 + 8 >> 2] = 1114636288;
        HEAP8[$4_1 + 39 | 0] = HEAPU8[1051927];
        $13_1 = $12_1 - 1 & 65535;
        $11_1 = (($3_1 - 12 & 65535) >>> 0) / ($2_1 >>> 0) | 0;
        $5_1 = $13_1 >>> 0 <= $11_1 >>> 0;
        HEAP8[$4_1 + 38 | 0] = $5_1;
        HEAPF32[$4_1 + 24 >> 2] = $5_1 ? Math_fround(-9.0) : Math_fround(0.0);
        HEAPF32[$4_1 + 20 >> 2] = $5_1 ? Math_fround(10.0) : Math_fround(.800000011920929);
        $7_1 = 1;
        $1_1 = $1_1 & 255;
        HEAP32[$4_1 >> 2] = ((($1_1 | 0) == 1 ? 360 : ($1_1 | 0) == 5 ? 310 : 320) >>> 0) / ($12_1 + 1 >>> 0) << $5_1;
        $1_1 = $11_1 >>> 0 > $13_1 >>> 0 ? $13_1 : $11_1;
        HEAP8[$4_1 + 36 | 0] = 1 << $1_1;
        $1_1 = Math_imul($1_1, $2_1) + 12 | 0;
        HEAP16[$4_1 + 28 >> 1] = $1_1;
        HEAP16[$4_1 + 30 >> 1] = ($1_1 + $2_1 | 0) - 2;
       }
       HEAP8[$4_1 + 40 | 0] = $7_1;
       $12_1 = HEAPU8[$4_1 + 40 | 0];
       if (($12_1 | 0) != 2) {
        HEAP16[$4_1 + 44 >> 1] = HEAPU8[$4_1 + 41 | 0] | HEAPU8[$4_1 + 42 | 0] << 8;
        HEAP8[$4_1 + 46 | 0] = HEAPU8[$4_1 + 43 | 0];
        $13_1 = HEAPU8[$4_1 + 39 | 0];
        $5_1 = HEAPU8[$4_1 + 38 | 0];
        $20_1 = HEAPU8[$4_1 + 37 | 0];
        $11_1 = HEAPU8[$4_1 + 36 | 0];
        $17_1 = HEAPU16[$4_1 + 34 >> 1];
        $16_1 = HEAPU16[$4_1 + 32 >> 1];
        $6_1 = HEAPU16[$4_1 + 30 >> 1];
        $2_1 = HEAPU16[$4_1 + 28 >> 1];
        $19_1 = HEAPF32[$4_1 + 24 >> 2];
        $14_1 = HEAPF32[$4_1 + 20 >> 2];
        $18_1 = HEAPF32[$4_1 + 16 >> 2];
        $9_1 = HEAPF32[$4_1 + 12 >> 2];
        $8_1 = HEAPF32[$4_1 + 8 >> 2];
        $10_1 = HEAPF32[$4_1 + 4 >> 2];
        $7_1 = HEAP32[$4_1 >> 2];
        break block19;
       }
       HEAP8[$0_1 + 40 | 0] = 2;
       break block21;
      }
      $20_1 = 0;
      break block19;
     }
     $12_1 = 0;
    }
    $5_1 = 0;
    $20_1 = 0;
    $11_1 = 1;
   }
   $1_1 = $3_1 & 65535;
   if (!($1_1 >>> 0 >= ($2_1 & 65535) >>> 0 & $1_1 >>> 0 <= ($6_1 & 65535) >>> 0)) {
    HEAP8[$0_1 + 40 | 0] = 2;
    break block21;
   }
   HEAP8[$0_1 + 40 | 0] = $12_1;
   HEAP8[$0_1 + 39 | 0] = $13_1;
   HEAP8[$0_1 + 38 | 0] = $5_1;
   HEAP8[$0_1 + 37 | 0] = $20_1;
   HEAP8[$0_1 + 36 | 0] = $11_1;
   HEAP16[$0_1 + 34 >> 1] = $17_1;
   HEAP16[$0_1 + 32 >> 1] = $16_1;
   HEAP16[$0_1 + 30 >> 1] = $6_1;
   HEAP16[$0_1 + 28 >> 1] = $2_1;
   HEAPF32[$0_1 + 24 >> 2] = $19_1;
   HEAPF32[$0_1 + 20 >> 2] = $14_1;
   HEAPF32[$0_1 + 16 >> 2] = $18_1;
   HEAPF32[$0_1 + 12 >> 2] = $9_1;
   HEAPF32[$0_1 + 8 >> 2] = $8_1;
   HEAPF32[$0_1 + 4 >> 2] = $10_1;
   HEAP32[$0_1 >> 2] = $7_1;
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
    $91($1_1, 2, 1051212);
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
    $11($0_1, 1051232, 4);
    break block2;
   }
   $11($0_1, 1051228, 4);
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
         $10_1 = HEAP32[Math_imul($10_1, 12) + 1051236 >> 2]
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
       $91($1_1, 2, 1051156);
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
     HEAP8[$0_1 + 349 | 0] = 5;
     HEAP8[$6_1 + 73 | 0] = $5_1 - 1;
     $1_1 = HEAP32[$6_1 + 16 >> 2] + (($17_1 | 0) / -200 | 0) | 0;
     HEAP32[$6_1 + 16 >> 2] = ($1_1 | 0) <= 1 ? 1 : $1_1;
     $10($0_1, 2, $16_1, $8_1, 14);
     $11($0_1, 1051172, 5);
     break block8;
    }
    HEAP8[$0_1 + 351 | 0] = 5;
    HEAP8[$0_1 + 349 | 0] = 11;
    $10($0_1, 3, $16_1, $8_1, 20);
    $11($0_1, 1051207, 5);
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
     if (!($2_1 | HEAPU8[$0_1 + 345 | 0])) {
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
     $12_1 = HEAPU16[$6_1 + 50 >> 1] <= ($20(HEAPU8[$6_1 + 91 | 0], $11_1) & 65535) >>> 0;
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
      if (!(!HEAPU8[$0_1 + 341 | 0] & HEAPU8[$0_1 + 342 | 0] != 3)) {
       if (!($12_1 | $17_1)) {
        break block24
       }
       $1_1 = $12_1 ? 1 : 4;
       break block25;
      }
      HEAP8[$0_1 + 341 | 0] = 1;
      $1_1 = 6;
     }
     HEAP8[$7_1 + 78 | 0] = 54;
     HEAP8[$7_1 + 77 | 0] = $1_1;
    }
    $1_1 = $19_1 & 1;
    HEAP8[$0_1 + 351 | 0] = $1_1 ? 10 : $4_1 ? 7 : 2;
    HEAP8[$0_1 + 349 | 0] = ($1_1 ? 7 : $4_1 ? 8 : 5) + ($12_1 ? 3 : 0);
    block27 : {
     block26 : {
      if (!$12_1) {
       if ($1_1) {
        break block26
       }
       if (!$4_1) {
        $10($0_1, 0, $16_1, $8_1, 12);
        $1_1 = 1051177;
        break block27;
       }
       $10($0_1, 1, $16_1, $8_1, 16);
       $11($0_1, 1050914, 9);
       break block8;
      }
      $10($0_1, 6, $16_1, $8_1, 18);
      $11($0_1, $1_1 ? 1051186 : $4_1 ? 1050914 : 1051177, 9);
      $11($0_1, 1051195, 7);
      break block8;
     }
     $10($0_1, 5, $16_1, $8_1, 16);
     $1_1 = 1051186;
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
   HEAP8[$0_1 + 351 | 0] = 2;
   HEAP8[$0_1 + 349 | 0] = HEAPU8[$3_1 + 39 | 0] ? 6 : 4;
   $10($0_1, 2, $16_1, $8_1, 12);
   $11($0_1, 1051202, 5);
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
   $114($3_1 + $5_1 | 0, $1_1, $2_1)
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
  $89($0_1, 1051932, 1048576, $4_1 + 16 | 0);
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
   $114(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1)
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
  $89($0_1, 1051932, 1049069, $5_1 + 8 | 0);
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
   $114(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1);
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
  return 0;
 }
 
 function $39($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  if (HEAPU8[1056416] != 1) {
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
      switch (HEAPU8[1056416] - 1 | 0) {
      case 1:
       $87(1050120, 125, 1050184);
       wasm2js_trap();
      case 0:
       HEAP8[1056416] = 2;
       $2_1 = HEAP32[264100];
       if ($2_1) {
        $0_1 = HEAP32[264099];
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
       $4(1056392, 4, 356);
       $4(1056404, 1, 1);
       break;
      default:
       break block5;
      };
     }
     HEAP8[1056416] = 1;
     HEAP32[264103] = $6_1;
     HEAP32[264102] = $3_1;
     HEAP32[264101] = $4_1;
     HEAP32[264100] = $7_1;
     HEAP32[264099] = $5_1;
     HEAP32[264098] = $8_1;
     HEAP32[264097] = $1_1;
     break block6;
    }
    $76(1, 4096);
    wasm2js_trap();
   }
  }
  return 1056388;
 }
 
 function $40($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $89($0_1, 1051932, $1_1, $2_1) | 0;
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
  $9_1 = HEAP32[($8_1 << 2) + 1052148 >> 2];
  $11_1 = (($0_1 & 255) >>> 0) % 7 | 0;
  $13_1 = HEAP32[($11_1 << 2) + 1052148 >> 2];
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
        $0_1 = HEAPU8[1050896] | HEAPU8[1050897] << 8 | (HEAPU8[1050898] << 16 | HEAPU8[1050899] << 24);
        HEAP8[$3_1 + 3 | 0] = $0_1;
        HEAP8[$3_1 + 4 | 0] = $0_1 >>> 8;
        HEAP8[$3_1 + 5 | 0] = $0_1 >>> 16;
        HEAP8[$3_1 + 6 | 0] = $0_1 >>> 24;
        $0_1 = HEAPU8[1050893] | HEAPU8[1050894] << 8 | (HEAPU8[1050895] << 16 | HEAPU8[1050896] << 24);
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
       $115($2_1 + 144 | 0, 0, 44);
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
       $115($2_1 + 244 | 0, 0, 44);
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
   $4_1 = FUNCTION_TABLE[HEAP32[262587]](0) | 0;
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
       $114(($1_1 + $3_1 | 0) - 356 | 0, $2_1, 356);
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
      $114(Math_imul($5_1, 356) + $1_1 | 0, $2_1, 356);
      $0_1 = $5_1 + 1 | 0;
      HEAP32[$4_1 + 12 >> 2] = $0_1;
     }
     HEAP32[$4_1 >> 2] = HEAP32[$4_1 >> 2] + 1;
     break block6;
    }
    $100(1050284);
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
    $0_1 = FUNCTION_TABLE[HEAP32[262587]](0) | 0;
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
     $100(1050204);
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
   $0_1 = FUNCTION_TABLE[HEAP32[262587]](0) | 0;
   if ($0_1) {
    if (HEAPU32[$0_1 >> 2] < 2147483647) {
     break block
    }
    $102(1050220);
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
    $0_1 = FUNCTION_TABLE[HEAP32[262587]](0) | 0;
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
     $100(1050252);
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
    $3_1 = FUNCTION_TABLE[HEAP32[262587]](0) | 0;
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
      $100(1050300);
      wasm2js_trap();
     }
     HEAP32[$2_1 + 8 >> 2] = 1;
     HEAP32[$2_1 + 12 >> 2] = $5_1;
     HEAP32[$2_1 + 24 >> 2] = $2_1 + 12;
     HEAP32[$2_1 + 28 >> 2] = 2;
     HEAP32[$2_1 + 16 >> 2] = $2_1 + 8;
     HEAP32[$2_1 + 20 >> 2] = 2;
     $87(1048797, $2_1 + 16 | 0, 1050316);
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
    $0_1 = $3(1050200, 2);
    break block;
   }
   $4_1 = $2_1 + 4 | 0;
   $3_1 = global$0 - 16 | 0;
   global$0 = $3_1;
   block4 : {
    $0_1 = FUNCTION_TABLE[HEAP32[262587]](0) | 0;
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
      $102(1050236);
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
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = Math_fround(0), $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = Math_fround(0), $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = Math_fround(0), $21_1 = 0, $22_1 = Math_fround(0), $23_1 = 0, $24_1 = 0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28_1 = 0, $29_1 = Math_fround(0), $30_1 = 0, $31_1 = 0, $32_1 = 0, $33_1 = 0, $34_1 = 0, $35_1 = 0, $36_1 = 0, $37_1 = 0, $38_1 = 0, $39_1 = 0, $40_1 = 0, $41_1 = 0, $42_1 = 0, $43_1 = 0, $44_1 = Math_fround(0), $45_1 = 0, $46_1 = 0, $47_1 = 0, $48_1 = 0, $49_1 = 0, $50_1 = Math_fround(0), $51_1 = 0, $52_1 = 0, $53_1 = 0, $54_1 = 0, $55_1 = 0, $56_1 = 0, $57_1 = 0, $58_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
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
   $46_1 = $24_1 + 16 | 0;
   $0_1 = $24_1 + 28 | 0;
   $34_1 = global$0 - 16 | 0;
   global$0 = $34_1;
   block189 : {
    block1 : {
     $32_1 = FUNCTION_TABLE[HEAP32[262587]](0) | 0;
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
         $1_1 = $53(2, 1);
         if (!$1_1) {
          break block3
         }
         HEAP8[$1_1 | 0] = 123;
         HEAP8[$1_1 + 1 | 0] = 125;
         HEAP32[$32_1 >> 2] = HEAP32[$32_1 >> 2] + 1;
         HEAP32[$34_1 + 12 >> 2] = 2;
         HEAP32[$34_1 + 8 >> 2] = $1_1;
         break block4;
        }
        $8_1 = HEAP32[HEAP32[$0_1 + 8 >> 2] >> 2];
        $13_1 = ($8_1 | 0) != -1;
        $11_1 = HEAP32[HEAP32[$0_1 + 12 >> 2] >> 2];
        $9_1 = ($11_1 | 0) != -1;
        $1_1 = global$0 - 416 | 0;
        global$0 = $1_1;
        HEAP32[$3_1 + 44 >> 2] = 0;
        HEAP32[$3_1 + 324 >> 2] = HEAP32[$3_1 + 324 >> 2] + 1;
        $0_1 = HEAPU8[$3_1 + 351 | 0];
        HEAP8[$3_1 + 351 | 0] = $0_1 - (($0_1 | 0) != 0);
        $0_1 = HEAP32[$3_1 + 20 >> 2];
        if ($0_1) {
         $5_1 = Math_imul($0_1, 12);
         $0_1 = HEAP32[$3_1 + 16 >> 2] + 9 | 0;
         while (1) {
          $2_1 = HEAPU8[$0_1 | 0];
          HEAP8[$0_1 | 0] = $2_1 - (($2_1 | 0) != 0);
          $0_1 = $0_1 + 12 | 0;
          $5_1 = $5_1 - 12 | 0;
          if ($5_1) {
           continue
          }
          break;
         };
        }
        $0_1 = 0;
        $4_1 = $3_1 + 12 | 0;
        $6_1 = HEAP32[$4_1 + 8 >> 2];
        if ($6_1) {
         block5 : {
          $15_1 = HEAP32[$4_1 + 4 >> 2];
          $2_1 = $15_1 + 21 | 0;
          while (1) {
           if (!HEAPU8[$2_1 - 12 | 0]) {
            if ($6_1 >>> 0 > $0_1 + 1 >>> 0) {
             $5_1 = $6_1 + ($0_1 ^ -1) | 0;
             while (1) {
              if (HEAPU8[$2_1 | 0]) {
               $6_1 = $15_1 + Math_imul($0_1, 12) | 0;
               $16_1 = $2_1 - 9 | 0;
               HEAP32[$6_1 + 8 >> 2] = HEAP32[$16_1 + 8 >> 2];
               $10_1 = HEAP32[$16_1 + 4 >> 2];
               HEAP32[$6_1 >> 2] = HEAP32[$16_1 >> 2];
               HEAP32[$6_1 + 4 >> 2] = $10_1;
               $0_1 = $0_1 + 1 | 0;
              }
              $2_1 = $2_1 + 12 | 0;
              $5_1 = $5_1 - 1 | 0;
              if ($5_1) {
               continue
              }
              break;
             };
            }
            HEAP32[$4_1 + 8 >> 2] = $0_1;
            break block5;
           }
           $2_1 = $2_1 + 12 | 0;
           $0_1 = $0_1 + 1 | 0;
           if (($6_1 | 0) != ($0_1 | 0)) {
            continue
           }
           break;
          };
         }
        }
        $6_1 = $1_1 + 8 | 0;
        $15_1 = $1_1 + 16 | 4;
        $0_1 = 198;
        while (1) {
         $5_1 = $0_1 + $3_1 | 0;
         $2_1 = HEAPU8[$5_1 | 0];
         HEAP8[$5_1 | 0] = $2_1 - (($2_1 | 0) != 0);
         $0_1 = $0_1 + 100 | 0;
         if (($0_1 | 0) != 398) {
          continue
         }
         break;
        };
        HEAP32[$1_1 + 12 >> 2] = $11_1;
        HEAP32[$1_1 + 8 >> 2] = $9_1;
        HEAP32[$1_1 + 4 >> 2] = $8_1;
        HEAP32[$1_1 >> 2] = $13_1;
        $0_1 = $1_1;
        $5_1 = 1;
        while (1) {
         if (HEAP32[$0_1 >> 2] == 1) {
          $8($3_1, $27_1, HEAP32[$0_1 + 4 >> 2])
         }
         $27_1 = 1;
         $2_1 = $5_1 & 1;
         $5_1 = 0;
         $0_1 = $6_1;
         if ($2_1) {
          continue
         }
         break;
        };
        block188 : {
         block187 : {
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
                    $26_1 = $3_1 + 120 | 0;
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
                  $2_1 = HEAPU8[$3_1 + 348 | 0];
                  if (($2_1 | 0) != 1) {
                   break block11
                  }
                  if (($0_1 & 65535) == ((($2_1 | 0) == 1 ? 111 : 95) | 0)) {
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
                 $16_1 = 1;
                 while (1) {
                  $0_1 = Math_imul($5_1, 100) + $26_1 | 0;
                  block15 : {
                   if (HEAP32[$0_1 + 16 >> 2] <= 0) {
                    break block15
                   }
                   if (HEAPU8[$0_1 + 90 | 0] == 14) {
                    break block15
                   }
                   $2_1 = HEAPU8[$3_1 + 310 | 0] != 14;
                   if (((HEAPU8[$3_1 + 210 | 0] == 14 ? ($2_1 ? 1 : -1) : $2_1 ? -1 : 0) & 255) != ($5_1 & 255)) {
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
                  $5_1 = 1;
                  $0_1 = $16_1 & 1;
                  $16_1 = 0;
                  if ($0_1) {
                   continue
                  }
                  break;
                 };
                 break block14;
                }
                $11($3_1, 1050716, 10);
                $0_1 = HEAPU16[$3_1 + 336 >> 1];
                break block11;
               }
               HEAP8[$3_1 + 352 | 0] = $0_1 - 1;
               break block10;
              }
              HEAP32[$1_1 + 16 >> 2] = 0;
              HEAP32[$1_1 + 20 >> 2] = 0;
              $53_1 = $3_1 + 48 | 0;
              $35_1 = $1_1 + 393 | 0;
              $36_1 = $1_1 + 409 | 0;
              $37_1 = $1_1 + 295 | 0;
              $38_1 = $1_1 + 195 | 0;
              $2_1 = $1_1 + 216 | 0;
              $16_1 = $1_1 + 16 | 0;
              $0_1 = $1_1;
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
                       $4_1 = HEAPU8[$3_1 + 347 | 0];
                       if (($4_1 | 0) != 4) {
                        break block17
                       }
                      }
                      if (HEAPU8[$3_1 + 338 | 0] == 1) {
                       HEAP8[$1_1 + 216 | 0] = HEAPU8[$3_1 + 339 | 0];
                       HEAP8[$1_1 + 116 | 0] = HEAPU8[$3_1 + 340 | 0];
                       $13_1 = HEAPU8[$2_1 | 0];
                       break block18;
                      }
                      $2_1 = 0;
                      if (!$0_1) {
                       break block19
                      }
                      break block20;
                     }
                     $0_1 = 0;
                     block23 : {
                      switch ($4_1 - 1 | 0) {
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
                     $7_1 = HEAPF32[Math_imul($5_1, 100) + $26_1 >> 2];
                     $8_1 = Math_imul($5_1 ^ 1, 100) + $26_1 | 0;
                     $4_1 = 0;
                     $0_1 = HEAP32[$3_1 + 8 >> 2];
                     block25 : {
                      if (!$0_1) {
                       break block25
                      }
                      $2_1 = Math_imul($0_1, 36);
                      $0_1 = HEAP32[$3_1 + 4 >> 2];
                      while (1) {
                       block26 : {
                        if (HEAPU8[$0_1 + 30 | 0] == ($5_1 | 0)) {
                         break block26
                        }
                        if (!(Math_fround(Math_abs(Math_fround(HEAPF32[$0_1 >> 2] - $7_1))) < Math_fround(120.0))) {
                         break block26
                        }
                        $4_1 = 1;
                        break block25;
                       }
                       $0_1 = $0_1 + 36 | 0;
                       $2_1 = $2_1 - 36 | 0;
                       if ($2_1) {
                        continue
                       }
                       break;
                      };
                     }
                     $14_1 = HEAPF32[$8_1 >> 2];
                     $0_1 = HEAPU8[$8_1 + 90 | 0];
                     block27 : {
                      if (!(1 << $0_1 & 34572160 ? $0_1 >>> 0 <= 25 : 0)) {
                       if ($4_1) {
                        break block27
                       }
                       break block28;
                      }
                      if ((Math_fround(Math_abs(Math_fround($14_1 - $7_1))) < Math_fround(170.0) ^ -1) & ($4_1 ^ 1)) {
                       break block28
                      }
                     }
                     $0_1 = (($29($8_1) & 255) != 2 ? 8 : 0) | ($7_1 <= $14_1 ? 1 : 2);
                     break block24;
                    }
                    $2_1 = HEAPU8[(Math_imul($5_1, 100) + $3_1 | 0) + 211 | 0] == 5;
                    break block20;
                   }
                   $0_1 = 0;
                   break block24;
                  }
                  $0_1 = HEAPU8[$3_1 + 346 | 0] + $2_1 | 0;
                  $13_1 = $0_1 >>> 0 >= 8 ? 8 : $0_1;
                 }
                 $19_1 = $5_1 ^ 1;
                 HEAP32[$1_1 + 112 >> 2] = $19_1;
                 $2_1 = Math_imul($5_1, 100) + $26_1 | 0;
                 $17_1 = HEAP32[$2_1 + 44 >> 2];
                 $25_1 = HEAPU8[$2_1 + 97 | 0];
                 $23_1 = HEAP32[$2_1 + 36 >> 2];
                 $21_1 = HEAP32[$2_1 + 40 >> 2];
                 $33_1 = HEAP32[$2_1 + 64 >> 2];
                 $28_1 = HEAP32[$2_1 + 56 >> 2];
                 $18_1 = HEAPU16[$2_1 + 60 >> 1];
                 $47_1 = HEAPU16[$2_1 + 62 >> 1];
                 $48_1 = HEAPU16[$2_1 + 54 >> 1];
                 $11_1 = HEAPU8[$2_1 + 95 | 0] | HEAPU8[$2_1 + 96 | 0] << 8;
                 $0_1 = HEAPU8[$2_1 + 71 | 0] | HEAPU8[$2_1 + 72 | 0] << 8 | (HEAPU8[$2_1 + 73 | 0] << 16 | HEAPU8[$2_1 + 74 | 0] << 24);
                 $4_1 = HEAPU8[$2_1 + 75 | 0] | HEAPU8[$2_1 + 76 | 0] << 8 | (HEAPU8[$2_1 + 77 | 0] << 16 | HEAPU8[$2_1 + 78 | 0] << 24);
                 $30_1 = HEAPU8[$2_1 + 94 | 0];
                 $49_1 = HEAPU8[$2_1 + 93 | 0];
                 $39_1 = HEAPU8[$2_1 + 92 | 0];
                 $41_1 = HEAPU8[$2_1 + 70 | 0];
                 $12_1 = HEAP32[$2_1 + 32 >> 2];
                 $10_1 = HEAPU16[$2_1 + 50 >> 1] | HEAPU16[$2_1 + 52 >> 1] << 16;
                 $31_1 = HEAPU16[$2_1 + 48 >> 1];
                 $9_1 = HEAPU8[$2_1 + 90 | 0];
                 $40_1 = HEAP32[$2_1 + 20 >> 2];
                 $42_1 = HEAP32[$2_1 + 16 >> 2];
                 $45_1 = HEAP32[$2_1 + 24 >> 2];
                 $51_1 = HEAP32[$2_1 + 28 >> 2];
                 $52_1 = HEAPU16[$2_1 + 68 >> 1];
                 $7_1 = HEAPF32[$2_1 >> 2];
                 $20_1 = HEAPF32[$2_1 + 4 >> 2];
                 $14_1 = HEAPF32[$2_1 + 8 >> 2];
                 $22_1 = HEAPF32[$2_1 + 12 >> 2];
                 $43_1 = HEAPU8[$2_1 + 91 | 0];
                 $8_1 = HEAPU8[$2_1 + 82 | 0] | HEAPU8[$2_1 + 83 | 0] << 8 | (HEAPU8[$2_1 + 84 | 0] << 16 | HEAPU8[$2_1 + 85 | 0] << 24);
                 HEAP8[$38_1 + 3 | 0] = $8_1;
                 HEAP8[$38_1 + 4 | 0] = $8_1 >>> 8;
                 HEAP8[$38_1 + 5 | 0] = $8_1 >>> 16;
                 HEAP8[$38_1 + 6 | 0] = $8_1 >>> 24;
                 $8_1 = HEAPU8[$2_1 + 79 | 0] | HEAPU8[$2_1 + 80 | 0] << 8 | (HEAPU8[$2_1 + 81 | 0] << 16 | HEAPU8[$2_1 + 82 | 0] << 24);
                 HEAP8[$38_1 | 0] = $8_1;
                 HEAP8[$38_1 + 1 | 0] = $8_1 >>> 8;
                 HEAP8[$38_1 + 2 | 0] = $8_1 >>> 16;
                 HEAP8[$38_1 + 3 | 0] = $8_1 >>> 24;
                 HEAP8[$1_1 + 207 | 0] = $43_1;
                 HEAPF32[$1_1 + 128 >> 2] = $22_1;
                 HEAPF32[$1_1 + 124 >> 2] = $14_1;
                 HEAPF32[$1_1 + 120 >> 2] = $20_1;
                 HEAPF32[$1_1 + 116 >> 2] = $7_1;
                 HEAP16[$1_1 + 184 >> 1] = $52_1;
                 HEAP32[$1_1 + 140 >> 2] = $45_1;
                 HEAP32[$1_1 + 144 >> 2] = $51_1;
                 HEAP32[$1_1 + 132 >> 2] = $42_1;
                 HEAP32[$1_1 + 136 >> 2] = $40_1;
                 HEAP8[$1_1 + 206 | 0] = $9_1;
                 HEAP16[$1_1 + 164 >> 1] = $31_1;
                 HEAP16[$1_1 + 166 >> 1] = $10_1;
                 HEAP16[$1_1 + 168 >> 1] = $10_1 >>> 16;
                 HEAP32[$1_1 + 148 >> 2] = $12_1;
                 HEAP8[$1_1 + 186 | 0] = $41_1;
                 HEAP8[$1_1 + 208 | 0] = $39_1;
                 HEAP8[$1_1 + 209 | 0] = $49_1;
                 $2_1 = HEAPU16[$2_1 + 86 >> 1] | HEAPU16[$2_1 + 88 >> 1] << 16;
                 HEAP8[$1_1 + 210 | 0] = $30_1;
                 HEAP8[$1_1 + 187 | 0] = $0_1;
                 HEAP8[$1_1 + 188 | 0] = $0_1 >>> 8;
                 HEAP8[$1_1 + 189 | 0] = $0_1 >>> 16;
                 HEAP8[$1_1 + 190 | 0] = $0_1 >>> 24;
                 HEAP8[$1_1 + 191 | 0] = $4_1;
                 HEAP8[$1_1 + 192 | 0] = $4_1 >>> 8;
                 HEAP8[$1_1 + 193 | 0] = $4_1 >>> 16;
                 HEAP8[$1_1 + 194 | 0] = $4_1 >>> 24;
                 HEAP8[$1_1 + 211 | 0] = $11_1;
                 HEAP8[$1_1 + 212 | 0] = $11_1 >>> 8;
                 HEAP16[$1_1 + 170 >> 1] = $48_1;
                 HEAP16[$1_1 + 178 >> 1] = $47_1;
                 HEAP16[$1_1 + 176 >> 1] = $18_1;
                 HEAP32[$1_1 + 172 >> 2] = $28_1;
                 HEAP32[$1_1 + 180 >> 2] = $33_1;
                 HEAP32[$1_1 + 152 >> 2] = $23_1;
                 HEAP32[$1_1 + 156 >> 2] = $21_1;
                 HEAP8[$1_1 + 213 | 0] = $25_1;
                 HEAP32[$1_1 + 160 >> 2] = $17_1;
                 HEAP16[$1_1 + 202 >> 1] = $2_1;
                 HEAP16[$1_1 + 204 >> 1] = $2_1 >>> 16;
                 $0_1 = Math_imul($19_1, 100) + $26_1 | 0;
                 $21_1 = HEAP32[$0_1 + 40 >> 2];
                 $28_1 = HEAP32[$0_1 + 44 >> 2];
                 $2_1 = HEAPU8[$0_1 + 75 | 0] | HEAPU8[$0_1 + 76 | 0] << 8 | (HEAPU8[$0_1 + 77 | 0] << 16 | HEAPU8[$0_1 + 78 | 0] << 24);
                 $41_1 = HEAPU16[$0_1 + 66 >> 1];
                 $31_1 = HEAP32[$0_1 + 36 >> 2];
                 $8_1 = HEAPU16[$0_1 + 58 >> 1] | HEAPU16[$0_1 + 60 >> 1] << 16;
                 $11_1 = HEAPU16[$0_1 + 62 >> 1] | HEAPU16[$0_1 + 64 >> 1] << 16;
                 $40_1 = HEAPU16[$0_1 + 56 >> 1];
                 $19_1 = HEAPU8[$0_1 + 73 | 0] | HEAPU8[$0_1 + 74 | 0] << 8;
                 $42_1 = HEAPU8[$0_1 + 72 | 0];
                 $17_1 = HEAPU16[$0_1 + 94 >> 1] | HEAPU16[$0_1 + 96 >> 1] << 16;
                 $47_1 = HEAPU16[$0_1 + 54 >> 1];
                 $23_1 = HEAP32[$0_1 + 32 >> 2];
                 $45_1 = HEAPU16[$0_1 + 70 >> 1];
                 $51_1 = HEAPU8[$0_1 + 92 | 0];
                 $48_1 = HEAPU8[$0_1 + 93 | 0];
                 $49_1 = HEAPU16[$0_1 + 52 >> 1];
                 $25_1 = HEAPU16[$0_1 + 50 >> 1];
                 $52_1 = HEAPU16[$0_1 + 48 >> 1];
                 $10_1 = HEAPU8[$0_1 + 90 | 0];
                 $54_1 = HEAP32[$0_1 + 20 >> 2];
                 $55_1 = HEAP32[$0_1 + 16 >> 2];
                 $56_1 = HEAP32[$0_1 + 24 >> 2];
                 $57_1 = HEAP32[$0_1 + 28 >> 2];
                 $58_1 = HEAPU16[$0_1 + 68 >> 1];
                 $29_1 = HEAPF32[$0_1 >> 2];
                 $50_1 = HEAPF32[$0_1 + 4 >> 2];
                 $44_1 = HEAPF32[$0_1 + 8 >> 2];
                 $14_1 = HEAPF32[$0_1 + 12 >> 2];
                 $33_1 = HEAPU8[$0_1 + 91 | 0];
                 $4_1 = HEAPU8[$0_1 + 82 | 0] | HEAPU8[$0_1 + 83 | 0] << 8 | (HEAPU8[$0_1 + 84 | 0] << 16 | HEAPU8[$0_1 + 85 | 0] << 24);
                 HEAP8[$37_1 + 3 | 0] = $4_1;
                 HEAP8[$37_1 + 4 | 0] = $4_1 >>> 8;
                 HEAP8[$37_1 + 5 | 0] = $4_1 >>> 16;
                 HEAP8[$37_1 + 6 | 0] = $4_1 >>> 24;
                 $4_1 = HEAPU8[$0_1 + 79 | 0] | HEAPU8[$0_1 + 80 | 0] << 8 | (HEAPU8[$0_1 + 81 | 0] << 16 | HEAPU8[$0_1 + 82 | 0] << 24);
                 HEAP8[$37_1 | 0] = $4_1;
                 HEAP8[$37_1 + 1 | 0] = $4_1 >>> 8;
                 HEAP8[$37_1 + 2 | 0] = $4_1 >>> 16;
                 HEAP8[$37_1 + 3 | 0] = $4_1 >>> 24;
                 HEAP8[$1_1 + 307 | 0] = $33_1;
                 HEAPF32[$1_1 + 228 >> 2] = $14_1;
                 HEAPF32[$1_1 + 224 >> 2] = $44_1;
                 HEAPF32[$1_1 + 220 >> 2] = $50_1;
                 HEAPF32[$1_1 + 216 >> 2] = $29_1;
                 HEAP16[$1_1 + 284 >> 1] = $58_1;
                 HEAP32[$1_1 + 240 >> 2] = $56_1;
                 HEAP32[$1_1 + 244 >> 2] = $57_1;
                 HEAP32[$1_1 + 232 >> 2] = $55_1;
                 HEAP32[$1_1 + 236 >> 2] = $54_1;
                 HEAP8[$1_1 + 306 | 0] = $10_1;
                 HEAP16[$1_1 + 264 >> 1] = $52_1;
                 HEAP16[$1_1 + 266 >> 1] = $25_1;
                 HEAP16[$1_1 + 268 >> 1] = $49_1;
                 $0_1 = HEAPU16[$0_1 + 86 >> 1] | HEAPU16[$0_1 + 88 >> 1] << 16;
                 HEAP8[$1_1 + 309 | 0] = $48_1;
                 HEAP8[$1_1 + 308 | 0] = $51_1;
                 HEAP16[$1_1 + 286 >> 1] = $45_1;
                 HEAP32[$1_1 + 248 >> 2] = $23_1;
                 HEAP16[$1_1 + 270 >> 1] = $47_1;
                 HEAP16[$1_1 + 310 >> 1] = $17_1;
                 HEAP16[$1_1 + 312 >> 1] = $17_1 >>> 16;
                 HEAP8[$1_1 + 288 | 0] = $42_1;
                 HEAP8[$1_1 + 289 | 0] = $19_1;
                 HEAP8[$1_1 + 290 | 0] = $19_1 >>> 8;
                 HEAP16[$1_1 + 272 >> 1] = $40_1;
                 HEAP16[$1_1 + 274 >> 1] = $8_1;
                 HEAP16[$1_1 + 276 >> 1] = $8_1 >>> 16;
                 HEAP16[$1_1 + 278 >> 1] = $11_1;
                 HEAP16[$1_1 + 280 >> 1] = $11_1 >>> 16;
                 HEAP32[$1_1 + 252 >> 2] = $31_1;
                 HEAP16[$1_1 + 282 >> 1] = $41_1;
                 HEAP8[$1_1 + 291 | 0] = $2_1;
                 HEAP8[$1_1 + 292 | 0] = $2_1 >>> 8;
                 HEAP8[$1_1 + 293 | 0] = $2_1 >>> 16;
                 HEAP8[$1_1 + 294 | 0] = $2_1 >>> 24;
                 HEAP32[$1_1 + 256 >> 2] = $21_1;
                 HEAP32[$1_1 + 260 >> 2] = $28_1;
                 HEAP16[$1_1 + 302 >> 1] = $0_1;
                 HEAP16[$1_1 + 304 >> 1] = $0_1 >>> 16;
                 $19_1 = $53_1 + Math_imul($5_1, 36) | 0;
                 $114($1_1 + 316 | 0, $19_1, 36);
                 $0_1 = HEAP32[$3_1 + 332 >> 2];
                 $0_1 = $0_1 << 13 ^ $0_1;
                 $0_1 = $0_1 >>> 17 ^ $0_1;
                 $0_1 = $0_1 << 5 ^ $0_1;
                 $2_1 = $0_1 << 13 ^ $0_1;
                 $2_1 = $2_1 >>> 17 ^ $2_1;
                 $2_1 = $2_1 << 5 ^ $2_1;
                 HEAP32[$3_1 + 332 >> 2] = $2_1;
                 $28_1 = HEAPU16[$1_1 + 344 >> 1];
                 HEAP16[$1_1 + 344 >> 1] = $28_1 - (($28_1 | 0) != 0);
                 $4_1 = HEAPU16[$1_1 + 348 >> 1];
                 $21_1 = $4_1 - (($4_1 | 0) != 0) | 0;
                 HEAP16[$1_1 + 348 >> 1] = $21_1;
                 $4_1 = HEAPU16[$1_1 + 346 >> 1];
                 $4_1 = $4_1 - (($4_1 | 0) != 0) | 0;
                 HEAP16[$1_1 + 346 >> 1] = $4_1;
                 $11_1 = ($2_1 >>> 8 >>> 0) % 100 | 0;
                 $17_1 = ($0_1 >>> 8 >>> 0) % 100 | 0;
                 block51 : {
                  block30 : {
                   block48 : {
                    block56 : {
                     block55 : {
                      block54 : {
                       block53 : {
                        block52 : {
                         block31 : {
                          block29 : {
                           if (($9_1 | 0) != 21) {
                            $7_1 = Math_fround($29_1 - $7_1);
                            $2_1 = $7_1 >= Math_fround(0.0);
                            $8_1 = $2_1 ? 1 : 2;
                            if ($9_1 >>> 0 >= 4) {
                             if (($9_1 | 0) == 5) {
                              break block29
                             }
                             $0_1 = 0;
                             if (!($39_1 & 1)) {
                              break block30
                             }
                             if (($12_1 | 0) == HEAP32[$1_1 + 340 >> 2]) {
                              break block30
                             }
                             HEAP32[$1_1 + 340 >> 2] = $12_1;
                             if ($13_1 >>> 0 > 8) {
                              break block31
                             }
                             if ($17_1 >>> 0 >= HEAPU32[($13_1 << 2) + 1050352 >> 2]) {
                              break block30
                             }
                             $0_1 = $1_1 + 116 | 0;
                             $2_1 = HEAPU8[$0_1 + 93 | 0];
                             block44 : {
                              block45 : {
                               block46 : {
                                block32 : {
                                 block38 : {
                                  block35 : {
                                   block37 : {
                                    block36 : {
                                     if (HEAP32[$0_1 + 24 >> 2] <= 99) {
                                      block33 : {
                                       block34 : {
                                        $4_1 = HEAPU8[$0_1 + 90 | 0];
                                        switch ($4_1 - 7 | 0) {
                                        case 0:
                                         break block32;
                                        case 1:
                                         break block33;
                                        default:
                                         break block34;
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
                                      if (HEAPU16[$0_1 + 62 >> 1]) {
                                       break block36
                                      }
                                      if (!(($2_1 | $11_1 >>> 0 < 40) & 1)) {
                                       break block36
                                      }
                                      break block38;
                                     }
                                     block42 : {
                                      block41 : {
                                       block43 : {
                                        block39 : {
                                         if (!($2_1 & 1)) {
                                          block40 : {
                                           $2_1 = HEAPU8[$0_1 + 90 | 0];
                                           switch ($2_1 - 7 | 0) {
                                           case 0:
                                            break block32;
                                           case 1:
                                            break block39;
                                           default:
                                            break block40;
                                           };
                                          }
                                          switch ($2_1 - 15 | 0) {
                                          case 0:
                                           break block35;
                                          case 2:
                                           break block37;
                                          default:
                                           break block36;
                                          };
                                         }
                                         $2_1 = HEAPU8[$0_1 + 90 | 0];
                                         if (($2_1 | 0) != 15 & $11_1 >>> 0 < ($13_1 << 3) + 25 >>> 0) {
                                          break block41
                                         }
                                         switch ($2_1 - 7 | 0) {
                                         case 0:
                                          break block32;
                                         case 1:
                                          break block42;
                                         default:
                                          break block43;
                                         };
                                        }
                                        if (HEAPU16[$0_1 + 62 >> 1]) {
                                         break block36
                                        }
                                        if ($11_1 >>> 0 < 40) {
                                         break block38
                                        }
                                        break block36;
                                       }
                                       switch ($2_1 - 15 | 0) {
                                       case 0:
                                        break block35;
                                       case 2:
                                        break block37;
                                       default:
                                        break block36;
                                       };
                                      }
                                      $0_1 = HEAPU8[$0_1 + 69 | 0] > 1 ? 264 : 256;
                                      break block44;
                                     }
                                     if (!HEAPU16[$0_1 + 62 >> 1]) {
                                      break block38
                                     }
                                    }
                                    $0_1 = 0;
                                    break block44;
                                   }
                                   $0_1 = 32;
                                   break block44;
                                  }
                                  if ($11_1 >>> 0 > 44) {
                                   break block45
                                  }
                                  if (HEAPU8[$0_1 + 71 | 0] < 2) {
                                   break block46
                                  }
                                  break block45;
                                 }
                                 $0_1 = HEAPU8[$0_1 + 91 | 0] >= 4 ? 64 : ($11_1 >>> 0) % 5 >>> 0 < 2 ? 72 : 64;
                                 break block44;
                                }
                                if ($11_1 >>> 0 > 44) {
                                 break block45
                                }
                                if (HEAPU8[$0_1 + 71 | 0] >= 2) {
                                 break block45
                                }
                               }
                               $0_1 = ($11_1 >>> 0) % 3 | 0 ? 16 : 24;
                               break block44;
                              }
                              $0_1 = $11_1 >>> 0 < 85 ? 32 : $13_1 >>> 0 < 2 ? 32 : 40;
                             }
                             break block30;
                            }
                            $7_1 = Math_fround(Math_abs($7_1));
                            $39_1 = $43_1 << 2;
                            $29_1 = HEAPF32[$39_1 + 1052092 >> 2];
                            block49 : {
                             block47 : {
                              if (($9_1 | 0) != 3) {
                               if ($7_1 < Math_fround(150.0)) {
                                break block47
                               }
                               if ((!($7_1 < Math_fround(260.0)) | ($10_1 | 0) != 10) & ($10_1 | 0) != 25) {
                                break block48
                               }
                               break block49;
                              }
                              $0_1 = 0;
                              block50 : {
                               if (!($22_1 > Math_fround(1.0))) {
                                break block50
                               }
                               if (!(HEAP8[$1_1 + 351 | 0] & 1)) {
                                break block50
                               }
                               if ($30_1 & 1) {
                                break block50
                               }
                               if (!($20_1 > Math_fround(204.0))) {
                                break block50
                               }
                               if (!(Math_fround($29_1 + Math_fround(24.0)) > $7_1)) {
                                break block50
                               }
                               HEAP8[$1_1 + 351 | 0] = 0;
                               $0_1 = $17_1 >>> 0 < 65 ? 32 : 16;
                              }
                              $114($19_1, $1_1 + 316 | 0, 36);
                              break block51;
                             }
                             if ($10_1 >>> 0 > 25) {
                              break block48
                             }
                             if (!(1 << $10_1 & 34572160)) {
                              break block48
                             }
                            }
                            if (HEAP32[$1_1 + 324 >> 2] == ($23_1 | 0)) {
                             break block48
                            }
                            if ($13_1 >>> 0 > 8) {
                             break block52
                            }
                            if (HEAPU16[($13_1 << 1) + 1050404 >> 1] >>> 1 >>> 0 > $25_1 >>> 0) {
                             break block48
                            }
                            HEAP32[$1_1 + 324 >> 2] = $23_1;
                            $0_1 = $20($33_1, $10_1) & 65535;
                            if ($0_1 >>> 0 <= $25_1 >>> 0) {
                             break block48
                            }
                            $9_1 = $0_1 - $25_1 | 0;
                            $0_1 = $0_1 >>> 0 >= $9_1 >>> 0 ? $9_1 : 0;
                            $9_1 = $13_1 << 2;
                            $12_1 = HEAP32[$9_1 + 1050440 >> 2];
                            if ($12_1 >>> 0 > $17_1 >>> 0) {
                             break block53
                            }
                            if (($0_1 & 65535) >>> 0 >= 12) {
                             break block48
                            }
                            if ($18_1) {
                             break block48
                            }
                            if ($17_1 >>> 0 >= $12_1 + HEAP32[$9_1 + 1050476 >> 2] >>> 0) {
                             break block48
                            }
                            $114($19_1, $1_1 + 316 | 0, 36);
                            $0_1 = 128;
                            break block51;
                           }
                           if (($25_1 | 0) == 6) {
                            break block54
                           }
                           break block55;
                          }
                          $0_1 = $21_1 & 65535;
                          HEAP16[$1_1 + 348 >> 1] = $0_1 >>> 0 <= 8 ? 8 : $0_1;
                          $0_1 = $8_1 | HEAPU8[$1_1 + 350 | 0] << 3 & 8;
                          break block30;
                         }
                         $91($13_1, 9, 1050388);
                         wasm2js_trap();
                        }
                        $91($13_1, 9, 1050424);
                        wasm2js_trap();
                       }
                       $21_1 = $0_1 + 6 | 0;
                       HEAP16[$1_1 + 348 >> 1] = $21_1;
                       (wasm2js_i32$0 = $1_1, wasm2js_i32$1 = ($29($1_1 + 216 | 0) & 255) != 2 ^ $11_1 >>> 0 >= Math_imul($13_1, 6) + 45 >>> 0), HEAP8[wasm2js_i32$0 + 350 | 0] = wasm2js_i32$1;
                       break block48;
                      }
                      if ($13_1 >>> 0 <= 8) {
                       $0_1 = 32;
                       if ($17_1 >>> 0 >= HEAP32[($13_1 << 2) + 1050440 >> 2] >>> 1 >>> 0) {
                        break block55
                       }
                       break block56;
                      }
                      $91($13_1, 9, 1050632);
                      wasm2js_trap();
                     }
                     $0_1 = 0;
                    }
                    $114($19_1, $1_1 + 316 | 0, 36);
                    break block51;
                   }
                   $2_1 = $2_1 ? 2 : 1;
                   $0_1 = HEAP32[$3_1 + 4 >> 2];
                   HEAP32[$1_1 + 368 >> 2] = $0_1;
                   HEAP32[$1_1 + 372 >> 2] = $0_1 + Math_imul(HEAP32[$3_1 + 8 >> 2], 36);
                   HEAP32[$1_1 + 380 >> 2] = $1_1 + 116;
                   HEAP32[$1_1 + 376 >> 2] = $1_1 + 112;
                   $9_1 = $1_1 + 400 | 0;
                   block59 : {
                    block58 : {
                     $12_1 = $1_1 + 368 | 0;
                     $0_1 = HEAP32[$12_1 >> 2];
                     $18_1 = HEAP32[$12_1 + 4 >> 2];
                     if (($0_1 | 0) != ($18_1 | 0)) {
                      $30_1 = HEAP32[$12_1 + 12 >> 2];
                      $41_1 = HEAP32[HEAP32[$12_1 + 8 >> 2] >> 2];
                      while (1) {
                       block57 : {
                        if (($41_1 | 0) != HEAPU8[$0_1 + 30 | 0]) {
                         break block57
                        }
                        if (!HEAPU8[$0_1 + 32 | 0]) {
                         break block57
                        }
                        $20_1 = Math_fround(Math_abs(Math_fround(HEAPF32[$0_1 >> 2] - HEAPF32[$30_1 >> 2])));
                        $22_1 = Math_fround(Math_abs(HEAPF32[$0_1 + 8 >> 2]));
                        $31_1 = HEAPU8[$0_1 + 31 | 0];
                        $31_1 = $31_1 >>> 0 > 10 | 159 >>> $31_1;
                        if ($20_1 < ($31_1 & 1 ? Math_fround(Math_fround($22_1 * Math_fround(15.0)) + Math_fround(20.0)) : Math_fround(46.0))) {
                         break block58
                        }
                       }
                       $0_1 = $0_1 + 36 | 0;
                       if (($18_1 | 0) != ($0_1 | 0)) {
                        continue
                       }
                       break;
                      };
                      HEAP32[$12_1 >> 2] = $0_1;
                     }
                     HEAP8[$9_1 + 8 | 0] = 2;
                     break block59;
                    }
                    HEAPF32[$9_1 + 12 >> 2] = $22_1;
                    HEAP32[$12_1 >> 2] = $0_1 + 36;
                    HEAP8[$9_1 + 8 | 0] = $31_1 & 1;
                    $0_1 = $0_1 + 26 | 0;
                    $0_1 = HEAPU16[$0_1 >> 1] | HEAPU16[$0_1 + 2 >> 1] << 16;
                    HEAPF32[$9_1 >> 2] = $20_1;
                    HEAP32[$9_1 + 4 >> 2] = $0_1;
                   }
                   block65 : {
                    block64 : {
                     block60 : {
                      $9_1 = HEAPU8[$1_1 + 408 | 0];
                      if (($9_1 | 0) == 2) {
                       break block60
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
                      HEAP8[$1_1 + 392 | 0] = $9_1;
                      $0_1 = HEAP32[$1_1 + 404 >> 2];
                      HEAP32[$1_1 + 384 >> 2] = HEAP32[$1_1 + 400 >> 2];
                      HEAP32[$1_1 + 388 >> 2] = $0_1;
                      $0_1 = $1_1 + 384 | 0;
                      $9_1 = HEAP32[$12_1 >> 2];
                      $18_1 = HEAP32[$12_1 + 4 >> 2];
                      if (($9_1 | 0) != ($18_1 | 0)) {
                       $30_1 = ($18_1 - $9_1 >>> 0) / 36 | 0;
                       $18_1 = global$0 - 32 | 0;
                       $41_1 = $18_1 + 16 | 0;
                       $22_1 = HEAPF32[HEAP32[$12_1 + 12 >> 2] >> 2];
                       $31_1 = HEAP32[HEAP32[$12_1 + 8 >> 2] >> 2];
                       while (1) {
                        block61 : {
                         if (($31_1 | 0) != HEAPU8[$9_1 + 30 | 0]) {
                          break block61
                         }
                         if (!HEAPU8[$9_1 + 32 | 0]) {
                          break block61
                         }
                         $20_1 = Math_fround(Math_abs(Math_fround(HEAPF32[$9_1 >> 2] - $22_1)));
                         $44_1 = Math_fround(Math_abs(HEAPF32[$9_1 + 8 >> 2]));
                         $12_1 = HEAPU8[$9_1 + 31 | 0];
                         $40_1 = ($12_1 >>> 0 > 10 | 159 >>> $12_1) & 1;
                         if (!($20_1 < ($40_1 ? Math_fround(Math_fround($44_1 * Math_fround(15.0)) + Math_fround(20.0)) : Math_fround(46.0)))) {
                          break block61
                         }
                         $12_1 = $9_1 + 26 | 0;
                         HEAP32[$18_1 + 20 >> 2] = HEAPU16[$12_1 >> 1] | HEAPU16[$12_1 + 2 >> 1] << 16;
                         $12_1 = HEAP32[$0_1 + 12 >> 2];
                         HEAP32[$18_1 + 8 >> 2] = HEAP32[$0_1 + 8 >> 2];
                         HEAP32[$18_1 + 12 >> 2] = $12_1;
                         $42_1 = HEAP32[$0_1 + 4 >> 2];
                         $12_1 = HEAP32[$0_1 >> 2];
                         HEAP32[$18_1 >> 2] = $12_1;
                         HEAP32[$18_1 + 4 >> 2] = $42_1;
                         HEAPF32[$18_1 + 16 >> 2] = $20_1;
                         $12_1 = ((wasm2js_scratch_store_f32($20_1), wasm2js_scratch_load_i32(2)) | 0) < ($12_1 ^ $12_1 >> 31 >>> 1) ? $41_1 : $18_1;
                         $42_1 = HEAP32[$12_1 >> 2];
                         $45_1 = HEAP32[$12_1 + 4 >> 2];
                         HEAP32[$0_1 >> 2] = $42_1;
                         HEAP32[$0_1 + 4 >> 2] = $45_1;
                         HEAPF32[$18_1 + 28 >> 2] = $44_1;
                         HEAP8[$18_1 + 24 | 0] = $40_1;
                         $40_1 = HEAP32[$12_1 + 12 >> 2];
                         HEAP32[$0_1 + 8 >> 2] = HEAP32[$12_1 + 8 >> 2];
                         HEAP32[$0_1 + 12 >> 2] = $40_1;
                        }
                        $9_1 = $9_1 + 36 | 0;
                        $30_1 = $30_1 - 1 | 0;
                        if ($30_1) {
                         continue
                        }
                        break;
                       };
                      }
                      $12_1 = HEAP32[$0_1 + 12 >> 2];
                      $9_1 = $1_1 + 352 | 0;
                      HEAP32[$9_1 + 8 >> 2] = HEAP32[$0_1 + 8 >> 2];
                      HEAP32[$9_1 + 12 >> 2] = $12_1;
                      $12_1 = HEAP32[$0_1 + 4 >> 2];
                      HEAP32[$9_1 >> 2] = HEAP32[$0_1 >> 2];
                      HEAP32[$9_1 + 4 >> 2] = $12_1;
                      $0_1 = HEAPU8[$1_1 + 360 | 0];
                      if (($0_1 | 0) == 2) {
                       break block60
                      }
                      $9_1 = HEAP32[$3_1 + 324 >> 2] - HEAPU16[$1_1 + 356 >> 1] | 0;
                      if (($9_1 | 0) == HEAP32[$1_1 + 336 >> 2]) {
                       break block60
                      }
                      $12_1 = HEAPU16[$1_1 + 358 >> 1];
                      HEAP32[$1_1 + 336 >> 2] = $9_1;
                      block63 : {
                       if ($13_1 >>> 0 <= 8) {
                        block62 : {
                         $9_1 = $13_1 << 2;
                         $18_1 = HEAP32[$9_1 + 1050440 >> 2];
                         if ($18_1 >>> 0 > $17_1 >>> 0) {
                          if ($0_1 & 1) {
                           break block62
                          }
                          if ($12_1 >>> 0 <= 6) {
                           break block63
                          }
                          $4_1 = 14;
                          HEAP16[$1_1 + 346 >> 1] = 14;
                          HEAP32[$1_1 + 320 >> 2] = $11_1 >>> 0 < 50 ? $8_1 : $2_1;
                          break block60;
                         }
                         if ($17_1 >>> 0 >= $18_1 + HEAP32[$9_1 + 1050476 >> 2] >>> 0) {
                          break block60
                         }
                         if (HEAPU16[$1_1 + 176 >> 1]) {
                          break block60
                         }
                         $114($19_1, $1_1 + 316 | 0, 36);
                         $0_1 = 128;
                         break block51;
                        }
                        if (!($7_1 > Math_fround(190.0))) {
                         break block63
                        }
                        if ($11_1 >>> 0 >= HEAPU32[$39_1 + 1052120 >> 2]) {
                         break block63
                        }
                        $114($19_1, $1_1 + 316 | 0, 36);
                        $0_1 = $2_1 | 4;
                        break block51;
                       }
                       $91($13_1, 9, 1050512);
                       wasm2js_trap();
                      }
                      HEAP16[$1_1 + 348 >> 1] = 18;
                      $2_1 = ($11_1 ^ -1) & 1;
                      HEAP8[$1_1 + 350 | 0] = $2_1;
                      break block64;
                     }
                     if (!($21_1 & 65535)) {
                      break block65
                     }
                     $2_1 = HEAPU8[$1_1 + 350 | 0];
                    }
                    $114($19_1, $1_1 + 316 | 0, 36);
                    $0_1 = $8_1 | $2_1 << 3 & 248;
                    break block51;
                   }
                   block75 : {
                    block76 : {
                     block67 : {
                      block74 : {
                       block72 : {
                        block73 : {
                         block69 : {
                          block66 : {
                           if ($50_1 >= Math_fround(295.5) & $14_1 >= Math_fround(0.0)) {
                            break block66
                           }
                           if (!($7_1 < Math_fround(120.0))) {
                            break block66
                           }
                           if (!($14_1 > Math_fround(-3.0))) {
                            break block66
                           }
                           if (HEAP32[$1_1 + 328 >> 2] == ($23_1 | 0)) {
                            break block66
                           }
                           if ($10_1 - 11 >>> 0 < 2) {
                            break block67
                           }
                           block68 : {
                            switch ($10_1 - 21 | 0) {
                            case 0:
                             break block67;
                            case 2:
                             break block69;
                            default:
                             break block68;
                            };
                           }
                           HEAP32[$1_1 + 328 >> 2] = $23_1;
                           if ($13_1 >>> 0 <= 8) {
                            if ($17_1 >>> 0 >= HEAPU32[($13_1 << 2) + 1050528 >> 2]) {
                             break block66
                            }
                            block71 : {
                             block70 : {
                              switch ($43_1 | 0) {
                              case 0:
                              case 3:
                               break block70;
                              default:
                               break block71;
                              };
                             }
                             if (HEAPU16[$1_1 + 178 >> 1]) {
                              break block71
                             }
                             $114($19_1, $1_1 + 316 | 0, 36);
                             $0_1 = 72;
                             break block51;
                            }
                            if ($11_1 >>> 0 >= 35) {
                             HEAP8[$1_1 + 350 | 0] = 0;
                             HEAP16[$1_1 + 348 >> 1] = 20;
                             break block66;
                            }
                            $114($19_1, $1_1 + 316 | 0, 36);
                            $0_1 = 32;
                            break block51;
                           }
                           $91($13_1, 9, 1050564);
                           wasm2js_trap();
                          }
                          if ($10_1 >>> 0 > 25) {
                           break block67
                          }
                          if (1 << $10_1 & 34572160) {
                           break block72
                          }
                          if (($10_1 | 0) == 20) {
                           break block73
                          }
                          if (($10_1 | 0) != 23) {
                           break block67
                          }
                         }
                         if ($47_1 >>> 0 <= 6) {
                          break block67
                         }
                         break block74;
                        }
                        if ($25_1 >>> 0 < 7) {
                         break block67
                        }
                        if (!($48_1 & 1)) {
                         break block74
                        }
                        break block67;
                       }
                       $0_1 = $20($33_1, $10_1);
                       if ($49_1 >>> 0 <= ($25_1 + 8 & 65535) >>> 0) {
                        break block67
                       }
                       if (($0_1 & 65535) >>> 0 >= $25_1 >>> 0) {
                        break block67
                       }
                      }
                      if (!(Math_fround($29_1 + Math_fround(26.0)) > $7_1)) {
                       break block67
                      }
                      if (HEAP32[$1_1 + 332 >> 2] == ($23_1 | 0)) {
                       break block67
                      }
                      HEAP32[$1_1 + 332 >> 2] = $23_1;
                      if ($13_1 >>> 0 > 8) {
                       break block75
                      }
                      if ($17_1 >>> 0 >= HEAPU32[($13_1 << 2) + 1050580 >> 2]) {
                       break block67
                      }
                      $114($19_1, $1_1 + 316 | 0, 36);
                      if (HEAP32[$1_1 + 140 >> 2] > 99) {
                       if ($11_1 >>> 0 < Math_imul($13_1, 6) + 40 >>> 0) {
                        break block76
                       }
                      }
                      $0_1 = $11_1 >>> 0 < 60 ? 32 : 16;
                      break block51;
                     }
                     block79 : {
                      block78 : {
                       block77 : {
                        if ($28_1 >>> 0 > 1) {
                         break block77
                        }
                        if (!($7_1 > Math_fround(70.0))) {
                         break block77
                        }
                        if ($4_1 & 65535) {
                         break block78
                        }
                       }
                       if ($28_1 >>> 0 >= 2) {
                        break block79
                       }
                       $11_1 = $1_1 + 316 | 0;
                       $18_1 = $1_1 + 216 | 0;
                       $25_1 = 0;
                       $43_1 = 0;
                       $14_1 = Math_fround(90.0);
                       $4_1 = 62;
                       $0_1 = 22;
                       $12_1 = 14;
                       $23_1 = $1_1 + 116 | 0;
                       $33_1 = HEAPU8[$23_1 + 91 | 0];
                       $9_1 = $33_1;
                       block86 : {
                        block85 : {
                         switch ($9_1 - 1 | 0) {
                         case 0:
                          $9_1 = 0;
                          $14_1 = Math_fround(85.0);
                          $4_1 = 58;
                          $0_1 = 10;
                          $12_1 = 26;
                          break block86;
                         case 1:
                          $25_1 = 1;
                          $14_1 = Math_fround(85.0);
                          $4_1 = 44;
                          $9_1 = 34;
                          $0_1 = 18;
                          $12_1 = 10;
                          break block86;
                         case 2:
                          $43_1 = 1;
                          $9_1 = 0;
                          $14_1 = Math_fround(100.0);
                          $4_1 = 48;
                          $0_1 = 14;
                          $12_1 = 10;
                          break block86;
                         case 3:
                          $25_1 = 1;
                          $14_1 = Math_fround(82.0);
                          $4_1 = 26;
                          $9_1 = 52;
                          $0_1 = 10;
                          $12_1 = 8;
                          $43_1 = 1;
                          break block86;
                         case 4:
                          $25_1 = 1;
                          $14_1 = Math_fround(87.0);
                          $4_1 = 46;
                          $9_1 = 36;
                          $0_1 = 14;
                          $12_1 = 16;
                          break block86;
                         case 5:
                          break block85;
                         default:
                          break block86;
                         };
                        }
                        $25_1 = 1;
                        $14_1 = Math_fround(84.0);
                        $4_1 = 48;
                        $9_1 = 34;
                        $0_1 = 20;
                        $12_1 = 12;
                       }
                       block90 : {
                        block87 : {
                         block88 : {
                          if ($13_1 >>> 0 < 9) {
                           HEAP32[$11_1 + 4 >> 2] = 0;
                           $10_1 = HEAP32[$3_1 + 332 >> 2];
                           $10_1 = $10_1 << 13 ^ $10_1;
                           $10_1 = $10_1 >>> 17 ^ $10_1;
                           $17_1 = $10_1 << 5 ^ $10_1;
                           $10_1 = $17_1 << 13 ^ $17_1;
                           $10_1 = $10_1 >>> 17 ^ $10_1;
                           $10_1 = $10_1 << 5 ^ $10_1;
                           HEAP32[$3_1 + 332 >> 2] = $10_1;
                           $10_1 = ($10_1 >>> 8 >>> 0) % 100 | 0;
                           $21_1 = HEAP32[($13_1 << 2) + 1050648 >> 2];
                           HEAP16[$11_1 + 28 >> 1] = ($10_1 >>> 0) % (($21_1 >>> 0 <= 1 ? 1 : $21_1) >>> 0) + ($21_1 >>> 1);
                           $17_1 = ($17_1 >>> 8 >>> 0) % 100 | 0;
                           $30_1 = $13_1 << 3;
                           $28_1 = HEAPU8[$23_1 + 69 | 0];
                           $21_1 = HEAPU16[$23_1 + 62 >> 1];
                           if (HEAP32[$23_1 + 28 >> 2] < 1e3) {
                            break block87
                           }
                           if ($28_1 >>> 0 >= 2) {
                            break block87
                           }
                           if (!($7_1 > Math_fround(160.0))) {
                            block89 : {
                             $39_1 = HEAPU8[$18_1 + 90 | 0];
                             switch ($39_1 - 21 | 0) {
                             case 1:
                              break block87;
                             case 0:
                             case 2:
                              break block88;
                             default:
                              break block89;
                             };
                            }
                            if ($39_1 - 11 >>> 0 >= 2) {
                             break block87
                            }
                            break block88;
                           }
                           break block88;
                          }
                          $91($13_1, 9, 1050684);
                          wasm2js_trap();
                         }
                         if ($10_1 >>> 0 >= $30_1 + 16 >>> 0) {
                          break block87
                         }
                         $0_1 = 512;
                         break block90;
                        }
                        block91 : {
                         if (HEAP32[$23_1 + 24 >> 2] <= 99) {
                          break block91
                         }
                         block92 : {
                          block93 : {
                           $23_1 = HEAPU8[$18_1 + 90 | 0];
                           switch ($23_1 - 21 | 0) {
                           case 0:
                           case 2:
                            break block91;
                           case 1:
                            break block92;
                           default:
                            break block93;
                           };
                          }
                          if ($23_1 - 11 >>> 0 < 2) {
                           break block91
                          }
                         }
                         if ($17_1 >>> 0 >= Math_imul($13_1, 3) + 10 >>> 0) {
                          break block91
                         }
                         if (!($7_1 < Math_fround(150.0) | $43_1) & $28_1 >>> 0 < 2) {
                          break block91
                         }
                         $0_1 = $28_1 >>> 0 > 1 ? 264 : 256;
                         break block90;
                        }
                        block99 : {
                         block111 : {
                          block100 : {
                           block96 : {
                            block109 : {
                             block98 : {
                              block97 : {
                               block94 : {
                                block95 : {
                                 if (!($7_1 > Math_fround(250.0))) {
                                  if ($7_1 > $14_1) {
                                   break block94
                                  }
                                  $4_1 = 1;
                                  if (HEAPU8[$18_1 + 44 | 0] & 8) {
                                   $4_1 = !(HEAPF32[$18_1 + 4 >> 2] >= Math_fround(295.5)) | !(HEAPF32[$18_1 + 12 >> 2] >= Math_fround(0.0))
                                  }
                                  if ($7_1 < Math_fround(62.0)) {
                                   break block95
                                  }
                                  break block96;
                                 }
                                 if (!$21_1 & $9_1 >>> 0 > $17_1 >>> 0) {
                                  break block97
                                 }
                                 if ($10_1 >>> 0 < 18) {
                                  break block98
                                 }
                                 if ($10_1 >>> 0 < ($0_1 >>> 1 | 0) + 18 >>> 0) {
                                  break block99
                                 }
                                 HEAP32[$11_1 + 4 >> 2] = $2_1;
                                 HEAP16[$11_1 + 28 >> 1] = 0;
                                 HEAP16[$11_1 + 30 >> 1] = (($17_1 >>> 0) % 20 | 0) + 14;
                                 $0_1 = $2_1;
                                 break block90;
                                }
                                if ($17_1 >>> 0 >= (HEAPU8[$18_1 + 90 | 0] == 2 ? 12 : 0) + $12_1 >>> 0) {
                                 break block96
                                }
                                $0_1 = ($10_1 >>> 0 < 65 ? $2_1 : $8_1) | 32;
                                break block90;
                               }
                               block106 : {
                                block108 : {
                                 block107 : {
                                  block105 : {
                                   block104 : {
                                    block103 : {
                                     block102 : {
                                      block101 : {
                                       if ($4_1 >>> 0 <= $17_1 >>> 0) {
                                        if ($17_1 >>> 0 < $0_1 + $4_1 >>> 0) {
                                         break block99
                                        }
                                        if (!$21_1 & ($10_1 >>> 0 < 60 & $25_1)) {
                                         break block100
                                        }
                                        if ($10_1 >>> 0 < 30) {
                                         break block101
                                        }
                                        HEAP32[$11_1 + 28 >> 2] = 655360;
                                        $0_1 = $8_1 | 8;
                                        HEAP32[$11_1 + 4 >> 2] = $0_1;
                                        break block90;
                                       }
                                       if (!$21_1) {
                                        if ($10_1 >>> 0 < (($30_1 + 30 & 255) >>> 0) / 3 >>> 0) {
                                         break block102
                                        }
                                       }
                                       if ($10_1 >>> 0 > 82) {
                                        break block103
                                       }
                                       HEAP32[$11_1 + 4 >> 2] = $2_1;
                                       HEAP16[$11_1 + 28 >> 1] = 0;
                                       HEAP16[$11_1 + 30 >> 1] = (($10_1 >>> 0) % 14 | 0) + 8;
                                       $0_1 = $2_1;
                                       break block90;
                                      }
                                      HEAP32[$11_1 + 4 >> 2] = $8_1;
                                      HEAP16[$11_1 + 28 >> 1] = 0;
                                      HEAP16[$11_1 + 30 >> 1] = (($17_1 >>> 0) % 12 | 0) + 8;
                                      $0_1 = $8_1;
                                      break block90;
                                     }
                                     switch ($33_1 - 1 | 0) {
                                     case 0:
                                      break block104;
                                     case 1:
                                      break block105;
                                     case 4:
                                      break block107;
                                     case 5:
                                      break block108;
                                     default:
                                      break block106;
                                     };
                                    }
                                    $0_1 = $2_1 | 128;
                                    break block90;
                                   }
                                   if ($17_1 & 1) {
                                    break block106
                                   }
                                   break block109;
                                  }
                                  if (!($17_1 & 1)) {
                                   break block109
                                  }
                                  break block106;
                                 }
                                 if (!($17_1 & 1)) {
                                  break block109
                                 }
                                 break block106;
                                }
                                if (!($7_1 < Math_fround(150.0))) {
                                 break block106
                                }
                                if (!(($17_1 >>> 0) % 3 | 0)) {
                                 break block109
                                }
                               }
                               $0_1 = $7_1 > Math_fround(175.0) ? ($25_1 ? 64 : $2_1) : 64;
                               break block90;
                              }
                              $0_1 = ($33_1 | 0) != 4 ? 64 : $10_1 >>> 0 < 40 ? 72 : 64;
                              break block90;
                             }
                             $0_1 = $2_1 | 128;
                             break block90;
                            }
                            $0_1 = 72;
                            break block90;
                           }
                           $0_1 = 16;
                           if ($10_1 >>> 0 < 34) {
                            break block90
                           }
                           $0_1 = 24;
                           if ($10_1 >>> 0 < 46) {
                            break block90
                           }
                           $0_1 = 32;
                           if ($10_1 >>> 0 < 61) {
                            break block90
                           }
                           block110 : {
                            if ($10_1 >>> 0 > 68) {
                             break block110
                            }
                            if (!($13_1 >>> 0 < 3 | $4_1)) {
                             break block110
                            }
                            $0_1 = 40;
                            break block90;
                           }
                           if ($10_1 >>> 0 <= 75) {
                            break block99
                           }
                           if ($21_1) {
                            break block111
                           }
                           if ($10_1 >>> 0 >= 82) {
                            break block111
                           }
                          }
                          $0_1 = 64;
                          break block90;
                         }
                         $0_1 = $8_1 | 128;
                         if ($10_1 >>> 0 <= 86) {
                          break block90
                         }
                         HEAP16[$11_1 + 28 >> 1] = 0;
                         HEAP16[$11_1 + 30 >> 1] = (($17_1 >>> 0) % 12 | 0) + 10;
                         $0_1 = $17_1 >>> 0 < 50 ? $8_1 : $8_1 | 8;
                         HEAP32[$11_1 + 4 >> 2] = $0_1;
                         break block90;
                        }
                        HEAP8[$11_1 + 35 | 0] = 1;
                        $0_1 = $2_1 | 4;
                       }
                       $114($19_1, $11_1, 36);
                       break block51;
                      }
                      $0_1 = HEAP32[$1_1 + 320 >> 2];
                      $114($19_1, $1_1 + 316 | 0, 36);
                      break block51;
                     }
                     $0_1 = HEAP32[$1_1 + 320 >> 2];
                     $114($19_1, $1_1 + 316 | 0, 36);
                     $0_1 = $7_1 > Math_fround(300.0) ? $2_1 : $0_1 & 11;
                     break block51;
                    }
                    $0_1 = HEAPU8[$1_1 + 185 | 0] > 1 ? 264 : 256;
                    break block51;
                   }
                   $91($13_1, 9, 1050616);
                   wasm2js_trap();
                  }
                  $114($19_1, $1_1 + 316 | 0, 36);
                 }
                 $0_1 = (HEAP32[$19_1 >> 2] ^ -1 | -1009) & $0_1;
                 HEAP32[$19_1 >> 2] = $0_1;
                }
                $8($3_1, $5_1, $0_1);
               }
               HEAP32[$16_1 >> 2] = $0_1;
               $5_1 = 1;
               $4_1 = $27_1 & 1;
               $2_1 = $1_1 + 116 | 0;
               $27_1 = 0;
               $0_1 = $6_1;
               $16_1 = $15_1;
               if ($4_1) {
                continue
               }
               break;
              };
              $6_1 = HEAP32[$1_1 + 16 >> 2];
              $19($3_1, 0, $6_1);
              $4_1 = HEAP32[$1_1 + 20 >> 2];
              $19($3_1, 1, $4_1);
              $16_1 = 1;
              $5_1 = 0;
              while (1) {
               $0_1 = Math_imul($5_1, 100) + $26_1 | 0;
               block112 : {
                if (HEAPU8[$0_1 + 90 | 0] != 21) {
                 break block112
                }
                if (HEAPU8[(Math_imul($5_1 ^ 1, 100) + $26_1 | 0) + 90 | 0] == 20) {
                 break block112
                }
                HEAP16[$0_1 + 92 >> 1] = 0;
                HEAP8[$0_1 + 70 | 0] = 0;
                HEAP16[$0_1 + 50 >> 1] = 0;
                HEAP16[$0_1 + 52 >> 1] = 0;
                HEAP8[$0_1 + 90 | 0] = 0;
                HEAP8[$0_1 + 73 | 0] = 0;
                HEAP32[$0_1 + 32 >> 2] = HEAP32[$0_1 + 32 >> 2] + 1;
               }
               $5_1 = 1;
               $0_1 = $16_1 & 1;
               $16_1 = 0;
               if ($0_1) {
                continue
               }
               break;
              };
              $7_1 = Math_fround(HEAPF32[$3_1 + 220 >> 2] - HEAPF32[$3_1 + 120 >> 2]);
              if (!(Math_fround(Math_abs($7_1)) <= Math_fround(4.0))) {
               $0_1 = 0;
               HEAP32[$1_1 + 224 >> 2] = 0;
               HEAP32[$1_1 + 232 >> 2] = 1;
               $2_1 = $7_1 >= Math_fround(0.0);
               HEAP8[$1_1 + 236 | 0] = $2_1 ? -1 : 1;
               HEAP8[$1_1 + 228 | 0] = $2_1 ? 1 : -1;
               $8_1 = $1_1 + 224 | 0;
               while (1) {
                block113 : {
                 block114 : {
                  $2_1 = $0_1;
                  $15_1 = $8_1 + ($0_1 << 3) | 0;
                  $0_1 = HEAP32[$15_1 >> 2];
                  if ($0_1 >>> 0 < 2) {
                   $0_1 = Math_imul($0_1, 100) + $26_1 | 0;
                   if (!(HEAPF32[$0_1 + 4 >> 2] >= Math_fround(295.5))) {
                    break block113
                   }
                   if (!(HEAPF32[$0_1 + 12 >> 2] >= Math_fround(0.0))) {
                    break block113
                   }
                   $13_1 = HEAPU8[$0_1 + 90 | 0];
                   if ($13_1 >>> 0 > 22) {
                    break block113
                   }
                   if (1 << $13_1 & 4194351) {
                    break block114
                   }
                   break block113;
                  }
                  $91($0_1, 2, 1050944);
                  wasm2js_trap();
                 }
                 HEAP8[$0_1 + 68 | 0] = HEAPU8[$15_1 + 4 | 0];
                }
                $0_1 = 1;
                if (!($2_1 & 1)) {
                 continue
                }
                break;
               };
              }
              $28($3_1, 0);
              $28($3_1, 1);
              $24($3_1);
              $0_1 = HEAPU8[$3_1 + 210 | 0];
              block115 : {
               if (($0_1 | 0) == 21) {
                break block115
               }
               if (HEAPU8[$3_1 + 216 | 0] ? ($0_1 | 0) == 12 : 0) {
                break block115
               }
               $0_1 = HEAPU8[$3_1 + 310 | 0];
               if (($0_1 | 0) == 21) {
                break block115
               }
               if (HEAPU8[$3_1 + 316 | 0] ? ($0_1 | 0) == 12 : 0) {
                break block115
               }
               if (Math_fround(Math_abs(Math_fround(HEAPF32[$3_1 + 124 >> 2] - HEAPF32[$3_1 + 224 >> 2]))) >= Math_fround(54.0)) {
                break block115
               }
               $14_1 = HEAPF32[$3_1 + 220 >> 2];
               $20_1 = HEAPF32[$3_1 + 120 >> 2];
               $7_1 = Math_fround($14_1 - $20_1);
               $22_1 = Math_fround(Math_abs($7_1));
               if ($22_1 >= Math_fround(44.0)) {
                break block115
               }
               $29_1 = Math_fround(Math_fround(Math_fround(44.0) - $22_1) * Math_fround(.5));
               if ($7_1 > Math_fround(0.0)) {
                $7_1 = Math_fround(1.0)
               } else {
                $7_1 = $7_1 == Math_fround(0.0) ? (HEAP8[$3_1 + 188 | 0] > 0 ? Math_fround(1.0) : Math_fround(-1.0)) : Math_fround(-1.0)
               }
               $7_1 = Math_fround($29_1 * $7_1);
               HEAPF32[$3_1 + 220 >> 2] = $14_1 + $7_1;
               HEAPF32[$3_1 + 120 >> 2] = $20_1 - $7_1;
               $0_1 = 0;
               while (1) {
                $2_1 = Math_imul($0_1, 100) + $26_1 | 0;
                $7_1 = HEAPF32[$2_1 >> 2];
                $14_1 = $7_1 < Math_fround(44.0) ? Math_fround(44.0) : $7_1;
                $14_1 = $14_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $14_1;
                if ($7_1 != $14_1) {
                 HEAPF32[$2_1 >> 2] = $14_1;
                 $0_1 = Math_imul($0_1 ^ 1, 100) + $26_1 | 0;
                 $7_1 = Math_fround(Math_fround($14_1 + HEAPF32[$0_1 >> 2]) - $7_1);
                 $7_1 = $7_1 < Math_fround(44.0) ? Math_fround(44.0) : $7_1;
                 HEAPF32[$0_1 >> 2] = $7_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $7_1;
                }
                $0_1 = 1;
                $2_1 = $5_1 & 1;
                $5_1 = 0;
                if ($2_1) {
                 continue
                }
                break;
               };
              }
              $0_1 = $1_1 + 24 | 0;
              $25($0_1, $3_1, 0);
              $25($1_1 + 68 | 0, $3_1, 1);
              if (HEAPU8[$1_1 + 64 | 0] != 2) {
               HEAP32[$1_1 + 220 >> 2] = -1;
               $30($3_1, 0, 1, $0_1, $4_1, $1_1 + 216 | 0);
              }
              if (HEAPU8[$1_1 + 108 | 0] != 2) {
               HEAP32[$1_1 + 220 >> 2] = -1;
               $30($3_1, 1, 0, $1_1 + 68 | 0, $6_1, $1_1 + 216 | 0);
              }
              $13_1 = HEAP32[$3_1 + 8 >> 2];
              if ($13_1) {
               $4_1 = 0;
               $2_1 = 0;
               while (1) {
                $5_1 = $4_1;
                $6_1 = $2_1;
                $2_1 = $2_1 + 1 | 0;
                $0_1 = $2_1;
                $11_1 = HEAP32[$3_1 + 8 >> 2];
                if ($0_1 >>> 0 < $11_1 >>> 0) {
                 while (1) {
                  block117 : {
                   block121 : {
                    block120 : {
                     block119 : {
                      block118 : {
                       block116 : {
                        $8_1 = HEAP32[$3_1 + 8 >> 2];
                        if ($8_1 >>> 0 > $6_1 >>> 0) {
                         if ($0_1 >>> 0 >= $8_1 >>> 0) {
                          break block116
                         }
                         $15_1 = HEAP32[$3_1 + 4 >> 2];
                         $8_1 = $15_1 + Math_imul($6_1, 36) | 0;
                         $15_1 = $5_1 + $15_1 | 0;
                         if (HEAPU8[$8_1 + 30 | 0] == HEAPU8[$15_1 + 66 | 0]) {
                          break block117
                         }
                         $9_1 = HEAPU8[$8_1 + 31 | 0];
                         if (1 << $9_1 & 1888 ? $9_1 >>> 0 <= 10 : 0) {
                          break block117
                         }
                         $9_1 = HEAPU8[$15_1 + 67 | 0];
                         if (1 << $9_1 & 1888 ? $9_1 >>> 0 <= 10 : 0) {
                          break block117
                         }
                         if (!HEAPU16[$8_1 + 24 >> 1]) {
                          break block117
                         }
                         if (!HEAPU16[$15_1 + 60 >> 1]) {
                          break block117
                         }
                         $7_1 = HEAPF32[$8_1 >> 2];
                         $14_1 = HEAPF32[$15_1 + 36 >> 2];
                         if (!(Math_fround(Math_abs(Math_fround($7_1 - $14_1))) < Math_fround(Math_fround(HEAPF32[$8_1 + 12 >> 2] + HEAPF32[$15_1 + 48 >> 2]) * Math_fround(.5)))) {
                          break block117
                         }
                         $20_1 = HEAPF32[$8_1 + 4 >> 2];
                         $22_1 = HEAPF32[$15_1 + 40 >> 2];
                         if (!(Math_fround(Math_abs(Math_fround($20_1 - $22_1))) < Math_fround(Math_fround(HEAPF32[$8_1 + 16 >> 2] + HEAPF32[$15_1 + 52 >> 2]) * Math_fround(.5)))) {
                          break block117
                         }
                         $9_1 = HEAPU8[$8_1 + 34 | 0];
                         $15_1 = HEAPU8[$15_1 + 70 | 0];
                         if (($9_1 | 0) != ($15_1 | 0)) {
                          if ($15_1) {
                           break block118
                          }
                          break block119;
                         }
                         HEAP16[$8_1 + 24 >> 1] = 0;
                         break block120;
                        }
                        $91($6_1, $8_1, 1051040);
                        wasm2js_trap();
                       }
                       $91($0_1, $8_1, 1051056);
                       wasm2js_trap();
                      }
                      HEAP16[$8_1 + 24 >> 1] = 0;
                     }
                     if (!$9_1) {
                      break block121
                     }
                    }
                    $8_1 = HEAP32[$3_1 + 8 >> 2];
                    if ($8_1 >>> 0 > $0_1 >>> 0) {
                     HEAP16[(HEAP32[$3_1 + 4 >> 2] + $5_1 | 0) + 60 >> 1] = 0;
                     break block121;
                    }
                    $91($0_1, $8_1, 1051072);
                    wasm2js_trap();
                   }
                   $10($3_1, 2, Math_fround(Math_fround($7_1 + $14_1) * Math_fround(.5)), Math_fround(Math_fround($20_1 + $22_1) * Math_fround(.5)), 14);
                   $11($3_1, 1051032, 5);
                  }
                  $5_1 = $5_1 + 36 | 0;
                  $0_1 = $0_1 + 1 | 0;
                  if (($11_1 | 0) != ($0_1 | 0)) {
                   continue
                  }
                  break;
                 }
                }
                $4_1 = $4_1 + 36 | 0;
                if (($2_1 | 0) != ($13_1 | 0)) {
                 continue
                }
                break;
               };
              }
              $2_1 = 1;
              while (1) {
               $0_1 = Math_imul($16_1, 100) + $26_1 | 0;
               block122 : {
                if (HEAPU8[$0_1 + 91 | 0] != 3) {
                 break block122
                }
                if (HEAPU8[$0_1 + 90 | 0] != 19) {
                 break block122
                }
                if ((HEAPU16[$0_1 + 50 >> 1] - 4 & 65535) >>> 0 > 18) {
                 break block122
                }
                $4_1 = HEAP32[$3_1 + 8 >> 2];
                if (!$4_1) {
                 break block122
                }
                $7_1 = Math_fround(HEAPF32[$0_1 + 4 >> 2] + Math_fround(-46.0));
                $14_1 = HEAPF32[$0_1 >> 2];
                $5_1 = 0;
                $0_1 = 0;
                while (1) {
                 block123 : {
                  $6_1 = HEAP32[$3_1 + 8 >> 2];
                  if ($6_1 >>> 0 > $0_1 >>> 0) {
                   $6_1 = HEAP32[$3_1 + 4 >> 2] + $5_1 | 0;
                   if (HEAPU8[$6_1 + 30 | 0] == ($16_1 | 0)) {
                    break block123
                   }
                   $8_1 = HEAPU8[$6_1 + 31 | 0];
                   if (1 << $8_1 & 1888 ? $8_1 >>> 0 <= 10 : 0) {
                    break block123
                   }
                   if (HEAPU8[$6_1 + 34 | 0]) {
                    break block123
                   }
                   $8_1 = $6_1 + 24 | 0;
                   if (!HEAPU16[$8_1 >> 1]) {
                    break block123
                   }
                   $20_1 = HEAPF32[$6_1 >> 2];
                   if (!(Math_fround(Math_abs(Math_fround($20_1 - $14_1))) < Math_fround(78.0))) {
                    break block123
                   }
                   $22_1 = HEAPF32[$6_1 + 4 >> 2];
                   if (!(Math_fround(Math_abs(Math_fround($22_1 - $7_1))) < Math_fround(60.0))) {
                    break block123
                   }
                   HEAP16[$8_1 >> 1] = 0;
                   $10($3_1, 2, $20_1, $22_1, 14);
                   $11($3_1, 1051032, 5);
                   break block123;
                  }
                  $91($0_1, $6_1, 1051016);
                  wasm2js_trap();
                 }
                 $5_1 = $5_1 + 36 | 0;
                 $0_1 = $0_1 + 1 | 0;
                 if (($4_1 | 0) != ($0_1 | 0)) {
                  continue
                 }
                 break;
                };
               }
               $16_1 = 1;
               $0_1 = $2_1;
               $2_1 = 0;
               if ($0_1) {
                continue
               }
               break;
              };
              $19_1 = HEAP32[$3_1 + 8 >> 2];
              if ($19_1) {
               $13_1 = $1_1 + 220 | 0;
               $16_1 = 0;
               $5_1 = 0;
               while (1) {
                block124 : {
                 block129 : {
                  block131 : {
                   block130 : {
                    block125 : {
                     $0_1 = HEAP32[$3_1 + 8 >> 2];
                     if ($0_1 >>> 0 > $5_1 >>> 0) {
                      $0_1 = HEAP32[$3_1 + 4 >> 2] + $16_1 | 0;
                      $4_1 = $0_1 + 24 | 0;
                      $8_1 = HEAPU16[$4_1 >> 1];
                      if (!$8_1) {
                       break block124
                      }
                      $2_1 = HEAPU8[$0_1 + 30 | 0];
                      if ($2_1 >>> 0 > 1) {
                       break block125
                      }
                      $15_1 = Math_imul($2_1, 100) + $26_1 | 0;
                      $21_1 = 0;
                      $2_1 = Math_imul(1 - $2_1 | 0, 100) + $26_1 | 0;
                      block126 : {
                       if (HEAPU16[$2_1 + 56 >> 1]) {
                        break block126
                       }
                       $6_1 = HEAPU8[$2_1 + 90 | 0];
                       block127 : {
                        if ($6_1 >>> 0 > 22) {
                         break block127
                        }
                        if (1 << $6_1 & 6316032) {
                         break block126
                        }
                        if (($6_1 | 0) != 12) {
                         break block127
                        }
                        if (HEAPU8[$2_1 + 96 | 0]) {
                         break block126
                        }
                        if (HEAPU8[$2_1 + 72 | 0] >= 4) {
                         break block126
                        }
                       }
                       $21_1 = HEAPF32[$2_1 + 4 >> 2] >= Math_fround(295.5) & HEAPF32[$2_1 + 12 >> 2] >= Math_fround(0.0);
                      }
                      $14_1 = HEAPF32[$15_1 >> 2];
                      $20_1 = HEAPF32[$2_1 >> 2];
                      HEAP16[$4_1 >> 1] = $8_1 - 1;
                      $6_1 = $0_1 + 26 | 0;
                      $8_1 = HEAPU16[$6_1 >> 1] + 1 | 0;
                      HEAP16[$6_1 >> 1] = $8_1;
                      $15_1 = $0_1 + 33 | 0;
                      $6_1 = HEAPU8[$15_1 | 0];
                      HEAP8[$15_1 | 0] = $6_1 - (($6_1 | 0) != 0);
                      $9_1 = $0_1 + 28 | 0;
                      $11_1 = HEAPU16[$9_1 >> 1];
                      HEAP16[$9_1 >> 1] = $11_1 - (($11_1 | 0) != 0);
                      $11_1 = HEAPU8[$0_1 + 31 | 0];
                      block128 : {
                       if (($11_1 | 0) != 7) {
                        $7_1 = HEAPF32[$0_1 + 8 >> 2];
                        break block128;
                       }
                       $8_1 = $8_1 & 65535;
                       if ($8_1 >>> 0 >= 35) {
                        $8_1 = $0_1 + 8 | 0;
                        $22_1 = HEAPF32[$0_1 >> 2];
                        $7_1 = Math_fround(HEAPF32[$8_1 >> 2] + ($22_1 <= $14_1 ? Math_fround(.699999988079071) : Math_fround(-.699999988079071)));
                        $7_1 = $7_1 < Math_fround(-10.0) ? Math_fround(-10.0) : $7_1;
                        $7_1 = $7_1 > Math_fround(10.0) ? Math_fround(10.0) : $7_1;
                        HEAPF32[$8_1 >> 2] = $7_1;
                        if (!(Math_fround(Math_abs(Math_fround($22_1 - $14_1))) < Math_fround(16.0))) {
                         break block128
                        }
                        break block129;
                       }
                       $9_1 = $0_1 + 8 | 0;
                       $7_1 = Math_fround(HEAPF32[$9_1 >> 2] * Math_fround(.9549999833106995));
                       HEAPF32[$9_1 >> 2] = $7_1;
                       if (($8_1 | 0) == 34) {
                        break block130
                       }
                      }
                      block132 : {
                       if (!HEAPU8[$0_1 + 34 | 0]) {
                        if ($6_1 >>> 0 < 2) {
                         break block131
                        }
                        if (($11_1 | 0) == 1) {
                         break block132
                        }
                        break block131;
                       }
                       if ($6_1 >>> 0 < 2) {
                        break block131
                       }
                      }
                      $7_1 = Math_fround($7_1 * Math_fround(.30000001192092896));
                      break block131;
                     }
                     $91($5_1, $0_1, 1050960);
                     wasm2js_trap();
                    }
                    $91($2_1, 2, 1050976);
                    wasm2js_trap();
                   }
                   HEAP8[$15_1 | 0] = 0;
                   HEAP8[$0_1 + 32 | 0] = 1;
                  }
                  $7_1 = Math_fround($7_1 + HEAPF32[$0_1 >> 2]);
                  HEAPF32[$0_1 >> 2] = $7_1;
                  if ($7_1 < Math_fround(-16.0)) {
                   break block129
                  }
                  if ($7_1 > Math_fround(1096.0)) {
                   break block129
                  }
                  block134 : {
                   $27_1 = HEAP32[$3_1 + 8 >> 2];
                   if ($27_1 >>> 0 > $5_1 >>> 0) {
                    block136 : {
                     block133 : {
                      block135 : {
                       $0_1 = HEAP32[$3_1 + 4 >> 2] + $16_1 | 0;
                       switch (HEAPU8[$0_1 + 31 | 0] - 6 | 0) {
                       case 0:
                        break block133;
                       case 4:
                        break block135;
                       default:
                        break block134;
                       };
                      }
                      if ($21_1) {
                       break block136
                      }
                      break block134;
                     }
                     if (!(HEAPU16[$0_1 + 28 >> 1] != 0 & $21_1)) {
                      break block134
                     }
                    }
                    $7_1 = Math_fround(HEAPF32[$0_1 >> 2] - $20_1);
                    $14_1 = Math_fround(Math_abs($7_1));
                    if (!($14_1 < Math_fround(170.0))) {
                     break block134
                    }
                    if (!($14_1 > Math_fround(6.0))) {
                     break block134
                    }
                    $7_1 = Math_fround(Math_fround((wasm2js_scratch_store_i32(2, (wasm2js_scratch_store_f32($7_1), wasm2js_scratch_load_i32(2)) & -2147483648 | 1065353216), wasm2js_scratch_load_f32()) * Math_fround(1.899999976158142)) + HEAPF32[$2_1 >> 2]);
                    $7_1 = $7_1 < Math_fround(44.0) ? Math_fround(44.0) : $7_1;
                    HEAPF32[$2_1 >> 2] = $7_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $7_1;
                    break block134;
                   }
                   $91($5_1, $27_1, 1050992);
                   wasm2js_trap();
                  }
                  if (HEAPU16[$0_1 + 28 >> 1] == 1) {
                   $11($3_1, 1051008, 5);
                   $0_1 = HEAPU8[$3_1 + 351 | 0];
                   HEAP8[$3_1 + 351 | 0] = $0_1 >>> 0 <= 4 ? 4 : $0_1;
                   $27_1 = HEAP32[$3_1 + 8 >> 2];
                  }
                  block149 : {
                   block148 : {
                    block137 : {
                     if ($5_1 >>> 0 < $27_1 >>> 0) {
                      $0_1 = HEAP32[$3_1 + 4 >> 2] + $16_1 | 0;
                      $17_1 = HEAPU8[$0_1 + 30 | 0];
                      $11_1 = 1 - $17_1 | 0;
                      if ($11_1 >>> 0 > 1) {
                       break block137
                      }
                      if (HEAPU16[$0_1 + 28 >> 1]) {
                       break block124
                      }
                      $27_1 = $0_1 + 33 | 0;
                      if (HEAPU8[$27_1 | 0]) {
                       break block124
                      }
                      $10_1 = $0_1 + 32 | 0;
                      $9_1 = HEAPU8[$10_1 | 0];
                      if (!$9_1) {
                       break block124
                      }
                      $2_1 = Math_imul($11_1, 100) + $26_1 | 0;
                      if (HEAPU16[$2_1 + 56 >> 1]) {
                       break block124
                      }
                      $20_1 = HEAPF32[$0_1 >> 2];
                      $8_1 = HEAPU8[$0_1 + 34 | 0];
                      $15_1 = HEAPU8[$0_1 + 31 | 0];
                      $12_1 = HEAP32[$0_1 + 20 >> 2];
                      $14_1 = HEAPF32[$0_1 + 16 >> 2];
                      $7_1 = HEAPF32[$0_1 + 12 >> 2];
                      $22_1 = HEAPF32[$0_1 + 8 >> 2];
                      $29_1 = HEAPF32[$0_1 + 4 >> 2];
                      $6_1 = HEAPU8[$2_1 + 90 | 0];
                      block138 : {
                       if ($6_1 >>> 0 > 22) {
                        break block138
                       }
                       if (1 << $6_1 & 6316032) {
                        break block124
                       }
                       if (($6_1 | 0) != 12) {
                        break block138
                       }
                       if (HEAPU8[$2_1 + 96 | 0]) {
                        break block124
                       }
                       if (HEAPU8[$2_1 + 72 | 0] > 3) {
                        break block124
                       }
                      }
                      if (Math_fround(Math_abs(Math_fround($20_1 - HEAPF32[$2_1 >> 2]))) > Math_fround(Math_fround($7_1 * Math_fround(.5)) + Math_fround(20.0))) {
                       break block124
                      }
                      $44_1 = $29_1;
                      $50_1 = HEAPF32[$2_1 + 4 >> 2];
                      $29_1 = $27($2_1);
                      if (Math_fround(Math_abs(Math_fround($44_1 - Math_fround($50_1 - Math_fround($29_1 * Math_fround(.5)))))) > Math_fround(Math_fround($14_1 + $29_1) * Math_fround(.5))) {
                       break block124
                      }
                      $6_1 = 159 >>> $15_1 | $15_1 >>> 0 > 10;
                      block146 : {
                       block144 : {
                        block143 : {
                         block147 : {
                          block142 : {
                           block145 : {
                            block139 : {
                             switch ($15_1 - 9 | 0) {
                             default:
                              if (($9_1 | 0) == 1) {
                               break block142
                              }
                              if ($6_1 & 1) {
                               break block143
                              }
                              $7_1 = Math_fround(1.7999999523162842);
                              break block144;
                             case 1:
                              $4_1 = ($9_1 | 0) != 1;
                              break block145;
                             case 0:
                              break block139;
                             };
                            }
                            $4_1 = $7_1 < Math_fround(92.0);
                           }
                           $7_1 = $4_1 ? Math_fround(0.0) : Math_fround(1.7999999523162842);
                           $2_1 = $6_1 ^ 1 | $4_1;
                           if (($9_1 | 0) != 1) {
                            if (!($2_1 & 1)) {
                             break block143
                            }
                            $2_1 = 0;
                            break block146;
                           }
                           if ($2_1 & 1) {
                            $2_1 = $4_1 ^ 1;
                            break block146;
                           }
                           $2_1 = 1;
                           if (!($8_1 & 1)) {
                            break block147
                           }
                           break block148;
                          }
                          $2_1 = 1;
                          if (!($6_1 & 1)) {
                           $4_1 = 0;
                           $7_1 = Math_fround(1.7999999523162842);
                           break block146;
                          }
                          if ($8_1 & 1) {
                           break block148
                          }
                         }
                         $2_1 = 0;
                         $7_1 = Math_fround(4.599999904632568);
                         $14_1 = Math_fround(-7.0);
                         $4_1 = 21;
                         break block149;
                        }
                        $7_1 = $8_1 & 1 ? Math_fround(2.5999999046325684) : Math_fround(4.599999904632568);
                       }
                       $2_1 = 0;
                       $4_1 = 0;
                      }
                      $2_1 = $2_1 & $8_1 | ($4_1 | $6_1) ^ 1;
                      $14_1 = $6_1 & 1 ? Math_fround(-7.0) : Math_fround(-8.399999618530273);
                      $4_1 = $8_1 & 1 ? 30 : 21;
                      break block149;
                     }
                     $91($5_1, $27_1, 1051088);
                     wasm2js_trap();
                    }
                    $91($11_1, 2, 1051104);
                    wasm2js_trap();
                   }
                   $7_1 = Math_fround(8.600000381469727);
                   $14_1 = Math_fround(-7.0);
                   $4_1 = 30;
                  }
                  HEAP32[$13_1 >> 2] = 0;
                  HEAP32[$13_1 + 4 >> 2] = 0;
                  HEAP32[$13_1 + 8 >> 2] = 0;
                  HEAP32[$13_1 + 12 >> 2] = 0;
                  $9_1 = $9_1 - 1 | 0;
                  HEAP8[$10_1 | 0] = $9_1;
                  HEAP8[$27_1 | 0] = 9;
                  HEAP32[$1_1 + 244 >> 2] = 0;
                  HEAP32[$1_1 + 216 >> 2] = $12_1;
                  HEAP8[$1_1 + 256 | 0] = $8_1;
                  HEAP16[$1_1 + 250 >> 1] = 15;
                  HEAP16[$1_1 + 252 >> 1] = 0;
                  HEAP16[$1_1 + 248 >> 1] = $4_1;
                  HEAPF32[$1_1 + 240 >> 2] = $14_1;
                  HEAPF32[$1_1 + 236 >> 2] = $7_1;
                  HEAP8[$1_1 + 255 | 0] = 1;
                  HEAP8[$1_1 + 254 | 0] = $2_1 & 1;
                  block153 : {
                   block152 : {
                    block151 : {
                     block150 : {
                      if ($9_1 & 255) {
                       break block150
                      }
                      if (($15_1 | 0) == 7) {
                       break block150
                      }
                      if (!($6_1 & 1)) {
                       break block151
                      }
                      HEAP16[$0_1 + 24 >> 1] = 0;
                      break block152;
                     }
                     if (($15_1 | 0) == 7) {
                      HEAP8[$10_1 | 0] = 0
                     }
                     if ($6_1 & 1) {
                      break block152
                     }
                    }
                    $0_1 = 0;
                    break block153;
                   }
                   $0_1 = 1;
                  }
                  $2_1 = HEAP32[($1_1 + 16 | 0) + ($11_1 << 2) >> 2];
                  HEAPF32[$1_1 + 124 >> 2] = $22_1;
                  HEAP32[$1_1 + 120 >> 2] = $0_1;
                  HEAPF32[$1_1 + 116 >> 2] = $20_1;
                  if (!$30($3_1, $17_1, $11_1, $1_1 + 216 | 0, $2_1, $1_1 + 116 | 0)) {
                   break block124
                  }
                  $0_1 = HEAP32[$3_1 + 8 >> 2];
                  if ($0_1 >>> 0 > $5_1 >>> 0) {
                   HEAP16[(HEAP32[$3_1 + 4 >> 2] + $16_1 | 0) + 24 >> 1] = 0;
                   break block124;
                  }
                  $91($5_1, $0_1, 1051120);
                  wasm2js_trap();
                 }
                 HEAP16[$4_1 >> 1] = 0;
                }
                $16_1 = $16_1 + 36 | 0;
                $5_1 = $5_1 + 1 | 0;
                if (($19_1 | 0) != ($5_1 | 0)) {
                 continue
                }
                break;
               };
              }
              $0_1 = 0;
              $6_1 = HEAP32[$3_1 + 8 >> 2];
              if ($6_1) {
               block154 : {
                $5_1 = HEAP32[$3_1 + 4 >> 2];
                $2_1 = $5_1 + 60 | 0;
                while (1) {
                 if (!HEAPU16[$2_1 - 36 >> 1]) {
                  if ($6_1 >>> 0 > $0_1 + 1 >>> 0) {
                   $4_1 = $6_1 + ($0_1 ^ -1) | 0;
                   while (1) {
                    if (HEAPU16[$2_1 >> 1]) {
                     $114($5_1 + Math_imul($0_1, 36) | 0, $2_1 - 24 | 0, 36);
                     $0_1 = $0_1 + 1 | 0;
                    }
                    $2_1 = $2_1 + 36 | 0;
                    $4_1 = $4_1 - 1 | 0;
                    if ($4_1) {
                     continue
                    }
                    break;
                   };
                  }
                  HEAP32[$3_1 + 8 >> 2] = $0_1;
                  break block154;
                 }
                 $2_1 = $2_1 + 36 | 0;
                 $0_1 = $0_1 + 1 | 0;
                 if (($6_1 | 0) != ($0_1 | 0)) {
                  continue
                 }
                 break;
                };
               }
              }
              if (HEAPU8[$3_1 + 342 | 0] != 3) {
               $0_1 = HEAP32[$3_1 + 320 >> 2];
               HEAP32[$3_1 + 320 >> 2] = $0_1 - (($0_1 | 0) != 0);
               $2_1 = HEAP32[$3_1 + 236 >> 2];
               $6_1 = HEAP32[$3_1 + 136 >> 2];
               block155 : {
                if ($0_1 >>> 0 < 2) {
                 break block155
                }
                if (($6_1 | 0) <= 0) {
                 break block155
                }
                if (($2_1 | 0) > 0) {
                 break block10
                }
               }
               $16_1 = ($6_1 | 0) <= 0;
               $4_1 = ($2_1 | 0) <= 0;
               $0_1 = 0;
               $6_1 = global$0 - 16 | 0;
               global$0 = $6_1;
               HEAP16[$3_1 + 336 >> 1] = 130;
               HEAP8[$3_1 + 343 | 0] = 2;
               HEAP32[$3_1 + 8 >> 2] = 0;
               $5_1 = 176;
               while (1) {
                HEAP16[$3_1 + $5_1 >> 1] = 0;
                $5_1 = $5_1 + 100 | 0;
                if (($5_1 | 0) != 376) {
                 continue
                }
                break;
               };
               block170 : {
                block169 : {
                 block166 : {
                  block168 : {
                   block161 : {
                    if ($4_1 | $16_1) {
                     $8_1 = $3_1 + 120 | 0;
                     HEAP8[$3_1 + 351 | 0] = 16;
                     HEAP8[$3_1 + 349 | 0] = 14;
                     HEAP8[$3_1 + 350 | 0] = 48;
                     $11($3_1, 1050837, 2);
                     HEAP16[$6_1 + 8 >> 1] = $16_1 | ($4_1 ? 256 : 0);
                     $15_1 = $6_1 + 8 | 0;
                     $5_1 = 0;
                     while (1) {
                      if (HEAPU8[$5_1 + $15_1 | 0]) {
                       $2_1 = $8_1 + Math_imul($5_1, 100) | 0;
                       HEAP16[$2_1 + 92 >> 1] = 0;
                       HEAP8[$2_1 + 70 | 0] = 0;
                       HEAP16[$2_1 + 50 >> 1] = 0;
                       HEAP16[$2_1 + 52 >> 1] = 0;
                       HEAP8[$2_1 + 90 | 0] = 14;
                       HEAP8[$2_1 + 73 | 0] = 0;
                       HEAP32[$2_1 + 32 >> 2] = HEAP32[$2_1 + 32 >> 2] + 1;
                      }
                      $5_1 = 1;
                      $2_1 = $0_1;
                      $0_1 = 1;
                      if (!$2_1) {
                       continue
                      }
                      break;
                     };
                     block164 : {
                      block160 : {
                       block163 : {
                        block162 : {
                         block156 : {
                          if (!$16_1) {
                           if (!$4_1) {
                            break block156
                           }
                           HEAP8[$3_1 + 195 | 0] = HEAPU8[$3_1 + 195 | 0] + 1;
                           block158 : {
                            block159 : {
                             block157 : {
                              $2_1 = HEAP32[$3_1 + 136 >> 2] == HEAP32[$3_1 + 140 >> 2];
                              $0_1 = $2_1 ? 13 : 5;
                              if ($0_1 >>> 0 <= 2147483647) {
                               if ($0_1) {
                                break block157
                               }
                               HEAP32[$6_1 + 8 >> 2] = 1;
                               HEAP32[$6_1 + 4 >> 2] = 0;
                               $4_1 = 0;
                               break block158;
                              }
                              HEAP32[$6_1 + 4 >> 2] = 0;
                              break block159;
                             }
                             $5_1 = $53($0_1, 1);
                             if (!$5_1) {
                              HEAP32[$6_1 + 8 >> 2] = $0_1;
                              HEAP32[$6_1 + 4 >> 2] = 1;
                              break block159;
                             }
                             HEAP32[$6_1 + 8 >> 2] = $5_1;
                             HEAP32[$6_1 + 4 >> 2] = $0_1;
                             $4_1 = 0;
                             break block158;
                            }
                            $4_1 = 1;
                           }
                           HEAP32[$6_1 >> 2] = $4_1;
                           $5_1 = HEAP32[$6_1 + 4 >> 2];
                           if (HEAP32[$6_1 >> 2] == 1) {
                            break block160
                           }
                           $4_1 = HEAP32[$6_1 + 8 >> 2];
                           if ($0_1) {
                            $114($4_1, $2_1 ? 1050844 : 1050839, $0_1)
                           }
                           $4($3_1 + 24 | 0, 1, 1);
                           HEAP32[$3_1 + 32 >> 2] = $0_1;
                           HEAP32[$3_1 + 28 >> 2] = $4_1;
                           HEAP32[$3_1 + 24 >> 2] = $5_1;
                           HEAP32[$3_1 + 328 >> 2] = (HEAP32[$3_1 + 328 >> 2] + (HEAP32[$3_1 + 136 >> 2] + ($2_1 ? 2500 : 1e3) | 0) | 0) + Math_imul(HEAPU32[$3_1 + 320 >> 2] / 60 | 0, 10);
                           break block161;
                          }
                          if ($4_1) {
                           break block162
                          }
                         }
                         HEAP8[$3_1 + 295 | 0] = HEAPU8[$3_1 + 295 | 0] + 1;
                         $0_1 = $53(5, 1);
                         if (!$0_1) {
                          break block163
                         }
                         HEAP8[$0_1 + 4 | 0] = HEAPU8[1050843];
                         $2_1 = HEAPU8[1050839] | HEAPU8[1050840] << 8 | (HEAPU8[1050841] << 16 | HEAPU8[1050842] << 24);
                         HEAP8[$0_1 | 0] = $2_1;
                         HEAP8[$0_1 + 1 | 0] = $2_1 >>> 8;
                         HEAP8[$0_1 + 2 | 0] = $2_1 >>> 16;
                         HEAP8[$0_1 + 3 | 0] = $2_1 >>> 24;
                         $4($3_1 + 24 | 0, 1, 1);
                         HEAP32[$3_1 + 32 >> 2] = 5;
                         HEAP32[$3_1 + 28 >> 2] = $0_1;
                         HEAP32[$3_1 + 24 >> 2] = 5;
                         break block161;
                        }
                        $0_1 = $53(12, 1);
                        if (!$0_1) {
                         break block164
                        }
                        $2_1 = HEAPU8[1050865] | HEAPU8[1050866] << 8 | (HEAPU8[1050867] << 16 | HEAPU8[1050868] << 24);
                        HEAP8[$0_1 + 8 | 0] = $2_1;
                        HEAP8[$0_1 + 9 | 0] = $2_1 >>> 8;
                        HEAP8[$0_1 + 10 | 0] = $2_1 >>> 16;
                        HEAP8[$0_1 + 11 | 0] = $2_1 >>> 24;
                        $2_1 = HEAPU8[1050861] | HEAPU8[1050862] << 8 | (HEAPU8[1050863] << 16 | HEAPU8[1050864] << 24);
                        $5_1 = HEAPU8[1050857] | HEAPU8[1050858] << 8 | (HEAPU8[1050859] << 16 | HEAPU8[1050860] << 24);
                        HEAP8[$0_1 | 0] = $5_1;
                        HEAP8[$0_1 + 1 | 0] = $5_1 >>> 8;
                        HEAP8[$0_1 + 2 | 0] = $5_1 >>> 16;
                        HEAP8[$0_1 + 3 | 0] = $5_1 >>> 24;
                        HEAP8[$0_1 + 4 | 0] = $2_1;
                        HEAP8[$0_1 + 5 | 0] = $2_1 >>> 8;
                        HEAP8[$0_1 + 6 | 0] = $2_1 >>> 16;
                        HEAP8[$0_1 + 7 | 0] = $2_1 >>> 24;
                        $4($3_1 + 24 | 0, 1, 1);
                        HEAP32[$3_1 + 32 >> 2] = 12;
                        HEAP32[$3_1 + 28 >> 2] = $0_1;
                        HEAP32[$3_1 + 24 >> 2] = 12;
                        break block161;
                       }
                       $76(1, 5);
                       wasm2js_trap();
                      }
                      $76($5_1, HEAP32[$6_1 + 8 >> 2]);
                      wasm2js_trap();
                     }
                     $76(1, 12);
                     wasm2js_trap();
                    }
                    block167 : {
                     block165 : {
                      $0_1 = HEAP32[$3_1 + 140 >> 2];
                      $0_1 = (Math_imul(HEAP32[$3_1 + 136 >> 2], 1e3) | 0) / ((($0_1 | 0) <= 1 ? 1 : $0_1) | 0) | 0;
                      $2_1 = HEAP32[$3_1 + 240 >> 2];
                      $2_1 = (Math_imul(HEAP32[$3_1 + 236 >> 2], 1e3) | 0) / ((($2_1 | 0) <= 1 ? 1 : $2_1) | 0) | 0;
                      if (($0_1 | 0) <= ($2_1 | 0)) {
                       if (($0_1 | 0) < ($2_1 | 0)) {
                        break block165
                       }
                       $0_1 = $53(4, 1);
                       if (!$0_1) {
                        break block166
                       }
                       HEAP8[$0_1 | 0] = 68;
                       HEAP8[$0_1 + 1 | 0] = 82;
                       HEAP8[$0_1 + 2 | 0] = 65;
                       HEAP8[$0_1 + 3 | 0] = 87;
                       $4($3_1 + 24 | 0, 1, 1);
                       HEAP32[$3_1 + 32 >> 2] = 4;
                       HEAP32[$3_1 + 28 >> 2] = $0_1;
                       HEAP32[$3_1 + 24 >> 2] = 4;
                       break block167;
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
                       break block168
                      }
                      $2_1 = HEAPU8[1050833] | HEAPU8[1050834] << 8 | (HEAPU8[1050835] << 16 | HEAPU8[1050836] << 24);
                      $5_1 = HEAPU8[1050829] | HEAPU8[1050830] << 8 | (HEAPU8[1050831] << 16 | HEAPU8[1050832] << 24);
                      HEAP8[$0_1 + 6 | 0] = $5_1;
                      HEAP8[$0_1 + 7 | 0] = $5_1 >>> 8;
                      HEAP8[$0_1 + 8 | 0] = $5_1 >>> 16;
                      HEAP8[$0_1 + 9 | 0] = $5_1 >>> 24;
                      HEAP8[$0_1 + 10 | 0] = $2_1;
                      HEAP8[$0_1 + 11 | 0] = $2_1 >>> 8;
                      HEAP8[$0_1 + 12 | 0] = $2_1 >>> 16;
                      HEAP8[$0_1 + 13 | 0] = $2_1 >>> 24;
                      $2_1 = HEAPU8[1050827] | HEAPU8[1050828] << 8 | (HEAPU8[1050829] << 16 | HEAPU8[1050830] << 24);
                      $5_1 = HEAPU8[1050823] | HEAPU8[1050824] << 8 | (HEAPU8[1050825] << 16 | HEAPU8[1050826] << 24);
                      HEAP8[$0_1 | 0] = $5_1;
                      HEAP8[$0_1 + 1 | 0] = $5_1 >>> 8;
                      HEAP8[$0_1 + 2 | 0] = $5_1 >>> 16;
                      HEAP8[$0_1 + 3 | 0] = $5_1 >>> 24;
                      HEAP8[$0_1 + 4 | 0] = $2_1;
                      HEAP8[$0_1 + 5 | 0] = $2_1 >>> 8;
                      HEAP8[$0_1 + 6 | 0] = $2_1 >>> 16;
                      HEAP8[$0_1 + 7 | 0] = $2_1 >>> 24;
                      $4($3_1 + 24 | 0, 1, 1);
                      HEAP32[$3_1 + 32 >> 2] = 14;
                      HEAP32[$3_1 + 28 >> 2] = $0_1;
                      HEAP32[$3_1 + 24 >> 2] = 14;
                      HEAP32[$3_1 + 328 >> 2] = HEAP32[$3_1 + 328 >> 2] + 800;
                      break block167;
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
                      break block169
                     }
                     $2_1 = HEAPU8[1050819] | HEAPU8[1050820] << 8 | (HEAPU8[1050821] << 16 | HEAPU8[1050822] << 24);
                     $5_1 = HEAPU8[1050815] | HEAPU8[1050816] << 8 | (HEAPU8[1050817] << 16 | HEAPU8[1050818] << 24);
                     HEAP8[$0_1 + 7 | 0] = $5_1;
                     HEAP8[$0_1 + 8 | 0] = $5_1 >>> 8;
                     HEAP8[$0_1 + 9 | 0] = $5_1 >>> 16;
                     HEAP8[$0_1 + 10 | 0] = $5_1 >>> 24;
                     HEAP8[$0_1 + 11 | 0] = $2_1;
                     HEAP8[$0_1 + 12 | 0] = $2_1 >>> 8;
                     HEAP8[$0_1 + 13 | 0] = $2_1 >>> 16;
                     HEAP8[$0_1 + 14 | 0] = $2_1 >>> 24;
                     $2_1 = HEAPU8[1050812] | HEAPU8[1050813] << 8 | (HEAPU8[1050814] << 16 | HEAPU8[1050815] << 24);
                     $5_1 = HEAPU8[1050808] | HEAPU8[1050809] << 8 | (HEAPU8[1050810] << 16 | HEAPU8[1050811] << 24);
                     HEAP8[$0_1 | 0] = $5_1;
                     HEAP8[$0_1 + 1 | 0] = $5_1 >>> 8;
                     HEAP8[$0_1 + 2 | 0] = $5_1 >>> 16;
                     HEAP8[$0_1 + 3 | 0] = $5_1 >>> 24;
                     HEAP8[$0_1 + 4 | 0] = $2_1;
                     HEAP8[$0_1 + 5 | 0] = $2_1 >>> 8;
                     HEAP8[$0_1 + 6 | 0] = $2_1 >>> 16;
                     HEAP8[$0_1 + 7 | 0] = $2_1 >>> 24;
                     $4($3_1 + 24 | 0, 1, 1);
                     HEAP32[$3_1 + 32 >> 2] = 15;
                     HEAP32[$3_1 + 28 >> 2] = $0_1;
                     HEAP32[$3_1 + 24 >> 2] = 15;
                    }
                    $11($3_1, 1050716, 10);
                   }
                   global$0 = $6_1 + 16 | 0;
                   break block170;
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
              $4_1 = 0;
              $5_1 = $3_1 + 120 | 0;
              $0_1 = 1;
              while (1) {
               $2_1 = $5_1 + Math_imul($4_1, 100) | 0;
               block171 : {
                if (HEAPU16[$2_1 + 66 >> 1]) {
                 break block171
                }
                $6_1 = HEAPU8[$2_1 + 90 | 0];
                if ($6_1 - 11 >>> 0 < 2) {
                 break block171
                }
                block172 : {
                 switch ($6_1 - 21 | 0) {
                 case 0:
                 case 2:
                  break block171;
                 default:
                  break block172;
                 };
                }
                $4_1 = HEAP32[$2_1 + 16 >> 2];
                $6_1 = HEAP32[$2_1 + 20 >> 2];
                if (($4_1 | 0) >= ($6_1 | 0)) {
                 break block171
                }
                $4_1 = $4_1 + 12 | 0;
                HEAP32[$2_1 + 16 >> 2] = ($4_1 | 0) > ($6_1 | 0) ? $6_1 : $4_1;
               }
               if (HEAP32[$2_1 + 16 >> 2] <= 0) {
                HEAP32[$2_1 + 16 >> 2] = 1
               }
               $4_1 = 1;
               $2_1 = $0_1;
               $0_1 = 0;
               if ($2_1) {
                continue
               }
               break;
              };
              block173 : {
               if (HEAPU32[$3_1 + 324 >> 2] % 6 | 0) {
                break block173
               }
               $0_1 = HEAP32[$3_1 + 144 >> 2] + 1 | 0;
               $0_1 = ($0_1 | 0) > 0 ? $0_1 : 0;
               HEAP32[$3_1 + 144 >> 2] = ($0_1 | 0) >= 100 ? 100 : $0_1;
               $0_1 = HEAPU8[$3_1 + 189 | 0];
               if ($0_1 >>> 0 > 1) {
                break block173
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
             $6_1 = $0_1 + $3_1 | 0;
             $2_1 = HEAPU16[$6_1 >> 1] + 1 | 0;
             HEAP16[$6_1 >> 1] = $2_1 >>> 0 >= 65535 ? 65535 : $2_1;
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
            block186 : {
             block185 : {
              block184 : {
               block174 : {
                block183 : {
                 block175 : {
                  $0_1 = HEAPU8[$3_1 + 342 | 0] == 2 ? 1 : 2;
                  if ($0_1 >>> 0 > HEAPU8[$3_1 + 195 | 0]) {
                   if ($0_1 >>> 0 <= HEAPU8[$3_1 + 295 | 0]) {
                    break block174
                   }
                   $0_1 = HEAPU8[$3_1 + 348 | 0] + 1 | 0;
                   $6_1 = $0_1 >>> 0 >= 255 ? 255 : $0_1;
                   HEAP8[$3_1 + 348 | 0] = $6_1;
                   $4_1 = $3_1 + 48 | 0;
                   $5_1 = 0;
                   while (1) {
                    $0_1 = Math_imul($5_1, 100) + $26_1 | 0;
                    HEAP32[$0_1 + 32 >> 2] = 0;
                    HEAP32[$0_1 + 36 >> 2] = 0;
                    HEAP32[$0_1 + 12 >> 2] = 0;
                    HEAP32[$0_1 + 4 >> 2] = 1133772800;
                    HEAP32[$0_1 + 8 >> 2] = 0;
                    $2_1 = $27_1 & 1;
                    HEAPF32[$0_1 >> 2] = $2_1 ? Math_fround(420.0) : Math_fround(660.0);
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
                    HEAP8[$0_1 + 68 | 0] = $2_1 ? 1 : -1;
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
                    $16_1 = HEAP32[(HEAPU8[$0_1 + 91 | 0] << 2) + 1052148 >> 2];
                    HEAP32[$0_1 + 20 >> 2] = $16_1;
                    HEAP32[$0_1 + 16 >> 2] = $16_1;
                    $0_1 = $4_1 + Math_imul($5_1, 36) | 0;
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
                    $5_1 = 1;
                    if ($2_1) {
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
                   if (($6_1 & 255) >>> 0 > 2) {
                    break block175
                   }
                   HEAP32[$1_1 + 120 >> 2] = 1;
                   HEAP32[$1_1 + 116 >> 2] = $3_1 + 348;
                   $8_1 = $1_1 + 216 | 0;
                   $5_1 = 0;
                   $16_1 = 0;
                   $2_1 = global$0 - 16 | 0;
                   global$0 = $2_1;
                   block182 : {
                    block179 : {
                     block181 : {
                      block180 : {
                       $15_1 = $1_1 + 116 | 0;
                       block177 : {
                        block176 : {
                         if ($15_1 & 1) {
                          $0_1 = $15_1 >>> 1 | 0;
                          break block176;
                         }
                         $0_1 = HEAPU8[1048788];
                         if (!$0_1) {
                          break block177
                         }
                         $4_1 = 1048788;
                         while (1) {
                          $6_1 = $4_1 + 1 | 0;
                          block178 : {
                           if ($0_1 << 24 >> 24 < 0) {
                            if (($0_1 & 255) == 128) {
                             $0_1 = HEAPU8[$6_1 | 0] | HEAPU8[$6_1 + 1 | 0] << 8;
                             $5_1 = $0_1 + $5_1 | 0;
                             $4_1 = ($0_1 + $6_1 | 0) + 2 | 0;
                             break block178;
                            }
                            $4_1 = ($0_1 & 3) << 24;
                            $4_1 = (($6_1 + (($4_1 << 5 & 1073741824 | $4_1 << 7) >>> 29 | 0) | 0) + ($0_1 >>> 1 & 2) | 0) + ($0_1 >>> 2 & 2) | 0;
                            $16_1 = !$5_1 | $16_1;
                            break block178;
                           }
                           $0_1 = $0_1 & 255;
                           $4_1 = $0_1 + $6_1 | 0;
                           $5_1 = $0_1 + $5_1 | 0;
                          }
                          $0_1 = HEAPU8[$4_1 | 0];
                          if ($0_1) {
                           continue
                          }
                          break;
                         };
                         $0_1 = 0;
                         if ($5_1 >>> 0 < 16 & $16_1) {
                          break block176
                         }
                         $16_1 = 0;
                         $0_1 = $5_1 << 1;
                         if (($0_1 | 0) < 0) {
                          break block179
                         }
                        }
                        if ($0_1) {
                         break block180
                        }
                       }
                       $4_1 = 1;
                       $0_1 = 0;
                       break block181;
                      }
                      $16_1 = 1;
                      $4_1 = $53($0_1, 1);
                      if (!$4_1) {
                       break block179
                      }
                     }
                     HEAP32[$2_1 + 8 >> 2] = 0;
                     HEAP32[$2_1 + 4 >> 2] = $4_1;
                     HEAP32[$2_1 >> 2] = $0_1;
                     if (!$89($2_1, 1052976, 1048788, $15_1)) {
                      break block182
                     }
                     $0_1 = global$0 - 32 | 0;
                     global$0 = $0_1;
                     HEAP32[$0_1 + 4 >> 2] = 86;
                     HEAP32[$0_1 >> 2] = 1053016;
                     HEAP32[$0_1 + 12 >> 2] = 1053e3;
                     HEAP32[$0_1 + 8 >> 2] = $2_1 + 15;
                     HEAP32[$0_1 + 24 >> 2] = $0_1 + 8;
                     HEAP32[$0_1 + 28 >> 2] = 32;
                     HEAP32[$0_1 + 16 >> 2] = $0_1;
                     HEAP32[$0_1 + 20 >> 2] = 34;
                     $87(1049065, $0_1 + 16 | 0, 1053104);
                     wasm2js_trap();
                    }
                    $76($16_1, $0_1);
                    wasm2js_trap();
                   }
                   HEAP32[$8_1 + 8 >> 2] = HEAP32[$2_1 + 8 >> 2];
                   $0_1 = HEAP32[$2_1 + 4 >> 2];
                   HEAP32[$8_1 >> 2] = HEAP32[$2_1 >> 2];
                   HEAP32[$8_1 + 4 >> 2] = $0_1;
                   global$0 = $2_1 + 16 | 0;
                   $5_1 = HEAP32[$1_1 + 216 >> 2];
                   $0_1 = HEAP32[$1_1 + 220 >> 2];
                   $2_1 = HEAP32[$1_1 + 224 >> 2];
                   break block183;
                  }
                  HEAP8[$3_1 + 354 | 0] = 0;
                  HEAP8[$3_1 + 343 | 0] = 3;
                  $0_1 = $53(8, 1);
                  if (!$0_1) {
                   break block184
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
                  $11($3_1, 1050935, 7);
                  break block10;
                 }
                 $5_1 = 11;
                 $0_1 = $53(11, 1);
                 if (!$0_1) {
                  break block185
                 }
                 $2_1 = HEAPU8[1050771] | HEAPU8[1050772] << 8 | (HEAPU8[1050773] << 16 | HEAPU8[1050774] << 24);
                 HEAP8[$0_1 + 7 | 0] = $2_1;
                 HEAP8[$0_1 + 8 | 0] = $2_1 >>> 8;
                 HEAP8[$0_1 + 9 | 0] = $2_1 >>> 16;
                 HEAP8[$0_1 + 10 | 0] = $2_1 >>> 24;
                 $2_1 = HEAPU8[1050768] | HEAPU8[1050769] << 8 | (HEAPU8[1050770] << 16 | HEAPU8[1050771] << 24);
                 $6_1 = HEAPU8[1050764] | HEAPU8[1050765] << 8 | (HEAPU8[1050766] << 16 | HEAPU8[1050767] << 24);
                 HEAP8[$0_1 | 0] = $6_1;
                 HEAP8[$0_1 + 1 | 0] = $6_1 >>> 8;
                 HEAP8[$0_1 + 2 | 0] = $6_1 >>> 16;
                 HEAP8[$0_1 + 3 | 0] = $6_1 >>> 24;
                 HEAP8[$0_1 + 4 | 0] = $2_1;
                 HEAP8[$0_1 + 5 | 0] = $2_1 >>> 8;
                 HEAP8[$0_1 + 6 | 0] = $2_1 >>> 16;
                 HEAP8[$0_1 + 7 | 0] = $2_1 >>> 24;
                 $2_1 = 11;
                }
                $4($3_1 + 24 | 0, 1, 1);
                HEAP32[$3_1 + 32 >> 2] = $2_1;
                HEAP32[$3_1 + 28 >> 2] = $0_1;
                HEAP32[$3_1 + 24 >> 2] = $5_1;
                $11($3_1, 1050716, 10);
                break block10;
               }
               HEAP8[$3_1 + 354 | 0] = 1;
               HEAP8[$3_1 + 343 | 0] = 3;
               $0_1 = $53(6, 1);
               if (!$0_1) {
                break block186
               }
               $2_1 = HEAPU8[1050927] | HEAPU8[1050928] << 8;
               HEAP8[$0_1 + 4 | 0] = $2_1;
               HEAP8[$0_1 + 5 | 0] = $2_1 >>> 8;
               $2_1 = HEAPU8[1050923] | HEAPU8[1050924] << 8 | (HEAPU8[1050925] << 16 | HEAPU8[1050926] << 24);
               HEAP8[$0_1 | 0] = $2_1;
               HEAP8[$0_1 + 1 | 0] = $2_1 >>> 8;
               HEAP8[$0_1 + 2 | 0] = $2_1 >>> 16;
               HEAP8[$0_1 + 3 | 0] = $2_1 >>> 24;
               $4($3_1 + 24 | 0, 1, 1);
               HEAP32[$3_1 + 32 >> 2] = 6;
               HEAP32[$3_1 + 28 >> 2] = $0_1;
               HEAP32[$3_1 + 24 >> 2] = 6;
               $11($3_1, 1050929, 6);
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
             break block187
            }
            $2_1 = HEAPU8[1050730] | HEAPU8[1050731] << 8;
            HEAP8[$0_1 + 4 | 0] = $2_1;
            HEAP8[$0_1 + 5 | 0] = $2_1 >>> 8;
            $2_1 = HEAPU8[1050726] | HEAPU8[1050727] << 8 | (HEAPU8[1050728] << 16 | HEAPU8[1050729] << 24);
            HEAP8[$0_1 | 0] = $2_1;
            HEAP8[$0_1 + 1 | 0] = $2_1 >>> 8;
            HEAP8[$0_1 + 2 | 0] = $2_1 >>> 16;
            HEAP8[$0_1 + 3 | 0] = $2_1 >>> 24;
            $4($3_1 + 24 | 0, 1, 1);
            HEAP32[$3_1 + 32 >> 2] = 6;
            HEAP32[$3_1 + 28 >> 2] = $0_1;
            HEAP32[$3_1 + 24 >> 2] = 6;
            $11($3_1, 1050732, 11);
            $0_1 = HEAPU16[$3_1 + 336 >> 1];
           }
           $2_1 = $0_1;
           $0_1 = $0_1 & 65535;
           HEAP16[$3_1 + 336 >> 1] = $2_1 - (($0_1 | 0) != 0);
           if ($0_1 >>> 0 > 1) {
            break block10
           }
           HEAP32[$3_1 + 32 >> 2] = 0;
           HEAP8[$3_1 + 343 | 0] = 1;
          }
          global$0 = $1_1 + 416 | 0;
          break block188;
         }
         $76(1, 6);
         wasm2js_trap();
        }
        $1($34_1 + 4 | 0, $3_1);
        HEAP32[$32_1 >> 2] = HEAP32[$32_1 >> 2] + 1;
        $0_1 = HEAP32[$34_1 + 4 >> 2];
        if (($0_1 | 0) == -1) {
         break block1
        }
       }
       $1_1 = HEAP32[$34_1 + 12 >> 2];
       HEAP32[$46_1 + 4 >> 2] = HEAP32[$34_1 + 8 >> 2];
       HEAP32[$46_1 + 8 >> 2] = $1_1;
       HEAP32[$46_1 >> 2] = $0_1;
       global$0 = $34_1 + 16 | 0;
       break block189;
      }
      $100(1050268);
      wasm2js_trap();
     }
     $76(1, 2);
     wasm2js_trap();
    }
    $60();
    wasm2js_trap();
   }
   $0_1 = $3(HEAP32[$24_1 + 20 >> 2], HEAP32[$24_1 + 24 >> 2]);
   $4($46_1, 1, 1);
  }
  global$0 = $24_1 + 48 | 0;
  return $0_1 | 0;
 }
 
 function $48() {
  return $3(1051956, 21) | 0;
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
              if (($5_1 | 0) == HEAP32[264219]) {
               break block5
              }
              if (($5_1 | 0) != HEAP32[264218]) {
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
              $4_1 = $4_1 + HEAP32[264216] | 0;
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
              HEAP32[264218] = $1_1;
              HEAP32[264216] = $5_1;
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
            $4_1 = $4_1 + HEAP32[264217] | 0;
            if ($4_1 >>> 0 > $1_1 >>> 0) {
             break block8
            }
            break block4;
           }
           $3_1 = $1_1 >>> 0 > $3_1 >>> 0 ? $3_1 : $1_1;
           if ($3_1) {
            $114($2_1, $0_1, $3_1)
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
           $82(1052732, 46, 1052780);
           wasm2js_trap();
          }
          $82(1052668, 46, 1052716);
          wasm2js_trap();
         }
         $82(1052732, 46, 1052780);
         wasm2js_trap();
        }
        $82(1052668, 46, 1052716);
        wasm2js_trap();
       }
       HEAP32[$6_1 >> 2] = $1_1 | $8_1 & 1 | 2;
       $5_1 = $1_1 + $7_1 | 0;
       $1_1 = $4_1 - $1_1 | 0;
       HEAP32[$5_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[264217] = $1_1;
       HEAP32[264219] = $5_1;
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
      $114($1_1, $0_1, $2_1)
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
  $7_1 = HEAP32[264111];
  HEAP32[264111] = $7_1 + 1;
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
          if (HEAPU8[1056424]) {
           break block
          }
          HEAP8[1056424] = 1;
          HEAP32[264105] = HEAP32[264105] + 1;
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
        $6_1 = HEAP32[264108];
        if (($6_1 | 0) < 0) {
         break block1
        }
        $7_1 = $6_1 + 1 | 0;
        if (($6_1 | 0) > ($7_1 | 0)) {
         break block4
        }
        HEAP32[264108] = $7_1;
        if (!HEAP32[264109]) {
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
        FUNCTION_TABLE[HEAP32[HEAP32[264110] + 20 >> 2]](HEAP32[264109], $5_1 + 16 | 0);
        break block5;
       }
       FUNCTION_TABLE[HEAP32[$1_1 + 24 >> 2]]($5_1, $0_1);
       wasm2js_trap();
      }
      $0_1 = HEAP32[264108];
      HEAP32[264108] = $0_1 - 1;
      if (($0_1 | 0) <= 0) {
       break block6
      }
      HEAP8[1056424] = 0;
      if ($3_1) {
       break block7
      }
     }
     wasm2js_trap();
    }
    $0_1 = global$0 - 16 | 0;
    global$0 = $0_1;
    HEAP32[$0_1 + 4 >> 2] = 28;
    HEAP32[$0_1 >> 2] = 1052796;
    HEAP32[$0_1 + 8 >> 2] = $0_1;
    HEAP32[$0_1 + 12 >> 2] = 34;
    $87(1049069, $0_1 + 8 | 0, 1052824);
    wasm2js_trap();
   }
   $87(1052884, 77, 1052924);
   wasm2js_trap();
  }
  wasm2js_trap();
 }
 
 function $52($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP8[1056900] = 1;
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
      $8_1 = HEAP32[264215];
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
          $4_1 = HEAP32[264214];
          $5_1 = $0_1 >>> 0 < 11 ? 16 : $0_1 + 11 & 504;
          $0_1 = $5_1 >>> 3 | 0;
          $1_1 = $4_1 >>> $0_1 | 0;
          if ($1_1 & 3) {
           $6_1 = $0_1 + (($1_1 ^ -1) & 1) | 0;
           $1_1 = $6_1 << 3;
           $0_1 = $1_1 + 1056592 | 0;
           $2_1 = HEAP32[$1_1 + 1056600 >> 2];
           $3_1 = HEAP32[$2_1 + 8 >> 2];
           if (($0_1 | 0) == ($3_1 | 0)) {
            break block3
           }
           HEAP32[$3_1 + 12 >> 2] = $0_1;
           HEAP32[$0_1 + 8 >> 2] = $3_1;
           break block4;
          }
          if (HEAPU32[264216] >= $5_1 >>> 0) {
           break block1
          }
          if ($1_1) {
           break block5
          }
          $0_1 = HEAP32[264215];
          if (!$0_1) {
           break block1
          }
          if ($0_1) {
           $0_1 = 31 - Math_clz32($0_1 - 1 ^ $0_1) | 0
          } else {
           $0_1 = 32
          }
          $1_1 = HEAP32[($0_1 << 2) + 1056448 >> 2];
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
            $1_1 = (HEAP32[$2_1 + 28 >> 2] << 2) + 1056448 | 0;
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
         (wasm2js_i32$0 = 1056856, wasm2js_i32$1 = __wasm_rotl_i32($6_1) & $4_1), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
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
       $2_1 = $1_1 + 1056592 | 0;
       $0_1 = HEAP32[$1_1 + 1056600 >> 2];
       $3_1 = HEAP32[$0_1 + 8 >> 2];
       block12 : {
        if (($2_1 | 0) != ($3_1 | 0)) {
         HEAP32[$3_1 + 12 >> 2] = $2_1;
         HEAP32[$2_1 + 8 >> 2] = $3_1;
         break block12;
        }
        (wasm2js_i32$0 = 1056856, wasm2js_i32$1 = __wasm_rotl_i32($6_1) & $4_1), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
       }
       HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
       $7_1 = $0_1 + $5_1 | 0;
       $6_1 = $1_1 - $5_1 | 0;
       HEAP32[$7_1 + 4 >> 2] = $6_1 | 1;
       HEAP32[$0_1 + $1_1 >> 2] = $6_1;
       $2_1 = HEAP32[264216];
       if ($2_1) {
        $1_1 = HEAP32[264218];
        $4_1 = HEAP32[264214];
        $3_1 = 1 << ($2_1 >>> 3);
        block13 : {
         if (!($4_1 & $3_1)) {
          HEAP32[264214] = $3_1 | $4_1;
          $3_1 = ($2_1 & -8) + 1056592 | 0;
          $4_1 = $3_1;
          break block13;
         }
         $2_1 = $2_1 & -8;
         $4_1 = $2_1 + 1056592 | 0;
         $3_1 = HEAP32[$2_1 + 1056600 >> 2];
        }
        HEAP32[$4_1 + 8 >> 2] = $1_1;
        HEAP32[$3_1 + 12 >> 2] = $1_1;
        HEAP32[$1_1 + 12 >> 2] = $4_1;
        HEAP32[$1_1 + 8 >> 2] = $3_1;
       }
       $0_1 = $0_1 + 8 | 0;
       HEAP32[264218] = $7_1;
       HEAP32[264216] = $6_1;
       break block;
      }
      (wasm2js_i32$0 = 1056860, wasm2js_i32$1 = HEAP32[264215] & __wasm_rotl_i32(HEAP32[$2_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
     }
     block16 : {
      block14 : {
       if ($3_1 >>> 0 >= 16) {
        HEAP32[$2_1 + 4 >> 2] = $5_1 | 3;
        $6_1 = $2_1 + $5_1 | 0;
        HEAP32[$6_1 + 4 >> 2] = $3_1 | 1;
        HEAP32[$3_1 + $6_1 >> 2] = $3_1;
        $1_1 = HEAP32[264216];
        if (!$1_1) {
         break block14
        }
        $0_1 = HEAP32[264218];
        $4_1 = HEAP32[264214];
        $7_1 = 1 << ($1_1 >>> 3);
        block15 : {
         if (!($4_1 & $7_1)) {
          HEAP32[264214] = $4_1 | $7_1;
          $4_1 = ($1_1 & -8) + 1056592 | 0;
          $1_1 = $4_1;
          break block15;
         }
         $4_1 = $1_1 & -8;
         $1_1 = $4_1 + 1056592 | 0;
         $4_1 = HEAP32[$4_1 + 1056600 >> 2];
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
      HEAP32[264218] = $6_1;
      HEAP32[264216] = $3_1;
     }
     $0_1 = $2_1 + 8 | 0;
     if (!$0_1) {
      break block1
     }
     break block;
    }
    $3_1 = 0 - $5_1 | 0;
    $2_1 = HEAP32[($7_1 << 2) + 1056448 >> 2];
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
       $0_1 = HEAP32[($0_1 << 2) + 1056448 >> 2];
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
    $0_1 = HEAP32[264216];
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
      $2_1 = (HEAP32[$1_1 + 28 >> 2] << 2) + 1056448 | 0;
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
     (wasm2js_i32$0 = 1056860, wasm2js_i32$1 = HEAP32[264215] & __wasm_rotl_i32(HEAP32[$1_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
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
      $2_1 = HEAP32[264214];
      $4_1 = 1 << ($3_1 >>> 3);
      block27 : {
       if (!($2_1 & $4_1)) {
        HEAP32[264214] = $2_1 | $4_1;
        $3_1 = ($3_1 & 248) + 1056592 | 0;
        $2_1 = $3_1;
        break block27;
       }
       $4_1 = $3_1 & 248;
       $2_1 = $4_1 + 1056592 | 0;
       $3_1 = HEAP32[$4_1 + 1056600 >> 2];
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
        $1_1 = HEAP32[264216];
        if ($1_1 >>> 0 < $5_1 >>> 0) {
         $0_1 = HEAP32[264217];
         if ($0_1 >>> 0 <= $5_1 >>> 0) {
          $0_1 = $9_1 + 4 | 0;
          block29 : {
           block28 : {
            $1_1 = $5_1 + 65583 & -65536;
            if (!$1_1) {
             break block28
            }
            $4_1 = HEAPU8[1056901];
            HEAP8[1056901] = 1;
            $2_1 = 1056912;
            if ($1_1 >>> 0 > 57200) {
             break block28
            }
            if ($4_1) {
             break block28
            }
            $3_1 = 57200;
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
          $0_1 = $4_1 + HEAP32[264220] | 0;
          HEAP32[264220] = $0_1;
          $2_1 = HEAP32[264221];
          HEAP32[264221] = $0_1 >>> 0 > $2_1 >>> 0 ? $0_1 : $2_1;
          block31 : {
           block30 : {
            $2_1 = HEAP32[264219];
            if ($2_1) {
             $0_1 = 1056576;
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
            $0_1 = HEAP32[264223];
            if (!($0_1 >>> 0 <= $1_1 >>> 0 ? $0_1 : 0)) {
             HEAP32[264223] = $1_1
            }
            HEAP32[264224] = 4095;
            HEAP32[264147] = $6_1;
            HEAP32[264145] = $4_1;
            HEAP32[264144] = $1_1;
            HEAP32[264151] = 1056592;
            HEAP32[264153] = 1056600;
            HEAP32[264150] = 1056592;
            HEAP32[264155] = 1056608;
            HEAP32[264152] = 1056600;
            HEAP32[264157] = 1056616;
            HEAP32[264154] = 1056608;
            HEAP32[264159] = 1056624;
            HEAP32[264156] = 1056616;
            HEAP32[264161] = 1056632;
            HEAP32[264158] = 1056624;
            HEAP32[264163] = 1056640;
            HEAP32[264160] = 1056632;
            HEAP32[264165] = 1056648;
            HEAP32[264162] = 1056640;
            HEAP32[264167] = 1056656;
            HEAP32[264164] = 1056648;
            HEAP32[264166] = 1056656;
            HEAP32[264169] = 1056664;
            HEAP32[264168] = 1056664;
            HEAP32[264171] = 1056672;
            HEAP32[264170] = 1056672;
            HEAP32[264173] = 1056680;
            HEAP32[264172] = 1056680;
            HEAP32[264175] = 1056688;
            HEAP32[264174] = 1056688;
            HEAP32[264177] = 1056696;
            HEAP32[264176] = 1056696;
            HEAP32[264179] = 1056704;
            HEAP32[264178] = 1056704;
            HEAP32[264181] = 1056712;
            HEAP32[264180] = 1056712;
            HEAP32[264183] = 1056720;
            HEAP32[264185] = 1056728;
            HEAP32[264182] = 1056720;
            HEAP32[264187] = 1056736;
            HEAP32[264184] = 1056728;
            HEAP32[264189] = 1056744;
            HEAP32[264186] = 1056736;
            HEAP32[264191] = 1056752;
            HEAP32[264188] = 1056744;
            HEAP32[264193] = 1056760;
            HEAP32[264190] = 1056752;
            HEAP32[264195] = 1056768;
            HEAP32[264192] = 1056760;
            HEAP32[264197] = 1056776;
            HEAP32[264194] = 1056768;
            HEAP32[264199] = 1056784;
            HEAP32[264196] = 1056776;
            HEAP32[264201] = 1056792;
            HEAP32[264198] = 1056784;
            HEAP32[264203] = 1056800;
            HEAP32[264200] = 1056792;
            HEAP32[264205] = 1056808;
            HEAP32[264202] = 1056800;
            HEAP32[264207] = 1056816;
            HEAP32[264204] = 1056808;
            HEAP32[264209] = 1056824;
            HEAP32[264206] = 1056816;
            HEAP32[264211] = 1056832;
            HEAP32[264208] = 1056824;
            HEAP32[264213] = 1056840;
            HEAP32[264210] = 1056832;
            $0_1 = $1_1 + 15 & -8;
            $2_1 = $0_1 - 8 | 0;
            HEAP32[264219] = $2_1;
            HEAP32[264212] = 1056840;
            $4_1 = $4_1 - 40 | 0;
            $0_1 = ($4_1 + ($1_1 - $0_1 | 0) | 0) + 8 | 0;
            HEAP32[264217] = $0_1;
            HEAP32[$2_1 + 4 >> 2] = $0_1 | 1;
            HEAP32[($1_1 + $4_1 | 0) + 4 >> 2] = 40;
            HEAP32[264222] = 2097152;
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
          $0_1 = HEAP32[264223];
          HEAP32[264223] = $0_1 >>> 0 < $1_1 >>> 0 ? $0_1 : $1_1;
          $3_1 = $1_1 + $4_1 | 0;
          $0_1 = 1056576;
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
           $0_1 = 1056576;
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
           HEAP32[264219] = $3_1;
           $8_1 = $4_1 - 40 | 0;
           $0_1 = ($8_1 + ($1_1 - $0_1 | 0) | 0) + 8 | 0;
           HEAP32[264217] = $0_1;
           HEAP32[$3_1 + 4 >> 2] = $0_1 | 1;
           HEAP32[($1_1 + $8_1 | 0) + 4 >> 2] = 40;
           HEAP32[264222] = 2097152;
           $0_1 = ($7_1 - 32 & -8) - 8 | 0;
           $3_1 = $0_1 >>> 0 < $2_1 + 16 >>> 0 ? $2_1 : $0_1;
           HEAP32[$3_1 + 4 >> 2] = 27;
           $8_1 = HEAP32[264145];
           $11_1 = HEAP32[264144];
           $0_1 = HEAP32[264147];
           $10_1 = $3_1 + 16 | 0;
           HEAP32[$10_1 >> 2] = HEAP32[264146];
           HEAP32[$10_1 + 4 >> 2] = $0_1;
           $0_1 = $3_1 + 8 | 0;
           HEAP32[$0_1 >> 2] = $11_1;
           HEAP32[$0_1 + 4 >> 2] = $8_1;
           HEAP32[264147] = $6_1;
           HEAP32[264145] = $4_1;
           HEAP32[264144] = $1_1;
           HEAP32[264146] = $0_1;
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
           $1_1 = HEAP32[264214];
           $4_1 = 1 << ($0_1 >>> 3);
           block37 : {
            if (!($1_1 & $4_1)) {
             HEAP32[264214] = $1_1 | $4_1;
             $0_1 = ($0_1 & 248) + 1056592 | 0;
             $1_1 = $0_1;
             break block37;
            }
            $0_1 = $0_1 & 248;
            $1_1 = $0_1 + 1056592 | 0;
            $0_1 = HEAP32[$0_1 + 1056600 >> 2];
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
          if (HEAP32[264219] == ($3_1 | 0)) {
           break block38
          }
          if (HEAP32[264218] == ($3_1 | 0)) {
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
          $1_1 = HEAP32[264214];
          $2_1 = 1 << ($5_1 >>> 3);
          block41 : {
           if (!($1_1 & $2_1)) {
            HEAP32[264214] = $1_1 | $2_1;
            $5_1 = ($5_1 & 248) + 1056592 | 0;
            $3_1 = $5_1;
            break block41;
           }
           $1_1 = $5_1 & 248;
           $3_1 = $1_1 + 1056592 | 0;
           $5_1 = HEAP32[$1_1 + 1056600 >> 2];
          }
          HEAP32[$3_1 + 8 >> 2] = $0_1;
          HEAP32[$5_1 + 12 >> 2] = $0_1;
          HEAP32[$0_1 + 12 >> 2] = $3_1;
          HEAP32[$0_1 + 8 >> 2] = $5_1;
          break block40;
         }
         $1_1 = $0_1 - $5_1 | 0;
         HEAP32[264217] = $1_1;
         $0_1 = HEAP32[264219];
         $2_1 = $0_1 + $5_1 | 0;
         HEAP32[264219] = $2_1;
         HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
         HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
         $0_1 = $0_1 + 8 | 0;
         break block;
        }
        $0_1 = HEAP32[264218];
        $2_1 = $1_1 - $5_1 | 0;
        block42 : {
         if ($2_1 >>> 0 <= 15) {
          HEAP32[264218] = 0;
          HEAP32[264216] = 0;
          HEAP32[$0_1 + 4 >> 2] = $1_1 | 3;
          $1_1 = $0_1 + $1_1 | 0;
          HEAP32[$1_1 + 4 >> 2] = HEAP32[$1_1 + 4 >> 2] | 1;
          break block42;
         }
         HEAP32[264216] = $2_1;
         $4_1 = $0_1 + $5_1 | 0;
         HEAP32[264218] = $4_1;
         HEAP32[$4_1 + 4 >> 2] = $2_1 | 1;
         HEAP32[$0_1 + $1_1 >> 2] = $2_1;
         HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
        }
        $0_1 = $0_1 + 8 | 0;
        break block;
       }
       HEAP32[$0_1 + 4 >> 2] = $4_1 + $7_1;
       $0_1 = HEAP32[264219];
       $1_1 = $0_1 + 15 & -8;
       $2_1 = $1_1 - 8 | 0;
       HEAP32[264219] = $2_1;
       $4_1 = $4_1 + HEAP32[264217] | 0;
       $1_1 = ($4_1 + ($0_1 - $1_1 | 0) | 0) + 8 | 0;
       HEAP32[264217] = $1_1;
       HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[($0_1 + $4_1 | 0) + 4 >> 2] = 40;
       HEAP32[264222] = 2097152;
       break block32;
      }
      HEAP32[264219] = $0_1;
      $1_1 = HEAP32[264217] + $5_1 | 0;
      HEAP32[264217] = $1_1;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      break block40;
     }
     HEAP32[264218] = $0_1;
     $1_1 = HEAP32[264216] + $5_1 | 0;
     HEAP32[264216] = $1_1;
     HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
     HEAP32[$0_1 + $1_1 >> 2] = $1_1;
    }
    $0_1 = $4_1 + 8 | 0;
    break block;
   }
   $0_1 = 0;
   $1_1 = HEAP32[264217];
   if ($1_1 >>> 0 <= $5_1 >>> 0) {
    break block
   }
   $1_1 = $1_1 - $5_1 | 0;
   HEAP32[264217] = $1_1;
   $0_1 = HEAP32[264219];
   $2_1 = $0_1 + $5_1 | 0;
   HEAP32[264219] = $2_1;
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
    if (($1_1 | 0) == HEAP32[264218]) {
     if ((HEAP32[$2_1 + 4 >> 2] & 3) != 3) {
      break block
     }
     HEAP32[264216] = $0_1;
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
           if (($2_1 | 0) == HEAP32[264219]) {
            break block2
           }
           if (($2_1 | 0) == HEAP32[264218]) {
            break block3
           }
           $4_1 = $2_1;
           $2_1 = $3_1 & -8;
           $57($4_1, $2_1);
           $0_1 = $0_1 + $2_1 | 0;
           HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
           HEAP32[$0_1 + $1_1 >> 2] = $0_1;
           if (HEAP32[264218] != ($1_1 | 0)) {
            break block4
           }
           HEAP32[264216] = $0_1;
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
         $0_1 = HEAP32[264224] - 1 | 0;
         HEAP32[264224] = $0_1;
         if ($0_1) {
          break block1
         }
         $0_1 = HEAP32[264146];
         if ($0_1) {
          break block6
         }
         $0_1 = 4095;
         break block7;
        }
        HEAP32[264219] = $1_1;
        $0_1 = HEAP32[264217] + $0_1 | 0;
        HEAP32[264217] = $0_1;
        HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
        if (HEAP32[264218] == ($1_1 | 0)) {
         HEAP32[264216] = 0;
         HEAP32[264218] = 0;
        }
        $2_1 = HEAP32[264222];
        if ($2_1 >>> 0 >= $0_1 >>> 0) {
         break block1
        }
        $0_1 = HEAP32[264219];
        if (!$0_1) {
         break block1
        }
        $3_1 = HEAP32[264217];
        if ($3_1 >>> 0 < 41) {
         break block8
        }
        $1_1 = 1056576;
        while (1) {
         $4_1 = HEAP32[$1_1 >> 2];
         if ($0_1 >>> 0 >= $4_1 >>> 0 & $0_1 >>> 0 < HEAP32[$1_1 + 4 >> 2] + $4_1 >>> 0) {
          break block8
         }
         $1_1 = HEAP32[$1_1 + 8 >> 2];
         continue;
        };
       }
       HEAP32[264218] = $1_1;
       $0_1 = HEAP32[264216] + $0_1 | 0;
       HEAP32[264216] = $0_1;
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
     HEAP32[264224] = $0_1;
     return;
    }
    $2_1 = HEAP32[264214];
    $3_1 = 1 << ($0_1 >>> 3);
    block9 : {
     if (!($2_1 & $3_1)) {
      HEAP32[264214] = $2_1 | $3_1;
      $0_1 = ($0_1 & 248) + 1056592 | 0;
      $2_1 = $0_1;
      break block9;
     }
     $0_1 = $0_1 & 248;
     $2_1 = $0_1 + 1056592 | 0;
     $0_1 = HEAP32[$0_1 + 1056600 >> 2];
    }
    HEAP32[$2_1 + 8 >> 2] = $1_1;
    HEAP32[$0_1 + 12 >> 2] = $1_1;
    HEAP32[$1_1 + 12 >> 2] = $2_1;
    HEAP32[$1_1 + 8 >> 2] = $0_1;
    return;
   }
   $0_1 = HEAP32[264146];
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
   HEAP32[264224] = $0_1;
   if ($2_1 >>> 0 >= $3_1 >>> 0) {
    break block1
   }
   HEAP32[264222] = -1;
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
       $1_1 = (HEAP32[$0_1 + 28 >> 2] << 2) + 1056448 | 0;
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
     (wasm2js_i32$0 = 1056856, wasm2js_i32$1 = HEAP32[264214] & __wasm_rotl_i32($1_1 >>> 3 | 0)), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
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
  (wasm2js_i32$0 = 1056860, wasm2js_i32$1 = HEAP32[264215] & __wasm_rotl_i32(HEAP32[$0_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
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
     if (($0_1 | 0) == HEAP32[264218]) {
      if ((HEAP32[$2_1 + 4 >> 2] & 3) != 3) {
       break block
      }
      HEAP32[264216] = $1_1;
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
       if (($2_1 | 0) == HEAP32[264219]) {
        break block2
       }
       if (($2_1 | 0) == HEAP32[264218]) {
        break block3
       }
       $4_1 = $2_1;
       $2_1 = $3_1 & -8;
       $57($4_1, $2_1);
       $1_1 = $1_1 + $2_1 | 0;
       HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[$0_1 + $1_1 >> 2] = $1_1;
       if (HEAP32[264218] != ($0_1 | 0)) {
        break block4
       }
       HEAP32[264216] = $1_1;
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
     $2_1 = HEAP32[264214];
     $3_1 = 1 << ($1_1 >>> 3);
     block5 : {
      if (!($2_1 & $3_1)) {
       HEAP32[264214] = $2_1 | $3_1;
       $1_1 = ($1_1 & 248) + 1056592 | 0;
       $2_1 = $1_1;
       break block5;
      }
      $1_1 = $1_1 & 248;
      $2_1 = $1_1 + 1056592 | 0;
      $1_1 = HEAP32[$1_1 + 1056600 >> 2];
     }
     HEAP32[$2_1 + 8 >> 2] = $0_1;
     HEAP32[$1_1 + 12 >> 2] = $0_1;
     HEAP32[$0_1 + 12 >> 2] = $2_1;
     HEAP32[$0_1 + 8 >> 2] = $1_1;
     return;
    }
    HEAP32[264219] = $0_1;
    $1_1 = HEAP32[264217] + $1_1 | 0;
    HEAP32[264217] = $1_1;
    HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
    if (HEAP32[264218] != ($0_1 | 0)) {
     break block1
    }
    HEAP32[264216] = 0;
    HEAP32[264218] = 0;
   }
   return;
  }
  HEAP32[264218] = $0_1;
  $1_1 = HEAP32[264216] + $1_1 | 0;
  HEAP32[264216] = $1_1;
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
  $3_1 = ($0_1 << 2) + 1056448 | 0;
  $4_1 = 1 << $0_1;
  if (!($4_1 & HEAP32[264215])) {
   HEAP32[$3_1 >> 2] = $2_1;
   HEAP32[$2_1 + 24 >> 2] = $3_1;
   HEAP32[$2_1 + 12 >> 2] = $2_1;
   HEAP32[$2_1 + 8 >> 2] = $2_1;
   HEAP32[264215] = $4_1 | HEAP32[264215];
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
  HEAP32[$0_1 + 4 >> 2] = 11;
  $87(1048990, $0_1, 1050104);
  wasm2js_trap();
 }
 
 function $61($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0;
  $0_1 = global$0 - 16 | 0;
  global$0 = $0_1;
  $3_1 = FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1052856, 11) | 0;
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
     $3_1 = FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1053385, 2) | 0;
     break block;
    }
    $3_1 = FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1053312, 1) | 0;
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
  $1_1 = HEAP32[263166];
  HEAP32[$0_1 + 8 >> 2] = 0 | HEAP32[263165];
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $1_1 = HEAP32[263164];
  HEAP32[$0_1 >> 2] = HEAP32[263163];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
 }
 
 function $63($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $1_1 = HEAP32[263162];
  HEAP32[$0_1 + 8 >> 2] = 0 | HEAP32[263161];
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $1_1 = HEAP32[263160];
  HEAP32[$0_1 >> 2] = HEAP32[263159];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
 }
 
 function $64($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  if (HEAP32[$0_1 >> 2] != -1) {
   return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], HEAP32[$0_1 + 4 >> 2], HEAP32[$0_1 + 8 >> 2]) | 0
  }
  $0_1 = HEAP32[HEAP32[$0_1 + 12 >> 2] >> 2];
  return $89(HEAP32[$1_1 >> 2], HEAP32[$1_1 + 4 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $65($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP32[$0_1 + 4 >> 2] = 1052840;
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
  HEAP32[$0_1 + 4 >> 2] = 1052840;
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
   $114(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1);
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
   $89($2_1 + 20 | 0, 1052556, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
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
  HEAP32[$0_1 + 4 >> 2] = 1052868;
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
   $89($2_1 + 16 | 0, 1052556, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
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
  HEAP32[$0_1 + 4 >> 2] = 1052868;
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
  return $89($0_1, 1052556, $1_1, $2_1) | 0;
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
  $87(1052940, 35, 1052960);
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
  $0_1 = HEAP32[264107];
  FUNCTION_TABLE[($0_1 ? $0_1 : 10) | 0]($1_1, $2_1);
  wasm2js_trap();
 }
 
 function $78($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1053120, 5) | 0;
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
   $114(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1);
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
  return 0;
 }
 
 function $81($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $89($0_1, 1052976, $1_1, $2_1) | 0;
 }
 
 function $82($0_1, $1_1, $2_1) {
  $87($0_1, $1_1 << 1 | 1, $2_1);
  wasm2js_trap();
 }
 
 function $83($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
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
        HEAP32[$5_1 + 4 >> 2] = 1053248;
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
       HEAP32[$5_1 + 28 >> 2] = 1053708;
       HEAP16[$5_1 + 24 >> 1] = 2;
       break block4;
      }
      HEAP16[$5_1 + 24 >> 1] = 2;
      HEAP32[$5_1 + 20 >> 2] = 1;
      HEAP32[$5_1 + 16 >> 2] = 1053708;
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
   $82(1053734, 33, 1053768);
   wasm2js_trap();
  }
  $82(1053784, 31, 1053816);
  wasm2js_trap();
 }
 
 function $84($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $4_1 = HEAPU16[$0_1 + 12 >> 1];
  block : {
   if (!$4_1) {
    $1_1 = $97(HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2], $1_1);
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
     $1_1 = $97(HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2], $3_1);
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
    if ($97($7_1, $6_1, $3_1)) {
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
 
 function $85($0_1, $1_1, $2_1) {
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
            $1_1 = HEAP32[$5_1 + 1053888 >> 2];
            $5_1 = HEAP32[$5_1 + 1053892 >> 2];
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
            $113($11_1, $1_1, $8_1, $4_1, $3_1);
            $113($15_1 + 16 | 0, $1_1, $8_1, $14_1, $7_1);
            $113($15_1, $1_1, $8_1, $17_1, $9_1);
            $1_1 = 0 - ($26_1 + HEAPU16[$13_1 + 1053896 >> 1] | 0) | 0;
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
            $5_1 = HEAPU16[$13_1 + 1053898 >> 1];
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
           $82(1055184, 28, 1055360);
           wasm2js_trap();
          }
          $82(1055376, 29, 1055408);
          wasm2js_trap();
         }
         $82(1055424, 28, 1055452);
         wasm2js_trap();
        }
        $82(1055668, 54, 1055724);
        wasm2js_trap();
       }
       $82(1055596, 55, 1055652);
       wasm2js_trap();
      }
      $82(1055484, 45, 1055532);
      wasm2js_trap();
     }
     $1_1 = $8_1 >>> 0 < 1e5;
     $22_1 = $1_1 ? 4 : 5;
     $18_1 = $1_1 ? 1e4 : 1e5;
     break block8;
    }
    $91($1_1, 81, 1055296);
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
             $106(1055548);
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
          $91(17, 17, 1055564);
          wasm2js_trap();
         }
         $91($1_1, 17, 1055580);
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
  HEAP32[$0_1 + 4 >> 2] = 1053144;
  HEAP32[$0_1 >> 2] = $1_1 + 8;
  HEAP32[$0_1 + 12 >> 2] = 1053144;
  HEAP32[$0_1 + 8 >> 2] = $1_1 + 12;
  HEAP32[$0_1 + 20 >> 2] = HEAP32[264094];
  HEAP32[$0_1 + 16 >> 2] = HEAP32[264091];
  HEAP32[$0_1 + 48 >> 2] = $0_1 + 8;
  HEAP32[$0_1 + 52 >> 2] = 32;
  HEAP32[$0_1 + 40 >> 2] = $0_1;
  HEAP32[$0_1 + 44 >> 2] = 32;
  HEAP32[$0_1 + 32 >> 2] = $0_1 + 16;
  HEAP32[$0_1 + 36 >> 2] = 34;
  $87(1048876, $0_1 + 32 | 0, 1053316);
  wasm2js_trap();
 }
 
 function $86($0_1, $1_1, $2_1) {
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
               $115($8_1 + 8 | 0, 0, 152);
               HEAP32[$8_1 + 164 >> 2] = $7_1;
               $1_1 = $13_1;
               HEAP32[$8_1 + 168 >> 2] = $1_1;
               HEAP32[$8_1 + 324 >> 2] = $1_1 ? 2 : 1;
               $115($8_1 + 172 | 0, 0, 152);
               HEAP32[$8_1 + 328 >> 2] = $12_1;
               $1_1 = $4_1;
               HEAP32[$8_1 + 332 >> 2] = $1_1;
               HEAP32[$8_1 + 488 >> 2] = $1_1 ? 2 : 1;
               $115($8_1 + 336 | 0, 0, 152);
               $115($8_1 + 496 | 0, 0, 156);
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
                 $93($8_1, $11_1);
                 $93($8_1 + 164 | 0, $11_1);
                 $93($8_1 + 328 | 0, $11_1);
                 break block4;
                }
                $93($8_1 + 492 | 0, 0 - $11_1 << 16 >> 16);
               }
               block5 : {
                if (($15_1 | 0) < 0) {
                 $1_1 = 0 - $15_1 & 65535;
                 $108($8_1, $1_1);
                 $108($8_1 + 164 | 0, $1_1);
                 $108($8_1 + 328 | 0, $1_1);
                 break block5;
                }
                $108($8_1 + 492 | 0, $3_1 & 32767);
               }
               $114($8_1 + 1148 | 0, $8_1, 164);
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
                     $90(0, $5_1, 40, 1053388);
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
               $114($3_1, $1_1, 164);
               $21_1 = $93($3_1, 1);
               $3_1 = $8_1 + 820 | 0;
               $114($3_1, $1_1, 164);
               $22_1 = $93($3_1, 2);
               $3_1 = $8_1 + 984 | 0;
               $114($3_1, $1_1, 164);
               block54 : {
                block44 : {
                 block43 : {
                  $23_1 = $93($3_1, 3);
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
                    $114($8_1 + 1148 | 0, $8_1, 164);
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
                 $93($8_1, 1);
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
                 $115($1_1 + 2 | 0, 48, $9_1);
                 break block54;
                }
                HEAP8[$2_1 | 0] = 49;
                if ($6_1) {
                 $115($2_1 + 1 | 0, 48, $6_1)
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
               $90(0, $12_1, 17, 1055996);
               wasm2js_trap();
              }
              $82(1055184, 28, 1055900);
              wasm2js_trap();
             }
             $82(1055376, 29, 1055916);
             wasm2js_trap();
            }
            $82(1055424, 28, 1055932);
            wasm2js_trap();
           }
           $82(1055668, 54, 1056028);
           wasm2js_trap();
          }
          $82(1055596, 55, 1056012);
          wasm2js_trap();
         }
         $91(17, 17, 1055964);
         wasm2js_trap();
        }
        $91($12_1, 17, 1055980);
        wasm2js_trap();
       }
       HEAP16[$0_1 + 8 >> 1] = $15_1;
       HEAP32[$0_1 + 4 >> 2] = $12_1;
       HEAP32[$0_1 >> 2] = $2_1;
       global$0 = $8_1 + 1312 | 0;
       return;
      }
      $90(0, $4_1, 40, 1053388);
      wasm2js_trap();
     }
     $91(40, 40, 1053388);
     wasm2js_trap();
    }
    $90(0, $1_1, 40, 1053388);
    wasm2js_trap();
   }
   $82(1053359, 26, 1053388);
   wasm2js_trap();
  }
  $90(0, $3_1, 40, 1053388);
  wasm2js_trap();
 }
 
 function $87($0_1, $1_1, $2_1) {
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
   $51($2_1, 1052580, HEAP32[$1_1 + 4 >> 2], HEAPU8[$0_1 + 8 | 0], HEAPU8[$0_1 + 9 | 0]);
   wasm2js_trap();
  }
  HEAP32[$0_1 >> 2] = -1;
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $2_1 = $0_1;
  $0_1 = HEAP32[$1_1 + 8 >> 2];
  $51($2_1, 1052608, HEAP32[$1_1 + 4 >> 2], HEAPU8[$0_1 + 8 | 0], HEAPU8[$0_1 + 9 | 0]);
  wasm2js_trap();
 }
 
 function $88($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return $98($1_1, HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $89($0_1, $1_1, $2_1, $3_1) {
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
 
 function $90($0_1, $1_1, $2_1, $3_1) {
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
    $87(1048581, $4_1 + 16 | 0, $3_1);
    wasm2js_trap();
   }
   HEAP32[$4_1 + 8 >> 2] = $0_1;
   HEAP32[$4_1 + 12 >> 2] = $2_1;
   HEAP32[$4_1 + 24 >> 2] = $4_1 + 12;
   HEAP32[$4_1 + 28 >> 2] = 35;
   HEAP32[$4_1 + 16 >> 2] = $4_1 + 8;
   HEAP32[$4_1 + 20 >> 2] = 35;
   $87(1048676, $4_1 + 16 | 0, $3_1);
   wasm2js_trap();
  }
  HEAP32[$4_1 + 8 >> 2] = $1_1;
  HEAP32[$4_1 + 12 >> 2] = $2_1;
  HEAP32[$4_1 + 24 >> 2] = $4_1 + 12;
  HEAP32[$4_1 + 28 >> 2] = 35;
  HEAP32[$4_1 + 16 >> 2] = $4_1 + 8;
  HEAP32[$4_1 + 20 >> 2] = 35;
  $87(1048733, $4_1 + 16 | 0, $3_1);
  wasm2js_trap();
 }
 
 function $91($0_1, $1_1, $2_1) {
  var $3_1 = 0;
  $3_1 = global$0 - 32 | 0;
  global$0 = $3_1;
  HEAP32[$3_1 + 12 >> 2] = $1_1;
  HEAP32[$3_1 + 8 >> 2] = $0_1;
  HEAP32[$3_1 + 24 >> 2] = $3_1 + 8;
  HEAP32[$3_1 + 28 >> 2] = 35;
  HEAP32[$3_1 + 16 >> 2] = $3_1 + 12;
  HEAP32[$3_1 + 20 >> 2] = 35;
  $87(1048621, $3_1 + 16 | 0, $2_1);
  wasm2js_trap();
 }
 
 function $92($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0;
  $9_1 = global$0 - 160 | 0;
  global$0 = $9_1;
  $115($9_1, 0, 160);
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
      $91($1_1, 40, 1053388);
      wasm2js_trap();
     }
     $91($1_1, 40, 1053388);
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
     $91($3_1, 40, 1053388);
     wasm2js_trap();
    }
    $91($3_1, 40, 1053388);
    wasm2js_trap();
   }
   $114($0_1, $9_1, 160);
   HEAP32[$0_1 + 160 >> 2] = $8_1;
   global$0 = $9_1 + 160 | 0;
   return;
  }
  $90(0, $5_1, 40, 1053388);
  wasm2js_trap();
 }
 
 function $93($0_1, $1_1) {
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
        $115($0_1, 0, $1_1);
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
       $91($1_1, 40, 1053388);
       wasm2js_trap();
      }
      $91($3_1, 40, 1053388);
      wasm2js_trap();
     }
     $91($6_1, 40, 1053388);
     wasm2js_trap();
    }
    $82(1053404, 29, 1053388);
    wasm2js_trap();
   }
   $91($2_1, 40, 1053388);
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
 
 function $94($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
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
     $6_1 = $95($2_1, $3_1);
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
      if ($96($12_1, $13_1, $11_1, $2_1, $3_1)) {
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
     if ($96($0_1, $8_1, $11_1, $2_1, $3_1)) {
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
   if ($96($1_1, $0_1, $11_1, $2_1, $3_1)) {
    break block6
   }
   $7_1 = FUNCTION_TABLE[HEAP32[$0_1 + 12 >> 2]]($1_1, $4_1, $5_1) | 0;
  }
  return $7_1;
 }
 
 function $95($0_1, $1_1) {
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
 
 function $96($0_1, $1_1, $2_1, $3_1, $4_1) {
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
 
 function $97($0_1, $1_1, $2_1) {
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
             if (FUNCTION_TABLE[$3_1 | 0]($0_1, 1053433, 64) | 0) {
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
      if (FUNCTION_TABLE[HEAP32[$1_1 + 12 >> 2]]($0_1, 1053433, $2_1) | 0) {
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
 
 function $98($0_1, $1_1, $2_1) {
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
         $4_1 = $95($1_1, $2_1);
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
 
 function $99($0_1, $1_1) {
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
    $7_1 = HEAPU8[$7_1 + 1053508 | 0] | HEAPU8[$7_1 + 1053509 | 0] << 8;
    HEAP8[$4_1 | 0] = $7_1;
    HEAP8[$4_1 + 1 | 0] = $7_1 >>> 8;
    $2_1 = $2_1 - 2 | 0;
    $4_1 = ($9_1 - Math_imul($10_1, 100) & 65535) << 1;
    $4_1 = HEAPU8[$4_1 + 1053508 | 0] | HEAPU8[$4_1 + 1053509 | 0] << 8;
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
   $2_1 = HEAPU8[$2_1 + 1053508 | 0] | HEAPU8[$2_1 + 1053509 | 0] << 8;
   HEAP8[$6_1 | 0] = $2_1;
   HEAP8[$6_1 + 1 | 0] = $2_1 >>> 8;
  }
  if (!($0_1 ? 0 : $8_1)) {
   $3_1 = $3_1 - 1 | 0;
   HEAP8[$3_1 + ($5_1 + 6 | 0) | 0] = HEAPU8[($0_1 << 1) + 1053509 | 0];
  }
  $0_1 = $94($1_1, 1, 1, 0, ($5_1 + 6 | 0) + $3_1 | 0, 10 - $3_1 | 0);
  global$0 = $5_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $100($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  HEAP32[$1_1 >> 2] = $1_1 + 15;
  HEAP32[$1_1 + 4 >> 2] = 36;
  $87(1049069, $1_1, $0_1);
  wasm2js_trap();
 }
 
 function $101($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return $98($1_1, 1056338, 24) | 0;
 }
 
 function $102($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  HEAP32[$1_1 >> 2] = $1_1 + 15;
  HEAP32[$1_1 + 4 >> 2] = 37;
  $87(1049069, $1_1, $0_1);
  wasm2js_trap();
 }
 
 function $103($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return $98($1_1, 1056306, 32) | 0;
 }
 
 function $104($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$0_1 + 4 >> 2] + 12 >> 2]](HEAP32[$0_1 >> 2], $1_1) | 0;
 }
 
 function $105($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return $89(HEAP32[$1_1 >> 2], HEAP32[$1_1 + 4 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $106($0_1) {
  $87(1053709, 51, $0_1);
  wasm2js_trap();
 }
 
 function $107($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1, $9_1, $10_1, $11_1) {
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
          $115($7_1 + 1 | 0, 48, $5_1);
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
         $115($1_1 + 1 | 0, 48, $6_1);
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
       $90(0, $3_1, $2_1, 1056240);
       wasm2js_trap();
      }
      if ($2_1 >>> 0 >= $3_1 >>> 0) {
       break block7
      }
      $90(0, $3_1, $2_1, 1056272);
      wasm2js_trap();
     }
     HEAP32[$0_1 >> 2] = 0;
     return;
    }
    $90(0, $3_1, $2_1, 1056256);
    wasm2js_trap();
   }
   HEAP16[$0_1 + 8 >> 1] = $4_1;
   HEAP32[$0_1 + 4 >> 2] = $3_1;
   HEAP32[$0_1 >> 2] = $1_1;
   return;
  }
  HEAP32[$0_1 >> 2] = 0;
 }
 
 function $108($0_1, $1_1) {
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
      $9_1 = HEAP32[($2_1 << 2) + 1056044 >> 2] >>> $2_1 | 0;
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
     $1_1 = HEAP32[($1_1 << 2) + 1056044 >> 2];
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
      $92($0_1, 1056084, 2)
     }
     if ($1_1 & 32) {
      $92($0_1, 1056092, 3)
     }
     if ($1_1 & 64) {
      $92($0_1, 1056104, 5)
     }
     if ($1_1 & 128) {
      $92($0_1, 1056124, 10)
     }
     if ($1_1 & 256) {
      $92($0_1, 1056164, 19)
     }
     $93($0_1, $1_1);
     return;
    }
    break block3;
   }
   $90(0, $7_1, 40, 1053388);
   wasm2js_trap();
  }
  $91(40, 40, 1053388);
  wasm2js_trap();
 }
 
 function $109($0_1, $1_1) {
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
   $2_1 = HEAPU8[$2_1 + 1053508 | 0] | HEAPU8[$2_1 + 1053509 | 0] << 8;
   HEAP8[$3_1 + 14 | 0] = $2_1;
   HEAP8[$3_1 + 15 | 0] = $2_1 >>> 8;
   $2_1 = 1;
  }
  if (!($4_1 ? 0 : $0_1)) {
   $2_1 = $2_1 - 1 | 0;
   HEAP8[$2_1 + ($3_1 + 13 | 0) | 0] = HEAPU8[($4_1 << 1) + 1053509 | 0];
  }
  $0_1 = $94($1_1, 1, 1, 0, ($3_1 + 13 | 0) + $2_1 | 0, 3 - $2_1 | 0);
  global$0 = $3_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $110($0_1, $1_1) {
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
    $3_1 = HEAPU8[$3_1 + 1053508 | 0] | HEAPU8[$3_1 + 1053509 | 0] << 8;
    HEAP8[$8_1 | 0] = $3_1;
    HEAP8[$8_1 + 1 | 0] = $3_1 >>> 8;
    $8_1 = $11_1 - 2 | 0;
    $3_1 = ($12_1 - Math_imul($13_1, 100) & 65535) << 1;
    $3_1 = HEAPU8[$3_1 + 1053508 | 0] | HEAPU8[$3_1 + 1053509 | 0] << 8;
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
   $2_1 = HEAPU8[$2_1 + 1053508 | 0] | HEAPU8[$2_1 + 1053509 | 0] << 8;
   HEAP8[$6_1 | 0] = $2_1;
   HEAP8[$6_1 + 1 | 0] = $2_1 >>> 8;
   $5_1 = 0;
  }
  if (!(!($0_1 | $5_1) & ($9_1 | $10_1) != 0)) {
   $4_1 = $4_1 - 1 | 0;
   HEAP8[$4_1 + ($7_1 + 12 | 0) | 0] = HEAPU8[($0_1 << 1) + 1053509 | 0];
  }
  $0_1 = $9_1;
  if (($0_1 | 0) > 0) {
   $0_1 = 1
  } else {
   $0_1 = ($0_1 | 0) >= 0
  }
  $0_1 = $94($1_1, $0_1, 1, 0, ($7_1 + 12 | 0) + $4_1 | 0, 20 - $4_1 | 0);
  global$0 = $7_1 + 32 | 0;
  return $0_1 | 0;
 }
 
 function $111($0_1, $1_1) {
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
       $4_1 = HEAPU8[$4_1 + 1053508 | 0] | HEAPU8[$4_1 + 1053509 | 0] << 8;
       HEAP8[$8_1 | 0] = $4_1;
       HEAP8[$8_1 + 1 | 0] = $4_1 >>> 8;
       $8_1 = $10_1 - 2 | 0;
       $4_1 = ($12_1 - Math_imul($13_1, 100) & 65535) << 1;
       $4_1 = HEAPU8[$4_1 + 1053508 | 0] | HEAPU8[$4_1 + 1053509 | 0] << 8;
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
      $2_1 = HEAPU8[$2_1 + 1053508 | 0] | HEAPU8[$2_1 + 1053509 | 0] << 8;
      HEAP8[$5_1 | 0] = $2_1;
      HEAP8[$5_1 + 1 | 0] = $2_1 >>> 8;
      $2_1 = 0;
     }
     if (!(!($2_1 | $3_1) & ($9_1 | $14_1) != 0)) {
      $0_1 = $0_1 - 1 | 0;
      HEAP8[$0_1 + ($7_1 + 12 | 0) | 0] = HEAPU8[($3_1 << 1) + 1053509 | 0];
     }
     $0_1 = $94($1_1, 1, 1, 0, ($7_1 + 12 | 0) + $0_1 | 0, 20 - $0_1 | 0);
     global$0 = $7_1 + 32 | 0;
     break block1;
    }
    $3_1 = HEAP32[$2_1 >> 2];
    $2_1 = HEAP32[$2_1 + 4 >> 2];
    $0_1 = 0;
    while (1) {
     HEAP8[($0_1 + $6_1 | 0) + 15 | 0] = HEAPU8[($3_1 & 15) + 1053125 | 0];
     $0_1 = $0_1 - 1 | 0;
     $5_1 = $2_1;
     $2_1 = $2_1 >>> 4 | 0;
     $3_1 = ($5_1 & 15) << 28 | $3_1 >>> 4;
     if ($2_1 | $3_1) {
      continue
     }
     break;
    };
    $0_1 = $94($1_1, 1, 1056288, 2, ($0_1 + $6_1 | 0) + 16 | 0, 0 - $0_1 | 0);
    break block1;
   }
   $3_1 = HEAP32[$2_1 >> 2];
   $2_1 = HEAP32[$2_1 + 4 >> 2];
   $0_1 = 0;
   while (1) {
    HEAP8[($0_1 + $6_1 | 0) + 15 | 0] = HEAPU8[($3_1 & 15) + 1056290 | 0];
    $0_1 = $0_1 - 1 | 0;
    $5_1 = $2_1;
    $2_1 = $2_1 >>> 4 | 0;
    $3_1 = ($5_1 & 15) << 28 | $3_1 >>> 4;
    if ($2_1 | $3_1) {
     continue
    }
    break;
   };
   $0_1 = $94($1_1, 1, 1056288, 2, ($0_1 + $6_1 | 0) + 16 | 0, 0 - $0_1 | 0);
  }
  global$0 = $6_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $112($0_1, $1_1) {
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
           $85($0_1 + 32 | 0, $0_1 + 96 | 0, $0_1 + 15 | 0);
           $3_1 = ($2_1 | 0) < 0;
           $11_1 = $3_1 ? 1053239 : 1;
           $3_1 = $3_1 ? 1053239 : 1053240;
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
          $7_1 = $4_1 ? ($5_1 ? 1053239 : 1053240) : $5_1 ? 1053239 : 1;
          $4_1 = $4_1 | $2_1 >>> 31;
          if (($3_1 | 0) != 2) {
           break block9
          }
          HEAP16[$0_1 + 32 >> 1] = 2;
          break block10;
         }
         $86($0_1 + 80 | 0, $0_1 + 96 | 0, $0_1 + 15 | 0);
        }
        $7_1 = $4_1 ? $3_1 : $11_1;
        $4_1 = $2_1 | $4_1;
        $83($0_1, HEAP32[$0_1 + 80 >> 2], HEAP32[$0_1 + 84 >> 2], HEAPU16[$0_1 + 88 >> 1], 1, $0_1 + 32 | 0);
        $9_1 = HEAP32[$0_1 + 4 >> 2];
        $3_1 = HEAP32[$0_1 >> 2];
        break block11;
       }
       HEAP32[$0_1 + 40 >> 2] = 3;
       HEAP32[$0_1 + 36 >> 2] = 1053241;
       HEAP16[$0_1 + 32 >> 1] = 2;
       $7_1 = 1;
       $4_1 = 0;
       $9_1 = 1;
       $3_1 = $0_1 + 32 | 0;
       break block11;
      }
      HEAP32[$0_1 + 40 >> 2] = 3;
      HEAP32[$0_1 + 36 >> 2] = 1053244;
      HEAP16[$0_1 + 32 >> 1] = 2;
      $3_1 = $0_1 + 32 | 0;
      break block11;
     }
     HEAP32[$0_1 + 48 >> 2] = 1;
     HEAP16[$0_1 + 44 >> 1] = 0;
     $9_1 = 2;
     HEAP32[$0_1 + 40 >> 2] = 2;
     HEAP32[$0_1 + 36 >> 2] = 1053248;
     $3_1 = $0_1 + 32 | 0;
    }
    HEAP32[$0_1 + 92 >> 2] = $9_1;
    HEAP32[$0_1 + 88 >> 2] = $3_1;
    HEAP32[$0_1 + 84 >> 2] = $4_1;
    HEAP32[$0_1 + 80 >> 2] = $7_1;
    $1_1 = $84($1_1, $0_1 + 80 | 0);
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
            $85($0_1 + 96 | 0, $0_1 + 112 | 0, $0_1 + 7 | 0);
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
           $3_1 = $6_1 ? ($3_1 ? 1053239 : 1053240) : $3_1 ? 1053239 : 1;
           $4_1 = $6_1 | $2_1 >>> 31;
           if (($5_1 | 0) == 2) {
            break block20
           }
           HEAP32[$0_1 + 32 >> 2] = 3;
           HEAP32[$0_1 + 28 >> 2] = 1053244;
           HEAP16[$0_1 + 24 >> 1] = 2;
           break block21;
          }
          $86($0_1 + 144 | 0, $0_1 + 112 | 0, $0_1 + 7 | 0);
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
         $4_1 = $11_1 ? 1053239 : 1;
         $11_1 = $11_1 ? 1053239 : 1053240;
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
         HEAP32[$0_1 + 40 >> 2] = 1053708;
         HEAP16[$0_1 + 36 >> 1] = 2;
         HEAP32[$0_1 + 44 >> 2] = 1;
         HEAP32[$0_1 + 52 >> 2] = $3_1 + 1;
         $9_1 = 5;
         break block24;
        }
        HEAP32[$0_1 + 32 >> 2] = 3;
        HEAP32[$0_1 + 28 >> 2] = 1053241;
        HEAP16[$0_1 + 24 >> 1] = 2;
        $3_1 = 1;
        $4_1 = 0;
        $9_1 = 1;
        break block21;
       }
       HEAP32[$0_1 + 32 >> 2] = 3;
       HEAP16[$0_1 + 24 >> 1] = 2;
       HEAP32[$0_1 + 28 >> 2] = 1053250;
       break block21;
      }
      $82(1053734, 33, 1053848);
      wasm2js_trap();
     }
     $82(1053784, 31, 1053864);
     wasm2js_trap();
    }
    $3_1 = $6_1 ? $11_1 : $4_1;
    $4_1 = $6_1 | $10_1;
    HEAP16[$7_1 + 12 >> 1] = 1;
    HEAP16[$7_1 >> 1] = 2;
    $5_1 = ($2_1 | 0) <= 0;
    HEAP32[$7_1 + 8 >> 2] = $5_1 ? 2 : 1;
    HEAP32[$7_1 + 4 >> 2] = $5_1 ? 1053882 : 1053880;
    $5_1 = $2_1 - 1 | 0;
    $2_1 = $5_1 >> 31;
    HEAP16[$7_1 + 14 >> 1] = ($2_1 ^ $5_1) - $2_1;
   }
   HEAP32[$0_1 + 108 >> 2] = $9_1;
   HEAP32[$0_1 + 100 >> 2] = $4_1;
   HEAP32[$0_1 + 96 >> 2] = $3_1;
   HEAP32[$0_1 + 104 >> 2] = $0_1 + 24;
   $1_1 = $84($1_1, $0_1 + 96 | 0);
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
     $82(1053256, 37, 1053296);
     wasm2js_trap();
    }
    block32 : {
     block31 : {
      $3_1 = $0_1 - 2 & 255;
      if ($3_1) {
       $0_1 = 1;
       $1_1 = ($2_1 | 0) < 0;
       $1_1 = $26_1 ? ($1_1 ? 1053239 : 1053240) : $1_1 ? 1053239 : 1;
       $9_1 = $2_1 >>> 31 | $26_1;
       if (($3_1 | 0) != 2) {
        break block31
       }
       HEAP16[$10_1 + 1040 >> 1] = 2;
       if ($24_1) {
        break block32
       }
       HEAP32[$10_1 + 1048 >> 2] = 1;
       HEAP32[$10_1 + 1044 >> 2] = 1053247;
       $3_1 = $10_1 + 1040 | 0;
       break block33;
      }
      HEAP32[$10_1 + 1048 >> 2] = 3;
      HEAP32[$10_1 + 1044 >> 2] = 1053241;
      HEAP16[$10_1 + 1040 >> 1] = 2;
      $1_1 = 1;
      $9_1 = 0;
      $0_1 = 1;
      $3_1 = $10_1 + 1040 | 0;
      break block33;
     }
     HEAP32[$10_1 + 1048 >> 2] = 3;
     HEAP32[$10_1 + 1044 >> 2] = 1053244;
     HEAP16[$10_1 + 1040 >> 1] = 2;
     $3_1 = $10_1 + 1040 | 0;
     break block33;
    }
    HEAP32[$10_1 + 1056 >> 2] = $24_1;
    HEAP16[$10_1 + 1052 >> 1] = 0;
    $0_1 = 2;
    HEAP32[$10_1 + 1048 >> 2] = 2;
    HEAP32[$10_1 + 1044 >> 2] = 1053248;
    $3_1 = $10_1 + 1040 | 0;
    break block33;
   }
   $1_1 = ($2_1 | 0) < 0;
   $35_1 = $1_1 ? 1053239 : 1;
   $36_1 = $1_1 ? 1053239 : 1053240;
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
           $6_1 = HEAP32[$3_1 + 1053888 >> 2];
           $9_1 = HEAP32[$3_1 + 1053892 >> 2];
           $11_1 = $0_1;
           $3_1 = $2_1 & 31;
           if (($2_1 & 63) >>> 0 >= 32) {
            $1_1 = $0_1 << $3_1;
            $0_1 = 0;
           } else {
            $1_1 = (1 << $3_1) - 1 & $11_1 >>> 32 - $3_1 | $1_1 << $3_1;
            $0_1 = $11_1 << $3_1;
           }
           $113($21_1, $6_1, $9_1, $0_1, $1_1);
           $2_1 = HEAP32[$21_1 + 4 >> 2] >>> 31 | 0;
           $3_1 = $2_1 + HEAP32[$21_1 + 8 >> 2] | 0;
           $1_1 = HEAP32[$21_1 + 12 >> 2];
           $1_1 = $2_1 >>> 0 > $3_1 >>> 0 ? $1_1 + 1 | 0 : $1_1;
           $11_1 = $1_1;
           $6_1 = $3_1;
           $15_1 = -64 - ($4_1 + HEAPU16[$5_1 + 1053896 >> 1] | 0) | 0;
           $0_1 = $15_1 & 31;
           if (($15_1 & 63) >>> 0 >= 32) {
            $0_1 = $1_1 >>> $0_1 | 0
           } else {
            $0_1 = ((1 << $0_1) - 1 & $1_1) << 32 - $0_1 | $3_1 >>> $0_1
           }
           $18_1 = HEAPU16[$5_1 + 1053898 >> 1];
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
            if (HEAPU32[($12_1 << 2) + 1056040 >> 2] > $0_1 >>> 0) {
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
          $82(1055184, 28, 1055212);
          wasm2js_trap();
         }
         $82(1055228, 36, 1055264);
         wasm2js_trap();
        }
        $82(1053734, 33, 1055280);
        wasm2js_trap();
       }
       $91($3_1, 81, 1055296);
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
          $106(1055312);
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
         $107($8_1, $17_1, $12_1, 0, $18_1, $14_1, $3_1, $5_1, $0_1, $1_1, $19_1, $9_1);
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
        $107($8_1, $17_1, $12_1, $15_1, $18_1, $14_1, $3_1, $5_1, $19_1, $9_1, $11_1, $0_1);
        break block43;
       }
       $91($12_1, $12_1, 1055328);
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
      $107($8_1, $17_1, $12_1, $15_1, $18_1, $14_1, $11_1, $1_1, $0_1, $6_1, $19_1, $9_1);
      break block43;
     }
     $91($1_1, $12_1, 1055344);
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
                    $115($8_1 + 20 | 0, 0, 152);
                    $115($8_1 + 180 | 0, 0, 156);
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
                      $93($8_1 + 12 | 0, $2_1);
                      break block50;
                     }
                     $93($8_1 + 176 | 0, 0 - $2_1 << 16 >> 16);
                    }
                    block51 : {
                     if (($17_1 | 0) < 0) {
                      $108($8_1 + 12 | 0, 0 - $17_1 & 65535);
                      break block51;
                     }
                     $108($8_1 + 176 | 0, $1_1 & 32767);
                    }
                    $114($8_1 + 668 | 0, $8_1 + 176 | 0, 164);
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
                    $3_1 = HEAP32[($7_1 << 2) + 1056044 >> 2] << 1;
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
                    $114($1_1, $0_1, 164);
                    $25_1 = $93($1_1, 1);
                    $1_1 = $8_1 + 504 | 0;
                    $114($1_1, $0_1, 164);
                    $20_1 = $93($1_1, 2);
                    $1_1 = $8_1 + 668 | 0;
                    $114($1_1, $0_1, 164);
                    $38_1 = $8_1 + 172 | 0;
                    $39_1 = $8_1 + 336 | 0;
                    $40_1 = $8_1 + 500 | 0;
                    $41_1 = $8_1 + 664 | 0;
                    $30_1 = $93($1_1, 3);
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
                     $91($12_1, $12_1, 1055836);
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
                     $115($3_1 + $15_1 | 0, 48, $0_1);
                    }
                    HEAP16[$19_1 + 8 >> 1] = $17_1;
                    HEAP32[$19_1 + 4 >> 2] = $16_1;
                    break block92;
                   }
                   $82(1055184, 28, 1055740);
                   wasm2js_trap();
                  }
                  $82(1055376, 29, 1055756);
                  wasm2js_trap();
                 }
                 $82(1055424, 28, 1055772);
                 wasm2js_trap();
                }
                $82(1055668, 54, 1055884);
                wasm2js_trap();
               }
               $82(1055596, 55, 1055868);
               wasm2js_trap();
              }
              $82(1053332, 27, 1053388);
              wasm2js_trap();
             }
             $90($3_1, $16_1, $12_1, 1055852);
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
                  $115($1_1 + 1 | 0, 48, $3_1);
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
                  $115($15_1 + 1 | 0, 48, $1_1);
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
                $91($1_1, $12_1, 1055788);
                wasm2js_trap();
               }
               $90(0, $0_1, $12_1, 1055804);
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
            $90(0, $0_1, $12_1, 1055820);
            wasm2js_trap();
           }
           HEAP32[$19_1 >> 2] = $15_1;
           global$0 = $8_1 + 832 | 0;
           break block105;
          }
          $90(0, $2_1, 40, 1053388);
          wasm2js_trap();
         }
         $90(0, $0_1, 40, 1053388);
         wasm2js_trap();
        }
        $91(40, 40, 1053388);
        wasm2js_trap();
       }
       $90(0, $9_1, 40, 1053388);
       wasm2js_trap();
      }
      $90(0, $1_1, 40, 1053388);
      wasm2js_trap();
     }
     $82(1053359, 26, 1053388);
     wasm2js_trap();
    }
   }
   $1_1 = $26_1 ? $36_1 : $35_1;
   $9_1 = $26_1 | $37_1;
   $0_1 = HEAP16[$10_1 + 1096 >> 1];
   if (($0_1 | 0) > ($18_1 | 0)) {
    $83($10_1 + 8 | 0, HEAP32[$10_1 + 1088 >> 2], HEAP32[$10_1 + 1092 >> 2], $0_1, $24_1, $10_1 + 1040 | 0);
    $0_1 = HEAP32[$10_1 + 12 >> 2];
    $3_1 = HEAP32[$10_1 + 8 >> 2];
    break block33;
   }
   $0_1 = 2;
   HEAP16[$10_1 + 1040 >> 1] = 2;
   if (!$24_1) {
    $0_1 = 1;
    HEAP32[$10_1 + 1048 >> 2] = 1;
    HEAP32[$10_1 + 1044 >> 2] = 1053247;
    $3_1 = $10_1 + 1040 | 0;
    break block33;
   }
   HEAP32[$10_1 + 1056 >> 2] = $24_1;
   HEAP16[$10_1 + 1052 >> 1] = 0;
   HEAP32[$10_1 + 1048 >> 2] = 2;
   HEAP32[$10_1 + 1044 >> 2] = 1053248;
   $3_1 = $10_1 + 1040 | 0;
  }
  HEAP32[$10_1 + 1100 >> 2] = $0_1;
  HEAP32[$10_1 + 1096 >> 2] = $3_1;
  HEAP32[$10_1 + 1092 >> 2] = $9_1;
  HEAP32[$10_1 + 1088 >> 2] = $1_1;
  $0_1 = $84($34_1, $10_1 + 1088 | 0);
  global$0 = $10_1 + 1136 | 0;
  return $0_1 | 0;
 }
 
 function $113($0_1, $1_1, $2_1, $3_1, $4_1) {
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
 
 function $114($0_1, $1_1, $2_1) {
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
 
 function $115($0_1, $1_1, $2_1) {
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
 var FUNCTION_TABLE = [null, $109, $2, $112, $110, $39, $5, $38, $37, $40, $52, $61, $5, $70, $69, $74, $68, $67, $65, $66, $5, $64, $72, $71, $73, $63, $62, $5, $80, $79, $81, $78, $104, $105, $88, $99, $101, $103, $111];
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
