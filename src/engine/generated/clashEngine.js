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
  base64DecodeToExistingUint8Array(bufferView, 1048576, "wAEuwAAWc2xpY2UgaW5kZXggc3RhcnRzIGF0IMANIGJ1dCBlbmRzIGF0IMAAIGluZGV4IG91dCBvZiBib3VuZHM6IHRoZSBsZW4gaXMgwBIgYnV0IHRoZSBpbmRleCBpcyDAABJyYW5nZSBzdGFydCBpbmRleCDAIiBvdXQgb2YgcmFuZ2UgZm9yIHNsaWNlIG9mIGxlbmd0aCDAABByYW5nZSBlbmQgaW5kZXggwCIgb3V0IG9mIHJhbmdlIGZvciBzbGljZSBvZiBsZW5ndGggwAAGUk9VTkQgwAARbWluID4gbWF4LiBtaW4gPSDACCwgbWF4ID0gwAAkbWluID4gbWF4LCBvciBlaXRoZXIgd2FzIE5hTi4gbWluID0gwAgsIG1heCA9IMAAEGFzc2VydGlvbiBgbGVmdCDAFyByaWdodGAgZmFpbGVkCiAgbGVmdDogwAkKIHJpZ2h0OiDAABBhc3NlcnRpb24gYGxlZnQgwBAgcmlnaHRgIGZhaWxlZDogwAkKICBsZWZ0OiDACQogcmlnaHQ6IMAASGNhbm5vdCBhY2Nlc3MgYSBUaHJlYWQgTG9jYWwgU3RvcmFnZSB2YWx1ZSBkdXJpbmcgb3IgYWZ0ZXIgZGVzdHJ1Y3Rpb246IMAAwAI6IMAAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9jb3JlL3NyYy9udW0vaW1wL2ZsdDJkZWMvc3RyYXRlZ3kvZ3Jpc3UucnMAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9hbGxvYy9zcmMvZm10LnJzAC9ydXN0Yy8yZDgxNDRiNzg4MDU5N2I2ZTZkM2RmZDYzYTlhOWVmYWUzZjUzM2QzL2xpYnJhcnkvY29yZS9zcmMvbnVtL2ltcC9kaXlfZmxvYXQucnMAc3JjL21vdmVzLnJzAC9ydXN0Yy8yZDgxNDRiNzg4MDU5N2I2ZTZkM2RmZDYzYTlhOWVmYWUzZjUzM2QzL2xpYnJhcnkvc3RkL3NyYy9zeXMvdGhyZWFkX2xvY2FsL25vX3RocmVhZHMucnMAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9zdGQvc3JjL3N5cy9zeW5jL3J3bG9jay9ub190aHJlYWRzLnJzAHNyYy9haXIucnMAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9jb3JlL3NyYy9udW0vaW1wL2ZsdDJkZWMvc3RyYXRlZ3kvZHJhZ29uLnJzAC9ydXN0Yy8yZDgxNDRiNzg4MDU5N2I2ZTZkM2RmZDYzYTlhOWVmYWUzZjUzM2QzL2xpYnJhcnkvY29yZS9zcmMvbnVtL2ltcC9iaWdudW0ucnMAc3JjL3NpbS5ycwAvcnVzdGMvMmQ4MTQ0Yjc4ODA1OTdiNmU2ZDNkZmQ2M2E5YTllZmFlM2Y1MzNkMy9saWJyYXJ5L3N0ZC9zcmMvdGhyZWFkL2xvY2FsLnJzAHNyYy9haS5ycwBzcmMvaW52ZXJzZS5ycwAvcnVzdGMvMmQ4MTQ0Yjc4ODA1OTdiNmU2ZDNkZmQ2M2E5YTllZmFlM2Y1MzNkMy9saWJyYXJ5L2FsbG9jL3NyYy9yYXdfdmVjL21vZC5ycwAvcnVzdGMvMmQ4MTQ0Yjc4ODA1OTdiNmU2ZDNkZmQ2M2E5YTllZmFlM2Y1MzNkMy9saWJyYXJ5L2NvcmUvc3JjL251bS9pbXAvZmx0MmRlYy9tb2QucnMAL3J1c3QvZGVwcy9kbG1hbGxvYy0wLjIuMTMvc3JjL2RsbWFsbG9jLnJzAHNyYy9saWIucnMAc3JjL3VsdHJhLnJzAC9ydXN0Yy8yZDgxNDRiNzg4MDU5N2I2ZTZkM2RmZDYzYTlhOWVmYWUzZjUzM2QzL2xpYnJhcnkvY29yZS9zcmMvbnVtL2YzMi5ycwAAAACIBBAATwAAAKwBAAAZAAAAQXR0ZW1wdGVkIHRvIGluaXRpYWxpemUgdGhyZWFkLWxvY2FsIHdoaWxlIGl0IGlzIGJlaW5nIGRyb3BwZWQAAP4CEABeAAAAawAAAA0AAAB7fQAAxQUQAAoAAABaAAAAGQAAAMUFEAAKAAAAMgAAABgAAADFBRAACgAAAKoAAAAZAAAAxQUQAAoAAAC5AAAAGQAAAMUFEAAKAAAAZwAAABUAAADFBRAACgAAAJsAAAAZAAAAxQUQAAoAAAB6AAAAGQAAAMUFEAAKAAAASAAAABkAAADFBRAACgAAAIwAAAAZAAAAxQUQAAoAAACOAAAALwAAAMUFEAAKAAAAKQAAABkAAAB9BBAACgAAAJYFAABAAAAABQAAAAoAAAAaAAAALAAAADoAAABGAAAATgAAAFUAAABaAAAAXgAAANgEEAAJAAAAiwAAABgAAAAWABMAEAAOAAwACgAJAAgABwAAANgEEAAJAAAAsQAAAF8AAAAWAAAAIAAAACwAAAA2AAAAPgAAAEYAAABMAAAAUgAAAFYAAAAAAAAAAQAAAAIAAAADAAAABQAAAAcAAAAJAAAACwAAAA0AAADYBBAACQAAANIAAAAYAAAABQAAAA4AAAAaAAAAJgAAADIAAAA8AAAARAAAAEwAAABSAAAA2AQQAAkAAADsAAAAFAAAAAwAAAAYAAAAKAAAADYAAABCAAAATAAAAFQAAABaAAAAXgAAANgEEAAJAAAABQEAABQAAADYBBAACQAAAH4AAAA4AAAAIgAAABoAAAATAAAADwAAAAwAAAAJAAAABwAAAAYAAAAFAAAA2AQQAAkAAABMAQAAFQAAAHdob29zaF9oZWF2eXdob29zaF9saWdodHRodWRzcGVjaWFsX2Nhc3R9BBAACgAAAKkBAAARAAAAcm91bmRfYmVsbEZJR0hUIWZpZ2h0X3N0YXJ0dGVjaAB9BBAACgAAAPwEAAAbAAAARklOQUwgUk9VTkRwcm9qZWN0aWxlc3VwZXJfZmxhc2hUSU1FIE9WRVIgLSBDUFVUSU1FIE9WRVIgLSBQMWtvSy5PLiFQRVJGRUNUIEsuTy4hRE9VQkxFIEsuTy4hUk9VTkQgMXdhcnBkcmlsbAAAAAAAgD8AAIA/AACAvwwAFgAgAHRocm93aGl0X2hlYXZ5fQQQAAoAAAAIBgAAKwAAAH0EEAAKAAAADgYAAC4AAAB9BBAACgAAABQGAAAlAAAAY2xhc2hERUZFQVRkZWZlYXR2aWN0b3J5fQQQAAoAAABqBgAAGgAAAH0EEAAKAAAAvgUAACAAAAB9BBAACgAAAMIFAAAbAAAAfQQQAAoAAADvBQAALwAAAGJ1cnN0AAAAfQQQAAoAAACxBQAALgAAAH0EEAAKAAAAjwUAADAAAAB9BBAACgAAAI8FAABGAAAAfQQQAAoAAACeBQAAKQAAAH0EEAAKAAAAIwYAACEAAAB9BBAACgAAACUGAAAUAAAAfQQQAAoAAABdBgAAHQAAAHBhcnJ5X3N0YW5jZWRhc2hqdW1wfQQQAAoAAAAWBwAAHwAAAGFybW9yaGl0X2xpZ2h0aGl0X3N1cGVyY291bnRlcmJsb2NrcGFycnl9BBAACgAAAHkGAAAWAAAAbGFuZAEAAAACAAAAAwAAAH0AAACF65E/0AIAAIwAAAD2KJw/0AIAAJgAAAAK16M/WAIAAGthaXJvYnJhbXZlc3BlcmNvcmFzb2xpc3VtYnJhcnVtYm9uaXZhdGFtYm9vcmllbG5hZGlyemFyZWttaXJlbGFib2xkb2FsYmFyZXZlc2JydW1hYXNjdWEAAQIDBAUGBwgJCgsMDQ4PEBEAANAFEAAMAAAAjQAAAEIAAADQBRAADAAAAJ4AAAAjAAAA0AUQAAwAAACqAAAATwAAAN0FEABLAAAAHQYAAAkAAABpZGxld2Fsa2Nyb3VjaGxpZ2h0aGVhdnlzcGVjaWFsc3VwZXJoaXRzdHVua25vY2tkb3dubG93c3dlZXBhaXJfbGlnaHRhaXJfaGVhdnlza2lsbHRocm93bmdldHVwc3RhZ2dlcnBvd2VydWx0cmFhaXJfcG93ZXJmZXJhbGZlcmFsX3NraWxsZmVyYWxfc3VwZXJpbnRyb2ZpZ2h0cm91bmRfZW5kbWF0Y2hfZW5ke2ZyYW1lbW9kZXN0YWdlcGhhc2VwaGFzZVRpbWVycm91bmR0aW1lclNlY2hpdHN0b3BzbG93bW9zaGFrZXN1cGVyRnJlZXplc3VwZXJPd25lcmJhbm5lcndpbm5lcnNjb3JlZmlnaHRlcnNbXSxwcm9qZWN0aWxlc3NwYXJrc2V2ZW50c119LGtpbmR4eWxpZmVtYXhMaWZlfW93bmVydnh2eXdoYWdlZGVsYXlmYWNpbmdocG1heEhwbWV0ZXJzcGlyaXRwb3dlclRpbWVycG93ZXJUb3RhbGludmVyc2V0dXJuaW5ndmVub21hY3Rpb25hY3Rpb25GcmFtZWFjdGlvblRvdGFsY29tYm9IaXRzY29tYm9EbWdjb21ib1RpbWVybGFzdEhpdERtZ3dpbnNmbGFzaGludnVsbmRvd25zdHVudGhyb3dEaXJub3Rlbm90ZVRpbWVycG93ZXJfZG93bnBvd2VyX3Vwc2t5X3BhZ29kYW1vbHRlbl9hbnZpbGN5YmVyX3Jvb2Z0b3Bjb3JhbF9oYXJib3JhbWJlcl9vYnNlcnZhdG9yeWNsb2Nrd29ya19zYW5jdHVtcm9vdF92aWxsYWdlZnJvemVuX2NhcmlsbG9uc3Rvcm1fZmVzdGl2YWxtaXJyb3JfcGFsYWNlZWRnZV9vZl9uaWdodG1vb25saXRfc2F2YW5uYXBhcGVyX2dhcmRlbmVsZGVyX2ZvcmVzdGNyb3duX29mX25vb25vdmVydHVybmVkX2xha2Vmb2dfbW9vcmRyYWdvbnNfY3JhZGxlAOIEEAAOAAAAdQIAAC4AAAC7AxAACgAAADwAAAAe");
  base64DecodeToExistingUint8Array(bufferView, 1052438, "wEAAAJRCAADQQTMzs0AAAAAACAANABcADwABAAABAAAAAPECEAAMAAAAkgEAAA0AAADxAhAADAAAAJQBAAARAAAA0AUQAAwAAABVAAAADQAAAOIEEAAOAAAANAEAABYAAADiBBAADgAAAPoAAAARAAAABgAAAAwAAAAEAAAABwAAAAgAAAAJAAAAb3Blbi1jbGFzaC1ydXN0IDUuMC4wAAAAAQ==");
  base64DecodeToExistingUint8Array(bufferView, 1052616, "AQAAAAE=");
  base64DecodeToExistingUint8Array(bufferView, 1052636, "AQAAAAEAAAABAAAAAQAAAAABAgMEBQYHAQgECgIDCQoAAQAAYAQAAEIEAAAkBAAACwQAAPwDAAAQBAAA3gMAAKYEAADoAwAAGgQAAPwDAABMBAAABgQAABoEAAA4BAAAJAQAALYDAABMBAAAmpmZQM3MbEBmZqZAzcyMQJqZiUAzM5NAZmaWQAAAoEAAAIBAzcyMQAAAgEBmZpZAMzOTQM3MbEAAAJBAZmaWQDMzg0CamYlAmplZwWZmRsEzM2PBMzNTwQAAUMGamVnBAABgwc3MXMGamUnBZmZWwc3MTMFmZlbBzcxcwWZmRsGamVnBzcxcwc3MTMEAAFDBzcwcQZqZ+UAAADBBMzMTQc3MDEEzMyNBAAAgQZqZKUFmZgZBmpkZQc3MDEHNzBxBzcwcQQAAAEEAACBBZmYmQQAAEEEzMxNBPAAAADsAAAA4AAAANgAAADIAAAA6AAAAMgAAADoAAAA4AAAANgAAADkAAAA6AAAANgAAADkAAAA4AAAAOAAAADYAAAA6AAAAAAB4QgAAYEIAAGRCAACEQgAAWEIAAHhCAABYQgAAgEIAAGhCAACAQgAAdEIAAHxCAAB8QgAAeEIAAHxCAAB4QgAAgEIAAHRCeAAAAHYAAABzAAAAcAAAAGwAAAB2AAAAagAAAHwAAAB0AAAAbgAAAHEAAAB4AAAAbgAAAHQAAAByAAAAcwAAAGYAAAB2AAAAAACYQgAAjkIAAI5CAACsQgAAiEIAAJJCAACMQgAApEIAAJRCAACcQgAAmEIAAJ5CAACkQgAAnEIAAJ5CAACcQgAArEIAAJpCjAAAAJEAAABeAAAAfQAAAF4AAABuAAAASAAAAJAAAABcAAAAWgAAAIYAAACMAAAAWAAAAJgAAABYAAAAXAAAAD4AAACMAAAAAACkQgAAqEIAAEhCAACkQgAASEIAAHBCAABIQgAAoEIAAEhCAABIQgAAqEIAAKBCAABIQgAAeEIAAEhCAABIQgAASEIAAKRCAAABAAEBAQABAQAAAQABAQEAAACamdlAZmamQAAAAADNzOxAAAAAAAAAYEAAAAAAMzPzQA==");
  base64DecodeToExistingUint8Array(bufferView, 1053454, "wEAAAOBAAAAAAM3MrEA=");
  base64DecodeToExistingUint8Array(bufferView, 1053480, "mpnZQOYAAAAOAQAA4QAAAPAAAAD1AAAABAEAAOsAAAD1AAAA/wAAAPoAAAAJAQAA+gAAAPAAAAAJAQAA/wAAAP8AAADrAAAABgEAAAAAAAEBAAAAAAEAAAAAAQABAAAACgAAAAwAAAANAAAADAAAABEAAAARAAAADAAAAA8AAAAOAAAADQAAAA0AAAAPAAAADAAAAAwAAAANAAAADwAAAAgAAAAOAAAA/g0QAAgOEAAUDhAAIQ4QAC0OEAA+DhAATw4QAFsOEABqDhAAeA4QAIUOEACSDhAAoQ4QAK0OEAC5DhAAxg4QANUOEADdDhAABQAAAAQAAAAGAAAABAAAAAUAAAAFAAAABQAAAAQAAAAFAAAABQAAAAUAAAAFAAAABgAAAAUAAAAEAAAABQAAAAUAAAAFAAAAOAsQAD0LEABBCxAARwsQAEsLEABQCxAAVQsQAFoLEABeCxAAYwsQAGgLEABtCxAAcgsQAHgLEAB9CxAAgQsQAIYLEACLCxAABAAAAAQAAAAGAAAABAAAAAQAAAAFAAAABQAAAAUAAAAFAAAABwAAAAUAAAAHAAAACQAAAAcAAAAGAAAAAwAAAAUAAAAJAAAACQAAAAUAAAAFAAAABgAAAAUAAAAHAAAABQAAAAUAAAAJAAAABQAAAAsAAAALAAAA5AsQAOgLEADsCxAAuAoQALQKEADqChAA7woQAPILEAD3CxAA/AsQAAMMEAAIDBAADwwQAOkJEADjCRAAGAwQABsMEAAgDBAAKQwQADIMEACaCRAANwwQAD0MEABCDBAASQwQAE4MEABTDBAAXAwQAGEMEABsDBAABQAAAAUAAAAJAAAACQAAAHcMEAB8DBAAgQwQAIoMEAA+AAAAOgAAACwAAAAwAAAAGgAAAC4AAAAwAAAAOgAAADAAAAAmAAAANgAAADwAAAAsAAAAOgAAACoAAAAyAAAAKAAAADo=");
  base64DecodeToExistingUint8Array(bufferView, 1054216, "IgAAAAAAAAA0AAAAJAAAACIAAAAAAAAAIgAAACo=");
  base64DecodeToExistingUint8Array(bufferView, 1054256, "JgAAAAAAAAAoAAAAIAAAACoAAAAAAAAAFgAAAAoAAAASAAAADgAAAAoAAAAOAAAAFAAAABQAAAAKAAAADgAAAAoAAAASAAAADgAAAAkAAAAQAAAAEAAAAAoAAAAOAAAADgAAABoAAAAKAAAACgAAAAgAAAAQAAAADAAAAAoAAAAUAAAACgAAABQAAAAQAAAACAAAABgAAAAKAAAADAAAAAoAAAASAAAABQADAAQAAwADAAMABQAFAAMAAwAEAAUABQADAAMABQADAAQACgAKAAkACgAKAAoACAAJAAoACgAKAAkACQAKAAoACQAKAAoABgAJAAcACQAJAAkABgAGAAkACQAIAAYABgAJAAkABgAJAAgAJgAoACQAJgAiACIALgAmACoAIAAmACwAIgAoACYAJgAmACYA6gEAAKkBAADMAQAAvQEAAMwBAACfAQAAzAEAAMwBAACfAQAAvQEAAMwBAADMAQAAvQEAAKkBAADMAQAAnwEAAMwBAACpAQAADAAAAAwAAAAEAAAADQAAAA4AAAAPAAAAAAAAAAgAAAAEAAAAEAAAABEAAAASAAAAEwAAABQAAAAQAAAABAAAABUAAAAWAAAAFwAAABgAAABc9ulf3AL2ufHBcGzyYcEkSv4MNHFP91/fOOR5Jf4cdGFzc2VydGlvbiBmYWlsZWQ6IHBzaXplID49IHNpemUgKyBtaW5fb3ZlcmhlYWQAAJoFEAAqAAAAsQQAAAkAAABhc3NlcnRpb24gZmFpbGVkOiBwc2l6ZSA8PSBzaXplICsgbWF4X292ZXJoZWFkAACaBRAAKgAAALcEAAANAAAAcndsb2NrIG92ZXJmbG93ZWQgcmVhZCBsb2Nrc10DEABdAAAAFQAAACwAAAAAAAAACAAAAAQAAAAZAAAAQWNjZXNzRXJyb3IADAAAAAwAAAAEAAAAGgAAAHJ3bG9jayBoYXMgbm90IGJlZW4gbG9ja2VkIGZvciByZWFkaW5nAABdAxAAXQAAAD4AAAAJAAAAY2FwYWNpdHkgb3ZlcmZsb3cAAADxBBAAUAAAABwAAAAFAAAAGwAAAAwAAAAEAAAAHAAAAB0AAAAe");
  base64DecodeToExistingUint8Array(bufferView, 1055092, "AQAAAB8AAABhIGZvcm1hdHRpbmcgdHJhaXQgaW1wbGVtZW50YXRpb24gcmV0dXJuZWQgYW4gZXJyb3Igd2hlbiB0aGUgdW5kZXJseWluZyBzdHJlYW0gZGlkIG5vdAAAUgIQAEgAAACPAgAADgAAAEVycm9yMDEyMzQ1Njc4OWFiY2RlZgAAAAAAAAAEAAAABAAAACYAAABhc3NlcnRpb24gZmFpbGVkOiBwYXJ0cy5sZW4oKSA+PSA0YXNzZXJ0aW9uIGZhaWxlZDogYnVmLmxlbigpID49IE1BWF9TSUdfRElHSVRTLStOYU5pbmYwMC4wZTAwRTBhc3NlcnRpb24gZmFpbGVkOiBidWYubGVuKCkgPj0gbWF4bGVuAAAAQgUQAFcAAACLAgAADQAAAH0AAACbAhAAVQAAAC4AAAAJAAAAYXNzZXJ0aW9uIGZhaWxlZDogb3RoZXIgPiAwYXNzZXJ0aW9uIGZhaWxlZDogbm9ib3Jyb3cgfQAqBBAAUgAAAIQBAAABAAAAYXNzZXJ0aW9uIGZhaWxlZDogZGlnaXRzIDwgNDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwPT0hPW1hdGNoZXMwMDAxMDIwMzA0MDUwNjA3MDgwOTEwMTExMjEzMTQxNTE2MTcxODE5MjAyMTIyMjMyNDI1MjYyNzI4MjkzMDMxMzIzMzM0MzUzNjM3MzgzOTQwNDE0MjQzNDQ0NTQ2NDc0ODQ5NTA1MTUyNTM1NDU1NTY1NzU4NTk2MDYxNjI2MzY0NjU2NjY3Njg2OTcwNzE3MjczNzQ3NTc2Nzc3ODc5ODA4MTgyODM4NDg1ODY4Nzg4ODk5MDkxOTI5Mzk0OTU5Njk3OTg5OS5hdHRlbXB0IHRvIGRpdmlkZSBieSB6ZXJvYXR0ZW1wdCB0byBjYWxjdWxhdGUgdGhlIHJlbWFpbmRlciB3aXRoIGEgZGl2aXNvciBvZiB6ZXJvYXNzZXJ0aW9uIGZhaWxlZDogIWJ1Zi5pc19lbXB0eSgpQgUQAFcAAAC3AAAABQAAAGFzc2VydGlvbiBmYWlsZWQ6IGJ1ZlswXSA+IGInMCcAQgUQAFcAAAC4AAAABQAAAEIFEABXAAAAuQAAAAUAAABCBRAAVwAAAAkBAAAFAAAAQgUQAFcAAAAKAQAABQAAAGVFZS1FLQAAAAAAAN9FGj0DzxrmwfvM/gAAAADKxprHF/5wq9z71P4AAAAAT9y8vvyxd//2+9z+AAAAAAzWa0HvkVa+Efzk/gAAAAA8/H+QrR/QjSz87P4AAAAAg5pVMShcUdNG/PT+AAAAALXJpq2PrHGdYfz8/gAAAADLi+4jdyKc6nv8BP8AAAAAbVN4QJFJzK6W/Az/AAAAAFfOtl15EjyCsfwU/wAAAAA3VvtNNpQQwsv8HP8AAAAAT5hIOG/qlpDm/CT/AAAAAMc6giXLhXTXAP0s/wAAAAD0l7+Xzc+GoBv9NP8AAAAA5awqF5gKNO81/Tz/AAAAAI6yNSr7ZziyUP1E/wAAAAA7P8bS39TIhGv9TP8AAAAAus3TGidE3cWF/VT/AAAAAJbJJbvOn2uToP1c/wAAAACEpWJ9JGys27r9ZP8AAAAA9tpfDVhmq6PV/Wz/AAAAACbxw96T+OLz7/10/wAAAAC4gP+qqK21tQr+fP8AAAAAi0p8bAVfYocl/oT/AAAAAFMwwTRg/7zJP/6M/wAAAABVJrqRjIVOllr+lP8AAAAAvX4pcCR3+d90/pz/AAAAAI+45bifvd+mj/6k/wAAAACUfXSIz1+p+Kn+rP8AAAAAz5uoj5NwRLnE/rT/AAAAAGsVD7/48AiK3/68/wAAAAC2MTFlVSWwzfn+xP8AAAAArH970MbiP5kU/8z/AAAAAAY7KyrEEFzkLv/U/wAAAADTknNpmSQkqkn/3P8AAAAADsoAg/K1h/1j/+T/AAAAAOsaEZJkCOW8fv/s/wAAAADMiFBvCcy8jJn/9P8AAAAALGUZ4lgXt9Gz//z/");
  base64DecodeToExistingUint8Array(bufferView, 1056662, "QJzO/wQ=");
  base64DecodeToExistingUint8Array(bufferView, 1056676, "EKXU6Oj/DAAAAAAAAABirMXreK0DABQAAAAAAIQJlPh4OT+BHgAcAAAAAACzFQfJe86XwDgAJAAAAAAAcFzqe84yfo9TACwAAAAAAGiA6aukONLVbQA0AAAAAABFIpoXJidPn4gAPAAAAAAAJ/vE1DGiY+2iAEQAAAAAAKityIw4Zd6wvQBMAAAAAADbZasajgjHg9gAVAAAAAAAmh1xQvkdXcTyAFwAAAAAAFjnG6YsaU2SDQFkAAAAAADqjXAaZO4B2icBbAAAAAAASnfvmpmjbaJCAXQAAAAAAIVrfbR7eAnyXAF8AAAAAAB3GN15oeRUtHcBhAAAAAAAwsWbW5KGW4aSAYwAAAAAAD1dlsjFUzXIrAGUAAAAAACzoJf6XLQqlccBnAAAAAAA41+gmb2fRt7hAaQAAAAAACWMOds0wpul/AGsAAAAAABcn5ijcprG9hYCtAAAAAAAzr7pVFO/3LcxArwAAAAAAOJBIvIX8/yITALEAAAAAACleFzTm84gzGYCzAAAAAAA31Mhe/NaFpiBAtQAAAAAADowH5fctaDimwLcAAAAAACWs+NcU9HZqLYC5AAAAAAAPESnpNl8m/vQAuwAAAAAABBEpKdMTHa76wL0AAAAAAAanEC2746riwYD/AAAAAAALIRXphDvH9AgAwQBAAAAACkxkenlpBCbOwMMAQAAAACdDJyh+5sQ51UDFAEAAAAAKfQ7YtkgKKxwAxwBAAAAAIXPp3peS0SAiwMkAQAAAAAt3awDQOQhv6UDLAEAAAAAj/9EXi+cZ47AAzQBAAAAAEG4jJydFzPU2gM8AQAAAACpG+O0ktsZnvUDRAEAAAAA2Xffum6/lusPBEwBAAAAAGFzc2VydGlvbiBmYWlsZWQ6IGQubWFudCA+IDDvARAAYgAAAN4BAAAFAAAAYXNzZXJ0aW9uIGZhaWxlZDogZC5tYW50IDwgKDEgPDwgNjEp7wEQAGIAAADfAQAABQAAAO8BEABiAAAA4AEAAAUAAADvARAAYgAAAH8AAAAVAAAA7wEQAGIAAAA1AgAAEQAAAO8BEABiAAAAOAIAAAkAAADvARAAYgAAAG4CAAAJAAAA7wEQAGIAAACrAAAABQAAAGFzc2VydGlvbiBmYWlsZWQ6IGQubWludXMgPiAwAAAA7wEQAGIAAACsAAAABQAAAGFzc2VydGlvbiBmYWlsZWQ6IGQucGx1cyA+IDDvARAAYgAAAK0AAAAFAAAA7wEQAGIAAACwAAAABQAAAGFzc2VydGlvbiBmYWlsZWQ6IGQubWFudCArIGQucGx1cyA8ICgxIDw8IDYxKQAAAO8BEABiAAAAsQAAAAUAAADvARAAYgAAAAwBAAARAAAA7wEQAGIAAAAPAQAACQAAAO8BEABiAAAAQgEAAAkAAABhc3NlcnRpb24gZmFpbGVkOiBkLm1hbnQuY2hlY2tlZF9zdWIoZC5taW51cykuaXNfc29tZSgpAO8BEABiAAAArwAAAAUAAABhc3NlcnRpb24gZmFpbGVkOiBkLm1hbnQuY2hlY2tlZF9hZGQoZC5wbHVzKS5pc19zb21lKCkAAO8BEABiAAAArgAAAAUAAADGAxAAYwAAAA0BAAAFAAAAxgMQAGMAAAAOAQAABQAAAMYDEABjAAAADwEAAAUAAADGAxAAYwAAAHQBAAAkAAAAxgMQAGMAAAB5AQAALwAAAMYDEABjAAAAhgEAABIAAADGAxAAYwAAAGgBAAANAAAAxgMQAGMAAABOAQAAIgAAAMYDEABjAAAAEQEAAAUAAADGAxAAYwAAABABAAAFAAAAxgMQAGMAAAB4AAAABQAAAMYDEABjAAAAeQAAAAUAAADGAxAAYwAAAHoAAAAFAAAAxgMQAGMAAAB9AAAABQAAAMYDEABjAAAAxAAAAAkAAADGAxAAYwAAAP0AAAANAAAAxgMQAGMAAAAEAQAAEgAAAMYDEABjAAAAfAAAAAUAAADGAxAAYwAAAHsAAAAFAAAAAQAAAAoAAABkAAAA6AMAABAnAACghgEAQEIPAICWmAAA4fUFAMqaO8Fv8oYjAAAAge+shVtBbS3uBAAAAR9qv2TtOG7tl6fa9Pk/6QNPGAABPpUuCZnfA/04FQ8v5HQj7PXP0wjcBMTasM28GX8zpgMmH+lOAgAAAXwumFuH075yn9nYhy8VEsZQ3mtwbkrPD9iV1W5xsiawZsatJDYVHVrTQjwOVP9jwHNVzBfv+WXyKLxV98fcgNztbvTO79xf91MFAO8BEABiAAAA8QIAACYAAADvARAAYgAAAOUCAAAmAAAA7wEQAGIAAADOAgAAJgAAADB4MDEyMzQ1Njc4OUFCQ0RFRlJlZkNlbGwgYWxyZWFkeSBtdXRhYmx5IGJvcnJvd2VkUmVmQ2VsbCBhbHJlYWR5IGJvcnJvd2VkAABdGxAAXxsQAGEbEAACAAAAAgAAAAcAAAADAAAABAAAAAQAAAAGAAAAg/miAERObgD8KRUA0VcnAN009QBi28AAPJmVAEGQQwBjUf4Au96rALdhxQA6biQA0k1CAEkG4AAJ6i4AHJLRAOsd/gApsRwA6D6nAPU1ggBEuy4AnOmEALQmcABBfl8A1pE5AFODOQCc9DkAi1+EACj5vQD4HzsA3v+XAA+YBQARL+8AClqLAG0fbQDPfjYACcsnAEZPtwCeZj8ALepfALondQDl68cAPXvxAPc5BwCSUooA+2vqAB+xXwAIXY0AMANWAHv8RgDwq2sAILzPADb0mgDjqR0AXmGRAAgb5gCFmWUAoBRfAI1AaACA2P8AJ3NNAAYGMQDKVhUAyahzAHviYABrjMAAAAAAAAAAAED7Ifk/AAAAAC1EdD4AAACAmEb4PAAAAGBRzHg7AAAAgIMb8DkAAABAICV6OAAAAIAiguM2AAAAAB3zaTU=");
}

  var scratchBuffer = new ArrayBuffer(16);
  var i32ScratchView = new Int32Array(scratchBuffer);
  var f32ScratchView = new Float32Array(scratchBuffer);
  var f64ScratchView = new Float64Array(scratchBuffer);
  
  function wasm2js_scratch_store_i32(index, value) {
    i32ScratchView[index] = value;
  }
      
  function wasm2js_scratch_load_f64() {
    return f64ScratchView[0];
  }
      function wasm2js_trap() { throw new Error('abort'); }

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
  $4($0_1, 4, 40);
  $4($0_1 + 12 | 0, 4, 12);
  $4($0_1 + 24 | 0, 1, 1);
  $4($0_1 + 36 | 0, 4, 8);
 }
 
 function $1($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  block18 : {
   $2_1 = $73(1536, 1);
   if ($2_1) {
    HEAP32[$3_1 + 12 >> 2] = 0;
    HEAP32[$3_1 + 8 >> 2] = $2_1;
    HEAP32[$3_1 + 4 >> 2] = 1536;
    $2_1 = $3_1 + 4 | 0;
    $51($2_1, 1051795, 1);
    $8_1 = $1_1;
    $52($2_1, 1051796, 5, HEAP32[$1_1 + 340 >> 2], 0);
    $52($2_1, 1051801, 4, HEAPU8[$1_1 + 359 | 0], 0);
    $1_1 = HEAPU8[$1_1 + 361 | 0] << 2;
    $53($2_1, 1051805, 5, HEAP32[$1_1 + 1053648 >> 2], HEAP32[$1_1 + 1053576 >> 2]);
    $1_1 = HEAPU8[$8_1 + 360 | 0] << 2;
    $53($2_1, 1051810, 5, HEAP32[$1_1 + 1054120 >> 2], HEAP32[$1_1 + 1054104 >> 2]);
    $52($2_1, 1051815, 10, HEAPU16[$8_1 + 352 >> 1], 0);
    $52($2_1, 1051825, 5, HEAPU8[$8_1 + 365 | 0], 0);
    $52($2_1, 1051830, 8, (HEAP32[$8_1 + 336 >> 2] + 59 >>> 0) / 60 | 0, 0);
    $52($2_1, 1051838, 7, HEAPU8[$8_1 + 366 | 0], 0);
    $52($2_1, 1051845, 6, HEAPU8[$8_1 + 367 | 0], 0);
    $52($2_1, 1051851, 5, HEAPU8[$8_1 + 368 | 0], 0);
    $52($2_1, 1051856, 11, HEAPU8[$8_1 + 369 | 0], 0);
    $52($2_1, 1051867, 10, HEAPU8[$8_1 + 370 | 0], 0);
    $53($2_1, 1051877, 6, HEAP32[$8_1 + 28 >> 2], HEAP32[$8_1 + 32 >> 2]);
    $1_1 = HEAP8[$8_1 + 371 | 0];
    $52($2_1, 1051883, 6, $1_1, $1_1 >> 31);
    $52($2_1, 1051889, 5, HEAP32[$8_1 + 344 >> 2], 0);
    $49($2_1, 1051894, 8);
    $51($2_1, 1051902, 1);
    $9_1 = -216;
    while (1) {
     if (($9_1 | 0) != -216) {
      $51($3_1 + 4 | 0, 1051930, 1)
     }
     $2_1 = $3_1 + 4 | 0;
     $51($2_1, 1051795, 1);
     $4_1 = $8_1 + $9_1 | 0;
     $10_1 = HEAPU8[$4_1 + 432 | 0];
     $1_1 = $10_1 << 2;
     $53($2_1, 1051931, 4, HEAP32[$1_1 + 1053792 >> 2], HEAP32[$1_1 + 1053720 >> 2]);
     $50($2_1, 1051935, 1, HEAPF32[$4_1 + 344 >> 2]);
     $50($2_1, 1051936, 1, HEAPF32[$4_1 + 348 >> 2]);
     $50($2_1, 1051954, 2, HEAPF32[$4_1 + 352 >> 2]);
     $50($2_1, 1051956, 2, HEAPF32[$4_1 + 356 >> 2]);
     $1_1 = HEAP8[$4_1 + 416 | 0];
     $52($2_1, 1051968, 6, $1_1, $1_1 >> 31);
     $1_1 = HEAP32[$4_1 + 360 >> 2];
     $52($2_1, 1051974, 2, $1_1, $1_1 >> 31);
     $1_1 = HEAP32[$4_1 + 364 >> 2];
     $52($2_1, 1051976, 5, $1_1, $1_1 >> 31);
     $1_1 = HEAP32[$4_1 + 368 >> 2];
     $52($2_1, 1051981, 5, $1_1, $1_1 >> 31);
     $1_1 = HEAP32[$4_1 + 372 >> 2] / 10 | 0;
     $52($2_1, 1051986, 6, $1_1, $1_1 >> 31);
     $5_1 = HEAPU8[$4_1 + 417 | 0];
     $52($2_1, 1051721, 5, $5_1, 0);
     $52($2_1, 1051992, 10, HEAPU16[$4_1 + 396 >> 1], 0);
     $1_1 = $5_1 - 1 | 0;
     if ($1_1 >>> 0 <= 2) {
      $1_1 = HEAPU16[Math_imul($1_1, 12) + 1051420 >> 1]
     } else {
      $1_1 = 0
     }
     $52($2_1, 1052002, 10, $1_1, 0);
     $52($2_1, 1052012, 7, HEAPU8[$4_1 + 433 | 0], 0);
     $52($2_1, 1052019, 7, HEAPU8[$4_1 + 434 | 0], 0);
     $6_1 = 0;
     $7_1 = global$0 - 16 | 0;
     global$0 = $7_1;
     block3 : {
      block2 : {
       block12 : {
        block10 : {
         block9 : {
          block8 : {
           block7 : {
            block6 : {
             block5 : {
              block4 : {
               block1 : {
                block : {
                 $5_1 = HEAPU8[$4_1 + 431 | 0];
                 switch ($5_1 - 27 | 0) {
                 case 0:
                  break block;
                 case 1:
                  break block1;
                 case 2:
                  break block2;
                 default:
                  break block3;
                 };
                }
                $35($7_1 + 8 | 0, $10_1);
                $6_1 = 1;
                block11 : {
                 $1_1 = HEAP32[$7_1 + 8 >> 2];
                 switch (($1_1 & 255) - 1 | 0) {
                 case 6:
                  break block10;
                 case 7:
                  break block11;
                 case 0:
                  break block4;
                 case 1:
                  break block5;
                 case 2:
                  break block6;
                 case 3:
                  break block7;
                 case 4:
                  break block8;
                 case 5:
                  break block9;
                 default:
                  break block3;
                 };
                }
                $6_1 = $1_1 & 256 ? 9 : 10;
                break block3;
               }
               $35($7_1 + 8 | 0, $10_1);
               $6_1 = 1;
               $1_1 = HEAPU16[$7_1 + 12 >> 1] | HEAPU16[$7_1 + 14 >> 1] << 16;
               switch (($1_1 & 255) - 1 | 0) {
               case 6:
                break block10;
               case 7:
                break block12;
               case 0:
                break block4;
               case 1:
                break block5;
               case 2:
                break block6;
               case 3:
                break block7;
               case 4:
                break block8;
               case 5:
                break block9;
               default:
                break block3;
               };
              }
              $6_1 = 2;
              break block3;
             }
             $6_1 = 3;
             break block3;
            }
            $6_1 = 4;
            break block3;
           }
           $6_1 = 5;
           break block3;
          }
          $6_1 = 6;
          break block3;
         }
         $6_1 = 7;
         break block3;
        }
        $6_1 = 8;
        break block3;
       }
       $6_1 = $1_1 & 256 ? 9 : 10;
       break block3;
      }
      $12($7_1 + 8 | 0, $10_1);
      $6_1 = HEAPU8[$7_1 + 8 | 0] + 11 | 0;
     }
     global$0 = $7_1 + 16 | 0;
     $52($2_1, 1051740, 5, $6_1 & 255, 0);
     $1_1 = HEAP32[$4_1 + 376 >> 2];
     $52($2_1, 1052026, 5, $1_1, $1_1 >> 31);
     $1_1 = $5_1 << 2;
     $53($2_1, 1052031, 6, HEAP32[$1_1 + 1053984 >> 2], HEAP32[$1_1 + 1053864 >> 2]);
     $52($2_1, 1052037, 11, HEAPU16[$4_1 + 398 >> 1], 0);
     $52($2_1, 1052048, 11, HEAPU16[$4_1 + 400 >> 1], 0);
     $52($2_1, 1052059, 9, HEAPU16[$4_1 + 412 >> 1], 0);
     $1_1 = HEAP32[$4_1 + 384 >> 2];
     $52($2_1, 1052068, 8, $1_1, $1_1 >> 31);
     $52($2_1, 1052076, 10, HEAPU16[$4_1 + 414 >> 1], 0);
     $1_1 = HEAP32[$4_1 + 388 >> 2];
     $52($2_1, 1052086, 10, $1_1, $1_1 >> 31);
     $52($2_1, 1052096, 4, HEAPU8[$4_1 + 423 | 0], 0);
     $52($2_1, 1052100, 5, HEAPU8[$4_1 + 424 | 0], 0);
     $52($2_1, 1052105, 6, HEAPU16[$4_1 + 404 >> 1], 0);
     $52($2_1, 1051340, 5, HEAPU8[$4_1 + 421 | 0], 0);
     $1_1 = 1;
     block13 : {
      block15 : {
       switch ($5_1 - 2 | 0) {
       default:
        if ($5_1 - 15 >>> 0 < 2) {
         break block13
        }
       case 1:
       case 2:
        $1_1 = 0;
        break block13;
       case 0:
        break block13;
       case 3:
        break block15;
       };
      }
      $1_1 = HEAPU8[$4_1 + 441 | 0];
     }
     $5_1 = $3_1 + 4 | 0;
     $52($5_1, 1051672, 3, $1_1, 0);
     $52($5_1, 1052111, 4, HEAPU8[$4_1 + 440 | 0], 0);
     $52($5_1, 1052115, 4, HEAPU16[$4_1 + 402 >> 1], 0);
     $1_1 = HEAP8[$4_1 + 422 | 0];
     $52($5_1, 1052119, 8, $1_1, $1_1 >> 31);
     $2_1 = HEAPU8[$4_1 + 426 | 0];
     $52($5_1, 1052127, 4, $2_1 ? HEAPU8[$4_1 + 425 | 0] : 0, 0);
     $52($5_1, 1052131, 9, $2_1, 0);
     $1_1 = HEAP32[$3_1 + 12 >> 2];
     block17 : {
      if (!$1_1) {
       break block17
      }
      if (HEAPU8[($1_1 + HEAP32[$3_1 + 8 >> 2] | 0) - 1 | 0] != 44) {
       break block17
      }
      HEAP32[$3_1 + 12 >> 2] = $1_1 - 1;
     }
     $51($3_1 + 4 | 0, 1051948, 1);
     $9_1 = $9_1 + 108 | 0;
     if ($9_1) {
      continue
     }
     break;
    };
    break block18;
   }
   $96(1, 1536);
   wasm2js_trap();
  }
  $1_1 = $3_1 + 4 | 0;
  $51($1_1, 1051903, 2);
  $49($1_1, 1051905, 11);
  $51($1_1, 1051902, 1);
  $1_1 = HEAP32[$8_1 + 8 >> 2];
  if ($1_1) {
   $5_1 = Math_imul($1_1, 40);
   $2_1 = HEAP32[$8_1 + 4 >> 2];
   $9_1 = 0;
   $10_1 = 0;
   while (1) {
    if ($10_1) {
     $51($3_1 + 4 | 0, 1051930, 1)
    }
    $6_1 = $3_1 + 4 | 0;
    $51($6_1, 1051795, 1);
    $7_1 = $2_1 + $9_1 | 0;
    $52($6_1, 1051949, 5, HEAPU8[$7_1 + 34 | 0], 0);
    $52($6_1, 1051931, 4, HEAPU8[$7_1 + 35 | 0], 0);
    $50($6_1, 1051935, 1, HEAPF32[$7_1 >> 2]);
    $50($6_1, 1051936, 1, HEAPF32[$7_1 + 4 >> 2]);
    $50($6_1, 1051954, 2, HEAPF32[$7_1 + 8 >> 2]);
    $50($6_1, 1051956, 2, HEAPF32[$7_1 + 12 >> 2]);
    $50($6_1, 1051958, 1, HEAPF32[$7_1 + 16 >> 2]);
    $50($6_1, 1051959, 1, HEAPF32[$7_1 + 20 >> 2]);
    $52($6_1, 1051960, 3, HEAPU16[$7_1 + 30 >> 1], 0);
    $52($6_1, 1051963, 5, HEAPU16[$7_1 + 32 >> 1], 0);
    $52($6_1, 1051937, 4, HEAPU16[$7_1 + 28 >> 1], 0);
    $52($6_1, 1051651, 5, HEAPU8[$7_1 + 38 | 0], 0);
    $1_1 = HEAP32[$3_1 + 12 >> 2];
    block19 : {
     if (!$1_1) {
      break block19
     }
     if (HEAPU8[($1_1 + HEAP32[$3_1 + 8 >> 2] | 0) - 1 | 0] != 44) {
      break block19
     }
     HEAP32[$3_1 + 12 >> 2] = $1_1 - 1;
    }
    $51($3_1 + 4 | 0, 1051948, 1);
    $10_1 = $10_1 - 1 | 0;
    $9_1 = $9_1 + 40 | 0;
    if (($5_1 | 0) != ($9_1 | 0)) {
     continue
    }
    break;
   };
  }
  $1_1 = $3_1 + 4 | 0;
  $51($1_1, 1051903, 2);
  $49($1_1, 1051916, 6);
  $51($1_1, 1051902, 1);
  $1_1 = HEAP32[$8_1 + 20 >> 2];
  if ($1_1) {
   $10_1 = Math_imul($1_1, 12);
   $5_1 = HEAP32[$8_1 + 16 >> 2];
   $9_1 = 0;
   while (1) {
    if ($9_1) {
     $51($3_1 + 4 | 0, 1051930, 1)
    }
    $2_1 = $3_1 + 4 | 0;
    $51($2_1, 1051795, 1);
    $52($2_1, 1051931, 4, HEAPU8[$5_1 + 8 | 0], 0);
    $50($2_1, 1051935, 1, HEAPF32[$5_1 >> 2]);
    $50($2_1, 1051936, 1, HEAPF32[$5_1 + 4 >> 2]);
    $52($2_1, 1051937, 4, HEAPU8[$5_1 + 9 | 0], 0);
    $52($2_1, 1051941, 7, HEAPU8[$5_1 + 10 | 0], 0);
    $1_1 = HEAP32[$3_1 + 12 >> 2];
    block20 : {
     if (!$1_1) {
      break block20
     }
     if (HEAPU8[($1_1 + HEAP32[$3_1 + 8 >> 2] | 0) - 1 | 0] != 44) {
      break block20
     }
     HEAP32[$3_1 + 12 >> 2] = $1_1 - 1;
    }
    $5_1 = $5_1 + 12 | 0;
    $51($3_1 + 4 | 0, 1051948, 1);
    $9_1 = $9_1 - 1 | 0;
    $10_1 = $10_1 - 12 | 0;
    if ($10_1) {
     continue
    }
    break;
   };
  }
  $1_1 = $3_1 + 4 | 0;
  $51($1_1, 1051903, 2);
  $49($1_1, 1051922, 6);
  $51($1_1, 1051902, 1);
  $1_1 = HEAP32[$8_1 + 44 >> 2];
  if ($1_1) {
   $5_1 = HEAP32[$8_1 + 40 >> 2];
   $1_1 = $5_1 + ($1_1 << 3) | 0;
   $9_1 = 0;
   while (1) {
    if ($9_1) {
     $51($3_1 + 4 | 0, 1051930, 1)
    }
    $54($3_1 + 4 | 0, HEAP32[$5_1 >> 2], HEAP32[$5_1 + 4 >> 2]);
    $9_1 = $9_1 - 1 | 0;
    $5_1 = $5_1 + 8 | 0;
    if (($1_1 | 0) != ($5_1 | 0)) {
     continue
    }
    break;
   };
  }
  $51($3_1 + 4 | 0, 1051928, 2);
  HEAP32[$0_1 + 8 >> 2] = HEAP32[$3_1 + 12 >> 2];
  $1_1 = HEAP32[$3_1 + 8 >> 2];
  HEAP32[$0_1 >> 2] = HEAP32[$3_1 + 4 >> 2];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $3_1 + 16 | 0;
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
      $7_1 = HEAPU8[$7_1 + 1055592 | 0] | HEAPU8[$7_1 + 1055593 | 0] << 8;
      HEAP8[$5_1 | 0] = $7_1;
      HEAP8[$5_1 + 1 | 0] = $7_1 >>> 8;
      $4_1 = $4_1 - 2 | 0;
      $5_1 = ($9_1 - Math_imul($10_1, 100) & 65535) << 1;
      $5_1 = HEAPU8[$5_1 + 1055592 | 0] | HEAPU8[$5_1 + 1055593 | 0] << 8;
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
     $4_1 = HEAPU8[$4_1 + 1055592 | 0] | HEAPU8[$4_1 + 1055593 | 0] << 8;
     HEAP8[$3_1 | 0] = $4_1;
     HEAP8[$3_1 + 1 | 0] = $4_1 >>> 8;
    }
    if (!($0_1 ? 0 : $8_1)) {
     $2_1 = $2_1 - 1 | 0;
     HEAP8[$2_1 + ($6_1 + 6 | 0) | 0] = HEAPU8[($0_1 << 1) + 1055593 | 0];
    }
    $0_1 = $114($1_1, ($8_1 ^ -1) >>> 31 | 0, 1, 0, ($6_1 + 6 | 0) + $2_1 | 0, 10 - $2_1 | 0);
    global$0 = $6_1 + 16 | 0;
    return $0_1 | 0;
   }
   $3_1 = global$0 - 16 | 0;
   global$0 = $3_1;
   $2_1 = HEAP32[$0_1 >> 2];
   $0_1 = 0;
   while (1) {
    HEAP8[($0_1 + $3_1 | 0) + 15 | 0] = HEAPU8[($2_1 & 15) + 1058434 | 0];
    $0_1 = $0_1 - 1 | 0;
    $2_1 = $2_1 >>> 4 | 0;
    if ($2_1) {
     continue
    }
    break;
   };
   $0_1 = $114($1_1, 1, 1058432, 2, ($0_1 + $3_1 | 0) + 16 | 0, 0 - $0_1 | 0);
   global$0 = $3_1 + 16 | 0;
   return $0_1 | 0;
  }
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $2_1 = HEAP32[$0_1 >> 2];
  $0_1 = 0;
  while (1) {
   HEAP8[($0_1 + $3_1 | 0) + 15 | 0] = HEAPU8[($2_1 & 15) + 1055209 | 0];
   $0_1 = $0_1 - 1 | 0;
   $2_1 = $2_1 >>> 4 | 0;
   if ($2_1) {
    continue
   }
   break;
  };
  $0_1 = $114($1_1, 1, 1058432, 2, ($0_1 + $3_1 | 0) + 16 | 0, 0 - $0_1 | 0);
  global$0 = $3_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $3($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  block : {
   $2_1 = FUNCTION_TABLE[HEAP32[262612]](0) | 0;
   if ($2_1) {
    if (!HEAP32[$2_1 >> 2]) {
     break block
    }
    $120(1050416);
    wasm2js_trap();
   }
   $80();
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
   $135(HEAP32[$3_1 + 4 >> 2] + $4_1 | 0, $0_1, $1_1);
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
      $76($2_1);
      break block3;
     }
     $102(1054752, 46, 1054800);
     wasm2js_trap();
    }
    $102(1054816, 46, 1054864);
    wasm2js_trap();
   }
  }
  global$0 = $4_1 + 16 | 0;
 }
 
 function $5($0_1) {
  var $1_1 = Math_fround(0), $2_1 = 0;
  $0_1 = HEAP32[$0_1 >> 2];
  $2_1 = HEAP32[$0_1 >> 2];
  HEAP32[$0_1 >> 2] = $2_1 + 4;
  $1_1 = HEAPF32[HEAP32[HEAP32[$0_1 + 4 >> 2] >> 2] >> 2];
  block7 : {
   switch (HEAPU8[$2_1 | 0] - 1 | 0) {
   default:
    return $1_1 < Math_fround(270.0) & $1_1 >= Math_fround(70.0);
   case 0:
    return $1_1 < Math_fround(200.0) & $1_1 >= Math_fround(60.0);
   case 1:
    return $1_1 < Math_fround(104.0);
   case 2:
    return $1_1 < Math_fround(116.0);
   case 3:
    return $1_1 < Math_fround(270.0) & $1_1 >= Math_fround(56.0);
   case 4:
    return $1_1 > Math_fround(90.0);
   case 5:
    return $1_1 < Math_fround(134.0);
   case 6:
    return $1_1 > Math_fround(120.0);
   case 7:
    break block7;
   };
  }
  return $1_1 < Math_fround(138.0) & $1_1 >= Math_fround(56.0);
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
   $96($0_1, HEAP32[$3_1 + 12 >> 2]);
   wasm2js_trap();
  }
  global$0 = $3_1 + 16 | 0;
 }
 
 function $8($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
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
          $5_1 = $69($5_1, $6_1, $4_1, $3_1);
          break block4;
         }
         if ($3_1) {
          break block3
         }
         $5_1 = $4_1;
         break block5;
        }
        $5_1 = $73($3_1, $4_1);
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
 
 function $9($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $6_1 = global$0 - 16 | 0;
  global$0 = $6_1;
  HEAPF32[$6_1 + 4 >> 2] = $2_1;
  $5_1 = $6_1 + 8 | 0;
  $35($5_1, HEAPU8[$1_1 + 96 | 0]);
  $4_1 = global$0 - 32 | 0;
  global$0 = $4_1;
  HEAP32[$4_1 + 4 >> 2] = $6_1 + 4;
  $1_1 = HEAPU16[$5_1 + 4 >> 1] | HEAPU16[$5_1 + 6 >> 1] << 16;
  HEAP32[$4_1 + 8 >> 2] = HEAPU16[$5_1 >> 1] | HEAPU16[$5_1 + 2 >> 1] << 16;
  HEAP32[$4_1 + 12 >> 2] = $1_1;
  $1_1 = $4_1 + 16 | 0;
  HEAP32[$4_1 + 24 >> 2] = $1_1;
  HEAP32[$4_1 + 16 >> 2] = $4_1 + 8;
  HEAP32[$4_1 + 20 >> 2] = $4_1 + 4;
  HEAP32[$4_1 + 28 >> 2] = $1_1;
  $1_1 = $4_1 + 28 | 0;
  $5_1 = $5($1_1);
  $1_1 = $5($1_1);
  global$0 = $4_1 + 32 | 0;
  $4_1 = ($1_1 ? 256 : 0) | $5_1;
  $5_1 = $4_1 & 256;
  $1_1 = 1;
  block : {
   if (!($4_1 & 1)) {
    $1_1 = $5_1 >>> 8 | 0;
    $4_1 = 72;
    break block;
   }
   $4_1 = 64;
   if (!$5_1) {
    break block
   }
   $4_1 = $3_1 & 1 ? 72 : 64;
  }
  HEAP32[$0_1 + 4 >> 2] = $4_1;
  HEAP32[$0_1 >> 2] = $1_1;
  global$0 = $6_1 + 16 | 0;
 }
 
 function $10($0_1, $1_1) {
  $1_1 = ($1_1 & 255) << 2;
  HEAP32[$0_1 + 12 >> 2] = HEAP32[$1_1 + 1054352 >> 2];
  HEAP32[$0_1 + 8 >> 2] = HEAP32[$1_1 + 1054280 >> 2];
  HEAP32[$0_1 + 4 >> 2] = HEAP32[$1_1 + 1054208 >> 2];
  HEAP32[$0_1 >> 2] = HEAP32[$1_1 + 1054136 >> 2];
 }
 
 function $11($0_1, $1_1) {
  $1_1 = $1_1 & 255;
  HEAP8[$0_1 + 48 | 0] = HEAPU8[$1_1 + 1053392 | 0];
  HEAP8[$0_1 + 49 | 0] = HEAPU8[$1_1 + 1053556 | 0];
  $1_1 = $1_1 << 2;
  HEAPF32[$0_1 + 36 >> 2] = HEAPF32[$1_1 + 1053320 >> 2];
  HEAP32[$0_1 + 32 >> 2] = HEAP32[$1_1 + 1053248 >> 2];
  HEAPF32[$0_1 + 28 >> 2] = HEAPF32[$1_1 + 1053176 >> 2];
  HEAP32[$0_1 + 24 >> 2] = HEAP32[$1_1 + 1053104 >> 2];
  HEAPF32[$0_1 + 20 >> 2] = HEAPF32[$1_1 + 1053032 >> 2];
  HEAP32[$0_1 + 16 >> 2] = HEAP32[$1_1 + 1052960 >> 2];
  HEAPF32[$0_1 + 12 >> 2] = HEAPF32[$1_1 + 1052888 >> 2];
  HEAPF32[$0_1 + 8 >> 2] = HEAPF32[$1_1 + 1052816 >> 2];
  HEAPF32[$0_1 + 4 >> 2] = HEAPF32[$1_1 + 1052744 >> 2];
  HEAP32[$0_1 >> 2] = HEAP32[$1_1 + 1052672 >> 2];
  HEAP32[$0_1 + 44 >> 2] = HEAP32[$1_1 + 1053484 >> 2];
  HEAPF32[$0_1 + 40 >> 2] = HEAPF32[$1_1 + 1053412 >> 2];
 }
 
 function $12($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $4_1 = 1;
  $5_1 = 2;
  $2_1 = 5;
  $3_1 = 2;
  block3 : {
   block : {
    block9 : {
     block8 : {
      switch (($1_1 & 255) - 1 | 0) {
      case 1:
      case 13:
       $3_1 = 3;
       $2_1 = 4;
       break block;
      case 2:
      case 5:
      case 14:
       $2_1 = 3;
       $3_1 = 3;
       break block;
      case 4:
      case 11:
       $2_1 = 6;
       break block;
      case 7:
       $2_1 = 4;
       break block;
      case 8:
       HEAP16[$0_1 + 2 >> 1] = 7;
       $2_1 = 6;
       break block9;
      default:
       HEAP16[$0_1 + 2 >> 1] = 6;
       $2_1 = 6;
       break block9;
      case 0:
      case 12:
       break block;
      case 3:
      case 6:
      case 9:
      case 16:
       break block3;
      case 15:
       break block8;
      };
     }
     HEAP16[$0_1 + 2 >> 1] = 5;
     $2_1 = 7;
    }
    $3_1 = 0;
    $5_1 = 4;
   }
   HEAP16[$0_1 + $5_1 >> 1] = $2_1;
   $4_1 = $3_1;
  }
  HEAP16[$0_1 >> 1] = $4_1;
 }
 
 function $13($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $3_1 = global$0 - 80 | 0;
  global$0 = $3_1;
  $0_1 = Math_imul($1_1, 108) + $0_1 | 0;
  $5_1 = HEAP32[$0_1 + 176 >> 2];
  HEAP32[$0_1 + 176 >> 2] = $2_1;
  $1_1 = 0;
  $4_1 = HEAPU8[$0_1 + 212 | 0];
  HEAP8[$0_1 + 212 | 0] = $4_1 - (($4_1 | 0) != 0);
  HEAP32[$3_1 + 72 >> 2] = 5;
  HEAP32[$3_1 + 76 >> 2] = 4;
  HEAP32[$3_1 + 64 >> 2] = 7;
  HEAP32[$3_1 + 68 >> 2] = 1024;
  HEAP32[$3_1 + 56 >> 2] = 6;
  HEAP32[$3_1 + 60 >> 2] = 512;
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
  $0_1 = $0_1 + 120 | 0;
  $5_1 = ($5_1 ^ -1) & $2_1;
  block : {
   while (1) {
    $4_1 = ($3_1 + 8 | 0) + $1_1 | 0;
    $6_1 = HEAP32[$4_1 + 12 >> 2];
    if ($6_1 & $5_1) {
     $4_1 = HEAP32[$4_1 + 8 >> 2];
     if ($4_1 >>> 0 >= 8) {
      break block
     }
     HEAP8[$0_1 + $4_1 | 0] = ($6_1 | 0) == 4 ? 5 : 9;
    }
    $1_1 = $1_1 + 8 | 0;
    if (($1_1 | 0) != 64) {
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
      if (!(HEAPU8[$0_1 + 92 | 0] ? ($1_1 | 0) == HEAPU8[$0_1 + 91 | 0] : 0)) {
       HEAP8[$0_1 + 91 | 0] = $1_1;
       $1_1 = 13;
       break block3;
      }
      HEAP8[$0_1 + 94 | 0] = 6;
      HEAP8[$0_1 + 93 | 0] = $1_1;
      $1_1 = 0;
     }
     HEAP8[$0_1 + 92 | 0] = $1_1;
    }
    $1_1 = 1;
    if (!($2_1 & 1)) {
     continue
    }
    break;
   };
   global$0 = $3_1 + 80 | 0;
   return;
  }
  $111($4_1, 8, 1050840);
  wasm2js_trap();
 }
 
 function $14($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $2_1 = global$0 + -64 | 0;
  global$0 = $2_1;
  $3_1 = Math_imul($1_1, 108) + $0_1 | 0;
  $4_1 = HEAPU8[$3_1 + 201 | 0];
  $5_1 = HEAPU8[$3_1 + 217 | 0];
  $6_1 = HEAPU8[$3_1 + 216 | 0];
  $11($2_1 + 12 | 0, $6_1);
  global$0 = $2_1 - -64 | 0;
  if (HEAPU8[$2_1 + 60 | 0] == 1) {
   $6_1 = $4_1 ? ($5_1 & 1 ? 1 : ($6_1 | 0) == 6 ? 2 : 1) : 1;
   $5_1 = HEAP32[$0_1 + 8 >> 2];
   block : {
    if (!$5_1) {
     $0_1 = 0;
     break block;
    }
    $3_1 = HEAP32[$0_1 + 4 >> 2] + 38 | 0;
    $0_1 = 0;
    while (1) {
     $2_1 = 0;
     block1 : {
      if (HEAPU8[$3_1 - 4 | 0] != ($1_1 | 0)) {
       break block1
      }
      $4_1 = HEAPU8[$3_1 - 3 | 0] - 5 & 255;
      if ($4_1 >>> 0 < 30) {
       $2_1 = 0;
       if (916819323 >>> $4_1 & 1) {
        break block1
       }
      }
      $2_1 = HEAPU8[$3_1 | 0] ^ 1;
     }
     $4_1 = $2_1;
     $3_1 = $3_1 + 40 | 0;
     $0_1 = $0_1 + $4_1 | 0;
     $5_1 = $5_1 - 1 | 0;
     if ($5_1) {
      continue
     }
     break;
    };
   }
   $0_1 = $0_1 >>> 0 < $6_1 >>> 0;
  } else {
   $0_1 = 1
  }
  return $0_1;
 }
 
 function $15($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $7_1 = HEAP32[$0_1 + 20 >> 2];
  if ($7_1 >>> 0 <= 23) {
   $5_1 = $0_1 + 12 | 0;
   if (HEAP32[$5_1 >> 2] == ($7_1 | 0)) {
    $6_1 = global$0 - 16 | 0;
    global$0 = $6_1;
    $8($6_1 + 8 | 0, $5_1, HEAP32[$5_1 >> 2], 1, 4, 12);
    $5_1 = HEAP32[$6_1 + 8 >> 2];
    if (($5_1 | 0) != -1) {
     $96($5_1, HEAP32[$6_1 + 12 >> 2]);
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
 
 function $16($0_1, $1_1, $2_1) {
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
    $8($3_1 + 8 | 0, $4_1, HEAP32[$4_1 >> 2], 1, 4, 8);
    $4_1 = HEAP32[$3_1 + 8 >> 2];
    if (($4_1 | 0) != -1) {
     $96($4_1, HEAP32[$3_1 + 12 >> 2]);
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
 
 function $17($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = Math_fround(0), wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $1_1 = Math_imul($1_1, 108) + $0_1 | 0;
  $3_1 = HEAPU8[$1_1 + 216 | 0];
  HEAP16[$1_1 + 220 >> 1] = 0;
  HEAP8[$1_1 + 202 | 0] = 0;
  (wasm2js_i32$0 = $1_1, wasm2js_i32$1 = $18($3_1, 19)), HEAP16[wasm2js_i32$0 + 184 >> 1] = wasm2js_i32$1;
  HEAP16[$1_1 + 182 >> 1] = 0;
  HEAP8[$1_1 + 215 | 0] = 19;
  HEAP8[$1_1 + 205 | 0] = 0;
  HEAP16[$1_1 + 194 >> 1] = 34;
  HEAP8[$1_1 + 122 | 0] = 0;
  HEAP32[$1_1 + 136 >> 2] = 0;
  HEAP32[$1_1 + 164 >> 2] = HEAP32[$1_1 + 164 >> 2] + 1;
  $2_1 = HEAP32[$1_1 + 152 >> 2] + 3 | 0;
  $2_1 = ($2_1 | 0) > 0 ? $2_1 : 0;
  HEAP32[$1_1 + 152 >> 2] = ($2_1 | 0) >= 100 ? 100 : $2_1;
  $1_1 = $1_1 + 120 | 0;
  block1 : {
   block2 : {
    switch ($3_1 | 0) {
    case 0:
     HEAP16[$1_1 + 68 >> 1] = 9;
     $4_1 = Math_fround(HEAP8[$1_1 + 80 | 0]);
     HEAPF32[$1_1 + 16 >> 2] = $4_1 + $4_1;
     break block1;
    case 3:
     break block2;
    default:
     break block1;
    };
   }
   HEAPF32[$1_1 + 16 >> 2] = Math_fround(HEAP8[$1_1 + 80 | 0]) * Math_fround(2.5999999046325684);
  }
  $16($0_1, 1050828, 12);
 }
 
 function $18($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0;
  $3_1 = global$0 + -64 | 0;
  global$0 = $3_1;
  block4 : {
   block14 : {
    block13 : {
     block8 : {
      switch (($1_1 & 255) - 7 | 0) {
      case 0:
      case 8:
       $2_1 = 15;
       break block4;
      case 1:
       $2_1 = $0_1 & 29 ? 27 : 24;
       break block4;
      case 2:
       if (($0_1 & 255) != 13) {
        break block13
       }
       $2_1 = 42;
       break block4;
      case 3:
       $11($3_1 + 12 | 0, $0_1);
       if (!HEAPU8[$3_1 + 61 | 0]) {
        break block14
       }
       $2_1 = 44;
       break block4;
      case 9:
       $2_1 = 34;
       break block4;
      case 10:
       $2_1 = 28;
       break block4;
      case 11:
       $2_1 = 32;
       break block4;
      case 13:
       $2_1 = 30;
       break block4;
      case 18:
       $2_1 = $20($0_1);
       break block4;
      case 19:
       $2_1 = 72;
       break block4;
      case 20:
      case 21:
      case 22:
       $2_1 = $21($0_1, $1_1);
       break block4;
      case 12:
       break block8;
      default:
       break block4;
      };
     }
     $2_1 = HEAPU16[(($0_1 & 255) << 1) + 1054532 >> 1];
     break block4;
    }
    $11($3_1 + 12 | 0, $0_1);
    $2_1 = HEAPU8[$3_1 + 60 | 0] ? 32 : 34;
    break block4;
   }
   block15 : {
    $1_1 = $0_1 & 255;
    if ($1_1 >>> 0 > 13) {
     break block15
    }
    if (!(1 << $1_1 & 8450)) {
     break block15
    }
    $2_1 = 52;
    break block4;
   }
   $1_1 = $3_1 + 12 | 0;
   $0_1 = ($0_1 & 255) << 1;
   HEAP16[$1_1 + 4 >> 1] = HEAPU16[$0_1 + 1054496 >> 1];
   HEAP16[$1_1 + 2 >> 1] = HEAPU16[$0_1 + 1054460 >> 1];
   HEAP16[$1_1 >> 1] = HEAPU16[$0_1 + 1054424 >> 1];
   $2_1 = (HEAPU16[$3_1 + 14 >> 1] + Math_imul(HEAPU16[$3_1 + 16 >> 1], HEAPU16[$3_1 + 12 >> 1]) | 0) + 16 | 0;
  }
  global$0 = $3_1 - -64 | 0;
  return $2_1;
 }
 
 function $19($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $4_1 = Math_imul($1_1, 108) + $0_1 | 0;
  $3_1 = $4_1 + 120 | 0;
  block1 : {
   if (!HEAPU8[$4_1 + 217 | 0]) {
    $5_1 = 8;
    $6_1 = HEAPU8[$3_1 + 96 | 0];
    block : {
     if (!($2_1 & 8)) {
      break block
     }
     if (HEAPU8[$4_1 + 201 | 0] <= 1) {
      break block
     }
     HEAP16[$3_1 + 100 >> 1] = 0;
     HEAP8[$3_1 + 82 | 0] = 0;
     (wasm2js_i32$0 = $3_1, wasm2js_i32$1 = $20($6_1)), HEAP16[wasm2js_i32$0 + 64 >> 1] = wasm2js_i32$1;
     HEAP16[$3_1 + 62 >> 1] = 0;
     HEAP8[$3_1 + 95 | 0] = 25;
     HEAP8[$3_1 + 85 | 0] = 0;
     HEAP32[$3_1 + 32 >> 2] = 0;
     HEAP32[$3_1 + 16 >> 2] = 0;
     HEAP32[$3_1 >> 2] = 0;
     HEAP32[$3_1 + 4 >> 2] = 0;
     HEAP32[$3_1 + 44 >> 2] = HEAP32[$3_1 + 44 >> 2] + 1;
     $5_1 = 14;
     $2_1 = 24;
     break block1;
    }
    HEAP16[$3_1 + 100 >> 1] = 0;
    HEAP8[$3_1 + 82 | 0] = 0;
    (wasm2js_i32$0 = $3_1, wasm2js_i32$1 = $18($6_1, 10)), HEAP16[wasm2js_i32$0 + 64 >> 1] = wasm2js_i32$1;
    HEAP16[$3_1 + 62 >> 1] = 0;
    HEAP8[$3_1 + 95 | 0] = 10;
    HEAP8[$3_1 + 85 | 0] = 0;
    HEAP32[$3_1 + 32 >> 2] = 0;
    HEAP32[$3_1 + 16 >> 2] = 0;
    HEAP32[$3_1 >> 2] = 0;
    HEAP32[$3_1 + 4 >> 2] = 0;
    HEAP32[$3_1 + 44 >> 2] = HEAP32[$3_1 + 44 >> 2] + 1;
    $2_1 = ($6_1 | 0) == 6 ? 38 : 16;
    break block1;
   }
   $2_1 = HEAPU8[$3_1 + 96 | 0];
   HEAP16[$3_1 + 100 >> 1] = 0;
   HEAP8[$3_1 + 82 | 0] = 0;
   (wasm2js_i32$0 = $3_1, wasm2js_i32$1 = $21($2_1, 29)), HEAP16[wasm2js_i32$0 + 64 >> 1] = wasm2js_i32$1;
   HEAP16[$3_1 + 62 >> 1] = 0;
   HEAP8[$3_1 + 95 | 0] = 29;
   HEAP8[$3_1 + 85 | 0] = 0;
   HEAP32[$3_1 + 32 >> 2] = 0;
   HEAP32[$3_1 + 16 >> 2] = 0;
   HEAP32[$3_1 >> 2] = 0;
   HEAP32[$3_1 + 4 >> 2] = 0;
   HEAP32[$3_1 + 44 >> 2] = HEAP32[$3_1 + 44 >> 2] + 1;
   $5_1 = 11;
   $2_1 = 18;
  }
  HEAP16[$3_1 + 68 >> 1] = $2_1;
  HEAP8[$0_1 + 370 | 0] = $1_1;
  HEAP8[$0_1 + 369 | 0] = 34;
  HEAP8[$0_1 + 368 | 0] = $5_1;
  $15($0_1, 5, HEAPF32[$3_1 + 8 >> 2], Math_fround(HEAPF32[$3_1 + 12 >> 2] + Math_fround(-42.0)), 24);
  $16($0_1, 1050925, 11);
 }
 
 function $20($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $38($1_1 + 10 | 0, $0_1);
  $0_1 = 58;
  block1 : {
   block : {
    switch (HEAPU8[$1_1 + 10 | 0] - 1 | 0) {
    default:
     $0_1 = Math_imul(HEAPU16[$1_1 + 14 >> 1], HEAPU16[$1_1 + 12 >> 1]) + 30 | 0;
     break block1;
    case 0:
     break block;
    case 1:
     break block1;
    };
   }
   $0_1 = Math_imul(HEAPU16[$1_1 + 14 >> 1], HEAPU16[$1_1 + 12 >> 1]) + 28 | 0;
  }
  global$0 = $1_1 + 16 | 0;
  return $0_1;
 }
 
 function $21($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  block2 : {
   block7 : {
    block6 : {
     block8 : {
      block5 : {
       block4 : {
        block3 : {
         block1 : {
          block : {
           $1_1 = $1_1 & 255;
           if (($1_1 | 0) != 29) {
            $3_1 = $2_1 + 8 | 0;
            $35($3_1, $0_1);
            $0_1 = $3_1 + (($1_1 | 0) == 28 ? 4 : 0) | 0;
            $3_1 = HEAPU16[$0_1 >> 1] | HEAPU16[$0_1 + 2 >> 1] << 16;
            $0_1 = $3_1 >>> 16 | 0;
            $1_1 = 44;
            switch (($3_1 & 255) - 2 | 0) {
            case 0:
             break block;
            case 1:
            case 6:
             break block1;
            case 3:
             break block3;
            case 4:
             break block4;
            case 5:
             break block5;
            default:
             break block2;
            };
           }
           $12($2_1 + 2 | 0, $0_1);
           $1_1 = 78;
           switch (HEAPU16[$2_1 + 2 >> 1] - 1 | 0) {
           case 0:
            break block2;
           case 1:
            break block6;
           case 2:
            break block7;
           default:
            break block8;
           };
          }
          $1_1 = Math_imul($0_1, 7) + 23 | 0;
          break block2;
         }
         $1_1 = 40;
         break block2;
        }
        $1_1 = 52;
        break block2;
       }
       $1_1 = 48;
       break block2;
      }
      $1_1 = Math_imul($0_1, 6) + 24 | 0;
      break block2;
     }
     $1_1 = Math_imul(HEAPU16[$2_1 + 6 >> 1], HEAPU16[$2_1 + 4 >> 1]) + 30 | 0;
     break block2;
    }
    $1_1 = (HEAPU16[$2_1 + 4 >> 1] << 3) + 28 | 0;
    break block2;
   }
   $1_1 = Math_imul(HEAPU16[$2_1 + 4 >> 1], 17) + 26 | 0;
  }
  global$0 = $2_1 + 16 | 0;
  return $1_1;
 }
 
 function $22($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = Math_fround(0), $9_1 = 0;
  $5_1 = global$0 + -64 | 0;
  global$0 = $5_1;
  $6_1 = $2_1 & 8;
  $4_1 = Math_imul($1_1, 108) + $0_1 | 0;
  $3_1 = $4_1 + 120 | 0;
  $7_1 = HEAPU8[$4_1 + 216 | 0];
  block1 : {
   block2 : {
    block3 : {
     block15 : {
      block13 : {
       block14 : {
        block12 : {
         block11 : {
          block8 : {
           block7 : {
            block9 : {
             block6 : {
              block4 : {
               $8_1 = HEAPF32[$4_1 + 132 >> 2];
               if (!($8_1 >= Math_fround(295.5) & HEAPF32[$4_1 + 140 >> 2] >= Math_fround(0.0))) {
                $4_1 = 0;
                if (HEAPU8[$3_1 + 102 | 0]) {
                 break block1
                }
                $2_1 = HEAPU8[$3_1 + 2 | 0];
                if (!$2_1) {
                 break block2
                }
                if (!($8_1 < Math_fround(270.0))) {
                 break block2
                }
                if (HEAPU16[$3_1 + 74 >> 1]) {
                 break block2
                }
                if ($6_1) {
                 break block3
                }
                if (HEAPU8[$3_1 + 97 | 0] != 1) {
                 break block4
                }
                break block3;
               }
               block5 : {
                if (HEAP32[$3_1 + 32 >> 2] < 100) {
                 break block5
                }
                if (HEAPU8[$3_1 + 4 | 0]) {
                 break block6
                }
                if (!HEAPU8[$3_1 + 2 | 0]) {
                 break block5
                }
                if (HEAPU8[$3_1 + 3 | 0]) {
                 break block6
                }
               }
               if (HEAPU8[$3_1 + 97 | 0]) {
                break block7
               }
               if (!HEAPU8[$3_1 + 2 | 0]) {
                break block8
               }
               if (HEAPU16[$3_1 + 74 >> 1]) {
                break block8
               }
               if ($6_1) {
                break block9
               }
               if (!$14($0_1, $1_1)) {
                break block8
               }
               $23($0_1, $1_1);
               $4_1 = 1;
               break block1;
              }
              $11($5_1 + 12 | 0, $7_1);
              if (!HEAPU8[$5_1 + 60 | 0]) {
               break block3
              }
              break block2;
             }
             $19($0_1, $1_1, $2_1);
             $4_1 = 1;
             break block1;
            }
            $4_1 = HEAP32[$0_1 + 8 >> 2];
            if ($4_1) {
             $7_1 = Math_imul($4_1, 40);
             $4_1 = HEAP32[$0_1 + 4 >> 2] + 35 | 0;
             while (1) {
              block10 : {
               if (HEAPU8[$4_1 - 1 | 0] != ($1_1 | 0)) {
                break block10
               }
               $9_1 = HEAPU8[$4_1 | 0] - 5 | 0;
               if ($9_1 >>> 0 > 29) {
                break block10
               }
               if (1 << $9_1 & 916819323) {
                break block8
               }
              }
              $4_1 = $4_1 + 40 | 0;
              $7_1 = $7_1 - 40 | 0;
              if ($7_1) {
               continue
              }
              break;
             };
            }
            $17($0_1, $1_1);
            $4_1 = 1;
            break block1;
           }
           $4_1 = ($6_1 | 0) != 0;
           if ($24($0_1, $1_1, $4_1)) {
            break block11
           }
          }
          if (!HEAPU8[$3_1 + 1 | 0]) {
           if (!HEAPU8[$3_1 | 0]) {
            $4_1 = 0;
            break block1;
           }
           $4_1 = 1;
           HEAP8[$3_1 + 83 | 0] = 1;
           $25($0_1, $1_1, $6_1 ? 15 : 7);
           break block1;
          }
          if (!($2_1 & 3)) {
           break block12
          }
          if ($6_1) {
           break block13
          }
          if (!$26($0_1, $1_1)) {
           break block14
          }
          HEAP8[$3_1 + 95 | 0] = 20;
          HEAP8[$3_1 + 1 | 0] = 0;
          HEAP16[$3_1 + 100 >> 1] = 0;
          HEAP8[$3_1 + 82 | 0] = 0;
          HEAP16[$3_1 + 62 >> 1] = 0;
          HEAP16[$3_1 + 64 >> 1] = 30;
          HEAP8[$3_1 + 85 | 0] = 0;
          HEAP32[$3_1 + 16 >> 2] = 0;
          $4_1 = 1;
          HEAP32[$3_1 + 44 >> 2] = HEAP32[$3_1 + 44 >> 2] + 1;
          HEAP8[$3_1 + 86 | 0] = $2_1 & 2 ? 1 : -1;
          $16($0_1, 1050812, 12);
          break block1;
         }
         $27($0_1, $1_1, $4_1);
         $4_1 = 1;
         break block1;
        }
        if ($6_1) {
         break block13
        }
       }
       $2_1 = 8;
       break block15;
      }
      $2_1 = 16;
     }
     $25($0_1, $1_1, $2_1);
     $4_1 = 1;
     break block1;
    }
    $28($5_1 + 12 | 0, $7_1);
    if (HEAPU16[$5_1 + 12 >> 1] == 3) {
     if (!$14($0_1, $1_1)) {
      break block2
     }
    }
    HEAP16[$3_1 + 100 >> 1] = 0;
    HEAP8[$3_1 + 82 | 0] = 0;
    HEAP16[$3_1 + 62 >> 1] = 0;
    HEAP16[$3_1 + 64 >> 1] = 72;
    HEAP8[$3_1 + 95 | 0] = 26;
    HEAP8[$3_1 + 85 | 0] = 0;
    $4_1 = 1;
    HEAP8[$3_1 + 102 | 0] = 1;
    HEAP8[$3_1 + 2 | 0] = 0;
    HEAP16[$3_1 + 74 >> 1] = 40;
    HEAP32[$3_1 + 20 >> 2] = -1069547520;
    HEAP32[$3_1 + 44 >> 2] = HEAP32[$3_1 + 44 >> 2] + 1;
    HEAPF32[$3_1 + 16 >> 2] = HEAPF32[$3_1 + 16 >> 2] * Math_fround(.30000001192092896);
    $1_1 = HEAP32[$3_1 + 32 >> 2] + 3 | 0;
    $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
    HEAP32[$3_1 + 32 >> 2] = ($1_1 | 0) >= 100 ? 100 : $1_1;
    $16($0_1, 1050828, 12);
    break block1;
   }
   block16 : {
    if (!HEAPU8[$3_1 + 1 | 0]) {
     if (HEAPU8[$3_1 | 0]) {
      break block16
     }
     if ($6_1) {
      break block1
     }
     if (!$2_1) {
      break block1
     }
     if (HEAPU16[$3_1 + 74 >> 1]) {
      break block1
     }
     $11($5_1 + 12 | 0, $7_1);
     if (HEAPU8[$5_1 + 60 | 0] != 1) {
      break block1
     }
     if (HEAPU8[$3_1 + 97 | 0]) {
      break block1
     }
     if (!$14($0_1, $1_1)) {
      break block1
     }
     $4_1 = 1;
     HEAP8[$3_1 + 102 | 0] = 1;
     $23($0_1, $1_1);
     break block1;
    }
    $25($0_1, $1_1, 18);
    $4_1 = 1;
    break block1;
   }
   $25($0_1, $1_1, 17);
   $4_1 = 1;
  }
  global$0 = $5_1 - -64 | 0;
  return $4_1;
 }
 
 function $23($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = Math_fround(0);
  $3_1 = global$0 - 112 | 0;
  global$0 = $3_1;
  $1_1 = Math_imul($1_1, 108) + $0_1 | 0;
  $4_1 = HEAPU8[$1_1 + 216 | 0];
  $11($3_1 + 8 | 0, $4_1);
  $2_1 = 42;
  if (($4_1 | 0) != 13) {
   $11($3_1 + 60 | 0, $4_1);
   $2_1 = HEAPU8[$3_1 + 108 | 0] ? 32 : 34;
  }
  $1_1 = $1_1 + 120 | 0;
  HEAP16[$1_1 + 100 >> 1] = 0;
  HEAP8[$1_1 + 82 | 0] = 0;
  HEAP16[$1_1 + 64 >> 1] = $2_1;
  HEAP16[$1_1 + 62 >> 1] = 0;
  HEAP8[$1_1 + 95 | 0] = 9;
  HEAP8[$1_1 + 85 | 0] = 0;
  HEAP16[$1_1 + 74 >> 1] = 28;
  HEAP8[$1_1 + 2 | 0] = 0;
  HEAP32[$1_1 + 44 >> 2] = HEAP32[$1_1 + 44 >> 2] + 1;
  $2_1 = HEAP32[$1_1 + 32 >> 2] + 3 | 0;
  $2_1 = ($2_1 | 0) > 0 ? $2_1 : 0;
  HEAP32[$1_1 + 32 >> 2] = ($2_1 | 0) >= 100 ? 100 : $2_1;
  $5_1 = HEAPF32[$3_1 + 48 >> 2];
  block1 : {
   if (!(!(HEAP8[$3_1 + 56 | 0] & 1) & $5_1 > Math_fround(0.0))) {
    if (!(HEAPF32[$1_1 + 12 >> 2] >= Math_fround(295.5))) {
     break block1
    }
    if (!(HEAPF32[$1_1 + 20 >> 2] >= Math_fround(0.0))) {
     break block1
    }
    HEAPF32[$1_1 + 16 >> 2] = HEAPF32[$1_1 + 16 >> 2] * Math_fround(.20000000298023224);
    break block1;
   }
   HEAPF32[$1_1 + 16 >> 2] = $5_1 * Math_fround(HEAP8[$1_1 + 80 | 0]);
   if ($4_1) {
    break block1
   }
   HEAP32[$1_1 + 20 >> 2] = -1063256064;
  }
  $16($0_1, 1050828, 12);
  global$0 = $3_1 + 112 | 0;
 }
 
 function $24($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $4_1 = global$0 - 16 | 0;
  global$0 = $4_1;
  $3_1 = Math_imul($1_1, 108) + $0_1 | 0;
  block : {
   if (!HEAPU8[$3_1 + 122 | 0]) {
    break block
   }
   $3_1 = $3_1 + 120 | 0;
   if (HEAPU16[$3_1 + 74 >> 1]) {
    break block
   }
   $5_1 = $4_1 + 8 | 0;
   $35($5_1, HEAPU8[$3_1 + 96 | 0]);
   $6_1 = 1;
   block3 : {
    block2 : {
     switch (HEAPU8[($2_1 ? 4 : 0) + $5_1 | 0] - 6 | 0) {
     case 0:
      $2_1 = HEAP32[$0_1 + 8 >> 2];
      if (!$2_1) {
       break block
      }
      $2_1 = Math_imul($2_1, 40);
      $0_1 = HEAP32[$0_1 + 4 >> 2] + 35 | 0;
      while (1) {
       if (HEAPU8[$0_1 - 1 | 0] == ($1_1 | 0) & HEAPU8[$0_1 | 0] == 31) {
        break block3
       }
       $0_1 = $0_1 + 40 | 0;
       $2_1 = $2_1 - 40 | 0;
       if ($2_1) {
        continue
       }
       break;
      };
      break block;
     case 1:
      break block2;
     default:
      break block;
     };
    }
    $2_1 = HEAP32[$0_1 + 8 >> 2];
    if (!$2_1) {
     break block
    }
    $2_1 = Math_imul($2_1, 40);
    $0_1 = HEAP32[$0_1 + 4 >> 2] + 35 | 0;
    while (1) {
     if (HEAPU8[$0_1 - 1 | 0] == ($1_1 | 0) & HEAPU8[$0_1 | 0] == 32) {
      break block3
     }
     $0_1 = $0_1 + 40 | 0;
     $2_1 = $2_1 - 40 | 0;
     if ($2_1) {
      continue
     }
     break;
    };
    break block;
   }
   $6_1 = 0;
  }
  global$0 = $4_1 + 16 | 0;
  return $6_1;
 }
 
 function $25($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $1_1 = Math_imul($1_1, 108) + $0_1 | 0;
  $3_1 = HEAPU8[$1_1 + 216 | 0];
  HEAP16[$1_1 + 220 >> 1] = 0;
  HEAP8[$1_1 + 202 | 0] = 0;
  (wasm2js_i32$0 = $1_1, wasm2js_i32$1 = $18($3_1, $2_1)), HEAP16[wasm2js_i32$0 + 184 >> 1] = wasm2js_i32$1;
  HEAP16[$1_1 + 182 >> 1] = 0;
  HEAP8[$1_1 + 215 | 0] = $2_1;
  HEAP8[$1_1 + 205 | 0] = 0;
  HEAP32[$1_1 + 164 >> 2] = HEAP32[$1_1 + 164 >> 2] + 1;
  $1_1 = $1_1 + 120 | 0;
  $4_1 = 1050812;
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
   $4_1 = 1050800;
   $5_1 = 1;
  }
  HEAP8[$1_1 + $5_1 | 0] = 0;
  block8 : {
   block7 : {
    switch ($2_1 - 7 | 0) {
    default:
     HEAP8[$1_1 + 102 | 0] = 1;
     break block8;
    case 0:
     HEAPF32[$1_1 + 16 >> 2] = Math_fround(HEAP8[$1_1 + 80 | 0]) * Math_fround(2.200000047683716);
     break block8;
    case 1:
     HEAPF32[$1_1 + 16 >> 2] = Math_fround(HEAP8[$1_1 + 80 | 0]) * Math_fround(3.4000000953674316);
     block10 : {
      block9 : {
       if (($3_1 | 0) != 10) {
        break block9
       }
       if (!HEAPU8[$1_1 + 81 | 0]) {
        break block9
       }
       $2_1 = 1;
       if (!(HEAP8[$1_1 + 97 | 0] & 1)) {
        break block10
       }
      }
      $2_1 = $29($1_1, 1);
     }
     HEAP8[$1_1 + 85 | 0] = $2_1;
     break block8;
    case 8:
     HEAPF32[$1_1 + 16 >> 2] = Math_fround(HEAP8[$1_1 + 80 | 0]) * Math_fround(1.399999976158142);
     break block8;
    case 9:
     break block7;
    };
   }
   HEAPF32[$1_1 + 16 >> 2] = Math_fround(HEAP8[$1_1 + 80 | 0]) * Math_fround(1.7999999523162842);
  }
  $16($0_1, $4_1, 12);
 }
 
 function $26($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0;
  block1 : {
   $2_1 = $0_1 + 120 | 0;
   $0_1 = $2_1 + Math_imul($1_1 ^ 1, 108) | 0;
   block : {
    if (!(HEAPF32[$0_1 + 12 >> 2] >= Math_fround(295.5))) {
     break block
    }
    if (!(HEAPF32[$0_1 + 20 >> 2] >= Math_fround(0.0))) {
     break block
    }
    if (HEAPU16[$0_1 + 68 >> 1]) {
     break block
    }
    $3_1 = HEAPU8[$0_1 + 95 | 0] - 5 & 255;
    if ($3_1 >>> 0 >= 25) {
     break block1
    }
    if (!(18285537 >>> $3_1 & 1)) {
     break block1
    }
   }
   return 0;
  }
  return Math_fround(Math_abs(Math_fround(HEAPF32[(Math_imul($1_1, 108) + $2_1 | 0) + 8 >> 2] - HEAPF32[$0_1 + 8 >> 2]))) <= Math_fround(66.0);
 }
 
 function $27($0_1, $1_1, $2_1) {
  var $3_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $1_1 = Math_imul($1_1, 108) + $0_1 | 0;
  $3_1 = HEAPU8[$1_1 + 216 | 0];
  HEAP16[$1_1 + 220 >> 1] = 0;
  HEAP8[$1_1 + 202 | 0] = 0;
  $2_1 = $2_1 ? 28 : 27;
  (wasm2js_i32$0 = $1_1, wasm2js_i32$1 = $21($3_1, $2_1)), HEAP16[wasm2js_i32$0 + 184 >> 1] = wasm2js_i32$1;
  HEAP16[$1_1 + 182 >> 1] = 0;
  HEAP8[$1_1 + 215 | 0] = $2_1;
  HEAP8[$1_1 + 205 | 0] = 0;
  HEAP16[$1_1 + 194 >> 1] = 34;
  HEAP8[$1_1 + 122 | 0] = 0;
  HEAP32[$1_1 + 164 >> 2] = HEAP32[$1_1 + 164 >> 2] + 1;
  HEAPF32[$1_1 + 136 >> 2] = HEAPF32[$1_1 + 136 >> 2] * Math_fround(.20000000298023224);
  $2_1 = $1_1;
  $1_1 = HEAP32[$1_1 + 152 >> 2] + 3 | 0;
  $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
  HEAP32[$2_1 + 152 >> 2] = ($1_1 | 0) >= 100 ? 100 : $1_1;
  $16($0_1, 1050828, 12);
 }
 
 function $28($0_1, $1_1) {
  var $2_1 = 0;
  $2_1 = 1;
  block : {
   block9 : {
    block7 : {
     switch (($1_1 & 255) - 1 | 0) {
     default:
      HEAP32[$0_1 + 4 >> 2] = 1091148186;
      HEAP32[$0_1 + 8 >> 2] = 1089260749;
      break block9;
     case 1:
     case 8:
     case 11:
     case 13:
     case 15:
      HEAP16[$0_1 + 2 >> 1] = 2;
      $2_1 = 3;
      break block;
     case 2:
      HEAP32[$0_1 + 4 >> 2] = 1087163597;
      HEAP32[$0_1 + 8 >> 2] = 1092196762;
      break block9;
     case 3:
      HEAP16[$0_1 + 2 >> 1] = 1;
      $2_1 = 3;
      break block;
     case 4:
      HEAP16[$0_1 + 2 >> 1] = 3;
      $2_1 = 2;
      break block;
     case 5:
     case 6:
     case 14:
      HEAP16[$0_1 + 2 >> 1] = 4;
      $2_1 = 2;
      break block;
     case 10:
      HEAP32[$0_1 + 4 >> 2] = 1089680179;
      HEAP32[$0_1 + 8 >> 2] = 1090938470;
      break block9;
     case 0:
     case 7:
     case 9:
     case 12:
      break block;
     case 16:
      break block7;
     };
    }
    HEAP32[$0_1 + 4 >> 2] = 1088841318;
    HEAP32[$0_1 + 8 >> 2] = 1091357901;
   }
   $2_1 = 0;
  }
  HEAP16[$0_1 >> 1] = $2_1;
 }
 
 function $29($0_1, $1_1) {
  var $2_1 = 0;
  block : {
   if (!HEAPU8[$0_1 + 81 | 0]) {
    break block
   }
   if (!(HEAP8[$0_1 + 97 | 0] & 1)) {
    break block
   }
   $2_1 = HEAPU8[HEAPU8[$0_1 + 96 | 0] + 1052652 | 0] == ($1_1 & 255);
  }
  return $2_1;
 }
 
 function $30($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = Math_fround(0), $6_1 = 0, $7_1 = 0, $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = Math_fround(0), $21_1 = Math_fround(0), wasm2js_i32$0 = 0, wasm2js_f32$0 = Math_fround(0);
  $10_1 = global$0 - 128 | 0;
  global$0 = $10_1;
  $12_1 = $0_1 + 120 | 0;
  $4_1 = $12_1 + Math_imul($1_1, 108) | 0;
  $3_1 = HEAP32[$4_1 + 40 >> 2];
  block : {
   if (($3_1 | 0) <= 0) {
    break block
   }
   if (HEAPU32[$0_1 + 340 >> 2] % 5 | 0) {
    break block
   }
   $6_1 = HEAP32[$4_1 + 24 >> 2];
   if (($6_1 | 0) < 2) {
    break block
   }
   HEAP32[$4_1 + 40 >> 2] = $3_1 - 1;
   HEAP32[$4_1 + 24 >> 2] = $6_1 - 1;
  }
  $3_1 = HEAPU8[$4_1 + 81 | 0];
  block1 : {
   if (!$3_1) {
    break block1
   }
   $6_1 = HEAPU16[$4_1 + 60 >> 1];
   $7_1 = $6_1 - (($6_1 | 0) != 0) | 0;
   HEAP16[$4_1 + 60 >> 1] = $7_1;
   $11_1 = ($7_1 >>> 0) % 6 | 0;
   block2 : {
    if (($3_1 | 0) != 3) {
     break block2
    }
    if ($11_1) {
     break block2
    }
    $3_1 = HEAP32[$4_1 + 32 >> 2] + 1 | 0;
    $3_1 = ($3_1 | 0) > 0 ? $3_1 : 0;
    HEAP32[$4_1 + 32 >> 2] = ($3_1 | 0) >= 100 ? 100 : $3_1;
   }
   $3_1 = $29($4_1, 4);
   block3 : {
    block4 : {
     if (!HEAPU8[$4_1 + 97 | 0]) {
      if (!($3_1 | HEAPU8[$4_1 + 96 | 0] == 14)) {
       break block3
      }
      break block4;
     }
     if (!$3_1) {
      break block3
     }
    }
    $11_1 = HEAP32[$4_1 + 24 >> 2];
    if (($11_1 | 0) <= 0) {
     break block3
    }
    if ((($7_1 & 65535) >>> 0) % (($3_1 ? 10 : 8) >>> 0) | 0) {
     break block1
    }
    $3_1 = HEAP32[$4_1 + 28 >> 2];
    $7_1 = $11_1 + 1 | 0;
    HEAP32[$4_1 + 24 >> 2] = ($3_1 | 0) < ($7_1 | 0) ? $3_1 : $7_1;
   }
   if ($6_1 >>> 0 >= 2) {
    break block1
   }
   if (HEAPU8[$4_1 + 99 | 0] == 1) {
    HEAP8[$4_1 + 97 | 0] = 1;
    HEAP8[$4_1 + 98 | 0] = 1;
    HEAP8[$4_1 + 99 | 0] = 1;
    HEAP8[$4_1 + 81 | 0] = 1;
    HEAP16[$4_1 + 60 >> 1] = 720;
    break block1;
   }
   HEAP8[$4_1 + 97 | 0] = 0;
   HEAP8[$4_1 + 81 | 0] = 0;
   $16($0_1, 1052140, 10);
  }
  HEAP8[$4_1 + 105 | 0] = $2_1 >>> 3 & 1;
  $3_1 = HEAPU16[$4_1 + 68 >> 1];
  $15_1 = $3_1 - (($3_1 | 0) != 0) | 0;
  HEAP16[$4_1 + 68 >> 1] = $15_1;
  $3_1 = HEAPU16[$4_1 + 70 >> 1];
  HEAP16[$4_1 + 70 >> 1] = $3_1 - (($3_1 | 0) != 0);
  $3_1 = HEAPU16[$4_1 + 72 >> 1];
  HEAP16[$4_1 + 72 >> 1] = $3_1 - (($3_1 | 0) != 0);
  $3_1 = HEAPU16[$4_1 + 74 >> 1];
  HEAP16[$4_1 + 74 >> 1] = $3_1 - (($3_1 | 0) != 0);
  $3_1 = HEAPU8[$4_1 + 88 | 0];
  HEAP8[$4_1 + 88 | 0] = $3_1 - (($3_1 | 0) != 0);
  $3_1 = HEAPU16[$4_1 + 78 >> 1];
  HEAP16[$4_1 + 78 >> 1] = $3_1 - (($3_1 | 0) != 0);
  block9 : {
   block10 : {
    block30 : {
     block21 : {
      block13 : {
       block28 : {
        block27 : {
         block111 : {
          block112 : {
           block24 : {
            block26 : {
             block23 : {
              block25 : {
               block14 : {
                block15 : {
                 block16 : {
                  block17 : {
                   block18 : {
                    block19 : {
                     block22 : {
                      block20 : {
                       block8 : {
                        block6 : {
                         block7 : {
                          block5 : {
                           $16_1 = HEAPU8[$4_1 + 95 | 0];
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
                           case 20:
                           case 21:
                           case 22:
                           case 23:
                           case 24:
                           case 25:
                            break block5;
                           case 1:
                           case 18:
                            break block6;
                           case 7:
                           case 19:
                            break block7;
                           case 8:
                            break block8;
                           case 9:
                           case 10:
                           case 17:
                            break block9;
                           default:
                            break block10;
                           };
                          }
                          $7_1 = HEAPU16[$4_1 + 62 >> 1];
                          $11_1 = $7_1 + 1 | 0;
                          HEAP16[$4_1 + 62 >> 1] = $11_1;
                          block12 : {
                           switch ($16_1 - 9 | 0) {
                           case 0:
                            if (($7_1 | 0) == 17) {
                             break block20
                            }
                            if (($7_1 | 0) != 10) {
                             break block21
                            }
                            $3_1 = HEAPU8[$4_1 + 96 | 0];
                            break block22;
                           case 1:
                            break block12;
                           case 10:
                            break block14;
                           case 11:
                            break block15;
                           case 15:
                            break block16;
                           case 16:
                            break block17;
                           case 17:
                            break block18;
                           case 18:
                           case 19:
                           case 20:
                            break block19;
                           default:
                            break block13;
                           };
                          }
                          $6_1 = HEAPU8[$4_1 + 96 | 0];
                          $11($10_1, $6_1);
                          if (HEAPU8[$10_1 + 49 | 0] == 1) {
                           if (($11_1 & 65535) != 14) {
                            break block13
                           }
                           $5_1 = Math_fround(252.0);
                           switch ($6_1 - 14 | 0) {
                           case 0:
                            break block23;
                           case 1:
                            break block24;
                           case 2:
                            break block25;
                           default:
                            break block26;
                           };
                          }
                          $8_1 = HEAPF32[$4_1 + 8 >> 2];
                          $5_1 = Math_fround(HEAP8[$4_1 + 80 | 0]);
                          if (($6_1 | 0) == 1) {
                           break block27
                          }
                          if (($6_1 | 0) != 13) {
                           $9_1 = HEAPF32[($12_1 + Math_imul($1_1 ^ 1, 108) | 0) + 8 >> 2];
                           if (($6_1 | 0) == 8) {
                            $3_1 = -6;
                            $6_1 = $11_1 & 65535;
                            while (1) {
                             if (!$3_1) {
                              break block13
                             }
                             $7_1 = $3_1 + 1051034 | 0;
                             $3_1 = $3_1 + 2 | 0;
                             if (($6_1 | 0) != HEAPU16[$7_1 >> 1]) {
                              continue
                             }
                             break;
                            };
                            $5_1 = $9_1 < Math_fround(44.0) ? Math_fround(44.0) : $9_1;
                            $31($0_1, $1_1, 13, $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1, Math_fround(58.0), Math_fround(170.0), HEAP32[$10_1 + 44 >> 2] / 3 | 0, 11);
                            HEAP8[$0_1 + 368 | 0] = 9;
                            break block13;
                           }
                           $3_1 = $32($6_1, 10);
                           if (HEAPU8[$4_1 + 81 | 0]) {
                            if (($7_1 + 6 & 65535) >>> 0 >= ($3_1 & 65535) >>> 0) {
                             break block13
                            }
                            $5_1 = $8_1 <= $9_1 ? Math_fround(1.0) : Math_fround(-1.0);
                            if (Math_fround(Math_abs($5_1)) < Math_fround(2147483648.0)) {
                             $3_1 = ~~$5_1
                            } else {
                             $3_1 = -2147483648
                            }
                            HEAP8[$4_1 + 80 | 0] = $5_1 == $5_1 ? ($5_1 > Math_fround(127.0) ? 127 : $5_1 >= Math_fround(-128.0) ? $3_1 : -128) : 0;
                            $9_1 = Math_fround(Math_fround(Math_fround(Math_abs(Math_fround($9_1 - $8_1))) + Math_fround(-46.0)) * Math_fround(.30000001192092896));
                            $3_1 = global$0 - 32 | 0;
                            global$0 = $3_1;
                            $8_1 = ($11_1 & 65535) >>> 0 < 8 ? Math_fround(26.0) : Math_fround(14.0);
                            if (!($8_1 >= Math_fround(0.0))) {
                             HEAPF32[$3_1 + 8 >> 2] = 0;
                             HEAPF32[$3_1 + 12 >> 2] = $8_1;
                             HEAP32[$3_1 + 24 >> 2] = $3_1 + 12;
                             HEAP32[$3_1 + 28 >> 2] = 3;
                             HEAP32[$3_1 + 16 >> 2] = $3_1 + 8;
                             HEAP32[$3_1 + 20 >> 2] = 3;
                             $107(1048827, $3_1 + 16 | 0, 1051604);
                             wasm2js_trap();
                            }
                            global$0 = $3_1 + 32 | 0;
                            $13_1 = $5_1;
                            $5_1 = $9_1 < Math_fround(0.0) ? Math_fround(0.0) : $9_1;
                            HEAPF32[$4_1 + 16 >> 2] = $13_1 * ($5_1 > $8_1 ? $8_1 : $5_1);
                            break block13;
                           }
                           $6_1 = $11_1 & 65535;
                           if (($6_1 | 0) == 3) {
                            break block28
                           }
                           if ($6_1 >>> 0 < 8) {
                            break block13
                           }
                           if (($7_1 + 6 & 65535) >>> 0 >= ($3_1 & 65535) >>> 0) {
                            break block13
                           }
                           $8_1 = Math_fround(Math_abs(HEAPF32[$4_1 + 16 >> 2]));
                           $8_1 = $8_1 != $8_1 ? Math_fround(3.5999999046325684) : $8_1;
                           HEAPF32[$4_1 + 16 >> 2] = ($8_1 > Math_fround(3.5999999046325684) ? $8_1 : Math_fround(3.5999999046325684)) * $5_1;
                           break block13;
                          }
                          $12_1 = 0;
                          HEAP32[$10_1 + 88 >> 2] = 0;
                          HEAP16[$10_1 + 84 >> 1] = 30;
                          HEAP32[$10_1 + 80 >> 2] = 1376268;
                          $7_1 = (Math_imul(HEAP32[$10_1 + 44 >> 2], 38) | 0) / 100 | 0;
                          $15_1 = $10_1 - -64 | 0;
                          $17_1 = $10_1 + 80 | 0;
                          $18_1 = $11_1 & 65535;
                          while (1) {
                           if (($18_1 | 0) == HEAPU16[$17_1 + ($12_1 << 1) >> 1]) {
                            HEAP32[$10_1 + 64 >> 2] = -1082130432;
                            HEAP32[$10_1 + 68 >> 2] = 1065353216;
                            $19_1 = $12_1 ? 1 : 2;
                            $9_1 = Math_fround(Math_fround(Math_fround($12_1 >>> 0) * Math_fround(74.0)) + Math_fround(62.0));
                            $3_1 = 0;
                            while (1) {
                             $6_1 = $3_1;
                             $5_1 = Math_fround($8_1 + Math_fround($9_1 * HEAPF32[$15_1 + ($3_1 << 2) >> 2]));
                             block29 : {
                              if (!($5_1 >= Math_fround(24.0))) {
                               break block29
                              }
                              if (!($5_1 <= Math_fround(1056.0))) {
                               break block29
                              }
                              $31($0_1, $1_1, 21, $5_1, Math_fround(58.0), Math_fround(126.0), $7_1, 4);
                              $3_1 = HEAP32[$0_1 + 8 >> 2];
                              if (!$3_1) {
                               break block29
                              }
                              $3_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($3_1, 40) | 0;
                              if (($3_1 | 0) == 40) {
                               break block29
                              }
                              HEAP8[$3_1 - 4 | 0] = $19_1;
                              HEAP8[$3_1 - 2 | 0] = 1;
                             }
                             $3_1 = 1;
                             if (!($6_1 & 1)) {
                              continue
                             }
                             break;
                            };
                            HEAP8[$0_1 + 368 | 0] = 9;
                           }
                           $12_1 = $12_1 + 1 | 0;
                           if (($12_1 | 0) != 3) {
                            continue
                           }
                           break;
                          };
                          break block13;
                         }
                         $3_1 = HEAPU16[$4_1 + 62 >> 1] + 1 | 0;
                         HEAP16[$4_1 + 62 >> 1] = $3_1 >>> 0 >= 65535 ? 65535 : $3_1;
                         $3_1 = HEAPU16[$4_1 + 66 >> 1];
                         if (!$3_1) {
                          break block30
                         }
                         HEAP16[$4_1 + 66 >> 1] = $3_1 - 1;
                         break block9;
                        }
                        $3_1 = HEAPU16[$4_1 + 62 >> 1] + 1 | 0;
                        HEAP16[$4_1 + 62 >> 1] = $3_1;
                        if (HEAPU16[$4_1 + 64 >> 1] > ($3_1 & 65535) >>> 0) {
                         break block9
                        }
                        break block30;
                       }
                       $0_1 = HEAPU16[$4_1 + 62 >> 1] + 1 | 0;
                       HEAP16[$4_1 + 62 >> 1] = $0_1 >>> 0 >= 65535 ? 65535 : $0_1;
                       if (HEAPU8[$4_1 + 104 | 0] != 1) {
                        break block9
                       }
                       $0_1 = HEAPU16[$4_1 + 66 >> 1];
                       if (!$0_1) {
                        HEAP8[$4_1 + 95 | 0] = 22;
                        HEAP8[$4_1 + 104 | 0] = 0;
                        HEAP16[$4_1 + 100 >> 1] = 0;
                        HEAP8[$4_1 + 82 | 0] = 0;
                        HEAP16[$4_1 + 62 >> 1] = 0;
                        HEAP16[$4_1 + 64 >> 1] = 16;
                        HEAP16[$4_1 + 84 >> 1] = 0;
                        HEAP16[$4_1 + 68 >> 1] = 22;
                        HEAP32[$4_1 + 44 >> 2] = HEAP32[$4_1 + 44 >> 2] + 1;
                        break block9;
                       }
                       HEAP16[$4_1 + 66 >> 1] = $0_1 - 1;
                       break block9;
                      }
                      if (!HEAPU8[$4_1 + 81 | 0]) {
                       break block21
                      }
                      if (HEAP8[$4_1 + 97 | 0] & 1) {
                       break block21
                      }
                      $3_1 = 2;
                      if (HEAPU8[$4_1 + 96 | 0] != 2) {
                       break block21
                      }
                     }
                     $11($10_1 + 72 | 0, $3_1);
                     if (HEAPU8[$10_1 + 120 | 0] != 1) {
                      break block21
                     }
                     $33($0_1, $1_1);
                     break block21;
                    }
                    $3_1 = $12_1 + Math_imul($1_1 ^ 1, 108) | 0;
                    $9_1 = HEAPF32[$3_1 + 8 >> 2];
                    $12_1 = 0;
                    block31 : {
                     if (HEAPU16[$3_1 + 68 >> 1]) {
                      break block31
                     }
                     $6_1 = HEAPU8[$3_1 + 95 | 0];
                     block32 : {
                      if ($6_1 >>> 0 > 22) {
                       break block32
                      }
                      if (1 << $6_1 & 6316032) {
                       break block31
                      }
                      if (($6_1 | 0) != 12) {
                       break block32
                      }
                      if (HEAPU8[$3_1 + 104 | 0]) {
                       break block31
                      }
                      if (HEAPU8[$3_1 + 84 | 0] > 3) {
                       break block31
                      }
                     }
                     $12_1 = HEAPF32[$3_1 + 12 >> 2] >= Math_fround(295.5) & HEAPF32[$3_1 + 20 >> 2] >= Math_fround(0.0) & ($6_1 | 0) != 10;
                    }
                    $8_1 = HEAPF32[$4_1 + 8 >> 2];
                    $6_1 = $8_1 <= $9_1;
                    $13_1 = HEAPF32[$4_1 + 12 >> 2];
                    $17_1 = HEAP8[$4_1 + 80 | 0];
                    if ($34($4_1)) {
                     $15_1 = $15_1 & 65535;
                     HEAP16[$4_1 + 68 >> 1] = $15_1 >>> 0 <= 2 ? 2 : $15_1;
                    }
                    $5_1 = $6_1 ? Math_fround(1.0) : Math_fround(-1.0);
                    $14_1 = Math_fround($17_1 | 0);
                    block47 : {
                     block54 : {
                      block52 : {
                       block48 : {
                        block40 : {
                         block39 : {
                          block38 : {
                           block51 : {
                            block49 : {
                             block50 : {
                              block36 : {
                               block35 : {
                                block33 : {
                                 block41 : {
                                  block37 : {
                                   block34 : {
                                    if (($16_1 | 0) != 29) {
                                     $6_1 = $10_1 + 72 | 0;
                                     $35($6_1, HEAPU8[$4_1 + 96 | 0]);
                                     $6_1 = $6_1 + (($16_1 | 0) == 28 ? 4 : 0) | 0;
                                     $6_1 = HEAPU16[$6_1 >> 1] | HEAPU16[$6_1 + 2 >> 1] << 16;
                                     $15_1 = $6_1 >>> 16 | 0;
                                     switch (($6_1 & 255) - 1 | 0) {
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
                                     case 6:
                                      break block39;
                                     case 7:
                                      break block40;
                                     default:
                                      break block41;
                                     };
                                    }
                                    $3_1 = HEAPU8[$4_1 + 81 | 0];
                                    $12($10_1 + 72 | 0, HEAPU8[$4_1 + 96 | 0]);
                                    $3_1 = $3_1 >>> 0 > 1 ? 482 : 268;
                                    block44 : {
                                     switch (HEAPU16[$10_1 + 72 >> 1] - 1 | 0) {
                                     default:
                                      $3_1 = $11_1 & 65535;
                                      if ($3_1 >>> 0 < 4) {
                                       break block21
                                      }
                                      if ($3_1 >>> 0 >= (Math_imul(HEAPU16[$10_1 + 76 >> 1], HEAPU16[$10_1 + 74 >> 1]) + 12 & 65535) >>> 0) {
                                       break block21
                                      }
                                      HEAP8[$4_1 + 80 | 0] = $5_1 == $5_1 ? ($5_1 > Math_fround(127.0) ? 127 : $5_1 >= Math_fround(-128.0) ? (Math_fround(Math_abs($5_1)) < Math_fround(2147483648.0) ? ~~$5_1 : -2147483648) : -128) : 0;
                                      $13_1 = $5_1;
                                      $5_1 = ($11_1 & 65535) >>> 0 < 12 ? Math_fround(26.0) : Math_fround(14.0);
                                      $8_1 = Math_fround(Math_fround(Math_fround(Math_abs(Math_fround($9_1 - $8_1))) + Math_fround(-46.0)) * Math_fround(.30000001192092896));
                                      $8_1 = $8_1 < Math_fround(0.0) ? Math_fround(0.0) : $8_1;
                                      HEAPF32[$4_1 + 16 >> 2] = $13_1 * ($5_1 < $8_1 ? $5_1 : $8_1);
                                      break block21;
                                     case 0:
                                      if (($11_1 & 65535) != 15) {
                                       break block21
                                      }
                                      $31($0_1, $1_1, 33, Math_fround($8_1 + Math_fround($14_1 * Math_fround(214.0))), Math_fround(372.0), Math_fround(86.0), ($3_1 << 1 >>> 0) / 9 | 0, 1);
                                      $3_1 = HEAP32[$0_1 + 8 >> 2];
                                      block46 : {
                                       if (!$3_1) {
                                        break block46
                                       }
                                       $3_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($3_1, 40) | 0;
                                       if (($3_1 | 0) == 40) {
                                        break block46
                                       }
                                       HEAP8[$3_1 - 4 | 0] = 6;
                                       HEAPF32[$3_1 - 36 >> 2] = $13_1 + Math_fround(-44.0);
                                       HEAP16[$3_1 - 12 >> 1] = 56;
                                      }
                                      HEAP8[$0_1 + 368 | 0] = 10;
                                      break block21;
                                     case 1:
                                      if (($11_1 & 65535) >>> 0 <= 11) {
                                       break block21
                                      }
                                      $6_1 = $7_1 - 11 | 0;
                                      if ($6_1 & 7) {
                                       break block21
                                      }
                                      $7_1 = ($6_1 & 65528) >>> 3 | 0;
                                      $6_1 = HEAPU16[$10_1 + 74 >> 1];
                                      if ($7_1 >>> 0 >= $6_1 >>> 0) {
                                       break block21
                                      }
                                      $5_1 = $9_1 < Math_fround(44.0) ? Math_fround(44.0) : $9_1;
                                      $7_1 = ($7_1 | 0) == ($6_1 - 1 & 65535);
                                      $31($0_1, $1_1, 34, $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1, $7_1 ? Math_fround(92.0) : Math_fround(64.0), Math_fround(112.0), ($3_1 >>> 0) / ($6_1 + 1 >>> 0) << $7_1, 16);
                                      HEAP8[$0_1 + 368 | 0] = 7;
                                      break block21;
                                     case 2:
                                      break block44;
                                     };
                                    }
                                    $6_1 = 12;
                                    $3_1 = HEAPU16[$10_1 + 74 >> 1];
                                    if (($11_1 & 65535) >>> 0 >= 12) {
                                     $6_1 = ($7_1 - ((($7_1 - 11 & 65535) >>> 0) % 17 | 0) | 0) + 18 | 0
                                    }
                                    $12_1 = $7_1 + 5 & 65535;
                                    $7_1 = $6_1 & 65535;
                                    if (($12_1 | 0) != ($7_1 | 0)) {
                                     break block47
                                    }
                                    if ($7_1 >>> 0 < (Math_imul($3_1, 17) + 12 & 65535) >>> 0) {
                                     break block48
                                    }
                                    break block47;
                                   }
                                   if (($7_1 - 5 & 65535) >>> 0 > 65527) {
                                    break block21
                                   }
                                   $3_1 = $11_1 & 65535;
                                   if ($3_1 >>> 0 >= (Math_imul($15_1, 7) + 8 & 65535) >>> 0) {
                                    break block21
                                   }
                                   HEAPF32[$4_1 + 16 >> 2] = $14_1 * Math_fround(3.799999952316284);
                                   if ($3_1 >>> 0 < 8) {
                                    break block21
                                   }
                                   if ((($7_1 - 7 & 65535) >>> 0) % 7 | 0) {
                                    break block21
                                   }
                                   $16($0_1, 1050812, 12);
                                   break block21;
                                  }
                                  $14_1 = Math_fround(0.0);
                                  $3_1 = $11_1 & 65535;
                                  if ($3_1 >>> 0 < 10) {
                                   break block49
                                  }
                                  if ($3_1 >>> 0 < 22) {
                                   break block50
                                  }
                                  if ($3_1 >>> 0 < 28) {
                                   break block49
                                  }
                                  break block51;
                                 }
                                 if (($11_1 & 65535) != 9) {
                                  break block21
                                 }
                                 HEAP32[$4_1 + 20 >> 2] = -1056754893;
                                 HEAP8[$4_1 + 80 | 0] = $5_1 == $5_1 ? ($5_1 > Math_fround(127.0) ? 127 : $5_1 >= Math_fround(-128.0) ? (Math_fround(Math_abs($5_1)) < Math_fround(2147483648.0) ? ~~$5_1 : -2147483648) : -128) : 0;
                                 $13_1 = $5_1;
                                 $5_1 = Math_fround(Math_fround(Math_fround(Math_abs(Math_fround($9_1 - $8_1))) + Math_fround(-30.0)) / Math_fround(24.0));
                                 $5_1 = $5_1 < Math_fround(1.0) ? Math_fround(1.0) : $5_1;
                                 HEAPF32[$4_1 + 16 >> 2] = $13_1 * ($5_1 > Math_fround(10.399999618530273) ? Math_fround(10.399999618530273) : $5_1);
                                 $16($0_1, 1050800, 12);
                                 break block21;
                                }
                                $3_1 = $11_1 & 65535;
                                if (($3_1 | 0) == 3) {
                                 break block52
                                }
                                if ($3_1 >>> 0 < 7) {
                                 break block21
                                }
                                if ($3_1 >>> 0 <= 26) {
                                 HEAPF32[$4_1 + 16 >> 2] = $14_1 * Math_fround(8.199999809265137);
                                 if (!((($11_1 & 255) >>> 0) % 6 | 0)) {
                                  $15($0_1, 4, Math_fround($8_1 + Math_fround($14_1 * Math_fround(-18.0))), Math_fround($13_1 + Math_fround(-4.0)), 12)
                                 }
                                 if (($11_1 & 65535) != 9) {
                                  break block21
                                 }
                                 $16($0_1, 1051008, 5);
                                 break block21;
                                }
                                if (($3_1 | 0) != 27) {
                                 break block21
                                }
                                HEAP8[$4_1 + 85 | 0] = 0;
                                break block21;
                               }
                               if (($11_1 & 65535) != 13) {
                                break block21
                               }
                               $3_1 = HEAPU8[$0_1 + 368 | 0];
                               HEAP8[$0_1 + 368 | 0] = $3_1 >>> 0 <= 10 ? 10 : $3_1;
                               $15($0_1, 5, $8_1, Math_fround($13_1 + Math_fround(-46.0)), 18);
                               HEAP32[$10_1 + 80 >> 2] = -1082130432;
                               HEAP32[$10_1 + 84 >> 2] = 1065353216;
                               $6_1 = $10_1 + 80 | 0;
                               $3_1 = 0;
                               while (1) {
                                $15($0_1, 4, Math_fround($8_1 + Math_fround(HEAPF32[$3_1 + $6_1 >> 2] * Math_fround(50.0))), Math_fround(292.0), 16);
                                $3_1 = $3_1 + 4 | 0;
                                if (($3_1 | 0) != 8) {
                                 continue
                                }
                                break;
                               };
                               $16($0_1, 1051184, 5);
                               break block21;
                              }
                              block53 : {
                               $6_1 = $11_1 & 65535;
                               if (($6_1 | 0) != 7) {
                                if ($6_1 >>> 0 < 7) {
                                 break block21
                                }
                                if (!($6_1 >>> 0 < 23 & $12_1)) {
                                 break block53
                                }
                                break block54;
                               }
                               $16($0_1, 1051004, 4);
                               if ($12_1) {
                                break block54
                               }
                               break block21;
                              }
                              if (($6_1 | 0) != 24) {
                               break block21
                              }
                              $16($0_1, 1050800, 12);
                              break block21;
                             }
                             $9_1 = Math_fround(Math_fround($9_1 - $8_1) * Math_fround(.23999999463558197));
                             $9_1 = $9_1 < Math_fround(-24.0) ? Math_fround(-24.0) : $9_1;
                             $14_1 = $9_1 > Math_fround(24.0) ? Math_fround(24.0) : $9_1;
                            }
                            HEAPF32[$4_1 + 16 >> 2] = $14_1;
                           }
                           if (($7_1 | 0) != 27) {
                            if (($7_1 | 0) != 7) {
                             break block21
                            }
                            $15($0_1, 4, $8_1, Math_fround(292.0), 18);
                            $16($0_1, 1051008, 5);
                            break block21;
                           }
                           HEAP16[$4_1 + 68 >> 1] = 0;
                           HEAP8[$4_1 + 80 | 0] = $5_1 == $5_1 ? ($5_1 > Math_fround(127.0) ? 127 : $5_1 >= Math_fround(-128.0) ? (Math_fround(Math_abs($5_1)) < Math_fround(2147483648.0) ? ~~$5_1 : -2147483648) : -128) : 0;
                           $15($0_1, 4, Math_fround($8_1 + Math_fround(-16.0)), Math_fround(292.0), 18);
                           $15($0_1, 4, Math_fround($8_1 + Math_fround(16.0)), Math_fround(292.0), 18);
                           $3_1 = HEAPU8[$0_1 + 368 | 0];
                           HEAP8[$0_1 + 368 | 0] = $3_1 >>> 0 <= 8 ? 8 : $3_1;
                           $16($0_1, 1050824, 4);
                           break block21;
                          }
                          if (($11_1 & 65535) != 12) {
                           break block21
                          }
                          $31($0_1, $1_1, 31, Math_fround($8_1 + Math_fround($14_1 * Math_fround(78.0))), Math_fround(110.0), Math_fround(66.0), 52, 1);
                          $3_1 = HEAP32[$0_1 + 8 >> 2];
                          if (!$3_1) {
                           break block21
                          }
                          $3_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($3_1, 40) | 0;
                          if (($3_1 | 0) == 40) {
                           break block21
                          }
                          HEAP8[$3_1 - 4 | 0] = 3;
                          HEAPF32[$3_1 - 36 >> 2] = $13_1 + Math_fround(-40.0);
                          HEAP16[$3_1 - 12 >> 1] = 30;
                          break block21;
                         }
                         if (($11_1 & 65535) >>> 0 <= 10) {
                          break block21
                         }
                         $3_1 = $7_1 - 10 | 0;
                         $6_1 = (($3_1 & 65535) >>> 0) / 6 | 0;
                         if ($3_1 - Math_imul($6_1, 6) & 65535) {
                          break block21
                         }
                         if ($6_1 >>> 0 >= $15_1 >>> 0) {
                          break block21
                         }
                         $7_1 = $6_1 & 1;
                         $5_1 = Math_fround(Math_fround($13_1 + Math_fround(-52.0)) - Math_fround(Math_imul($7_1, 14) >>> 0));
                         $12_1 = 128 / ($15_1 >>> 0) | 0;
                         $3_1 = HEAP32[$0_1 + 8 >> 2];
                         if (($3_1 | 0) == HEAP32[$0_1 >> 2]) {
                          $36($0_1)
                         }
                         HEAP32[$0_1 + 8 >> 2] = $3_1 + 1;
                         $3_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($3_1, 40) | 0;
                         HEAP8[$3_1 + 35 | 0] = 32;
                         HEAP8[$3_1 + 36 | 0] = 1;
                         HEAP8[$3_1 + 37 | 0] = 0;
                         HEAP8[$3_1 + 38 | 0] = 0;
                         HEAP8[$3_1 + 34 | 0] = $1_1;
                         HEAP16[$3_1 + 32 >> 1] = 0;
                         HEAP32[$3_1 + 28 >> 2] = 112;
                         HEAP32[$3_1 + 24 >> 2] = $12_1;
                         HEAP32[$3_1 + 16 >> 2] = 1103101952;
                         HEAP32[$3_1 + 20 >> 2] = 1101004800;
                         HEAPF32[$3_1 + 12 >> 2] = $7_1 ? Math_fround(.800000011920929) : Math_fround(-1.399999976158142);
                         HEAPF32[$3_1 + 8 >> 2] = Math_fround(Math_fround(Math_fround($6_1 >>> 0) * Math_fround(.5)) + Math_fround(4.400000095367432)) * $14_1;
                         HEAPF32[$3_1 + 4 >> 2] = $5_1;
                         HEAPF32[$3_1 >> 2] = $8_1 + Math_fround($14_1 * Math_fround(26.0));
                         $16($0_1, 1050915, 10);
                         break block21;
                        }
                        if (($11_1 & 65535) != 9) {
                         break block21
                        }
                        HEAPF32[$4_1 + 16 >> 2] = $14_1 * Math_fround(2.5999999046325684);
                        $16($0_1, 1050800, 12);
                        break block21;
                       }
                       HEAP32[$4_1 + 16 >> 2] = 0;
                       $5_1 = Math_fround($5_1 * Math_fround(48.0));
                       $5_1 = Math_fround($9_1 - (($6_1 - 12 & 65535) >>> 0 < 17 ? $5_1 : Math_fround(-$5_1)));
                       $8_1 = Math_fround(Math_fround($9_1 + $9_1) - $5_1);
                       $5_1 = $5_1 >= Math_fround(44.0) ? ($5_1 <= Math_fround(1036.0) ? $5_1 : $8_1) : $8_1;
                       HEAPF32[$4_1 + 8 >> 2] = $5_1;
                       HEAP8[$4_1 + 80 | 0] = $5_1 <= $9_1 ? 1 : -1;
                       $15($0_1, 4, $5_1, Math_fround(292.0), 14);
                       $16($0_1, 1050800, 12);
                       break block47;
                      }
                      HEAP8[$4_1 + 85 | 0] = 1;
                      break block21;
                     }
                     $8_1 = Math_fround($9_1 - $8_1);
                     $9_1 = Math_fround(Math_abs($8_1));
                     if (!($9_1 > Math_fround(48.0))) {
                      break block21
                     }
                     if (!($9_1 < Math_fround(330.0))) {
                      break block21
                     }
                     if (!(Math_fround($8_1 * $14_1) > Math_fround(0.0))) {
                      break block21
                     }
                     $5_1 = Math_fround(HEAPF32[$3_1 + 8 >> 2] + Math_fround($5_1 * Math_fround(-7.400000095367432)));
                     $5_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
                     HEAPF32[$3_1 + 8 >> 2] = $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1;
                     break block21;
                    }
                    if (($11_1 & 65535) != 4) {
                     break block21
                    }
                    $16($0_1, 1051004, 4);
                    break block21;
                   }
                   block57 : {
                    block56 : {
                     block55 : {
                      block58 : {
                       $5_1 = HEAPF32[$4_1 + 20 >> 2];
                       if (!(HEAPF32[$4_1 + 12 >> 2] >= Math_fround(295.5) & $5_1 >= Math_fround(0.0))) {
                        $3_1 = HEAP8[$4_1 + 80 | 0];
                        $28($10_1 + 72 | 0, HEAPU8[$4_1 + 96 | 0]);
                        $8_1 = Math_fround($3_1 | 0);
                        switch (HEAPU16[$10_1 + 72 >> 1] - 1 | 0) {
                        case 0:
                         break block55;
                        case 1:
                         break block56;
                        case 2:
                         break block57;
                        default:
                         break block58;
                        };
                       }
                       HEAP32[$4_1 + 16 >> 2] = 0;
                       break block21;
                      }
                      if (($11_1 & 65535) != 8) {
                       break block21
                      }
                      HEAPF32[$4_1 + 20 >> 2] = HEAPF32[$10_1 + 80 >> 2];
                      HEAPF32[$4_1 + 16 >> 2] = HEAPF32[$10_1 + 76 >> 2] * $8_1;
                      $16($0_1, 1050800, 12);
                      break block21;
                     }
                     if (($11_1 & 65535) != 8) {
                      break block21
                     }
                     HEAP32[$4_1 + 20 >> 2] = 1095761920;
                     HEAPF32[$4_1 + 16 >> 2] = $8_1 * Math_fround(1.399999976158142);
                     $16($0_1, 1050800, 12);
                     break block21;
                    }
                    $3_1 = $11_1 & 65535;
                    if ($3_1 >>> 0 <= 7) {
                     break block21
                    }
                    if ($3_1 >>> 0 >= (Math_imul(HEAPU16[$10_1 + 74 >> 1], 6) + 8 & 65534) >>> 0) {
                     break block21
                    }
                    HEAP32[$4_1 + 20 >> 2] = 1050253722;
                    HEAPF32[$4_1 + 16 >> 2] = $8_1 * Math_fround(3.5999999046325684);
                    if ((($7_1 - 7 & 65535) >>> 0) % 6 | 0) {
                     break block21
                    }
                    $16($0_1, 1050812, 12);
                    break block21;
                   }
                   $6_1 = $11_1 & 65535;
                   $3_1 = HEAPU16[$10_1 + 74 >> 1];
                   if ($6_1 >>> 0 < (($3_1 << 3) + 8 & 65528) >>> 0) {
                    $5_1 = $5_1 != $5_1 ? Math_fround(.20000000298023224) : $5_1;
                    HEAPF32[$4_1 + 20 >> 2] = $5_1 < Math_fround(.20000000298023224) ? $5_1 : Math_fround(.20000000298023224);
                   }
                   if ($6_1 >>> 0 < 8) {
                    break block21
                   }
                   if ($11_1 & 7) {
                    break block21
                   }
                   $6_1 = $7_1 - 7 | 0;
                   if ($3_1 >>> 0 <= ($6_1 & 65528) >>> 3 >>> 0) {
                    break block21
                   }
                   $33($0_1, $1_1);
                   $5_1 = HEAPF32[$4_1 + 12 >> 2];
                   $7_1 = HEAP8[$4_1 + 80 | 0];
                   $12_1 = $37(HEAPU8[$4_1 + 96 | 0]);
                   $3_1 = HEAP32[$0_1 + 8 >> 2];
                   if (!$3_1) {
                    break block21
                   }
                   $3_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($3_1, 40) | 0;
                   if (($3_1 | 0) == 40) {
                    break block21
                   }
                   HEAP32[$3_1 - 28 >> 2] = 1087163597;
                   HEAP32[$3_1 - 16 >> 2] = $12_1;
                   HEAPF32[$3_1 - 36 >> 2] = $5_1 + Math_fround(-30.0);
                   HEAPF32[$3_1 - 32 >> 2] = ($6_1 & 65535 ? Math_fround(8.399999618530273) : Math_fround(6.0)) * Math_fround($7_1 | 0);
                   if (HEAPU8[$4_1 + 97 | 0] != 1) {
                    break block21
                   }
                   $6_1 = $3_1 - 24 | 0;
                   HEAP32[$6_1 >> 2] = 1103101952;
                   HEAP32[$6_1 + 4 >> 2] = 1101004800;
                   $3_1 = $3_1 - 5 | 0;
                   HEAP8[$3_1 | 0] = 32;
                   HEAP8[$3_1 + 1 | 0] = 1;
                   break block21;
                  }
                  $8_1 = HEAPF32[($12_1 + Math_imul($1_1 ^ 1, 108) | 0) + 8 >> 2];
                  $3_1 = HEAPU8[$4_1 + 96 | 0];
                  $38($10_1 + 72 | 0, $3_1);
                  block62 : {
                   block67 : {
                    block66 : {
                     block63 : {
                      block60 : {
                       switch (HEAPU8[$10_1 + 72 | 0] - 1 | 0) {
                       default:
                        $6_1 = $11_1 & 65535;
                        if ($6_1 >>> 0 < 4) {
                         break block21
                        }
                        $12_1 = HEAPU16[$10_1 + 76 >> 1];
                        if ($6_1 >>> 0 >= (Math_imul($12_1, HEAPU16[$10_1 + 74 >> 1]) + 12 & 65535) >>> 0) {
                         break block21
                        }
                        $9_1 = HEAPF32[$4_1 + 8 >> 2];
                        $5_1 = $9_1 <= $8_1 ? Math_fround(1.0) : Math_fround(-1.0);
                        $15_1 = $6_1 >>> 0 < 12;
                        if ($15_1) {
                         break block62
                        }
                        if (($3_1 | 0) != 2) {
                         break block62
                        }
                        if (!$12_1) {
                         break block63
                        }
                        if ((($7_1 - 11 & 65535) >>> 0) % ($12_1 >>> 0) | 0) {
                         break block62
                        }
                        $9_1 = Math_fround($5_1 * Math_fround(46.0));
                        block64 : {
                         block65 : {
                          if (($6_1 | 0) == 12) {
                           $8_1 = Math_fround($8_1 - $9_1);
                           if (!($8_1 >= Math_fround(44.0))) {
                            break block64
                           }
                           if (!($8_1 <= Math_fround(1036.0))) {
                            break block64
                           }
                           HEAPF32[$4_1 + 8 >> 2] = $8_1;
                           break block65;
                          }
                          $8_1 = Math_fround($8_1 + $9_1);
                          if (!($8_1 >= Math_fround(44.0))) {
                           break block64
                          }
                          if (!($8_1 <= Math_fround(1036.0))) {
                           break block64
                          }
                          HEAPF32[$4_1 + 8 >> 2] = $8_1;
                          $5_1 = Math_fround(-$5_1);
                         }
                         HEAP8[$4_1 + 80 | 0] = $5_1 == $5_1 ? ($5_1 > Math_fround(127.0) ? 127 : $5_1 >= Math_fround(-128.0) ? (Math_fround(Math_abs($5_1)) < Math_fround(2147483648.0) ? ~~$5_1 : -2147483648) : -128) : 0;
                        }
                        HEAP32[$4_1 + 16 >> 2] = 0;
                        $16($0_1, 1051004, 4);
                        break block21;
                       case 0:
                        if (($11_1 & 65535) >>> 0 <= 11) {
                         break block21
                        }
                        $12_1 = HEAPU16[$10_1 + 76 >> 1];
                        if (!$12_1) {
                         break block66
                        }
                        $7_1 = $7_1 - 11 | 0;
                        $6_1 = (($7_1 & 65535) >>> 0) / ($12_1 >>> 0) | 0;
                        if ($7_1 - Math_imul($6_1, $12_1) & 65535) {
                         break block21
                        }
                        $7_1 = HEAPU16[$10_1 + 74 >> 1];
                        if ($7_1 >>> 0 <= $6_1 >>> 0) {
                         break block21
                        }
                        $5_1 = $8_1 < Math_fround(44.0) ? Math_fround(44.0) : $8_1;
                        $6_1 = ($6_1 | 0) == ($7_1 - 1 & 65535);
                        $31($0_1, $1_1, 9, $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1, $6_1 ? Math_fround(92.0) : Math_fround(62.0), Math_fround(130.0), HEAPU32[($3_1 << 2) + 1054568 >> 2] / ($7_1 + 1 >>> 0) << $6_1, 15);
                        HEAP8[$0_1 + 368 | 0] = 8;
                        break block21;
                       case 1:
                        break block60;
                       };
                      }
                      if (($11_1 & 65535) != 12) {
                       break block21
                      }
                      $6_1 = HEAPU8[$10_1 + 73 | 0];
                      if (!$6_1) {
                       break block67
                      }
                      $5_1 = $8_1 < Math_fround(44.0) ? Math_fround(44.0) : $8_1;
                      $31($0_1, $1_1, 10, $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1, Math_fround(128.0), Math_fround(150.0), ((HEAP32[($3_1 << 2) + 1054568 >> 2] & 65535) >>> 0) / ($6_1 >>> 0) | 0, 17);
                      $3_1 = HEAP32[$0_1 + 8 >> 2];
                      if (!$3_1) {
                       break block21
                      }
                      $3_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($3_1, 40) | 0;
                      if (($3_1 | 0) == 40) {
                       break block21
                      }
                      HEAP8[$3_1 - 4 | 0] = $6_1;
                      HEAP16[$3_1 - 12 >> 1] = Math_imul($6_1, 10) + 25;
                      break block21;
                     }
                     $127(1051556);
                     wasm2js_trap();
                    }
                    $127(1051572);
                    wasm2js_trap();
                   }
                   $126(1051588);
                   wasm2js_trap();
                  }
                  HEAP8[$4_1 + 80 | 0] = $5_1 == $5_1 ? ($5_1 > Math_fround(127.0) ? 127 : $5_1 >= Math_fround(-128.0) ? (Math_fround(Math_abs($5_1)) < Math_fround(2147483648.0) ? ~~$5_1 : -2147483648) : -128) : 0;
                  $13_1 = $5_1;
                  $5_1 = $15_1 ? Math_fround(26.0) : Math_fround(14.0);
                  $8_1 = Math_fround(Math_fround(Math_fround(Math_abs(Math_fround($8_1 - $9_1))) + Math_fround(-46.0)) * Math_fround(.30000001192092896));
                  $8_1 = $8_1 < Math_fround(0.0) ? Math_fround(0.0) : $8_1;
                  HEAPF32[$4_1 + 16 >> 2] = $13_1 * ($5_1 < $8_1 ? $5_1 : $8_1);
                  break block21;
                 }
                 if (($11_1 & 65535) != 20) {
                  break block21
                 }
                 HEAP32[$4_1 + 36 >> 2] = 0;
                 HEAP8[$4_1 + 97 | 0] = HEAPU8[$4_1 + 98 | 0];
                 $3_1 = HEAPU8[$4_1 + 81 | 0] + 1 | 0;
                 HEAP8[$4_1 + 81 | 0] = $3_1;
                 $6_1 = $3_1 & 255;
                 $3_1 = $6_1 - 1 | 0;
                 if ($3_1 >>> 0 <= 2) {
                  $3_1 = HEAPU16[Math_imul($3_1, 12) + 1051420 >> 1]
                 } else {
                  $3_1 = 0
                 }
                 HEAP16[$4_1 + 60 >> 1] = $3_1;
                 if ($6_1 >>> 0 >= 2) {
                  HEAP32[$4_1 + 32 >> 2] = 100
                 }
                 $5_1 = HEAPF32[$4_1 + 8 >> 2];
                 $8_1 = HEAPF32[$4_1 + 12 >> 2];
                 $15($0_1, 5, $5_1, Math_fround($8_1 + Math_fround(-42.0)), 24);
                 $15($0_1, 4, $5_1, Math_fround($8_1 + Math_fround(-6.0)), 14);
                 HEAP8[$0_1 + 368 | 0] = 13;
                 HEAP8[$0_1 + 366 | 0] = 9;
                 $3_1 = $12_1 + Math_imul($1_1 ^ 1, 108) | 0;
                 $8_1 = HEAPF32[$3_1 + 8 >> 2];
                 if (Math_fround(Math_abs(Math_fround($8_1 - $5_1))) > Math_fround(150.0)) {
                  break block21
                 }
                 if (HEAPU16[$3_1 + 68 >> 1]) {
                  break block21
                 }
                 $6_1 = HEAPU8[$3_1 + 95 | 0];
                 block68 : {
                  if ($6_1 >>> 0 > 22) {
                   break block68
                  }
                  if (1 << $6_1 & 6316032) {
                   break block21
                  }
                  if (($6_1 | 0) != 12) {
                   break block68
                  }
                  if (HEAPU8[$3_1 + 104 | 0]) {
                   break block21
                  }
                  if (HEAPU8[$3_1 + 84 | 0] > 3) {
                   break block21
                  }
                 }
                 $5_1 = $5_1 <= $8_1 ? Math_fround(10.0) : Math_fround(-10.0);
                 block69 : {
                  if (!(HEAPF32[$3_1 + 12 >> 2] >= Math_fround(295.5))) {
                   break block69
                  }
                  if (!(HEAPF32[$3_1 + 20 >> 2] >= Math_fround(0.0))) {
                   break block69
                  }
                  HEAP16[$3_1 + 100 >> 1] = 0;
                  HEAP8[$3_1 + 82 | 0] = 0;
                  HEAP16[$3_1 + 62 >> 1] = 0;
                  HEAP16[$3_1 + 64 >> 1] = 0;
                  HEAP8[$3_1 + 95 | 0] = 11;
                  HEAP8[$3_1 + 85 | 0] = 0;
                  HEAP16[$3_1 + 76 >> 1] = 0;
                  HEAP16[$3_1 + 66 >> 1] = 12;
                  HEAP32[$3_1 + 44 >> 2] = HEAP32[$3_1 + 44 >> 2] + 1;
                 }
                 HEAPF32[$3_1 + 16 >> 2] = $5_1;
                 HEAP16[$3_1 + 70 >> 1] = 0;
                 break block21;
                }
                $3_1 = $1_1 ^ 1;
                block71 : {
                 block73 : {
                  block72 : {
                   block70 : {
                    if (($11_1 & 65535) == 4) {
                     $6_1 = $12_1 + Math_imul($3_1, 108) | 0;
                     if (HEAPU8[$6_1 + 95 | 0] == 20) {
                      break block70
                     }
                     if (!$26($0_1, $1_1)) {
                      break block71
                     }
                     if (HEAPU8[$6_1 + 1 | 0]) {
                      break block70
                     }
                     HEAP16[$6_1 + 100 >> 1] = 0;
                     HEAP8[$6_1 + 82 | 0] = 0;
                     HEAP16[$6_1 + 62 >> 1] = 0;
                     HEAP16[$6_1 + 64 >> 1] = 0;
                     HEAP8[$6_1 + 95 | 0] = 21;
                     HEAP8[$6_1 + 85 | 0] = 0;
                     HEAP32[$6_1 + 16 >> 2] = 0;
                     HEAP8[$4_1 + 101 | 0] = 1;
                     HEAP16[$4_1 + 64 >> 1] = 38;
                     HEAP32[$6_1 + 44 >> 2] = HEAP32[$6_1 + 44 >> 2] + 1;
                     $16($0_1, 1051034, 5);
                    }
                    if (HEAPU8[$4_1 + 101 | 0] != 1) {
                     break block71
                    }
                    if (($7_1 - 4 & 65535) >>> 0 > 6) {
                     break block72
                    }
                    if (HEAPU8[($12_1 + Math_imul($3_1, 108) | 0) + 1 | 0]) {
                     break block70
                    }
                    $9_1 = HEAPF32[$4_1 + 8 >> 2];
                    $5_1 = Math_fround(HEAP8[$4_1 + 86 | 0]);
                    break block73;
                   }
                   $6_1 = 0;
                   $12_1 = global$0 - 16 | 0;
                   global$0 = $12_1;
                   HEAP32[$12_1 + 8 >> 2] = $1_1;
                   HEAP32[$12_1 + 12 >> 2] = $3_1;
                   $15_1 = $0_1 + 120 | 0;
                   $18_1 = $12_1 + 8 | 0;
                   block75 : {
                    block74 : {
                     while (1) {
                      $17_1 = HEAP32[$18_1 + ($19_1 << 2) >> 2];
                      if ($17_1 >>> 0 >= 2) {
                       break block74
                      }
                      $7_1 = $15_1 + Math_imul($17_1, 108) | 0;
                      HEAP8[$7_1 + 95 | 0] = 11;
                      HEAP16[$7_1 + 100 >> 1] = 0;
                      HEAP8[$7_1 + 82 | 0] = 0;
                      HEAP8[$7_1 + 85 | 0] = 0;
                      HEAP16[$7_1 + 76 >> 1] = 0;
                      HEAP16[$7_1 + 62 >> 1] = 0;
                      HEAP16[$7_1 + 64 >> 1] = 0;
                      HEAP16[$7_1 + 66 >> 1] = 10;
                      HEAP16[$7_1 + 68 >> 1] = 10;
                      HEAP8[$7_1 + 89 | 0] = 3;
                      HEAP8[$7_1 + 90 | 0] = 54;
                      HEAP32[$7_1 >> 2] = 0;
                      HEAP32[$7_1 + 4 >> 2] = 0;
                      $19_1 = 1;
                      HEAP32[$7_1 + 44 >> 2] = HEAP32[$7_1 + 44 >> 2] + 1;
                      HEAPF32[$7_1 + 16 >> 2] = HEAPF32[$7_1 + 8 >> 2] >= HEAPF32[($15_1 + Math_imul(1 - $17_1 | 0, 108) | 0) + 8 >> 2] ? Math_fround(7.0) : Math_fround(-7.0);
                      $7_1 = $6_1;
                      $6_1 = 1;
                      if (!$7_1) {
                       continue
                      }
                      break;
                     };
                     HEAP8[$0_1 + 366 | 0] = 6;
                     $15($0_1, 2, Math_fround(Math_fround(HEAPF32[($15_1 + Math_imul($1_1, 108) | 0) + 8 >> 2] + HEAPF32[($15_1 + Math_imul($3_1, 108) | 0) + 8 >> 2]) * Math_fround(.5)), Math_fround(250.0), 14);
                     $16($0_1, 1050883, 4);
                     global$0 = $12_1 + 16 | 0;
                     break block75;
                    }
                    $111($17_1, 2, 1050888);
                    wasm2js_trap();
                   }
                   break block71;
                  }
                  $9_1 = HEAPF32[$4_1 + 8 >> 2];
                  $5_1 = Math_fround(HEAP8[$4_1 + 86 | 0]);
                  $6_1 = $11_1 & 65535;
                  if ($6_1 >>> 0 < 18) {
                   break block73
                  }
                  if (($6_1 | 0) != 18) {
                   break block71
                  }
                  $11($10_1 + 72 | 0, HEAPU8[$4_1 + 96 | 0]);
                  $7_1 = $39($4_1, (HEAP32[$10_1 + 96 >> 2] / 2 | 0) + 70 | 0);
                  $6_1 = $12_1 + Math_imul($3_1, 108) | 0;
                  $8_1 = Math_fround($9_1 + Math_fround($5_1 * Math_fround(44.0)));
                  $8_1 = $8_1 < Math_fround(44.0) ? Math_fround(44.0) : $8_1;
                  $8_1 = $8_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $8_1;
                  HEAPF32[$6_1 + 8 >> 2] = $8_1;
                  HEAP16[$6_1 + 76 >> 1] = 1;
                  HEAP8[$6_1 + 95 | 0] = 12;
                  HEAP8[$6_1 + 88 | 0] = 8;
                  HEAP32[$6_1 + 52 >> 2] = $7_1;
                  HEAP32[$6_1 + 48 >> 2] = $7_1;
                  HEAP16[$6_1 + 100 >> 1] = 0;
                  HEAP8[$6_1 + 82 | 0] = 0;
                  HEAP16[$6_1 + 62 >> 1] = 0;
                  HEAP16[$6_1 + 64 >> 1] = 0;
                  HEAP8[$6_1 + 104 | 0] = 0;
                  HEAP16[$6_1 + 84 >> 1] = 4;
                  HEAP32[$6_1 + 20 >> 2] = -1060320051;
                  HEAPF32[$6_1 + 16 >> 2] = $5_1 * Math_fround(6.0);
                  HEAP32[$6_1 + 44 >> 2] = HEAP32[$6_1 + 44 >> 2] + 1;
                  $12_1 = HEAP32[$6_1 + 24 >> 2] - $7_1 | 0;
                  HEAP32[$6_1 + 24 >> 2] = ($12_1 | 0) > 0 ? $12_1 : 0;
                  $12_1 = HEAP32[$6_1 + 32 >> 2] + 8 | 0;
                  $12_1 = ($12_1 | 0) > 0 ? $12_1 : 0;
                  HEAP32[$6_1 + 32 >> 2] = ($12_1 | 0) >= 100 ? 100 : $12_1;
                  $5_1 = HEAPF32[$6_1 + 12 >> 2];
                  $6_1 = HEAP32[$4_1 + 32 >> 2] + 10 | 0;
                  $6_1 = ($6_1 | 0) > 0 ? $6_1 : 0;
                  HEAP32[$4_1 + 32 >> 2] = ($6_1 | 0) >= 100 ? 100 : $6_1;
                  $40($0_1, $1_1, $3_1, $7_1);
                  if (!$1_1) {
                   HEAP32[$0_1 + 344 >> 2] = $7_1 + HEAP32[$0_1 + 344 >> 2]
                  }
                  HEAP8[$0_1 + 368 | 0] = 9;
                  HEAP8[$0_1 + 366 | 0] = 7;
                  $15($0_1, 1, $8_1, Math_fround($5_1 + Math_fround(-40.0)), 16);
                  $16($0_1, 1051039, 9);
                  break block71;
                 }
                 $3_1 = $12_1 + Math_imul($3_1, 108) | 0;
                 $8_1 = Math_fround(HEAP8[$4_1 + 80 | 0]);
                 if (Math_fround(Math_abs($8_1)) < Math_fround(2147483648.0)) {
                  $6_1 = ~~$8_1
                 } else {
                  $6_1 = -2147483648
                 }
                 HEAP8[$3_1 + 80 | 0] = 0 - ($8_1 == $8_1 ? ($8_1 > Math_fround(127.0) ? 127 : $8_1 >= Math_fround(-128.0) ? $6_1 : -128) : 0);
                 $14_1 = HEAPF32[$3_1 + 8 >> 2];
                 $5_1 = Math_fround($9_1 + Math_fround((($11_1 & 65535) >>> 0 < 12 ? $8_1 : $5_1) * Math_fround(30.0)));
                 $5_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
                 HEAPF32[$3_1 + 8 >> 2] = $14_1 + Math_fround(Math_fround(($5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1) - $14_1) * Math_fround(.3499999940395355));
                }
                if (HEAPU8[$4_1 + 95 | 0] == 20) {
                 break block21
                }
                break block9;
               }
               $9_1 = HEAPF32[($12_1 + Math_imul($1_1 ^ 1, 108) | 0) + 8 >> 2];
               $14_1 = HEAPF32[$4_1 + 12 >> 2];
               $5_1 = HEAPF32[$4_1 + 8 >> 2];
               $8_1 = Math_fround(HEAP8[$4_1 + 80 | 0]);
               block97 : {
                block98 : {
                 block90 : {
                  block101 : {
                   block102 : {
                    block103 : {
                     block87 : {
                      block86 : {
                       block85 : {
                        block84 : {
                         block96 : {
                          block82 : {
                           block95 : {
                            block80 : {
                             block79 : {
                              block78 : {
                               block94 : {
                                block76 : {
                                 switch (HEAPU8[$4_1 + 96 | 0] - 1 | 0) {
                                 case 1:
                                  if (($7_1 | 0) == 6) {
                                   break block94
                                  }
                                  if (($7_1 | 0) != 12) {
                                   break block21
                                  }
                                  $13_1 = $5_1 <= $9_1 ? Math_fround(50.0) : Math_fround(-50.0);
                                  $8_1 = Math_fround($9_1 + $13_1);
                                  $13_1 = Math_fround($9_1 - $13_1);
                                  $8_1 = $8_1 >= Math_fround(44.0) ? ($8_1 <= Math_fround(1036.0) ? $8_1 : $13_1) : $13_1;
                                  HEAPF32[$4_1 + 8 >> 2] = $8_1;
                                  HEAP8[$4_1 + 80 | 0] = $8_1 <= $9_1 ? 1 : -1;
                                  $13_1 = $5_1;
                                  $5_1 = Math_fround($14_1 + Math_fround(-42.0));
                                  $15($0_1, 5, $13_1, $5_1, 14);
                                  $15($0_1, 5, $8_1, $5_1, 14);
                                  $16($0_1, 1051004, 4);
                                  break block21;
                                 case 5:
                                  if (!$7_1) {
                                   break block95
                                  }
                                  if (($7_1 | 0) != 14) {
                                   break block21
                                  }
                                  HEAP32[$4_1 + 20 >> 2] = 1091567616;
                                  HEAPF32[$4_1 + 16 >> 2] = $8_1 * Math_fround(5.400000095367432);
                                  $16($0_1, 1051008, 5);
                                  break block21;
                                 case 7:
                                  if (($7_1 | 0) == 3) {
                                   break block96
                                  }
                                  if (($7_1 | 0) != 17) {
                                   break block21
                                  }
                                  $3_1 = HEAPU8[$0_1 + 368 | 0];
                                  HEAP8[$0_1 + 368 | 0] = $3_1 >>> 0 <= 8 ? 8 : $3_1;
                                  HEAP32[$10_1 + 80 >> 2] = -1082130432;
                                  HEAP32[$10_1 + 84 >> 2] = 1065353216;
                                  $6_1 = $10_1 + 80 | 0;
                                  $3_1 = 0;
                                  while (1) {
                                   $8_1 = HEAPF32[$3_1 + $6_1 >> 2];
                                   $15($0_1, 4, Math_fround($5_1 + Math_fround($8_1 * Math_fround(40.0))), Math_fround(292.0), 14);
                                   $15($0_1, 4, Math_fround($5_1 + Math_fround($8_1 * Math_fround(84.0))), Math_fround(292.0), 18);
                                   $3_1 = $3_1 + 4 | 0;
                                   if (($3_1 | 0) != 8) {
                                    continue
                                   }
                                   break;
                                  };
                                  $16($0_1, 1050824, 4);
                                  break block21;
                                 case 12:
                                  if (($7_1 | 0) == 2) {
                                   break block97
                                  }
                                  if (($7_1 | 0) == 9) {
                                   break block98
                                  }
                                  if (($7_1 | 0) != 15) {
                                   break block21
                                  }
                                  HEAP8[$4_1 + 85 | 0] = 0;
                                  break block21;
                                 case 13:
                                  if (($11_1 & 65535) != 9) {
                                   break block21
                                  }
                                  $6_1 = 0;
                                  while (1) {
                                   $3_1 = $6_1;
                                   $9_1 = Math_fround($5_1 + Math_fround($8_1 * Math_fround((Math_imul($3_1, 72) + 70 & 65534) >>> 0)));
                                   block99 : {
                                    if (!($9_1 >= Math_fround(24.0))) {
                                     break block99
                                    }
                                    if (!($9_1 <= Math_fround(1056.0))) {
                                     break block99
                                    }
                                    $31($0_1, $1_1, 23, $9_1, Math_fround(36.0), Math_fround(104.0), 76, Math_imul($3_1, 9) + 8 | 0);
                                   }
                                   $6_1 = $3_1 + 1 | 0;
                                   if (($3_1 & 65535) >>> 0 < 2) {
                                    continue
                                   }
                                   break;
                                  };
                                  break block13;
                                 case 15:
                                  if (($11_1 & 65535) != 9) {
                                   break block21
                                  }
                                  $6_1 = 0;
                                  while (1) {
                                   $3_1 = $6_1;
                                   $9_1 = Math_fround($5_1 + Math_fround($8_1 * Math_fround((Math_imul($3_1, 58) - -64 & 65534) >>> 0)));
                                   block100 : {
                                    if (!($9_1 >= Math_fround(24.0))) {
                                     break block100
                                    }
                                    if (!($9_1 <= Math_fround(1056.0))) {
                                     break block100
                                    }
                                    $31($0_1, $1_1, 28, $9_1, Math_fround(44.0), Math_fround(66.0), 74, Math_imul($3_1, 9) + 6 | 0);
                                   }
                                   $6_1 = $3_1 + 1 | 0;
                                   if (($3_1 & 65535) >>> 0 < 2) {
                                    continue
                                   }
                                   break;
                                  };
                                  break block13;
                                 case 16:
                                  if (($7_1 | 0) == 2) {
                                   break block101
                                  }
                                  if (($7_1 | 0) == 10) {
                                   break block102
                                  }
                                  if (($7_1 | 0) != 15) {
                                   break block21
                                  }
                                  HEAP8[$4_1 + 85 | 0] = 0;
                                  break block21;
                                 default:
                                  if (($11_1 & 65535) != 4) {
                                   break block21
                                  }
                                  HEAP32[$4_1 + 20 >> 2] = -1052770304;
                                  $16($0_1, 1050800, 12);
                                  break block21;
                                 case 0:
                                  break block76;
                                 case 2:
                                  break block78;
                                 case 3:
                                  break block79;
                                 case 4:
                                  break block80;
                                 case 6:
                                  break block82;
                                 case 8:
                                  break block84;
                                 case 9:
                                  break block85;
                                 case 10:
                                  break block86;
                                 case 11:
                                  break block87;
                                 case 14:
                                  break block90;
                                 };
                                }
                                $3_1 = $11_1 & 65535;
                                if (($3_1 | 0) == 3) {
                                 break block103
                                }
                                if ($3_1 >>> 0 < 4) {
                                 break block21
                                }
                                if ($3_1 >>> 0 <= 20) {
                                 HEAPF32[$4_1 + 16 >> 2] = $8_1 * Math_fround(7.599999904632568);
                                 if ((($11_1 & 255) >>> 0) % 6 | 0) {
                                  break block21
                                 }
                                 $15($0_1, 4, Math_fround($5_1 + Math_fround($8_1 * Math_fround(-18.0))), Math_fround($14_1 + Math_fround(-4.0)), 12);
                                 break block21;
                                }
                                if (($3_1 | 0) != 21) {
                                 break block21
                                }
                                HEAP8[$4_1 + 85 | 0] = 0;
                                break block21;
                               }
                               HEAP16[$4_1 + 68 >> 1] = 9;
                               break block21;
                              }
                              if (($11_1 & 65535) != 5) {
                               break block21
                              }
                              $16($0_1, 1050800, 12);
                              break block21;
                             }
                             if (($11_1 & 65535) != 8) {
                              break block21
                             }
                             $5_1 = $9_1 < Math_fround(44.0) ? Math_fround(44.0) : $9_1;
                             $31($0_1, $1_1, 5, $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1, Math_fround(40.0), Math_fround(112.0), 96, 20);
                             break block21;
                            }
                            if (($11_1 & 65535) != 10) {
                             break block21
                            }
                            $5_1 = Math_fround($5_1 + Math_fround($8_1 * Math_fround(150.0)));
                            $5_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
                            $31($0_1, $1_1, 6, $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1, Math_fround(46.0), Math_fround(70.0), 74, 34);
                            break block21;
                           }
                           HEAP32[$4_1 + 20 >> 2] = -1054238310;
                           HEAPF32[$4_1 + 16 >> 2] = $8_1 * Math_fround(3.200000047683716);
                           break block21;
                          }
                          if (($11_1 & 65535) != 9) {
                           break block21
                          }
                          $6_1 = HEAPU8[$4_1 + 81 | 0] ? 5 : 3;
                          $3_1 = 0;
                          while (1) {
                           $9_1 = Math_fround($5_1 + Math_fround(Math_fround(Math_fround(Math_fround(($3_1 & 65535) >>> 0) * Math_fround(46.0)) + Math_fround(62.0)) * $8_1));
                           block104 : {
                            if (!($9_1 >= Math_fround(24.0))) {
                             break block104
                            }
                            if (!($9_1 <= Math_fround(1056.0))) {
                             break block104
                            }
                            $31($0_1, $1_1, 11, $9_1, Math_fround(34.0), Math_fround(76.0), 72, Math_imul($3_1, 6) + 4 | 0);
                           }
                           $3_1 = $3_1 + 1 | 0;
                           if ($6_1 >>> 0 > ($3_1 & 65535) >>> 0) {
                            continue
                           }
                           break;
                          };
                          break block13;
                         }
                         HEAP32[$4_1 + 20 >> 2] = -1063465779;
                         break block21;
                        }
                        if (($11_1 & 65535) != 9) {
                         break block21
                        }
                        $3_1 = HEAPU8[$4_1 + 81 | 0];
                        $6_1 = $3_1 ? 8 : 4;
                        $3_1 = $3_1 ? 1051020 : 1051016;
                        while (1) {
                         $9_1 = Math_fround($5_1 + Math_fround(Math_fround(HEAPF32[$3_1 >> 2] * $8_1) * Math_fround(66.0)));
                         $9_1 = $9_1 < Math_fround(44.0) ? Math_fround(44.0) : $9_1;
                         $31($0_1, $1_1, 15, $9_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $9_1, Math_fround(26.0), Math_fround(104.0), 70, 10);
                         $7_1 = HEAP32[$0_1 + 8 >> 2];
                         block105 : {
                          if (!$7_1) {
                           break block105
                          }
                          $7_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($7_1, 40) | 0;
                          if (($7_1 | 0) == 40) {
                           break block105
                          }
                          HEAP16[$7_1 - 12 >> 1] = 120;
                         }
                         $3_1 = $3_1 + 4 | 0;
                         $6_1 = $6_1 - 4 | 0;
                         if ($6_1) {
                          continue
                         }
                         break;
                        };
                        break block13;
                       }
                       if (($11_1 & 65535) != 10) {
                        break block21
                       }
                       HEAP16[$10_1 + 92 >> 1] = 30;
                       HEAP32[$10_1 + 88 >> 2] = 1119354880;
                       HEAP16[$10_1 + 84 >> 1] = 20;
                       $3_1 = 0;
                       HEAP32[$10_1 + 80 >> 2] = 0;
                       $7_1 = $10_1 + 80 | 0;
                       while (1) {
                        $6_1 = $3_1;
                        $3_1 = $7_1 + ($3_1 << 3) | 0;
                        $5_1 = Math_fround($9_1 + Math_fround(HEAPF32[$3_1 >> 2] * $8_1));
                        block106 : {
                         if (!($5_1 >= Math_fround(44.0))) {
                          break block106
                         }
                         if (!($5_1 <= Math_fround(1036.0))) {
                          break block106
                         }
                         $31($0_1, $1_1, 16, $5_1, Math_fround(46.0), Math_fround(120.0), 72, HEAPU16[$3_1 + 4 >> 1]);
                        }
                        $3_1 = 1;
                        if (!($6_1 & 1)) {
                         continue
                        }
                        break;
                       };
                       break block13;
                      }
                      if (($11_1 & 65535) != 9) {
                       break block21
                      }
                      HEAP32[$4_1 + 20 >> 2] = -1056545178;
                      $8_1 = $5_1 <= $9_1 ? Math_fround(1.0) : Math_fround(-1.0);
                      if (Math_fround(Math_abs($8_1)) < Math_fround(2147483648.0)) {
                       $3_1 = ~~$8_1
                      } else {
                       $3_1 = -2147483648
                      }
                      HEAP8[$4_1 + 80 | 0] = $8_1 == $8_1 ? ($8_1 > Math_fround(127.0) ? 127 : $8_1 >= Math_fround(-128.0) ? $3_1 : -128) : 0;
                      $5_1 = Math_fround(Math_fround(Math_fround(Math_abs(Math_fround($9_1 - $5_1))) + Math_fround(-30.0)) / Math_fround(25.0));
                      $5_1 = $5_1 < Math_fround(1.0) ? Math_fround(1.0) : $5_1;
                      HEAPF32[$4_1 + 16 >> 2] = $8_1 * ($5_1 > Math_fround(9.5) ? Math_fround(9.5) : $5_1);
                      $16($0_1, 1050800, 12);
                      break block21;
                     }
                     if (($11_1 & 65535) != 10) {
                      break block21
                     }
                     $9_1 = Math_fround(104.0);
                     $3_1 = 1;
                     $7_1 = HEAPU8[$4_1 + 81 | 0];
                     while (1) {
                      $6_1 = $3_1;
                      $9_1 = Math_fround($5_1 + Math_fround($9_1 * $8_1));
                      block107 : {
                       if (!($9_1 >= Math_fround(44.0))) {
                        break block107
                       }
                       if (!($9_1 <= Math_fround(1036.0))) {
                        break block107
                       }
                       $31($0_1, $1_1, 20, $9_1, Math_fround(56.0), Math_fround(20.0), 84, 16);
                       $3_1 = HEAP32[$0_1 + 8 >> 2];
                       if (!$3_1) {
                        break block107
                       }
                       $3_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($3_1, 40) | 0;
                       if (($3_1 | 0) == 40) {
                        break block107
                       }
                       HEAP16[$3_1 - 12 >> 1] = 116;
                      }
                      $3_1 = 0;
                      $9_1 = Math_fround(200.0);
                      if (($7_1 | 0) != 0 & $6_1) {
                       continue
                      }
                      break;
                     };
                     break block13;
                    }
                    HEAP8[$4_1 + 85 | 0] = 1;
                    break block21;
                   }
                   HEAP16[$10_1 + 92 >> 1] = 13;
                   HEAP32[$10_1 + 88 >> 2] = 1123811328;
                   HEAP16[$10_1 + 84 >> 1] = 4;
                   HEAP32[$10_1 + 80 >> 2] = 1115947008;
                   $7_1 = $10_1 + 80 | 0;
                   $3_1 = 0;
                   while (1) {
                    $6_1 = $3_1;
                    $3_1 = $7_1 + ($3_1 << 3) | 0;
                    $9_1 = Math_fround($5_1 + Math_fround(HEAPF32[$3_1 >> 2] * $8_1));
                    block108 : {
                     if (!($9_1 >= Math_fround(24.0))) {
                      break block108
                     }
                     if (!($9_1 <= Math_fround(1056.0))) {
                      break block108
                     }
                     $31($0_1, $1_1, 30, $9_1, Math_fround(44.0), Math_fround(108.0), 82, HEAPU16[$3_1 + 4 >> 1]);
                    }
                    $3_1 = 1;
                    if (!($6_1 & 1)) {
                     continue
                    }
                    break;
                   };
                   break block13;
                  }
                  HEAP8[$4_1 + 85 | 0] = 1;
                  break block21;
                 }
                 if (($11_1 & 65535) != 10) {
                  break block21
                 }
                 HEAP16[$10_1 + 92 >> 1] = 28;
                 HEAP32[$10_1 + 88 >> 2] = -1029177344;
                 HEAP16[$10_1 + 84 >> 1] = 18;
                 $3_1 = 0;
                 HEAP32[$10_1 + 80 >> 2] = 0;
                 $7_1 = $10_1 + 80 | 0;
                 while (1) {
                  $6_1 = $3_1;
                  $3_1 = $7_1 + ($3_1 << 3) | 0;
                  $5_1 = Math_fround($9_1 + Math_fround(HEAPF32[$3_1 >> 2] * $8_1));
                  block109 : {
                   if (!($5_1 >= Math_fround(44.0))) {
                    break block109
                   }
                   if (!($5_1 <= Math_fround(1036.0))) {
                    break block109
                   }
                   $31($0_1, $1_1, 26, $5_1, Math_fround(48.0), Math_fround(92.0), 78, HEAPU16[$3_1 + 4 >> 1]);
                  }
                  $3_1 = 1;
                  if (!($6_1 & 1)) {
                   continue
                  }
                  break;
                 };
                 break block13;
                }
                HEAP16[$10_1 + 92 >> 1] = 12;
                HEAP32[$10_1 + 88 >> 2] = 1120665600;
                HEAP16[$10_1 + 84 >> 1] = 4;
                HEAP32[$10_1 + 80 >> 2] = 1113587712;
                $7_1 = $10_1 + 80 | 0;
                $3_1 = 0;
                while (1) {
                 $6_1 = $3_1;
                 $3_1 = $7_1 + ($3_1 << 3) | 0;
                 $9_1 = Math_fround($5_1 + Math_fround(HEAPF32[$3_1 >> 2] * $8_1));
                 block110 : {
                  if (!($9_1 >= Math_fround(24.0))) {
                   break block110
                  }
                  if (!($9_1 <= Math_fround(1056.0))) {
                   break block110
                  }
                  $31($0_1, $1_1, 21, $9_1, Math_fround(40.0), Math_fround(84.0), 80, HEAPU16[$3_1 + 4 >> 1]);
                 }
                 $3_1 = 1;
                 if (!($6_1 & 1)) {
                  continue
                 }
                 break;
                };
                break block13;
               }
               HEAP8[$4_1 + 85 | 0] = 1;
               break block21;
              }
              $3_1 = 29;
              break block111;
             }
             $7_1 = 24;
             break block112;
            }
            $3_1 = $6_1;
            if (($3_1 | 0) == 3) {
             break block111
            }
            $7_1 = 17;
            if (($3_1 | 0) == 9) {
             break block112
            }
           }
           $7_1 = 4;
          }
          $3_1 = $7_1;
          $5_1 = Math_fround(HEAPF32[$4_1 + 12 >> 2] + Math_fround(-46.0));
         }
         $12_1 = HEAP8[$4_1 + 80 | 0];
         $8_1 = HEAPF32[$4_1 + 8 >> 2];
         $11($10_1 + 72 | 0, $6_1);
         $15_1 = HEAP32[$10_1 + 116 >> 2];
         $7_1 = HEAP32[$0_1 + 8 >> 2];
         if (($7_1 | 0) == HEAP32[$0_1 >> 2]) {
          $36($0_1)
         }
         HEAP8[$0_1 + 368 | 0] = 9;
         HEAP32[$0_1 + 8 >> 2] = $7_1 + 1;
         $7_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($7_1, 40) | 0;
         HEAP8[$7_1 + 38 | 0] = 1;
         HEAP16[$7_1 + 36 >> 1] = 3;
         HEAP8[$7_1 + 35 | 0] = $3_1;
         HEAP8[$7_1 + 34 | 0] = $1_1;
         HEAP16[$7_1 + 32 >> 1] = 0;
         HEAP32[$7_1 + 28 >> 2] = 110;
         HEAP32[$7_1 + 24 >> 2] = ($15_1 | 0) / 3;
         HEAP32[$7_1 + 12 >> 2] = 0;
         HEAP32[$7_1 + 16 >> 2] = 1112539136;
         HEAPF32[$7_1 + 4 >> 2] = $5_1;
         $3_1 = ($6_1 | 0) == 3 | ($6_1 | 0) == 16;
         HEAPF32[$7_1 + 20 >> 2] = $3_1 ? Math_fround(88.0) : Math_fround(56.0);
         $5_1 = Math_fround($12_1 | 0);
         HEAPF32[$7_1 + 8 >> 2] = ($3_1 ? Math_fround(8.0) : Math_fround(7.0)) * $5_1;
         HEAPF32[$7_1 >> 2] = Math_fround($5_1 * Math_fround(44.0)) + $8_1;
         $16($0_1, 1050915, 10);
         break block13;
        }
        $7_1 = $11_1 & 65535;
        if (($7_1 | 0) == 6) {
         HEAPF32[$4_1 + 16 >> 2] = $5_1 * Math_fround(7.0)
        }
        $6_1 = 0;
        HEAP32[$10_1 + 88 >> 2] = 0;
        HEAP16[$10_1 + 84 >> 1] = 30;
        HEAP32[$10_1 + 80 >> 2] = 1441806;
        $12_1 = (Math_imul(HEAP32[$10_1 + 44 >> 2], 42) | 0) / 100 | 0;
        $3_1 = $10_1 + 80 | 0;
        while (1) {
         block113 : {
          if (($7_1 | 0) != HEAPU16[$3_1 >> 1]) {
           break block113
          }
          $9_1 = Math_fround($8_1 + Math_fround(Math_fround(Math_fround(Math_fround($6_1 >>> 0) * Math_fround(78.0)) + Math_fround(84.0)) * $5_1));
          if (!($9_1 >= Math_fround(24.0))) {
           break block113
          }
          if (!($9_1 <= Math_fround(1056.0))) {
           break block113
          }
          $31($0_1, $1_1, 8, $9_1, Math_fround(44.0), Math_fround(120.0), $12_1, 3);
          HEAP8[$0_1 + 368 | 0] = 9;
         }
         $3_1 = $3_1 + 2 | 0;
         $6_1 = $6_1 + 1 | 0;
         if (($6_1 | 0) != 3) {
          continue
         }
         break;
        };
        break block13;
       }
       HEAPF32[$4_1 + 16 >> 2] = $5_1 * Math_fround(9.5);
      }
      if (($16_1 | 0) != 4) {
       break block21
      }
      if (($11_1 & 65535) >>> 0 <= 7) {
       break block21
      }
      $5_1 = Math_fround(HEAPF32[$4_1 + 16 >> 2] * Math_fround(.800000011920929));
      HEAPF32[$4_1 + 16 >> 2] = $5_1;
      if (!(Math_fround($5_1 * Math_fround(HEAP8[$4_1 + 80 | 0])) > Math_fround(0.0))) {
       break block21
      }
      if ($22($0_1, $1_1, $2_1)) {
       break block9
      }
     }
     block123 : {
      block129 : {
       block128 : {
        block114 : {
         if (HEAPU8[$4_1 + 100 | 0] != 1) {
          break block114
         }
         $3_1 = HEAPF32[$4_1 + 12 >> 2] >= Math_fround(295.5) & HEAPF32[$4_1 + 20 >> 2] >= Math_fround(0.0);
         block121 : {
          block120 : {
           block118 : {
            block117 : {
             block125 : {
              block124 : {
               block126 : {
                block116 : {
                 switch ($16_1 - 7 | 0) {
                 default:
                  switch ($16_1 - 27 | 0) {
                  case 0:
                   break block120;
                  case 1:
                   break block121;
                  default:
                   break block114;
                  };
                 case 0:
                 case 1:
                 case 8:
                  if (!$3_1) {
                   break block114
                  }
                  block122 : {
                   if (HEAP32[$4_1 + 32 >> 2] < 100) {
                    break block122
                   }
                   if (HEAPU8[$4_1 + 4 | 0]) {
                    break block123
                   }
                   if (!HEAPU8[$4_1 + 2 | 0]) {
                    break block122
                   }
                   if (HEAPU8[$4_1 + 3 | 0]) {
                    break block123
                   }
                  }
                  $2_1 = $2_1 & 8;
                  if (HEAPU8[$4_1 + 97 | 0]) {
                   break block124
                  }
                  if (!HEAPU8[$4_1 + 2 | 0]) {
                   break block125
                  }
                  if (HEAPU16[$4_1 + 74 >> 1]) {
                   break block125
                  }
                  if (!$2_1) {
                   break block126
                  }
                  $3_1 = HEAP32[$0_1 + 8 >> 2];
                  if ($3_1) {
                   $3_1 = Math_imul($3_1, 40);
                   $6_1 = HEAP32[$0_1 + 4 >> 2] + 35 | 0;
                   while (1) {
                    block127 : {
                     if (HEAPU8[$6_1 - 1 | 0] != ($1_1 | 0)) {
                      break block127
                     }
                     $7_1 = HEAPU8[$6_1 | 0] - 5 | 0;
                     if ($7_1 >>> 0 > 29) {
                      break block127
                     }
                     if (1 << $7_1 & 916819323) {
                      break block125
                     }
                    }
                    $6_1 = $6_1 + 40 | 0;
                    $3_1 = $3_1 - 40 | 0;
                    if ($3_1) {
                     continue
                    }
                    break;
                   };
                  }
                  $17($0_1, $1_1);
                  break block9;
                 case 3:
                 case 4:
                 case 5:
                 case 6:
                 case 7:
                 case 9:
                 case 11:
                  break block114;
                 case 2:
                  break block116;
                 case 10:
                  break block117;
                 case 12:
                  break block118;
                 };
                }
                if (!$3_1) {
                 break block114
                }
                if (HEAPU8[$4_1 + 101 | 0] != 1) {
                 break block114
                }
                if (HEAP32[$4_1 + 32 >> 2] < 100) {
                 break block114
                }
                if (HEAPU8[$4_1 + 4 | 0]) {
                 break block123
                }
                if (!HEAPU8[$4_1 + 2 | 0]) {
                 break block114
                }
                if (!HEAPU8[$4_1 + 3 | 0]) {
                 break block114
                }
                break block123;
               }
               if (!$14($0_1, $1_1)) {
                break block125
               }
               $23($0_1, $1_1);
               break block9;
              }
              $3_1 = ($2_1 | 0) != 0;
              if ($24($0_1, $1_1, $3_1)) {
               break block128
              }
             }
             if (($16_1 | 0) == 8) {
              break block114
             }
             if (HEAPU8[$4_1 + 1 | 0]) {
              break block129
             }
             if (!HEAPU8[$4_1 | 0]) {
              break block114
             }
             if (($11_1 & 65535) >>> 0 < 7) {
              break block114
             }
             $3_1 = HEAPU8[$4_1 + 83 | 0];
             if ($3_1 >>> 0 > 2) {
              break block114
             }
             HEAP8[$4_1 + 83 | 0] = $3_1 + 1;
             $25($0_1, $1_1, $2_1 ? 15 : 7);
             break block9;
            }
            if (!HEAPU8[$4_1 + 1 | 0]) {
             break block114
            }
            $25($0_1, $1_1, 18);
            break block9;
           }
           if (!$3_1) {
            break block114
           }
           if (HEAPU8[$4_1 + 101 | 0] != 1) {
            break block114
           }
           if (HEAP32[$4_1 + 32 >> 2] < 100) {
            break block114
           }
           if (HEAPU8[$4_1 + 4 | 0]) {
            break block123
           }
           if (!HEAPU8[$4_1 + 2 | 0]) {
            break block114
           }
           if (HEAPU8[$4_1 + 3 | 0]) {
            break block123
           }
           break block114;
          }
          if (!$3_1) {
           break block114
          }
          if (HEAPU8[$4_1 + 101 | 0] != 1) {
           break block114
          }
          if (HEAP32[$4_1 + 32 >> 2] < 100) {
           break block114
          }
          if (HEAPU8[$4_1 + 4 | 0]) {
           break block123
          }
          if (!HEAPU8[$4_1 + 2 | 0]) {
           break block114
          }
          if (HEAPU8[$4_1 + 3 | 0]) {
           break block123
          }
          break block114;
         }
         if (!$3_1) {
          break block114
         }
         if (HEAPU8[$4_1 + 101 | 0] != 1) {
          break block114
         }
         if (HEAP32[$4_1 + 32 >> 2] < 100) {
          break block114
         }
         if (HEAPU8[$4_1 + 4 | 0]) {
          break block123
         }
         if (!HEAPU8[$4_1 + 2 | 0]) {
          break block114
         }
         if (HEAPU8[$4_1 + 3 | 0]) {
          break block123
         }
        }
        if (HEAPU16[$4_1 + 62 >> 1] < HEAPU16[$4_1 + 64 >> 1]) {
         break block9
        }
        HEAP16[$4_1 + 100 >> 1] = 0;
        HEAP8[$4_1 + 82 | 0] = 0;
        HEAP16[$4_1 + 62 >> 1] = 0;
        HEAP16[$4_1 + 64 >> 1] = 0;
        HEAP8[$4_1 + 85 | 0] = 0;
        HEAP32[$4_1 + 44 >> 2] = HEAP32[$4_1 + 44 >> 2] + 1;
        HEAP8[$4_1 + 95 | 0] = HEAPF32[$4_1 + 12 >> 2] >= Math_fround(295.5) ? (HEAPF32[$4_1 + 20 >> 2] >= Math_fround(0.0) ? 0 : 3) : 3;
        break block9;
       }
       $27($0_1, $1_1, $3_1);
       break block9;
      }
      $25($0_1, $1_1, $2_1 ? 16 : 8);
      break block9;
     }
     $19($0_1, $1_1, $2_1);
     break block9;
    }
    HEAP16[$4_1 + 62 >> 1] = 0;
    HEAP16[$4_1 + 64 >> 1] = 0;
    HEAP8[$4_1 + 95 | 0] = 0;
    HEAP16[$4_1 + 100 >> 1] = 0;
    HEAP8[$4_1 + 82 | 0] = 0;
    HEAP8[$4_1 + 85 | 0] = 0;
    HEAP32[$4_1 + 44 >> 2] = HEAP32[$4_1 + 44 >> 2] + 1;
   }
   block130 : {
    $3_1 = HEAPU8[$4_1 + 6 | 0];
    $7_1 = HEAPU8[$4_1 + 7 | 0];
    if (!($3_1 | $7_1)) {
     break block130
    }
    if (HEAP32[$4_1 + 36 >> 2] < 1e3) {
     break block130
    }
    if (HEAPU8[$4_1 + 81 | 0] > 2) {
     break block130
    }
    if (!(HEAPF32[$4_1 + 12 >> 2] >= Math_fround(295.5))) {
     break block130
    }
    if (!(HEAPF32[$4_1 + 20 >> 2] >= Math_fround(0.0))) {
     break block130
    }
    $6_1 = HEAPU8[$4_1 + 99 | 0] ? 1 : $3_1 >>> 0 < $7_1 >>> 0;
    HEAP8[$4_1 + 95 | 0] = 24;
    HEAP32[$4_1 >> 2] = 0;
    HEAP32[$4_1 + 4 >> 2] = 0;
    HEAP8[$4_1 + 98 | 0] = $6_1;
    HEAP16[$4_1 + 100 >> 1] = 0;
    HEAP8[$4_1 + 82 | 0] = 0;
    HEAP16[$4_1 + 62 >> 1] = 0;
    HEAP16[$4_1 + 64 >> 1] = 42;
    HEAP8[$4_1 + 85 | 0] = 0;
    HEAP16[$4_1 + 68 >> 1] = 46;
    HEAP32[$4_1 + 16 >> 2] = 0;
    HEAP32[$4_1 + 44 >> 2] = HEAP32[$4_1 + 44 >> 2] + 1;
    $16($0_1, 1052150, 8);
    break block9;
   }
   if ($22($0_1, $1_1, $2_1)) {
    break block9
   }
   $9_1 = HEAPF32[$4_1 + 12 >> 2];
   block131 : {
    if (HEAPU16[$4_1 + 72 >> 1]) {
     $5_1 = HEAPF32[$4_1 + 20 >> 2];
     break block131;
    }
    $5_1 = HEAPF32[$4_1 + 20 >> 2];
    if (!($9_1 >= Math_fround(295.5))) {
     break block131
    }
    if (!($5_1 >= Math_fround(0.0))) {
     break block131
    }
    block132 : {
     if (!HEAPU8[$4_1 + 94 | 0]) {
      if (!HEAPU8[$4_1 + 3 | 0]) {
       break block131
      }
      $1_1 = $2_1 & 1 ? -1 : $2_1 >>> 1 & 1;
      break block132;
     }
     $1_1 = HEAPU8[$4_1 + 93 | 0];
    }
    $3_1 = HEAPU8[$4_1 + 96 | 0];
    $11($10_1 + 72 | 0, $3_1);
    HEAP8[$4_1 + 94 | 0] = 0;
    HEAP8[$4_1 + 3 | 0] = 0;
    $2_1 = $1_1 & 255;
    if (!$2_1) {
     HEAP16[$4_1 + 100 >> 1] = 0;
     HEAP8[$4_1 + 82 | 0] = 0;
     HEAP16[$4_1 + 62 >> 1] = 0;
     HEAP16[$4_1 + 64 >> 1] = 20;
     HEAP8[$4_1 + 95 | 0] = 6;
     HEAP8[$4_1 + 85 | 0] = 0;
     HEAP16[$4_1 + 70 >> 1] = 10;
     HEAP16[$4_1 + 72 >> 1] = 24;
     HEAP32[$4_1 + 44 >> 2] = HEAP32[$4_1 + 44 >> 2] + 1;
     HEAPF32[$4_1 + 16 >> 2] = HEAPF32[$4_1 + 16 >> 2] * Math_fround(.30000001192092896);
     $16($0_1, 1051304, 12);
     break block9;
    }
    $5_1 = HEAPF32[$4_1 + 8 >> 2];
    HEAP8[$4_1 + 95 | 0] = 4;
    HEAP16[$4_1 + 100 >> 1] = 0;
    HEAP8[$4_1 + 82 | 0] = 0;
    HEAP16[$4_1 + 62 >> 1] = 0;
    HEAP8[$4_1 + 85 | 0] = 0;
    HEAP16[$4_1 + 72 >> 1] = 24;
    HEAP32[$4_1 + 44 >> 2] = HEAP32[$4_1 + 44 >> 2] + 1;
    $2_1 = ($2_1 | 0) == HEAPU8[$4_1 + 80 | 0];
    HEAP16[$4_1 + 64 >> 1] = $2_1 ? 13 : 15;
    HEAP16[$4_1 + 68 >> 1] = $2_1 ? 5 : 9;
    (wasm2js_i32$0 = $4_1, wasm2js_f32$0 = Math_fround(($2_1 ? Math_fround(1.0) : Math_fround(.8199999928474426)) * Math_fround(Math_fround(Math_fround(HEAPF32[$10_1 + 84 >> 2] * Math_fround($1_1 << 24 >> 24)) * $41($4_1)) * (($3_1 | 0) != 15 ? Math_fround(1.0) : HEAPU8[$4_1 + 81 | 0] ? (HEAP8[$4_1 + 97 | 0] & 1 ? Math_fround(1.0) : Math_fround(1.850000023841858)) : Math_fround(1.0))))), HEAPF32[wasm2js_i32$0 + 16 >> 2] = wasm2js_f32$0;
    $15($0_1, 4, $5_1, Math_fround($9_1 + Math_fround(-6.0)), 12);
    $16($0_1, 1051316, 4);
    break block9;
   }
   $7_1 = HEAPU8[$4_1 + 96 | 0];
   $11($10_1 + 72 | 0, $7_1);
   $8_1 = HEAPF32[$10_1 + 76 >> 2];
   $14_1 = $41($4_1);
   HEAP16[$4_1 + 62 >> 1] = HEAPU16[$4_1 + 62 >> 1] + 1;
   $3_1 = $2_1 >>> 1 & 1;
   $6_1 = $2_1 & 1;
   $1_1 = $3_1 - $6_1 | 0;
   $8_1 = Math_fround($8_1 * $14_1);
   block140 : {
    block139 : {
     block138 : {
      block137 : {
       block136 : {
        block135 : {
         block134 : {
          block133 : {
           if (!($9_1 >= Math_fround(295.5))) {
            break block133
           }
           if (!($5_1 >= Math_fround(0.0))) {
            break block133
           }
           HEAP16[$4_1 + 102 >> 1] = 0;
           if (HEAPU8[$4_1 + 5 | 0]) {
            break block134
           }
           if ($2_1 & 8) {
            break block135
           }
           if (($3_1 | 0) != ($6_1 | 0)) {
            break block136
           }
           HEAPF32[$4_1 + 16 >> 2] = HEAPF32[$4_1 + 16 >> 2] * Math_fround(.550000011920929);
           $0_1 = 0;
           break block137;
          }
          $14_1 = Math_fround($8_1 * Math_fround(1.149999976158142));
          $13_1 = Math_fround(-$14_1);
          if (!($14_1 >= Math_fround(0.0))) {
           break block138
          }
          $20_1 = Math_fround($1_1 | 0);
          $21_1 = Math_fround(Math_fround($20_1 * Math_fround(.18000000715255737)) + HEAPF32[$4_1 + 16 >> 2]);
          $13_1 = $13_1 > $21_1 ? $13_1 : $21_1;
          HEAPF32[$4_1 + 16 >> 2] = $14_1 < $13_1 ? $14_1 : $13_1;
          if (($3_1 | 0) == ($6_1 | 0)) {
           break block139
          }
          if (!(Math_fround(HEAPF32[$10_1 + 80 >> 2] * Math_fround(.5)) > $5_1)) {
           break block139
          }
          HEAPF32[$4_1 + 16 >> 2] = Math_fround($8_1 * $20_1) * Math_fround(.949999988079071);
          break block139;
         }
         HEAP8[$4_1 + 95 | 0] = 3;
         HEAP8[$4_1 + 5 | 0] = 0;
         HEAP16[$4_1 + 100 >> 1] = 0;
         HEAP8[$4_1 + 82 | 0] = 0;
         HEAP16[$4_1 + 62 >> 1] = 0;
         HEAP16[$4_1 + 64 >> 1] = 0;
         HEAP8[$4_1 + 85 | 0] = 0;
         HEAPF32[$4_1 + 20 >> 2] = HEAPF32[$10_1 + 80 >> 2];
         HEAP32[$4_1 + 44 >> 2] = HEAP32[$4_1 + 44 >> 2] + 1;
         HEAPF32[$4_1 + 16 >> 2] = Math_fround($8_1 * Math_fround($1_1 | 0)) * Math_fround(.949999988079071);
         break block140;
        }
        HEAPF32[$4_1 + 16 >> 2] = HEAPF32[$4_1 + 16 >> 2] * Math_fround(.5);
        $0_1 = 2;
        break block137;
       }
       HEAPF32[$4_1 + 16 >> 2] = Math_fround($8_1 * Math_fround($1_1 | 0)) * (HEAPU8[$4_1 + 80 | 0] == ($1_1 & 255) ? Math_fround(1.0) : Math_fround(.800000011920929));
       $0_1 = 1;
      }
      if (($0_1 | 0) == HEAPU8[$4_1 + 95 | 0]) {
       break block9
      }
      HEAP16[$4_1 + 62 >> 1] = 0;
      HEAP8[$4_1 + 95 | 0] = $0_1;
      break block9;
     }
     HEAPF32[$10_1 + 124 >> 2] = $13_1;
     HEAPF32[$10_1 + 56 >> 2] = $14_1;
     HEAP32[$10_1 + 8 >> 2] = $10_1 + 56;
     HEAP32[$10_1 + 12 >> 2] = 3;
     HEAP32[$10_1 >> 2] = $10_1 + 124;
     HEAP32[$10_1 + 4 >> 2] = 3;
     $107(1048827, $10_1, 1051604);
     wasm2js_trap();
    }
    HEAP8[$4_1 + 95 | 0] = 3;
    if (!HEAPU8[$4_1 + 5 | 0]) {
     break block9
    }
    if (HEAPU8[$4_1 + 103 | 0]) {
     break block9
    }
    block142 : {
     block141 : {
      if ($7_1) {
       break block141
      }
      if (!HEAPU8[$4_1 + 81 | 0]) {
       break block141
      }
      if (!(HEAP8[$4_1 + 97 | 0] & 1)) {
       break block142
      }
     }
     if (!$29($4_1, 2)) {
      break block9
     }
    }
    HEAP8[$4_1 + 103 | 0] = 1;
    HEAP8[$4_1 + 5 | 0] = 0;
    HEAPF32[$4_1 + 20 >> 2] = HEAPF32[$10_1 + 80 >> 2] * Math_fround(.8600000143051147);
    HEAPF32[$4_1 + 16 >> 2] = $8_1 * $20_1;
    $15($0_1, 5, HEAPF32[$4_1 + 8 >> 2], Math_fround($9_1 + Math_fround(-6.0)), 12);
   }
   $16($0_1, 1051320, 4);
  }
  $3_1 = 0;
  while (1) {
   $1_1 = $4_1 + $3_1 | 0;
   $0_1 = HEAPU8[$1_1 | 0];
   HEAP8[$1_1 | 0] = $0_1 - (($0_1 | 0) != 0);
   $3_1 = $3_1 + 1 | 0;
   if (($3_1 | 0) != 8) {
    continue
   }
   break;
  };
  $0_1 = HEAPU8[$4_1 + 94 | 0];
  HEAP8[$4_1 + 94 | 0] = $0_1 - (($0_1 | 0) != 0);
  global$0 = $10_1 + 128 | 0;
 }
 
 function $31($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1) {
  var $8_1 = 0;
  $8_1 = HEAP32[$0_1 + 8 >> 2];
  if (($8_1 | 0) == HEAP32[$0_1 >> 2]) {
   $36($0_1)
  }
  HEAP32[$0_1 + 8 >> 2] = $8_1 + 1;
  $8_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($8_1, 40) | 0;
  HEAP16[$8_1 + 36 >> 1] = 1;
  HEAP8[$8_1 + 35 | 0] = $2_1;
  HEAP8[$8_1 + 34 | 0] = $1_1;
  HEAP16[$8_1 + 32 >> 1] = $7_1;
  HEAP16[$8_1 + 30 >> 1] = 0;
  HEAP16[$8_1 + 28 >> 1] = $7_1 + 16;
  HEAP32[$8_1 + 24 >> 2] = $6_1;
  HEAPF32[$8_1 + 20 >> 2] = $5_1;
  HEAPF32[$8_1 + 16 >> 2] = $4_1;
  HEAP32[$8_1 + 8 >> 2] = 0;
  HEAP32[$8_1 + 12 >> 2] = 0;
  HEAPF32[$8_1 + 4 >> 2] = Math_fround($5_1 * Math_fround(-.5)) + Math_fround(296.0);
  HEAPF32[$8_1 >> 2] = $3_1;
  $1_1 = $2_1 & 31;
  if (($2_1 & 63) >>> 0 >= 32) {
   $1_1 = 6 >>> $1_1 | 0
  } else {
   $1_1 = ((1 << $1_1) - 1 & 6) << 32 - $1_1 | 9984 >>> $1_1
  }
  HEAP8[$8_1 + 38 | 0] = $1_1 & 1;
  $16($0_1, 1050915, 10);
 }
 
 function $32($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $3_1 = global$0 - 48 | 0;
  global$0 = $3_1;
  $7_1 = $18($0_1, $1_1);
  while (1) {
   block : {
    $44($3_1 + 4 | 0, $0_1, $1_1, $2_1);
    $4_1 = HEAPU8[$3_1 + 44 | 0] == 2 ? $4_1 : $2_1;
    $5_1 = $7_1 & 65535;
    $6_1 = $2_1 & 65535;
    if ($5_1 >>> 0 <= $6_1 >>> 0) {
     break block
    }
    $2_1 = ($5_1 >>> 0 > $6_1 >>> 0) + $2_1 | 0;
    if (($2_1 & 65535) >>> 0 <= $5_1 >>> 0) {
     continue
    }
   }
   break;
  };
  global$0 = $3_1 + 48 | 0;
  return $4_1 & 65535 ? $4_1 : 14;
 }
 
 function $33($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = Math_fround(0), $7_1 = Math_fround(0), $8_1 = Math_fround(0), $9_1 = 0, $10_1 = 0, $11_1 = Math_fround(0), $12_1 = 0, $13_1 = Math_fround(0);
  $4_1 = global$0 + -64 | 0;
  global$0 = $4_1;
  $9_1 = 120;
  $3_1 = Math_imul($1_1, 108) + $0_1 | 0;
  $2_1 = $3_1 + 120 | 0;
  $12_1 = HEAP8[$3_1 + 200 | 0];
  $5_1 = 7;
  $7_1 = Math_fround(12.0);
  $8_1 = Math_fround(24.0);
  $6_1 = Math_fround(16.0);
  $10_1 = 2;
  block15 : {
   block11 : {
    block10 : {
     block12 : {
      block3 : {
       block14 : {
        block13 : {
         block4 : {
          block6 : {
           block1 : {
            block9 : {
             block8 : {
              block7 : {
               block5 : {
                block2 : {
                 block : {
                  $3_1 = HEAPU8[$3_1 + 216 | 0];
                  switch ($3_1 - 2 | 0) {
                  case 0:
                   break block;
                  case 2:
                   break block2;
                  case 4:
                   break block3;
                  case 6:
                   break block4;
                  case 7:
                   break block5;
                  case 10:
                   break block6;
                  case 12:
                   break block7;
                  case 13:
                   break block8;
                  case 14:
                   break block9;
                  default:
                   break block1;
                  };
                 }
                 $11($4_1 + 12 | 0, 2);
                 $3_1 = HEAP32[$4_1 + 44 >> 2];
                 $9_1 = 62;
                 $6_1 = Math_fround(14.0);
                 $7_1 = Math_fround(10.5);
                 $5_1 = 0;
                 if (!HEAPU8[$2_1 + 81 | 0]) {
                  break block10
                 }
                 $10_1 = 1;
                 if (HEAP8[$2_1 + 97 | 0] & 1) {
                  break block10
                 }
                 $3_1 = (Math_imul($3_1, 3) | 0) / 4 | 0;
                 break block11;
                }
                $11($4_1 + 12 | 0, 4);
                $3_1 = HEAP32[$4_1 + 44 >> 2];
                $9_1 = 100;
                $7_1 = Math_fround(6.400000095367432);
                $10_1 = 1;
                if (!HEAPU8[$2_1 + 81 | 0]) {
                 break block12
                }
                $5_1 = 1;
                if (HEAP8[$2_1 + 97 | 0] & 1) {
                 break block12
                }
                $3_1 = (Math_imul($3_1, 7) | 0) / 10 | 0;
                $10_1 = 2;
                $8_1 = Math_fround(42.0);
                $6_1 = Math_fround(42.0);
                break block11;
               }
               $5_1 = 14;
               $7_1 = Math_fround(9.399999618530273);
               $8_1 = Math_fround(28.0);
               $6_1 = Math_fround(14.0);
               break block13;
              }
              $5_1 = 22;
              $7_1 = Math_fround(12.399999618530273);
              $8_1 = Math_fround(44.0);
              $6_1 = Math_fround(10.0);
              $9_1 = 58;
              break block14;
             }
             $5_1 = 25;
             $7_1 = Math_fround(9.800000190734863);
             $8_1 = Math_fround(26.0);
             $6_1 = Math_fround(40.0);
             break block13;
            }
            $5_1 = 27;
            $7_1 = Math_fround(5.599999904632568);
            $8_1 = Math_fround(26.0);
            $6_1 = Math_fround(28.0);
            break block14;
           }
           $11($4_1 + 12 | 0, $3_1);
           $3_1 = HEAP32[$4_1 + 44 >> 2];
           $10_1 = 1;
           $9_1 = 76;
           $6_1 = Math_fround(24.0);
           $8_1 = Math_fround(26.0);
           $7_1 = Math_fround(8.0);
           $5_1 = 2;
           break block11;
          }
          $5_1 = 19;
          $7_1 = Math_fround(8.399999618530273);
          $8_1 = Math_fround(30.0);
          $6_1 = Math_fround(22.0);
          $9_1 = 84;
          break block14;
         }
         $11($4_1 + 12 | 0, $3_1);
         $3_1 = HEAP32[$4_1 + 44 >> 2];
         $10_1 = 1;
         $9_1 = 84;
         $6_1 = Math_fround(34.0);
         $8_1 = Math_fround(30.0);
         $7_1 = Math_fround(7.599999904632568);
         $5_1 = 12;
         $11_1 = Math_fround(278.0);
         break block15;
        }
        $9_1 = 70;
       }
       $10_1 = 1;
      }
      $11($4_1 + 12 | 0, $3_1);
      $3_1 = HEAP32[$4_1 + 44 >> 2];
      break block11;
     }
     $5_1 = 1;
     $6_1 = Math_fround(24.0);
     break block11;
    }
    $10_1 = 1;
   }
   $11_1 = Math_fround(HEAPF32[$2_1 + 12 >> 2] + Math_fround(-44.0));
  }
  $13_1 = HEAPF32[$2_1 + 8 >> 2];
  $2_1 = HEAP32[$0_1 + 8 >> 2];
  if (($2_1 | 0) == HEAP32[$0_1 >> 2]) {
   $36($0_1)
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + 1;
  $2_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($2_1, 40) | 0;
  HEAP8[$2_1 + 37 | 0] = 0;
  HEAP8[$2_1 + 38 | 0] = 0;
  HEAP8[$2_1 + 36 | 0] = $10_1;
  HEAP8[$2_1 + 35 | 0] = $5_1;
  HEAP8[$2_1 + 34 | 0] = $1_1;
  HEAP16[$2_1 + 30 >> 1] = 0;
  HEAP16[$2_1 + 32 >> 1] = 0;
  HEAP16[$2_1 + 28 >> 1] = $9_1;
  HEAP32[$2_1 + 24 >> 2] = $3_1;
  HEAPF32[$2_1 + 20 >> 2] = $6_1;
  HEAPF32[$2_1 + 16 >> 2] = $8_1;
  HEAP32[$2_1 + 12 >> 2] = 0;
  HEAPF32[$2_1 + 4 >> 2] = $11_1;
  $11_1 = Math_fround($12_1 | 0);
  HEAPF32[$2_1 + 8 >> 2] = $7_1 * $11_1;
  HEAPF32[$2_1 >> 2] = Math_fround($11_1 * Math_fround(32.0)) + $13_1;
  $16($0_1, 1050915, 10);
  global$0 = $4_1 - -64 | 0;
 }
 
 function $34($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  block2 : {
   block1 : {
    block : {
     $3_1 = HEAPU8[$0_1 + 95 | 0];
     switch ($3_1 - 27 | 0) {
     case 0:
     case 1:
      break block;
     case 2:
      break block1;
     default:
      break block2;
     };
    }
    $4_1 = $1_1 + 8 | 0;
    $35($4_1, HEAPU8[$0_1 + 96 | 0]);
    if (HEAPU8[(($3_1 | 0) == 28 ? 4 : 0) + $4_1 | 0] != 5) {
     break block2
    }
    $2_1 = (HEAPU16[$0_1 + 62 >> 1] - 10 & 65535) >>> 0 < 18;
    break block2;
   }
   $12($1_1 + 2 | 0, HEAPU8[$0_1 + 96 | 0]);
   if (HEAPU16[$1_1 + 2 >> 1] != 3) {
    break block2
   }
   $0_1 = HEAPU16[$0_1 + 62 >> 1];
   if ($0_1 >>> 0 <= 3) {
    break block2
   }
   if ($0_1 >>> 0 >= (Math_imul(HEAPU16[$1_1 + 4 >> 1], 17) + 4 & 65535) >>> 0) {
    break block2
   }
   $2_1 = 1;
   if ($0_1 >>> 0 < 12) {
    break block2
   }
   $2_1 = (($0_1 - 12 & 65535) >>> 0) % 17 >>> 0 > 6;
  }
  global$0 = $1_1 + 16 | 0;
  return $2_1;
 }
 
 function $35($0_1, $1_1) {
  block20 : {
   block21 : {
    block19 : {
     block18 : {
      block16 : {
       switch (($1_1 & 255) - 1 | 0) {
       default:
        HEAP8[$0_1 + 4 | 0] = 4;
        HEAP8[$0_1 | 0] = 0;
        return;
       case 0:
        HEAP8[$0_1 + 4 | 0] = 3;
        break block18;
       case 1:
        HEAP8[$0_1 + 4 | 0] = 0;
        HEAP16[$0_1 + 2 >> 1] = 2;
        HEAP8[$0_1 | 0] = 7;
        return;
       case 2:
        HEAP8[$0_1 + 4 | 0] = 5;
        HEAP16[$0_1 >> 1] = 8;
        return;
       case 3:
        HEAP16[$0_1 + 6 >> 1] = 3;
        HEAP8[$0_1 + 4 | 0] = 7;
        break block19;
       case 4:
        HEAP8[$0_1 + 4 | 0] = 5;
        HEAP16[$0_1 + 2 >> 1] = 4;
        break block20;
       case 5:
        HEAP8[$0_1 + 4 | 0] = 5;
        break block18;
       case 6:
        HEAP8[$0_1 + 4 | 0] = 0;
        break block19;
       case 7:
        HEAP8[$0_1 + 4 | 0] = 3;
        HEAP16[$0_1 + 2 >> 1] = 2;
        break block20;
       case 8:
        HEAP16[$0_1 + 2 >> 1] = 3;
        HEAP16[$0_1 + 4 >> 1] = 264;
        break block20;
       case 9:
        HEAP8[$0_1 + 4 | 0] = 4;
        break block18;
       case 10:
        HEAP8[$0_1 + 4 | 0] = 0;
        break block21;
       case 11:
        HEAP16[$0_1 + 2 >> 1] = 3;
        HEAP16[$0_1 + 4 >> 1] = 8;
        HEAP8[$0_1 | 0] = 7;
        return;
       case 12:
        HEAP8[$0_1 + 4 | 0] = 1;
        break block19;
       case 13:
        HEAP8[$0_1 + 4 | 0] = 3;
        HEAP8[$0_1 | 0] = 0;
        return;
       case 14:
        HEAP8[$0_1 + 4 | 0] = 6;
        break block21;
       case 15:
        HEAP16[$0_1 + 6 >> 1] = 2;
        HEAP8[$0_1 + 4 | 0] = 7;
        break block18;
       case 16:
        break block16;
       };
      }
      HEAP8[$0_1 + 4 | 0] = 6;
      HEAP16[$0_1 >> 1] = 264;
      return;
     }
     HEAP8[$0_1 | 0] = 1;
     return;
    }
    HEAP8[$0_1 | 0] = 6;
    return;
   }
   HEAP16[$0_1 + 2 >> 1] = 3;
  }
  HEAP8[$0_1 | 0] = 2;
 }
 
 function $36($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $8($1_1 + 8 | 0, $0_1, HEAP32[$0_1 >> 2], 1, 4, 40);
  $0_1 = HEAP32[$1_1 + 8 >> 2];
  if (($0_1 | 0) != -1) {
   $96($0_1, HEAP32[$1_1 + 12 >> 2]);
   wasm2js_trap();
  }
  global$0 = $1_1 + 16 | 0;
 }
 
 function $37($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $28($1_1 + 4 | 0, $0_1);
  $0_1 = 104;
  block3 : {
   block2 : {
    switch (HEAPU16[$1_1 + 4 >> 1] - 1 | 0) {
    case 1:
     $0_1 = 124;
     break block3;
    case 0:
     $0_1 = 100;
     break block3;
    case 2:
     break block2;
    default:
     break block3;
    };
   }
   $0_1 = HEAPU16[$1_1 + 6 >> 1];
   if ($0_1) {
    $0_1 = 108 / ($0_1 >>> 0) | 0;
    break block3;
   }
   $126(1052412);
   wasm2js_trap();
  }
  global$0 = $1_1 + 16 | 0;
  return $0_1;
 }
 
 function $38($0_1, $1_1) {
  block18 : {
   block19 : {
    block16 : {
     switch (($1_1 & 255) - 1 | 0) {
     default:
      HEAP16[$0_1 + 2 >> 1] = 8;
      HEAP16[$0_1 + 4 >> 1] = 6;
      $1_1 = 0;
      break block18;
     case 0:
      HEAP16[$0_1 + 2 >> 1] = 5;
      HEAP16[$0_1 + 4 >> 1] = 9;
      break block19;
     case 1:
      HEAP16[$0_1 + 2 >> 1] = 7;
      HEAP16[$0_1 + 4 >> 1] = 7;
      $1_1 = 0;
      break block18;
     case 2:
      HEAP8[$0_1 + 1 | 0] = 6;
      $1_1 = 2;
      break block18;
     case 3:
      HEAP16[$0_1 + 2 >> 1] = 6;
      HEAP16[$0_1 + 4 >> 1] = 7;
      break block19;
     case 4:
      HEAP8[$0_1 + 1 | 0] = 5;
      $1_1 = 2;
      break block18;
     case 5:
      HEAP16[$0_1 + 2 >> 1] = 7;
      HEAP16[$0_1 + 4 >> 1] = 6;
      $1_1 = 0;
      break block18;
     case 6:
      HEAP16[$0_1 + 2 >> 1] = 6;
      HEAP16[$0_1 + 4 >> 1] = 7;
      break block19;
     case 7:
      HEAP8[$0_1 + 1 | 0] = 5;
      $1_1 = 2;
      break block18;
     case 8:
      HEAP8[$0_1 + 1 | 0] = 6;
      $1_1 = 2;
      break block18;
     case 9:
      HEAP16[$0_1 + 2 >> 1] = 6;
      HEAP16[$0_1 + 4 >> 1] = 8;
      $1_1 = 0;
      break block18;
     case 10:
      HEAP16[$0_1 + 2 >> 1] = 7;
      HEAP16[$0_1 + 4 >> 1] = 7;
      $1_1 = 0;
      break block18;
     case 11:
      HEAP8[$0_1 + 1 | 0] = 6;
      $1_1 = 2;
      break block18;
     case 12:
      HEAP16[$0_1 + 2 >> 1] = 5;
      HEAP16[$0_1 + 4 >> 1] = 9;
      break block19;
     case 13:
      HEAP16[$0_1 + 2 >> 1] = 7;
      HEAP16[$0_1 + 4 >> 1] = 6;
      break block19;
     case 14:
      HEAP8[$0_1 + 1 | 0] = 5;
      $1_1 = 2;
      break block18;
     case 15:
      HEAP16[$0_1 + 2 >> 1] = 6;
      HEAP16[$0_1 + 4 >> 1] = 7;
      break block19;
     case 16:
      break block16;
     };
    }
    HEAP16[$0_1 + 2 >> 1] = 5;
    HEAP16[$0_1 + 4 >> 1] = 9;
   }
   $1_1 = 1;
  }
  HEAP8[$0_1 | 0] = $1_1;
 }
 
 function $39($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0;
  $2_1 = 100;
  if ($29($0_1, 10)) {
   $2_1 = (Math_imul(HEAP32[$0_1 + 24 >> 2], 100) | 0) < (Math_imul(HEAP32[$0_1 + 28 >> 2], 45) | 0) ? 118 : 100
  }
  $3_1 = HEAPU8[$0_1 + 97 | 0];
  $4_1 = $1_1;
  $1_1 = HEAPU8[$0_1 + 81 | 0];
  $0_1 = $1_1 - 1 | 0;
  if ($0_1 >>> 0 <= 2) {
   $0_1 = HEAP32[Math_imul($0_1, 12) + 1051412 >> 2]
  } else {
   $0_1 = 100
  }
  return (Math_imul((Math_imul((Math_imul($4_1, $0_1) | 0) / 100 | 0, $2_1) | 0) / 100 | 0, $1_1 ? ($3_1 & 1 ? 108 : 100) : 100) | 0) / 100 | 0;
 }
 
 function $40($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $5_1 = $0_1 + 120 | 0;
  $0_1 = $5_1 + Math_imul($1_1, 108) | 0;
  $4_1 = HEAPU8[$0_1 + 81 | 0];
  if ($4_1 >>> 0 <= 2) {
   $1_1 = HEAP32[$0_1 + 36 >> 2] + Math_imul(HEAP32[($4_1 << 2) + 1051400 >> 2], ($3_1 << 3) / 10 | 0) | 0;
   $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
   HEAP32[$0_1 + 36 >> 2] = ($1_1 | 0) >= 1e3 ? 1e3 : $1_1;
  }
  $6_1 = Math_imul($3_1, 12);
  $1_1 = Math_imul($2_1, 108) + $5_1 | 0;
  $2_1 = HEAPU8[$1_1 + 81 | 0];
  if ($2_1 >>> 0 <= 2) {
   $2_1 = HEAP32[$1_1 + 36 >> 2] + Math_imul(HEAP32[($2_1 << 2) + 1051400 >> 2], ($6_1 | 0) / 10 | 0) | 0;
   $2_1 = ($2_1 | 0) > 0 ? $2_1 : 0;
   HEAP32[$1_1 + 36 >> 2] = ($2_1 | 0) >= 1e3 ? 1e3 : $2_1;
  }
  block : {
   if (!$4_1) {
    break block
   }
   if (HEAP8[$0_1 + 97 | 0] & 1) {
    break block
   }
   if (HEAPU8[$0_1 + 96 | 0] != 5) {
    break block
   }
   $2_1 = HEAP32[$0_1 + 24 >> 2];
   if (($2_1 | 0) <= 0) {
    break block
   }
   $4_1 = HEAP32[$0_1 + 28 >> 2];
   $2_1 = $2_1 + ((Math_imul($3_1, 10) | 0) / 100 | 0) | 0;
   HEAP32[$0_1 + 24 >> 2] = ($2_1 | 0) > ($4_1 | 0) ? $4_1 : $2_1;
  }
  block1 : {
   if (!$29($0_1, 0)) {
    break block1
   }
   $2_1 = HEAP32[$0_1 + 24 >> 2];
   if (($2_1 | 0) <= 0) {
    break block1
   }
   $4_1 = HEAP32[$0_1 + 28 >> 2];
   $2_1 = $2_1 + (($6_1 | 0) / 100 | 0) | 0;
   HEAP32[$0_1 + 24 >> 2] = ($2_1 | 0) > ($4_1 | 0) ? $4_1 : $2_1;
  }
  if ($29($0_1, 5)) {
   $2_1 = HEAP32[$0_1 + 32 >> 2] + 14 | 0;
   $2_1 = ($2_1 | 0) > 0 ? $2_1 : 0;
   HEAP32[$0_1 + 32 >> 2] = ($2_1 | 0) >= 100 ? 100 : $2_1;
  }
  if ($29($0_1, 3)) {
   $0_1 = HEAP32[$1_1 + 40 >> 2] + (($3_1 << 4) / 100 | 0) | 0;
   HEAP32[$1_1 + 40 >> 2] = ($0_1 | 0) >= 70 ? 70 : $0_1;
  }
 }
 
 function $41($0_1) {
  var $1_1 = Math_fround(0), $2_1 = 0;
  $2_1 = HEAPU8[$0_1 + 81 | 0];
  block1 : {
   block : {
    if (!$2_1) {
     break block
    }
    if (HEAP8[$0_1 + 97 | 0] & 1) {
     break block
    }
    $1_1 = Math_fround(1.2200000286102295);
    if (HEAPU8[$0_1 + 96 | 0] == 11) {
     break block1
    }
   }
   $1_1 = $29($0_1, 9) ? Math_fround(1.159999966621399) : Math_fround(1.0);
  }
  $0_1 = $2_1 - 1 | 0;
  if ($0_1 >>> 0 <= 2) {
   $1_1 = Math_fround($1_1 * HEAPF32[Math_imul($0_1, 12) + 1051416 >> 2])
  }
  return $1_1;
 }
 
 function $42($0_1) {
  var $1_1 = Math_fround(0), $2_1 = Math_fround(0), $3_1 = Math_fround(0), $4_1 = Math_fround(0), $5_1 = Math_fround(0);
  $4_1 = HEAPF32[$0_1 + 236 >> 2];
  $5_1 = HEAPF32[$0_1 + 128 >> 2];
  $1_1 = Math_fround($4_1 - $5_1);
  $3_1 = Math_fround(Math_fround(Math_abs($1_1)) + Math_fround(-600.0));
  if (!($3_1 <= Math_fround(0.0))) {
   $1_1 = $1_1 != $1_1 ? Math_fround(NaN) : (wasm2js_scratch_store_i32(2, (wasm2js_scratch_store_f32($1_1), wasm2js_scratch_load_i32(2)) & -2147483648 | 1065353216), wasm2js_scratch_load_f32());
   $3_1 = Math_fround($1_1 * $3_1);
   $2_1 = Math_fround(HEAPF32[$0_1 + 136 >> 2] * Math_fround(-$1_1));
   $2_1 = $2_1 != $2_1 ? Math_fround(0.0) : $2_1;
   $2_1 = $2_1 > Math_fround(0.0) ? $2_1 : Math_fround(0.0);
   $1_1 = Math_fround($1_1 * HEAPF32[$0_1 + 244 >> 2]);
   $1_1 = $1_1 != $1_1 ? Math_fround(0.0) : $1_1;
   $1_1 = Math_fround($2_1 + ($1_1 > Math_fround(0.0) ? $1_1 : Math_fround(0.0)));
   $1_1 = $1_1 > Math_fround(0.0) ? Math_fround($2_1 / $1_1) : Math_fround(.5);
   HEAPF32[$0_1 + 128 >> 2] = $5_1 + Math_fround($3_1 * $1_1);
   HEAPF32[$0_1 + 236 >> 2] = $4_1 - Math_fround($3_1 * Math_fround(Math_fround(1.0) - $1_1));
  }
 }
 
 function $43($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = Math_fround(0), $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = Math_fround(0), $13_1 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = 0, $16_1 = 0, $17_1 = Math_fround(0), $18_1 = Math_fround(0), $19_1 = 0, $20_1 = 0, $21_1 = Math_fround(0);
  $3_1 = global$0 - 80 | 0;
  global$0 = $3_1;
  $5_1 = $1_1 + 120 | 0;
  $6_1 = $5_1 + Math_imul($2_1, 108) | 0;
  $7_1 = HEAPU8[$6_1 + 95 | 0];
  block : {
   if (!(1 << $7_1 & 1041205120 ? $7_1 >>> 0 <= 29 : 0)) {
    HEAP8[$0_1 + 40 | 0] = 2;
    break block;
   }
   $11_1 = HEAPU8[$6_1 + 96 | 0];
   $44($3_1 + 36 | 0, $11_1, $7_1, HEAPU16[$6_1 + 62 >> 1]);
   block1 : {
    $8_1 = HEAPU8[$3_1 + 76 | 0];
    if (($8_1 | 0) == 2) {
     break block1
    }
    $1_1 = HEAP32[$3_1 + 60 >> 2];
    HEAP32[$3_1 + 16 >> 2] = 0 | HEAP32[$3_1 + 56 >> 2];
    HEAP32[$3_1 + 20 >> 2] = $1_1;
    $1_1 = HEAP32[$3_1 + 68 >> 2];
    HEAP32[$3_1 + 24 >> 2] = HEAP32[$3_1 + 64 >> 2];
    HEAP32[$3_1 + 28 >> 2] = $1_1;
    HEAP16[$3_1 + 12 >> 1] = HEAPU8[$3_1 + 77 | 0] | HEAPU8[$3_1 + 78 | 0] << 8;
    HEAP8[$3_1 + 14 | 0] = HEAPU8[$3_1 + 79 | 0];
    $4_1 = HEAPF32[$3_1 + 40 >> 2];
    $12_1 = HEAPF32[$3_1 + 52 >> 2];
    $13_1 = HEAPF32[$3_1 + 48 >> 2];
    $14_1 = HEAPF32[$3_1 + 44 >> 2];
    $9_1 = HEAP32[$3_1 + 36 >> 2];
    $10_1 = HEAPU8[$3_1 + 72 | 0];
    $15_1 = HEAPU8[$3_1 + 73 | 0];
    $19_1 = HEAPU16[$3_1 + 74 >> 1];
    $20_1 = HEAPU8[$6_1 + 97 | 0];
    $16_1 = HEAPU8[$6_1 + 81 | 0];
    $1_1 = $29($6_1, 8);
    block2 : {
     if (($7_1 | 0) != 29) {
      break block2
     }
     if ($16_1 >>> 0 < 2) {
      break block2
     }
     $9_1 = (Math_imul($9_1, 9) | 0) / 5 | 0;
    }
    $7_1 = HEAPU8[$6_1 + 82 | 0];
    if ($7_1 & $10_1) {
     break block1
    }
    $5_1 = $5_1 + Math_imul($2_1 ^ 1, 108) | 0;
    if (HEAPU16[$5_1 + 68 >> 1]) {
     break block1
    }
    $2_1 = HEAPU8[$5_1 + 95 | 0];
    block3 : {
     if ($2_1 >>> 0 > 22) {
      break block3
     }
     if (1 << $2_1 & 6316032) {
      break block1
     }
     if (($2_1 | 0) != 12) {
      break block3
     }
     if (HEAPU8[$5_1 + 104 | 0]) {
      break block1
     }
     if (HEAPU8[$5_1 + 84 | 0] > 3) {
      break block1
     }
    }
    if (($15_1 | 0) == 3) {
     if (!(HEAPF32[$5_1 + 12 >> 2] >= Math_fround(295.5))) {
      break block1
     }
     if (!(HEAPF32[$5_1 + 20 >> 2] >= Math_fround(0.0))) {
      break block1
     }
     if (($2_1 | 0) == 5) {
      break block1
     }
    }
    $4_1 = ($11_1 | 0) != 3 ? $4_1 : $16_1 ? ($20_1 & 1 ? $4_1 : Math_fround($4_1 * Math_fround(1.2999999523162842))) : $4_1;
    $17_1 = $1_1 ? ($8_1 & 1 ? $4_1 : Math_fround($4_1 * Math_fround(1.2200000286102295))) : $4_1;
    $4_1 = Math_fround(Math_fround(HEAPF32[$5_1 + 8 >> 2] - HEAPF32[$6_1 + 8 >> 2]) * Math_fround(HEAP8[$6_1 + 80 | 0]));
    if ($17_1 < Math_fround($4_1 + Math_fround(-20.0))) {
     break block1
    }
    if (Math_fround(-$14_1) > Math_fround($4_1 + Math_fround(20.0))) {
     break block1
    }
    $21_1 = $45($5_1);
    $18_1 = HEAPF32[$5_1 + 12 >> 2];
    $4_1 = HEAPF32[$6_1 + 12 >> 2];
    if ($18_1 < Math_fround($4_1 - $13_1)) {
     break block1
    }
    if (Math_fround($4_1 - $12_1) < Math_fround($18_1 - $21_1)) {
     break block1
    }
    $2_1 = HEAP32[$3_1 + 20 >> 2];
    $1_1 = HEAP32[$3_1 + 16 >> 2];
    HEAP32[$0_1 + 20 >> 2] = $1_1;
    HEAP32[$0_1 + 24 >> 2] = $2_1;
    $2_1 = HEAP32[$3_1 + 28 >> 2];
    $1_1 = HEAP32[$3_1 + 24 >> 2];
    HEAP32[$0_1 + 28 >> 2] = $1_1;
    HEAP32[$0_1 + 32 >> 2] = $2_1;
    $1_1 = HEAPU16[$3_1 + 12 >> 1];
    HEAP8[$0_1 + 41 | 0] = $1_1;
    HEAP8[$0_1 + 42 | 0] = $1_1 >>> 8;
    HEAP8[$0_1 + 43 | 0] = HEAPU8[$3_1 + 14 | 0];
    HEAP8[$0_1 + 40 | 0] = $8_1;
    HEAP16[$0_1 + 38 >> 1] = $19_1;
    HEAP8[$0_1 + 37 | 0] = $15_1;
    HEAP8[$0_1 + 36 | 0] = $10_1;
    HEAPF32[$0_1 + 16 >> 2] = $12_1;
    HEAPF32[$0_1 + 12 >> 2] = $13_1;
    HEAPF32[$0_1 + 8 >> 2] = $14_1;
    HEAPF32[$0_1 + 4 >> 2] = $17_1;
    HEAP32[$0_1 >> 2] = $9_1;
    HEAP8[$6_1 + 82 | 0] = $7_1 | $10_1;
    break block;
   }
   HEAP8[$0_1 + 40 | 0] = 2;
  }
  global$0 = $3_1 + 80 | 0;
 }
 
 function $44($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = Math_fround(0), $11_1 = Math_fround(0), $12_1 = Math_fround(0), $13_1 = 0, $14_1 = Math_fround(0), $15_1 = Math_fround(0), $16_1 = Math_fround(0), $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = 0, $21_1 = 0;
  $6_1 = global$0 - 128 | 0;
  global$0 = $6_1;
  $11($6_1 + 12 | 0, $1_1);
  $20_1 = 2;
  block4 : {
   block18 : {
    block28 : {
     block31 : {
      block29 : {
       block16 : {
        block15 : {
         block12 : {
          block11 : {
           block10 : {
            block27 : {
             block20 : {
              block17 : {
               block14 : {
                block13 : {
                 block2 : {
                  switch (($2_1 & 255) - 7 | 0) {
                  case 1:
                   $14_1 = Math_fround(HEAPF32[$6_1 + 40 >> 2] * Math_fround(1.0499999523162842));
                   $11_1 = Math_fround(6.0);
                   $12_1 = Math_fround(74.0);
                   $16_1 = Math_fround(26.0);
                   $10_1 = Math_fround(5.599999904632568);
                   $5_1 = 13;
                   $8_1 = 23;
                   $13_1 = 15;
                   $18_1 = 1;
                   $9_1 = HEAP32[$6_1 + 36 >> 2];
                   $2_1 = 8;
                   break block13;
                  case 3:
                   $11($6_1 + 76 | 0, $1_1);
                   if (HEAPU8[$6_1 + 125 | 0]) {
                    break block4
                   }
                   $4_1 = 1;
                   $1_1 = $1_1 & 255;
                   if (($1_1 | 0) == 1) {
                    break block14
                   }
                   if (($1_1 | 0) == 8) {
                    break block4
                   }
                   if (($1_1 | 0) == 13) {
                    break block4
                   }
                   $2_1 = $6_1 + 70 | 0;
                   $5_1 = $1_1 << 1;
                   HEAP16[$2_1 + 4 >> 1] = HEAPU16[$5_1 + 1054496 >> 1];
                   HEAP16[$2_1 + 2 >> 1] = HEAPU16[$5_1 + 1054460 >> 1];
                   HEAP16[$2_1 >> 1] = HEAPU16[$5_1 + 1054424 >> 1];
                   $2_1 = HEAPU16[$6_1 + 72 >> 1];
                   if ($2_1 >>> 0 > ($3_1 & 65535) >>> 0) {
                    break block4
                   }
                   $5_1 = HEAPU16[$6_1 + 74 >> 1];
                   if (!$5_1) {
                    break block15
                   }
                   $4_1 = HEAPU16[$6_1 + 70 >> 1];
                   if (!$4_1) {
                    break block16
                   }
                   $9_1 = HEAP32[$6_1 + 120 >> 2];
                   $7_1 = ($9_1 | 0) / ($4_1 | 0) | 0;
                   $17_1 = $4_1 - 1 | 0;
                   $8_1 = $17_1 & 65535;
                   $13_1 = (($3_1 - $2_1 & 65535) >>> 0) / ($5_1 >>> 0) | 0;
                   $4_1 = $8_1 >>> 0 <= $13_1 >>> 0;
                   $9_1 = $4_1 ? $9_1 - Math_imul($7_1, $17_1) | 0 : $7_1;
                   $7_1 = $8_1 >>> 0 < $13_1 >>> 0 ? $8_1 : $13_1;
                   $17_1 = 1 << ($7_1 & 7);
                   $15_1 = $4_1 ? Math_fround(-8.199999809265137) : Math_fround(0.0);
                   $10_1 = $4_1 ? Math_fround(9.600000381469727) : Math_fround(2.4000000953674316);
                   $11_1 = $1_1 ? Math_fround(20.0) : Math_fround(70.0);
                   $12_1 = Math_fround(92.0);
                   $8_1 = 26;
                   $13_1 = 16;
                   $2_1 = $2_1 + Math_imul($7_1, $5_1) | 0;
                   $5_1 = ($5_1 + $2_1 | 0) - 2 | 0;
                   break block17;
                  case 8:
                   $14_1 = Math_fround(HEAPF32[$6_1 + 32 >> 2] * Math_fround(1.0800000429153442));
                   $13_1 = 10;
                   $9_1 = (HEAP32[$6_1 + 28 >> 2] << 3) / 10 | 0;
                   $11_1 = Math_fround(6.0);
                   $12_1 = Math_fround(24.0);
                   $10_1 = Math_fround(2.799999952316284);
                   $2_1 = 5;
                   $5_1 = 8;
                   $8_1 = 15;
                   $1_1 = 1;
                   $17_1 = 1;
                   break block18;
                  case 9:
                   $14_1 = Math_fround(HEAPF32[$6_1 + 40 >> 2] * Math_fround(1.0499999523162842));
                   $9_1 = (Math_imul(HEAP32[$6_1 + 36 >> 2], 85) | 0) / 100 | 0;
                   $11_1 = Math_fround(6.0);
                   $12_1 = Math_fround(22.0);
                   $10_1 = Math_fround(3.4000000953674316);
                   $15_1 = Math_fround(-5.0);
                   $2_1 = 9;
                   $5_1 = 13;
                   $8_1 = 23;
                   $13_1 = 15;
                   $18_1 = 1;
                   $4_1 = 1;
                   $1_1 = 1;
                   $17_1 = 1;
                   break block18;
                  case 10:
                   $14_1 = Math_fround(HEAPF32[$6_1 + 32 >> 2] * Math_fround(.949999988079071));
                   $13_1 = 10;
                   $9_1 = (Math_imul(HEAP32[$6_1 + 28 >> 2], 9) | 0) / 10 | 0;
                   $11_1 = Math_fround(6.0);
                   $12_1 = Math_fround(48.0);
                   $16_1 = Math_fround(-12.0);
                   $10_1 = Math_fround(2.799999952316284);
                   $2_1 = 4;
                   $5_1 = 18;
                   $8_1 = 17;
                   $17_1 = 1;
                   $1_1 = 2;
                   break block18;
                  case 11:
                   $14_1 = Math_fround(HEAPF32[$6_1 + 40 >> 2] * Math_fround(.9200000166893005));
                   $9_1 = (Math_imul(HEAP32[$6_1 + 36 >> 2], 85) | 0) / 100 | 0;
                   $11_1 = Math_fround(6.0);
                   $12_1 = Math_fround(48.0);
                   $16_1 = Math_fround(-18.0);
                   $10_1 = Math_fround(4.599999904632568);
                   $2_1 = 7;
                   $5_1 = 18;
                   $8_1 = 23;
                   $13_1 = 15;
                   $1_1 = 2;
                   $18_1 = 1;
                   $17_1 = 1;
                   break block18;
                  case 12:
                   $11($6_1 + 76 | 0, $1_1);
                   $9_1 = 122;
                   $14_1 = Math_fround(54.0);
                   $11_1 = Math_fround(16.0);
                   $12_1 = Math_fround(100.0);
                   $16_1 = Math_fround(14.0);
                   $10_1 = Math_fround(3.200000047683716);
                   $15_1 = Math_fround(-9.199999809265137);
                   $2_1 = 4;
                   $8_1 = 23;
                   $13_1 = 15;
                   $18_1 = 1;
                   $4_1 = 1;
                   $17_1 = 1;
                   $5_1 = 15;
                   block26 : {
                    block25 : {
                     block24 : {
                      switch (($1_1 & 255) - 1 | 0) {
                      case 0:
                       $9_1 = 128;
                       $14_1 = Math_fround(56.0);
                       $11_1 = Math_fround(6.0);
                       $12_1 = Math_fround(74.0);
                       $16_1 = Math_fround(26.0);
                       $10_1 = Math_fround(8.0);
                       $15_1 = Math_fround(-5.599999904632568);
                       $2_1 = 11;
                       $5_1 = 20;
                       $13_1 = 16;
                       $1_1 = 0;
                       break block25;
                      case 2:
                       $14_1 = Math_fround(66.0);
                       $11_1 = Math_fround(58.0);
                       $12_1 = Math_fround(92.0);
                       $8_1 = 18;
                       $1_1 = 0;
                       $2_1 = $3_1 & 65535;
                       if ($2_1 >>> 0 >= 10) {
                        break block26
                       }
                       $9_1 = 32;
                       $10_1 = Math_fround(1.2000000476837158);
                       $15_1 = Math_fround(0.0);
                       $2_1 = 5;
                       $5_1 = 8;
                       $4_1 = 0;
                       break block27;
                      case 5:
                       $9_1 = 108;
                       $14_1 = Math_fround(38.0);
                       $11_1 = Math_fround(24.0);
                       $12_1 = Math_fround(40.0);
                       $16_1 = Math_fround(-14.0);
                       $10_1 = Math_fround(4.400000095367432);
                       $15_1 = Math_fround(-5.400000095367432);
                       $5_1 = 40;
                       $1_1 = 2;
                       $2_1 = 15;
                       break block18;
                      case 7:
                       $9_1 = 116;
                       $11_1 = Math_fround(98.0);
                       $12_1 = Math_fround(24.0);
                       $16_1 = Math_fround(0.0);
                       $10_1 = Math_fround(3.0);
                       $15_1 = Math_fround(-8.0);
                       $2_1 = 18;
                       $5_1 = 22;
                       $1_1 = 1;
                       $14_1 = Math_fround(98.0);
                       break block18;
                      case 1:
                       break block20;
                      case 10:
                       break block24;
                      case 3:
                      case 4:
                      case 6:
                      case 8:
                      case 9:
                      case 11:
                      case 12:
                      case 13:
                      case 14:
                      case 15:
                      case 16:
                       break block4;
                      default:
                       break block18;
                      };
                     }
                     $9_1 = 112;
                     $14_1 = Math_fround(46.0);
                     $11_1 = Math_fround(18.0);
                     $12_1 = Math_fround(56.0);
                     $16_1 = Math_fround(-12.0);
                     $10_1 = Math_fround(4.599999904632568);
                     $15_1 = Math_fround(-6.0);
                     $2_1 = 16;
                     $5_1 = 33;
                     $1_1 = 2;
                    }
                    $4_1 = 1;
                    break block27;
                   }
                   $4_1 = $2_1 >>> 0 > 15;
                   $9_1 = $4_1 ? 48 : 32;
                   $10_1 = $4_1 ? Math_fround(6.400000095367432) : Math_fround(1.2000000476837158);
                   $15_1 = $4_1 ? Math_fround(-6.800000190734863) : Math_fround(0.0);
                   $2_1 = $4_1 ? 17 : 11;
                   $5_1 = $4_1 ? 21 : 14;
                   $17_1 = $4_1 ? 4 : 2;
                   break block18;
                  case 0:
                   $14_1 = Math_fround(HEAPF32[$6_1 + 32 >> 2] * Math_fround(1.0499999523162842));
                   $11_1 = Math_fround(6.0);
                   $12_1 = Math_fround(66.0);
                   $16_1 = Math_fround(34.0);
                   $10_1 = Math_fround(2.799999952316284);
                   $2_1 = 4;
                   $5_1 = 8;
                   $8_1 = 15;
                   $13_1 = 10;
                   $17_1 = 1;
                   $9_1 = HEAP32[$6_1 + 28 >> 2];
                   break block28;
                  case 18:
                   break block10;
                  case 19:
                   break block11;
                  case 20:
                  case 21:
                  case 22:
                   break block12;
                  case 2:
                   break block2;
                  default:
                   break block4;
                  };
                 }
                 if (($1_1 & 255) == 13) {
                  break block29
                 }
                 if (HEAPU8[$6_1 + 60 | 0]) {
                  break block4
                 }
                 $13_1 = 15;
                 $1_1 = HEAP32[$6_1 + 44 >> 2];
                 if (($3_1 & 65535) >>> 0 >= 15) {
                  $14_1 = Math_fround(Math_fround(HEAPF32[$6_1 + 48 >> 2] * Math_fround(1.0499999523162842)) + Math_fround(8.0));
                  $18_1 = 1;
                  $17_1 = 2;
                  $9_1 = ($1_1 + 1 | 0) / 2 | 0;
                  $11_1 = Math_fround(6.0);
                  $12_1 = Math_fround(74.0);
                  $16_1 = Math_fround(26.0);
                  $10_1 = Math_fround(7.0);
                  $15_1 = Math_fround(-6.0);
                  $2_1 = 16;
                  $5_1 = 21;
                  $8_1 = 23;
                  $4_1 = 1;
                  break block28;
                 }
                 $14_1 = Math_fround(HEAPF32[$6_1 + 48 >> 2] * Math_fround(1.0499999523162842));
                 $9_1 = ($1_1 | 0) / 2 | 0;
                 $11_1 = Math_fround(6.0);
                 $12_1 = Math_fround(74.0);
                 $16_1 = Math_fround(26.0);
                 $10_1 = Math_fround(3.5999999046325684);
                 $5_1 = 13;
                 $8_1 = 20;
                 $18_1 = 1;
                 $2_1 = 9;
                }
                $1_1 = 0;
                $17_1 = 1;
                break block18;
               }
               $9_1 = HEAP32[$6_1 + 120 >> 2] / 2 | 0;
               $11_1 = Math_fround(6.0);
               $12_1 = Math_fround(86.0);
               $10_1 = Math_fround(6.599999904632568);
               $15_1 = Math_fround(-8.399999618530273);
               $2_1 = 12;
               $8_1 = 23;
               $13_1 = 18;
               $17_1 = 1;
               $5_1 = 16;
              }
              $14_1 = Math_fround(92.0);
              $1_1 = 0;
              $7_1 = 1;
              $18_1 = 1;
              break block18;
             }
             $9_1 = 78;
             $11_1 = Math_fround(6.0);
             $12_1 = Math_fround(74.0);
             $16_1 = Math_fround(26.0);
             $10_1 = Math_fround(4.0);
             $15_1 = Math_fround(0.0);
             $2_1 = 18;
             $5_1 = 22;
             $8_1 = 24;
             $14_1 = HEAPF32[$6_1 + 104 >> 2];
             $1_1 = 0;
             $4_1 = 0;
            }
            break block18;
           }
           $5_1 = global$0 - 16 | 0;
           global$0 = $5_1;
           $38($5_1 + 10 | 0, $1_1);
           $2_1 = $6_1 + 76 | 0;
           block30 : {
            if (!HEAPU8[$5_1 + 10 | 0]) {
             $4_1 = 2;
             if (($3_1 & 65535) >>> 0 < 12) {
              break block30
             }
             $4_1 = HEAPU16[$5_1 + 14 >> 1];
             if ($4_1) {
              $8_1 = HEAPU16[$5_1 + 12 >> 1];
              HEAP8[$2_1 + 37 | 0] = 0;
              HEAP32[$2_1 + 32 >> 2] = 1048604;
              HEAP32[$2_1 + 12 >> 2] = 1123024896;
              HEAP32[$2_1 + 16 >> 2] = -1054867456;
              HEAP32[$2_1 + 4 >> 2] = 1120403456;
              HEAP32[$2_1 + 8 >> 2] = 1114636288;
              HEAP8[$2_1 + 39 | 0] = HEAPU8[1052467];
              $9_1 = $8_1 - 1 & 65535;
              $13_1 = (($3_1 - 12 & 65535) >>> 0) / ($4_1 >>> 0) | 0;
              $7_1 = $9_1 >>> 0 <= $13_1 >>> 0;
              HEAP8[$2_1 + 38 | 0] = $7_1;
              HEAPF32[$2_1 + 24 >> 2] = $7_1 ? Math_fround(-9.0) : Math_fround(0.0);
              HEAPF32[$2_1 + 20 >> 2] = $7_1 ? Math_fround(10.0) : Math_fround(.800000011920929);
              HEAP32[$2_1 >> 2] = HEAPU32[(($1_1 & 255) << 2) + 1054568 >> 2] / ($8_1 + 1 >>> 0) << $7_1;
              $1_1 = $9_1 >>> 0 < $13_1 >>> 0 ? $9_1 : $13_1;
              HEAP8[$2_1 + 36 | 0] = 1 << ($1_1 & 7);
              $1_1 = Math_imul($1_1, $4_1) + 12 | 0;
              HEAP16[$2_1 + 28 >> 1] = $1_1;
              HEAP16[$2_1 + 30 >> 1] = ($1_1 + $4_1 | 0) - 2;
              $4_1 = 1;
              break block30;
             }
             $126(1052504);
             wasm2js_trap();
            }
            $4_1 = 2;
           }
           HEAP8[$2_1 + 40 | 0] = $4_1;
           global$0 = $5_1 + 16 | 0;
           break block31;
          }
          $2_1 = $6_1 + 76 | 0;
          $7_1 = global$0 - 16 | 0;
          global$0 = $7_1;
          $9_1 = $37($1_1);
          $28($7_1 + 4 | 0, $1_1);
          $5_1 = 2;
          $13_1 = 23;
          $17_1 = 52;
          $4_1 = 9;
          $10_1 = Math_fround(-6.400000095367432);
          $11_1 = Math_fround(4.0);
          $12_1 = Math_fround(-16.0);
          $14_1 = Math_fround(46.0);
          $15_1 = Math_fround(30.0);
          $16_1 = Math_fround(34.0);
          $18_1 = 1;
          $8_1 = 1;
          block34 : {
           block32 : {
            block35 : {
             switch (HEAPU16[$7_1 + 4 >> 1] - 1 | 0) {
             case 1:
              if (($3_1 & 65535) >>> 0 < 8) {
               break block34
              }
              $1_1 = (($3_1 - 8 & 65535) >>> 0) / 6 | 0;
              $4_1 = HEAPU16[$7_1 + 6 >> 1];
              if ($1_1 >>> 0 >= $4_1 >>> 0) {
               break block34
              }
              $8_1 = ($1_1 | 0) == ($4_1 - 1 & 65535);
              $10_1 = $8_1 ? Math_fround(-6.0) : Math_fround(0.0);
              $11_1 = $8_1 ? Math_fround(5.400000095367432) : Math_fround(1.0);
              $9_1 = ($9_1 >>> 0) / ($4_1 >>> 0) | 0;
              $18_1 = 1 << ($1_1 & 7);
              $1_1 = Math_imul($1_1, 6);
              $17_1 = $1_1 + 12 | 0;
              $4_1 = $1_1 + 8 | 0;
              $5_1 = 0;
              $13_1 = 18;
              $12_1 = Math_fround(-34.0);
              $14_1 = Math_fround(72.0);
              $15_1 = Math_fround(50.0);
              $16_1 = Math_fround(58.0);
              break block32;
             case 0:
              break block32;
             case 2:
              break block34;
             default:
              break block35;
             };
            }
            $16_1 = ($1_1 & 255) == 3 ? Math_fround(54.0) : Math_fround(44.0);
            $4_1 = 8;
            $10_1 = Math_fround(-5.400000095367432);
            $11_1 = Math_fround(5.0);
            $12_1 = Math_fround(-14.0);
            $14_1 = Math_fround(52.0);
            $15_1 = Math_fround(14.0);
           }
           HEAP8[$2_1 + 39 | 0] = 1;
           HEAP8[$2_1 + 38 | 0] = $8_1;
           HEAP8[$2_1 + 37 | 0] = $5_1;
           HEAP8[$2_1 + 36 | 0] = $18_1;
           HEAP16[$2_1 + 34 >> 1] = 15;
           HEAP16[$2_1 + 32 >> 1] = $13_1;
           HEAP16[$2_1 + 30 >> 1] = $17_1;
           HEAP16[$2_1 + 28 >> 1] = $4_1;
           HEAPF32[$2_1 + 24 >> 2] = $10_1;
           HEAPF32[$2_1 + 20 >> 2] = $11_1;
           HEAPF32[$2_1 + 16 >> 2] = $12_1;
           HEAPF32[$2_1 + 12 >> 2] = $14_1;
           HEAPF32[$2_1 + 8 >> 2] = $15_1;
           HEAPF32[$2_1 + 4 >> 2] = $16_1;
           HEAP32[$2_1 >> 2] = $9_1;
           $5_1 = 0;
          }
          HEAP8[$2_1 + 40 | 0] = $5_1;
          global$0 = $7_1 + 16 | 0;
          break block31;
         }
         $7_1 = $6_1 + 76 | 0;
         $9_1 = global$0 - 16 | 0;
         global$0 = $9_1;
         block50 : {
          block48 : {
           block47 : {
            block49 : {
             block54 : {
              block52 : {
               block53 : {
                block51 : {
                 block44 : {
                  block46 : {
                   block45 : {
                    block41 : {
                     block37 : {
                      block42 : {
                       block40 : {
                        block39 : {
                         block38 : {
                          block36 : {
                           $19_1 = $2_1 & 255;
                           if (($19_1 | 0) != 29) {
                            $21_1 = $9_1 + 8 | 0;
                            $35($21_1, $1_1);
                            $5_1 = 2;
                            $17_1 = 15;
                            $18_1 = 23;
                            $4_1 = 33;
                            $1_1 = 14;
                            $10_1 = Math_fround(-6.199999809265137);
                            $11_1 = Math_fround(4.599999904632568);
                            $12_1 = Math_fround(-12.0);
                            $8_1 = 116;
                            $14_1 = Math_fround(46.0);
                            $15_1 = Math_fround(18.0);
                            $16_1 = Math_fround(58.0);
                            $13_1 = 1;
                            $2_1 = 1;
                            $19_1 = (($19_1 | 0) == 28 ? 4 : 0) + $21_1 | 0;
                            $19_1 = HEAPU16[$19_1 >> 1] | HEAPU16[$19_1 + 2 >> 1] << 16;
                            switch (($19_1 & 255) - 1 | 0) {
                            case 0:
                             break block36;
                            case 1:
                             break block37;
                            case 2:
                             break block38;
                            case 3:
                             break block39;
                            case 4:
                             break block40;
                            case 5:
                            case 6:
                             break block41;
                            case 7:
                             break block42;
                            default:
                             break block48;
                            };
                           }
                           $12($9_1 + 2 | 0, $1_1);
                           switch (HEAPU16[$9_1 + 2 >> 1]) {
                           case 0:
                            break block44;
                           case 3:
                            break block46;
                           default:
                            break block45;
                           };
                          }
                          $17_1 = 16;
                          $4_1 = 26;
                          $1_1 = 9;
                          $10_1 = Math_fround(-6.0);
                          $11_1 = Math_fround(8.0);
                          $12_1 = Math_fround(26.0);
                          $8_1 = 122;
                          $14_1 = Math_fround(54.0);
                          $15_1 = Math_fround(6.0);
                          $16_1 = Math_fround(74.0);
                          break block47;
                         }
                         $4_1 = 17;
                         $1_1 = 13;
                         $10_1 = Math_fround(-5.599999904632568);
                         $11_1 = Math_fround(8.600000381469727);
                         $12_1 = Math_fround(0.0);
                         $8_1 = 98;
                         $15_1 = Math_fround(108.0);
                         $16_1 = Math_fround(104.0);
                         $14_1 = Math_fround(108.0);
                         break block47;
                        }
                        $4_1 = 28;
                        $1_1 = 24;
                        $10_1 = Math_fround(-6.800000190734863);
                        $12_1 = Math_fround(10.0);
                        $8_1 = 122;
                        $14_1 = Math_fround(72.0);
                        $15_1 = Math_fround(6.0);
                        $16_1 = Math_fround(88.0);
                        $11_1 = Math_fround(6.0);
                        break block47;
                       }
                       $4_1 = 34;
                       $10_1 = Math_fround(-9.0);
                       $11_1 = Math_fround(2.4000000953674316);
                       $12_1 = Math_fround(0.0);
                       $8_1 = 112;
                       $15_1 = Math_fround(42.0);
                       $16_1 = Math_fround(100.0);
                       $14_1 = Math_fround(42.0);
                       $1_1 = 28;
                       break block47;
                      }
                      $1_1 = $19_1 & 256;
                      $5_1 = $1_1 ? 1 : 2;
                      $12_1 = $1_1 ? Math_fround(0.0) : Math_fround(22.0);
                      $16_1 = $1_1 ? Math_fround(24.0) : Math_fround(96.0);
                      $1_1 = 12;
                      $10_1 = Math_fround(-5.599999904632568);
                      $11_1 = Math_fround(4.0);
                      $8_1 = 104;
                      $14_1 = Math_fround(134.0);
                      $15_1 = Math_fround(6.0);
                      $4_1 = 16;
                      break block48;
                     }
                     if (($3_1 & 65535) >>> 0 < 8) {
                      break block49
                     }
                     $5_1 = $19_1 >>> 16 | 0;
                     if ($5_1) {
                      $1_1 = $5_1 - 1 & 65535;
                      $4_1 = (($3_1 - 8 & 65535) >>> 0) / 7 | 0;
                      $2_1 = $1_1 >>> 0 <= $4_1 >>> 0;
                      $10_1 = $2_1 ? Math_fround(-6.199999809265137) : Math_fround(0.0);
                      $11_1 = $2_1 ? Math_fround(6.400000095367432) : Math_fround(1.600000023841858);
                      $8_1 = $1_1 >>> 0 < $4_1 >>> 0 ? $1_1 : $4_1;
                      $4_1 = Math_imul($8_1, 7);
                      $1_1 = $4_1 + 8 | 0;
                      $4_1 = $4_1 + 12 | 0;
                      $13_1 = 1 << ($8_1 & 7);
                      $8_1 = 152 / ($5_1 >>> 0) | 0;
                      $18_1 = 20;
                      $12_1 = Math_fround(14.0);
                      $14_1 = Math_fround(76.0);
                      $15_1 = Math_fround(6.0);
                      $16_1 = Math_fround(86.0);
                      $5_1 = 0;
                      break block48;
                     }
                     $126(1052520);
                     wasm2js_trap();
                    }
                    HEAP8[$7_1 + 40 | 0] = 2;
                    break block50;
                   }
                   HEAP8[$7_1 + 40 | 0] = 2;
                   break block50;
                  }
                  if (($3_1 & 65535) >>> 0 <= 11) {
                   break block51
                  }
                  $5_1 = HEAPU16[$9_1 + 4 >> 1];
                  $2_1 = 17;
                  $4_1 = 22;
                  $1_1 = 5;
                  break block52;
                 }
                 if (($3_1 & 65535) >>> 0 >= 12) {
                  break block53
                 }
                }
                HEAP8[$7_1 + 40 | 0] = 2;
                break block50;
               }
               $2_1 = HEAPU16[$9_1 + 6 >> 1];
               if (!$2_1) {
                break block54
               }
               $5_1 = HEAPU16[$9_1 + 4 >> 1];
               $4_1 = 16;
               $1_1 = $2_1 - 2 | 0;
              }
              HEAP8[$7_1 + 39 | 0] = 1;
              HEAP8[$7_1 + 40 | 0] = 1;
              HEAP8[$7_1 + 37 | 0] = 0;
              HEAP16[$7_1 + 34 >> 1] = $4_1;
              HEAP16[$7_1 + 32 >> 1] = 28;
              HEAP32[$7_1 + 12 >> 2] = 1121714176;
              HEAP32[$7_1 + 16 >> 2] = -1054867456;
              HEAP32[$7_1 + 4 >> 2] = 1119354880;
              HEAP32[$7_1 + 8 >> 2] = 1113587712;
              $8_1 = $5_1 - 1 & 65535;
              $13_1 = (($3_1 - 12 & 65535) >>> 0) / ($2_1 >>> 0) | 0;
              $4_1 = $8_1 >>> 0 <= $13_1 >>> 0;
              HEAP8[$7_1 + 38 | 0] = $4_1;
              HEAPF32[$7_1 + 24 >> 2] = $4_1 ? Math_fround(-8.600000381469727) : Math_fround(0.0);
              HEAPF32[$7_1 + 20 >> 2] = $4_1 ? Math_fround(9.0) : Math_fround(1.0);
              HEAP32[$7_1 >> 2] = ((($2_1 | 0) == 17 ? 268 : 308) >>> 0) / (($5_1 & 65535) + 1 >>> 0) << $4_1;
              $5_1 = $8_1 >>> 0 < $13_1 >>> 0 ? $8_1 : $13_1;
              HEAP8[$7_1 + 36 | 0] = 1 << ($5_1 & 7);
              $2_1 = Math_imul($2_1, $5_1) + 12 | 0;
              HEAP16[$7_1 + 28 >> 1] = $2_1;
              HEAP16[$7_1 + 30 >> 1] = $1_1 + $2_1;
              break block50;
             }
             $126(1052536);
             wasm2js_trap();
            }
            HEAP8[$7_1 + 40 | 0] = 2;
            break block50;
           }
           $5_1 = 0;
          }
          HEAP8[$7_1 + 39 | 0] = 1;
          HEAP8[$7_1 + 40 | 0] = 0;
          HEAP8[$7_1 + 38 | 0] = $2_1;
          HEAP8[$7_1 + 37 | 0] = $5_1;
          HEAP8[$7_1 + 36 | 0] = $13_1;
          HEAP16[$7_1 + 34 >> 1] = $17_1;
          HEAP16[$7_1 + 32 >> 1] = $18_1;
          HEAP16[$7_1 + 30 >> 1] = $4_1;
          HEAP16[$7_1 + 28 >> 1] = $1_1;
          HEAPF32[$7_1 + 24 >> 2] = $10_1;
          HEAPF32[$7_1 + 20 >> 2] = $11_1;
          HEAPF32[$7_1 + 16 >> 2] = $12_1;
          HEAPF32[$7_1 + 12 >> 2] = $16_1;
          HEAPF32[$7_1 + 8 >> 2] = $15_1;
          HEAPF32[$7_1 + 4 >> 2] = $14_1;
          HEAP32[$7_1 >> 2] = $8_1;
         }
         global$0 = $9_1 + 16 | 0;
         break block31;
        }
        $126(1052472);
        wasm2js_trap();
       }
       $126(1052488);
       wasm2js_trap();
      }
      $12_1 = Math_fround(74.0);
      $10_1 = Math_fround(6.0);
      $15_1 = Math_fround(-8.600000381469727);
      $2_1 = 14;
      $5_1 = 18;
      $8_1 = 23;
      $13_1 = 15;
      $1_1 = 3;
      $18_1 = 1;
      $14_1 = HEAPF32[$6_1 + 48 >> 2];
      $9_1 = HEAP32[$6_1 + 44 >> 2];
      $4_1 = 1;
      $17_1 = 1;
      $11_1 = Math_fround(6.0);
      break block18;
     }
     $7_1 = HEAPU8[$6_1 + 116 | 0];
     if (($7_1 | 0) == 2) {
      break block4
     }
     HEAP16[$6_1 + 66 >> 1] = HEAPU8[$6_1 + 117 | 0] | HEAPU8[$6_1 + 118 | 0] << 8;
     HEAP8[$6_1 + 68 | 0] = HEAPU8[$6_1 + 119 | 0];
     $18_1 = HEAPU8[$6_1 + 115 | 0];
     $4_1 = HEAPU8[$6_1 + 114 | 0];
     $1_1 = HEAPU8[$6_1 + 113 | 0];
     $17_1 = HEAPU8[$6_1 + 112 | 0];
     $13_1 = HEAPU16[$6_1 + 110 >> 1];
     $8_1 = HEAPU16[$6_1 + 108 >> 1];
     $5_1 = HEAPU16[$6_1 + 106 >> 1];
     $2_1 = HEAPU16[$6_1 + 104 >> 1];
     $15_1 = HEAPF32[$6_1 + 100 >> 2];
     $10_1 = HEAPF32[$6_1 + 96 >> 2];
     $16_1 = HEAPF32[$6_1 + 92 >> 2];
     $12_1 = HEAPF32[$6_1 + 88 >> 2];
     $11_1 = HEAPF32[$6_1 + 84 >> 2];
     $14_1 = HEAPF32[$6_1 + 80 >> 2];
     $9_1 = HEAP32[$6_1 + 76 >> 2];
     break block18;
    }
    $1_1 = 0;
   }
   $3_1 = $3_1 & 65535;
   if ($3_1 >>> 0 < ($2_1 & 65535) >>> 0) {
    break block4
   }
   if ($3_1 >>> 0 > ($5_1 & 65535) >>> 0) {
    break block4
   }
   HEAP8[$0_1 + 39 | 0] = $18_1;
   HEAP8[$0_1 + 38 | 0] = $4_1;
   HEAP8[$0_1 + 37 | 0] = $1_1;
   HEAP8[$0_1 + 36 | 0] = $17_1;
   HEAP16[$0_1 + 34 >> 1] = $13_1;
   HEAP16[$0_1 + 32 >> 1] = $8_1;
   HEAP16[$0_1 + 30 >> 1] = $5_1;
   HEAP16[$0_1 + 28 >> 1] = $2_1;
   HEAPF32[$0_1 + 24 >> 2] = $15_1;
   HEAPF32[$0_1 + 20 >> 2] = $10_1;
   HEAPF32[$0_1 + 16 >> 2] = $16_1;
   HEAPF32[$0_1 + 12 >> 2] = $12_1;
   HEAPF32[$0_1 + 8 >> 2] = $11_1;
   HEAPF32[$0_1 + 4 >> 2] = $14_1;
   HEAP32[$0_1 >> 2] = $9_1;
   $1_1 = HEAPU16[$6_1 + 66 >> 1];
   HEAP8[$0_1 + 41 | 0] = $1_1;
   HEAP8[$0_1 + 42 | 0] = $1_1 >>> 8;
   HEAP8[$0_1 + 43 | 0] = HEAPU8[$6_1 + 68 | 0];
   $20_1 = $7_1;
  }
  HEAP8[$0_1 + 40 | 0] = $20_1;
  global$0 = $6_1 + 128 | 0;
 }
 
 function $45($0_1) {
  var $1_1 = Math_fround(0), $2_1 = 0;
  $1_1 = Math_fround(62.0);
  block : {
   if (!(HEAPF32[$0_1 + 12 >> 2] >= Math_fround(295.5))) {
    break block
   }
   if (!(HEAPF32[$0_1 + 20 >> 2] >= Math_fround(0.0))) {
    break block
   }
   $1_1 = Math_fround(76.0);
   block1 : {
    block2 : {
     block3 : {
      $2_1 = HEAPU8[$0_1 + 95 | 0];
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
    if (HEAPU8[$0_1 + 105 | 0] != 1) {
     break block
    }
   }
   $1_1 = Math_fround(50.0);
  }
  return $1_1;
 }
 
 function $46($0_1, $1_1) {
  var $2_1 = 0, $3_1 = Math_fround(0), $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = Math_fround(0), $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = Math_fround(0), $11_1 = 0, $12_1 = 0, $13_1 = 0;
  $5_1 = global$0 - 16 | 0;
  global$0 = $5_1;
  block2 : {
   block4 : {
    if ($1_1 >>> 0 <= 1) {
     $2_1 = Math_imul($1_1, 108) + $0_1 | 0;
     $9_1 = HEAPF32[$2_1 + 132 >> 2];
     $8_1 = HEAPF32[$2_1 + 140 >> 2];
     $10_1 = Math_fround($9_1 + $8_1);
     HEAPF32[$2_1 + 132 >> 2] = $10_1;
     $3_1 = HEAPF32[$2_1 + 136 >> 2];
     $7_1 = Math_fround($3_1 + HEAPF32[$2_1 + 128 >> 2]);
     HEAPF32[$2_1 + 128 >> 2] = $7_1;
     $2_1 = $2_1 + 120 | 0;
     block : {
      block1 : {
       if (!($10_1 < Math_fround(296.0))) {
        $6_1 = $9_1 >= Math_fround(295.5) & $8_1 >= Math_fround(0.0);
        HEAP32[$2_1 + 20 >> 2] = 0;
        HEAP32[$2_1 + 12 >> 2] = 1133772800;
        $4_1 = HEAPU8[$2_1 + 95 | 0];
        switch ($4_1 - 1 | 0) {
        case 0:
        case 3:
         break block;
        default:
         break block1;
        };
       }
       HEAPF32[$2_1 + 20 >> 2] = $8_1 + Math_fround(.6800000071525574);
       break block2;
      }
      $3_1 = Math_fround($3_1 * Math_fround(.8399999737739563));
      HEAPF32[$2_1 + 16 >> 2] = $3_1;
     }
     if ($6_1) {
      break block2
     }
     HEAP8[$2_1 + 102 | 0] = 0;
     block7 : {
      block3 : {
       block5 : {
        block6 : {
         switch ($4_1 - 12 | 0) {
         case 0:
          break block3;
         case 1:
         case 2:
         case 3:
         case 4:
          break block4;
         case 5:
         case 6:
          break block5;
         default:
          break block6;
         };
        }
        if (($4_1 | 0) == 3) {
         break block5
        }
        if (($4_1 | 0) == 26) {
         break block7
        }
        break block4;
       }
       HEAP16[$2_1 + 100 >> 1] = 0;
       HEAP8[$2_1 + 82 | 0] = 0;
       HEAP16[$2_1 + 62 >> 1] = 0;
       HEAP16[$2_1 + 64 >> 1] = 0;
       HEAP8[$2_1 + 95 | 0] = 0;
       HEAP8[$2_1 + 85 | 0] = 0;
       HEAP32[$2_1 + 44 >> 2] = HEAP32[$2_1 + 44 >> 2] + 1;
       $4_1 = 0;
       break block4;
      }
      HEAP16[$2_1 + 66 >> 1] = 24;
      HEAP8[$2_1 + 104 | 0] = 1;
      HEAPF32[$2_1 + 16 >> 2] = $3_1 * Math_fround(.5);
      $4_1 = 12;
      break block4;
     }
     $6_1 = HEAPU8[$2_1 + 96 | 0];
     $28($5_1, $6_1);
     $4_1 = HEAPU16[$5_1 >> 1];
     HEAP8[$2_1 + 82 | 0] = 255;
     HEAPF32[$2_1 + 16 >> 2] = $3_1 * Math_fround(.20000000298023224);
     HEAP16[$2_1 + 62 >> 1] = ($4_1 | 0) == 1 ? 51 : 57;
     $28($5_1, $6_1);
     block8 : {
      if (HEAPU16[$5_1 >> 1] != 1) {
       break block8
      }
      if (HEAPU8[$0_1 + 360 | 0] != 1) {
       break block8
      }
      $2_1 = HEAPU8[$0_1 + 368 | 0];
      HEAP8[$0_1 + 368 | 0] = $2_1 >>> 0 <= 9 ? 9 : $2_1;
      $16($0_1, 1050824, 4);
      HEAP32[$5_1 + 8 >> 2] = -1082130432;
      HEAP32[$5_1 + 12 >> 2] = 1065353216;
      $11_1 = $5_1 + 8 | 0;
      $4_1 = 0;
      while (1) {
       $3_1 = HEAPF32[($12_1 << 2) + $11_1 >> 2];
       $15($0_1, 4, Math_fround($7_1 + Math_fround($3_1 * Math_fround(34.0))), Math_fround(292.0), 16);
       $13_1 = ($37($6_1) << 1 >>> 0) / 5 | 0;
       $2_1 = HEAP32[$0_1 + 8 >> 2];
       if (($2_1 | 0) == HEAP32[$0_1 >> 2]) {
        $36($0_1)
       }
       $12_1 = 1;
       HEAP32[$0_1 + 8 >> 2] = $2_1 + 1;
       $2_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($2_1, 40) | 0;
       HEAP8[$2_1 + 35 | 0] = 18;
       HEAP8[$2_1 + 36 | 0] = 1;
       HEAP8[$2_1 + 37 | 0] = 0;
       HEAP8[$2_1 + 38 | 0] = 0;
       HEAP8[$2_1 + 34 | 0] = $1_1;
       HEAP16[$2_1 + 32 >> 1] = 0;
       HEAP32[$2_1 + 28 >> 2] = 22;
       HEAP32[$2_1 + 24 >> 2] = $13_1;
       HEAP32[$2_1 + 20 >> 2] = 1104150528;
       HEAP32[$2_1 + 12 >> 2] = 0;
       HEAP32[$2_1 + 16 >> 2] = 1106247680;
       HEAPF32[$2_1 + 8 >> 2] = $3_1 * Math_fround(7.400000095367432);
       HEAP32[$2_1 + 4 >> 2] = 1133346816;
       HEAPF32[$2_1 >> 2] = $7_1 + Math_fround($3_1 * Math_fround(30.0));
       $2_1 = $4_1 & 1;
       $4_1 = 1;
       if (!$2_1) {
        continue
       }
       break;
      };
     }
     $16($0_1, 1051396, 4);
     break block2;
    }
    $111($1_1, 2, 1051380);
    wasm2js_trap();
   }
   $6_1 = HEAPU8[$2_1 + 104 | 0];
   block10 : {
    block9 : {
     if (HEAPU8[$2_1 + 96 | 0] != 6) {
      $15($0_1, 4, $7_1, Math_fround(292.0), 12);
      if ($6_1 & 1) {
       break block9
      }
      break block10;
     }
     $15($0_1, 4, $7_1, Math_fround(292.0), 12);
     if (($4_1 | 0) == 19) {
      break block9
     }
     if (!($6_1 & 1)) {
      break block10
     }
    }
    $2_1 = HEAPU8[$0_1 + 368 | 0];
    HEAP8[$0_1 + 368 | 0] = $2_1 >>> 0 <= 5 ? 5 : $2_1;
    $16($0_1, 1050824, 4);
    break block2;
   }
   $16($0_1, 1051396, 4);
  }
  $0_1 = Math_imul($1_1, 108) + $0_1 | 0;
  $3_1 = HEAPF32[$0_1 + 128 >> 2];
  $3_1 = $3_1 < Math_fround(44.0) ? Math_fround(44.0) : $3_1;
  HEAPF32[$0_1 + 128 >> 2] = $3_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $3_1;
  global$0 = $5_1 + 16 | 0;
 }
 
 function $47($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $2_1 = global$0 - 48 | 0;
  global$0 = $2_1;
  $1_1 = HEAPU16[$0_1 + 62 >> 1];
  $3_1 = HEAPU16[$0_1 + 64 >> 1];
  block : {
   if ($1_1 >>> 0 > $3_1 >>> 0) {
    break block
   }
   $5_1 = HEAPU8[$0_1 + 95 | 0];
   $0_1 = HEAPU8[$0_1 + 96 | 0];
   while (1) {
    $44($2_1 + 4 | 0, $0_1, $5_1, $1_1);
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
 
 function $48($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
  var $6_1 = 0, $7_1 = 0, $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = Math_fround(0), $16_1 = 0, $17_1 = 0, $18_1 = Math_fround(0), $19_1 = 0, $20_1 = 0, $21_1 = 0, $22_1 = 0;
  block3 : {
   block4 : {
    block1 : {
     block2 : {
      block : {
       if ($1_1 >>> 0 <= 1) {
        $6_1 = $0_1 + 120 | 0;
        $7_1 = $6_1 + Math_imul($1_1, 108) | 0;
        $10_1 = $39($7_1, HEAP32[$3_1 >> 2]);
        $6_1 = $6_1 + Math_imul($2_1, 108) | 0;
        $8_1 = HEAPF32[$6_1 + 8 >> 2];
        $14_1 = HEAPF32[$7_1 + 8 >> 2];
        $11_1 = HEAPU8[$3_1 + 37 | 0];
        $16_1 = HEAP32[$5_1 + 4 >> 2];
        switch ($16_1 + 1 | 0) {
        case 0:
         break block;
        case 1:
         break block1;
        default:
         break block2;
        };
       }
       $111($1_1, 2, 1051324);
       wasm2js_trap();
      }
      $9_1 = Math_fround($8_1 - $14_1);
      $13_1 = Math_fround(Math_abs($9_1)) > Math_fround(8.0) ? ($9_1 != $9_1 ? Math_fround(NaN) : (wasm2js_scratch_store_i32(2, (wasm2js_scratch_store_f32($9_1), wasm2js_scratch_load_i32(2)) & -2147483648 | 1065353216), wasm2js_scratch_load_f32())) : Math_fround(HEAP8[$7_1 + 80 | 0]);
      $9_1 = Math_fround($8_1 + Math_fround($13_1 * Math_fround(-16.0)));
      break block3;
     }
     $9_1 = HEAPF32[$5_1 + 8 >> 2];
     $13_1 = $9_1 != $9_1 ? Math_fround(NaN) : (wasm2js_scratch_store_i32(2, HEAP32[$5_1 + 8 >> 2] & -2147483648 | 1065353216), wasm2js_scratch_load_f32());
     $14_1 = Math_fround($8_1 - $13_1);
     $9_1 = HEAPF32[$5_1 >> 2];
     break block4;
    }
    $9_1 = HEAPF32[$5_1 >> 2];
    $13_1 = $8_1 >= $9_1 ? Math_fround(1.0) : Math_fround(-1.0);
   }
   $9_1 = Math_fround(Math_fround($8_1 + $9_1) * Math_fround(.5));
  }
  $18_1 = HEAPF32[$6_1 + 12 >> 2];
  if (($11_1 | 0) == 1) {
   $15_1 = Math_fround($18_1 + Math_fround(-14.0))
  } else {
   $15_1 = Math_fround($18_1 + Math_fround($45($6_1) * Math_fround(-.6200000047683716)))
  }
  block8 : {
   block6 : {
    block7 : {
     block5 : {
      $19_1 = HEAPU16[$6_1 + 70 >> 1];
      if (!$19_1) {
       $5_1 = HEAPU8[$6_1 + 85 | 0];
       $17_1 = HEAPU8[$3_1 + 40 | 0];
       if ($17_1 & 1 ? 0 : $5_1) {
        break block5
       }
       if (($16_1 | 0) != -1) {
        break block6
       }
       HEAP8[$7_1 + 100 | 0] = 1;
       if (!HEAPU8[$6_1 + 81 | 0]) {
        break block6
       }
       if (HEAP8[$6_1 + 97 | 0] & 1) {
        break block6
       }
       if (HEAPU8[$6_1 + 96 | 0] != 17) {
        break block6
       }
       $5_1 = HEAPU8[$7_1 + 88 | 0];
       HEAP8[$7_1 + 88 | 0] = $5_1 >>> 0 <= 3 ? 3 : $5_1;
       $5_1 = ($10_1 | 0) / 7 | 0;
       $5_1 = HEAP32[$7_1 + 24 >> 2] - (($5_1 | 0) <= 4 ? 4 : $5_1) | 0;
       HEAP32[$7_1 + 24 >> 2] = ($5_1 | 0) <= 1 ? 1 : $5_1;
       break block6;
      }
      HEAP8[$6_1 + 95 | 0] = 0;
      HEAP32[$6_1 + 68 >> 2] = 14;
      HEAP16[$6_1 + 100 >> 1] = 0;
      HEAP8[$6_1 + 82 | 0] = 0;
      HEAP16[$6_1 + 62 >> 1] = 0;
      HEAP16[$6_1 + 64 >> 1] = 0;
      HEAP8[$6_1 + 85 | 0] = 0;
      HEAP16[$6_1 + 72 >> 1] = 0;
      HEAP32[$6_1 + 44 >> 2] = HEAP32[$6_1 + 44 >> 2] + 1;
      $1_1 = HEAP32[$6_1 + 32 >> 2] + 22 | 0;
      $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
      HEAP32[$6_1 + 32 >> 2] = ($1_1 | 0) >= 100 ? 100 : $1_1;
      $1_1 = HEAPU8[$6_1 + 81 | 0];
      if ($1_1 >>> 0 <= 2) {
       $1_1 = HEAP32[$6_1 + 36 >> 2] + Math_imul(HEAP32[($1_1 << 2) + 1051400 >> 2], 70) | 0;
       $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
       HEAP32[$6_1 + 36 >> 2] = ($1_1 | 0) >= 1e3 ? 1e3 : $1_1;
      }
      HEAP8[$6_1 + 89 | 0] = 2;
      HEAP8[$6_1 + 90 | 0] = 54;
      if (($16_1 | 0) != -1) {
       break block7
      }
      HEAP16[$7_1 + 100 >> 1] = 0;
      HEAP8[$7_1 + 82 | 0] = 0;
      HEAP16[$7_1 + 62 >> 1] = 0;
      HEAP16[$7_1 + 64 >> 1] = 0;
      HEAP8[$7_1 + 95 | 0] = 23;
      HEAP8[$7_1 + 85 | 0] = 0;
      HEAP16[$7_1 + 66 >> 1] = 26;
      HEAPF32[$7_1 + 16 >> 2] = $13_1 * Math_fround(-3.0);
      HEAP32[$7_1 + 44 >> 2] = HEAP32[$7_1 + 44 >> 2] + 1;
      break block7;
     }
     HEAP8[$6_1 + 90 | 0] = 54;
     HEAP16[$6_1 + 88 >> 1] = 1286;
     HEAP8[$0_1 + 366 | 0] = 5;
     HEAP8[$6_1 + 85 | 0] = $5_1 - 1;
     $1_1 = HEAP32[$6_1 + 24 >> 2] + (($10_1 | 0) / -2 | 0) | 0;
     HEAP32[$6_1 + 24 >> 2] = ($1_1 | 0) <= 1 ? 1 : $1_1;
     $15($0_1, 2, $9_1, $15_1, 14);
     $16($0_1, 1051340, 5);
     break block8;
    }
    HEAP8[$0_1 + 368 | 0] = 5;
    HEAP8[$0_1 + 366 | 0] = 11;
    $15($0_1, 3, $9_1, $15_1, 20);
    $16($0_1, 1051375, 5);
    break block8;
   }
   $5_1 = HEAPU8[$6_1 + 95 | 0];
   block11 : {
    block9 : {
     if (!($18_1 >= Math_fround(295.5))) {
      break block9
     }
     if (!(HEAPF32[$6_1 + 20 >> 2] >= Math_fround(0.0))) {
      break block9
     }
     if (($5_1 | 0) != 5) {
      if ($5_1 >>> 0 > 2) {
       break block9
      }
      if (!(($8_1 <= $14_1 ? 1 : 2) & $4_1)) {
       break block9
      }
     }
     block10 : {
      if (($11_1 | 0) == 3) {
       break block10
      }
      if ($2_1) {
       break block10
      }
      if (!HEAPU8[$0_1 + 362 | 0]) {
       break block11
      }
     }
     block12 : {
      switch ($11_1 - 1 | 0) {
      case 1:
       if ($4_1 & 8) {
        break block9
       }
       break block11;
      case 0:
       break block12;
      case 2:
       break block9;
      default:
       break block11;
      };
     }
     if ($4_1 & 8) {
      break block11
     }
    }
    $11_1 = 0;
    block14 : {
     if ($5_1 >>> 0 > 29) {
      break block14
     }
     if (!(1 << $5_1 & 1041205120)) {
      break block14
     }
     $11_1 = HEAPU16[$6_1 + 62 >> 1] <= ($32(HEAPU8[$6_1 + 96 | 0], $5_1) & 65535) >>> 0;
     $5_1 = HEAPU8[$6_1 + 95 | 0];
    }
    block16 : {
     block15 : {
      if ($5_1 >>> 0 > 29) {
       break block15
      }
      $20_1 = 1;
      if (!(1 << $5_1 & 1041205120)) {
       break block15
      }
      if (!$11_1) {
       break block16
      }
     }
     $20_1 = ($5_1 | 0) == 23;
    }
    $8_1 = HEAPF32[$6_1 + 12 >> 2];
    $14_1 = HEAPF32[$6_1 + 20 >> 2];
    $22_1 = $10_1;
    $12_1 = $17_1 & 1 ? 55 : 35;
    $10_1 = 1;
    block17 : {
     if ($5_1 >>> 0 > 21) {
      break block17
     }
     $10_1 = 1;
     if (!(1 << $5_1 & 2103296)) {
      break block17
     }
     $10_1 = HEAPU16[$6_1 + 76 >> 1] + 1 | 0;
    }
    $21_1 = $10_1 & 65535;
    $4_1 = Math_imul($21_1, -11) + 111 | 0;
    $4_1 = (Math_imul($22_1, ($4_1 | 0) < ($12_1 | 0) ? $12_1 : $4_1) | 0) / 100 | 0;
    $5_1 = HEAPU8[$6_1 + 97 | 0];
    block21 : {
     block20 : {
      block19 : {
       block18 : {
        $12_1 = HEAPU8[$6_1 + 81 | 0];
        if (!$12_1) {
         break block18
        }
        if (!($5_1 & 1)) {
         break block18
        }
        $4_1 = (Math_imul($4_1, 88) | 0) / 100 | 0;
        break block19;
       }
       if (!$12_1) {
        break block19
       }
       if ($5_1 & 1) {
        break block19
       }
       if (HEAPU8[$6_1 + 96 | 0] == 13) {
        break block20
       }
      }
      if ($29($6_1, 6)) {
       $4_1 = (Math_imul($4_1, 94) | 0) / 100 | 0
      }
      break block21;
     }
     $4_1 = (Math_imul($4_1, 82) | 0) / 100 | 0;
    }
    $5_1 = $4_1;
    if ($11_1) {
     $5_1 = (Math_imul($5_1, 120) | 0) / 100 | 0
    }
    $4_1 = ($5_1 | 0) <= 6 ? 6 : $5_1;
    $12_1 = HEAP32[$6_1 + 24 >> 2] - $4_1 | 0;
    HEAP32[$6_1 + 24 >> 2] = ($12_1 | 0) > 0 ? $12_1 : 0;
    $5_1 = $4_1;
    $5_1 = $21_1 >>> 0 > 1 ? HEAP32[$6_1 + 48 >> 2] + $5_1 | 0 : $5_1;
    HEAP16[$6_1 + 78 >> 1] = 60;
    HEAP16[$6_1 + 76 >> 1] = $10_1;
    HEAP32[$6_1 + 48 >> 2] = $5_1;
    HEAP8[$6_1 + 88 | 0] = 8;
    HEAP32[$6_1 + 52 >> 2] = $4_1;
    HEAP16[$6_1 + 70 >> 1] = 0;
    HEAPF32[$6_1 + 16 >> 2] = $13_1 * HEAPF32[$3_1 + 20 >> 2];
    block24 : {
     block26 : {
      block25 : {
       block23 : {
        block22 : {
         if (!HEAPU8[$3_1 + 38 | 0]) {
          if (!($8_1 >= Math_fround(295.5) & $14_1 >= Math_fround(0.0))) {
           break block22
          }
          if (($12_1 | 0) <= 0) {
           break block23
          }
          HEAP16[$6_1 + 100 >> 1] = 0;
          HEAP8[$6_1 + 82 | 0] = 0;
          HEAP16[$6_1 + 62 >> 1] = 0;
          HEAP16[$6_1 + 64 >> 1] = 0;
          HEAP8[$6_1 + 95 | 0] = 11;
          HEAP16[$6_1 + 84 >> 1] = 0;
          HEAP32[$6_1 + 44 >> 2] = HEAP32[$6_1 + 44 >> 2] + 1;
          HEAP16[$6_1 + 66 >> 1] = HEAPU16[$3_1 + 32 >> 1] + ($11_1 ? 5 : 0);
          break block24;
         }
         HEAP8[$6_1 + 95 | 0] = 12;
         HEAP16[$6_1 + 100 >> 1] = 0;
         HEAP8[$6_1 + 82 | 0] = 0;
         HEAP16[$6_1 + 62 >> 1] = 0;
         HEAP16[$6_1 + 64 >> 1] = 0;
         HEAP8[$6_1 + 85 | 0] = 0;
         HEAP8[$6_1 + 104 | 0] = 0;
         HEAP32[$6_1 + 44 >> 2] = HEAP32[$6_1 + 44 >> 2] + 1;
         HEAP8[$6_1 + 84 | 0] = HEAPU8[$6_1 + 84 | 0] + 1;
         if (($12_1 | 0) <= 0) {
          break block25
         }
         $8_1 = HEAPF32[$3_1 + 24 >> 2];
         break block26;
        }
        HEAP8[$6_1 + 95 | 0] = 12;
        HEAP16[$6_1 + 100 >> 1] = 0;
        HEAP8[$6_1 + 82 | 0] = 0;
        HEAP16[$6_1 + 62 >> 1] = 0;
        HEAP16[$6_1 + 64 >> 1] = 0;
        HEAP8[$6_1 + 85 | 0] = 0;
        HEAP8[$6_1 + 104 | 0] = 0;
        HEAP32[$6_1 + 44 >> 2] = HEAP32[$6_1 + 44 >> 2] + 1;
        HEAP8[$6_1 + 84 | 0] = HEAPU8[$6_1 + 84 | 0] + 1;
        $8_1 = Math_fround(-4.599999904632568);
        if (($12_1 | 0) <= 0) {
         break block25
        }
        break block26;
       }
       HEAP8[$6_1 + 95 | 0] = 12;
       HEAP16[$6_1 + 100 >> 1] = 0;
       HEAP8[$6_1 + 82 | 0] = 0;
       HEAP16[$6_1 + 62 >> 1] = 0;
       HEAP16[$6_1 + 64 >> 1] = 0;
       HEAP8[$6_1 + 85 | 0] = 0;
       HEAP8[$6_1 + 104 | 0] = 0;
       HEAP32[$6_1 + 44 >> 2] = HEAP32[$6_1 + 44 >> 2] + 1;
       HEAP8[$6_1 + 84 | 0] = HEAPU8[$6_1 + 84 | 0] + 1;
      }
      $8_1 = HEAPF32[$3_1 + 24 >> 2];
      $8_1 = $8_1 != $8_1 ? Math_fround(-6.400000095367432) : $8_1;
      $8_1 = $8_1 < Math_fround(-6.400000095367432) ? $8_1 : Math_fround(-6.400000095367432);
     }
     HEAPF32[$6_1 + 20 >> 2] = $8_1;
    }
    $3_1 = HEAPU8[$3_1 + 39 | 0];
    $5_1 = HEAP32[$6_1 + 32 >> 2] + ($3_1 ? 9 : 5) | 0;
    $5_1 = ($5_1 | 0) > 0 ? $5_1 : 0;
    HEAP32[$6_1 + 32 >> 2] = ($5_1 | 0) >= 100 ? 100 : $5_1;
    $5_1 = HEAP32[$7_1 + 32 >> 2] + ($17_1 & 1 ? 0 : $3_1 ? 13 : 8) | 0;
    $5_1 = ($5_1 | 0) > 0 ? $5_1 : 0;
    HEAP32[$7_1 + 32 >> 2] = ($5_1 | 0) >= 100 ? 100 : $5_1;
    $40($0_1, $1_1, $2_1, $4_1);
    HEAP8[$7_1 + 101 | 0] = 1;
    block27 : {
     if (($16_1 | 0) != -1) {
      break block27
     }
     $8_1 = HEAPF32[$6_1 + 8 >> 2];
     if (($13_1 > Math_fround(0.0) ? $8_1 >= Math_fround(1034.0) : $8_1 <= Math_fround(46.0)) ^ 1) {
      break block27
     }
     block28 : {
      block29 : {
       $2_1 = HEAPU8[$7_1 + 95 | 0];
       switch ($2_1 - 25 | 0) {
       case 0:
       case 4:
        break block27;
       case 1:
       case 2:
       case 3:
        break block28;
       default:
        break block29;
       };
      }
      if (($2_1 | 0) == 10) {
       break block27
      }
     }
     HEAPF32[$7_1 + 16 >> 2] = HEAPF32[$6_1 + 16 >> 2] * Math_fround(-.800000011920929);
    }
    if (!$1_1) {
     $1_1 = $10_1 & 65535;
     HEAP32[$0_1 + 344 >> 2] = HEAP32[$0_1 + 344 >> 2] + Math_imul($4_1, $1_1 >>> 0 >= 8 ? 8 : $1_1);
    }
    block31 : {
     block32 : {
      if (!(!HEAPU8[$0_1 + 358 | 0] & HEAPU8[$0_1 + 359 | 0] != 3)) {
       if (!($11_1 | $20_1)) {
        break block31
       }
       $1_1 = $11_1 ? 1 : 4;
       break block32;
      }
      HEAP8[$0_1 + 358 | 0] = 1;
      $1_1 = 6;
     }
     HEAP8[$7_1 + 90 | 0] = 54;
     HEAP8[$7_1 + 89 | 0] = $1_1;
    }
    $1_1 = $17_1 & 1;
    HEAP8[$0_1 + 368 | 0] = $1_1 ? 10 : $3_1 ? 7 : 2;
    HEAP8[$0_1 + 366 | 0] = ($1_1 ? 7 : $3_1 ? 8 : 5) + ($11_1 ? 3 : 0);
    block34 : {
     block33 : {
      if (!$11_1) {
       if ($1_1) {
        break block33
       }
       if (!$3_1) {
        $15($0_1, 0, $9_1, $15_1, 12);
        $1_1 = 1051345;
        break block34;
       }
       $15($0_1, 1, $9_1, $15_1, 16);
       $16($0_1, 1051039, 9);
       break block8;
      }
      $15($0_1, 6, $9_1, $15_1, 18);
      $16($0_1, $1_1 ? 1051354 : $3_1 ? 1051039 : 1051345, 9);
      $16($0_1, 1051363, 7);
      break block8;
     }
     $15($0_1, 5, $9_1, $15_1, 16);
     $1_1 = 1051354;
    }
    $16($0_1, $1_1, 9);
    break block8;
   }
   block35 : {
    if (!($17_1 & 1)) {
     $1_1 = 0;
     if (!HEAPU8[$3_1 + 39 | 0]) {
      break block35
     }
     block37 : {
      block36 : {
       if (!HEAPU8[$7_1 + 81 | 0]) {
        break block36
       }
       if (HEAP8[$7_1 + 97 | 0] & 1) {
        break block36
       }
       $1_1 = 2;
       if (HEAPU8[$7_1 + 96 | 0] == 1) {
        break block37
       }
      }
      $1_1 = $29($7_1, 7) ? 3 : 9;
     }
     $1_1 = ($10_1 | 0) / ($1_1 | 0) | 0;
     $1_1 = ($1_1 | 0) <= 3 ? 3 : $1_1;
     break block35;
    }
    $1_1 = ($10_1 | 0) / 5 | 0;
    $1_1 = ($1_1 | 0) <= 4 ? 4 : $1_1;
   }
   HEAP8[$6_1 + 95 | 0] = 5;
   HEAP16[$6_1 + 100 >> 1] = 0;
   HEAP8[$6_1 + 82 | 0] = 0;
   HEAP16[$6_1 + 62 >> 1] = 0;
   HEAP8[$6_1 + 85 | 0] = 0;
   HEAP16[$6_1 + 64 >> 1] = HEAPU16[$3_1 + 34 >> 1];
   HEAP32[$6_1 + 44 >> 2] = HEAP32[$6_1 + 44 >> 2] + 1;
   HEAP8[$6_1 + 105 | 0] = $4_1 >>> 3 & 1;
   $1_1 = HEAP32[$6_1 + 24 >> 2] - $1_1 | 0;
   HEAP32[$6_1 + 24 >> 2] = ($1_1 | 0) <= 1 ? 1 : $1_1;
   $14_1 = Math_fround($13_1 * Math_fround(Math_fround(HEAPF32[$3_1 + 20 >> 2] * Math_fround(.699999988079071)) + Math_fround(1.2000000476837158)));
   HEAPF32[$6_1 + 16 >> 2] = $14_1;
   $1_1 = HEAP32[$6_1 + 32 >> 2] + 4 | 0;
   $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
   HEAP32[$6_1 + 32 >> 2] = ($1_1 | 0) >= 100 ? 100 : $1_1;
   $1_1 = HEAPU8[$6_1 + 81 | 0];
   if ($1_1 >>> 0 <= 2) {
    $1_1 = HEAP32[$6_1 + 36 >> 2] + (HEAP32[($1_1 << 2) + 1051400 >> 2] << 4) | 0;
    $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
    HEAP32[$6_1 + 36 >> 2] = ($1_1 | 0) >= 1e3 ? 1e3 : $1_1;
   }
   $1_1 = HEAP32[$7_1 + 32 >> 2] + 4 | 0;
   $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
   HEAP32[$7_1 + 32 >> 2] = ($1_1 | 0) >= 100 ? 100 : $1_1;
   $1_1 = HEAPU8[$7_1 + 81 | 0];
   if ($1_1 >>> 0 <= 2) {
    $1_1 = HEAP32[$7_1 + 36 >> 2] + Math_imul(HEAP32[($1_1 << 2) + 1051400 >> 2], 10) | 0;
    $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
    HEAP32[$7_1 + 36 >> 2] = ($1_1 | 0) >= 1e3 ? 1e3 : $1_1;
   }
   block38 : {
    if (($16_1 | 0) != -1) {
     break block38
    }
    if (($13_1 > Math_fround(0.0) ? $8_1 >= Math_fround(1034.0) : $8_1 <= Math_fround(46.0)) ^ 1) {
     break block38
    }
    block39 : {
     block40 : {
      $1_1 = HEAPU8[$7_1 + 95 | 0];
      switch ($1_1 - 25 | 0) {
      case 0:
      case 4:
       break block38;
      case 1:
      case 2:
      case 3:
       break block39;
      default:
       break block40;
      };
     }
     if (($1_1 | 0) == 10) {
      break block38
     }
    }
    HEAPF32[$7_1 + 16 >> 2] = $14_1 * Math_fround(-.800000011920929);
   }
   HEAP8[$0_1 + 368 | 0] = 2;
   HEAP8[$0_1 + 366 | 0] = HEAPU8[$3_1 + 39 | 0] ? 6 : 4;
   $15($0_1, 2, $9_1, $15_1, 12);
   $16($0_1, 1051370, 5);
  }
  return ($19_1 | 0) != 0;
 }
 
 function $49($0_1, $1_1, $2_1) {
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
   $135($3_1 + $5_1 | 0, $1_1, $2_1)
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
 
 function $50($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = Math_fround(0);
  $4_1 = global$0 - 32 | 0;
  global$0 = $4_1;
  $49($0_1, $1_1, $2_1);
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
  $109($0_1, 1052552, 1048576, $4_1 + 16 | 0);
  $1_1 = HEAP32[$0_1 + 8 >> 2];
  if (($1_1 | 0) == HEAP32[$0_1 >> 2]) {
   $7($0_1, $1_1, 1)
  }
  HEAP32[$0_1 + 8 >> 2] = $1_1 + 1;
  HEAP8[$1_1 + HEAP32[$0_1 + 4 >> 2] | 0] = 44;
  global$0 = $4_1 + 32 | 0;
 }
 
 function $51($0_1, $1_1, $2_1) {
  var $3_1 = 0;
  $3_1 = HEAP32[$0_1 + 8 >> 2];
  if (HEAP32[$0_1 >> 2] - $3_1 >>> 0 < $2_1 >>> 0) {
   $7($0_1, $3_1, $2_1);
   $3_1 = HEAP32[$0_1 + 8 >> 2];
  }
  if ($2_1) {
   $135(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1)
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
 }
 
 function $52($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0;
  $5_1 = global$0 - 16 | 0;
  global$0 = $5_1;
  HEAP32[$5_1 >> 2] = $3_1;
  HEAP32[$5_1 + 4 >> 2] = $4_1;
  $49($0_1, $1_1, $2_1);
  HEAP32[$5_1 + 12 >> 2] = 4;
  HEAP32[$5_1 + 8 >> 2] = $5_1;
  $109($0_1, 1052552, 1049069, $5_1 + 8 | 0);
  $1_1 = HEAP32[$0_1 + 8 >> 2];
  if (($1_1 | 0) == HEAP32[$0_1 >> 2]) {
   $7($0_1, $1_1, 1)
  }
  HEAP32[$0_1 + 8 >> 2] = $1_1 + 1;
  HEAP8[$1_1 + HEAP32[$0_1 + 4 >> 2] | 0] = 44;
  global$0 = $5_1 + 16 | 0;
 }
 
 function $53($0_1, $1_1, $2_1, $3_1, $4_1) {
  $49($0_1, $1_1, $2_1);
  $54($0_1, $3_1, $4_1);
  $1_1 = HEAP32[$0_1 + 8 >> 2];
  if (($1_1 | 0) == HEAP32[$0_1 >> 2]) {
   $7($0_1, $1_1, 1)
  }
  HEAP32[$0_1 + 8 >> 2] = $1_1 + 1;
  HEAP8[$1_1 + HEAP32[$0_1 + 4 >> 2] | 0] = 44;
 }
 
 function $54($0_1, $1_1, $2_1) {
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
 
 function $55($0_1, $1_1) {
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
 
 function $56($0_1, $1_1, $2_1) {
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
   $135(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1);
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
  return 0;
 }
 
 function $57($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  if (HEAPU8[1058908] != 1) {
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
      $3_1 = $73(4096, 1);
      if (!$3_1) {
       break block2
      }
      $5_1 = 4;
      $1_1 = 0;
     }
     block5 : {
      switch (HEAPU8[1058908] - 1 | 0) {
      case 1:
       $107(1050172, 125, 1050236);
       wasm2js_trap();
      case 0:
       HEAP8[1058908] = 2;
       $2_1 = HEAP32[264723];
       if ($2_1) {
        $0_1 = HEAP32[264722];
        while (1) {
         if (HEAP32[$0_1 >> 2] != -1) {
          $0($0_1)
         }
         $0_1 = $0_1 + 372 | 0;
         $2_1 = $2_1 - 1 | 0;
         if ($2_1) {
          continue
         }
         break;
        };
       }
       $4(1058884, 4, 372);
       $4(1058896, 1, 1);
       break;
      default:
       break block5;
      };
     }
     HEAP8[1058908] = 1;
     HEAP32[264726] = $6_1;
     HEAP32[264725] = $3_1;
     HEAP32[264724] = $4_1;
     HEAP32[264723] = $7_1;
     HEAP32[264722] = $5_1;
     HEAP32[264721] = $8_1;
     HEAP32[264720] = $1_1;
     break block6;
    }
    $96(1, 4096);
    wasm2js_trap();
   }
  }
  return 1058880;
 }
 
 function $58($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $109($0_1, 1052552, $1_1, $2_1) | 0;
 }
 
 function $59($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0;
  $10_1 = global$0 - 384 | 0;
  global$0 = $10_1;
  $2_1 = $10_1 + 12 | 0;
  $5_1 = HEAPU8[((($0_1 >>> 8 & 255) >>> 0) % 18 | 0) + 1051536 | 0];
  $9_1 = HEAPU8[((($0_1 >>> 16 & 255) >>> 0) % 18 | 0) + 1051536 | 0];
  $3_1 = $0_1 >>> 24 | 0;
  $6_1 = $3_1 >>> 0 >= 3 ? 3 : $3_1;
  $7_1 = $1_1 >>> 8 | 0;
  $17_1 = $1_1 >>> 16 | 0;
  $3_1 = global$0 - 112 | 0;
  global$0 = $3_1;
  $4_1 = $3_1 + 56 | 0;
  $8_1 = HEAPU8[((($0_1 & 255) >>> 0) % 18 | 0) + 1051536 | 0];
  $11($4_1, $8_1);
  $12_1 = HEAP32[$3_1 + 56 >> 2];
  $11($4_1, $5_1);
  $13_1 = HEAP32[$3_1 + 56 >> 2];
  block3 : {
   block2 : {
    block1 : {
     block : {
      $14_1 = $73(320, 4);
      if ($14_1) {
       $15_1 = $73(288, 4);
       if (!$15_1) {
        break block
       }
       $0_1 = 1;
       $11_1 = ($6_1 & 255) == 3;
       if (!$11_1) {
        $16_1 = 7;
        $0_1 = $73(7, 1);
        if (!$0_1) {
         break block1
        }
        $4_1 = HEAPU8[1051e3] | HEAPU8[1051001] << 8 | (HEAPU8[1051002] << 16 | HEAPU8[1051003] << 24);
        HEAP8[$0_1 + 3 | 0] = $4_1;
        HEAP8[$0_1 + 4 | 0] = $4_1 >>> 8;
        HEAP8[$0_1 + 5 | 0] = $4_1 >>> 16;
        HEAP8[$0_1 + 6 | 0] = $4_1 >>> 24;
        $4_1 = HEAPU8[1050997] | HEAPU8[1050998] << 8 | (HEAPU8[1050999] << 16 | HEAPU8[1051e3] << 24);
        HEAP8[$0_1 | 0] = $4_1;
        HEAP8[$0_1 + 1 | 0] = $4_1 >>> 8;
        HEAP8[$0_1 + 2 | 0] = $4_1 >>> 16;
        HEAP8[$0_1 + 3 | 0] = $4_1 >>> 24;
       }
       HEAP32[$3_1 + 56 >> 2] = 0;
       HEAP32[$3_1 + 60 >> 2] = 0;
       HEAP32[$3_1 + 64 >> 2] = 0;
       HEAP32[$3_1 + 68 >> 2] = 0;
       HEAP32[$3_1 + 72 >> 2] = 0;
       HEAP32[$3_1 + 76 >> 2] = 0;
       HEAP32[$3_1 + 80 >> 2] = 0;
       HEAP32[$3_1 + 48 >> 2] = 0;
       HEAP16[$3_1 + 52 >> 1] = 0;
       HEAP32[$3_1 + 16 >> 2] = 0;
       HEAP32[$3_1 + 20 >> 2] = 0;
       HEAP32[$3_1 + 24 >> 2] = 0;
       HEAP32[$3_1 + 28 >> 2] = 0;
       HEAP32[$3_1 + 32 >> 2] = 0;
       HEAP32[$3_1 + 36 >> 2] = 0;
       HEAP32[$3_1 + 40 >> 2] = 0;
       HEAP32[$3_1 + 8 >> 2] = 0;
       HEAP16[$3_1 + 12 >> 1] = 0;
       $4_1 = $73(128, 4);
       if (!$4_1) {
        break block2
       }
       $1_1 = $1_1 & 255;
       $1_1 = $1_1 >>> 0 >= 2 ? 2 : $1_1;
       $7_1 = $7_1 & 255;
       $7_1 = ($1_1 << 1) + (($7_1 >>> 0 >= 16 ? 16 : $7_1) >>> 1 | 0) | 0;
       HEAP8[$2_1 + 363 | 0] = $7_1 >>> 0 >= 8 ? 8 : $7_1;
       HEAP8[$2_1 + 362 | 0] = $1_1;
       HEAP8[$2_1 + 361 | 0] = $9_1;
       HEAP8[$2_1 + 359 | 0] = $6_1;
       HEAP8[$2_1 + 364 | 0] = 0;
       HEAP8[$2_1 + 354 | 0] = 0;
       HEAP8[$2_1 + 357 | 0] = 0;
       HEAP32[$2_1 + 148 >> 2] = $12_1;
       HEAP32[$2_1 + 144 >> 2] = $12_1;
       HEAP32[$2_1 + 136 >> 2] = 0;
       HEAP32[$2_1 + 140 >> 2] = 0;
       HEAP32[$2_1 + 128 >> 2] = 1137836032;
       HEAP32[$2_1 + 132 >> 2] = 1133772800;
       HEAP32[$2_1 + 120 >> 2] = 0;
       HEAP32[$2_1 + 124 >> 2] = 0;
       $136($2_1 + 152 | 0, 0, 48);
       HEAP8[$2_1 + 201 | 0] = 0;
       HEAP8[$2_1 + 202 | 0] = 0;
       HEAP8[$2_1 + 203 | 0] = 0;
       HEAP8[$2_1 + 204 | 0] = 0;
       HEAP8[$2_1 + 205 | 0] = 0;
       HEAP8[$2_1 + 206 | 0] = 0;
       HEAP8[$2_1 + 207 | 0] = 0;
       HEAP8[$2_1 + 208 | 0] = 0;
       HEAP8[$2_1 + 200 | 0] = 1;
       HEAP8[$2_1 + 208 | 0] = 0;
       HEAP8[$2_1 + 209 | 0] = 0;
       HEAP8[$2_1 + 210 | 0] = 0;
       HEAP8[$2_1 + 211 | 0] = 0;
       HEAP8[$2_1 + 212 | 0] = 0;
       HEAP8[$2_1 + 213 | 0] = 0;
       HEAP8[$2_1 + 214 | 0] = 0;
       HEAP8[$2_1 + 215 | 0] = 0;
       HEAP8[$2_1 + 217 | 0] = 0;
       HEAP8[$2_1 + 218 | 0] = 0;
       HEAP8[$2_1 + 219 | 0] = 0;
       HEAP8[$2_1 + 220 | 0] = 0;
       HEAP8[$2_1 + 221 | 0] = 0;
       HEAP8[$2_1 + 222 | 0] = 0;
       HEAP8[$2_1 + 223 | 0] = 0;
       HEAP8[$2_1 + 224 | 0] = 0;
       HEAP8[$2_1 + 216 | 0] = $8_1;
       HEAP8[$2_1 + 225 | 0] = 0;
       HEAP32[$2_1 + 256 >> 2] = $13_1;
       HEAP32[$2_1 + 252 >> 2] = $13_1;
       HEAP32[$2_1 + 244 >> 2] = 0;
       HEAP32[$2_1 + 248 >> 2] = 0;
       HEAP32[$2_1 + 236 >> 2] = 1143275520;
       HEAP32[$2_1 + 240 >> 2] = 1133772800;
       HEAP32[$2_1 + 228 >> 2] = 0;
       HEAP32[$2_1 + 232 >> 2] = 0;
       $136($2_1 + 260 | 0, 0, 48);
       HEAP8[$2_1 + 309 | 0] = 0;
       HEAP8[$2_1 + 310 | 0] = 0;
       HEAP8[$2_1 + 311 | 0] = 0;
       HEAP8[$2_1 + 312 | 0] = 0;
       HEAP8[$2_1 + 313 | 0] = 0;
       HEAP8[$2_1 + 314 | 0] = 0;
       HEAP8[$2_1 + 315 | 0] = 0;
       HEAP8[$2_1 + 316 | 0] = 0;
       HEAP8[$2_1 + 308 | 0] = 255;
       HEAP8[$2_1 + 316 | 0] = 0;
       HEAP8[$2_1 + 317 | 0] = 0;
       HEAP8[$2_1 + 318 | 0] = 0;
       HEAP8[$2_1 + 319 | 0] = 0;
       HEAP8[$2_1 + 320 | 0] = 0;
       HEAP8[$2_1 + 321 | 0] = 0;
       HEAP8[$2_1 + 322 | 0] = 0;
       HEAP8[$2_1 + 323 | 0] = 0;
       HEAP8[$2_1 + 325 | 0] = 0;
       HEAP8[$2_1 + 326 | 0] = 0;
       HEAP8[$2_1 + 327 | 0] = 0;
       HEAP8[$2_1 + 328 | 0] = 0;
       HEAP8[$2_1 + 329 | 0] = 0;
       HEAP8[$2_1 + 330 | 0] = 0;
       HEAP8[$2_1 + 331 | 0] = 0;
       HEAP8[$2_1 + 332 | 0] = 0;
       HEAP8[$2_1 + 324 | 0] = $5_1;
       HEAP8[$2_1 + 333 | 0] = 0;
       HEAP8[$2_1 + 360 | 0] = $11_1;
       HEAP32[$2_1 + 20 >> 2] = 0;
       HEAP32[$2_1 + 16 >> 2] = $15_1;
       HEAP32[$2_1 + 8 >> 2] = 0;
       HEAP32[$2_1 + 12 >> 2] = 24;
       HEAP32[$2_1 + 4 >> 2] = $14_1;
       HEAP32[$2_1 >> 2] = 8;
       HEAP8[$2_1 + 365 | 0] = 1;
       HEAP16[$2_1 + 352 >> 1] = $11_1 ? 0 : 112;
       HEAP8[$2_1 + 358 | 0] = 0;
       HEAP32[$2_1 + 336 >> 2] = 5940;
       HEAP32[$2_1 + 340 >> 2] = 0;
       HEAP8[$2_1 + 370 | 0] = 0;
       HEAP16[$2_1 + 366 >> 1] = 0;
       HEAP16[$2_1 + 368 >> 1] = 0;
       HEAP8[$2_1 + 371 | 0] = 255;
       HEAP32[$2_1 + 32 >> 2] = $16_1;
       HEAP32[$2_1 + 28 >> 2] = $0_1;
       HEAP32[$2_1 + 24 >> 2] = $16_1;
       HEAP32[$2_1 + 344 >> 2] = 0;
       HEAP16[$2_1 + 76 >> 1] = 20;
       $0_1 = HEAP32[$3_1 + 60 >> 2];
       $1_1 = HEAP32[$3_1 + 56 >> 2];
       HEAP32[$2_1 + 48 >> 2] = $1_1;
       HEAP32[$2_1 + 52 >> 2] = $0_1;
       $0_1 = HEAP32[$3_1 + 68 >> 2];
       $1_1 = HEAP32[$3_1 + 64 >> 2];
       HEAP32[$2_1 + 56 >> 2] = $1_1;
       HEAP32[$2_1 + 60 >> 2] = $0_1;
       $0_1 = HEAP32[$3_1 + 76 >> 2];
       $1_1 = HEAP32[$3_1 + 72 >> 2];
       HEAP32[$2_1 + 64 >> 2] = $1_1;
       HEAP32[$2_1 + 68 >> 2] = $0_1;
       HEAP32[$2_1 + 72 >> 2] = HEAP32[$3_1 + 80 >> 2];
       $0_1 = HEAP32[$3_1 + 48 >> 2];
       HEAP16[$2_1 + 78 >> 1] = $0_1;
       HEAP16[$2_1 + 80 >> 1] = $0_1 >>> 16;
       HEAP16[$2_1 + 82 >> 1] = HEAPU16[$3_1 + 52 >> 1];
       $0_1 = Math_imul($17_1, -1640531535) ^ ($8_1 << 8 ^ $5_1 << 4 ^ $9_1) ^ -1046122495;
       HEAP32[$2_1 + 348 >> 2] = $0_1 >>> 0 <= 1 ? 1 : $0_1;
       HEAP16[$2_1 + 112 >> 1] = 20;
       HEAP32[$2_1 + 44 >> 2] = 0;
       HEAP32[$2_1 + 40 >> 2] = $4_1;
       HEAP32[$2_1 + 36 >> 2] = 16;
       HEAP32[$2_1 + 108 >> 2] = HEAP32[$3_1 + 40 >> 2];
       $0_1 = HEAP32[$3_1 + 36 >> 2];
       $1_1 = HEAP32[$3_1 + 32 >> 2];
       HEAP32[$2_1 + 100 >> 2] = $1_1;
       HEAP32[$2_1 + 104 >> 2] = $0_1;
       $0_1 = HEAP32[$3_1 + 28 >> 2];
       $1_1 = HEAP32[$3_1 + 24 >> 2];
       HEAP32[$2_1 + 92 >> 2] = $1_1;
       HEAP32[$2_1 + 96 >> 2] = $0_1;
       $0_1 = HEAP32[$3_1 + 20 >> 2];
       $1_1 = HEAP32[$3_1 + 16 >> 2];
       HEAP32[$2_1 + 84 >> 2] = $1_1;
       HEAP32[$2_1 + 88 >> 2] = $0_1;
       $0_1 = HEAP32[$3_1 + 8 >> 2];
       HEAP16[$2_1 + 114 >> 1] = $0_1;
       HEAP16[$2_1 + 116 >> 1] = $0_1 >>> 16;
       HEAP16[$2_1 + 118 >> 1] = HEAPU16[$3_1 + 12 >> 1];
       if (($6_1 & 255) == 3) {
        HEAP32[$2_1 + 152 >> 2] = 100;
        HEAP32[$2_1 + 156 >> 2] = 1e3;
       }
       global$0 = $3_1 + 112 | 0;
       break block3;
      }
      $96(4, 320);
      wasm2js_trap();
     }
     $96(4, 288);
     wasm2js_trap();
    }
    $96(1, 7);
    wasm2js_trap();
   }
   $96(4, 128);
   wasm2js_trap();
  }
  $5_1 = 0;
  $0_1 = 0;
  block6 : {
   $3_1 = FUNCTION_TABLE[HEAP32[262612]](0) | 0;
   if ($3_1) {
    if (!HEAP32[$3_1 >> 2]) {
     HEAP32[$3_1 >> 2] = -1;
     $4_1 = $3_1 + 4 | 0;
     $6_1 = HEAP32[$3_1 + 12 >> 2];
     $9_1 = Math_imul($6_1, 372);
     $1_1 = HEAP32[$3_1 + 8 >> 2];
     block5 : {
      block4 : {
       while (1) {
        if (($5_1 | 0) == ($9_1 | 0)) {
         break block4
        }
        $8_1 = $1_1 + $5_1 | 0;
        $5_1 = $5_1 + 372 | 0;
        $0_1 = $0_1 + 1 | 0;
        if (HEAP32[$8_1 >> 2] != -1) {
         continue
        }
        break;
       };
       $135(($1_1 + $5_1 | 0) - 372 | 0, $2_1, 372);
       break block5;
      }
      $5_1 = HEAP32[$4_1 >> 2];
      if (($5_1 | 0) == ($6_1 | 0)) {
       $0_1 = global$0 - 16 | 0;
       global$0 = $0_1;
       $8($0_1 + 8 | 0, $4_1, $5_1, 1, 4, 372);
       $1_1 = HEAP32[$0_1 + 8 >> 2];
       if (($1_1 | 0) != -1) {
        $96($1_1, HEAP32[$0_1 + 12 >> 2]);
        wasm2js_trap();
       }
       global$0 = $0_1 + 16 | 0;
       $1_1 = HEAP32[$3_1 + 8 >> 2];
      }
      $135(Math_imul($6_1, 372) + $1_1 | 0, $2_1, 372);
      $0_1 = $6_1 + 1 | 0;
      HEAP32[$3_1 + 12 >> 2] = $0_1;
     }
     HEAP32[$3_1 >> 2] = HEAP32[$3_1 >> 2] + 1;
     break block6;
    }
    $120(1050368);
    wasm2js_trap();
   }
   $0($2_1);
   $80();
   wasm2js_trap();
  }
  global$0 = $10_1 + 384 | 0;
  return $0_1 | 0;
 }
 
 function $60($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 + 12 >> 2] = $0_1;
  if ($0_1) {
   block : {
    $1_1 = $2_1 + 12 | 0;
    $0_1 = FUNCTION_TABLE[HEAP32[262612]](0) | 0;
    if ($0_1) {
     if (!HEAP32[$0_1 >> 2]) {
      HEAP32[$0_1 >> 2] = -1;
      $1_1 = HEAP32[$1_1 >> 2] - 1 | 0;
      if ($1_1 >>> 0 < HEAPU32[$0_1 + 12 >> 2]) {
       $1_1 = HEAP32[$0_1 + 8 >> 2] + Math_imul($1_1, 372) | 0;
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
     $120(1050256);
     wasm2js_trap();
    }
    $80();
    wasm2js_trap();
   }
  }
  global$0 = $2_1 + 16 | 0;
 }
 
 function $61() {
  var $0_1 = 0;
  block : {
   $0_1 = FUNCTION_TABLE[HEAP32[262612]](0) | 0;
   if ($0_1) {
    if (HEAPU32[$0_1 >> 2] < 2147483647) {
     break block
    }
    $122(1050272);
    wasm2js_trap();
   }
   $80();
   wasm2js_trap();
  }
  return HEAP32[$0_1 + 20 >> 2];
 }
 
 function $62($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0, $3_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 + 12 >> 2] = $0_1;
  if ($0_1) {
   block1 : {
    $1_1 = $2_1 + 12 | 0;
    $0_1 = FUNCTION_TABLE[HEAP32[262612]](0) | 0;
    if ($0_1) {
     if (!HEAP32[$0_1 >> 2]) {
      HEAP32[$0_1 >> 2] = -1;
      $1_1 = HEAP32[$1_1 >> 2] - 1 | 0;
      block : {
       if ($1_1 >>> 0 >= HEAPU32[$0_1 + 12 >> 2]) {
        break block
       }
       $1_1 = HEAP32[$0_1 + 8 >> 2] + Math_imul($1_1, 372) | 0;
       if (HEAP32[$1_1 >> 2] == -1) {
        break block
       }
       HEAP8[$1_1 + 357 | 0] = 1;
       HEAP32[$1_1 + 156 >> 2] = 1e3;
       $3_1 = $1_1;
       $1_1 = HEAP32[$1_1 + 264 >> 2];
       HEAP32[$3_1 + 264 >> 2] = ($1_1 | 0) <= 500 ? 500 : $1_1;
       $3_1 = HEAP32[$0_1 >> 2] + 1 | 0;
      }
      HEAP32[$0_1 >> 2] = $3_1;
      break block1;
     }
     $120(1050288);
     wasm2js_trap();
    }
    $80();
    wasm2js_trap();
   }
  }
  global$0 = $2_1 + 16 | 0;
 }
 
 function $63($0_1, $1_1) {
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
    $0_1 = FUNCTION_TABLE[HEAP32[262612]](0) | 0;
    if ($0_1) {
     if (!HEAP32[$0_1 >> 2]) {
      HEAP32[$0_1 >> 2] = -1;
      $2_1 = HEAP32[$2_1 >> 2] - 1 | 0;
      block : {
       if ($2_1 >>> 0 >= HEAPU32[$0_1 + 12 >> 2]) {
        break block
       }
       $2_1 = HEAP32[$0_1 + 8 >> 2] + Math_imul($2_1, 372) | 0;
       if (HEAP32[$2_1 >> 2] == -1) {
        break block
       }
       $1_1 = HEAP32[$4_1 >> 2];
       HEAP8[$2_1 + 364 | 0] = $1_1 >>> 0 >= 4 ? 4 : $1_1;
       $1_1 = HEAP32[$0_1 >> 2] + 1 | 0;
      }
      HEAP32[$0_1 >> 2] = $1_1;
      break block1;
     }
     $120(1050336);
     wasm2js_trap();
    }
    $80();
    wasm2js_trap();
   }
  }
  global$0 = $3_1 + 16 | 0;
 }
 
 function $64($0_1, $1_1) {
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
    $3_1 = FUNCTION_TABLE[HEAP32[262612]](0) | 0;
    if ($3_1) {
     block1 : {
      if (!HEAP32[$3_1 >> 2]) {
       HEAP32[$3_1 >> 2] = -1;
       $0_1 = HEAP32[$0_1 >> 2] - 1 | 0;
       block : {
        if ($0_1 >>> 0 >= HEAPU32[$3_1 + 12 >> 2]) {
         break block
        }
        $0_1 = HEAP32[$3_1 + 8 >> 2] + Math_imul($0_1, 372) | 0;
        if (HEAP32[$0_1 >> 2] == -1) {
         break block
        }
        $5_1 = HEAP32[$0_1 + 148 >> 2];
        if (($5_1 | 0) <= 0) {
         break block1
        }
        $6_1 = $0_1;
        $0_1 = HEAP32[$1_1 >> 2];
        HEAP32[$6_1 + 144 >> 2] = ($0_1 | 0) <= 0 ? 1 : $0_1 >>> 0 < $5_1 >>> 0 ? $0_1 : $5_1;
        $5_1 = HEAP32[$3_1 >> 2] + 1 | 0;
       }
       HEAP32[$3_1 >> 2] = $5_1;
       global$0 = $2_1 + 32 | 0;
       break block2;
      }
      $120(1050384);
      wasm2js_trap();
     }
     HEAP32[$2_1 + 8 >> 2] = 1;
     HEAP32[$2_1 + 12 >> 2] = $5_1;
     HEAP32[$2_1 + 24 >> 2] = $2_1 + 12;
     HEAP32[$2_1 + 28 >> 2] = 2;
     HEAP32[$2_1 + 16 >> 2] = $2_1 + 8;
     HEAP32[$2_1 + 20 >> 2] = 2;
     $107(1048797, $2_1 + 16 | 0, 1050400);
     wasm2js_trap();
    }
    $80();
    wasm2js_trap();
   }
  }
  global$0 = $4_1 + 16 | 0;
 }
 
 function $65($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0, $3_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 + 12 >> 2] = $0_1;
  if ($0_1) {
   block1 : {
    $0_1 = $2_1 + 12 | 0;
    $1_1 = FUNCTION_TABLE[HEAP32[262612]](0) | 0;
    if ($1_1) {
     if (!HEAP32[$1_1 >> 2]) {
      HEAP32[$1_1 >> 2] = -1;
      $0_1 = HEAP32[$0_1 >> 2] - 1 | 0;
      block : {
       if ($0_1 >>> 0 >= HEAPU32[$1_1 + 12 >> 2]) {
        break block
       }
       $0_1 = HEAP32[$1_1 + 8 >> 2] + Math_imul($0_1, 372) | 0;
       if (HEAP32[$0_1 >> 2] == -1) {
        break block
       }
       HEAP8[$0_1 + 325 | 0] = 1;
       HEAP8[$0_1 + 326 | 0] = 1;
       HEAP8[$0_1 + 327 | 0] = 1;
       HEAP8[$0_1 + 309 | 0] = 1;
       HEAP16[$0_1 + 288 >> 1] = 720;
       if (HEAPU8[$0_1 + 357 | 0] == 1) {
        $3_1 = HEAP32[$0_1 + 264 >> 2];
        HEAP32[$0_1 + 264 >> 2] = ($3_1 | 0) <= 500 ? 500 : $3_1;
       }
       HEAP32[$0_1 + 156 >> 2] = 1e3;
       $3_1 = HEAP32[$1_1 >> 2] + 1 | 0;
      }
      HEAP32[$1_1 >> 2] = $3_1;
      break block1;
     }
     $120(1050304);
     wasm2js_trap();
    }
    $80();
    wasm2js_trap();
   }
  }
  global$0 = $2_1 + 16 | 0;
 }
 
 function $66($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 >> 2] = $0_1;
  block : {
   if (!$0_1) {
    $0_1 = $3(1050252, 2);
    break block;
   }
   $4_1 = $2_1 + 4 | 0;
   $3_1 = global$0 - 16 | 0;
   global$0 = $3_1;
   block4 : {
    $0_1 = FUNCTION_TABLE[HEAP32[262612]](0) | 0;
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
         $1_1 = HEAP32[$0_1 + 8 >> 2] + Math_imul($1_1, 372) | 0;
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
        $1_1 = $73(2, 1);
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
      $122(1050320);
      wasm2js_trap();
     }
     $96(1, 2);
     wasm2js_trap();
    }
    $80();
    wasm2js_trap();
   }
   $0_1 = $3(HEAP32[$2_1 + 8 >> 2], HEAP32[$2_1 + 12 >> 2]);
   $4($4_1, 1, 1);
  }
  global$0 = $2_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $67($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = Math_fround(0), $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0.0, $13_1 = 0.0, $14_1 = 0, $15_1 = 0.0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = 0, $21_1 = Math_fround(0), $22_1 = 0, $23_1 = 0, $24_1 = 0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28_1 = 0, $29_1 = 0, $30_1 = Math_fround(0), $31_1 = Math_fround(0), $32_1 = 0, $33_1 = 0, $34_1 = Math_fround(0), $35_1 = 0, $36_1 = 0, $37_1 = 0.0, $38_1 = Math_fround(0), $39_1 = 0, $40_1 = 0, $41_1 = 0, $42_1 = 0, $43_1 = 0, $44_1 = 0, $45_1 = 0, $46_1 = 0, $47_1 = 0, $48_1 = 0, $49_1 = 0, $50_1 = 0, $51_1 = 0, $52_1 = 0, $53_1 = 0, $54_1 = 0, $55_1 = 0, $56_1 = 0, $57_1 = 0, $58_1 = 0, $59_1 = 0, $60_1 = 0, $61_1 = 0, $62_1 = 0, $63_1 = Math_fround(0), $64_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $41_1 = global$0 - 48 | 0;
  global$0 = $41_1;
  HEAP32[$41_1 + 8 >> 2] = $1_1;
  HEAP32[$41_1 + 4 >> 2] = $0_1;
  HEAP32[$41_1 + 12 >> 2] = $2_1;
  block : {
   if (!$0_1) {
    $0_1 = $3(1050252, 2);
    break block;
   }
   HEAP32[$41_1 + 40 >> 2] = $41_1 + 12;
   HEAP32[$41_1 + 36 >> 2] = $41_1 + 8;
   HEAP32[$41_1 + 32 >> 2] = $41_1 + 47;
   HEAP32[$41_1 + 28 >> 2] = $41_1 + 4;
   $61_1 = $41_1 + 16 | 0;
   $1_1 = $41_1 + 28 | 0;
   $50_1 = global$0 - 16 | 0;
   global$0 = $50_1;
   block261 : {
    block1 : {
     $48_1 = FUNCTION_TABLE[HEAP32[262612]](0) | 0;
     if (!$48_1) {
      break block1
     }
     block3 : {
      if (!HEAP32[$48_1 >> 2]) {
       HEAP32[$48_1 >> 2] = -1;
       block4 : {
        block2 : {
         $0_1 = HEAP32[HEAP32[$1_1 >> 2] >> 2] - 1 | 0;
         if ($0_1 >>> 0 < HEAPU32[$48_1 + 12 >> 2]) {
          $4_1 = HEAP32[$48_1 + 8 >> 2] + Math_imul($0_1, 372) | 0;
          if (HEAP32[$4_1 >> 2] != -1) {
           break block2
          }
         }
         $0_1 = 2;
         $1_1 = $73(2, 1);
         if (!$1_1) {
          break block3
         }
         HEAP8[$1_1 | 0] = 123;
         HEAP8[$1_1 + 1 | 0] = 125;
         HEAP32[$48_1 >> 2] = HEAP32[$48_1 >> 2] + 1;
         HEAP32[$50_1 + 12 >> 2] = 2;
         HEAP32[$50_1 + 8 >> 2] = $1_1;
         break block4;
        }
        $10_1 = HEAP32[HEAP32[$1_1 + 8 >> 2] >> 2];
        $11_1 = ($10_1 | 0) != -1;
        $8_1 = HEAP32[HEAP32[$1_1 + 12 >> 2] >> 2];
        $5_1 = ($8_1 | 0) != -1;
        $3_1 = global$0 - 496 | 0;
        global$0 = $3_1;
        HEAP32[$4_1 + 44 >> 2] = 0;
        HEAP32[$4_1 + 340 >> 2] = HEAP32[$4_1 + 340 >> 2] + 1;
        $0_1 = HEAPU8[$4_1 + 368 | 0];
        HEAP8[$4_1 + 368 | 0] = $0_1 - (($0_1 | 0) != 0);
        $0_1 = HEAP32[$4_1 + 20 >> 2];
        if ($0_1) {
         $16_1 = Math_imul($0_1, 12);
         $0_1 = HEAP32[$4_1 + 16 >> 2] + 9 | 0;
         while (1) {
          $1_1 = HEAPU8[$0_1 | 0];
          HEAP8[$0_1 | 0] = $1_1 - (($1_1 | 0) != 0);
          $0_1 = $0_1 + 12 | 0;
          $16_1 = $16_1 - 12 | 0;
          if ($16_1) {
           continue
          }
          break;
         };
        }
        $20_1 = $4_1 + 12 | 0;
        $0_1 = HEAP32[$20_1 + 8 >> 2];
        if ($0_1) {
         block5 : {
          $2_1 = HEAP32[$20_1 + 4 >> 2];
          $14_1 = $2_1 + 21 | 0;
          while (1) {
           if (!HEAPU8[$14_1 - 12 | 0]) {
            if ($0_1 >>> 0 > $26_1 + 1 >>> 0) {
             $0_1 = $0_1 + ($26_1 ^ -1) | 0;
             while (1) {
              if (HEAPU8[$14_1 | 0]) {
               $22_1 = $2_1 + Math_imul($26_1, 12) | 0;
               $9_1 = $14_1 - 9 | 0;
               HEAP32[$22_1 + 8 >> 2] = HEAP32[$9_1 + 8 >> 2];
               $1_1 = HEAP32[$9_1 + 4 >> 2];
               HEAP32[$22_1 >> 2] = HEAP32[$9_1 >> 2];
               HEAP32[$22_1 + 4 >> 2] = $1_1;
               $26_1 = $26_1 + 1 | 0;
              }
              $14_1 = $14_1 + 12 | 0;
              $0_1 = $0_1 - 1 | 0;
              if ($0_1) {
               continue
              }
              break;
             };
            }
            HEAP32[$20_1 + 8 >> 2] = $26_1;
            break block5;
           }
           $14_1 = $14_1 + 12 | 0;
           $26_1 = $26_1 + 1 | 0;
           if (($0_1 | 0) != ($26_1 | 0)) {
            continue
           }
           break;
          };
         }
        }
        $2_1 = $3_1 + 8 | 0;
        $9_1 = $3_1 + 16 | 4;
        $0_1 = 210;
        while (1) {
         $1_1 = $0_1 + $4_1 | 0;
         $22_1 = HEAPU8[$1_1 | 0];
         HEAP8[$1_1 | 0] = $22_1 - (($22_1 | 0) != 0);
         $0_1 = $0_1 + 108 | 0;
         if (($0_1 | 0) != 426) {
          continue
         }
         break;
        };
        HEAP32[$3_1 + 12 >> 2] = $8_1;
        HEAP32[$3_1 + 8 >> 2] = $5_1;
        HEAP32[$3_1 + 4 >> 2] = $10_1;
        HEAP32[$3_1 >> 2] = $11_1;
        $20_1 = 0;
        $0_1 = $3_1;
        $16_1 = 1;
        while (1) {
         if (HEAP32[$0_1 >> 2] == 1) {
          $13($4_1, $20_1, HEAP32[$0_1 + 4 >> 2])
         }
         $20_1 = 1;
         $1_1 = $16_1 & 1;
         $16_1 = 0;
         $0_1 = $2_1;
         if ($1_1) {
          continue
         }
         break;
        };
        block260 : {
         block259 : {
          block10 : {
           block11 : {
            block14 : {
             block8 : {
              block6 : {
               $0_1 = HEAPU8[$4_1 + 369 | 0];
               if (!$0_1) {
                block12 : {
                 block7 : {
                  block9 : {
                   $0_1 = HEAPU8[$4_1 + 366 | 0];
                   if (!$0_1) {
                    $40_1 = $4_1 + 120 | 0;
                    switch (HEAPU8[$4_1 + 360 | 0] - 1 | 0) {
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
                   HEAP8[$4_1 + 366 | 0] = $0_1 - 1;
                   break block10;
                  }
                  $0_1 = HEAPU16[$4_1 + 352 >> 1];
                  $1_1 = HEAPU8[$4_1 + 365 | 0];
                  if (($1_1 | 0) != 1) {
                   break block11
                  }
                  if (($0_1 & 65535) == ((($1_1 | 0) == 1 ? 111 : 95) | 0)) {
                   break block12
                  }
                  break block11;
                 }
                 $0_1 = HEAPU8[$4_1 + 367 | 0];
                 block13 : {
                  if ($0_1) {
                   $0_1 = $0_1 - 1 | 0;
                   HEAP8[$4_1 + 367 | 0] = $0_1;
                   if ((($0_1 & 255) >>> 0) % 3 | 0) {
                    break block13
                   }
                  }
                  $46($4_1, 0);
                  $46($4_1, 1);
                  $42($4_1);
                 }
                 if (HEAPU16[$4_1 + 352 >> 1] != 62) {
                  break block14
                 }
                 $17_1 = 1;
                 while (1) {
                  $1_1 = Math_imul($16_1, 108) + $40_1 | 0;
                  block15 : {
                   if (HEAP32[$1_1 + 24 >> 2] <= 0) {
                    break block15
                   }
                   if (HEAPU8[$1_1 + 95 | 0] == 14) {
                    break block15
                   }
                   $0_1 = HEAPU8[$4_1 + 323 | 0] != 14;
                   if (((HEAPU8[$4_1 + 215 | 0] == 14 ? ($0_1 ? 1 : -1) : $0_1 ? -1 : 0) & 255) != ($16_1 & 255)) {
                    break block15
                   }
                   HEAP16[$1_1 + 100 >> 1] = 0;
                   HEAP8[$1_1 + 82 | 0] = 0;
                   HEAP16[$1_1 + 62 >> 1] = 0;
                   HEAP16[$1_1 + 64 >> 1] = 0;
                   HEAP8[$1_1 + 95 | 0] = 13;
                   HEAP8[$1_1 + 85 | 0] = 0;
                   HEAP32[$1_1 + 44 >> 2] = HEAP32[$1_1 + 44 >> 2] + 1;
                  }
                  $16_1 = 1;
                  $0_1 = $17_1 & 1;
                  $17_1 = 0;
                  if ($0_1) {
                   continue
                  }
                  break;
                 };
                 break block14;
                }
                $16($4_1, 1050856, 10);
                $0_1 = HEAPU16[$4_1 + 352 >> 1];
                break block11;
               }
               HEAP8[$4_1 + 369 | 0] = $0_1 - 1;
               break block10;
              }
              HEAP32[$3_1 + 16 >> 2] = 0;
              HEAP32[$3_1 + 20 >> 2] = 0;
              $58_1 = $4_1 + 48 | 0;
              $51_1 = $3_1 + 473 | 0;
              $52_1 = $3_1 + 489 | 0;
              $59_1 = $3_1 + 128 | 0;
              $23_1 = $3_1 + 232 | 0;
              $17_1 = $3_1 + 16 | 0;
              $0_1 = $3_1;
              while (1) {
               block16 : {
                if (HEAP32[$0_1 >> 2] == 1) {
                 $0_1 = HEAP32[$0_1 + 4 >> 2];
                 break block16;
                }
                block57 : {
                 block51 : {
                  block21 : {
                   block44 : {
                    block41 : {
                     block40 : {
                      block62 : {
                       block53 : {
                        block52 : {
                         block61 : {
                          block22 : {
                           block20 : {
                            block17 : {
                             $0_1 = HEAPU8[$4_1 + 359 | 0];
                             if (($0_1 | 0) == 3) {
                              $1_1 = HEAPU8[$4_1 + 364 | 0];
                              if (($1_1 | 0) != 4) {
                               break block17
                              }
                             }
                             block18 : {
                              if (HEAPU8[$4_1 + 354 | 0] == 1) {
                               HEAP8[$3_1 + 232 | 0] = HEAPU8[$4_1 + 355 | 0];
                               HEAP8[$3_1 + 120 | 0] = HEAPU8[$4_1 + 356 | 0];
                               $32_1 = HEAPU8[$23_1 | 0];
                               break block18;
                              }
                              $5_1 = 0;
                              block19 : {
                               if ($0_1) {
                                break block19
                               }
                               if (HEAP8[$4_1 + 357 | 0] & 1) {
                                break block19
                               }
                               $0_1 = HEAPU8[(Math_imul($16_1, 108) + $4_1 | 0) + 216 | 0] - 5 & 255;
                               if ($0_1 >>> 0 > 12) {
                                break block19
                               }
                               $5_1 = HEAP32[($0_1 << 2) + 1052600 >> 2];
                              }
                              $0_1 = HEAPU8[$4_1 + 363 | 0] + $5_1 | 0;
                              $32_1 = $0_1 >>> 0 >= 8 ? 8 : $0_1;
                             }
                             $49_1 = $16_1 ^ 1;
                             HEAP32[$3_1 + 116 >> 2] = $49_1;
                             $18_1 = Math_imul($16_1, 108) + $40_1 | 0;
                             $0_1 = $18_1;
                             $53_1 = HEAP32[$0_1 >> 2];
                             $54_1 = HEAP32[$0_1 + 4 >> 2];
                             $55_1 = HEAP32[$0_1 + 56 >> 2];
                             $0_1 = HEAPU8[$0_1 + 87 | 0] | HEAPU8[$0_1 + 88 | 0] << 8 | (HEAPU8[$0_1 + 89 | 0] << 16 | HEAPU8[$0_1 + 90 | 0] << 24);
                             $43_1 = HEAPU8[$18_1 + 91 | 0] | HEAPU8[$18_1 + 92 | 0] << 8 | (HEAPU8[$18_1 + 93 | 0] << 16 | HEAPU8[$18_1 + 94 | 0] << 24);
                             $56_1 = HEAP32[$18_1 + 48 >> 2];
                             $33_1 = HEAP32[$18_1 + 52 >> 2];
                             $35_1 = HEAP32[$18_1 + 76 >> 2];
                             $64_1 = HEAPU16[$18_1 + 74 >> 1];
                             $47_1 = HEAPU16[$18_1 + 66 >> 1] | HEAPU16[$18_1 + 68 >> 1] << 16;
                             $6_1 = HEAPU16[$18_1 + 70 >> 1] | HEAPU16[$18_1 + 72 >> 1] << 16;
                             $14_1 = HEAPU8[$18_1 + 85 | 0] | HEAPU8[$18_1 + 86 | 0] << 8;
                             $23_1 = HEAPU8[$18_1 + 84 | 0];
                             $36_1 = HEAPU16[$18_1 + 104 >> 1];
                             $39_1 = HEAPU8[$18_1 + 83 | 0];
                             $44_1 = HEAPU8[$18_1 + 102 | 0];
                             $24_1 = HEAPU8[$18_1 + 103 | 0];
                             $26_1 = HEAPU8[$18_1 + 101 | 0];
                             $46_1 = HEAPU8[$18_1 + 100 | 0];
                             $42_1 = HEAPU8[$18_1 + 81 | 0] | HEAPU8[$18_1 + 82 | 0] << 8;
                             $62_1 = HEAP32[$18_1 + 44 >> 2];
                             $45_1 = HEAPU16[$18_1 + 62 >> 1] | HEAPU16[$18_1 + 64 >> 1] << 16;
                             $28_1 = HEAP32[$18_1 + 40 >> 2];
                             $60_1 = HEAPU8[$18_1 + 95 | 0];
                             $29_1 = HEAPU16[$18_1 + 60 >> 1];
                             $27_1 = HEAP32[$18_1 + 24 >> 2];
                             $25_1 = HEAP32[$18_1 + 28 >> 2];
                             $19_1 = HEAP32[$18_1 + 32 >> 2];
                             $22_1 = HEAP32[$18_1 + 36 >> 2];
                             $10_1 = HEAP32[$18_1 + 96 >> 2];
                             $11_1 = HEAP32[$18_1 + 8 >> 2];
                             $8_1 = HEAP32[$18_1 + 12 >> 2];
                             $5_1 = HEAP32[$18_1 + 16 >> 2];
                             $1_1 = HEAP32[$18_1 + 20 >> 2];
                             HEAP8[$3_1 + 200 | 0] = HEAPU8[$18_1 + 80 | 0];
                             HEAP32[$3_1 + 136 >> 2] = $5_1;
                             HEAP32[$3_1 + 140 >> 2] = $1_1;
                             HEAP32[$3_1 + 128 >> 2] = $11_1;
                             HEAP32[$3_1 + 132 >> 2] = $8_1;
                             HEAP32[$3_1 + 216 >> 2] = $10_1;
                             HEAP32[$3_1 + 152 >> 2] = $19_1;
                             HEAP32[$3_1 + 156 >> 2] = $22_1;
                             HEAP32[$3_1 + 144 >> 2] = $27_1;
                             HEAP32[$3_1 + 148 >> 2] = $25_1;
                             HEAP16[$3_1 + 180 >> 1] = $29_1;
                             HEAP8[$3_1 + 215 | 0] = $60_1;
                             HEAP32[$3_1 + 160 >> 2] = $28_1;
                             HEAP16[$3_1 + 182 >> 1] = $45_1;
                             HEAP16[$3_1 + 184 >> 1] = $45_1 >>> 16;
                             HEAP32[$3_1 + 164 >> 2] = $62_1;
                             HEAP8[$3_1 + 201 | 0] = $42_1;
                             HEAP8[$3_1 + 202 | 0] = $42_1 >>> 8;
                             HEAP8[$3_1 + 220 | 0] = $46_1;
                             HEAP8[$3_1 + 221 | 0] = $26_1;
                             HEAP8[$3_1 + 223 | 0] = $24_1;
                             HEAP8[$3_1 + 222 | 0] = $44_1;
                             HEAP8[$3_1 + 203 | 0] = $39_1;
                             HEAP16[$3_1 + 224 >> 1] = $36_1;
                             HEAP8[$3_1 + 204 | 0] = $23_1;
                             HEAP8[$3_1 + 205 | 0] = $14_1;
                             HEAP8[$3_1 + 206 | 0] = $14_1 >>> 8;
                             HEAP16[$3_1 + 186 >> 1] = $47_1;
                             HEAP16[$3_1 + 188 >> 1] = $47_1 >>> 16;
                             HEAP16[$3_1 + 190 >> 1] = $6_1;
                             HEAP16[$3_1 + 192 >> 1] = $6_1 >>> 16;
                             HEAP16[$3_1 + 194 >> 1] = $64_1;
                             HEAP32[$3_1 + 196 >> 2] = $35_1;
                             HEAP32[$3_1 + 168 >> 2] = $56_1;
                             HEAP32[$3_1 + 172 >> 2] = $33_1;
                             HEAP8[$3_1 + 207 | 0] = $0_1;
                             HEAP8[$3_1 + 208 | 0] = $0_1 >>> 8;
                             HEAP8[$3_1 + 209 | 0] = $0_1 >>> 16;
                             HEAP8[$3_1 + 210 | 0] = $0_1 >>> 24;
                             HEAP8[$3_1 + 211 | 0] = $43_1;
                             HEAP8[$3_1 + 212 | 0] = $43_1 >>> 8;
                             HEAP8[$3_1 + 213 | 0] = $43_1 >>> 16;
                             HEAP8[$3_1 + 214 | 0] = $43_1 >>> 24;
                             HEAP32[$3_1 + 176 >> 2] = $55_1;
                             HEAP32[$3_1 + 120 >> 2] = $53_1;
                             HEAP32[$3_1 + 124 >> 2] = $54_1;
                             $57_1 = Math_imul($49_1, 108) + $40_1 | 0;
                             $0_1 = $57_1;
                             $35_1 = HEAP32[$0_1 >> 2];
                             $23_1 = HEAP32[$0_1 + 4 >> 2];
                             $36_1 = HEAP32[$0_1 + 56 >> 2];
                             $6_1 = HEAPU8[$0_1 + 87 | 0] | HEAPU8[$0_1 + 88 | 0] << 8 | (HEAPU8[$0_1 + 89 | 0] << 16 | HEAPU8[$0_1 + 90 | 0] << 24);
                             $14_1 = HEAPU8[$0_1 + 91 | 0] | HEAPU8[$0_1 + 92 | 0] << 8 | (HEAPU8[$0_1 + 93 | 0] << 16 | HEAPU8[$0_1 + 94 | 0] << 24);
                             $39_1 = HEAP32[$0_1 + 48 >> 2];
                             $24_1 = HEAP32[$0_1 + 52 >> 2];
                             $26_1 = HEAP32[$0_1 + 76 >> 2];
                             $28_1 = HEAPU16[$0_1 + 74 >> 1];
                             $49_1 = HEAPU16[$0_1 + 70 >> 1] | HEAPU16[$0_1 + 72 >> 1] << 16;
                             $29_1 = HEAPU16[$0_1 + 68 >> 1];
                             $53_1 = HEAPU8[$0_1 + 85 | 0] | HEAPU8[$0_1 + 86 | 0] << 8;
                             $27_1 = HEAPU8[$0_1 + 84 | 0];
                             $54_1 = HEAPU16[$0_1 + 66 >> 1];
                             $25_1 = HEAPU16[$0_1 + 104 >> 1];
                             $19_1 = HEAPU16[$0_1 + 102 >> 1];
                             $22_1 = HEAPU16[$0_1 + 82 >> 1];
                             $55_1 = HEAPU8[$0_1 + 101 | 0];
                             $47_1 = HEAP32[$0_1 + 44 >> 2];
                             $43_1 = HEAPU16[$0_1 + 62 >> 1];
                             $56_1 = HEAPU16[$0_1 + 64 >> 1];
                             $10_1 = HEAP32[$0_1 + 40 >> 2];
                             $18_1 = HEAPU8[$0_1 + 95 | 0];
                             $11_1 = HEAPU16[$0_1 + 60 >> 1];
                             $42_1 = HEAPU8[$0_1 + 97 | 0] | HEAPU8[$0_1 + 98 | 0] << 8 | (HEAPU8[$0_1 + 99 | 0] << 16 | HEAPU8[$0_1 + 100 | 0] << 24);
                             $8_1 = HEAP32[$0_1 + 24 >> 2];
                             $5_1 = HEAP32[$0_1 + 28 >> 2];
                             $1_1 = HEAP32[$0_1 + 32 >> 2];
                             $0_1 = HEAP32[$0_1 + 36 >> 2];
                             $33_1 = HEAPU8[$57_1 + 81 | 0];
                             $45_1 = HEAPU8[$57_1 + 96 | 0];
                             $21_1 = HEAPF32[$57_1 + 8 >> 2];
                             $34_1 = HEAPF32[$57_1 + 12 >> 2];
                             $7_1 = HEAPF32[$57_1 + 16 >> 2];
                             $30_1 = HEAPF32[$57_1 + 20 >> 2];
                             HEAP8[$3_1 + 312 | 0] = HEAPU8[$57_1 + 80 | 0];
                             HEAPF32[$3_1 + 252 >> 2] = $30_1;
                             HEAPF32[$3_1 + 248 >> 2] = $7_1;
                             HEAPF32[$3_1 + 244 >> 2] = $34_1;
                             HEAPF32[$3_1 + 240 >> 2] = $21_1;
                             HEAP8[$3_1 + 328 | 0] = $45_1;
                             HEAP8[$3_1 + 313 | 0] = $33_1;
                             HEAP32[$3_1 + 264 >> 2] = $1_1;
                             HEAP32[$3_1 + 268 >> 2] = $0_1;
                             HEAP32[$3_1 + 256 >> 2] = $8_1;
                             HEAP32[$3_1 + 260 >> 2] = $5_1;
                             HEAP8[$3_1 + 329 | 0] = $42_1;
                             HEAP8[$3_1 + 330 | 0] = $42_1 >>> 8;
                             HEAP8[$3_1 + 331 | 0] = $42_1 >>> 16;
                             HEAP8[$3_1 + 332 | 0] = $42_1 >>> 24;
                             HEAP16[$3_1 + 292 >> 1] = $11_1;
                             HEAP8[$3_1 + 327 | 0] = $18_1;
                             HEAP32[$3_1 + 272 >> 2] = $10_1;
                             HEAP16[$3_1 + 296 >> 1] = $56_1;
                             HEAP16[$3_1 + 294 >> 1] = $43_1;
                             HEAP32[$3_1 + 276 >> 2] = $47_1;
                             HEAP8[$3_1 + 333 | 0] = $55_1;
                             HEAP16[$3_1 + 314 >> 1] = $22_1;
                             HEAP16[$3_1 + 334 >> 1] = $19_1;
                             HEAP16[$3_1 + 336 >> 1] = $25_1;
                             HEAP16[$3_1 + 298 >> 1] = $54_1;
                             HEAP8[$3_1 + 316 | 0] = $27_1;
                             HEAP8[$3_1 + 317 | 0] = $53_1;
                             HEAP8[$3_1 + 318 | 0] = $53_1 >>> 8;
                             HEAP16[$3_1 + 300 >> 1] = $29_1;
                             HEAP16[$3_1 + 302 >> 1] = $49_1;
                             HEAP16[$3_1 + 304 >> 1] = $49_1 >>> 16;
                             HEAP16[$3_1 + 306 >> 1] = $28_1;
                             HEAP32[$3_1 + 308 >> 2] = $26_1;
                             HEAP32[$3_1 + 280 >> 2] = $39_1;
                             HEAP32[$3_1 + 284 >> 2] = $24_1;
                             HEAP8[$3_1 + 319 | 0] = $6_1;
                             HEAP8[$3_1 + 320 | 0] = $6_1 >>> 8;
                             HEAP8[$3_1 + 321 | 0] = $6_1 >>> 16;
                             HEAP8[$3_1 + 322 | 0] = $6_1 >>> 24;
                             HEAP8[$3_1 + 323 | 0] = $14_1;
                             HEAP8[$3_1 + 324 | 0] = $14_1 >>> 8;
                             HEAP8[$3_1 + 325 | 0] = $14_1 >>> 16;
                             HEAP8[$3_1 + 326 | 0] = $14_1 >>> 24;
                             HEAP32[$3_1 + 288 >> 2] = $36_1;
                             HEAP32[$3_1 + 232 >> 2] = $35_1;
                             HEAP32[$3_1 + 236 >> 2] = $23_1;
                             $35_1 = $58_1 + Math_imul($16_1, 36) | 0;
                             $135($3_1 + 340 | 0, $35_1, 36);
                             $27_1 = HEAPU8[$3_1 + 216 | 0];
                             $11($3_1 + 376 | 0, $27_1);
                             $0_1 = HEAP32[$4_1 + 348 >> 2];
                             $0_1 = $0_1 << 13 ^ $0_1;
                             $0_1 = $0_1 >>> 17 ^ $0_1;
                             $5_1 = $0_1 << 5 ^ $0_1;
                             $0_1 = $5_1 << 13 ^ $5_1;
                             $0_1 = $0_1 >>> 17 ^ $0_1;
                             $1_1 = $0_1 << 5 ^ $0_1;
                             HEAP32[$4_1 + 348 >> 2] = $1_1;
                             $25_1 = HEAPU16[$3_1 + 368 >> 1];
                             HEAP16[$3_1 + 368 >> 1] = $25_1 - (($25_1 | 0) != 0);
                             $0_1 = HEAPU16[$3_1 + 372 >> 1];
                             $23_1 = $0_1 - (($0_1 | 0) != 0) | 0;
                             HEAP16[$3_1 + 372 >> 1] = $23_1;
                             $0_1 = HEAPU16[$3_1 + 370 >> 1];
                             $14_1 = $0_1 - (($0_1 | 0) != 0) | 0;
                             HEAP16[$3_1 + 370 >> 1] = $14_1;
                             $36_1 = ($1_1 >>> 8 >>> 0) % 100 | 0;
                             $24_1 = ($5_1 >>> 8 >>> 0) % 100 | 0;
                             if (($60_1 | 0) != 21) {
                              $7_1 = Math_fround($21_1 - HEAPF32[$3_1 + 128 >> 2]);
                              $8_1 = $7_1 >= Math_fround(0.0);
                              $0_1 = $8_1 ? 1 : 2;
                              $31_1 = Math_fround(Math_abs($7_1));
                              if ($60_1 >>> 0 >= 4) {
                               if (($60_1 | 0) == 5) {
                                break block20
                               }
                               $0_1 = 0;
                               if (!($46_1 & 1)) {
                                break block21
                               }
                               if (($62_1 | 0) == HEAP32[$3_1 + 364 >> 2]) {
                                break block21
                               }
                               HEAP32[$3_1 + 364 >> 2] = $62_1;
                               if ($32_1 >>> 0 > 8) {
                                break block22
                               }
                               if ($24_1 >>> 0 >= HEAPU32[($32_1 << 2) + 1050452 >> 2]) {
                                break block21
                               }
                               $8_1 = global$0 - 16 | 0;
                               global$0 = $8_1;
                               $11_1 = $3_1 + 120 | 0;
                               $5_1 = HEAPU8[$11_1 + 101 | 0];
                               block28 : {
                                block36 : {
                                 block31 : {
                                  block37 : {
                                   block32 : {
                                    block33 : {
                                     block29 : {
                                      block35 : {
                                       block27 : {
                                        block24 : {
                                         block23 : {
                                          if (HEAP32[$11_1 + 32 >> 2] <= 99) {
                                           $1_1 = HEAPU8[$11_1 + 95 | 0];
                                           break block23;
                                          }
                                          block25 : {
                                           if (!($5_1 & 1)) {
                                            block26 : {
                                             $1_1 = HEAPU8[$11_1 + 95 | 0];
                                             switch ($1_1 - 7 | 0) {
                                             case 0:
                                              break block24;
                                             case 1:
                                              break block25;
                                             default:
                                              break block26;
                                             };
                                            }
                                            switch ($1_1 - 15 | 0) {
                                            case 0:
                                             break block27;
                                            case 2:
                                             break block29;
                                            default:
                                             break block28;
                                            };
                                           }
                                           $1_1 = HEAPU8[$11_1 + 95 | 0];
                                           if ($36_1 >>> 0 >= ($32_1 << 3) + 25 >>> 0) {
                                            break block23
                                           }
                                           if (($1_1 | 0) == 15) {
                                            break block23
                                           }
                                           $0_1 = HEAPU8[$11_1 + 81 | 0] < 2 ? 256 : HEAP8[$11_1 + 97 | 0] & 1 ? 256 : 264;
                                           break block28;
                                          }
                                          $1_1 = HEAPU16[$11_1 + 74 >> 1];
                                          block30 : {
                                           if (!HEAPU8[$11_1 + 97 | 0]) {
                                            break block30
                                           }
                                           if ($1_1) {
                                            break block30
                                           }
                                           if ($36_1 >>> 0 < 40) {
                                            break block31
                                           }
                                          }
                                          if ($1_1) {
                                           break block28
                                          }
                                          if ($36_1 >>> 0 < 40) {
                                           break block32
                                          }
                                          break block28;
                                         }
                                         block34 : {
                                          switch ($1_1 - 7 | 0) {
                                          case 0:
                                           break block24;
                                          case 1:
                                           break block33;
                                          default:
                                           break block34;
                                          };
                                         }
                                         switch ($1_1 - 15 | 0) {
                                         case 0:
                                          break block27;
                                         case 2:
                                          break block29;
                                         default:
                                          break block28;
                                         };
                                        }
                                        if ($36_1 >>> 0 > 44) {
                                         break block35
                                        }
                                        if (HEAPU8[$11_1 + 83 | 0] >= 2) {
                                         break block35
                                        }
                                        break block36;
                                       }
                                       if ($36_1 >>> 0 > 44) {
                                        break block35
                                       }
                                       if (HEAPU8[$11_1 + 83 | 0] < 2) {
                                        break block36
                                       }
                                      }
                                      $0_1 = $36_1 >>> 0 < 85 ? 32 : $32_1 >>> 0 < 2 ? 32 : 40;
                                      break block28;
                                     }
                                     $0_1 = 32;
                                     break block28;
                                    }
                                    $5_1 = $5_1 | $36_1 >>> 0 < 40;
                                    $1_1 = !HEAPU16[$11_1 + 74 >> 1];
                                    if ($1_1 & HEAPU8[$11_1 + 97 | 0] == 1) {
                                     break block37
                                    }
                                    if (!($1_1 & $5_1)) {
                                     break block28
                                    }
                                   }
                                   $0_1 = HEAPU8[$11_1 + 96 | 0];
                                   block38 : {
                                    if ($0_1 >>> 0 > 13) {
                                     break block38
                                    }
                                    if (!(1 << $0_1 & 8591)) {
                                     break block38
                                    }
                                    $0_1 = 72;
                                    if (($36_1 >>> 0) % 5 >>> 0 < 2) {
                                     break block28
                                    }
                                   }
                                   $0_1 = 64;
                                   break block28;
                                  }
                                  if (!($5_1 & 1)) {
                                   break block28
                                  }
                                 }
                                 $9($8_1 + 8 | 0, $11_1, $31_1, $36_1);
                                 $0_1 = HEAP32[$8_1 + 8 >> 2] & 1 ? HEAP32[$8_1 + 12 >> 2] : 0;
                                 break block28;
                                }
                                $0_1 = ($36_1 >>> 0) % 3 | 0 ? 16 : 24;
                               }
                               global$0 = $8_1 + 16 | 0;
                               break block21;
                              }
                              block45 : {
                               block42 : {
                                block39 : {
                                 block43 : {
                                  if (($60_1 | 0) != 3) {
                                   if ($31_1 < Math_fround(150.0)) {
                                    break block39
                                   }
                                   switch ($18_1 - 25 | 0) {
                                   case 0:
                                   case 4:
                                    break block40;
                                   case 1:
                                    break block41;
                                   case 2:
                                   case 3:
                                    break block42;
                                   default:
                                    break block43;
                                   };
                                  }
                                  $1_1 = HEAPU8[$3_1 + 375 | 0];
                                  $21_1 = HEAPF32[$3_1 + 132 >> 2];
                                  $7_1 = HEAPF32[$3_1 + 140 >> 2];
                                  if ($64_1) {
                                   break block44
                                  }
                                  if (!($1_1 & 1)) {
                                   break block44
                                  }
                                  if ($44_1 & 1) {
                                   break block44
                                  }
                                  if (!($7_1 > Math_fround(-2.0))) {
                                   break block44
                                  }
                                  if ($21_1 < Math_fround(236.0)) {
                                   break block45
                                  }
                                  break block44;
                                 }
                                 if (($18_1 | 0) != 10) {
                                  break block41
                                 }
                                 if ($33_1) {
                                  break block40
                                 }
                                 if (!($31_1 < Math_fround(260.0))) {
                                  break block41
                                 }
                                 break block40;
                                }
                                if ($18_1 >>> 0 > 29) {
                                 break block41
                                }
                                if (1 << $18_1 & 1041205120) {
                                 break block40
                                }
                                break block41;
                               }
                               if ($31_1 < Math_fround(280.0)) {
                                break block40
                               }
                               break block41;
                              }
                              $28($3_1 + 480 | 0, $27_1);
                              block50 : {
                               block46 : {
                                switch (HEAPU16[$3_1 + 480 >> 1] - 1 | 0) {
                                default:
                                 if (!($31_1 >= Math_fround(60.0))) {
                                  break block44
                                 }
                                 if (!($31_1 < Math_fround(210.0))) {
                                  break block44
                                 }
                                 break block50;
                                case 1:
                                 if (!($31_1 < Math_fround(110.0))) {
                                  break block44
                                 }
                                 break block50;
                                case 2:
                                 if (!($31_1 > Math_fround(90.0))) {
                                  break block44
                                 }
                                 break block50;
                                case 0:
                                 break block46;
                                };
                               }
                               if (!($31_1 < Math_fround(120.0))) {
                                break block44
                               }
                              }
                              if ($24_1 >>> 0 >= ($32_1 >>> 1 | 0) + 3 >>> 0) {
                               break block44
                              }
                              HEAP8[$3_1 + 375 | 0] = 0;
                              $135($35_1, $3_1 + 340 | 0, 36);
                              $0_1 = 72;
                              break block51;
                             }
                             if (($43_1 | 0) == 6) {
                              break block52
                             }
                             break block53;
                            }
                            $0_1 = 0;
                            block56 : {
                             switch ($1_1 - 1 | 0) {
                             case 0:
                              $0_1 = 8;
                              break block57;
                             case 1:
                              $0_1 = HEAPU32[$4_1 + 340 >> 2] % 70 >>> 0 < 2 ? 4 : 0;
                              break block57;
                             case 2:
                              break block56;
                             default:
                              break block57;
                             };
                            }
                            $21_1 = HEAPF32[(Math_imul($16_1, 108) + $40_1 | 0) + 8 >> 2];
                            $8_1 = Math_imul($16_1 ^ 1, 108) + $40_1 | 0;
                            $1_1 = 0;
                            $0_1 = HEAP32[$4_1 + 8 >> 2];
                            block58 : {
                             if (!$0_1) {
                              break block58
                             }
                             $5_1 = Math_imul($0_1, 40);
                             $0_1 = HEAP32[$4_1 + 4 >> 2];
                             while (1) {
                              block59 : {
                               if (HEAPU8[$0_1 + 34 | 0] == ($16_1 | 0)) {
                                break block59
                               }
                               if (!(Math_fround(Math_abs(Math_fround(HEAPF32[$0_1 >> 2] - $21_1))) < Math_fround(120.0))) {
                                break block59
                               }
                               $1_1 = 1;
                               break block58;
                              }
                              $0_1 = $0_1 + 40 | 0;
                              $5_1 = $5_1 - 40 | 0;
                              if ($5_1) {
                               continue
                              }
                              break;
                             };
                            }
                            $7_1 = HEAPF32[$8_1 + 8 >> 2];
                            $0_1 = HEAPU8[$8_1 + 95 | 0];
                            block60 : {
                             if (!(1 << $0_1 & 1041205120 ? $0_1 >>> 0 <= 29 : 0)) {
                              if ($1_1) {
                               break block60
                              }
                              break block61;
                             }
                             if (!$1_1 & (Math_fround(Math_abs(Math_fround($7_1 - $21_1))) < Math_fround(170.0) ^ -1)) {
                              break block61
                             }
                            }
                            $0_1 = (($47($8_1) & 255) != 2 ? 8 : 0) | ($7_1 >= $21_1 ? 1 : 2);
                            break block57;
                           }
                           $1_1 = $23_1 & 65535;
                           HEAP16[$3_1 + 372 >> 1] = $1_1 >>> 0 <= 8 ? 8 : $1_1;
                           $0_1 = $0_1 | HEAPU8[$3_1 + 374 | 0] << 3 & 8;
                           break block21;
                          }
                          $111($32_1, 9, 1050488);
                          wasm2js_trap();
                         }
                         $0_1 = 0;
                         break block57;
                        }
                        if ($32_1 >>> 0 <= 8) {
                         $0_1 = 32;
                         if ($24_1 >>> 0 >= HEAP32[($32_1 << 2) + 1050540 >> 2] >>> 1 >>> 0) {
                          break block53
                         }
                         break block62;
                        }
                        $111($32_1, 9, 1050732);
                        wasm2js_trap();
                       }
                       $0_1 = 0;
                      }
                      $135($35_1, $3_1 + 340 | 0, 36);
                      break block51;
                     }
                     if (($47_1 | 0) == HEAP32[$3_1 + 348 >> 2]) {
                      break block41
                     }
                     block64 : {
                      block63 : {
                       if ($32_1 >>> 0 <= 8) {
                        if ($43_1 >>> 0 < HEAPU16[($32_1 << 1) + 1050504 >> 1] >>> 1 >>> 0) {
                         break block41
                        }
                        HEAP32[$3_1 + 348 >> 2] = $47_1;
                        $5_1 = $32($45_1, $18_1) & 65535;
                        if (($47($3_1 + 232 | 0) & 255) != 3) {
                         if ($5_1 >>> 0 <= $43_1 >>> 0) {
                          break block41
                         }
                         $1_1 = $5_1 - $43_1 | 0;
                         $11_1 = $1_1 >>> 0 <= $5_1 >>> 0 ? $1_1 : 0;
                         $5_1 = $32_1 << 2;
                         $1_1 = HEAP32[$5_1 + 1050540 >> 2];
                         if ($1_1 >>> 0 > $24_1 >>> 0) {
                          break block63
                         }
                         if (($11_1 & 65535) >>> 0 >= 12) {
                          break block41
                         }
                         if ($24_1 >>> 0 >= $1_1 + HEAP32[$5_1 + 1050576 >> 2] >>> 0) {
                          break block41
                         }
                         if (HEAPU16[$3_1 + 192 >> 1]) {
                          break block41
                         }
                         $135($35_1, $3_1 + 340 | 0, 36);
                         $0_1 = 128;
                         break block51;
                        }
                        if ($5_1 >>> 0 <= $43_1 >>> 0) {
                         break block64
                        }
                        if ($24_1 >>> 0 >= HEAPU32[($32_1 << 2) + 1050540 >> 2]) {
                         break block64
                        }
                        $135($35_1, $3_1 + 340 | 0, 36);
                        $0_1 = $36_1 >>> 0 >= 50 ? 4 : $0_1 | 4;
                        break block51;
                       }
                       $111($32_1, 9, 1050524);
                       wasm2js_trap();
                      }
                      $23_1 = $11_1 + 6 | 0;
                      HEAP16[$3_1 + 372 >> 1] = $23_1;
                      (wasm2js_i32$0 = $3_1, wasm2js_i32$1 = ($47($3_1 + 232 | 0) & 255) != 2 ^ $36_1 >>> 0 >= Math_imul($32_1, 6) + 45 >>> 0), HEAP8[wasm2js_i32$0 + 374 | 0] = wasm2js_i32$1;
                      break block41;
                     }
                     $135($35_1, $3_1 + 340 | 0, 36);
                     $0_1 = 0;
                     break block51;
                    }
                    $1_1 = $8_1 ? 2 : 1;
                    HEAP32[$3_1 + 460 >> 2] = $59_1;
                    $5_1 = HEAP32[$4_1 + 4 >> 2];
                    HEAP32[$3_1 + 448 >> 2] = $5_1;
                    HEAP32[$3_1 + 452 >> 2] = $5_1 + Math_imul(HEAP32[$4_1 + 8 >> 2], 40);
                    HEAP32[$3_1 + 456 >> 2] = $3_1 + 116;
                    $19_1 = $3_1 + 480 | 0;
                    block67 : {
                     block66 : {
                      $28_1 = $3_1 + 448 | 0;
                      $33_1 = HEAP32[$28_1 >> 2];
                      $10_1 = HEAP32[$28_1 + 4 >> 2];
                      if (($33_1 | 0) != ($10_1 | 0)) {
                       $11_1 = HEAP32[$28_1 + 12 >> 2];
                       $8_1 = HEAP32[HEAP32[$28_1 + 8 >> 2] >> 2];
                       while (1) {
                        block65 : {
                         if (($8_1 | 0) != HEAPU8[$33_1 + 34 | 0]) {
                          break block65
                         }
                         if (!HEAPU8[$33_1 + 36 | 0]) {
                          break block65
                         }
                         $21_1 = Math_fround(Math_abs(Math_fround(HEAPF32[$33_1 >> 2] - HEAPF32[$11_1 >> 2])));
                         $7_1 = Math_fround(Math_abs(HEAPF32[$33_1 + 8 >> 2]));
                         $38_1 = Math_fround(Math_fround($7_1 * Math_fround(15.0)) + Math_fround(20.0));
                         $5_1 = HEAPU8[$33_1 + 35 | 0];
                         $39_1 = $5_1 >>> 0 > 34;
                         $22_1 = $5_1 & 31;
                         if (($5_1 & 63) >>> 0 >= 32) {
                          $5_1 = 1 >>> $22_1 | 0
                         } else {
                          $5_1 = ((1 << $22_1) - 1 & 1) << 32 - $22_1 | 726552735 >>> $22_1
                         }
                         $5_1 = $39_1 | $5_1;
                         if ($21_1 < ($5_1 & 1 ? $38_1 : Math_fround(46.0))) {
                          break block66
                         }
                        }
                        $33_1 = $33_1 + 40 | 0;
                        if (($10_1 | 0) != ($33_1 | 0)) {
                         continue
                        }
                        break;
                       };
                       HEAP32[$28_1 >> 2] = $33_1;
                      }
                      HEAP8[$19_1 + 8 | 0] = 2;
                      break block67;
                     }
                     HEAPF32[$19_1 + 12 >> 2] = $7_1;
                     HEAP32[$28_1 >> 2] = $33_1 + 40;
                     HEAP8[$19_1 + 8 | 0] = $5_1 & 1;
                     $5_1 = $33_1 + 30 | 0;
                     $5_1 = HEAPU16[$5_1 >> 1] | HEAPU16[$5_1 + 2 >> 1] << 16;
                     HEAPF32[$19_1 >> 2] = $21_1;
                     HEAP32[$19_1 + 4 >> 2] = $5_1;
                    }
                    block73 : {
                     block72 : {
                      block68 : {
                       $5_1 = HEAPU8[$3_1 + 488 | 0];
                       if (($5_1 | 0) == 2) {
                        break block68
                       }
                       $8_1 = HEAPU8[$52_1 | 0] | HEAPU8[$52_1 + 1 | 0] << 8 | (HEAPU8[$52_1 + 2 | 0] << 16 | HEAPU8[$52_1 + 3 | 0] << 24);
                       HEAP8[$51_1 | 0] = $8_1;
                       HEAP8[$51_1 + 1 | 0] = $8_1 >>> 8;
                       HEAP8[$51_1 + 2 | 0] = $8_1 >>> 16;
                       HEAP8[$51_1 + 3 | 0] = $8_1 >>> 24;
                       $8_1 = HEAPU8[$52_1 + 3 | 0] | HEAPU8[$52_1 + 4 | 0] << 8 | (HEAPU8[$52_1 + 5 | 0] << 16 | HEAPU8[$52_1 + 6 | 0] << 24);
                       HEAP8[$51_1 + 3 | 0] = $8_1;
                       HEAP8[$51_1 + 4 | 0] = $8_1 >>> 8;
                       HEAP8[$51_1 + 5 | 0] = $8_1 >>> 16;
                       HEAP8[$51_1 + 6 | 0] = $8_1 >>> 24;
                       HEAP8[$3_1 + 472 | 0] = $5_1;
                       $5_1 = HEAP32[$3_1 + 484 >> 2];
                       HEAP32[$3_1 + 464 >> 2] = HEAP32[$3_1 + 480 >> 2];
                       HEAP32[$3_1 + 468 >> 2] = $5_1;
                       $39_1 = $3_1 + 464 | 0;
                       $33_1 = HEAP32[$28_1 >> 2];
                       $5_1 = HEAP32[$28_1 + 4 >> 2];
                       if (($33_1 | 0) != ($5_1 | 0)) {
                        $26_1 = ($5_1 - $33_1 >>> 0) / 40 | 0;
                        $29_1 = global$0 - 32 | 0;
                        $22_1 = $29_1 + 16 | 0;
                        $21_1 = HEAPF32[HEAP32[$28_1 + 12 >> 2] >> 2];
                        $10_1 = HEAP32[HEAP32[$28_1 + 8 >> 2] >> 2];
                        while (1) {
                         block69 : {
                          if (($10_1 | 0) != HEAPU8[$33_1 + 34 | 0]) {
                           break block69
                          }
                          if (!HEAPU8[$33_1 + 36 | 0]) {
                           break block69
                          }
                          $38_1 = Math_fround(Math_abs(Math_fround(HEAPF32[$33_1 >> 2] - $21_1)));
                          $7_1 = Math_fround(Math_abs(HEAPF32[$33_1 + 8 >> 2]));
                          $63_1 = Math_fround(Math_fround($7_1 * Math_fround(15.0)) + Math_fround(20.0));
                          $5_1 = HEAPU8[$33_1 + 35 | 0];
                          $11_1 = $5_1 >>> 0 > 34;
                          $8_1 = $5_1 & 31;
                          if (($5_1 & 63) >>> 0 >= 32) {
                           $5_1 = 1 >>> $8_1 | 0
                          } else {
                           $5_1 = ((1 << $8_1) - 1 & 1) << 32 - $8_1 | 726552735 >>> $8_1
                          }
                          $11_1 = ($11_1 | $5_1) & 1;
                          if (!($38_1 < ($11_1 ? $63_1 : Math_fround(46.0)))) {
                           break block69
                          }
                          $5_1 = $33_1 + 30 | 0;
                          HEAP32[$29_1 + 20 >> 2] = HEAPU16[$5_1 >> 1] | HEAPU16[$5_1 + 2 >> 1] << 16;
                          $5_1 = HEAP32[$39_1 + 12 >> 2];
                          HEAP32[$29_1 + 8 >> 2] = HEAP32[$39_1 + 8 >> 2];
                          HEAP32[$29_1 + 12 >> 2] = $5_1;
                          $5_1 = HEAP32[$39_1 + 4 >> 2];
                          $8_1 = HEAP32[$39_1 >> 2];
                          HEAP32[$29_1 >> 2] = $8_1;
                          HEAP32[$29_1 + 4 >> 2] = $5_1;
                          HEAPF32[$29_1 + 16 >> 2] = $38_1;
                          $19_1 = ((wasm2js_scratch_store_f32($38_1), wasm2js_scratch_load_i32(2)) | 0) < ($8_1 ^ $8_1 >> 31 >>> 1) ? $22_1 : $29_1;
                          $5_1 = $19_1;
                          $8_1 = HEAP32[$5_1 >> 2];
                          $5_1 = HEAP32[$5_1 + 4 >> 2];
                          HEAP32[$39_1 >> 2] = $8_1;
                          HEAP32[$39_1 + 4 >> 2] = $5_1;
                          HEAPF32[$29_1 + 28 >> 2] = $7_1;
                          HEAP8[$29_1 + 24 | 0] = $11_1;
                          $5_1 = HEAP32[$19_1 + 12 >> 2];
                          HEAP32[$39_1 + 8 >> 2] = HEAP32[$19_1 + 8 >> 2];
                          HEAP32[$39_1 + 12 >> 2] = $5_1;
                         }
                         $33_1 = $33_1 + 40 | 0;
                         $26_1 = $26_1 - 1 | 0;
                         if ($26_1) {
                          continue
                         }
                         break;
                        };
                       }
                       $5_1 = HEAP32[$39_1 + 12 >> 2];
                       $8_1 = $3_1 + 432 | 0;
                       HEAP32[$8_1 + 8 >> 2] = HEAP32[$39_1 + 8 >> 2];
                       HEAP32[$8_1 + 12 >> 2] = $5_1;
                       $5_1 = HEAP32[$39_1 + 4 >> 2];
                       HEAP32[$8_1 >> 2] = HEAP32[$39_1 >> 2];
                       HEAP32[$8_1 + 4 >> 2] = $5_1;
                       $10_1 = HEAPU8[$3_1 + 440 | 0];
                       if (($10_1 | 0) == 2) {
                        break block68
                       }
                       $5_1 = HEAP32[$4_1 + 340 >> 2] - HEAPU16[$3_1 + 436 >> 1] | 0;
                       if (($5_1 | 0) == HEAP32[$3_1 + 360 >> 2]) {
                        break block68
                       }
                       $11_1 = HEAPU16[$3_1 + 438 >> 1];
                       HEAP32[$3_1 + 360 >> 2] = $5_1;
                       block71 : {
                        if ($32_1 >>> 0 <= 8) {
                         block70 : {
                          $8_1 = $32_1 << 2;
                          $5_1 = HEAP32[$8_1 + 1050540 >> 2];
                          if ($5_1 >>> 0 > $24_1 >>> 0) {
                           if ($10_1 & 1) {
                            break block70
                           }
                           if ($11_1 >>> 0 <= 6) {
                            break block71
                           }
                           $14_1 = 14;
                           HEAP16[$3_1 + 370 >> 1] = 14;
                           HEAP32[$3_1 + 344 >> 2] = $36_1 >>> 0 < 50 ? $0_1 : $1_1;
                           break block68;
                          }
                          if ($24_1 >>> 0 >= $5_1 + HEAP32[$8_1 + 1050576 >> 2] >>> 0) {
                           break block68
                          }
                          if (HEAPU16[$3_1 + 192 >> 1]) {
                           break block68
                          }
                          $135($35_1, $3_1 + 340 | 0, 36);
                          $0_1 = 128;
                          break block51;
                         }
                         if (!($31_1 > Math_fround(190.0))) {
                          break block71
                         }
                         $10($3_1 + 480 | 0, $27_1);
                         if ($36_1 >>> 0 >= HEAP32[$3_1 + 488 >> 2] + 30 >>> 0) {
                          break block71
                         }
                         $135($35_1, $3_1 + 340 | 0, 36);
                         $0_1 = $1_1 | 4;
                         break block51;
                        }
                        $111($32_1, 9, 1050612);
                        wasm2js_trap();
                       }
                       HEAP16[$3_1 + 372 >> 1] = 18;
                       $5_1 = ($36_1 ^ -1) & 1;
                       HEAP8[$3_1 + 374 | 0] = $5_1;
                       break block72;
                      }
                      if (!($23_1 & 65535)) {
                       break block73
                      }
                      $5_1 = HEAPU8[$3_1 + 374 | 0];
                     }
                     $135($35_1, $3_1 + 340 | 0, 36);
                     $0_1 = $0_1 | $5_1 << 3 & 248;
                     break block51;
                    }
                    block83 : {
                     block84 : {
                      block75 : {
                       block82 : {
                        block80 : {
                         block81 : {
                          block77 : {
                           block74 : {
                            if ($34_1 >= Math_fround(295.5) & $30_1 >= Math_fround(0.0)) {
                             break block74
                            }
                            if (!($30_1 > Math_fround(-3.0))) {
                             break block74
                            }
                            if (!($31_1 < Math_fround(120.0))) {
                             break block74
                            }
                            if (($47_1 | 0) == HEAP32[$3_1 + 352 >> 2]) {
                             break block74
                            }
                            if ($18_1 - 11 >>> 0 < 2) {
                             break block75
                            }
                            block76 : {
                             switch ($18_1 - 21 | 0) {
                             case 0:
                              break block75;
                             case 2:
                              break block77;
                             default:
                              break block76;
                             };
                            }
                            HEAP32[$3_1 + 352 >> 2] = $47_1;
                            if ($32_1 >>> 0 <= 8) {
                             if ($24_1 >>> 0 >= HEAPU32[($32_1 << 2) + 1050628 >> 2]) {
                              break block74
                             }
                             block78 : {
                              if (HEAPU8[$3_1 + 217 | 0]) {
                               break block78
                              }
                              block79 : {
                               switch ($27_1 | 0) {
                               case 0:
                               case 3:
                                break block79;
                               default:
                                break block78;
                               };
                              }
                              if (HEAPU16[$3_1 + 194 >> 1]) {
                               break block78
                              }
                              $135($35_1, $3_1 + 340 | 0, 36);
                              $0_1 = 72;
                              break block51;
                             }
                             if ($36_1 >>> 0 >= 35) {
                              HEAP8[$3_1 + 374 | 0] = 0;
                              HEAP16[$3_1 + 372 >> 1] = 20;
                              break block74;
                             }
                             $135($35_1, $3_1 + 340 | 0, 36);
                             $0_1 = 32;
                             break block51;
                            }
                            $111($32_1, 9, 1050664);
                            wasm2js_trap();
                           }
                           if ($18_1 >>> 0 > 29) {
                            break block75
                           }
                           if (1 << $18_1 & 1041205120) {
                            break block80
                           }
                           if (($18_1 | 0) == 20) {
                            break block81
                           }
                           if (($18_1 | 0) != 23) {
                            break block75
                           }
                          }
                          if ($54_1 >>> 0 <= 6) {
                           break block75
                          }
                          break block82;
                         }
                         if ($43_1 >>> 0 < 7) {
                          break block75
                         }
                         if (!($55_1 & 1)) {
                          break block82
                         }
                         break block75;
                        }
                        $5_1 = $32($45_1, $18_1);
                        if ($56_1 >>> 0 <= ($43_1 + 8 & 65535) >>> 0) {
                         break block75
                        }
                        if ($43_1 >>> 0 <= ($5_1 & 65535) >>> 0) {
                         break block75
                        }
                       }
                       if (!($31_1 < Math_fround(HEAPF32[$3_1 + 404 >> 2] + Math_fround(26.0)))) {
                        break block75
                       }
                       if (($47_1 | 0) == HEAP32[$3_1 + 356 >> 2]) {
                        break block75
                       }
                       HEAP32[$3_1 + 356 >> 2] = $47_1;
                       if ($32_1 >>> 0 > 8) {
                        break block83
                       }
                       if ($24_1 >>> 0 >= HEAPU32[($32_1 << 2) + 1050680 >> 2]) {
                        break block75
                       }
                       $135($35_1, $3_1 + 340 | 0, 36);
                       if (HEAP32[$3_1 + 152 >> 2] > 99) {
                        if ($36_1 >>> 0 < Math_imul($32_1, 6) + 40 >>> 0) {
                         break block84
                        }
                       }
                       $0_1 = $36_1 >>> 0 < 60 ? 32 : 16;
                       break block51;
                      }
                      block87 : {
                       block86 : {
                        block85 : {
                         if ($25_1 >>> 0 > 1) {
                          break block85
                         }
                         if (!($31_1 > Math_fround(70.0))) {
                          break block85
                         }
                         if ($14_1 & 65535) {
                          break block86
                         }
                        }
                        if ($25_1 >>> 0 >= 2) {
                         break block87
                        }
                        $26_1 = $3_1 + 340 | 0;
                        $25_1 = $3_1 + 232 | 0;
                        $29_1 = global$0 - 96 | 0;
                        global$0 = $29_1;
                        $27_1 = $3_1 + 120 | 0;
                        $19_1 = HEAPU8[$27_1 + 96 | 0];
                        $10($29_1 + 20 | 0, $19_1);
                        $11($29_1 + 36 | 0, $19_1);
                        block91 : {
                         block88 : {
                          if ($32_1 >>> 0 < 9) {
                           HEAP32[$26_1 + 4 >> 2] = 0;
                           $5_1 = HEAP32[$4_1 + 348 >> 2];
                           $5_1 = $5_1 << 13 ^ $5_1;
                           $5_1 = $5_1 >>> 17 ^ $5_1;
                           $8_1 = $5_1 << 5 ^ $5_1;
                           $5_1 = $8_1 << 13 ^ $8_1;
                           $5_1 = $5_1 >>> 17 ^ $5_1;
                           $22_1 = $5_1 << 5 ^ $5_1;
                           HEAP32[$4_1 + 348 >> 2] = $22_1;
                           $28_1 = ($22_1 >>> 8 >>> 0) % 100 | 0;
                           $5_1 = HEAP32[($32_1 << 2) + 1050748 >> 2];
                           HEAP16[$26_1 + 28 >> 1] = ($28_1 >>> 0) % (($5_1 >>> 0 <= 1 ? 1 : $5_1) >>> 0) + ($5_1 >>> 1);
                           $24_1 = ($8_1 >>> 8 >>> 0) % 100 | 0;
                           $8_1 = $32_1 << 3;
                           $10_1 = HEAPU8[$27_1 + 81 | 0];
                           $11_1 = HEAPU16[$27_1 + 74 >> 1];
                           if (HEAP32[$27_1 + 36 >> 2] < 1e3) {
                            break block88
                           }
                           if ($10_1 >>> 0 >= 3) {
                            break block88
                           }
                           if (!($31_1 > Math_fround(160.0))) {
                            block89 : {
                             block90 : {
                              $5_1 = HEAPU8[$25_1 + 95 | 0];
                              switch ($5_1 - 21 | 0) {
                              case 1:
                               break block88;
                              case 0:
                              case 2:
                               break block89;
                              default:
                               break block90;
                              };
                             }
                             if ($5_1 - 11 >>> 0 >= 2) {
                              break block88
                             }
                            }
                           }
                           if ($28_1 >>> 0 >= $8_1 + 16 >>> 0) {
                            break block88
                           }
                           $0_1 = $22_1 ^ $22_1 << 13;
                           $0_1 = $0_1 >>> 17 ^ $0_1;
                           $0_1 = $0_1 << 5 ^ $0_1;
                           HEAP32[$4_1 + 348 >> 2] = $0_1;
                           $1_1 = ($0_1 >>> 8 >>> 0) % 100 >>> 0 < 50 ? 1024 : 512;
                           break block91;
                          }
                          $111($32_1, 9, 1050784);
                          wasm2js_trap();
                         }
                         block92 : {
                          if (HEAP32[$27_1 + 32 >> 2] <= 99) {
                           break block92
                          }
                          block93 : {
                           block94 : {
                            $5_1 = HEAPU8[$25_1 + 95 | 0];
                            switch ($5_1 - 21 | 0) {
                            case 0:
                            case 2:
                             break block92;
                            case 1:
                             break block93;
                            default:
                             break block94;
                            };
                           }
                           if ($5_1 - 11 >>> 0 < 2) {
                            break block92
                           }
                          }
                          if ($24_1 >>> 0 >= Math_imul($32_1, 3) + 10 >>> 0) {
                           break block92
                          }
                          $5_1 = HEAPU8[$27_1 + 97 | 0];
                          block95 : {
                           if (!$5_1) {
                            if ($31_1 < Math_fround(150.0)) {
                             break block95
                            }
                            if (HEAP8[$29_1 + 85 | 0] & 1) {
                             break block95
                            }
                            if ($10_1 >>> 0 <= 1) {
                             break block92
                            }
                            break block95;
                           }
                           $12($29_1 + 90 | 0, $19_1);
                           if (HEAPU16[$29_1 + 90 >> 1] != 1) {
                            break block95
                           }
                           if (!($31_1 >= Math_fround(60.0))) {
                            break block92
                           }
                           if (!($31_1 < Math_fround(330.0))) {
                            break block92
                           }
                          }
                          $1_1 = $10_1 >>> 0 < 2 ? 256 : $5_1 ? 256 : 264;
                          break block91;
                         }
                         $8_1 = $8_1 + 30 | 0;
                         block98 : {
                          block97 : {
                           block96 : {
                            $5_1 = HEAPU8[$27_1 + 97 | 0];
                            if (!$5_1) {
                             if (!$11_1) {
                              break block96
                             }
                             break block97;
                            }
                            if ($11_1) {
                             break block97
                            }
                            if ($28_1 >>> 0 >= Math_imul($8_1, 3) >>> 2 >>> 0) {
                             break block96
                            }
                            $9($29_1 + 8 | 0, $27_1, $31_1, $24_1);
                            if (HEAP32[$29_1 + 8 >> 2] != 1) {
                             break block96
                            }
                            $1_1 = HEAP32[$29_1 + 12 >> 2];
                            break block91;
                           }
                           $11_1 = $5_1 ^ 1;
                           break block98;
                          }
                          $11_1 = 0;
                         }
                         block123 : {
                          block101 : {
                           block99 : {
                            block108 : {
                             block104 : {
                              block106 : {
                               block107 : {
                                block109 : {
                                 block110 : {
                                  block111 : {
                                   block112 : {
                                    block113 : {
                                     block114 : {
                                      block115 : {
                                       block116 : {
                                        block118 : {
                                         block119 : {
                                          block120 : {
                                           block121 : {
                                            block117 : {
                                             block105 : {
                                              block103 : {
                                               block102 : {
                                                block100 : {
                                                 if (!($31_1 > Math_fround(250.0))) {
                                                  if (!($31_1 > Math_fround(HEAPF32[$29_1 + 64 >> 2] + Math_fround(14.0)))) {
                                                   $14_1 = 1;
                                                   if (HEAPU8[$25_1 + 56 | 0] & 8) {
                                                    $14_1 = !(HEAPF32[$25_1 + 12 >> 2] >= Math_fround(295.5)) | !(HEAPF32[$25_1 + 20 >> 2] >= Math_fround(0.0))
                                                   }
                                                   if (!($31_1 < Math_fround(62.0))) {
                                                    break block99
                                                   }
                                                   if ($24_1 >>> 0 >= HEAP32[$29_1 + 32 >> 2] + (HEAPU8[$25_1 + 95 | 0] == 2 ? 12 : 0) >>> 0) {
                                                    break block99
                                                   }
                                                   $1_1 = ($28_1 >>> 0 < 65 ? $1_1 : $0_1) | 32;
                                                   break block91;
                                                  }
                                                  $5_1 = HEAP32[$29_1 + 20 >> 2];
                                                  if ($5_1 >>> 0 <= $24_1 >>> 0) {
                                                   if ($24_1 >>> 0 < $5_1 + HEAP32[$29_1 + 28 >> 2] >>> 0) {
                                                    break block100
                                                   }
                                                   if ($11_1 & HEAPU8[$29_1 + 84 | 0] ? $28_1 >>> 0 <= 59 : 0) {
                                                    break block101
                                                   }
                                                   if ($28_1 >>> 0 >= 30) {
                                                    HEAP32[$26_1 + 28 >> 2] = 655360;
                                                    $1_1 = $0_1 | 8;
                                                    HEAP32[$26_1 + 4 >> 2] = $1_1;
                                                    break block91;
                                                   }
                                                   HEAP32[$26_1 + 4 >> 2] = $0_1;
                                                   HEAP16[$26_1 + 28 >> 1] = 0;
                                                   HEAP16[$26_1 + 30 >> 1] = (($24_1 >>> 0) % 12 | 0) + 8;
                                                   $1_1 = $0_1;
                                                   break block91;
                                                  }
                                                  if ($11_1 & $28_1 >>> 0 < (($8_1 & 255) >>> 0) / 3 >>> 0) {
                                                   break block102
                                                  }
                                                  if ($28_1 >>> 0 <= 82) {
                                                   HEAP32[$26_1 + 4 >> 2] = $1_1;
                                                   HEAP16[$26_1 + 28 >> 1] = 0;
                                                   HEAP16[$26_1 + 30 >> 1] = (($28_1 >>> 0) % 14 | 0) + 8;
                                                   break block91;
                                                  }
                                                  $1_1 = $1_1 | 128;
                                                  break block91;
                                                 }
                                                 if ($11_1 & $24_1 >>> 0 < HEAPU32[$29_1 + 24 >> 2]) {
                                                  break block103
                                                 }
                                                 if ($11_1 & $24_1 >>> 0 < 26 & ($19_1 & 30) == 10) {
                                                  break block104
                                                 }
                                                 if ($28_1 >>> 0 < 18) {
                                                  break block105
                                                 }
                                                 if ($28_1 >>> 0 >= (HEAP32[$29_1 + 28 >> 2] >>> 1 | 0) + 18 >>> 0) {
                                                  HEAP32[$26_1 + 4 >> 2] = $1_1;
                                                  HEAP16[$26_1 + 28 >> 1] = 0;
                                                  HEAP16[$26_1 + 30 >> 1] = (($24_1 >>> 0) % 20 | 0) + 14;
                                                  break block91;
                                                 }
                                                 HEAP8[$26_1 + 35 | 0] = 1;
                                                 $1_1 = $1_1 | 4;
                                                 break block91;
                                                }
                                                HEAP8[$26_1 + 35 | 0] = 1;
                                                $1_1 = $1_1 | 4;
                                                break block91;
                                               }
                                               switch ($19_1 - 1 | 0) {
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
                                               case 10:
                                                break block115;
                                               case 11:
                                                break block116;
                                               case 12:
                                                break block117;
                                               case 13:
                                                break block118;
                                               case 14:
                                                break block119;
                                               case 15:
                                                break block120;
                                               case 16:
                                                break block121;
                                               default:
                                                break block108;
                                               };
                                              }
                                              $1_1 = ($19_1 | 0) != 4 ? 64 : $28_1 >>> 0 < 40 ? 72 : 64;
                                              break block91;
                                             }
                                             $1_1 = $1_1 | 128;
                                             break block91;
                                            }
                                            if (!($31_1 < Math_fround(125.0))) {
                                             break block91
                                            }
                                            $1_1 = $24_1 & 1 ? 72 : 64;
                                            break block91;
                                           }
                                           if (!($24_1 & 1)) {
                                            break block104
                                           }
                                           break block108;
                                          }
                                          if (!($24_1 & 1)) {
                                           break block104
                                          }
                                          break block108;
                                         }
                                         if (!($24_1 & 1)) {
                                          break block104
                                         }
                                         break block108;
                                        }
                                        if (!($24_1 & 1)) {
                                         break block104
                                        }
                                        break block108;
                                       }
                                       if (!($24_1 & 1)) {
                                        break block104
                                       }
                                       break block108;
                                      }
                                      if (!($24_1 & 1)) {
                                       break block104
                                      }
                                      break block108;
                                     }
                                     if (!($24_1 & 1)) {
                                      break block104
                                     }
                                     break block108;
                                    }
                                    if (!($24_1 & 1)) {
                                     break block104
                                    }
                                    break block108;
                                   }
                                   if ($31_1 < Math_fround(112.0)) {
                                    break block104
                                   }
                                   break block108;
                                  }
                                  if (!($24_1 & 1)) {
                                   break block104
                                  }
                                  break block108;
                                 }
                                 if (!($31_1 < Math_fround(150.0))) {
                                  break block108
                                 }
                                 if (!(($24_1 >>> 0) % 3 | 0)) {
                                  break block104
                                 }
                                 break block108;
                                }
                                if (!($24_1 & 1)) {
                                 break block104
                                }
                                break block108;
                               }
                               if (!($24_1 & 1)) {
                                break block104
                               }
                               break block108;
                              }
                              if ($24_1 & 1) {
                               break block108
                              }
                             }
                             $1_1 = 72;
                             break block91;
                            }
                            $1_1 = $31_1 > Math_fround(175.0) ? (HEAPU8[$29_1 + 84 | 0] ? 64 : $1_1) : 64;
                            break block91;
                           }
                           if ($28_1 >>> 0 < 34) {
                            $1_1 = 16;
                            break block91;
                           }
                           if ($28_1 >>> 0 < 46) {
                            $1_1 = 24;
                            break block91;
                           }
                           if ($28_1 >>> 0 < 61) {
                            $1_1 = 32;
                            break block91;
                           }
                           block122 : {
                            if ($28_1 >>> 0 > 68) {
                             break block122
                            }
                            if (!($32_1 >>> 0 < 3 | $14_1)) {
                             break block122
                            }
                            $1_1 = 40;
                            break block91;
                           }
                           if ($28_1 >>> 0 <= 75) {
                            HEAP8[$26_1 + 35 | 0] = 1;
                            $1_1 = $1_1 | 4;
                            break block91;
                           }
                           if (!($11_1 & $28_1 >>> 0 < 82)) {
                            break block123
                           }
                          }
                          $1_1 = 64;
                          break block91;
                         }
                         if ($28_1 >>> 0 <= 86) {
                          $1_1 = $0_1 | 128;
                          break block91;
                         }
                         HEAP16[$26_1 + 28 >> 1] = 0;
                         HEAP16[$26_1 + 30 >> 1] = (($24_1 >>> 0) % 12 | 0) + 10;
                         $1_1 = $24_1 >>> 0 < 50 ? $0_1 : $0_1 | 8;
                         HEAP32[$26_1 + 4 >> 2] = $1_1;
                        }
                        global$0 = $29_1 + 96 | 0;
                        $0_1 = $1_1;
                        $135($35_1, $26_1, 36);
                        break block51;
                       }
                       $0_1 = HEAP32[$3_1 + 344 >> 2];
                       $135($35_1, $3_1 + 340 | 0, 36);
                       break block51;
                      }
                      $0_1 = HEAP32[$3_1 + 344 >> 2];
                      $135($35_1, $3_1 + 340 | 0, 36);
                      $0_1 = $31_1 > Math_fround(300.0) ? $1_1 : $0_1 & 11;
                      break block51;
                     }
                     $0_1 = HEAPU8[$3_1 + 201 | 0] < 2 ? 256 : HEAP8[$3_1 + 217 | 0] & 1 ? 256 : 264;
                     break block51;
                    }
                    $111($32_1, 9, 1050716);
                    wasm2js_trap();
                   }
                   $0_1 = 0;
                   block124 : {
                    if (!($1_1 & 1)) {
                     break block124
                    }
                    if (HEAP8[$3_1 + 222 | 0] & 1) {
                     break block124
                    }
                    if (!($7_1 > Math_fround(1.0))) {
                     break block124
                    }
                    if (!($31_1 < Math_fround(HEAPF32[$3_1 + 404 >> 2] + Math_fround(24.0)))) {
                     break block124
                    }
                    if (!($21_1 > Math_fround(204.0))) {
                     break block124
                    }
                    HEAP8[$3_1 + 375 | 0] = 0;
                    $0_1 = $24_1 >>> 0 < 65 ? 32 : 16;
                   }
                   $135($35_1, $3_1 + 340 | 0, 36);
                   break block51;
                  }
                  $135($35_1, $3_1 + 340 | 0, 36);
                 }
                 $0_1 = (HEAP32[$35_1 >> 2] ^ -1 | -2033) & $0_1;
                 HEAP32[$35_1 >> 2] = $0_1;
                }
                $13($4_1, $16_1, $0_1);
               }
               HEAP32[$17_1 >> 2] = $0_1;
               $16_1 = 1;
               $1_1 = $20_1 & 1;
               $23_1 = $3_1 + 120 | 0;
               $20_1 = 0;
               $0_1 = $2_1;
               $17_1 = $9_1;
               if ($1_1) {
                continue
               }
               break;
              };
              $8_1 = HEAP32[$3_1 + 16 >> 2];
              $30($4_1, 0, $8_1);
              $9_1 = HEAP32[$3_1 + 20 >> 2];
              $30($4_1, 1, $9_1);
              $17_1 = 1;
              $16_1 = 0;
              while (1) {
               $0_1 = Math_imul($16_1, 108) + $40_1 | 0;
               block125 : {
                if (HEAPU8[$0_1 + 95 | 0] != 21) {
                 break block125
                }
                if (HEAPU8[(Math_imul($16_1 ^ 1, 108) + $40_1 | 0) + 95 | 0] == 20) {
                 break block125
                }
                HEAP16[$0_1 + 100 >> 1] = 0;
                HEAP8[$0_1 + 82 | 0] = 0;
                HEAP16[$0_1 + 62 >> 1] = 0;
                HEAP16[$0_1 + 64 >> 1] = 0;
                HEAP8[$0_1 + 95 | 0] = 0;
                HEAP8[$0_1 + 85 | 0] = 0;
                HEAP32[$0_1 + 44 >> 2] = HEAP32[$0_1 + 44 >> 2] + 1;
               }
               $16_1 = 1;
               $0_1 = $17_1 & 1;
               $17_1 = 0;
               if ($0_1) {
                continue
               }
               break;
              };
              $7_1 = Math_fround(HEAPF32[$4_1 + 236 >> 2] - HEAPF32[$4_1 + 128 >> 2]);
              if (!(Math_fround(Math_abs($7_1)) <= Math_fround(4.0))) {
               $0_1 = 0;
               HEAP32[$3_1 + 240 >> 2] = 0;
               HEAP32[$3_1 + 248 >> 2] = 1;
               $1_1 = $7_1 >= Math_fround(0.0);
               HEAP8[$3_1 + 252 | 0] = $1_1 ? -1 : 1;
               HEAP8[$3_1 + 244 | 0] = $1_1 ? 1 : -1;
               $5_1 = $3_1 + 240 | 0;
               while (1) {
                block126 : {
                 block127 : {
                  $1_1 = $0_1;
                  $2_1 = $5_1 + ($0_1 << 3) | 0;
                  $0_1 = HEAP32[$2_1 >> 2];
                  if ($0_1 >>> 0 < 2) {
                   $11_1 = Math_imul($0_1, 108) + $40_1 | 0;
                   if (!(HEAPF32[$11_1 + 12 >> 2] >= Math_fround(295.5))) {
                    break block126
                   }
                   if (!(HEAPF32[$11_1 + 20 >> 2] >= Math_fround(0.0))) {
                    break block126
                   }
                   $0_1 = HEAPU8[$11_1 + 95 | 0];
                   if ($0_1 >>> 0 > 22) {
                    break block126
                   }
                   if (1 << $0_1 & 4194351) {
                    break block127
                   }
                   break block126;
                  }
                  $111($0_1, 2, 1051120);
                  wasm2js_trap();
                 }
                 HEAP8[$11_1 + 80 | 0] = HEAPU8[$2_1 + 4 | 0];
                }
                $0_1 = 1;
                if (!($1_1 & 1)) {
                 continue
                }
                break;
               };
              }
              $46($4_1, 0);
              $46($4_1, 1);
              $42($4_1);
              $0_1 = HEAPU8[$4_1 + 215 | 0];
              block128 : {
               if (($0_1 | 0) == 21) {
                break block128
               }
               if ($34($40_1)) {
                break block128
               }
               if (HEAP8[$4_1 + 224 | 0] & 1 & ($0_1 | 0) == 12) {
                break block128
               }
               $0_1 = HEAPU8[$4_1 + 323 | 0];
               if (($0_1 | 0) == 21) {
                break block128
               }
               if ($34($4_1 + 228 | 0)) {
                break block128
               }
               if (HEAP8[$4_1 + 332 | 0] & 1 & ($0_1 | 0) == 12) {
                break block128
               }
               if (Math_fround(Math_abs(Math_fround(HEAPF32[$4_1 + 132 >> 2] - HEAPF32[$4_1 + 240 >> 2]))) >= Math_fround(54.0)) {
                break block128
               }
               $38_1 = HEAPF32[$4_1 + 236 >> 2];
               $21_1 = HEAPF32[$4_1 + 128 >> 2];
               $34_1 = Math_fround($38_1 - $21_1);
               $7_1 = Math_fround(Math_abs($34_1));
               if ($7_1 >= Math_fround(44.0)) {
                break block128
               }
               $30_1 = Math_fround(Math_fround(Math_fround(44.0) - $7_1) * Math_fround(.5));
               if ($34_1 > Math_fround(0.0)) {
                $7_1 = Math_fround(1.0)
               } else {
                $7_1 = $34_1 == Math_fround(0.0) ? (HEAP8[$4_1 + 200 | 0] > 0 ? Math_fround(1.0) : Math_fround(-1.0)) : Math_fround(-1.0)
               }
               $7_1 = Math_fround($30_1 * $7_1);
               HEAPF32[$4_1 + 236 >> 2] = $38_1 + $7_1;
               HEAPF32[$4_1 + 128 >> 2] = $21_1 - $7_1;
               $0_1 = 0;
               while (1) {
                $1_1 = Math_imul($0_1, 108) + $40_1 | 0;
                $21_1 = HEAPF32[$1_1 + 8 >> 2];
                $7_1 = $21_1 < Math_fround(44.0) ? Math_fround(44.0) : $21_1;
                $7_1 = $7_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $7_1;
                if ($7_1 != $21_1) {
                 HEAPF32[$1_1 + 8 >> 2] = $7_1;
                 $0_1 = Math_imul($0_1 ^ 1, 108) + $40_1 | 0;
                 $7_1 = Math_fround(Math_fround($7_1 + HEAPF32[$0_1 + 8 >> 2]) - $21_1);
                 $7_1 = $7_1 < Math_fround(44.0) ? Math_fround(44.0) : $7_1;
                 HEAPF32[$0_1 + 8 >> 2] = $7_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $7_1;
                }
                $0_1 = 1;
                $1_1 = $16_1 & 1;
                $16_1 = 0;
                if ($1_1) {
                 continue
                }
                break;
               };
              }
              $0_1 = $3_1 + 28 | 0;
              $43($0_1, $4_1, 0);
              $43($3_1 + 72 | 0, $4_1, 1);
              if (HEAPU8[$3_1 + 68 | 0] != 2) {
               HEAP32[$3_1 + 236 >> 2] = -1;
               $48($4_1, 0, 1, $0_1, $9_1, $3_1 + 232 | 0);
              }
              if (HEAPU8[$3_1 + 112 | 0] != 2) {
               HEAP32[$3_1 + 236 >> 2] = -1;
               $48($4_1, 1, 0, $3_1 + 72 | 0, $8_1, $3_1 + 232 | 0);
              }
              block144 : {
               block146 : {
                block149 : {
                 $10_1 = HEAP32[$4_1 + 8 >> 2];
                 block129 : {
                  if (!$10_1) {
                   break block129
                  }
                  $5_1 = 0;
                  while (1) {
                   $16_1 = $20_1;
                   $2_1 = $5_1;
                   $5_1 = $2_1 + 1 | 0;
                   $0_1 = $5_1;
                   $11_1 = HEAP32[$4_1 + 8 >> 2];
                   if ($0_1 >>> 0 < $11_1 >>> 0) {
                    while (1) {
                     block131 : {
                      block143 : {
                       block136 : {
                        block140 : {
                         block135 : {
                          block142 : {
                           block141 : {
                            block138 : {
                             block133 : {
                              block130 : {
                               $1_1 = HEAP32[$4_1 + 8 >> 2];
                               if ($1_1 >>> 0 > $2_1 >>> 0) {
                                if ($0_1 >>> 0 >= $1_1 >>> 0) {
                                 break block130
                                }
                                $1_1 = HEAP32[$4_1 + 4 >> 2];
                                $25_1 = $1_1 + Math_imul($2_1, 40) | 0;
                                $17_1 = HEAPU8[$25_1 + 34 | 0];
                                $19_1 = $1_1 + $16_1 | 0;
                                $22_1 = HEAPU8[$19_1 + 74 | 0];
                                if (($17_1 | 0) == ($22_1 | 0)) {
                                 break block131
                                }
                                $8_1 = HEAPU8[$25_1 + 35 | 0];
                                $1_1 = $8_1 - 5 | 0;
                                if (1 << $1_1 & 916819323 ? $1_1 >>> 0 <= 29 : 0) {
                                 break block131
                                }
                                $9_1 = HEAPU8[$19_1 + 75 | 0];
                                $1_1 = $9_1 - 5 | 0;
                                if (1 << $1_1 & 916819323 ? $1_1 >>> 0 <= 29 : 0) {
                                 break block131
                                }
                                if (!HEAPU16[$25_1 + 28 >> 1]) {
                                 break block131
                                }
                                if (!HEAPU16[$19_1 + 68 >> 1]) {
                                 break block131
                                }
                                $34_1 = HEAPF32[$25_1 >> 2];
                                $38_1 = HEAPF32[$19_1 + 40 >> 2];
                                if (!(Math_fround(Math_abs(Math_fround($34_1 - $38_1))) < Math_fround(Math_fround(HEAPF32[$25_1 + 16 >> 2] + HEAPF32[$19_1 + 56 >> 2]) * Math_fround(.5)))) {
                                 break block131
                                }
                                $21_1 = HEAPF32[$25_1 + 4 >> 2];
                                $7_1 = HEAPF32[$19_1 + 44 >> 2];
                                if (!(Math_fround(Math_abs(Math_fround($21_1 - $7_1))) < Math_fround(Math_fround(HEAPF32[$25_1 + 20 >> 2] + HEAPF32[$19_1 + 60 >> 2]) * Math_fround(.5)))) {
                                 break block131
                                }
                                block134 : {
                                 if (!HEAPU8[$25_1 + 38 | 0]) {
                                  $1_1 = 0;
                                  block132 : {
                                   if (($8_1 | 0) != 12) {
                                    break block132
                                   }
                                   if ($17_1 >>> 0 > 1) {
                                    break block133
                                   }
                                   $8_1 = Math_imul($17_1, 108) + $40_1 | 0;
                                   if (!HEAPU8[$8_1 + 81 | 0]) {
                                    break block132
                                   }
                                   if (HEAP8[$8_1 + 97 | 0] & 1) {
                                    break block132
                                   }
                                   $1_1 = HEAPU8[$8_1 + 96 | 0] == 8;
                                  }
                                  if (!HEAPU8[$19_1 + 78 | 0]) {
                                   break block134
                                  }
                                  $7_1 = Math_fround(Math_fround($21_1 + $7_1) * Math_fround(.5));
                                  $30_1 = Math_fround(Math_fround($34_1 + $38_1) * Math_fround(.5));
                                  if ($1_1) {
                                   break block135
                                  }
                                  HEAP16[$25_1 + 28 >> 1] = 0;
                                  break block136;
                                 }
                                 $1_1 = 1;
                                 if (HEAPU8[$19_1 + 78 | 0] != 1) {
                                  break block134
                                 }
                                 $7_1 = Math_fround(Math_fround($21_1 + $7_1) * Math_fround(.5));
                                 $30_1 = Math_fround(Math_fround($34_1 + $38_1) * Math_fround(.5));
                                 break block135;
                                }
                                block139 : {
                                 block137 : {
                                  if (($9_1 | 0) != 12) {
                                   break block137
                                  }
                                  if ($22_1 >>> 0 > 1) {
                                   break block138
                                  }
                                  $9_1 = Math_imul($22_1, 108) + $40_1 | 0;
                                  if (!HEAPU8[$9_1 + 81 | 0]) {
                                   break block137
                                  }
                                  if (!(HEAP8[$9_1 + 97 | 0] & 1)) {
                                   break block139
                                  }
                                 }
                                 $7_1 = Math_fround(Math_fround($21_1 + $7_1) * Math_fround(.5));
                                 $30_1 = Math_fround(Math_fround($34_1 + $38_1) * Math_fround(.5));
                                 if ($1_1) {
                                  break block140
                                 }
                                 break block135;
                                }
                                $7_1 = Math_fround(Math_fround($21_1 + $7_1) * Math_fround(.5));
                                $30_1 = Math_fround(Math_fround($34_1 + $38_1) * Math_fround(.5));
                                $9_1 = HEAPU8[$9_1 + 96 | 0] == 8;
                                if (($9_1 | 0) == ($1_1 | 0)) {
                                 break block135
                                }
                                if ($9_1) {
                                 break block141
                                }
                                break block142;
                               }
                               $111($2_1, $1_1, 1051208);
                               wasm2js_trap();
                              }
                              $111($0_1, $1_1, 1051224);
                              wasm2js_trap();
                             }
                             $111($17_1, 2, 1050432);
                             wasm2js_trap();
                            }
                            $111($22_1, 2, 1050432);
                            wasm2js_trap();
                           }
                           HEAP16[$25_1 + 28 >> 1] = 0;
                          }
                          if ($1_1) {
                           break block140
                          }
                          break block136;
                         }
                         HEAP16[$25_1 + 28 >> 1] = 0;
                        }
                        $1_1 = HEAP32[$4_1 + 8 >> 2];
                        if ($1_1 >>> 0 <= $0_1 >>> 0) {
                         break block143
                        }
                        HEAP16[(HEAP32[$4_1 + 4 >> 2] + $16_1 | 0) + 68 >> 1] = 0;
                       }
                       $15($4_1, 2, $30_1, $7_1, 14);
                       $16($4_1, 1051096, 5);
                       break block131;
                      }
                      $111($0_1, $1_1, 1051240);
                      wasm2js_trap();
                     }
                     $16_1 = $16_1 + 40 | 0;
                     $0_1 = $0_1 + 1 | 0;
                     if (($11_1 | 0) != ($0_1 | 0)) {
                      continue
                     }
                     break;
                    }
                   }
                   $20_1 = $20_1 + 40 | 0;
                   if (($5_1 | 0) != ($10_1 | 0)) {
                    continue
                   }
                   break;
                  };
                  $11_1 = HEAP32[$4_1 + 8 >> 2];
                  if (!$11_1) {
                   break block129
                  }
                  $1_1 = 0;
                  while (1) {
                   $20_1 = HEAP32[$4_1 + 8 >> 2];
                   if ($20_1 >>> 0 <= $1_1 >>> 0) {
                    break block144
                   }
                   $8_1 = Math_imul($1_1, 40);
                   $0_1 = $8_1 + HEAP32[$4_1 + 4 >> 2] | 0;
                   block145 : {
                    if (HEAPU8[$0_1 + 35 | 0] != 15) {
                     break block145
                    }
                    if (HEAPU16[$0_1 + 32 >> 1]) {
                     break block145
                    }
                    if (!HEAPU16[$0_1 + 28 >> 1]) {
                     break block145
                    }
                    $34_1 = HEAPF32[$0_1 + 16 >> 2];
                    $38_1 = HEAPF32[$0_1 >> 2];
                    $16_1 = 0;
                    $22_1 = HEAPU8[$0_1 + 34 | 0];
                    $0_1 = 0;
                    while (1) {
                     $17_1 = HEAP32[$4_1 + 8 >> 2];
                     if ($17_1 >>> 0 <= $0_1 >>> 0) {
                      break block146
                     }
                     $9_1 = HEAP32[$4_1 + 4 >> 2];
                     $19_1 = $9_1 + $16_1 | 0;
                     $5_1 = $19_1 + 34 | 0;
                     block147 : {
                      if (($22_1 | 0) == HEAPU8[$5_1 | 0]) {
                       break block147
                      }
                      $2_1 = HEAPU8[$19_1 + 35 | 0] - 5 | 0;
                      if (1 << $2_1 & 916819323 ? $2_1 >>> 0 <= 29 : 0) {
                       break block147
                      }
                      $2_1 = $19_1 + 28 | 0;
                      $10_1 = HEAPU16[$2_1 >> 1];
                      if (!$10_1) {
                       break block147
                      }
                      $21_1 = HEAPF32[$19_1 >> 2];
                      if (Math_fround(Math_abs(Math_fround($21_1 - $38_1))) > Math_fround(Math_fround(Math_fround($34_1 + HEAPF32[$19_1 + 16 >> 2]) * Math_fround(.5)) + Math_fround(4.0))) {
                       break block147
                      }
                      $7_1 = HEAPF32[$19_1 + 4 >> 2];
                      block148 : {
                       if (!HEAPU8[$19_1 + 38 | 0]) {
                        HEAP8[$5_1 | 0] = $22_1;
                        HEAP16[$19_1 + 36 >> 1] = 1;
                        HEAP16[$2_1 >> 1] = $10_1 >>> 0 <= 60 ? 60 : $10_1;
                        $2_1 = $19_1 + 8 | 0;
                        HEAPF32[$2_1 >> 2] = -HEAPF32[$2_1 >> 2];
                        break block148;
                       }
                       if ($1_1 >>> 0 >= $17_1 >>> 0) {
                        break block149
                       }
                       HEAP16[($9_1 + $8_1 | 0) + 28 >> 1] = 0;
                      }
                      $15($4_1, 3, $21_1, $7_1, 14);
                      $16($4_1, 1051096, 5);
                     }
                     $16_1 = $16_1 + 40 | 0;
                     $0_1 = $0_1 + 1 | 0;
                     if (($20_1 | 0) != ($0_1 | 0)) {
                      continue
                     }
                     break;
                    };
                   }
                   $1_1 = $1_1 + 1 | 0;
                   if (($11_1 | 0) != ($1_1 | 0)) {
                    continue
                   }
                   break;
                  };
                 }
                 $1_1 = 1;
                 $20_1 = 0;
                 while (1) {
                  $5_1 = Math_imul($20_1, 108) + $40_1 | 0;
                  $2_1 = HEAPU8[$5_1 + 95 | 0];
                  $11_1 = $2_1 - 27 & 255;
                  $8_1 = 0;
                  block150 : {
                   if ($11_1 >>> 0 > 1) {
                    break block150
                   }
                   $0_1 = $3_1 + 232 | 0;
                   $35($0_1, HEAPU8[$5_1 + 96 | 0]);
                   $8_1 = 0;
                   if (HEAPU8[$0_1 + (($2_1 | 0) == 28 ? 4 : 0) | 0] != 3) {
                    break block150
                   }
                   $8_1 = (HEAPU16[$5_1 + 62 >> 1] - 11 & 65535) >>> 0 < 10;
                  }
                  $9_1 = HEAP32[$4_1 + 8 >> 2];
                  if ($9_1) {
                   $31_1 = Math_fround(HEAPF32[$5_1 + 12 >> 2] + Math_fround(-46.0));
                   $0_1 = Math_imul($20_1 ^ 1, 108) + $40_1 | 0;
                   $30_1 = Math_fround(HEAPF32[$0_1 + 12 >> 2] + Math_fround(-44.0));
                   $34_1 = HEAPF32[$0_1 + 8 >> 2];
                   $38_1 = HEAPF32[$5_1 + 8 >> 2];
                   $16_1 = 0;
                   $0_1 = 0;
                   while (1) {
                    block153 : {
                     $2_1 = HEAP32[$4_1 + 8 >> 2];
                     if ($2_1 >>> 0 > $0_1 >>> 0) {
                      block154 : {
                       block152 : {
                        block151 : {
                         $10_1 = HEAP32[$4_1 + 4 >> 2] + $16_1 | 0;
                         if (HEAPU8[$10_1 + 34 | 0] == ($20_1 | 0)) {
                          switch (HEAPU8[$10_1 + 35 | 0] - 31 | 0) {
                          case 0:
                          case 2:
                           break block151;
                          case 1:
                           break block152;
                          default:
                           break block153;
                          }
                         }
                         if ($8_1) {
                          break block154
                         }
                         break block153;
                        }
                        if ($11_1 >>> 0 < 3) {
                         break block153
                        }
                        $2_1 = $10_1 + 28 | 0;
                        HEAP16[$2_1 >> 1] = HEAPU16[$2_1 >> 1] != 0;
                        break block153;
                       }
                       $5_1 = $10_1 + 12 | 0;
                       $21_1 = HEAPF32[$5_1 >> 2];
                       if (!(Math_fround(Math_abs($21_1)) < Math_fround(3.0))) {
                        break block153
                       }
                       if (HEAPU16[$10_1 + 30 >> 1] < 7) {
                        break block153
                       }
                       $2_1 = $10_1 + 8 | 0;
                       $7_1 = HEAPF32[$2_1 >> 2];
                       if (!(Math_fround(Math_fround($34_1 - HEAPF32[$10_1 >> 2]) * $7_1) > Math_fround(0.0))) {
                        break block153
                       }
                       $7_1 = Math_fround($7_1 * Math_fround(1.0119999647140503));
                       $7_1 = $7_1 < Math_fround(-8.0) ? Math_fround(-8.0) : $7_1;
                       HEAPF32[$2_1 >> 2] = $7_1 > Math_fround(8.0) ? Math_fround(8.0) : $7_1;
                       $7_1 = Math_fround($30_1 - HEAPF32[$10_1 + 4 >> 2]);
                       $7_1 = Math_fround($21_1 + ($7_1 != $7_1 ? Math_fround(NaN) : Math_fround((wasm2js_scratch_store_i32(2, (wasm2js_scratch_store_f32($7_1), wasm2js_scratch_load_i32(2)) & -2147483648 | 1065353216), wasm2js_scratch_load_f32()) * Math_fround(.1599999964237213))));
                       $7_1 = $7_1 < Math_fround(-1.7999999523162842) ? Math_fround(-1.7999999523162842) : $7_1;
                       HEAPF32[$5_1 >> 2] = $7_1 > Math_fround(1.7999999523162842) ? Math_fround(1.7999999523162842) : $7_1;
                       break block153;
                      }
                      $2_1 = HEAPU8[$10_1 + 35 | 0] - 5 | 0;
                      if (1 << $2_1 & 916819323 ? $2_1 >>> 0 <= 29 : 0) {
                       break block153
                      }
                      if (HEAPU8[$10_1 + 38 | 0]) {
                       break block153
                      }
                      $2_1 = $10_1 + 28 | 0;
                      if (!HEAPU16[$2_1 >> 1]) {
                       break block153
                      }
                      $21_1 = HEAPF32[$10_1 >> 2];
                      if (!(Math_fround(Math_abs(Math_fround($21_1 - $38_1))) < Math_fround(124.0))) {
                       break block153
                      }
                      $7_1 = HEAPF32[$10_1 + 4 >> 2];
                      if (!(Math_fround(Math_abs(Math_fround($7_1 - $31_1))) < Math_fround(90.0))) {
                       break block153
                      }
                      HEAP16[$2_1 >> 1] = 0;
                      $15($4_1, 2, $21_1, $7_1, 14);
                      $16($4_1, 1051096, 5);
                      break block153;
                     }
                     $111($0_1, $2_1, 1052396);
                     wasm2js_trap();
                    }
                    $16_1 = $16_1 + 40 | 0;
                    $0_1 = $0_1 + 1 | 0;
                    if (($9_1 | 0) != ($0_1 | 0)) {
                     continue
                    }
                    break;
                   };
                  }
                  $20_1 = 1;
                  $0_1 = $1_1;
                  $1_1 = 0;
                  if ($0_1) {
                   continue
                  }
                  break;
                 };
                 $1_1 = 1;
                 $17_1 = 0;
                 while (1) {
                  $0_1 = Math_imul($17_1, 108) + $40_1 | 0;
                  block155 : {
                   if (HEAPU8[$0_1 + 96 | 0] != 3) {
                    break block155
                   }
                   if (HEAPU8[$0_1 + 95 | 0] != 19) {
                    break block155
                   }
                   if ((HEAPU16[$0_1 + 62 >> 1] - 4 & 65535) >>> 0 > 18) {
                    break block155
                   }
                   $5_1 = HEAP32[$4_1 + 8 >> 2];
                   if (!$5_1) {
                    break block155
                   }
                   $34_1 = Math_fround(HEAPF32[$0_1 + 12 >> 2] + Math_fround(-46.0));
                   $38_1 = HEAPF32[$0_1 + 8 >> 2];
                   $16_1 = 0;
                   $0_1 = 0;
                   while (1) {
                    block156 : {
                     $2_1 = HEAP32[$4_1 + 8 >> 2];
                     if ($2_1 >>> 0 > $0_1 >>> 0) {
                      $9_1 = HEAP32[$4_1 + 4 >> 2] + $16_1 | 0;
                      if (HEAPU8[$9_1 + 34 | 0] == ($17_1 | 0)) {
                       break block156
                      }
                      $2_1 = HEAPU8[$9_1 + 35 | 0] - 5 | 0;
                      if (1 << $2_1 & 916819323 ? $2_1 >>> 0 <= 29 : 0) {
                       break block156
                      }
                      if (HEAPU8[$9_1 + 38 | 0]) {
                       break block156
                      }
                      $2_1 = $9_1 + 28 | 0;
                      if (!HEAPU16[$2_1 >> 1]) {
                       break block156
                      }
                      $21_1 = HEAPF32[$9_1 >> 2];
                      if (!(Math_fround(Math_abs(Math_fround($21_1 - $38_1))) < Math_fround(78.0))) {
                       break block156
                      }
                      $7_1 = HEAPF32[$9_1 + 4 >> 2];
                      if (!(Math_fround(Math_abs(Math_fround($7_1 - $34_1))) < Math_fround(60.0))) {
                       break block156
                      }
                      HEAP16[$2_1 >> 1] = 0;
                      $15($4_1, 2, $21_1, $7_1, 14);
                      $16($4_1, 1051096, 5);
                      break block156;
                     }
                     $111($0_1, $2_1, 1051192);
                     wasm2js_trap();
                    }
                    $16_1 = $16_1 + 40 | 0;
                    $0_1 = $0_1 + 1 | 0;
                    if (($5_1 | 0) != ($0_1 | 0)) {
                     continue
                    }
                    break;
                   };
                  }
                  $17_1 = 1;
                  $0_1 = $1_1 & 1;
                  $1_1 = 0;
                  if ($0_1) {
                   continue
                  }
                  break;
                 };
                 $36_1 = HEAP32[$4_1 + 8 >> 2];
                 if ($36_1) {
                  $58_1 = $3_1 + 236 | 0;
                  $17_1 = 0;
                  $16_1 = 0;
                  while (1) {
                   block157 : {
                    block162 : {
                     block164 : {
                      block163 : {
                       block158 : {
                        $0_1 = HEAP32[$4_1 + 8 >> 2];
                        if ($0_1 >>> 0 > $16_1 >>> 0) {
                         $10_1 = HEAP32[$4_1 + 4 >> 2] + $17_1 | 0;
                         $59_1 = $10_1 + 28 | 0;
                         $1_1 = HEAPU16[$59_1 >> 1];
                         if (!$1_1) {
                          break block157
                         }
                         $2_1 = HEAPU8[$10_1 + 34 | 0];
                         if ($2_1 >>> 0 > 1) {
                          break block158
                         }
                         $0_1 = Math_imul($2_1, 108) + $40_1 | 0;
                         $5_1 = 0;
                         $46_1 = Math_imul(1 - $2_1 | 0, 108) + $40_1 | 0;
                         block159 : {
                          if (HEAPU16[$46_1 + 68 >> 1]) {
                           break block159
                          }
                          $2_1 = HEAPU8[$46_1 + 95 | 0];
                          block160 : {
                           if ($2_1 >>> 0 > 22) {
                            break block160
                           }
                           if (1 << $2_1 & 6316032) {
                            break block159
                           }
                           if (($2_1 | 0) != 12) {
                            break block160
                           }
                           if (HEAPU8[$46_1 + 104 | 0]) {
                            break block159
                           }
                           if (HEAPU8[$46_1 + 84 | 0] >= 4) {
                            break block159
                           }
                          }
                          $5_1 = HEAPF32[$46_1 + 12 >> 2] >= Math_fround(295.5) & HEAPF32[$46_1 + 20 >> 2] >= Math_fround(0.0);
                         }
                         $34_1 = HEAPF32[$0_1 + 8 >> 2];
                         $38_1 = HEAPF32[$46_1 + 8 >> 2];
                         HEAP16[$59_1 >> 1] = $1_1 - 1;
                         $0_1 = $10_1 + 30 | 0;
                         $8_1 = HEAPU16[$0_1 >> 1] + 1 | 0;
                         HEAP16[$0_1 >> 1] = $8_1;
                         $2_1 = $10_1 + 37 | 0;
                         $11_1 = HEAPU8[$2_1 | 0];
                         HEAP8[$2_1 | 0] = $11_1 - (($11_1 | 0) != 0);
                         $0_1 = $10_1 + 32 | 0;
                         $1_1 = HEAPU16[$0_1 >> 1];
                         HEAP16[$0_1 >> 1] = $1_1 - (($1_1 | 0) != 0);
                         $9_1 = HEAPU8[$10_1 + 35 | 0];
                         block161 : {
                          if (($9_1 | 0) != 7) {
                           $30_1 = HEAPF32[$10_1 + 8 >> 2];
                           break block161;
                          }
                          $1_1 = $8_1 & 65535;
                          if ($1_1 >>> 0 >= 35) {
                           $0_1 = $10_1 + 8 | 0;
                           $21_1 = HEAPF32[$10_1 >> 2];
                           $7_1 = Math_fround(HEAPF32[$0_1 >> 2] + ($21_1 <= $34_1 ? Math_fround(.699999988079071) : Math_fround(-.699999988079071)));
                           $7_1 = $7_1 < Math_fround(-10.0) ? Math_fround(-10.0) : $7_1;
                           $30_1 = $7_1 > Math_fround(10.0) ? Math_fround(10.0) : $7_1;
                           HEAPF32[$0_1 >> 2] = $30_1;
                           if (!(Math_fround(Math_abs(Math_fround($21_1 - $34_1))) < Math_fround(16.0))) {
                            break block161
                           }
                           break block162;
                          }
                          $0_1 = $10_1 + 8 | 0;
                          $30_1 = Math_fround(HEAPF32[$0_1 >> 2] * Math_fround(.9549999833106995));
                          HEAPF32[$0_1 >> 2] = $30_1;
                          if (($1_1 | 0) == 34) {
                           break block163
                          }
                         }
                         block165 : {
                          if (!HEAPU8[$10_1 + 38 | 0]) {
                           if ($11_1 >>> 0 < 2) {
                            break block164
                           }
                           if (($9_1 | 0) == 1) {
                            break block165
                           }
                           break block164;
                          }
                          if ($11_1 >>> 0 < 2) {
                           break block164
                          }
                         }
                         $30_1 = Math_fround($30_1 * Math_fround(.30000001192092896));
                         break block164;
                        }
                        $111($16_1, $0_1, 1051136);
                        wasm2js_trap();
                       }
                       $111($2_1, 2, 1051152);
                       wasm2js_trap();
                      }
                      HEAP8[$2_1 | 0] = 0;
                      HEAP8[$10_1 + 36 | 0] = 1;
                     }
                     $34_1 = Math_fround($30_1 + HEAPF32[$10_1 >> 2]);
                     HEAPF32[$10_1 >> 2] = $34_1;
                     $7_1 = HEAPF32[$10_1 + 12 >> 2];
                     $11_1 = $10_1 + 4 | 0;
                     $21_1 = Math_fround($7_1 + HEAPF32[$11_1 >> 2]);
                     block167 : {
                      block166 : {
                       if (!(($9_1 | 0) == 19 & $7_1 == Math_fround(0.0))) {
                        HEAPF32[$11_1 >> 2] = $21_1;
                        if (!($7_1 > Math_fround(0.0) & $21_1 > Math_fround(288.0))) {
                         if (($9_1 | 0) != 33) {
                          break block166
                         }
                         break block167;
                        }
                        HEAP16[$59_1 >> 1] = 0;
                        $15($4_1, 4, $34_1, Math_fround(292.0), 12);
                        break block157;
                       }
                       $2_1 = 0;
                       $44_1 = global$0 - 16 | 0;
                       global$0 = $44_1;
                       $7_1 = Math_fround(Math_fround(($8_1 & 65535) >>> 0) * Math_fround(.23999999463558197));
                       $12_1 = +$7_1;
                       block201 : {
                        block203 : {
                         block202 : {
                          $45_1 = (wasm2js_scratch_store_f32($7_1), wasm2js_scratch_load_i32(2));
                          $0_1 = $45_1 & 2147483647;
                          if ($0_1 >>> 0 >= 1061752795) {
                           if ($0_1 >>> 0 >= 1081824210) {
                            if ($0_1 >>> 0 >= 1088565718) {
                             block198 : {
                              block197 : {
                               block200 : {
                                block199 : {
                                 if ($0_1 >>> 0 <= 2139095039) {
                                  HEAP32[$44_1 + 8 >> 2] = 0;
                                  HEAP32[$44_1 + 12 >> 2] = 0;
                                  block168 : {
                                   if ($0_1 >>> 0 <= 1305022426) {
                                    $13_1 = $12_1;
                                    $12_1 = $12_1 * .6366197723675814 + 6755399441055744.0 + -6755399441055744.0;
                                    $13_1 = $13_1 + $12_1 * -1.5707963109016418 + $12_1 * -1.5893254773528196e-08;
                                    $0_1 = Math_abs($12_1) < 2147483647.0 ? ~~$12_1 : -2147483648;
                                    break block168;
                                   }
                                   $8_1 = ($0_1 >>> 23 | 0) - 150 | 0;
                                   HEAPF64[$44_1 >> 3] = (wasm2js_scratch_store_i32(2, $0_1 - ($8_1 << 23) | 0), wasm2js_scratch_load_f32());
                                   $6_1 = global$0 - 560 | 0;
                                   global$0 = $6_1;
                                   HEAP32[$6_1 + 152 >> 2] = 0;
                                   HEAP32[$6_1 + 156 >> 2] = 0;
                                   HEAP32[$6_1 + 144 >> 2] = 0;
                                   HEAP32[$6_1 + 148 >> 2] = 0;
                                   HEAP32[$6_1 + 136 >> 2] = 0;
                                   HEAP32[$6_1 + 140 >> 2] = 0;
                                   HEAP32[$6_1 + 128 >> 2] = 0;
                                   HEAP32[$6_1 + 132 >> 2] = 0;
                                   HEAP32[$6_1 + 120 >> 2] = 0;
                                   HEAP32[$6_1 + 124 >> 2] = 0;
                                   HEAP32[$6_1 + 112 >> 2] = 0;
                                   HEAP32[$6_1 + 116 >> 2] = 0;
                                   HEAP32[$6_1 + 104 >> 2] = 0;
                                   HEAP32[$6_1 + 108 >> 2] = 0;
                                   HEAP32[$6_1 + 96 >> 2] = 0;
                                   HEAP32[$6_1 + 100 >> 2] = 0;
                                   HEAP32[$6_1 + 88 >> 2] = 0;
                                   HEAP32[$6_1 + 92 >> 2] = 0;
                                   HEAP32[$6_1 + 80 >> 2] = 0;
                                   HEAP32[$6_1 + 84 >> 2] = 0;
                                   HEAP32[$6_1 + 72 >> 2] = 0;
                                   HEAP32[$6_1 + 76 >> 2] = 0;
                                   HEAP32[$6_1 + 64 >> 2] = 0;
                                   HEAP32[$6_1 + 68 >> 2] = 0;
                                   HEAP32[$6_1 + 56 >> 2] = 0;
                                   HEAP32[$6_1 + 60 >> 2] = 0;
                                   HEAP32[$6_1 + 48 >> 2] = 0;
                                   HEAP32[$6_1 + 52 >> 2] = 0;
                                   HEAP32[$6_1 + 40 >> 2] = 0;
                                   HEAP32[$6_1 + 44 >> 2] = 0;
                                   HEAP32[$6_1 + 32 >> 2] = 0;
                                   HEAP32[$6_1 + 36 >> 2] = 0;
                                   HEAP32[$6_1 + 24 >> 2] = 0;
                                   HEAP32[$6_1 + 28 >> 2] = 0;
                                   HEAP32[$6_1 + 16 >> 2] = 0;
                                   HEAP32[$6_1 + 20 >> 2] = 0;
                                   HEAP32[$6_1 + 8 >> 2] = 0;
                                   HEAP32[$6_1 + 12 >> 2] = 0;
                                   HEAP32[$6_1 >> 2] = 0;
                                   HEAP32[$6_1 + 4 >> 2] = 0;
                                   HEAP32[$6_1 + 312 >> 2] = 0;
                                   HEAP32[$6_1 + 316 >> 2] = 0;
                                   HEAP32[$6_1 + 304 >> 2] = 0;
                                   HEAP32[$6_1 + 308 >> 2] = 0;
                                   HEAP32[$6_1 + 296 >> 2] = 0;
                                   HEAP32[$6_1 + 300 >> 2] = 0;
                                   HEAP32[$6_1 + 288 >> 2] = 0;
                                   HEAP32[$6_1 + 292 >> 2] = 0;
                                   HEAP32[$6_1 + 280 >> 2] = 0;
                                   HEAP32[$6_1 + 284 >> 2] = 0;
                                   HEAP32[$6_1 + 272 >> 2] = 0;
                                   HEAP32[$6_1 + 276 >> 2] = 0;
                                   HEAP32[$6_1 + 264 >> 2] = 0;
                                   HEAP32[$6_1 + 268 >> 2] = 0;
                                   HEAP32[$6_1 + 256 >> 2] = 0;
                                   HEAP32[$6_1 + 260 >> 2] = 0;
                                   HEAP32[$6_1 + 248 >> 2] = 0;
                                   HEAP32[$6_1 + 252 >> 2] = 0;
                                   HEAP32[$6_1 + 240 >> 2] = 0;
                                   HEAP32[$6_1 + 244 >> 2] = 0;
                                   HEAP32[$6_1 + 232 >> 2] = 0;
                                   HEAP32[$6_1 + 236 >> 2] = 0;
                                   HEAP32[$6_1 + 224 >> 2] = 0;
                                   HEAP32[$6_1 + 228 >> 2] = 0;
                                   HEAP32[$6_1 + 216 >> 2] = 0;
                                   HEAP32[$6_1 + 220 >> 2] = 0;
                                   HEAP32[$6_1 + 208 >> 2] = 0;
                                   HEAP32[$6_1 + 212 >> 2] = 0;
                                   HEAP32[$6_1 + 200 >> 2] = 0;
                                   HEAP32[$6_1 + 204 >> 2] = 0;
                                   HEAP32[$6_1 + 192 >> 2] = 0;
                                   HEAP32[$6_1 + 196 >> 2] = 0;
                                   HEAP32[$6_1 + 184 >> 2] = 0;
                                   HEAP32[$6_1 + 188 >> 2] = 0;
                                   HEAP32[$6_1 + 176 >> 2] = 0;
                                   HEAP32[$6_1 + 180 >> 2] = 0;
                                   HEAP32[$6_1 + 168 >> 2] = 0;
                                   HEAP32[$6_1 + 172 >> 2] = 0;
                                   HEAP32[$6_1 + 160 >> 2] = 0;
                                   HEAP32[$6_1 + 164 >> 2] = 0;
                                   HEAP32[$6_1 + 472 >> 2] = 0;
                                   HEAP32[$6_1 + 476 >> 2] = 0;
                                   HEAP32[$6_1 + 464 >> 2] = 0;
                                   HEAP32[$6_1 + 468 >> 2] = 0;
                                   HEAP32[$6_1 + 456 >> 2] = 0;
                                   HEAP32[$6_1 + 460 >> 2] = 0;
                                   HEAP32[$6_1 + 448 >> 2] = 0;
                                   HEAP32[$6_1 + 452 >> 2] = 0;
                                   HEAP32[$6_1 + 440 >> 2] = 0;
                                   HEAP32[$6_1 + 444 >> 2] = 0;
                                   HEAP32[$6_1 + 432 >> 2] = 0;
                                   HEAP32[$6_1 + 436 >> 2] = 0;
                                   HEAP32[$6_1 + 424 >> 2] = 0;
                                   HEAP32[$6_1 + 428 >> 2] = 0;
                                   HEAP32[$6_1 + 416 >> 2] = 0;
                                   HEAP32[$6_1 + 420 >> 2] = 0;
                                   HEAP32[$6_1 + 408 >> 2] = 0;
                                   HEAP32[$6_1 + 412 >> 2] = 0;
                                   HEAP32[$6_1 + 400 >> 2] = 0;
                                   HEAP32[$6_1 + 404 >> 2] = 0;
                                   HEAP32[$6_1 + 392 >> 2] = 0;
                                   HEAP32[$6_1 + 396 >> 2] = 0;
                                   HEAP32[$6_1 + 384 >> 2] = 0;
                                   HEAP32[$6_1 + 388 >> 2] = 0;
                                   HEAP32[$6_1 + 376 >> 2] = 0;
                                   HEAP32[$6_1 + 380 >> 2] = 0;
                                   HEAP32[$6_1 + 368 >> 2] = 0;
                                   HEAP32[$6_1 + 372 >> 2] = 0;
                                   HEAP32[$6_1 + 360 >> 2] = 0;
                                   HEAP32[$6_1 + 364 >> 2] = 0;
                                   HEAP32[$6_1 + 352 >> 2] = 0;
                                   HEAP32[$6_1 + 356 >> 2] = 0;
                                   HEAP32[$6_1 + 344 >> 2] = 0;
                                   HEAP32[$6_1 + 348 >> 2] = 0;
                                   HEAP32[$6_1 + 336 >> 2] = 0;
                                   HEAP32[$6_1 + 340 >> 2] = 0;
                                   HEAP32[$6_1 + 328 >> 2] = 0;
                                   HEAP32[$6_1 + 332 >> 2] = 0;
                                   HEAP32[$6_1 + 320 >> 2] = 0;
                                   HEAP32[$6_1 + 324 >> 2] = 0;
                                   $136($6_1 + 480 | 0, 0, 80);
                                   $22_1 = HEAP32[264633];
                                   $9_1 = $22_1;
                                   $0_1 = ($8_1 - 3 | 0) / 24 | 0;
                                   $49_1 = ($0_1 | 0) > 0 ? $0_1 : 0;
                                   $1_1 = $49_1;
                                   $14_1 = ($1_1 << 2) + 1058548 | 0;
                                   while (1) {
                                    HEAPF64[$6_1 + ($2_1 << 3) >> 3] = ($1_1 | 0) < 0 ? 0.0 : +HEAP32[$14_1 >> 2];
                                    $0_1 = $2_1 >>> 0 < $9_1 >>> 0;
                                    if ($0_1) {
                                     $14_1 = $14_1 + 4 | 0;
                                     $1_1 = $1_1 + 1 | 0;
                                     $2_1 = $0_1 + $2_1 | 0;
                                     if ($9_1 >>> 0 >= $2_1 >>> 0) {
                                      continue
                                     }
                                    }
                                    break;
                                   };
                                   $1_1 = 0;
                                   while (1) {
                                    $0_1 = $1_1 << 3;
                                    HEAPF64[$0_1 + ($6_1 + 320 | 0) >> 3] = HEAPF64[$44_1 >> 3] * HEAPF64[$0_1 + $6_1 >> 3] + 0.0;
                                    $0_1 = $1_1 >>> 0 < $22_1 >>> 0;
                                    if ($0_1) {
                                     $1_1 = $0_1 + $1_1 | 0;
                                     if ($22_1 >>> 0 >= $1_1 >>> 0) {
                                      continue
                                     }
                                    }
                                    break;
                                   };
                                   $10_1 = $8_1 + Math_imul($49_1, -24) | 0;
                                   $9_1 = $10_1 - 24 | 0;
                                   $53_1 = $9_1 >>> 0 > 2046;
                                   $54_1 = $9_1 >>> 0 < 4294965305;
                                   $55_1 = ($9_1 | 0) < -1022;
                                   $56_1 = ($9_1 | 0) > 1023;
                                   wasm2js_scratch_store_i32(0, 0);
                                   $39_1 = $53_1 ? ($9_1 >>> 0 >= 3069 ? 3069 : $9_1) - 2046 | 0 : $10_1 - 1047 | 0;
                                   $24_1 = $54_1 ? ($9_1 >>> 0 <= 4294964336 ? -2960 : $9_1) + 1938 | 0 : $10_1 + 945 | 0;
                                   wasm2js_scratch_store_i32(1, ($56_1 ? $39_1 : $55_1 ? $24_1 : $9_1) + 1023 << 20);
                                   $37_1 = ($56_1 ? ($53_1 ? Infinity : 8988465674311579538646525.0e283) : $55_1 ? ($54_1 ? 0.0 : 2.004168360008973e-292) : 1.0) * +wasm2js_scratch_load_f64();
                                   $8_1 = ($6_1 + ($22_1 << 2) | 0) + 476 | 0;
                                   $26_1 = 47 - $10_1 & 31;
                                   $33_1 = 48 - $10_1 & 31;
                                   $35_1 = ($9_1 | 0) > 0;
                                   $28_1 = $9_1 - 1 | 0;
                                   $1_1 = $22_1;
                                   block187 : {
                                    label28 : while (1) {
                                     $0_1 = $1_1;
                                     $13_1 = HEAPF64[($6_1 + 320 | 0) + ($0_1 << 3) >> 3];
                                     block169 : {
                                      if (!$0_1) {
                                       break block169
                                      }
                                      $23_1 = $6_1 + 480 | 0;
                                      $2_1 = $0_1;
                                      while (1) {
                                       $12_1 = $13_1 * 5.9604644775390625e-08;
                                       if (Math_abs($12_1) < 2147483647.0) {
                                        $1_1 = ~~$12_1
                                       } else {
                                        $1_1 = -2147483648
                                       }
                                       $15_1 = +($1_1 | 0);
                                       $12_1 = $13_1 + $15_1 * -16777216.0;
                                       if (Math_abs($12_1) < 2147483647.0) {
                                        $1_1 = ~~$12_1
                                       } else {
                                        $1_1 = -2147483648
                                       }
                                       HEAP32[$23_1 >> 2] = $1_1;
                                       $13_1 = HEAPF64[($6_1 + ($2_1 << 3) | 0) + 312 >> 3] + $15_1;
                                       $1_1 = ($2_1 | 0) == 1;
                                       if ($1_1) {
                                        break block169
                                       }
                                       $23_1 = $23_1 + 4 | 0;
                                       $2_1 = $1_1 ? 1 : $2_1 - 1 | 0;
                                       if ($2_1) {
                                        continue
                                       }
                                       break;
                                      };
                                     }
                                     wasm2js_scratch_store_i32(0, 0);
                                     block171 : {
                                      block170 : {
                                       if (!$56_1) {
                                        if ($55_1) {
                                         break block170
                                        }
                                        $1_1 = $9_1;
                                        break block171;
                                       }
                                       $12_1 = $13_1 * 8988465674311579538646525.0e283;
                                       $13_1 = $53_1 ? $12_1 * 8988465674311579538646525.0e283 : $12_1;
                                       $1_1 = $39_1;
                                       break block171;
                                      }
                                      $12_1 = $13_1 * 2.004168360008973e-292;
                                      $13_1 = $54_1 ? $12_1 * 2.004168360008973e-292 : $12_1;
                                      $1_1 = $24_1;
                                     }
                                     wasm2js_scratch_store_i32(1, $1_1 + 1023 << 20);
                                     $12_1 = $13_1 * +wasm2js_scratch_load_f64();
                                     $12_1 = $12_1 + Math_floor($12_1 * .125) * -8.0;
                                     if (Math_abs($12_1) < 2147483647.0) {
                                      $42_1 = ~~$12_1
                                     } else {
                                      $42_1 = -2147483648
                                     }
                                     $13_1 = $12_1 - +($42_1 | 0);
                                     block173 : {
                                      block184 : {
                                       block175 : {
                                        block174 : {
                                         block172 : {
                                          if (!$35_1) {
                                           $20_1 = HEAP32[($6_1 + ($0_1 << 2) | 0) + 476 >> 2] >> 23;
                                           if (!$9_1) {
                                            break block172
                                           }
                                           $20_1 = 2;
                                           $25_1 = 0;
                                           if (!($13_1 >= .5)) {
                                            break block173
                                           }
                                           break block174;
                                          }
                                          $2_1 = ($6_1 + ($0_1 << 2) | 0) + 476 | 0;
                                          $1_1 = HEAP32[$2_1 >> 2];
                                          $20_1 = $1_1 >> $33_1;
                                          $1_1 = $1_1 - ($20_1 << $33_1) | 0;
                                          HEAP32[$2_1 >> 2] = $1_1;
                                          $42_1 = $20_1 + $42_1 | 0;
                                          $20_1 = $1_1 >> $26_1;
                                         }
                                         if (($20_1 | 0) <= 0) {
                                          break block175
                                         }
                                        }
                                        $23_1 = 1;
                                        block176 : {
                                         if (!$0_1) {
                                          break block176
                                         }
                                         $1_1 = 0;
                                         $14_1 = 0;
                                         if (($0_1 | 0) != 1) {
                                          $29_1 = $0_1 & 1;
                                          $27_1 = $0_1 & 30;
                                          $2_1 = $6_1 + 480 | 0;
                                          while (1) {
                                           $19_1 = HEAP32[$2_1 >> 2];
                                           block178 : {
                                            block177 : {
                                             if ($14_1) {
                                              $14_1 = 16777215
                                             } else {
                                              if (!$19_1) {
                                               break block177
                                              }
                                              $14_1 = 16777216;
                                             }
                                             HEAP32[$2_1 >> 2] = $14_1 - $19_1;
                                             $25_1 = 0;
                                             break block178;
                                            }
                                            $25_1 = 1;
                                           }
                                           $19_1 = $2_1 + 4 | 0;
                                           $23_1 = HEAP32[$19_1 >> 2];
                                           block180 : {
                                            block179 : {
                                             if ($25_1) {
                                              if (!$23_1) {
                                               break block179
                                              }
                                              $14_1 = 16777216;
                                             } else {
                                              $14_1 = 16777215
                                             }
                                             HEAP32[$19_1 >> 2] = $14_1 - $23_1;
                                             $23_1 = 0;
                                             $14_1 = 1;
                                             break block180;
                                            }
                                            $23_1 = 1;
                                            $14_1 = 0;
                                           }
                                           $2_1 = $2_1 + 8 | 0;
                                           $1_1 = $1_1 + 2 | 0;
                                           if (($27_1 | 0) != ($1_1 | 0)) {
                                            continue
                                           }
                                           break;
                                          };
                                          if (!$29_1) {
                                           break block176
                                          }
                                         }
                                         $1_1 = ($6_1 + 480 | 0) + ($1_1 << 2) | 0;
                                         $2_1 = HEAP32[$1_1 >> 2];
                                         if ($14_1) {
                                          $14_1 = 16777215
                                         } else {
                                          $23_1 = 1;
                                          if (!$2_1) {
                                           break block176
                                          }
                                          $14_1 = 16777216;
                                         }
                                         HEAP32[$1_1 >> 2] = $14_1 - $2_1;
                                         $23_1 = 0;
                                        }
                                        block181 : {
                                         if (!$35_1) {
                                          break block181
                                         }
                                         $2_1 = 8388607;
                                         block182 : {
                                          switch ($28_1 | 0) {
                                          case 1:
                                           $2_1 = 4194303;
                                           break;
                                          case 0:
                                           break block182;
                                          default:
                                           break block181;
                                          };
                                         }
                                         $1_1 = ($6_1 + ($0_1 << 2) | 0) + 476 | 0;
                                         HEAP32[$1_1 >> 2] = HEAP32[$1_1 >> 2] & $2_1;
                                        }
                                        $42_1 = $42_1 + 1 | 0;
                                        if (($20_1 | 0) == 2) {
                                         break block184
                                        }
                                       }
                                       $25_1 = $20_1;
                                       break block173;
                                      }
                                      $12_1 = 1.0 - $13_1;
                                      $13_1 = $23_1 ? $12_1 : $12_1 - $37_1;
                                      $25_1 = 2;
                                     }
                                     if ($13_1 == 0.0) {
                                      $2_1 = $8_1;
                                      $1_1 = $0_1;
                                      block185 : {
                                       $23_1 = $0_1 - 1 | 0;
                                       if ($22_1 >>> 0 > $23_1 >>> 0) {
                                        break block185
                                       }
                                       $14_1 = 0;
                                       while (1) {
                                        block186 : {
                                         $14_1 = HEAP32[($6_1 + 480 | 0) + ($23_1 << 2) >> 2] | $14_1;
                                         if ($22_1 >>> 0 >= $23_1 >>> 0) {
                                          break block186
                                         }
                                         $23_1 = $23_1 - ($22_1 >>> 0 < $23_1 >>> 0) | 0;
                                         if ($22_1 >>> 0 <= $23_1 >>> 0) {
                                          continue
                                         }
                                        }
                                        break;
                                       };
                                       $1_1 = $0_1;
                                       if (!$14_1) {
                                        break block185
                                       }
                                       $2_1 = ($6_1 + ($0_1 << 2) | 0) + 476 | 0;
                                       while (1) {
                                        $0_1 = $0_1 - 1 | 0;
                                        $9_1 = $9_1 - 24 | 0;
                                        $1_1 = HEAP32[$2_1 >> 2];
                                        $2_1 = $2_1 - 4 | 0;
                                        if (!$1_1) {
                                         continue
                                        }
                                        break;
                                       };
                                       break block187;
                                      }
                                      while (1) {
                                       $1_1 = $1_1 + 1 | 0;
                                       $20_1 = HEAP32[$2_1 >> 2];
                                       $2_1 = $2_1 - 4 | 0;
                                       if (!$20_1) {
                                        continue
                                       }
                                       break;
                                      };
                                      if ($0_1 >>> 0 >= $1_1 >>> 0) {
                                       continue
                                      }
                                      $14_1 = $0_1 + 1 | 0;
                                      while (1) {
                                       $2_1 = $14_1 << 3;
                                       $0_1 = $2_1 + $6_1 | 0;
                                       HEAPF64[$0_1 >> 3] = HEAP32[($14_1 + $49_1 << 2) + 1058548 >> 2];
                                       HEAPF64[$2_1 + ($6_1 + 320 | 0) >> 3] = HEAPF64[$44_1 >> 3] * HEAPF64[$0_1 >> 3] + 0.0;
                                       if ($1_1 >>> 0 <= $14_1 >>> 0) {
                                        continue label28
                                       }
                                       $0_1 = ($1_1 >>> 0 > $14_1 >>> 0) + $14_1 | 0;
                                       $14_1 = $0_1;
                                       if ($0_1 >>> 0 <= $1_1 >>> 0) {
                                        continue
                                       }
                                       break;
                                      };
                                      continue;
                                     }
                                     break;
                                    };
                                    block188 : {
                                     block190 : {
                                      block189 : {
                                       $2_1 = 0 - $9_1 | 0;
                                       if (($2_1 | 0) <= 1023) {
                                        if (($2_1 | 0) >= -1022) {
                                         break block188
                                        }
                                        $13_1 = $13_1 * 2.004168360008973e-292;
                                        if ($2_1 >>> 0 <= 4294965304) {
                                         break block189
                                        }
                                        $2_1 = 969 - $9_1 | 0;
                                        break block188;
                                       }
                                       $13_1 = $13_1 * 8988465674311579538646525.0e283;
                                       if ($2_1 >>> 0 > 2046) {
                                        break block190
                                       }
                                       $2_1 = -1023 - $9_1 | 0;
                                       break block188;
                                      }
                                      $13_1 = $13_1 * 2.004168360008973e-292;
                                      $2_1 = ($2_1 >>> 0 <= 4294964336 ? -2960 : $2_1) + 1938 | 0;
                                      break block188;
                                     }
                                     $13_1 = $13_1 * 8988465674311579538646525.0e283;
                                     $2_1 = ($2_1 >>> 0 >= 3069 ? 3069 : $2_1) - 2046 | 0;
                                    }
                                    wasm2js_scratch_store_i32(0, 0);
                                    wasm2js_scratch_store_i32(1, $2_1 + 1023 << 20);
                                    $13_1 = $13_1 * +wasm2js_scratch_load_f64();
                                    if ($13_1 >= 16777216.0) {
                                     $2_1 = ($6_1 + 480 | 0) + ($0_1 << 2) | 0;
                                     $15_1 = $13_1;
                                     $12_1 = $13_1 * 5.9604644775390625e-08;
                                     if (Math_abs($12_1) < 2147483647.0) {
                                      $1_1 = ~~$12_1
                                     } else {
                                      $1_1 = -2147483648
                                     }
                                     $13_1 = +($1_1 | 0);
                                     $12_1 = $15_1 + $13_1 * -16777216.0;
                                     if (Math_abs($12_1) < 2147483647.0) {
                                      $1_1 = ~~$12_1
                                     } else {
                                      $1_1 = -2147483648
                                     }
                                     HEAP32[$2_1 >> 2] = $1_1;
                                     $9_1 = $10_1;
                                     $0_1 = $0_1 + 1 | 0;
                                    }
                                    HEAP32[($6_1 + 480 | 0) + ($0_1 << 2) >> 2] = Math_abs($13_1) < 2147483647.0 ? ~~$13_1 : -2147483648;
                                   }
                                   block192 : {
                                    block193 : {
                                     block191 : {
                                      if (($9_1 | 0) <= 1023) {
                                       if (($9_1 | 0) < -1022) {
                                        break block191
                                       }
                                       $13_1 = 1.0;
                                       break block192;
                                      }
                                      if ($9_1 >>> 0 > 2046) {
                                       break block193
                                      }
                                      $9_1 = $9_1 - 1023 | 0;
                                      $13_1 = 8988465674311579538646525.0e283;
                                      break block192;
                                     }
                                     if ($9_1 >>> 0 > 4294965304) {
                                      $9_1 = $9_1 + 969 | 0;
                                      $13_1 = 2.004168360008973e-292;
                                      break block192;
                                     }
                                     $9_1 = ($9_1 >>> 0 <= 4294964336 ? -2960 : $9_1) + 1938 | 0;
                                     $13_1 = 0.0;
                                     break block192;
                                    }
                                    $9_1 = ($9_1 >>> 0 >= 3069 ? 3069 : $9_1) - 2046 | 0;
                                    $13_1 = Infinity;
                                   }
                                   wasm2js_scratch_store_i32(0, 0);
                                   wasm2js_scratch_store_i32(1, $9_1 + 1023 << 20);
                                   $13_1 = $13_1 * +wasm2js_scratch_load_f64();
                                   if ($0_1 & 1) {
                                    $9_1 = $0_1
                                   } else {
                                    HEAPF64[($6_1 + 320 | 0) + ($0_1 << 3) >> 3] = $13_1 * +HEAP32[($6_1 + 480 | 0) + ($0_1 << 2) >> 2];
                                    $13_1 = $13_1 * 5.9604644775390625e-08;
                                    $9_1 = $0_1 - 1 | 0;
                                   }
                                   if ($0_1) {
                                    $2_1 = ($6_1 + ($9_1 << 3) | 0) + 312 | 0;
                                    $1_1 = ($6_1 + ($9_1 << 2) | 0) + 476 | 0;
                                    while (1) {
                                     $12_1 = $13_1 * 5.9604644775390625e-08;
                                     HEAPF64[$2_1 >> 3] = $12_1 * +HEAP32[$1_1 >> 2];
                                     HEAPF64[$2_1 + 8 >> 3] = $13_1 * +HEAP32[$1_1 + 4 >> 2];
                                     $2_1 = $2_1 - 16 | 0;
                                     $1_1 = $1_1 - 8 | 0;
                                     $13_1 = $12_1 * 5.9604644775390625e-08;
                                     $8_1 = ($9_1 | 0) != 1;
                                     $9_1 = $9_1 - 2 | 0;
                                     if ($8_1) {
                                      continue
                                     }
                                     break;
                                    };
                                   }
                                   $19_1 = $0_1 + 1 | 0;
                                   $23_1 = ($6_1 + 320 | 0) + ($0_1 << 3) | 0;
                                   $2_1 = $0_1;
                                   while (1) {
                                    $9_1 = $2_1;
                                    $27_1 = $0_1 - $2_1 | 0;
                                    $1_1 = $22_1 >>> 0 < $27_1 >>> 0 ? $22_1 : $27_1;
                                    block195 : {
                                     block194 : {
                                      if (!$1_1) {
                                       $13_1 = 0.0;
                                       $1_1 = 0;
                                       break block194;
                                      }
                                      $1_1 = $1_1 + 1 | 0;
                                      $20_1 = $1_1 & 1;
                                      $10_1 = $1_1 & -2;
                                      $13_1 = 0.0;
                                      $2_1 = 0;
                                      $1_1 = 0;
                                      while (1) {
                                       $8_1 = $2_1 + $23_1 | 0;
                                       $13_1 = $13_1 + HEAPF64[$2_1 + 1058816 >> 3] * HEAPF64[$8_1 >> 3] + HEAPF64[$2_1 + 1058824 >> 3] * HEAPF64[$8_1 + 8 >> 3];
                                       $2_1 = $2_1 + 16 | 0;
                                       $1_1 = $1_1 + 2 | 0;
                                       if (($10_1 | 0) != ($1_1 | 0)) {
                                        continue
                                       }
                                       break;
                                      };
                                      if (!$20_1) {
                                       break block195
                                      }
                                     }
                                     $13_1 = $13_1 + HEAPF64[($1_1 << 3) + 1058816 >> 3] * HEAPF64[($6_1 + 320 | 0) + ($1_1 + $9_1 << 3) >> 3];
                                    }
                                    HEAPF64[($6_1 + 160 | 0) + ($27_1 << 3) >> 3] = $13_1;
                                    $23_1 = $23_1 - 8 | 0;
                                    $2_1 = $9_1 - 1 | 0;
                                    if ($9_1) {
                                     continue
                                    }
                                    break;
                                   };
                                   $9_1 = $19_1 & 3;
                                   block196 : {
                                    if (!$9_1) {
                                     $13_1 = 0.0;
                                     $1_1 = $0_1;
                                     break block196;
                                    }
                                    $2_1 = ($6_1 + 160 | 0) + ($0_1 << 3) | 0;
                                    $13_1 = 0.0;
                                    $1_1 = $0_1;
                                    while (1) {
                                     $1_1 = $1_1 - 1 | 0;
                                     $13_1 = $13_1 + HEAPF64[$2_1 >> 3];
                                     $2_1 = $2_1 - 8 | 0;
                                     $9_1 = $9_1 - 1 | 0;
                                     if ($9_1) {
                                      continue
                                     }
                                     break;
                                    };
                                   }
                                   if ($0_1 >>> 0 >= 3) {
                                    $2_1 = ($6_1 + ($1_1 << 3) | 0) + 136 | 0;
                                    while (1) {
                                     $13_1 = $13_1 + HEAPF64[$2_1 + 24 >> 3] + HEAPF64[$2_1 + 16 >> 3] + HEAPF64[$2_1 + 8 >> 3] + HEAPF64[$2_1 >> 3];
                                     $2_1 = $2_1 - 32 | 0;
                                     $0_1 = ($1_1 | 0) != 3;
                                     $1_1 = $1_1 - 4 | 0;
                                     if ($0_1) {
                                      continue
                                     }
                                     break;
                                    };
                                   }
                                   HEAPF64[$44_1 + 8 >> 3] = $25_1 ? -$13_1 : $13_1;
                                   global$0 = $6_1 + 560 | 0;
                                   $0_1 = $42_1 & 7;
                                   if (($45_1 | 0) >= 0) {
                                    $13_1 = HEAPF64[$44_1 + 8 >> 3];
                                    break block168;
                                   }
                                   $0_1 = 0 - $0_1 | 0;
                                   $13_1 = -HEAPF64[$44_1 + 8 >> 3];
                                  }
                                  switch (($0_1 & 3) - 1 | 0) {
                                  case 0:
                                   break block197;
                                  case 1:
                                   break block198;
                                  case 2:
                                   break block199;
                                  default:
                                   break block200;
                                  };
                                 }
                                 $7_1 = Math_fround($7_1 - $7_1);
                                 break block201;
                                }
                                $15_1 = $13_1 * $13_1;
                                $12_1 = $13_1 * $15_1;
                                $7_1 = Math_fround($12_1 * ($15_1 * $15_1) * ($15_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($13_1 + $12_1 * ($15_1 * .008333329385889463 + -.16666666641626524)));
                                break block201;
                               }
                               $15_1 = $13_1 * $13_1;
                               $12_1 = $15_1 * $15_1;
                               $7_1 = Math_fround($15_1 * -.499999997251031 + 1.0 + $12_1 * .04166662332373906 + $15_1 * $12_1 * ($15_1 * 2.439044879627741e-05 + -.001388676377460993));
                               break block201;
                              }
                              $15_1 = $13_1 * $13_1;
                              $12_1 = $15_1 * -$13_1;
                              $7_1 = Math_fround($12_1 * ($15_1 * $15_1) * ($15_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($12_1 * ($15_1 * .008333329385889463 + -.16666666641626524) - $13_1));
                              break block201;
                             }
                             $15_1 = $13_1 * $13_1;
                             $12_1 = $15_1 * $15_1;
                             $7_1 = Math_fround(-Math_fround($15_1 * -.499999997251031 + 1.0 + $12_1 * .04166662332373906 + $15_1 * $12_1 * ($15_1 * 2.439044879627741e-05 + -.001388676377460993)));
                             break block201;
                            }
                            if ($0_1 >>> 0 > 1085271519) {
                             break block202
                            }
                            if (($45_1 | 0) >= 0) {
                             $15_1 = $12_1 + -4.71238898038469;
                             $37_1 = $15_1 * $15_1;
                             $12_1 = $15_1 * $37_1;
                             $7_1 = Math_fround($12_1 * ($37_1 * $37_1) * ($37_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($15_1 + $12_1 * ($37_1 * .008333329385889463 + -.16666666641626524)));
                             break block201;
                            }
                            $15_1 = -4.71238898038469 - $12_1;
                            $37_1 = $15_1 * $15_1;
                            $12_1 = $15_1 * $37_1;
                            $7_1 = Math_fround($12_1 * ($37_1 * $37_1) * ($37_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($15_1 + $12_1 * ($37_1 * .008333329385889463 + -.16666666641626524)));
                            break block201;
                           }
                           if ($0_1 >>> 0 > 1075235811) {
                            break block203
                           }
                           if (($45_1 | 0) >= 0) {
                            $15_1 = 1.5707963267948966 - $12_1;
                            $37_1 = $15_1 * $15_1;
                            $12_1 = $15_1 * $37_1;
                            $7_1 = Math_fround($12_1 * ($37_1 * $37_1) * ($37_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($15_1 + $12_1 * ($37_1 * .008333329385889463 + -.16666666641626524)));
                            break block201;
                           }
                           $15_1 = $12_1 + 1.5707963267948966;
                           $37_1 = $15_1 * $15_1;
                           $12_1 = $15_1 * $37_1;
                           $7_1 = Math_fround($12_1 * ($37_1 * $37_1) * ($37_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($15_1 + $12_1 * ($37_1 * .008333329385889463 + -.16666666641626524)));
                           break block201;
                          }
                          if ($0_1 >>> 0 >= 964689920) {
                           $15_1 = $12_1 * $12_1;
                           $12_1 = $15_1 * $15_1;
                           $7_1 = Math_fround($15_1 * -.499999997251031 + 1.0 + $12_1 * .04166662332373906 + $15_1 * $12_1 * ($15_1 * 2.439044879627741e-05 + -.001388676377460993));
                           break block201;
                          }
                          HEAPF32[$44_1 + 8 >> 2] = $7_1 + Math_fround(1329227995784915872903807.0e12);
                          $7_1 = Math_fround(1.0);
                          break block201;
                         }
                         $12_1 = (($45_1 | 0) >= 0 ? -6.283185307179586 : 6.283185307179586) + $12_1;
                         $15_1 = $12_1 * $12_1;
                         $12_1 = $15_1 * $15_1;
                         $7_1 = Math_fround($15_1 * -.499999997251031 + 1.0 + $12_1 * .04166662332373906 + $15_1 * $12_1 * ($15_1 * 2.439044879627741e-05 + -.001388676377460993));
                         break block201;
                        }
                        $12_1 = (($45_1 | 0) >= 0 ? -3.141592653589793 : 3.141592653589793) + $12_1;
                        $15_1 = $12_1 * $12_1;
                        $12_1 = $15_1 * $15_1;
                        $7_1 = Math_fround(-Math_fround($15_1 * -.499999997251031 + 1.0 + $12_1 * .04166662332373906 + $15_1 * $12_1 * ($15_1 * 2.439044879627741e-05 + -.001388676377460993)));
                       }
                       global$0 = $44_1 + 16 | 0;
                       HEAPF32[$11_1 >> 2] = Math_fround($7_1 + $7_1) + $21_1;
                      }
                      if ($34_1 < Math_fround(-16.0)) {
                       break block162
                      }
                      if ($34_1 > Math_fround(1096.0)) {
                       break block162
                      }
                     }
                     block205 : {
                      $20_1 = HEAP32[$4_1 + 8 >> 2];
                      if ($16_1 >>> 0 < $20_1 >>> 0) {
                       block207 : {
                        block204 : {
                         block206 : {
                          $0_1 = HEAP32[$4_1 + 4 >> 2] + $17_1 | 0;
                          switch (HEAPU8[$0_1 + 35 | 0] - 6 | 0) {
                          case 0:
                           break block204;
                          case 4:
                           break block206;
                          default:
                           break block205;
                          };
                         }
                         if ($5_1) {
                          break block207
                         }
                         break block205;
                        }
                        if (!(HEAPU16[$0_1 + 32 >> 1] != 0 & $5_1)) {
                         break block205
                        }
                       }
                       $21_1 = Math_fround(HEAPF32[$0_1 >> 2] - $38_1);
                       $7_1 = Math_fround(Math_abs($21_1));
                       if (!($7_1 < Math_fround(170.0))) {
                        break block205
                       }
                       if (!($7_1 > Math_fround(6.0))) {
                        break block205
                       }
                       $7_1 = Math_fround(Math_fround((wasm2js_scratch_store_i32(2, (wasm2js_scratch_store_f32($21_1), wasm2js_scratch_load_i32(2)) & -2147483648 | 1065353216), wasm2js_scratch_load_f32()) * Math_fround(1.899999976158142)) + HEAPF32[$46_1 + 8 >> 2]);
                       $7_1 = $7_1 < Math_fround(44.0) ? Math_fround(44.0) : $7_1;
                       HEAPF32[$46_1 + 8 >> 2] = $7_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $7_1;
                       break block205;
                      }
                      $111($16_1, $20_1, 1051168);
                      wasm2js_trap();
                     }
                     if (HEAPU16[$0_1 + 32 >> 1] == 1) {
                      $16($4_1, 1051184, 5);
                      $0_1 = HEAPU8[$4_1 + 368 | 0];
                      HEAP8[$4_1 + 368 | 0] = $0_1 >>> 0 <= 4 ? 4 : $0_1;
                      $20_1 = HEAP32[$4_1 + 8 >> 2];
                     }
                     block211 : {
                      block208 : {
                       if ($16_1 >>> 0 < $20_1 >>> 0) {
                        $27_1 = HEAP32[$4_1 + 4 >> 2] + $17_1 | 0;
                        $11_1 = HEAPU8[$27_1 + 34 | 0];
                        $19_1 = 1 - $11_1 | 0;
                        if ($19_1 >>> 0 > 1) {
                         break block208
                        }
                        if (HEAPU16[$27_1 + 32 >> 1]) {
                         break block157
                        }
                        $8_1 = $27_1 + 37 | 0;
                        if (HEAPU8[$8_1 | 0]) {
                         break block157
                        }
                        $10_1 = $27_1 + 36 | 0;
                        $22_1 = HEAPU8[$10_1 | 0];
                        if (!$22_1) {
                         break block157
                        }
                        $2_1 = Math_imul($19_1, 108) + $40_1 | 0;
                        if (HEAPU16[$2_1 + 68 >> 1]) {
                         break block157
                        }
                        $31_1 = HEAPF32[$27_1 >> 2];
                        $0_1 = HEAPU8[$27_1 + 38 | 0];
                        $25_1 = HEAPU8[$27_1 + 35 | 0];
                        $9_1 = HEAP32[$27_1 + 24 >> 2];
                        $38_1 = HEAPF32[$27_1 + 20 >> 2];
                        $30_1 = HEAPF32[$27_1 + 16 >> 2];
                        $21_1 = HEAPF32[$27_1 + 8 >> 2];
                        $34_1 = HEAPF32[$27_1 + 4 >> 2];
                        $1_1 = HEAPU8[$2_1 + 95 | 0];
                        block209 : {
                         if ($1_1 >>> 0 > 22) {
                          break block209
                         }
                         if (1 << $1_1 & 6316032) {
                          break block157
                         }
                         if (($1_1 | 0) != 12) {
                          break block209
                         }
                         if (HEAPU8[$2_1 + 104 | 0]) {
                          break block157
                         }
                         if (HEAPU8[$2_1 + 84 | 0] > 3) {
                          break block157
                         }
                        }
                        if (Math_fround(Math_abs(Math_fround($31_1 - HEAPF32[$2_1 + 8 >> 2]))) > Math_fround(Math_fround($30_1 * Math_fround(.5)) + Math_fround(20.0))) {
                         break block157
                        }
                        $63_1 = HEAPF32[$2_1 + 12 >> 2];
                        $7_1 = $45($2_1);
                        if (Math_fround(Math_abs(Math_fround($34_1 - Math_fround($63_1 - Math_fround($7_1 * Math_fround(.5)))))) > Math_fround(Math_fround($38_1 + $7_1) * Math_fround(.5))) {
                         break block157
                        }
                        block210 : {
                         $1_1 = $25_1 - 5 | 0;
                         if ($1_1 >>> 0 > 29) {
                          break block210
                         }
                         if (!(1 << $1_1 & 916819323)) {
                          break block210
                         }
                         $20_1 = 0;
                         $5_1 = $0_1;
                         break block211;
                        }
                        $20_1 = 1;
                        if ($0_1 & 1) {
                         $5_1 = 1;
                         break block211;
                        }
                        $5_1 = 0;
                        if (!HEAPU8[$2_1 + 81 | 0]) {
                         break block211
                        }
                        if (HEAP8[$2_1 + 97 | 0] & 1) {
                         break block211
                        }
                        if (HEAPU8[$2_1 + 96 | 0] != 16) {
                         break block211
                        }
                        $1_1 = HEAP32[$4_1 + 348 >> 2];
                        $1_1 = $1_1 << 13 ^ $1_1;
                        $1_1 = $1_1 >>> 17 ^ $1_1;
                        $1_1 = $1_1 << 5 ^ $1_1;
                        HEAP32[$4_1 + 348 >> 2] = $1_1;
                        if (($1_1 >>> 8 >>> 0) % 100 >>> 0 > 49) {
                         break block211
                        }
                        HEAP16[$27_1 + 28 >> 1] = 0;
                        $15($4_1, 4, $31_1, $34_1, 16);
                        $16($4_1, 1051004, 4);
                        break block157;
                       }
                       $111($16_1, $20_1, 1051256);
                       wasm2js_trap();
                      }
                      $111($19_1, 2, 1051272);
                      wasm2js_trap();
                     }
                     block224 : {
                      block218 : {
                       block223 : {
                        block221 : {
                         block220 : {
                          block222 : {
                           block217 : {
                            block216 : {
                             block219 : {
                              block212 : {
                               block214 : {
                                block213 : {
                                 block215 : {
                                  switch ($25_1 - 31 | 0) {
                                  case 0:
                                  case 2:
                                   break block212;
                                  case 1:
                                   break block213;
                                  case 3:
                                   break block214;
                                  default:
                                   break block215;
                                  };
                                 }
                                 switch ($25_1 - 9 | 0) {
                                 case 1:
                                  break block212;
                                 case 0:
                                  break block214;
                                 default:
                                  break block213;
                                 };
                                }
                                if (($22_1 | 0) == 1) {
                                 break block216
                                }
                                if ($20_1) {
                                 break block217
                                }
                                $23_1 = 0;
                                $30_1 = Math_fround(1.7999999523162842);
                                $1_1 = 0;
                                break block218;
                               }
                               $1_1 = $30_1 < Math_fround(92.0);
                               break block219;
                              }
                              $1_1 = ($22_1 | 0) != 1;
                             }
                             $30_1 = $1_1 ? Math_fround(0.0) : Math_fround(1.7999999523162842);
                             $2_1 = $20_1 ^ 1 | $1_1;
                             if (($22_1 | 0) != 1) {
                              if (!$2_1) {
                               break block217
                              }
                              $23_1 = 0;
                              break block218;
                             }
                             if ($2_1) {
                              $23_1 = $1_1 ^ 1;
                              break block218;
                             }
                             $1_1 = 1;
                             if (!($5_1 & 1)) {
                              break block220
                             }
                             break block221;
                            }
                            if ($20_1) {
                             break block222
                            }
                            $1_1 = 0;
                            $23_1 = 1;
                            $30_1 = Math_fround(1.7999999523162842);
                            break block218;
                           }
                           $2_1 = $5_1 & 1;
                           $23_1 = $2_1 ? 30 : 21;
                           $1_1 = 0;
                           $30_1 = $2_1 ? Math_fround(2.5999999046325684) : Math_fround(4.599999904632568);
                           break block223;
                          }
                          $1_1 = 1;
                          if ($5_1 & 1) {
                           break block221
                          }
                         }
                         $1_1 = 0;
                         $23_1 = 21;
                         $30_1 = Math_fround(4.599999904632568);
                         break block223;
                        }
                        $23_1 = 30;
                        $30_1 = Math_fround(8.600000381469727);
                       }
                       $7_1 = Math_fround(-7.0);
                       break block224;
                      }
                      $1_1 = $5_1 & $23_1 | ($1_1 | $20_1) ^ 1;
                      $23_1 = $5_1 & 1 ? 30 : 21;
                      $7_1 = $20_1 ? Math_fround(-7.0) : Math_fround(-8.399999618530273);
                     }
                     HEAP32[$58_1 >> 2] = 0;
                     HEAP32[$58_1 + 4 >> 2] = 0;
                     HEAP32[$58_1 + 8 >> 2] = 0;
                     HEAP32[$58_1 + 12 >> 2] = 0;
                     $2_1 = $22_1 - 1 | 0;
                     HEAP8[$10_1 | 0] = $2_1;
                     HEAP8[$8_1 | 0] = 9;
                     HEAP32[$3_1 + 260 >> 2] = 0;
                     HEAP32[$3_1 + 232 >> 2] = $9_1;
                     HEAP8[$3_1 + 272 | 0] = $0_1;
                     HEAP16[$3_1 + 266 >> 1] = 15;
                     HEAP16[$3_1 + 268 >> 1] = 0;
                     HEAP16[$3_1 + 264 >> 1] = $23_1;
                     HEAPF32[$3_1 + 256 >> 2] = $7_1;
                     HEAPF32[$3_1 + 252 >> 2] = $30_1;
                     HEAP8[$3_1 + 271 | 0] = 1;
                     HEAP8[$3_1 + 270 | 0] = $1_1 & 1;
                     block225 : {
                      if ($2_1 & 255) {
                       break block225
                      }
                      if (!(($25_1 | 0) != 7 & $20_1)) {
                       break block225
                      }
                      HEAP16[$27_1 + 28 >> 1] = 0;
                     }
                     block226 : {
                      if (($25_1 | 0) != 7) {
                       if (($25_1 | 0) != 15 & ($25_1 | 0) != 20) {
                        break block226
                       }
                       HEAP16[$27_1 + 28 >> 1] = 8;
                       break block226;
                      }
                      HEAP8[$10_1 | 0] = 0;
                     }
                     $0_1 = HEAP32[($3_1 + 16 | 0) + ($19_1 << 2) >> 2];
                     HEAPF32[$3_1 + 128 >> 2] = $21_1;
                     HEAP32[$3_1 + 124 >> 2] = $20_1;
                     HEAPF32[$3_1 + 120 >> 2] = $31_1;
                     if (!$48($4_1, $11_1, $19_1, $3_1 + 232 | 0, $0_1, $3_1 + 120 | 0)) {
                      break block157
                     }
                     $0_1 = HEAP32[$4_1 + 8 >> 2];
                     if ($0_1 >>> 0 > $16_1 >>> 0) {
                      HEAP16[(HEAP32[$4_1 + 4 >> 2] + $17_1 | 0) + 28 >> 1] = 0;
                      break block157;
                     }
                     $111($16_1, $0_1, 1051288);
                     wasm2js_trap();
                    }
                    HEAP16[$59_1 >> 1] = 0;
                   }
                   $17_1 = $17_1 + 40 | 0;
                   $16_1 = $16_1 + 1 | 0;
                   if (($36_1 | 0) != ($16_1 | 0)) {
                    continue
                   }
                   break;
                  };
                 }
                 $1_1 = 0;
                 $0_1 = HEAP32[$4_1 + 8 >> 2];
                 if ($0_1) {
                  block227 : {
                   $2_1 = HEAP32[$4_1 + 4 >> 2];
                   $5_1 = $2_1 + 68 | 0;
                   while (1) {
                    if (!HEAPU16[$5_1 - 40 >> 1]) {
                     if ($0_1 >>> 0 > $1_1 + 1 >>> 0) {
                      $0_1 = $0_1 + ($1_1 ^ -1) | 0;
                      while (1) {
                       if (HEAPU16[$5_1 >> 1]) {
                        $135($2_1 + Math_imul($1_1, 40) | 0, $5_1 - 28 | 0, 40);
                        $1_1 = $1_1 + 1 | 0;
                       }
                       $5_1 = $5_1 + 40 | 0;
                       $0_1 = $0_1 - 1 | 0;
                       if ($0_1) {
                        continue
                       }
                       break;
                      };
                     }
                     HEAP32[$4_1 + 8 >> 2] = $1_1;
                     break block227;
                    }
                    $5_1 = $5_1 + 40 | 0;
                    $1_1 = $1_1 + 1 | 0;
                    if (($0_1 | 0) != ($1_1 | 0)) {
                     continue
                    }
                    break;
                   };
                  }
                 }
                 if (HEAPU8[$4_1 + 359 | 0] != 3) {
                  $2_1 = HEAP32[$4_1 + 336 >> 2];
                  HEAP32[$4_1 + 336 >> 2] = $2_1 - (($2_1 | 0) != 0);
                  $1_1 = HEAP32[$4_1 + 252 >> 2];
                  $0_1 = HEAP32[$4_1 + 144 >> 2];
                  block228 : {
                   if ($2_1 >>> 0 < 2) {
                    break block228
                   }
                   if (($0_1 | 0) <= 0) {
                    break block228
                   }
                   if (($1_1 | 0) > 0) {
                    break block10
                   }
                  }
                  $9_1 = ($0_1 | 0) <= 0;
                  $8_1 = ($1_1 | 0) <= 0;
                  $0_1 = 0;
                  $11_1 = global$0 - 16 | 0;
                  global$0 = $11_1;
                  HEAP16[$4_1 + 352 >> 1] = 130;
                  HEAP8[$4_1 + 360 | 0] = 2;
                  HEAP32[$4_1 + 8 >> 2] = 0;
                  $14_1 = 188;
                  while (1) {
                   HEAP16[$4_1 + $14_1 >> 1] = 0;
                   $14_1 = $14_1 + 108 | 0;
                   if (($14_1 | 0) != 404) {
                    continue
                   }
                   break;
                  };
                  block243 : {
                   block242 : {
                    block239 : {
                     block241 : {
                      block234 : {
                       if ($9_1 | $8_1) {
                        $5_1 = $4_1 + 120 | 0;
                        HEAP8[$4_1 + 368 | 0] = 16;
                        HEAP16[$4_1 + 366 >> 1] = 12302;
                        $16($4_1, 1050965, 2);
                        HEAP16[$11_1 + 8 >> 1] = $9_1 | ($8_1 ? 256 : 0);
                        $2_1 = $11_1 + 8 | 0;
                        $14_1 = 0;
                        while (1) {
                         if (HEAPU8[$2_1 + $14_1 | 0]) {
                          $1_1 = $5_1 + Math_imul($14_1, 108) | 0;
                          HEAP16[$1_1 + 100 >> 1] = 0;
                          HEAP8[$1_1 + 82 | 0] = 0;
                          HEAP16[$1_1 + 62 >> 1] = 0;
                          HEAP16[$1_1 + 64 >> 1] = 0;
                          HEAP8[$1_1 + 95 | 0] = 14;
                          HEAP8[$1_1 + 85 | 0] = 0;
                          HEAP32[$1_1 + 44 >> 2] = HEAP32[$1_1 + 44 >> 2] + 1;
                         }
                         $14_1 = 1;
                         $1_1 = $0_1;
                         $0_1 = 1;
                         if (!$1_1) {
                          continue
                         }
                         break;
                        };
                        block237 : {
                         block233 : {
                          block236 : {
                           block235 : {
                            block229 : {
                             if (!$9_1) {
                              if (!$8_1) {
                               break block229
                              }
                              HEAP8[$4_1 + 207 | 0] = HEAPU8[$4_1 + 207 | 0] + 1;
                              block231 : {
                               block232 : {
                                block230 : {
                                 $2_1 = HEAP32[$4_1 + 144 >> 2] == HEAP32[$4_1 + 148 >> 2];
                                 $5_1 = $2_1 ? 13 : 5;
                                 if ($5_1 >>> 0 <= 2147483647) {
                                  if ($5_1) {
                                   break block230
                                  }
                                  HEAP32[$11_1 + 8 >> 2] = 1;
                                  HEAP32[$11_1 + 4 >> 2] = 0;
                                  $0_1 = 0;
                                  break block231;
                                 }
                                 HEAP32[$11_1 + 4 >> 2] = 0;
                                 break block232;
                                }
                                $0_1 = $73($5_1, 1);
                                if (!$0_1) {
                                 HEAP32[$11_1 + 8 >> 2] = $5_1;
                                 HEAP32[$11_1 + 4 >> 2] = 1;
                                 break block232;
                                }
                                HEAP32[$11_1 + 8 >> 2] = $0_1;
                                HEAP32[$11_1 + 4 >> 2] = $5_1;
                                $0_1 = 0;
                                break block231;
                               }
                               $0_1 = 1;
                              }
                              HEAP32[$11_1 >> 2] = $0_1;
                              $1_1 = HEAP32[$11_1 + 4 >> 2];
                              if (HEAP32[$11_1 >> 2] == 1) {
                               break block233
                              }
                              $0_1 = HEAP32[$11_1 + 8 >> 2];
                              if ($5_1) {
                               $135($0_1, $2_1 ? 1050972 : 1050967, $5_1)
                              }
                              $4($4_1 + 24 | 0, 1, 1);
                              HEAP32[$4_1 + 32 >> 2] = $5_1;
                              HEAP32[$4_1 + 28 >> 2] = $0_1;
                              HEAP32[$4_1 + 24 >> 2] = $1_1;
                              HEAP32[$4_1 + 344 >> 2] = (HEAP32[$4_1 + 344 >> 2] + (HEAP32[$4_1 + 144 >> 2] + ($2_1 ? 2500 : 1e3) | 0) | 0) + Math_imul(HEAPU32[$4_1 + 336 >> 2] / 60 | 0, 10);
                              break block234;
                             }
                             if ($8_1) {
                              break block235
                             }
                            }
                            HEAP8[$4_1 + 315 | 0] = HEAPU8[$4_1 + 315 | 0] + 1;
                            $1_1 = $73(5, 1);
                            if (!$1_1) {
                             break block236
                            }
                            HEAP8[$1_1 + 4 | 0] = HEAPU8[1050971];
                            $0_1 = HEAPU8[1050967] | HEAPU8[1050968] << 8 | (HEAPU8[1050969] << 16 | HEAPU8[1050970] << 24);
                            HEAP8[$1_1 | 0] = $0_1;
                            HEAP8[$1_1 + 1 | 0] = $0_1 >>> 8;
                            HEAP8[$1_1 + 2 | 0] = $0_1 >>> 16;
                            HEAP8[$1_1 + 3 | 0] = $0_1 >>> 24;
                            $4($4_1 + 24 | 0, 1, 1);
                            HEAP32[$4_1 + 32 >> 2] = 5;
                            HEAP32[$4_1 + 28 >> 2] = $1_1;
                            HEAP32[$4_1 + 24 >> 2] = 5;
                            break block234;
                           }
                           $2_1 = $73(12, 1);
                           if (!$2_1) {
                            break block237
                           }
                           $0_1 = HEAPU8[1050993] | HEAPU8[1050994] << 8 | (HEAPU8[1050995] << 16 | HEAPU8[1050996] << 24);
                           HEAP8[$2_1 + 8 | 0] = $0_1;
                           HEAP8[$2_1 + 9 | 0] = $0_1 >>> 8;
                           HEAP8[$2_1 + 10 | 0] = $0_1 >>> 16;
                           HEAP8[$2_1 + 11 | 0] = $0_1 >>> 24;
                           $1_1 = HEAPU8[1050989] | HEAPU8[1050990] << 8 | (HEAPU8[1050991] << 16 | HEAPU8[1050992] << 24);
                           $0_1 = HEAPU8[1050985] | HEAPU8[1050986] << 8 | (HEAPU8[1050987] << 16 | HEAPU8[1050988] << 24);
                           HEAP8[$2_1 | 0] = $0_1;
                           HEAP8[$2_1 + 1 | 0] = $0_1 >>> 8;
                           HEAP8[$2_1 + 2 | 0] = $0_1 >>> 16;
                           HEAP8[$2_1 + 3 | 0] = $0_1 >>> 24;
                           HEAP8[$2_1 + 4 | 0] = $1_1;
                           HEAP8[$2_1 + 5 | 0] = $1_1 >>> 8;
                           HEAP8[$2_1 + 6 | 0] = $1_1 >>> 16;
                           HEAP8[$2_1 + 7 | 0] = $1_1 >>> 24;
                           $4($4_1 + 24 | 0, 1, 1);
                           HEAP32[$4_1 + 32 >> 2] = 12;
                           HEAP32[$4_1 + 28 >> 2] = $2_1;
                           HEAP32[$4_1 + 24 >> 2] = 12;
                           break block234;
                          }
                          $96(1, 5);
                          wasm2js_trap();
                         }
                         $96($1_1, HEAP32[$11_1 + 8 >> 2]);
                         wasm2js_trap();
                        }
                        $96(1, 12);
                        wasm2js_trap();
                       }
                       block240 : {
                        block238 : {
                         $0_1 = HEAP32[$4_1 + 148 >> 2];
                         $1_1 = (Math_imul(HEAP32[$4_1 + 144 >> 2], 1e3) | 0) / ((($0_1 | 0) <= 1 ? 1 : $0_1) | 0) | 0;
                         $0_1 = HEAP32[$4_1 + 256 >> 2];
                         $0_1 = (Math_imul(HEAP32[$4_1 + 252 >> 2], 1e3) | 0) / ((($0_1 | 0) <= 1 ? 1 : $0_1) | 0) | 0;
                         if (($1_1 | 0) <= ($0_1 | 0)) {
                          if (($0_1 | 0) > ($1_1 | 0)) {
                           break block238
                          }
                          $0_1 = $73(4, 1);
                          if (!$0_1) {
                           break block239
                          }
                          HEAP8[$0_1 | 0] = 68;
                          HEAP8[$0_1 + 1 | 0] = 82;
                          HEAP8[$0_1 + 2 | 0] = 65;
                          HEAP8[$0_1 + 3 | 0] = 87;
                          $4($4_1 + 24 | 0, 1, 1);
                          HEAP32[$4_1 + 32 >> 2] = 4;
                          HEAP32[$4_1 + 28 >> 2] = $0_1;
                          HEAP32[$4_1 + 24 >> 2] = 4;
                          break block240;
                         }
                         HEAP8[$4_1 + 323 | 0] = 14;
                         HEAP16[$4_1 + 328 >> 1] = 0;
                         HEAP8[$4_1 + 310 | 0] = 0;
                         HEAP16[$4_1 + 290 >> 1] = 0;
                         HEAP16[$4_1 + 292 >> 1] = 0;
                         HEAP8[$4_1 + 313 | 0] = 0;
                         HEAP8[$4_1 + 207 | 0] = HEAPU8[$4_1 + 207 | 0] + 1;
                         HEAP32[$4_1 + 272 >> 2] = HEAP32[$4_1 + 272 >> 2] + 1;
                         $2_1 = $73(14, 1);
                         if (!$2_1) {
                          break block241
                         }
                         $1_1 = HEAPU8[1050961] | HEAPU8[1050962] << 8 | (HEAPU8[1050963] << 16 | HEAPU8[1050964] << 24);
                         $0_1 = HEAPU8[1050957] | HEAPU8[1050958] << 8 | (HEAPU8[1050959] << 16 | HEAPU8[1050960] << 24);
                         HEAP8[$2_1 + 6 | 0] = $0_1;
                         HEAP8[$2_1 + 7 | 0] = $0_1 >>> 8;
                         HEAP8[$2_1 + 8 | 0] = $0_1 >>> 16;
                         HEAP8[$2_1 + 9 | 0] = $0_1 >>> 24;
                         HEAP8[$2_1 + 10 | 0] = $1_1;
                         HEAP8[$2_1 + 11 | 0] = $1_1 >>> 8;
                         HEAP8[$2_1 + 12 | 0] = $1_1 >>> 16;
                         HEAP8[$2_1 + 13 | 0] = $1_1 >>> 24;
                         $1_1 = HEAPU8[1050955] | HEAPU8[1050956] << 8 | (HEAPU8[1050957] << 16 | HEAPU8[1050958] << 24);
                         $0_1 = HEAPU8[1050951] | HEAPU8[1050952] << 8 | (HEAPU8[1050953] << 16 | HEAPU8[1050954] << 24);
                         HEAP8[$2_1 | 0] = $0_1;
                         HEAP8[$2_1 + 1 | 0] = $0_1 >>> 8;
                         HEAP8[$2_1 + 2 | 0] = $0_1 >>> 16;
                         HEAP8[$2_1 + 3 | 0] = $0_1 >>> 24;
                         HEAP8[$2_1 + 4 | 0] = $1_1;
                         HEAP8[$2_1 + 5 | 0] = $1_1 >>> 8;
                         HEAP8[$2_1 + 6 | 0] = $1_1 >>> 16;
                         HEAP8[$2_1 + 7 | 0] = $1_1 >>> 24;
                         $4($4_1 + 24 | 0, 1, 1);
                         HEAP32[$4_1 + 32 >> 2] = 14;
                         HEAP32[$4_1 + 28 >> 2] = $2_1;
                         HEAP32[$4_1 + 24 >> 2] = 14;
                         HEAP32[$4_1 + 344 >> 2] = HEAP32[$4_1 + 344 >> 2] + 800;
                         break block240;
                        }
                        HEAP8[$4_1 + 215 | 0] = 14;
                        HEAP16[$4_1 + 220 >> 1] = 0;
                        HEAP8[$4_1 + 202 | 0] = 0;
                        HEAP16[$4_1 + 182 >> 1] = 0;
                        HEAP16[$4_1 + 184 >> 1] = 0;
                        HEAP8[$4_1 + 205 | 0] = 0;
                        HEAP8[$4_1 + 315 | 0] = HEAPU8[$4_1 + 315 | 0] + 1;
                        HEAP32[$4_1 + 164 >> 2] = HEAP32[$4_1 + 164 >> 2] + 1;
                        $2_1 = $73(15, 1);
                        if (!$2_1) {
                         break block242
                        }
                        $1_1 = HEAPU8[1050947] | HEAPU8[1050948] << 8 | (HEAPU8[1050949] << 16 | HEAPU8[1050950] << 24);
                        $0_1 = HEAPU8[1050943] | HEAPU8[1050944] << 8 | (HEAPU8[1050945] << 16 | HEAPU8[1050946] << 24);
                        HEAP8[$2_1 + 7 | 0] = $0_1;
                        HEAP8[$2_1 + 8 | 0] = $0_1 >>> 8;
                        HEAP8[$2_1 + 9 | 0] = $0_1 >>> 16;
                        HEAP8[$2_1 + 10 | 0] = $0_1 >>> 24;
                        HEAP8[$2_1 + 11 | 0] = $1_1;
                        HEAP8[$2_1 + 12 | 0] = $1_1 >>> 8;
                        HEAP8[$2_1 + 13 | 0] = $1_1 >>> 16;
                        HEAP8[$2_1 + 14 | 0] = $1_1 >>> 24;
                        $1_1 = HEAPU8[1050940] | HEAPU8[1050941] << 8 | (HEAPU8[1050942] << 16 | HEAPU8[1050943] << 24);
                        $0_1 = HEAPU8[1050936] | HEAPU8[1050937] << 8 | (HEAPU8[1050938] << 16 | HEAPU8[1050939] << 24);
                        HEAP8[$2_1 | 0] = $0_1;
                        HEAP8[$2_1 + 1 | 0] = $0_1 >>> 8;
                        HEAP8[$2_1 + 2 | 0] = $0_1 >>> 16;
                        HEAP8[$2_1 + 3 | 0] = $0_1 >>> 24;
                        HEAP8[$2_1 + 4 | 0] = $1_1;
                        HEAP8[$2_1 + 5 | 0] = $1_1 >>> 8;
                        HEAP8[$2_1 + 6 | 0] = $1_1 >>> 16;
                        HEAP8[$2_1 + 7 | 0] = $1_1 >>> 24;
                        $4($4_1 + 24 | 0, 1, 1);
                        HEAP32[$4_1 + 32 >> 2] = 15;
                        HEAP32[$4_1 + 28 >> 2] = $2_1;
                        HEAP32[$4_1 + 24 >> 2] = 15;
                       }
                       $16($4_1, 1050856, 10);
                      }
                      global$0 = $11_1 + 16 | 0;
                      break block243;
                     }
                     $96(1, 14);
                     wasm2js_trap();
                    }
                    $96(1, 4);
                    wasm2js_trap();
                   }
                   $96(1, 15);
                   wasm2js_trap();
                  }
                  break block10;
                 }
                 $1_1 = 0;
                 $5_1 = $4_1 + 120 | 0;
                 $0_1 = 1;
                 while (1) {
                  $9_1 = $5_1 + Math_imul($1_1, 108) | 0;
                  block244 : {
                   if (HEAPU16[$9_1 + 78 >> 1]) {
                    break block244
                   }
                   $1_1 = HEAPU8[$9_1 + 95 | 0];
                   if ($1_1 - 11 >>> 0 < 2) {
                    break block244
                   }
                   block245 : {
                    switch ($1_1 - 21 | 0) {
                    case 0:
                    case 2:
                     break block244;
                    default:
                     break block245;
                    };
                   }
                   $1_1 = HEAP32[$9_1 + 24 >> 2];
                   $2_1 = HEAP32[$9_1 + 28 >> 2];
                   if (($1_1 | 0) >= ($2_1 | 0)) {
                    break block244
                   }
                   $1_1 = $1_1 + 12 | 0;
                   HEAP32[$9_1 + 24 >> 2] = ($1_1 | 0) > ($2_1 | 0) ? $2_1 : $1_1;
                  }
                  if (HEAP32[$9_1 + 24 >> 2] <= 0) {
                   HEAP32[$9_1 + 24 >> 2] = 1
                  }
                  $1_1 = 1;
                  $2_1 = $0_1;
                  $0_1 = 0;
                  if ($2_1) {
                   continue
                  }
                  break;
                 };
                 block246 : {
                  if (HEAPU32[$4_1 + 340 >> 2] % 6 | 0) {
                   break block246
                  }
                  $0_1 = HEAP32[$4_1 + 152 >> 2] + 1 | 0;
                  $0_1 = ($0_1 | 0) > 0 ? $0_1 : 0;
                  HEAP32[$4_1 + 152 >> 2] = ($0_1 | 0) >= 100 ? 100 : $0_1;
                  $0_1 = HEAPU8[$4_1 + 201 | 0];
                  if ($0_1 >>> 0 > 2) {
                   break block246
                  }
                  $0_1 = HEAP32[$4_1 + 156 >> 2] + Math_imul(HEAP32[($0_1 << 2) + 1051400 >> 2], 20) | 0;
                  $0_1 = ($0_1 | 0) > 0 ? $0_1 : 0;
                  HEAP32[$4_1 + 156 >> 2] = ($0_1 | 0) >= 1e3 ? 1e3 : $0_1;
                 }
                 break block10;
                }
                $111($1_1, $17_1, 1051080);
                wasm2js_trap();
               }
               $111($0_1, $17_1, 1051064);
               wasm2js_trap();
              }
              $111($1_1, $20_1, 1051048);
              wasm2js_trap();
             }
             $46($4_1, 0);
             $46($4_1, 1);
             $42($4_1);
             break block10;
            }
            $0_1 = 182;
            while (1) {
             $1_1 = $0_1 + $4_1 | 0;
             $2_1 = HEAPU16[$1_1 >> 1] + 1 | 0;
             HEAP16[$1_1 >> 1] = $2_1 >>> 0 >= 65535 ? 65535 : $2_1;
             $0_1 = $0_1 + 108 | 0;
             if (($0_1 | 0) != 398) {
              continue
             }
             break;
            };
            $0_1 = HEAPU16[$4_1 + 352 >> 1];
            HEAP16[$4_1 + 352 >> 1] = $0_1 - (($0_1 | 0) != 0);
            if ($0_1 >>> 0 > 1) {
             break block10
            }
            $0_1 = HEAPU8[$4_1 + 359 | 0] == 2 ? 1 : 2;
            if ($0_1 >>> 0 > HEAPU8[$4_1 + 207 | 0]) {
             block248 : {
              if ($0_1 >>> 0 > HEAPU8[$4_1 + 315 | 0]) {
               $0_1 = HEAPU8[$4_1 + 365 | 0] + 1 | 0;
               $8_1 = $0_1 >>> 0 >= 255 ? 255 : $0_1;
               HEAP8[$4_1 + 365 | 0] = $8_1;
               $9_1 = $4_1 + 48 | 0;
               $5_1 = $4_1 + 365 | 0;
               $16_1 = 1;
               while (1) {
                $10_1 = Math_imul($17_1, 108) + $40_1 | 0;
                $2_1 = HEAPU8[$10_1 + 97 | 0];
                $0_1 = HEAPU8[$10_1 + 96 | 0];
                block247 : {
                 if ($16_1 & 1) {
                  $11($3_1 + 232 | 0, $0_1);
                  HEAP32[$3_1 + 376 >> 2] = 0;
                  HEAP32[$3_1 + 380 >> 2] = 0;
                  HEAP32[$3_1 + 384 >> 2] = 0;
                  HEAP32[$3_1 + 388 >> 2] = 0;
                  HEAP32[$3_1 + 120 >> 2] = 0;
                  HEAP32[$3_1 + 124 >> 2] = 0;
                  HEAP32[$3_1 + 128 >> 2] = 0;
                  HEAP32[$3_1 + 132 >> 2] = 0;
                  HEAP16[$3_1 + 136 >> 1] = 0;
                  HEAP32[$3_1 + 480 >> 2] = 0;
                  HEAP8[$3_1 + 484 | 0] = 0;
                  $20_1 = HEAP32[$3_1 + 232 >> 2];
                  $30_1 = Math_fround(420.0);
                  $1_1 = 1;
                  break block247;
                 }
                 $11($3_1 + 232 | 0, $0_1);
                 HEAP32[$3_1 + 376 >> 2] = 0;
                 HEAP32[$3_1 + 380 >> 2] = 0;
                 HEAP32[$3_1 + 384 >> 2] = 0;
                 HEAP32[$3_1 + 388 >> 2] = 0;
                 HEAP32[$3_1 + 120 >> 2] = 0;
                 HEAP32[$3_1 + 124 >> 2] = 0;
                 HEAP32[$3_1 + 128 >> 2] = 0;
                 HEAP32[$3_1 + 132 >> 2] = 0;
                 HEAP16[$3_1 + 136 >> 1] = 0;
                 HEAP32[$3_1 + 480 >> 2] = 0;
                 HEAP8[$3_1 + 484 | 0] = 0;
                 $20_1 = HEAP32[$3_1 + 232 >> 2];
                 $30_1 = Math_fround(660.0);
                 $1_1 = 255;
                }
                HEAP32[$10_1 + 28 >> 2] = $20_1;
                HEAP32[$10_1 + 24 >> 2] = $20_1;
                HEAP32[$10_1 + 20 >> 2] = 0;
                HEAP32[$10_1 + 12 >> 2] = 1133772800;
                HEAP32[$10_1 + 16 >> 2] = 0;
                HEAPF32[$10_1 + 8 >> 2] = $30_1;
                HEAP32[$10_1 >> 2] = 0;
                HEAP32[$10_1 + 4 >> 2] = 0;
                $0_1 = HEAP32[$3_1 + 380 >> 2];
                HEAP32[$10_1 + 40 >> 2] = HEAP32[$3_1 + 376 >> 2];
                HEAP32[$10_1 + 44 >> 2] = $0_1;
                $0_1 = HEAP32[$3_1 + 388 >> 2];
                HEAP32[$10_1 + 48 >> 2] = HEAP32[$3_1 + 384 >> 2];
                HEAP32[$10_1 + 52 >> 2] = $0_1;
                $11_1 = HEAP32[$3_1 + 124 >> 2];
                $0_1 = HEAP32[$3_1 + 120 >> 2];
                HEAP16[$10_1 + 62 >> 1] = $0_1;
                HEAP16[$10_1 + 64 >> 1] = $0_1 >>> 16;
                HEAP16[$10_1 + 66 >> 1] = $11_1;
                HEAP16[$10_1 + 68 >> 1] = $11_1 >>> 16;
                $11_1 = HEAP32[$3_1 + 132 >> 2];
                $0_1 = HEAP32[$3_1 + 128 >> 2];
                HEAP16[$10_1 + 70 >> 1] = $0_1;
                HEAP16[$10_1 + 72 >> 1] = $0_1 >>> 16;
                HEAP16[$10_1 + 74 >> 1] = $11_1;
                HEAP16[$10_1 + 76 >> 1] = $11_1 >>> 16;
                HEAP16[$10_1 + 78 >> 1] = HEAPU16[$3_1 + 136 >> 1];
                HEAP8[$10_1 + 80 | 0] = $1_1;
                HEAP32[$10_1 + 88 >> 2] = 0;
                HEAP32[$10_1 + 92 >> 2] = 0;
                HEAP32[$10_1 + 100 >> 2] = 0;
                HEAP32[$10_1 + 104 >> 2] = 0;
                HEAP8[$10_1 + 98 | 0] = $2_1;
                HEAP8[$10_1 + 86 | 0] = HEAPU8[$3_1 + 484 | 0];
                $0_1 = HEAP32[$3_1 + 480 >> 2];
                HEAP16[$10_1 + 82 >> 1] = $0_1;
                HEAP16[$10_1 + 84 >> 1] = $0_1 >>> 16;
                $0_1 = $9_1 + Math_imul($17_1, 36) | 0;
                HEAP32[$0_1 >> 2] = 0;
                HEAP32[$0_1 + 4 >> 2] = 0;
                HEAP32[$0_1 + 8 >> 2] = 0;
                HEAP32[$0_1 + 12 >> 2] = 0;
                HEAP32[$0_1 + 16 >> 2] = 0;
                HEAP32[$0_1 + 20 >> 2] = 0;
                HEAP32[$0_1 + 24 >> 2] = 0;
                HEAP16[$0_1 + 28 >> 1] = 14;
                HEAP16[$0_1 + 30 >> 1] = 0;
                HEAP16[$0_1 + 32 >> 1] = 0;
                HEAP16[$0_1 + 34 >> 1] = 0;
                $17_1 = 1;
                $0_1 = $16_1 & 1;
                $16_1 = 0;
                if ($0_1) {
                 continue
                }
                break;
               };
               break block248;
              }
              HEAP8[$4_1 + 371 | 0] = 1;
              HEAP8[$4_1 + 360 | 0] = 3;
              $1_1 = $73(6, 1);
              if ($1_1) {
               $0_1 = HEAPU8[1051105] | HEAPU8[1051106] << 8;
               HEAP8[$1_1 + 4 | 0] = $0_1;
               HEAP8[$1_1 + 5 | 0] = $0_1 >>> 8;
               $0_1 = HEAPU8[1051101] | HEAPU8[1051102] << 8 | (HEAPU8[1051103] << 16 | HEAPU8[1051104] << 24);
               HEAP8[$1_1 | 0] = $0_1;
               HEAP8[$1_1 + 1 | 0] = $0_1 >>> 8;
               HEAP8[$1_1 + 2 | 0] = $0_1 >>> 16;
               HEAP8[$1_1 + 3 | 0] = $0_1 >>> 24;
               $4($4_1 + 24 | 0, 1, 1);
               HEAP32[$4_1 + 32 >> 2] = 6;
               HEAP32[$4_1 + 28 >> 2] = $1_1;
               HEAP32[$4_1 + 24 >> 2] = 6;
               $16($4_1, 1051107, 6);
               break block10;
              }
              $96(1, 6);
              wasm2js_trap();
             }
             block250 : {
              block249 : {
               if (!HEAPU8[$4_1 + 357 | 0]) {
                if (HEAPU8[$4_1 + 327 | 0]) {
                 break block249
                }
                break block250;
               }
               $0_1 = HEAP32[$4_1 + 264 >> 2];
               HEAP32[$4_1 + 264 >> 2] = ($0_1 | 0) <= 500 ? 500 : $0_1;
              }
              HEAP32[$4_1 + 156 >> 2] = 1e3;
             }
             HEAP8[$4_1 + 358 | 0] = 0;
             HEAP32[$4_1 + 20 >> 2] = 0;
             HEAP32[$4_1 + 8 >> 2] = 0;
             HEAP8[$4_1 + 360 | 0] = 0;
             HEAP32[$4_1 + 336 >> 2] = 5940;
             HEAP16[$4_1 + 352 >> 1] = 96;
             block258 : {
              if (($8_1 & 255) >>> 0 <= 2) {
               HEAP32[$3_1 + 344 >> 2] = 1;
               HEAP32[$3_1 + 340 >> 2] = $5_1;
               $5_1 = $3_1 + 232 | 0;
               $14_1 = 0;
               $9_1 = 0;
               $8_1 = global$0 - 16 | 0;
               global$0 = $8_1;
               block257 : {
                block254 : {
                 block256 : {
                  block255 : {
                   $2_1 = $3_1 + 340 | 0;
                   block252 : {
                    block251 : {
                     if ($2_1 & 1) {
                      $17_1 = $2_1 >>> 1 | 0;
                      break block251;
                     }
                     $17_1 = HEAPU8[1048788];
                     if (!$17_1) {
                      break block252
                     }
                     $1_1 = 1048788;
                     while (1) {
                      $1_1 = $1_1 + 1 | 0;
                      block253 : {
                       if ($17_1 << 24 >> 24 < 0) {
                        if (($17_1 & 255) == 128) {
                         $0_1 = HEAPU8[$1_1 | 0] | HEAPU8[$1_1 + 1 | 0] << 8;
                         $14_1 = $0_1 + $14_1 | 0;
                         $1_1 = ($0_1 + $1_1 | 0) + 2 | 0;
                         break block253;
                        }
                        $0_1 = ($17_1 & 3) << 24;
                        $1_1 = (($1_1 + (($0_1 << 5 & 1073741824 | $0_1 << 7) >>> 29 | 0) | 0) + ($17_1 >>> 1 & 2) | 0) + ($17_1 >>> 2 & 2) | 0;
                        $9_1 = !$14_1 | $9_1;
                        break block253;
                       }
                       $0_1 = $17_1 & 255;
                       $1_1 = $1_1 + $0_1 | 0;
                       $14_1 = $0_1 + $14_1 | 0;
                      }
                      $17_1 = HEAPU8[$1_1 | 0];
                      if ($17_1) {
                       continue
                      }
                      break;
                     };
                     $17_1 = 0;
                     if ($14_1 >>> 0 < 16 & $9_1) {
                      break block251
                     }
                     $9_1 = 0;
                     $17_1 = $14_1 << 1;
                     if (($17_1 | 0) < 0) {
                      break block254
                     }
                    }
                    if ($17_1) {
                     break block255
                    }
                   }
                   $1_1 = 1;
                   $17_1 = 0;
                   break block256;
                  }
                  $9_1 = 1;
                  $1_1 = $73($17_1, 1);
                  if (!$1_1) {
                   break block254
                  }
                 }
                 HEAP32[$8_1 + 8 >> 2] = 0;
                 HEAP32[$8_1 + 4 >> 2] = $1_1;
                 HEAP32[$8_1 >> 2] = $17_1;
                 if (!$109($8_1, 1055060, 1048788, $2_1)) {
                  break block257
                 }
                 $0_1 = global$0 - 32 | 0;
                 global$0 = $0_1;
                 HEAP32[$0_1 + 4 >> 2] = 86;
                 HEAP32[$0_1 >> 2] = 1055100;
                 HEAP32[$0_1 + 12 >> 2] = 1055084;
                 HEAP32[$0_1 + 8 >> 2] = $8_1 + 15;
                 HEAP32[$0_1 + 24 >> 2] = $0_1 + 8;
                 HEAP32[$0_1 + 28 >> 2] = 32;
                 HEAP32[$0_1 + 16 >> 2] = $0_1;
                 HEAP32[$0_1 + 20 >> 2] = 34;
                 $107(1049065, $0_1 + 16 | 0, 1055188);
                 wasm2js_trap();
                }
                $96($9_1, $17_1);
                wasm2js_trap();
               }
               HEAP32[$5_1 + 8 >> 2] = HEAP32[$8_1 + 8 >> 2];
               $0_1 = HEAP32[$8_1 + 4 >> 2];
               HEAP32[$5_1 >> 2] = HEAP32[$8_1 >> 2];
               HEAP32[$5_1 + 4 >> 2] = $0_1;
               global$0 = $8_1 + 16 | 0;
               $16_1 = HEAP32[$3_1 + 232 >> 2];
               $0_1 = HEAP32[$3_1 + 236 >> 2];
               $17_1 = HEAP32[$3_1 + 240 >> 2];
               break block258;
              }
              $16_1 = 11;
              $0_1 = $73(11, 1);
              if ($0_1) {
               $1_1 = HEAPU8[1050911] | HEAPU8[1050912] << 8 | (HEAPU8[1050913] << 16 | HEAPU8[1050914] << 24);
               HEAP8[$0_1 + 7 | 0] = $1_1;
               HEAP8[$0_1 + 8 | 0] = $1_1 >>> 8;
               HEAP8[$0_1 + 9 | 0] = $1_1 >>> 16;
               HEAP8[$0_1 + 10 | 0] = $1_1 >>> 24;
               $2_1 = HEAPU8[1050908] | HEAPU8[1050909] << 8 | (HEAPU8[1050910] << 16 | HEAPU8[1050911] << 24);
               $1_1 = HEAPU8[1050904] | HEAPU8[1050905] << 8 | (HEAPU8[1050906] << 16 | HEAPU8[1050907] << 24);
               HEAP8[$0_1 | 0] = $1_1;
               HEAP8[$0_1 + 1 | 0] = $1_1 >>> 8;
               HEAP8[$0_1 + 2 | 0] = $1_1 >>> 16;
               HEAP8[$0_1 + 3 | 0] = $1_1 >>> 24;
               HEAP8[$0_1 + 4 | 0] = $2_1;
               HEAP8[$0_1 + 5 | 0] = $2_1 >>> 8;
               HEAP8[$0_1 + 6 | 0] = $2_1 >>> 16;
               HEAP8[$0_1 + 7 | 0] = $2_1 >>> 24;
               $17_1 = 11;
               break block258;
              }
              $96(1, 11);
              wasm2js_trap();
             }
             $4($4_1 + 24 | 0, 1, 1);
             HEAP32[$4_1 + 32 >> 2] = $17_1;
             HEAP32[$4_1 + 28 >> 2] = $0_1;
             HEAP32[$4_1 + 24 >> 2] = $16_1;
             $16($4_1, 1050856, 10);
             break block10;
            }
            HEAP8[$4_1 + 371 | 0] = 0;
            HEAP8[$4_1 + 360 | 0] = 3;
            $0_1 = $73(8, 1);
            if ($0_1) {
             HEAP8[$0_1 | 0] = 89;
             HEAP8[$0_1 + 1 | 0] = 79;
             HEAP8[$0_1 + 2 | 0] = 85;
             HEAP8[$0_1 + 3 | 0] = 32;
             HEAP8[$0_1 + 4 | 0] = 87;
             HEAP8[$0_1 + 5 | 0] = 73;
             HEAP8[$0_1 + 6 | 0] = 78;
             HEAP8[$0_1 + 7 | 0] = 33;
             $4($4_1 + 24 | 0, 1, 1);
             HEAP32[$4_1 + 32 >> 2] = 8;
             HEAP32[$4_1 + 28 >> 2] = $0_1;
             HEAP32[$4_1 + 24 >> 2] = 8;
             $16($4_1, 1051113, 7);
             break block10;
            }
            $96(1, 8);
            wasm2js_trap();
           }
           if (($0_1 & 65535) == 36) {
            $1_1 = $73(6, 1);
            if (!$1_1) {
             break block259
            }
            $0_1 = HEAPU8[1050870] | HEAPU8[1050871] << 8;
            HEAP8[$1_1 + 4 | 0] = $0_1;
            HEAP8[$1_1 + 5 | 0] = $0_1 >>> 8;
            $0_1 = HEAPU8[1050866] | HEAPU8[1050867] << 8 | (HEAPU8[1050868] << 16 | HEAPU8[1050869] << 24);
            HEAP8[$1_1 | 0] = $0_1;
            HEAP8[$1_1 + 1 | 0] = $0_1 >>> 8;
            HEAP8[$1_1 + 2 | 0] = $0_1 >>> 16;
            HEAP8[$1_1 + 3 | 0] = $0_1 >>> 24;
            $4($4_1 + 24 | 0, 1, 1);
            HEAP32[$4_1 + 32 >> 2] = 6;
            HEAP32[$4_1 + 28 >> 2] = $1_1;
            HEAP32[$4_1 + 24 >> 2] = 6;
            $16($4_1, 1050872, 11);
            $0_1 = HEAPU16[$4_1 + 352 >> 1];
           }
           $1_1 = $0_1;
           $0_1 = $0_1 & 65535;
           HEAP16[$4_1 + 352 >> 1] = $1_1 - (($0_1 | 0) != 0);
           if ($0_1 >>> 0 > 1) {
            break block10
           }
           HEAP32[$4_1 + 32 >> 2] = 0;
           HEAP8[$4_1 + 360 | 0] = 1;
          }
          global$0 = $3_1 + 496 | 0;
          break block260;
         }
         $96(1, 6);
         wasm2js_trap();
        }
        $1($50_1 + 4 | 0, $4_1);
        HEAP32[$48_1 >> 2] = HEAP32[$48_1 >> 2] + 1;
        $0_1 = HEAP32[$50_1 + 4 >> 2];
        if (($0_1 | 0) == -1) {
         break block1
        }
       }
       $1_1 = HEAP32[$50_1 + 12 >> 2];
       HEAP32[$61_1 + 4 >> 2] = HEAP32[$50_1 + 8 >> 2];
       HEAP32[$61_1 + 8 >> 2] = $1_1;
       HEAP32[$61_1 >> 2] = $0_1;
       global$0 = $50_1 + 16 | 0;
       break block261;
      }
      $120(1050352);
      wasm2js_trap();
     }
     $96(1, 2);
     wasm2js_trap();
    }
    $80();
    wasm2js_trap();
   }
   $0_1 = $3(HEAP32[$41_1 + 20 >> 2], HEAP32[$41_1 + 24 >> 2]);
   $4($61_1, 1, 1);
  }
  global$0 = $41_1 + 48 | 0;
  return $0_1 | 0;
 }
 
 function $68() {
  return $3(1052576, 21) | 0;
 }
 
 function $69($0_1, $1_1, $2_1, $3_1) {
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
             $2_1 = $74($2_1, $3_1);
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
              if (($5_1 | 0) == HEAP32[264842]) {
               break block5
              }
              if (($5_1 | 0) != HEAP32[264841]) {
               $8_1 = HEAP32[$5_1 + 4 >> 2];
               if ($8_1 & 2) {
                break block4
               }
               $8_1 = $8_1 & -8;
               $4_1 = $8_1 + $4_1 | 0;
               if ($4_1 >>> 0 < $1_1 >>> 0) {
                break block4
               }
               $77($5_1, $8_1);
               $5_1 = $4_1 - $1_1 | 0;
               if ($5_1 >>> 0 >= 16) {
                HEAP32[$6_1 >> 2] = $1_1 | HEAP32[$6_1 >> 2] & 1 | 2;
                $1_1 = $1_1 + $7_1 | 0;
                HEAP32[$1_1 + 4 >> 2] = $5_1 | 3;
                $4_1 = $4_1 + $7_1 | 0;
                HEAP32[$4_1 + 4 >> 2] = HEAP32[$4_1 + 4 >> 2] | 1;
                $78($1_1, $5_1);
                break block6;
               }
               HEAP32[$6_1 >> 2] = $4_1 | HEAP32[$6_1 >> 2] & 1 | 2;
               $1_1 = $4_1 + $7_1 | 0;
               HEAP32[$1_1 + 4 >> 2] = HEAP32[$1_1 + 4 >> 2] | 1;
               break block6;
              }
              $4_1 = $4_1 + HEAP32[264839] | 0;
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
              HEAP32[264841] = $1_1;
              HEAP32[264839] = $5_1;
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
             $78($1_1, $4_1);
             break block6;
            }
            $4_1 = $4_1 + HEAP32[264840] | 0;
            if ($4_1 >>> 0 > $1_1 >>> 0) {
             break block8
            }
            break block4;
           }
           $3_1 = $1_1 >>> 0 > $3_1 >>> 0 ? $3_1 : $1_1;
           if ($3_1) {
            $135($2_1, $0_1, $3_1)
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
           $102(1054816, 46, 1054864);
           wasm2js_trap();
          }
          $102(1054752, 46, 1054800);
          wasm2js_trap();
         }
         $102(1054816, 46, 1054864);
         wasm2js_trap();
        }
        $102(1054752, 46, 1054800);
        wasm2js_trap();
       }
       HEAP32[$6_1 >> 2] = $1_1 | $8_1 & 1 | 2;
       $5_1 = $1_1 + $7_1 | 0;
       $1_1 = $4_1 - $1_1 | 0;
       HEAP32[$5_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[264840] = $1_1;
       HEAP32[264842] = $5_1;
      }
      if (!$7_1) {
       break block4
      }
      break block2;
     }
     $1_1 = $75($3_1);
     if (!$1_1) {
      break block3
     }
     $2_1 = HEAP32[$6_1 >> 2];
     $2_1 = ($2_1 & 3 ? -4 : -8) + ($2_1 & -8) | 0;
     $2_1 = $2_1 >>> 0 > $3_1 >>> 0 ? $3_1 : $2_1;
     if ($2_1) {
      $135($1_1, $0_1, $2_1)
     }
     $2_1 = $1_1;
    }
    $76($0_1);
   }
   $0_1 = $2_1;
  }
  return $0_1;
 }
 
 function $70($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $4_1 = $2_1;
  $2_1 = $1_1 + $2_1 | 0;
  if ($4_1 >>> 0 > $2_1 >>> 0) {
   $96(0, 0);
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
       $1_1 = $69($8_1, $6_1, 1, $2_1);
       break block1;
      }
      if (!$2_1) {
       $1_1 = 1;
       break block2;
      }
      $1_1 = $73($2_1, 1);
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
   $96(HEAP32[$3_1 + 8 >> 2], HEAP32[$3_1 + 12 >> 2]);
   wasm2js_trap();
  }
  $1_1 = HEAP32[$3_1 + 8 >> 2];
  HEAP32[$0_1 >> 2] = $4_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $3_1 + 16 | 0;
 }
 
 function $71($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $5_1 = global$0 - 32 | 0;
  global$0 = $5_1;
  $7_1 = HEAP32[264734];
  HEAP32[264734] = $7_1 + 1;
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
          if (HEAPU8[1058916]) {
           break block
          }
          HEAP8[1058916] = 1;
          HEAP32[264728] = HEAP32[264728] + 1;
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
        $6_1 = HEAP32[264731];
        if (($6_1 | 0) < 0) {
         break block1
        }
        $7_1 = $6_1 + 1 | 0;
        if (($6_1 | 0) > ($7_1 | 0)) {
         break block4
        }
        HEAP32[264731] = $7_1;
        if (!HEAP32[264732]) {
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
        FUNCTION_TABLE[HEAP32[HEAP32[264733] + 20 >> 2]](HEAP32[264732], $5_1 + 16 | 0);
        break block5;
       }
       FUNCTION_TABLE[HEAP32[$1_1 + 24 >> 2]]($5_1, $0_1);
       wasm2js_trap();
      }
      $0_1 = HEAP32[264731];
      HEAP32[264731] = $0_1 - 1;
      if (($0_1 | 0) <= 0) {
       break block6
      }
      HEAP8[1058916] = 0;
      if ($3_1) {
       break block7
      }
     }
     wasm2js_trap();
    }
    $0_1 = global$0 - 16 | 0;
    global$0 = $0_1;
    HEAP32[$0_1 + 4 >> 2] = 28;
    HEAP32[$0_1 >> 2] = 1054880;
    HEAP32[$0_1 + 8 >> 2] = $0_1;
    HEAP32[$0_1 + 12 >> 2] = 34;
    $107(1049069, $0_1 + 8 | 0, 1054908);
    wasm2js_trap();
   }
   $107(1054968, 77, 1055008);
   wasm2js_trap();
  }
  wasm2js_trap();
 }
 
 function $72($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP8[1059392] = 1;
 }
 
 function $73($0_1, $1_1) {
  if ($1_1 >>> 0 >= 9) {
   return $74($1_1, $0_1)
  }
  return $75($0_1);
 }
 
 function $74($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $0_1 = $0_1 >>> 0 <= 16 ? 16 : $0_1;
  block : {
   if (-65587 - $0_1 >>> 0 <= $1_1 >>> 0) {
    break block
   }
   $4_1 = $1_1 >>> 0 < 11 ? 16 : $1_1 + 11 & -8;
   $2_1 = $75(($4_1 + $0_1 | 0) + 12 | 0);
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
     $78($1_1, $2_1);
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
    $78($1_1, $4_1);
   }
   $3_1 = $0_1 + 8 | 0;
  }
  return $3_1;
 }
 
 function $75($0_1) {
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
      $8_1 = HEAP32[264838];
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
          $4_1 = HEAP32[264837];
          $5_1 = $0_1 >>> 0 < 11 ? 16 : $0_1 + 11 & 504;
          $0_1 = $5_1 >>> 3 | 0;
          $1_1 = $4_1 >>> $0_1 | 0;
          if ($1_1 & 3) {
           $6_1 = $0_1 + (($1_1 ^ -1) & 1) | 0;
           $1_1 = $6_1 << 3;
           $0_1 = $1_1 + 1059084 | 0;
           $2_1 = HEAP32[$1_1 + 1059092 >> 2];
           $3_1 = HEAP32[$2_1 + 8 >> 2];
           if (($0_1 | 0) == ($3_1 | 0)) {
            break block3
           }
           HEAP32[$3_1 + 12 >> 2] = $0_1;
           HEAP32[$0_1 + 8 >> 2] = $3_1;
           break block4;
          }
          if (HEAPU32[264839] >= $5_1 >>> 0) {
           break block1
          }
          if ($1_1) {
           break block5
          }
          $0_1 = HEAP32[264838];
          if (!$0_1) {
           break block1
          }
          if ($0_1) {
           $0_1 = 31 - Math_clz32($0_1 - 1 ^ $0_1) | 0
          } else {
           $0_1 = 32
          }
          $1_1 = HEAP32[($0_1 << 2) + 1058940 >> 2];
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
            $1_1 = (HEAP32[$2_1 + 28 >> 2] << 2) + 1058940 | 0;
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
         (wasm2js_i32$0 = 1059348, wasm2js_i32$1 = __wasm_rotl_i32($6_1) & $4_1), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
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
       $2_1 = $1_1 + 1059084 | 0;
       $0_1 = HEAP32[$1_1 + 1059092 >> 2];
       $3_1 = HEAP32[$0_1 + 8 >> 2];
       block12 : {
        if (($2_1 | 0) != ($3_1 | 0)) {
         HEAP32[$3_1 + 12 >> 2] = $2_1;
         HEAP32[$2_1 + 8 >> 2] = $3_1;
         break block12;
        }
        (wasm2js_i32$0 = 1059348, wasm2js_i32$1 = __wasm_rotl_i32($6_1) & $4_1), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
       }
       HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
       $7_1 = $0_1 + $5_1 | 0;
       $6_1 = $1_1 - $5_1 | 0;
       HEAP32[$7_1 + 4 >> 2] = $6_1 | 1;
       HEAP32[$0_1 + $1_1 >> 2] = $6_1;
       $2_1 = HEAP32[264839];
       if ($2_1) {
        $1_1 = HEAP32[264841];
        $4_1 = HEAP32[264837];
        $3_1 = 1 << ($2_1 >>> 3);
        block13 : {
         if (!($4_1 & $3_1)) {
          HEAP32[264837] = $3_1 | $4_1;
          $3_1 = ($2_1 & -8) + 1059084 | 0;
          $4_1 = $3_1;
          break block13;
         }
         $2_1 = $2_1 & -8;
         $4_1 = $2_1 + 1059084 | 0;
         $3_1 = HEAP32[$2_1 + 1059092 >> 2];
        }
        HEAP32[$4_1 + 8 >> 2] = $1_1;
        HEAP32[$3_1 + 12 >> 2] = $1_1;
        HEAP32[$1_1 + 12 >> 2] = $4_1;
        HEAP32[$1_1 + 8 >> 2] = $3_1;
       }
       $0_1 = $0_1 + 8 | 0;
       HEAP32[264841] = $7_1;
       HEAP32[264839] = $6_1;
       break block;
      }
      (wasm2js_i32$0 = 1059352, wasm2js_i32$1 = HEAP32[264838] & __wasm_rotl_i32(HEAP32[$2_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
     }
     block16 : {
      block14 : {
       if ($3_1 >>> 0 >= 16) {
        HEAP32[$2_1 + 4 >> 2] = $5_1 | 3;
        $6_1 = $2_1 + $5_1 | 0;
        HEAP32[$6_1 + 4 >> 2] = $3_1 | 1;
        HEAP32[$3_1 + $6_1 >> 2] = $3_1;
        $1_1 = HEAP32[264839];
        if (!$1_1) {
         break block14
        }
        $0_1 = HEAP32[264841];
        $4_1 = HEAP32[264837];
        $7_1 = 1 << ($1_1 >>> 3);
        block15 : {
         if (!($4_1 & $7_1)) {
          HEAP32[264837] = $4_1 | $7_1;
          $4_1 = ($1_1 & -8) + 1059084 | 0;
          $1_1 = $4_1;
          break block15;
         }
         $4_1 = $1_1 & -8;
         $1_1 = $4_1 + 1059084 | 0;
         $4_1 = HEAP32[$4_1 + 1059092 >> 2];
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
      HEAP32[264841] = $6_1;
      HEAP32[264839] = $3_1;
     }
     $0_1 = $2_1 + 8 | 0;
     if (!$0_1) {
      break block1
     }
     break block;
    }
    $3_1 = 0 - $5_1 | 0;
    $2_1 = HEAP32[($7_1 << 2) + 1058940 >> 2];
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
       $0_1 = HEAP32[($0_1 << 2) + 1058940 >> 2];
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
    $0_1 = HEAP32[264839];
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
      $2_1 = (HEAP32[$1_1 + 28 >> 2] << 2) + 1058940 | 0;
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
     (wasm2js_i32$0 = 1059352, wasm2js_i32$1 = HEAP32[264838] & __wasm_rotl_i32(HEAP32[$1_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
    }
    block26 : {
     if ($3_1 >>> 0 >= 16) {
      HEAP32[$1_1 + 4 >> 2] = $5_1 | 3;
      $0_1 = $1_1 + $5_1 | 0;
      HEAP32[$0_1 + 4 >> 2] = $3_1 | 1;
      HEAP32[$0_1 + $3_1 >> 2] = $3_1;
      if ($3_1 >>> 0 >= 256) {
       $79($0_1, $3_1);
       break block26;
      }
      $2_1 = HEAP32[264837];
      $4_1 = 1 << ($3_1 >>> 3);
      block27 : {
       if (!($2_1 & $4_1)) {
        HEAP32[264837] = $2_1 | $4_1;
        $3_1 = ($3_1 & 248) + 1059084 | 0;
        $2_1 = $3_1;
        break block27;
       }
       $4_1 = $3_1 & 248;
       $2_1 = $4_1 + 1059084 | 0;
       $3_1 = HEAP32[$4_1 + 1059092 >> 2];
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
        $1_1 = HEAP32[264839];
        if ($1_1 >>> 0 < $5_1 >>> 0) {
         $0_1 = HEAP32[264840];
         if ($0_1 >>> 0 <= $5_1 >>> 0) {
          $0_1 = $9_1 + 4 | 0;
          block29 : {
           block28 : {
            $1_1 = $5_1 + 65583 & -65536;
            if (!$1_1) {
             break block28
            }
            $4_1 = HEAPU8[1059393];
            HEAP8[1059393] = 1;
            $2_1 = 1059408;
            if ($1_1 >>> 0 > 54704) {
             break block28
            }
            if ($4_1) {
             break block28
            }
            $3_1 = 54704;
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
          $0_1 = $4_1 + HEAP32[264843] | 0;
          HEAP32[264843] = $0_1;
          $2_1 = HEAP32[264844];
          HEAP32[264844] = $0_1 >>> 0 > $2_1 >>> 0 ? $0_1 : $2_1;
          block31 : {
           block30 : {
            $2_1 = HEAP32[264842];
            if ($2_1) {
             $0_1 = 1059068;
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
            $0_1 = HEAP32[264846];
            if (!($0_1 >>> 0 <= $1_1 >>> 0 ? $0_1 : 0)) {
             HEAP32[264846] = $1_1
            }
            HEAP32[264847] = 4095;
            HEAP32[264770] = $6_1;
            HEAP32[264768] = $4_1;
            HEAP32[264767] = $1_1;
            HEAP32[264774] = 1059084;
            HEAP32[264776] = 1059092;
            HEAP32[264773] = 1059084;
            HEAP32[264778] = 1059100;
            HEAP32[264775] = 1059092;
            HEAP32[264780] = 1059108;
            HEAP32[264777] = 1059100;
            HEAP32[264782] = 1059116;
            HEAP32[264779] = 1059108;
            HEAP32[264784] = 1059124;
            HEAP32[264781] = 1059116;
            HEAP32[264786] = 1059132;
            HEAP32[264783] = 1059124;
            HEAP32[264788] = 1059140;
            HEAP32[264785] = 1059132;
            HEAP32[264790] = 1059148;
            HEAP32[264787] = 1059140;
            HEAP32[264789] = 1059148;
            HEAP32[264792] = 1059156;
            HEAP32[264791] = 1059156;
            HEAP32[264794] = 1059164;
            HEAP32[264793] = 1059164;
            HEAP32[264796] = 1059172;
            HEAP32[264795] = 1059172;
            HEAP32[264798] = 1059180;
            HEAP32[264797] = 1059180;
            HEAP32[264800] = 1059188;
            HEAP32[264799] = 1059188;
            HEAP32[264802] = 1059196;
            HEAP32[264801] = 1059196;
            HEAP32[264804] = 1059204;
            HEAP32[264803] = 1059204;
            HEAP32[264806] = 1059212;
            HEAP32[264808] = 1059220;
            HEAP32[264805] = 1059212;
            HEAP32[264810] = 1059228;
            HEAP32[264807] = 1059220;
            HEAP32[264812] = 1059236;
            HEAP32[264809] = 1059228;
            HEAP32[264814] = 1059244;
            HEAP32[264811] = 1059236;
            HEAP32[264816] = 1059252;
            HEAP32[264813] = 1059244;
            HEAP32[264818] = 1059260;
            HEAP32[264815] = 1059252;
            HEAP32[264820] = 1059268;
            HEAP32[264817] = 1059260;
            HEAP32[264822] = 1059276;
            HEAP32[264819] = 1059268;
            HEAP32[264824] = 1059284;
            HEAP32[264821] = 1059276;
            HEAP32[264826] = 1059292;
            HEAP32[264823] = 1059284;
            HEAP32[264828] = 1059300;
            HEAP32[264825] = 1059292;
            HEAP32[264830] = 1059308;
            HEAP32[264827] = 1059300;
            HEAP32[264832] = 1059316;
            HEAP32[264829] = 1059308;
            HEAP32[264834] = 1059324;
            HEAP32[264831] = 1059316;
            HEAP32[264836] = 1059332;
            HEAP32[264833] = 1059324;
            $0_1 = $1_1 + 15 & -8;
            $2_1 = $0_1 - 8 | 0;
            HEAP32[264842] = $2_1;
            HEAP32[264835] = 1059332;
            $4_1 = $4_1 - 40 | 0;
            $0_1 = ($4_1 + ($1_1 - $0_1 | 0) | 0) + 8 | 0;
            HEAP32[264840] = $0_1;
            HEAP32[$2_1 + 4 >> 2] = $0_1 | 1;
            HEAP32[($1_1 + $4_1 | 0) + 4 >> 2] = 40;
            HEAP32[264845] = 2097152;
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
          $0_1 = HEAP32[264846];
          HEAP32[264846] = $0_1 >>> 0 < $1_1 >>> 0 ? $0_1 : $1_1;
          $3_1 = $1_1 + $4_1 | 0;
          $0_1 = 1059068;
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
           $0_1 = 1059068;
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
           HEAP32[264842] = $3_1;
           $8_1 = $4_1 - 40 | 0;
           $0_1 = ($8_1 + ($1_1 - $0_1 | 0) | 0) + 8 | 0;
           HEAP32[264840] = $0_1;
           HEAP32[$3_1 + 4 >> 2] = $0_1 | 1;
           HEAP32[($1_1 + $8_1 | 0) + 4 >> 2] = 40;
           HEAP32[264845] = 2097152;
           $0_1 = ($7_1 - 32 & -8) - 8 | 0;
           $3_1 = $0_1 >>> 0 < $2_1 + 16 >>> 0 ? $2_1 : $0_1;
           HEAP32[$3_1 + 4 >> 2] = 27;
           $8_1 = HEAP32[264768];
           $11_1 = HEAP32[264767];
           $0_1 = HEAP32[264770];
           $10_1 = $3_1 + 16 | 0;
           HEAP32[$10_1 >> 2] = HEAP32[264769];
           HEAP32[$10_1 + 4 >> 2] = $0_1;
           $0_1 = $3_1 + 8 | 0;
           HEAP32[$0_1 >> 2] = $11_1;
           HEAP32[$0_1 + 4 >> 2] = $8_1;
           HEAP32[264770] = $6_1;
           HEAP32[264768] = $4_1;
           HEAP32[264767] = $1_1;
           HEAP32[264769] = $0_1;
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
            $79($2_1, $0_1);
            break block32;
           }
           $1_1 = HEAP32[264837];
           $4_1 = 1 << ($0_1 >>> 3);
           block37 : {
            if (!($1_1 & $4_1)) {
             HEAP32[264837] = $1_1 | $4_1;
             $0_1 = ($0_1 & 248) + 1059084 | 0;
             $1_1 = $0_1;
             break block37;
            }
            $0_1 = $0_1 & 248;
            $1_1 = $0_1 + 1059084 | 0;
            $0_1 = HEAP32[$0_1 + 1059092 >> 2];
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
          if (HEAP32[264842] == ($3_1 | 0)) {
           break block38
          }
          if (HEAP32[264841] == ($3_1 | 0)) {
           break block39
          }
          $2_1 = HEAP32[$3_1 + 4 >> 2];
          if (($2_1 & 3) == 1) {
           $1_1 = $2_1 & -8;
           $77($3_1, $1_1);
           $5_1 = $1_1 + $5_1 | 0;
           $3_1 = $1_1 + $3_1 | 0;
           $2_1 = HEAP32[$3_1 + 4 >> 2];
          }
          HEAP32[$3_1 + 4 >> 2] = $2_1 & -2;
          HEAP32[$0_1 + 4 >> 2] = $5_1 | 1;
          HEAP32[$0_1 + $5_1 >> 2] = $5_1;
          if ($5_1 >>> 0 >= 256) {
           $79($0_1, $5_1);
           break block40;
          }
          $1_1 = HEAP32[264837];
          $2_1 = 1 << ($5_1 >>> 3);
          block41 : {
           if (!($1_1 & $2_1)) {
            HEAP32[264837] = $1_1 | $2_1;
            $5_1 = ($5_1 & 248) + 1059084 | 0;
            $3_1 = $5_1;
            break block41;
           }
           $1_1 = $5_1 & 248;
           $3_1 = $1_1 + 1059084 | 0;
           $5_1 = HEAP32[$1_1 + 1059092 >> 2];
          }
          HEAP32[$3_1 + 8 >> 2] = $0_1;
          HEAP32[$5_1 + 12 >> 2] = $0_1;
          HEAP32[$0_1 + 12 >> 2] = $3_1;
          HEAP32[$0_1 + 8 >> 2] = $5_1;
          break block40;
         }
         $1_1 = $0_1 - $5_1 | 0;
         HEAP32[264840] = $1_1;
         $0_1 = HEAP32[264842];
         $2_1 = $0_1 + $5_1 | 0;
         HEAP32[264842] = $2_1;
         HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
         HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
         $0_1 = $0_1 + 8 | 0;
         break block;
        }
        $0_1 = HEAP32[264841];
        $2_1 = $1_1 - $5_1 | 0;
        block42 : {
         if ($2_1 >>> 0 <= 15) {
          HEAP32[264841] = 0;
          HEAP32[264839] = 0;
          HEAP32[$0_1 + 4 >> 2] = $1_1 | 3;
          $1_1 = $0_1 + $1_1 | 0;
          HEAP32[$1_1 + 4 >> 2] = HEAP32[$1_1 + 4 >> 2] | 1;
          break block42;
         }
         HEAP32[264839] = $2_1;
         $4_1 = $0_1 + $5_1 | 0;
         HEAP32[264841] = $4_1;
         HEAP32[$4_1 + 4 >> 2] = $2_1 | 1;
         HEAP32[$0_1 + $1_1 >> 2] = $2_1;
         HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
        }
        $0_1 = $0_1 + 8 | 0;
        break block;
       }
       HEAP32[$0_1 + 4 >> 2] = $4_1 + $7_1;
       $0_1 = HEAP32[264842];
       $1_1 = $0_1 + 15 & -8;
       $2_1 = $1_1 - 8 | 0;
       HEAP32[264842] = $2_1;
       $4_1 = $4_1 + HEAP32[264840] | 0;
       $1_1 = ($4_1 + ($0_1 - $1_1 | 0) | 0) + 8 | 0;
       HEAP32[264840] = $1_1;
       HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[($0_1 + $4_1 | 0) + 4 >> 2] = 40;
       HEAP32[264845] = 2097152;
       break block32;
      }
      HEAP32[264842] = $0_1;
      $1_1 = HEAP32[264840] + $5_1 | 0;
      HEAP32[264840] = $1_1;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      break block40;
     }
     HEAP32[264841] = $0_1;
     $1_1 = HEAP32[264839] + $5_1 | 0;
     HEAP32[264839] = $1_1;
     HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
     HEAP32[$0_1 + $1_1 >> 2] = $1_1;
    }
    $0_1 = $4_1 + 8 | 0;
    break block;
   }
   $0_1 = 0;
   $1_1 = HEAP32[264840];
   if ($1_1 >>> 0 <= $5_1 >>> 0) {
    break block
   }
   $1_1 = $1_1 - $5_1 | 0;
   HEAP32[264840] = $1_1;
   $0_1 = HEAP32[264842];
   $2_1 = $0_1 + $5_1 | 0;
   HEAP32[264842] = $2_1;
   HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
   HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
   $0_1 = $0_1 + 8 | 0;
  }
  global$0 = $9_1 + 16 | 0;
  return $0_1;
 }
 
 function $76($0_1) {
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
    if (($1_1 | 0) == HEAP32[264841]) {
     if ((HEAP32[$2_1 + 4 >> 2] & 3) != 3) {
      break block
     }
     HEAP32[264839] = $0_1;
     HEAP32[$2_1 + 4 >> 2] = HEAP32[$2_1 + 4 >> 2] & -2;
     HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
     HEAP32[$2_1 >> 2] = $0_1;
     return;
    }
    $77($1_1, $3_1);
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
           if (($2_1 | 0) == HEAP32[264842]) {
            break block2
           }
           if (($2_1 | 0) == HEAP32[264841]) {
            break block3
           }
           $4_1 = $2_1;
           $2_1 = $3_1 & -8;
           $77($4_1, $2_1);
           $0_1 = $0_1 + $2_1 | 0;
           HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
           HEAP32[$0_1 + $1_1 >> 2] = $0_1;
           if (HEAP32[264841] != ($1_1 | 0)) {
            break block4
           }
           HEAP32[264839] = $0_1;
           return;
          }
          HEAP32[$2_1 + 4 >> 2] = $3_1 & -2;
          HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
          HEAP32[$0_1 + $1_1 >> 2] = $0_1;
         }
         if ($0_1 >>> 0 < 256) {
          break block5
         }
         $79($1_1, $0_1);
         $0_1 = HEAP32[264847] - 1 | 0;
         HEAP32[264847] = $0_1;
         if ($0_1) {
          break block1
         }
         $0_1 = HEAP32[264769];
         if ($0_1) {
          break block6
         }
         $0_1 = 4095;
         break block7;
        }
        HEAP32[264842] = $1_1;
        $0_1 = HEAP32[264840] + $0_1 | 0;
        HEAP32[264840] = $0_1;
        HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
        if (HEAP32[264841] == ($1_1 | 0)) {
         HEAP32[264839] = 0;
         HEAP32[264841] = 0;
        }
        $2_1 = HEAP32[264845];
        if ($2_1 >>> 0 >= $0_1 >>> 0) {
         break block1
        }
        $0_1 = HEAP32[264842];
        if (!$0_1) {
         break block1
        }
        $3_1 = HEAP32[264840];
        if ($3_1 >>> 0 < 41) {
         break block8
        }
        $1_1 = 1059068;
        while (1) {
         $4_1 = HEAP32[$1_1 >> 2];
         if ($0_1 >>> 0 >= $4_1 >>> 0 & $0_1 >>> 0 < HEAP32[$1_1 + 4 >> 2] + $4_1 >>> 0) {
          break block8
         }
         $1_1 = HEAP32[$1_1 + 8 >> 2];
         continue;
        };
       }
       HEAP32[264841] = $1_1;
       $0_1 = HEAP32[264839] + $0_1 | 0;
       HEAP32[264839] = $0_1;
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
     HEAP32[264847] = $0_1;
     return;
    }
    $2_1 = HEAP32[264837];
    $3_1 = 1 << ($0_1 >>> 3);
    block9 : {
     if (!($2_1 & $3_1)) {
      HEAP32[264837] = $2_1 | $3_1;
      $0_1 = ($0_1 & 248) + 1059084 | 0;
      $2_1 = $0_1;
      break block9;
     }
     $0_1 = $0_1 & 248;
     $2_1 = $0_1 + 1059084 | 0;
     $0_1 = HEAP32[$0_1 + 1059092 >> 2];
    }
    HEAP32[$2_1 + 8 >> 2] = $1_1;
    HEAP32[$0_1 + 12 >> 2] = $1_1;
    HEAP32[$1_1 + 12 >> 2] = $2_1;
    HEAP32[$1_1 + 8 >> 2] = $0_1;
    return;
   }
   $0_1 = HEAP32[264769];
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
   HEAP32[264847] = $0_1;
   if ($2_1 >>> 0 >= $3_1 >>> 0) {
    break block1
   }
   HEAP32[264845] = -1;
  }
 }
 
 function $77($0_1, $1_1) {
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
       $1_1 = (HEAP32[$0_1 + 28 >> 2] << 2) + 1058940 | 0;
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
     (wasm2js_i32$0 = 1059348, wasm2js_i32$1 = HEAP32[264837] & __wasm_rotl_i32($1_1 >>> 3 | 0)), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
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
  (wasm2js_i32$0 = 1059352, wasm2js_i32$1 = HEAP32[264838] & __wasm_rotl_i32(HEAP32[$0_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
 }
 
 function $78($0_1, $1_1) {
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
     if (($0_1 | 0) == HEAP32[264841]) {
      if ((HEAP32[$2_1 + 4 >> 2] & 3) != 3) {
       break block
      }
      HEAP32[264839] = $1_1;
      HEAP32[$2_1 + 4 >> 2] = HEAP32[$2_1 + 4 >> 2] & -2;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      HEAP32[$2_1 >> 2] = $1_1;
      return;
     }
     $77($0_1, $3_1);
    }
    block2 : {
     $3_1 = HEAP32[$2_1 + 4 >> 2];
     block4 : {
      if (!($3_1 & 2)) {
       if (($2_1 | 0) == HEAP32[264842]) {
        break block2
       }
       if (($2_1 | 0) == HEAP32[264841]) {
        break block3
       }
       $4_1 = $2_1;
       $2_1 = $3_1 & -8;
       $77($4_1, $2_1);
       $1_1 = $1_1 + $2_1 | 0;
       HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[$0_1 + $1_1 >> 2] = $1_1;
       if (HEAP32[264841] != ($0_1 | 0)) {
        break block4
       }
       HEAP32[264839] = $1_1;
       return;
      }
      HEAP32[$2_1 + 4 >> 2] = $3_1 & -2;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      HEAP32[$0_1 + $1_1 >> 2] = $1_1;
     }
     if ($1_1 >>> 0 >= 256) {
      $79($0_1, $1_1);
      return;
     }
     $2_1 = HEAP32[264837];
     $3_1 = 1 << ($1_1 >>> 3);
     block5 : {
      if (!($2_1 & $3_1)) {
       HEAP32[264837] = $2_1 | $3_1;
       $1_1 = ($1_1 & 248) + 1059084 | 0;
       $2_1 = $1_1;
       break block5;
      }
      $1_1 = $1_1 & 248;
      $2_1 = $1_1 + 1059084 | 0;
      $1_1 = HEAP32[$1_1 + 1059092 >> 2];
     }
     HEAP32[$2_1 + 8 >> 2] = $0_1;
     HEAP32[$1_1 + 12 >> 2] = $0_1;
     HEAP32[$0_1 + 12 >> 2] = $2_1;
     HEAP32[$0_1 + 8 >> 2] = $1_1;
     return;
    }
    HEAP32[264842] = $0_1;
    $1_1 = HEAP32[264840] + $1_1 | 0;
    HEAP32[264840] = $1_1;
    HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
    if (HEAP32[264841] != ($0_1 | 0)) {
     break block1
    }
    HEAP32[264839] = 0;
    HEAP32[264841] = 0;
   }
   return;
  }
  HEAP32[264841] = $0_1;
  $1_1 = HEAP32[264839] + $1_1 | 0;
  HEAP32[264839] = $1_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
  HEAP32[$0_1 + $1_1 >> 2] = $1_1;
 }
 
 function $79($0_1, $1_1) {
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
  $3_1 = ($0_1 << 2) + 1058940 | 0;
  $4_1 = 1 << $0_1;
  if (!($4_1 & HEAP32[264838])) {
   HEAP32[$3_1 >> 2] = $2_1;
   HEAP32[$2_1 + 24 >> 2] = $3_1;
   HEAP32[$2_1 + 12 >> 2] = $2_1;
   HEAP32[$2_1 + 8 >> 2] = $2_1;
   HEAP32[264838] = $4_1 | HEAP32[264838];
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
 
 function $80() {
  var $0_1 = 0;
  $0_1 = global$0 - 16 | 0;
  global$0 = $0_1;
  HEAP32[$0_1 >> 2] = $0_1 + 15;
  HEAP32[$0_1 + 4 >> 2] = 11;
  $107(1048990, $0_1, 1050156);
  wasm2js_trap();
 }
 
 function $81($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0;
  $0_1 = global$0 - 16 | 0;
  global$0 = $0_1;
  $3_1 = FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1054940, 11) | 0;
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
     $3_1 = FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1055469, 2) | 0;
     break block;
    }
    $3_1 = FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1055396, 1) | 0;
   }
   $1_1 = $3_1;
   HEAP8[$2_1 + 4 | 0] = $1_1;
  }
  global$0 = $0_1 + 16 | 0;
  return $1_1 & 1;
 }
 
 function $82($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $1_1 = HEAP32[263687];
  HEAP32[$0_1 + 8 >> 2] = 0 | HEAP32[263686];
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $1_1 = HEAP32[263685];
  HEAP32[$0_1 >> 2] = HEAP32[263684];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
 }
 
 function $83($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $1_1 = HEAP32[263683];
  HEAP32[$0_1 + 8 >> 2] = 0 | HEAP32[263682];
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $1_1 = HEAP32[263681];
  HEAP32[$0_1 >> 2] = HEAP32[263680];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
 }
 
 function $84($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  if (HEAP32[$0_1 >> 2] != -1) {
   return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], HEAP32[$0_1 + 4 >> 2], HEAP32[$0_1 + 8 >> 2]) | 0
  }
  $0_1 = HEAP32[HEAP32[$0_1 + 12 >> 2] >> 2];
  return $109(HEAP32[$1_1 >> 2], HEAP32[$1_1 + 4 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $85($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP32[$0_1 + 4 >> 2] = 1054924;
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $86($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0;
  $2_1 = $0_1;
  $0_1 = HEAP32[$1_1 + 4 >> 2];
  HEAP32[$2_1 >> 2] = HEAP32[$1_1 >> 2];
  HEAP32[$2_1 + 4 >> 2] = $0_1;
 }
 
 function $87($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0;
  $2_1 = HEAP32[$1_1 + 4 >> 2];
  $3_1 = HEAP32[$1_1 >> 2];
  $1_1 = $73(8, 4);
  if (!$1_1) {
   $97(4, 8);
   wasm2js_trap();
  }
  HEAP32[$1_1 + 4 >> 2] = $2_1;
  HEAP32[$1_1 >> 2] = $3_1;
  HEAP32[$0_1 + 4 >> 2] = 1054924;
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $88($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $89($0_1, $1_1) {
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
   $70($0_1, $5_1, $3_1)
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
 
 function $90($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0;
  $3_1 = HEAP32[$0_1 + 8 >> 2];
  block1 : {
   block : {
    if (HEAP32[$0_1 >> 2] - $3_1 >>> 0 < $2_1 >>> 0) {
     $70($0_1, $3_1, $2_1);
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
   $135(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1);
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
  return 0;
 }
 
 function $91($0_1, $1_1) {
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
   $109($2_1 + 20 | 0, 1054640, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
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
  HEAP32[$0_1 + 4 >> 2] = 1054952;
  HEAP32[$0_1 >> 2] = $1_1;
  global$0 = $2_1 + 32 | 0;
 }
 
 function $92($0_1, $1_1) {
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
   $109($2_1 + 16 | 0, 1054640, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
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
  $1_1 = $73(12, 4);
  if (!$1_1) {
   $97(4, 12);
   wasm2js_trap();
  }
  HEAP32[$1_1 + 8 >> 2] = HEAP32[$2_1 + 24 >> 2];
  $4_1 = HEAP32[$2_1 + 20 >> 2];
  HEAP32[$1_1 >> 2] = HEAP32[$2_1 + 16 >> 2];
  HEAP32[$1_1 + 4 >> 2] = $4_1;
  HEAP32[$0_1 + 4 >> 2] = 1054952;
  HEAP32[$0_1 >> 2] = $1_1;
  global$0 = $2_1 + 32 | 0;
 }
 
 function $93($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP32[$0_1 >> 2] = 0;
 }
 
 function $94($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $109($0_1, 1054640, $1_1, $2_1) | 0;
 }
 
 function $95($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $1_1 = $1_1 + $2_1 | 0;
  if ($1_1 >>> 0 < $2_1 >>> 0) {
   $96(0, 0);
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
       $2_1 = $69($5_1, $2_1, 1, $1_1);
       break block1;
      }
      if (!$1_1) {
       $2_1 = 1;
       break block2;
      }
      $2_1 = $73($1_1, 1);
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
   $96(HEAP32[$3_1 + 8 >> 2], HEAP32[$3_1 + 12 >> 2]);
   wasm2js_trap();
  }
  $1_1 = HEAP32[$3_1 + 8 >> 2];
  HEAP32[$0_1 >> 2] = $4_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $3_1 + 16 | 0;
 }
 
 function $96($0_1, $1_1) {
  if ($0_1) {
   $97($0_1, $1_1);
   wasm2js_trap();
  }
  $107(1055024, 35, 1055044);
  wasm2js_trap();
 }
 
 function $97($0_1, $1_1) {
  var $2_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 + 12 >> 2] = $1_1;
  HEAP32[$2_1 + 8 >> 2] = $0_1;
  $0_1 = $2_1 + 8 | 0;
  $1_1 = HEAP32[$0_1 >> 2];
  $2_1 = HEAP32[$0_1 + 4 >> 2];
  $0_1 = HEAP32[264730];
  FUNCTION_TABLE[($0_1 ? $0_1 : 10) | 0]($1_1, $2_1);
  wasm2js_trap();
 }
 
 function $98($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1055204, 5) | 0;
 }
 
 function $99($0_1, $1_1) {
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
   $95($0_1, $5_1, $3_1)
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
 
 function $100($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0;
  $3_1 = HEAP32[$0_1 + 8 >> 2];
  block1 : {
   block : {
    if (HEAP32[$0_1 >> 2] - $3_1 >>> 0 < $2_1 >>> 0) {
     $95($0_1, $3_1, $2_1);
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
   $135(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1);
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
  return 0;
 }
 
 function $101($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $109($0_1, 1055060, $1_1, $2_1) | 0;
 }
 
 function $102($0_1, $1_1, $2_1) {
  $107($0_1, $1_1 << 1 | 1, $2_1);
  wasm2js_trap();
 }
 
 function $103($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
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
        HEAP32[$5_1 + 4 >> 2] = 1055332;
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
       HEAP32[$5_1 + 28 >> 2] = 1055792;
       HEAP16[$5_1 + 24 >> 1] = 2;
       break block4;
      }
      HEAP16[$5_1 + 24 >> 1] = 2;
      HEAP32[$5_1 + 20 >> 2] = 1;
      HEAP32[$5_1 + 16 >> 2] = 1055792;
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
   $102(1055875, 33, 1055908);
   wasm2js_trap();
  }
  $102(1055924, 31, 1055956);
  wasm2js_trap();
 }
 
 function $104($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $4_1 = HEAPU16[$0_1 + 12 >> 1];
  block : {
   if (!$4_1) {
    $1_1 = $117(HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2], $1_1);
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
     $1_1 = $117(HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2], $3_1);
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
    if ($117($7_1, $6_1, $3_1)) {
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
 
 function $105($0_1, $1_1, $2_1) {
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
            $1_1 = HEAP32[$5_1 + 1056032 >> 2];
            $5_1 = HEAP32[$5_1 + 1056036 >> 2];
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
            $134($11_1, $1_1, $8_1, $4_1, $3_1);
            $134($15_1 + 16 | 0, $1_1, $8_1, $14_1, $7_1);
            $134($15_1, $1_1, $8_1, $17_1, $9_1);
            $1_1 = 0 - ($26_1 + HEAPU16[$13_1 + 1056040 >> 1] | 0) | 0;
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
            $5_1 = HEAPU16[$13_1 + 1056042 >> 1];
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
           $102(1057328, 28, 1057504);
           wasm2js_trap();
          }
          $102(1057520, 29, 1057552);
          wasm2js_trap();
         }
         $102(1057568, 28, 1057596);
         wasm2js_trap();
        }
        $102(1057812, 54, 1057868);
        wasm2js_trap();
       }
       $102(1057740, 55, 1057796);
       wasm2js_trap();
      }
      $102(1057628, 45, 1057676);
      wasm2js_trap();
     }
     $1_1 = $8_1 >>> 0 < 1e5;
     $22_1 = $1_1 ? 4 : 5;
     $18_1 = $1_1 ? 1e4 : 1e5;
     break block8;
    }
    $111($1_1, 81, 1057440);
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
             $126(1057692);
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
          $111(17, 17, 1057708);
          wasm2js_trap();
         }
         $111($1_1, 17, 1057724);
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
  HEAP32[$0_1 + 4 >> 2] = 1055228;
  HEAP32[$0_1 >> 2] = $1_1 + 8;
  HEAP32[$0_1 + 12 >> 2] = 1055228;
  HEAP32[$0_1 + 8 >> 2] = $1_1 + 12;
  HEAP32[$0_1 + 20 >> 2] = HEAP32[264630];
  HEAP32[$0_1 + 16 >> 2] = HEAP32[264627];
  HEAP32[$0_1 + 48 >> 2] = $0_1 + 8;
  HEAP32[$0_1 + 52 >> 2] = 32;
  HEAP32[$0_1 + 40 >> 2] = $0_1;
  HEAP32[$0_1 + 44 >> 2] = 32;
  HEAP32[$0_1 + 32 >> 2] = $0_1 + 16;
  HEAP32[$0_1 + 36 >> 2] = 34;
  $107(1048876, $0_1 + 32 | 0, 1055400);
  wasm2js_trap();
 }
 
 function $106($0_1, $1_1, $2_1) {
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
               $136($8_1 + 8 | 0, 0, 152);
               HEAP32[$8_1 + 164 >> 2] = $7_1;
               $1_1 = $13_1;
               HEAP32[$8_1 + 168 >> 2] = $1_1;
               HEAP32[$8_1 + 324 >> 2] = $1_1 ? 2 : 1;
               $136($8_1 + 172 | 0, 0, 152);
               HEAP32[$8_1 + 328 >> 2] = $12_1;
               $1_1 = $4_1;
               HEAP32[$8_1 + 332 >> 2] = $1_1;
               HEAP32[$8_1 + 488 >> 2] = $1_1 ? 2 : 1;
               $136($8_1 + 336 | 0, 0, 152);
               $136($8_1 + 496 | 0, 0, 156);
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
                 $113($8_1, $11_1);
                 $113($8_1 + 164 | 0, $11_1);
                 $113($8_1 + 328 | 0, $11_1);
                 break block4;
                }
                $113($8_1 + 492 | 0, 0 - $11_1 << 16 >> 16);
               }
               block5 : {
                if (($15_1 | 0) < 0) {
                 $1_1 = 0 - $15_1 & 65535;
                 $129($8_1, $1_1);
                 $129($8_1 + 164 | 0, $1_1);
                 $129($8_1 + 328 | 0, $1_1);
                 break block5;
                }
                $129($8_1 + 492 | 0, $3_1 & 32767);
               }
               $135($8_1 + 1148 | 0, $8_1, 164);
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
                     $110(0, $5_1, 40, 1055472);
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
               $135($3_1, $1_1, 164);
               $21_1 = $113($3_1, 1);
               $3_1 = $8_1 + 820 | 0;
               $135($3_1, $1_1, 164);
               $22_1 = $113($3_1, 2);
               $3_1 = $8_1 + 984 | 0;
               $135($3_1, $1_1, 164);
               block54 : {
                block44 : {
                 block43 : {
                  $23_1 = $113($3_1, 3);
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
                    $135($8_1 + 1148 | 0, $8_1, 164);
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
                 $113($8_1, 1);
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
                 $136($1_1 + 2 | 0, 48, $9_1);
                 break block54;
                }
                HEAP8[$2_1 | 0] = 49;
                if ($6_1) {
                 $136($2_1 + 1 | 0, 48, $6_1)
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
               $110(0, $12_1, 17, 1058140);
               wasm2js_trap();
              }
              $102(1057328, 28, 1058044);
              wasm2js_trap();
             }
             $102(1057520, 29, 1058060);
             wasm2js_trap();
            }
            $102(1057568, 28, 1058076);
            wasm2js_trap();
           }
           $102(1057812, 54, 1058172);
           wasm2js_trap();
          }
          $102(1057740, 55, 1058156);
          wasm2js_trap();
         }
         $111(17, 17, 1058108);
         wasm2js_trap();
        }
        $111($12_1, 17, 1058124);
        wasm2js_trap();
       }
       HEAP16[$0_1 + 8 >> 1] = $15_1;
       HEAP32[$0_1 + 4 >> 2] = $12_1;
       HEAP32[$0_1 >> 2] = $2_1;
       global$0 = $8_1 + 1312 | 0;
       return;
      }
      $110(0, $4_1, 40, 1055472);
      wasm2js_trap();
     }
     $111(40, 40, 1055472);
     wasm2js_trap();
    }
    $110(0, $1_1, 40, 1055472);
    wasm2js_trap();
   }
   $102(1055443, 26, 1055472);
   wasm2js_trap();
  }
  $110(0, $3_1, 40, 1055472);
  wasm2js_trap();
 }
 
 function $107($0_1, $1_1, $2_1) {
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
   $71($2_1, 1054664, HEAP32[$1_1 + 4 >> 2], HEAPU8[$0_1 + 8 | 0], HEAPU8[$0_1 + 9 | 0]);
   wasm2js_trap();
  }
  HEAP32[$0_1 >> 2] = -1;
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $2_1 = $0_1;
  $0_1 = HEAP32[$1_1 + 8 >> 2];
  $71($2_1, 1054692, HEAP32[$1_1 + 4 >> 2], HEAPU8[$0_1 + 8 | 0], HEAPU8[$0_1 + 9 | 0]);
  wasm2js_trap();
 }
 
 function $108($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return $118($1_1, HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $109($0_1, $1_1, $2_1, $3_1) {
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
 
 function $110($0_1, $1_1, $2_1, $3_1) {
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
    $107(1048581, $4_1 + 16 | 0, $3_1);
    wasm2js_trap();
   }
   HEAP32[$4_1 + 8 >> 2] = $0_1;
   HEAP32[$4_1 + 12 >> 2] = $2_1;
   HEAP32[$4_1 + 24 >> 2] = $4_1 + 12;
   HEAP32[$4_1 + 28 >> 2] = 35;
   HEAP32[$4_1 + 16 >> 2] = $4_1 + 8;
   HEAP32[$4_1 + 20 >> 2] = 35;
   $107(1048676, $4_1 + 16 | 0, $3_1);
   wasm2js_trap();
  }
  HEAP32[$4_1 + 8 >> 2] = $1_1;
  HEAP32[$4_1 + 12 >> 2] = $2_1;
  HEAP32[$4_1 + 24 >> 2] = $4_1 + 12;
  HEAP32[$4_1 + 28 >> 2] = 35;
  HEAP32[$4_1 + 16 >> 2] = $4_1 + 8;
  HEAP32[$4_1 + 20 >> 2] = 35;
  $107(1048733, $4_1 + 16 | 0, $3_1);
  wasm2js_trap();
 }
 
 function $111($0_1, $1_1, $2_1) {
  var $3_1 = 0;
  $3_1 = global$0 - 32 | 0;
  global$0 = $3_1;
  HEAP32[$3_1 + 12 >> 2] = $1_1;
  HEAP32[$3_1 + 8 >> 2] = $0_1;
  HEAP32[$3_1 + 24 >> 2] = $3_1 + 8;
  HEAP32[$3_1 + 28 >> 2] = 35;
  HEAP32[$3_1 + 16 >> 2] = $3_1 + 12;
  HEAP32[$3_1 + 20 >> 2] = 35;
  $107(1048621, $3_1 + 16 | 0, $2_1);
  wasm2js_trap();
 }
 
 function $112($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0;
  $9_1 = global$0 - 160 | 0;
  global$0 = $9_1;
  $136($9_1, 0, 160);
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
      $111($1_1, 40, 1055472);
      wasm2js_trap();
     }
     $111($1_1, 40, 1055472);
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
     $111($3_1, 40, 1055472);
     wasm2js_trap();
    }
    $111($3_1, 40, 1055472);
    wasm2js_trap();
   }
   $135($0_1, $9_1, 160);
   HEAP32[$0_1 + 160 >> 2] = $8_1;
   global$0 = $9_1 + 160 | 0;
   return;
  }
  $110(0, $5_1, 40, 1055472);
  wasm2js_trap();
 }
 
 function $113($0_1, $1_1) {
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
        $136($0_1, 0, $1_1);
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
       $111($1_1, 40, 1055472);
       wasm2js_trap();
      }
      $111($3_1, 40, 1055472);
      wasm2js_trap();
     }
     $111($6_1, 40, 1055472);
     wasm2js_trap();
    }
    $102(1055488, 29, 1055472);
    wasm2js_trap();
   }
   $111($2_1, 40, 1055472);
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
 
 function $114($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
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
     $6_1 = $115($2_1, $3_1);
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
      if ($116($12_1, $13_1, $11_1, $2_1, $3_1)) {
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
     if ($116($0_1, $8_1, $11_1, $2_1, $3_1)) {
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
   if ($116($1_1, $0_1, $11_1, $2_1, $3_1)) {
    break block6
   }
   $7_1 = FUNCTION_TABLE[HEAP32[$0_1 + 12 >> 2]]($1_1, $4_1, $5_1) | 0;
  }
  return $7_1;
 }
 
 function $115($0_1, $1_1) {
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
 
 function $116($0_1, $1_1, $2_1, $3_1, $4_1) {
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
 
 function $117($0_1, $1_1, $2_1) {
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
             if (FUNCTION_TABLE[$3_1 | 0]($0_1, 1055517, 64) | 0) {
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
      if (FUNCTION_TABLE[HEAP32[$1_1 + 12 >> 2]]($0_1, 1055517, $2_1) | 0) {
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
 
 function $118($0_1, $1_1, $2_1) {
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
         $4_1 = $115($1_1, $2_1);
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
 
 function $119($0_1, $1_1) {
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
    $7_1 = HEAPU8[$7_1 + 1055592 | 0] | HEAPU8[$7_1 + 1055593 | 0] << 8;
    HEAP8[$4_1 | 0] = $7_1;
    HEAP8[$4_1 + 1 | 0] = $7_1 >>> 8;
    $2_1 = $2_1 - 2 | 0;
    $4_1 = ($9_1 - Math_imul($10_1, 100) & 65535) << 1;
    $4_1 = HEAPU8[$4_1 + 1055592 | 0] | HEAPU8[$4_1 + 1055593 | 0] << 8;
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
   $2_1 = HEAPU8[$2_1 + 1055592 | 0] | HEAPU8[$2_1 + 1055593 | 0] << 8;
   HEAP8[$6_1 | 0] = $2_1;
   HEAP8[$6_1 + 1 | 0] = $2_1 >>> 8;
  }
  if (!($0_1 ? 0 : $8_1)) {
   $3_1 = $3_1 - 1 | 0;
   HEAP8[$3_1 + ($5_1 + 6 | 0) | 0] = HEAPU8[($0_1 << 1) + 1055593 | 0];
  }
  $0_1 = $114($1_1, 1, 1, 0, ($5_1 + 6 | 0) + $3_1 | 0, 10 - $3_1 | 0);
  global$0 = $5_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $120($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  HEAP32[$1_1 >> 2] = $1_1 + 15;
  HEAP32[$1_1 + 4 >> 2] = 36;
  $107(1049069, $1_1, $0_1);
  wasm2js_trap();
 }
 
 function $121($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return $118($1_1, 1058482, 24) | 0;
 }
 
 function $122($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  HEAP32[$1_1 >> 2] = $1_1 + 15;
  HEAP32[$1_1 + 4 >> 2] = 37;
  $107(1049069, $1_1, $0_1);
  wasm2js_trap();
 }
 
 function $123($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return $118($1_1, 1058450, 32) | 0;
 }
 
 function $124($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$0_1 + 4 >> 2] + 12 >> 2]](HEAP32[$0_1 >> 2], $1_1) | 0;
 }
 
 function $125($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return $109(HEAP32[$1_1 >> 2], HEAP32[$1_1 + 4 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $126($0_1) {
  $107(1055793, 51, $0_1);
  wasm2js_trap();
 }
 
 function $127($0_1) {
  $107(1055818, 115, $0_1);
  wasm2js_trap();
 }
 
 function $128($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1, $9_1, $10_1, $11_1) {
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
          $136($7_1 + 1 | 0, 48, $5_1);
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
         $136($1_1 + 1 | 0, 48, $6_1);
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
       $110(0, $3_1, $2_1, 1058384);
       wasm2js_trap();
      }
      if ($2_1 >>> 0 >= $3_1 >>> 0) {
       break block7
      }
      $110(0, $3_1, $2_1, 1058416);
      wasm2js_trap();
     }
     HEAP32[$0_1 >> 2] = 0;
     return;
    }
    $110(0, $3_1, $2_1, 1058400);
    wasm2js_trap();
   }
   HEAP16[$0_1 + 8 >> 1] = $4_1;
   HEAP32[$0_1 + 4 >> 2] = $3_1;
   HEAP32[$0_1 >> 2] = $1_1;
   return;
  }
  HEAP32[$0_1 >> 2] = 0;
 }
 
 function $129($0_1, $1_1) {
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
      $9_1 = HEAP32[($2_1 << 2) + 1058188 >> 2] >>> $2_1 | 0;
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
     $1_1 = HEAP32[($1_1 << 2) + 1058188 >> 2];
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
      $112($0_1, 1058228, 2)
     }
     if ($1_1 & 32) {
      $112($0_1, 1058236, 3)
     }
     if ($1_1 & 64) {
      $112($0_1, 1058248, 5)
     }
     if ($1_1 & 128) {
      $112($0_1, 1058268, 10)
     }
     if ($1_1 & 256) {
      $112($0_1, 1058308, 19)
     }
     $113($0_1, $1_1);
     return;
    }
    break block3;
   }
   $110(0, $7_1, 40, 1055472);
   wasm2js_trap();
  }
  $111(40, 40, 1055472);
  wasm2js_trap();
 }
 
 function $130($0_1, $1_1) {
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
   $2_1 = HEAPU8[$2_1 + 1055592 | 0] | HEAPU8[$2_1 + 1055593 | 0] << 8;
   HEAP8[$3_1 + 14 | 0] = $2_1;
   HEAP8[$3_1 + 15 | 0] = $2_1 >>> 8;
   $2_1 = 1;
  }
  if (!($4_1 ? 0 : $0_1)) {
   $2_1 = $2_1 - 1 | 0;
   HEAP8[$2_1 + ($3_1 + 13 | 0) | 0] = HEAPU8[($4_1 << 1) + 1055593 | 0];
  }
  $0_1 = $114($1_1, 1, 1, 0, ($3_1 + 13 | 0) + $2_1 | 0, 3 - $2_1 | 0);
  global$0 = $3_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $131($0_1, $1_1) {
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
    $3_1 = HEAPU8[$3_1 + 1055592 | 0] | HEAPU8[$3_1 + 1055593 | 0] << 8;
    HEAP8[$8_1 | 0] = $3_1;
    HEAP8[$8_1 + 1 | 0] = $3_1 >>> 8;
    $8_1 = $11_1 - 2 | 0;
    $3_1 = ($12_1 - Math_imul($13_1, 100) & 65535) << 1;
    $3_1 = HEAPU8[$3_1 + 1055592 | 0] | HEAPU8[$3_1 + 1055593 | 0] << 8;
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
   $2_1 = HEAPU8[$2_1 + 1055592 | 0] | HEAPU8[$2_1 + 1055593 | 0] << 8;
   HEAP8[$6_1 | 0] = $2_1;
   HEAP8[$6_1 + 1 | 0] = $2_1 >>> 8;
   $5_1 = 0;
  }
  if (!(!($0_1 | $5_1) & ($9_1 | $10_1) != 0)) {
   $4_1 = $4_1 - 1 | 0;
   HEAP8[$4_1 + ($7_1 + 12 | 0) | 0] = HEAPU8[($0_1 << 1) + 1055593 | 0];
  }
  $0_1 = $9_1;
  if (($0_1 | 0) > 0) {
   $0_1 = 1
  } else {
   $0_1 = ($0_1 | 0) >= 0
  }
  $0_1 = $114($1_1, $0_1, 1, 0, ($7_1 + 12 | 0) + $4_1 | 0, 20 - $4_1 | 0);
  global$0 = $7_1 + 32 | 0;
  return $0_1 | 0;
 }
 
 function $132($0_1, $1_1) {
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
       $4_1 = HEAPU8[$4_1 + 1055592 | 0] | HEAPU8[$4_1 + 1055593 | 0] << 8;
       HEAP8[$8_1 | 0] = $4_1;
       HEAP8[$8_1 + 1 | 0] = $4_1 >>> 8;
       $8_1 = $10_1 - 2 | 0;
       $4_1 = ($12_1 - Math_imul($13_1, 100) & 65535) << 1;
       $4_1 = HEAPU8[$4_1 + 1055592 | 0] | HEAPU8[$4_1 + 1055593 | 0] << 8;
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
      $2_1 = HEAPU8[$2_1 + 1055592 | 0] | HEAPU8[$2_1 + 1055593 | 0] << 8;
      HEAP8[$5_1 | 0] = $2_1;
      HEAP8[$5_1 + 1 | 0] = $2_1 >>> 8;
      $2_1 = 0;
     }
     if (!(!($2_1 | $3_1) & ($9_1 | $14_1) != 0)) {
      $0_1 = $0_1 - 1 | 0;
      HEAP8[$0_1 + ($7_1 + 12 | 0) | 0] = HEAPU8[($3_1 << 1) + 1055593 | 0];
     }
     $0_1 = $114($1_1, 1, 1, 0, ($7_1 + 12 | 0) + $0_1 | 0, 20 - $0_1 | 0);
     global$0 = $7_1 + 32 | 0;
     break block1;
    }
    $3_1 = HEAP32[$2_1 >> 2];
    $2_1 = HEAP32[$2_1 + 4 >> 2];
    $0_1 = 0;
    while (1) {
     HEAP8[($0_1 + $6_1 | 0) + 15 | 0] = HEAPU8[($3_1 & 15) + 1055209 | 0];
     $0_1 = $0_1 - 1 | 0;
     $5_1 = $2_1;
     $2_1 = $2_1 >>> 4 | 0;
     $3_1 = ($5_1 & 15) << 28 | $3_1 >>> 4;
     if ($2_1 | $3_1) {
      continue
     }
     break;
    };
    $0_1 = $114($1_1, 1, 1058432, 2, ($0_1 + $6_1 | 0) + 16 | 0, 0 - $0_1 | 0);
    break block1;
   }
   $3_1 = HEAP32[$2_1 >> 2];
   $2_1 = HEAP32[$2_1 + 4 >> 2];
   $0_1 = 0;
   while (1) {
    HEAP8[($0_1 + $6_1 | 0) + 15 | 0] = HEAPU8[($3_1 & 15) + 1058434 | 0];
    $0_1 = $0_1 - 1 | 0;
    $5_1 = $2_1;
    $2_1 = $2_1 >>> 4 | 0;
    $3_1 = ($5_1 & 15) << 28 | $3_1 >>> 4;
    if ($2_1 | $3_1) {
     continue
    }
    break;
   };
   $0_1 = $114($1_1, 1, 1058432, 2, ($0_1 + $6_1 | 0) + 16 | 0, 0 - $0_1 | 0);
  }
  global$0 = $6_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $133($0_1, $1_1) {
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
           $105($0_1 + 32 | 0, $0_1 + 96 | 0, $0_1 + 15 | 0);
           $3_1 = ($2_1 | 0) < 0;
           $11_1 = $3_1 ? 1055323 : 1;
           $3_1 = $3_1 ? 1055323 : 1055324;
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
          $7_1 = $4_1 ? ($5_1 ? 1055323 : 1055324) : $5_1 ? 1055323 : 1;
          $4_1 = $4_1 | $2_1 >>> 31;
          if (($3_1 | 0) != 2) {
           break block9
          }
          HEAP16[$0_1 + 32 >> 1] = 2;
          break block10;
         }
         $106($0_1 + 80 | 0, $0_1 + 96 | 0, $0_1 + 15 | 0);
        }
        $7_1 = $4_1 ? $3_1 : $11_1;
        $4_1 = $2_1 | $4_1;
        $103($0_1, HEAP32[$0_1 + 80 >> 2], HEAP32[$0_1 + 84 >> 2], HEAPU16[$0_1 + 88 >> 1], 1, $0_1 + 32 | 0);
        $9_1 = HEAP32[$0_1 + 4 >> 2];
        $3_1 = HEAP32[$0_1 >> 2];
        break block11;
       }
       HEAP32[$0_1 + 40 >> 2] = 3;
       HEAP32[$0_1 + 36 >> 2] = 1055325;
       HEAP16[$0_1 + 32 >> 1] = 2;
       $7_1 = 1;
       $4_1 = 0;
       $9_1 = 1;
       $3_1 = $0_1 + 32 | 0;
       break block11;
      }
      HEAP32[$0_1 + 40 >> 2] = 3;
      HEAP32[$0_1 + 36 >> 2] = 1055328;
      HEAP16[$0_1 + 32 >> 1] = 2;
      $3_1 = $0_1 + 32 | 0;
      break block11;
     }
     HEAP32[$0_1 + 48 >> 2] = 1;
     HEAP16[$0_1 + 44 >> 1] = 0;
     $9_1 = 2;
     HEAP32[$0_1 + 40 >> 2] = 2;
     HEAP32[$0_1 + 36 >> 2] = 1055332;
     $3_1 = $0_1 + 32 | 0;
    }
    HEAP32[$0_1 + 92 >> 2] = $9_1;
    HEAP32[$0_1 + 88 >> 2] = $3_1;
    HEAP32[$0_1 + 84 >> 2] = $4_1;
    HEAP32[$0_1 + 80 >> 2] = $7_1;
    $1_1 = $104($1_1, $0_1 + 80 | 0);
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
            $105($0_1 + 96 | 0, $0_1 + 112 | 0, $0_1 + 7 | 0);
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
           $3_1 = $6_1 ? ($3_1 ? 1055323 : 1055324) : $3_1 ? 1055323 : 1;
           $4_1 = $6_1 | $2_1 >>> 31;
           if (($5_1 | 0) == 2) {
            break block20
           }
           HEAP32[$0_1 + 32 >> 2] = 3;
           HEAP32[$0_1 + 28 >> 2] = 1055328;
           HEAP16[$0_1 + 24 >> 1] = 2;
           break block21;
          }
          $106($0_1 + 144 | 0, $0_1 + 112 | 0, $0_1 + 7 | 0);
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
         $4_1 = $11_1 ? 1055323 : 1;
         $11_1 = $11_1 ? 1055323 : 1055324;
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
         HEAP32[$0_1 + 40 >> 2] = 1055792;
         HEAP16[$0_1 + 36 >> 1] = 2;
         HEAP32[$0_1 + 44 >> 2] = 1;
         HEAP32[$0_1 + 52 >> 2] = $3_1 + 1;
         $9_1 = 5;
         break block24;
        }
        HEAP32[$0_1 + 32 >> 2] = 3;
        HEAP32[$0_1 + 28 >> 2] = 1055325;
        HEAP16[$0_1 + 24 >> 1] = 2;
        $3_1 = 1;
        $4_1 = 0;
        $9_1 = 1;
        break block21;
       }
       HEAP32[$0_1 + 32 >> 2] = 3;
       HEAP16[$0_1 + 24 >> 1] = 2;
       HEAP32[$0_1 + 28 >> 2] = 1055334;
       break block21;
      }
      $102(1055875, 33, 1055988);
      wasm2js_trap();
     }
     $102(1055924, 31, 1056004);
     wasm2js_trap();
    }
    $3_1 = $6_1 ? $11_1 : $4_1;
    $4_1 = $6_1 | $10_1;
    HEAP16[$7_1 + 12 >> 1] = 1;
    HEAP16[$7_1 >> 1] = 2;
    $5_1 = ($2_1 | 0) <= 0;
    HEAP32[$7_1 + 8 >> 2] = $5_1 ? 2 : 1;
    HEAP32[$7_1 + 4 >> 2] = $5_1 ? 1056022 : 1056020;
    $5_1 = $2_1 - 1 | 0;
    $2_1 = $5_1 >> 31;
    HEAP16[$7_1 + 14 >> 1] = ($2_1 ^ $5_1) - $2_1;
   }
   HEAP32[$0_1 + 108 >> 2] = $9_1;
   HEAP32[$0_1 + 100 >> 2] = $4_1;
   HEAP32[$0_1 + 96 >> 2] = $3_1;
   HEAP32[$0_1 + 104 >> 2] = $0_1 + 24;
   $1_1 = $104($1_1, $0_1 + 96 | 0);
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
     $102(1055340, 37, 1055380);
     wasm2js_trap();
    }
    block32 : {
     block31 : {
      $3_1 = $0_1 - 2 & 255;
      if ($3_1) {
       $0_1 = 1;
       $1_1 = ($2_1 | 0) < 0;
       $1_1 = $26_1 ? ($1_1 ? 1055323 : 1055324) : $1_1 ? 1055323 : 1;
       $9_1 = $2_1 >>> 31 | $26_1;
       if (($3_1 | 0) != 2) {
        break block31
       }
       HEAP16[$10_1 + 1040 >> 1] = 2;
       if ($24_1) {
        break block32
       }
       HEAP32[$10_1 + 1048 >> 2] = 1;
       HEAP32[$10_1 + 1044 >> 2] = 1055331;
       $3_1 = $10_1 + 1040 | 0;
       break block33;
      }
      HEAP32[$10_1 + 1048 >> 2] = 3;
      HEAP32[$10_1 + 1044 >> 2] = 1055325;
      HEAP16[$10_1 + 1040 >> 1] = 2;
      $1_1 = 1;
      $9_1 = 0;
      $0_1 = 1;
      $3_1 = $10_1 + 1040 | 0;
      break block33;
     }
     HEAP32[$10_1 + 1048 >> 2] = 3;
     HEAP32[$10_1 + 1044 >> 2] = 1055328;
     HEAP16[$10_1 + 1040 >> 1] = 2;
     $3_1 = $10_1 + 1040 | 0;
     break block33;
    }
    HEAP32[$10_1 + 1056 >> 2] = $24_1;
    HEAP16[$10_1 + 1052 >> 1] = 0;
    $0_1 = 2;
    HEAP32[$10_1 + 1048 >> 2] = 2;
    HEAP32[$10_1 + 1044 >> 2] = 1055332;
    $3_1 = $10_1 + 1040 | 0;
    break block33;
   }
   $1_1 = ($2_1 | 0) < 0;
   $35_1 = $1_1 ? 1055323 : 1;
   $36_1 = $1_1 ? 1055323 : 1055324;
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
           $6_1 = HEAP32[$3_1 + 1056032 >> 2];
           $9_1 = HEAP32[$3_1 + 1056036 >> 2];
           $11_1 = $0_1;
           $3_1 = $2_1 & 31;
           if (($2_1 & 63) >>> 0 >= 32) {
            $1_1 = $0_1 << $3_1;
            $0_1 = 0;
           } else {
            $1_1 = (1 << $3_1) - 1 & $11_1 >>> 32 - $3_1 | $1_1 << $3_1;
            $0_1 = $11_1 << $3_1;
           }
           $134($21_1, $6_1, $9_1, $0_1, $1_1);
           $2_1 = HEAP32[$21_1 + 4 >> 2] >>> 31 | 0;
           $3_1 = $2_1 + HEAP32[$21_1 + 8 >> 2] | 0;
           $1_1 = HEAP32[$21_1 + 12 >> 2];
           $1_1 = $2_1 >>> 0 > $3_1 >>> 0 ? $1_1 + 1 | 0 : $1_1;
           $11_1 = $1_1;
           $6_1 = $3_1;
           $15_1 = -64 - ($4_1 + HEAPU16[$5_1 + 1056040 >> 1] | 0) | 0;
           $0_1 = $15_1 & 31;
           if (($15_1 & 63) >>> 0 >= 32) {
            $0_1 = $1_1 >>> $0_1 | 0
           } else {
            $0_1 = ((1 << $0_1) - 1 & $1_1) << 32 - $0_1 | $3_1 >>> $0_1
           }
           $18_1 = HEAPU16[$5_1 + 1056042 >> 1];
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
            if (HEAPU32[($12_1 << 2) + 1058184 >> 2] > $0_1 >>> 0) {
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
          $102(1057328, 28, 1057356);
          wasm2js_trap();
         }
         $102(1057372, 36, 1057408);
         wasm2js_trap();
        }
        $102(1055875, 33, 1057424);
        wasm2js_trap();
       }
       $111($3_1, 81, 1057440);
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
          $126(1057456);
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
         $128($8_1, $17_1, $12_1, 0, $18_1, $14_1, $3_1, $5_1, $0_1, $1_1, $19_1, $9_1);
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
        $128($8_1, $17_1, $12_1, $15_1, $18_1, $14_1, $3_1, $5_1, $19_1, $9_1, $11_1, $0_1);
        break block43;
       }
       $111($12_1, $12_1, 1057472);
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
      $128($8_1, $17_1, $12_1, $15_1, $18_1, $14_1, $11_1, $1_1, $0_1, $6_1, $19_1, $9_1);
      break block43;
     }
     $111($1_1, $12_1, 1057488);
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
                    $136($8_1 + 20 | 0, 0, 152);
                    $136($8_1 + 180 | 0, 0, 156);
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
                      $113($8_1 + 12 | 0, $2_1);
                      break block50;
                     }
                     $113($8_1 + 176 | 0, 0 - $2_1 << 16 >> 16);
                    }
                    block51 : {
                     if (($17_1 | 0) < 0) {
                      $129($8_1 + 12 | 0, 0 - $17_1 & 65535);
                      break block51;
                     }
                     $129($8_1 + 176 | 0, $1_1 & 32767);
                    }
                    $135($8_1 + 668 | 0, $8_1 + 176 | 0, 164);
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
                    $3_1 = HEAP32[($7_1 << 2) + 1058188 >> 2] << 1;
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
                    $135($1_1, $0_1, 164);
                    $25_1 = $113($1_1, 1);
                    $1_1 = $8_1 + 504 | 0;
                    $135($1_1, $0_1, 164);
                    $20_1 = $113($1_1, 2);
                    $1_1 = $8_1 + 668 | 0;
                    $135($1_1, $0_1, 164);
                    $38_1 = $8_1 + 172 | 0;
                    $39_1 = $8_1 + 336 | 0;
                    $40_1 = $8_1 + 500 | 0;
                    $41_1 = $8_1 + 664 | 0;
                    $30_1 = $113($1_1, 3);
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
                     $111($12_1, $12_1, 1057980);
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
                     $136($3_1 + $15_1 | 0, 48, $0_1);
                    }
                    HEAP16[$19_1 + 8 >> 1] = $17_1;
                    HEAP32[$19_1 + 4 >> 2] = $16_1;
                    break block92;
                   }
                   $102(1057328, 28, 1057884);
                   wasm2js_trap();
                  }
                  $102(1057520, 29, 1057900);
                  wasm2js_trap();
                 }
                 $102(1057568, 28, 1057916);
                 wasm2js_trap();
                }
                $102(1057812, 54, 1058028);
                wasm2js_trap();
               }
               $102(1057740, 55, 1058012);
               wasm2js_trap();
              }
              $102(1055416, 27, 1055472);
              wasm2js_trap();
             }
             $110($3_1, $16_1, $12_1, 1057996);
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
                  $136($1_1 + 1 | 0, 48, $3_1);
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
                  $136($15_1 + 1 | 0, 48, $1_1);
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
                $111($1_1, $12_1, 1057932);
                wasm2js_trap();
               }
               $110(0, $0_1, $12_1, 1057948);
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
            $110(0, $0_1, $12_1, 1057964);
            wasm2js_trap();
           }
           HEAP32[$19_1 >> 2] = $15_1;
           global$0 = $8_1 + 832 | 0;
           break block105;
          }
          $110(0, $2_1, 40, 1055472);
          wasm2js_trap();
         }
         $110(0, $0_1, 40, 1055472);
         wasm2js_trap();
        }
        $111(40, 40, 1055472);
        wasm2js_trap();
       }
       $110(0, $9_1, 40, 1055472);
       wasm2js_trap();
      }
      $110(0, $1_1, 40, 1055472);
      wasm2js_trap();
     }
     $102(1055443, 26, 1055472);
     wasm2js_trap();
    }
   }
   $1_1 = $26_1 ? $36_1 : $35_1;
   $9_1 = $26_1 | $37_1;
   $0_1 = HEAP16[$10_1 + 1096 >> 1];
   if (($0_1 | 0) > ($18_1 | 0)) {
    $103($10_1 + 8 | 0, HEAP32[$10_1 + 1088 >> 2], HEAP32[$10_1 + 1092 >> 2], $0_1, $24_1, $10_1 + 1040 | 0);
    $0_1 = HEAP32[$10_1 + 12 >> 2];
    $3_1 = HEAP32[$10_1 + 8 >> 2];
    break block33;
   }
   $0_1 = 2;
   HEAP16[$10_1 + 1040 >> 1] = 2;
   if (!$24_1) {
    $0_1 = 1;
    HEAP32[$10_1 + 1048 >> 2] = 1;
    HEAP32[$10_1 + 1044 >> 2] = 1055331;
    $3_1 = $10_1 + 1040 | 0;
    break block33;
   }
   HEAP32[$10_1 + 1056 >> 2] = $24_1;
   HEAP16[$10_1 + 1052 >> 1] = 0;
   HEAP32[$10_1 + 1048 >> 2] = 2;
   HEAP32[$10_1 + 1044 >> 2] = 1055332;
   $3_1 = $10_1 + 1040 | 0;
  }
  HEAP32[$10_1 + 1100 >> 2] = $0_1;
  HEAP32[$10_1 + 1096 >> 2] = $3_1;
  HEAP32[$10_1 + 1092 >> 2] = $9_1;
  HEAP32[$10_1 + 1088 >> 2] = $1_1;
  $0_1 = $104($34_1, $10_1 + 1088 | 0);
  global$0 = $10_1 + 1136 | 0;
  return $0_1 | 0;
 }
 
 function $134($0_1, $1_1, $2_1, $3_1, $4_1) {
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
 
 function $135($0_1, $1_1, $2_1) {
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
 
 function $136($0_1, $1_1, $2_1) {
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
 var FUNCTION_TABLE = [null, $130, $2, $133, $131, $57, $6, $56, $55, $58, $72, $81, $6, $90, $89, $94, $88, $87, $85, $86, $6, $84, $92, $91, $93, $83, $82, $6, $100, $99, $101, $98, $124, $125, $108, $119, $121, $123, $132];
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
  "ce_create": $59, 
  "ce_destroy": $60, 
  "ce_out_ptr": $61, 
  "ce_set_boss": $62, 
  "ce_set_dummy": $63, 
  "ce_set_hp": $64, 
  "ce_set_wild": $65, 
  "ce_snapshot": $66, 
  "ce_step": $67, 
  "ce_version": $68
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
export var ce_set_wild = retasmFunc.ce_set_wild;
export var ce_snapshot = retasmFunc.ce_snapshot;
export var ce_step = retasmFunc.ce_step;
export var ce_version = retasmFunc.ce_version;
