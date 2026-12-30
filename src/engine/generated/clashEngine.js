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
  base64DecodeToExistingUint8Array(bufferView, 1048576, "wAEuwAAWc2xpY2UgaW5kZXggc3RhcnRzIGF0IMANIGJ1dCBlbmRzIGF0IMAAIGluZGV4IG91dCBvZiBib3VuZHM6IHRoZSBsZW4gaXMgwBIgYnV0IHRoZSBpbmRleCBpcyDAABJyYW5nZSBzdGFydCBpbmRleCDAIiBvdXQgb2YgcmFuZ2UgZm9yIHNsaWNlIG9mIGxlbmd0aCDAABByYW5nZSBlbmQgaW5kZXggwCIgb3V0IG9mIHJhbmdlIGZvciBzbGljZSBvZiBsZW5ndGggwAAGUk9VTkQgwAARbWluID4gbWF4LiBtaW4gPSDACCwgbWF4ID0gwAAkbWluID4gbWF4LCBvciBlaXRoZXIgd2FzIE5hTi4gbWluID0gwAgsIG1heCA9IMAAEGFzc2VydGlvbiBgbGVmdCDAFyByaWdodGAgZmFpbGVkCiAgbGVmdDogwAkKIHJpZ2h0OiDAABBhc3NlcnRpb24gYGxlZnQgwBAgcmlnaHRgIGZhaWxlZDogwAkKICBsZWZ0OiDACQogcmlnaHQ6IMAASGNhbm5vdCBhY2Nlc3MgYSBUaHJlYWQgTG9jYWwgU3RvcmFnZSB2YWx1ZSBkdXJpbmcgb3IgYWZ0ZXIgZGVzdHJ1Y3Rpb246IMAAwAI6IMAAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9jb3JlL3NyYy9udW0vaW1wL2ZsdDJkZWMvc3RyYXRlZ3kvZ3Jpc3UucnMAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9hbGxvYy9zcmMvZm10LnJzAC9ydXN0Yy8yZDgxNDRiNzg4MDU5N2I2ZTZkM2RmZDYzYTlhOWVmYWUzZjUzM2QzL2xpYnJhcnkvY29yZS9zcmMvbnVtL2ltcC9kaXlfZmxvYXQucnMAc3JjL21vdmVzLnJzAC9ydXN0Yy8yZDgxNDRiNzg4MDU5N2I2ZTZkM2RmZDYzYTlhOWVmYWUzZjUzM2QzL2xpYnJhcnkvc3RkL3NyYy9zeXMvdGhyZWFkX2xvY2FsL25vX3RocmVhZHMucnMAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9zdGQvc3JjL3N5cy9zeW5jL3J3bG9jay9ub190aHJlYWRzLnJzAHNyYy9haXIucnMAc3JjL2Z1c2lvbi5ycwAvcnVzdGMvMmQ4MTQ0Yjc4ODA1OTdiNmU2ZDNkZmQ2M2E5YTllZmFlM2Y1MzNkMy9saWJyYXJ5L2NvcmUvc3JjL251bS9pbXAvZmx0MmRlYy9zdHJhdGVneS9kcmFnb24ucnMAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9jb3JlL3NyYy9udW0vaW1wL2JpZ251bS5ycwBzcmMvc2ltLnJzAC9ydXN0Yy8yZDgxNDRiNzg4MDU5N2I2ZTZkM2RmZDYzYTlhOWVmYWUzZjUzM2QzL2xpYnJhcnkvc3RkL3NyYy90aHJlYWQvbG9jYWwucnMAc3JjL2FpLnJzAHNyYy9pbnZlcnNlLnJzAC9ydXN0Yy8yZDgxNDRiNzg4MDU5N2I2ZTZkM2RmZDYzYTlhOWVmYWUzZjUzM2QzL2xpYnJhcnkvYWxsb2Mvc3JjL3Jhd192ZWMvbW9kLnJzAC9ydXN0Yy8yZDgxNDRiNzg4MDU5N2I2ZTZkM2RmZDYzYTlhOWVmYWUzZjUzM2QzL2xpYnJhcnkvY29yZS9zcmMvbnVtL2ltcC9mbHQyZGVjL21vZC5ycwAvcnVzdC9kZXBzL2RsbWFsbG9jLTAuMi4xMy9zcmMvZGxtYWxsb2MucnMAc3JjL2xpYi5ycwBzcmMvdWx0cmEucnMAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9jb3JlL3NyYy9udW0vZjMyLnJzAACWBBAATwAAAKwBAAAZAAAAQXR0ZW1wdGVkIHRvIGluaXRpYWxpemUgdGhyZWFkLWxvY2FsIHdoaWxlIGl0IGlzIGJlaW5nIGRyb3BwZWQAAP4CEABeAAAAawAAAA0AAAB7fQAA0wUQAAoAAABbAAAAGQAAANMFEAAKAAAAMwAAABgAAADTBRAACgAAAKsAAAAZAAAA0wUQAAoAAAC6AAAAGQAAANMFEAAKAAAAaAAAABUAAADTBRAACgAAAJwAAAAZAAAA0wUQAAoAAAB7AAAAGQAAANMFEAAKAAAASQAAABkAAADTBRAACgAAAI0AAAAZAAAA0wUQAAoAAACPAAAALwAAANMFEAAKAAAAKgAAABkAAACLBBAACgAAAKkFAABAAAAABQAAAOsFEABLAAAAHQYAAAkAAAAKAAAAGgAAACwAAAA6AAAARgAAAE4AAABVAAAAWgAAAF4AAADmBBAACQAAAIwAAAAYAAAAFgATABAADgAMAAoACQAIAAcAAADmBBAACQAAALIAAABfAAAAFgAAACAAAAAsAAAANgAAAD4AAABGAAAATAAAAFIAAABWAAAAAAAAAAEAAAACAAAAAwAAAAUAAAAHAAAACQAAAAsAAAANAAAA5gQQAAkAAADTAAAAGAAAAAUAAAAOAAAAGgAAACYAAAAyAAAAPAAAAEQAAABMAAAAUgAAAOYEEAAJAAAA7QAAABQAAAAMAAAAGAAAACgAAAA2AAAAQgAAAEwAAABUAAAAWgAAAF4AAADmBBAACQAAAAYBAAAUAAAA5gQQAAkAAAB/AAAAOAAAACIAAAAaAAAAEwAAAA8AAAAMAAAACQAAAAcAAAAGAAAABQAAAOYEEAAJAAAATQEAABUAAAB3aG9vc2hfaGVhdnl3aG9vc2hfbGlnaHR0aHVkc3BlY2lhbF9jYXN0iwQQAAoAAACsAQAAEQAAAHJvdW5kX2JlbGxGSUdIVCFmaWdodF9zdGFydHRlY2gAiwQQAAoAAAAMBQAAGwAAAEZJTkFMIFJPVU5EcHJvamVjdGlsZXN1cGVyX2ZsYXNoVElNRSBPVkVSIC0gQ1BVVElNRSBPVkVSIC0gUDFrb0suTy4hUEVSRkVDVCBLLk8uIURPVUJMRSBLLk8uIVJPVU5EIDF3YXJwZHJpbGwAAAAAAIA/AACAPwAAgL8MABYAIAB0aHJvd2hpdF9oZWF2eYsEEAAKAAAAHQYAACsAAACLBBAACgAAACMGAAAuAAAAiwQQAAoAAAApBgAAJQAAAGNsYXNoREVGRUFUZGVmZWF0dmljdG9yeYsEEAAKAAAAgQYAABoAAACLBBAACgAAANIFAAAgAAAAiwQQAAoAAADWBQAAGwAAAIsEEAAKAAAABAYAAC8AAABidXJzdAAAAIsEEAAKAAAAxQUAAC4AAACLBBAACgAAAKIFAAAwAAAAiwQQAAoAAACiBQAARgAAAIsEEAAKAAAAsQUAACkAAACLBBAACgAAADgGAAAhAAAAiwQQAAoAAAA6BgAAFAAAAIsEEAAKAAAAdAYAAB0AAABwYXJyeV9zdGFuY2VkYXNoanVtcIsEEAAKAAAALQcAAB8AAABhcm1vcmhpdF9saWdodGhpdF9zdXBlcmNvdW50ZXJibG9ja3BhcnJ5iwQQAAoAAACQBgAAFgAAAGxhbmQBAAAAAgAAAAMAAAB9AAAAheuRP9ACAACMAAAA9iicP9ACAACYAAAACtejP1gCAABrYWlyb2JyYW12ZXNwZXJjb3Jhc29saXN1bWJyYXJ1bWJvbml2YXRhbWJvb3JpZWxuYWRpcnphcmVrbWlyZWxhYm9sZG9hbGJhcmV2ZXNicnVtYWFzY3VhAAECAwQFBgcICQoLDA0ODxARAADeBRAADAAAAI0AAABCAAAA3gUQAAwAAACeAAAAIwAAAN4FEAAMAAAAqgAAAE8AAABpZGxld2Fsa2Nyb3VjaGxpZ2h0aGVhdnlzcGVjaWFsc3VwZXJoaXRzdHVua25vY2tkb3dubG93c3dlZXBhaXJfbGlnaHRhaXJfaGVhdnlza2lsbHRocm93bmdldHVwc3RhZ2dlcnBvd2VydWx0cmFhaXJfcG93ZXJmZXJhbGZlcmFsX3NraWxsZmVyYWxfc3VwZXJmdXNlZMYDEAANAAAAuQIAAB8AAADGAxAADQAAADMCAAAnAAAAaW50cm9maWdodHJvdW5kX2VuZG1hdGNoX2VuZHtmcmFtZW1vZGVzdGFnZXBoYXNlcGhhc2VUaW1lcnJvdW5kdGltZXJTZWNoaXRzdG9wc2xvd21vc2hha2VzdXBlckZyZWV6ZXN1cGVyT3duZXJiYW5uZXJ3aW5uZXJzY29yZWZpZ2h0ZXJzW10scHJvamVjdGlsZXNzcGFya3NldmVudHNdfSxraW5keHlsaWZlbWF4TGlmZX1vd25lcnZ4dnl3aGFnZWRlbGF5c2Vjb25kZmFjaW5naHBtYXhIcG1ldGVyc3Bpcml0cG93ZXJUaW1lcnBvd2VyVG90YWxpbnZlcnNldHVybmluZ2Z1c2luZ3RvdWNodmVub21hY3Rpb25hY3Rpb25GcmFtZWFjdGlvblRvdGFsY29tYm9IaXRzY29tYm9EbWdjb21ib1RpbWVybGFzdEhpdERtZ3dpbnNmbGFzaGludnVsbmRvd25zdHVudGhyb3dEaXJub3Rlbm90ZVRpbWVycG93ZXJfZG93bnBvd2VyX3Vwc2t5X3BhZ29kYW1vbHRlbl9hbnZpbGN5YmVyX3Jvb2Z0b3Bjb3JhbF9oYXJib3JhbWJlcl9vYnNlcnZhdG9yeWNsb2Nrd29ya19zYW5jdHVtcm9vdF92aWxsYWdlZnJvemVuX2NhcmlsbG9uc3Rvcm1fZmVzdGl2YWxtaXJyb3JfcGFsYWNlZWRnZV9vZl9uaWdodG1vb25saXRfc2F2YW5uYXBhcGVyX2dhcmRlbmVsZGVyX2ZvcmVzdGNyb3duX29mX25vb25vdmVydHVybmVkX2xha2Vmb2dfbW9vcmRyYWdvbnNfY3JhZGxlAAAA8AQQAA4AAAB2AgAALgAAALsDEAAKAAAAPAAAAB4=");
  base64DecodeToExistingUint8Array(bufferView, 1052506, "wEAAAJRCAADQQTMzs0AAAAAACAANABcADwABAAABAAAAAPECEAAMAAAAkgEAAA0AAADxAhAADAAAAJQBAAARAAAA3gUQAAwAAABVAAAADQAAAPAEEAAOAAAANAEAABYAAADwBBAADgAAAPoAAAARAAAABgAAAAwAAAAEAAAABwAAAAgAAAAJAAAAb3Blbi1jbGFzaC1ydXN0IDYuMC4wAAAAAQ==");
  base64DecodeToExistingUint8Array(bufferView, 1052684, "AQAAAAE=");
  base64DecodeToExistingUint8Array(bufferView, 1052704, "AQAAAAEAAAABAAAAAQAAAAABAgMEBQYHAQgECgIDCQoAAQIHBQgHAAIIBQYBCQMGBAkGB2AEAABCBAAAJAQAAAsEAAD8AwAAEAQAAN4DAACmBAAA6AMAABoEAAD8AwAATAQAAAYEAAAaBAAAOAQAACQEAAC2AwAATAQAAJqZmUDNzGxAZmamQM3MjECamYlAMzOTQGZmlkAAAKBAAACAQM3MjEAAAIBAZmaWQDMzk0DNzGxAAACQQGZmlkAzM4NAmpmJQJqZWcFmZkbBMzNjwTMzU8EAAFDBmplZwQAAYMHNzFzBmplJwWZmVsHNzEzBZmZWwc3MXMFmZkbBmplZwc3MXMHNzEzBAABQwc3MHEGamflAAAAwQTMzE0HNzAxBMzMjQQAAIEGamSlBZmYGQZqZGUHNzAxBzcwcQc3MHEEAAABBAAAgQWZmJkEAABBBMzMTQTwAAAA7AAAAOAAAADYAAAAyAAAAOgAAADIAAAA6AAAAOAAAADYAAAA5AAAAOgAAADYAAAA5AAAAOAAAADgAAAA2AAAAOgAAAAAAeEIAAGBCAABkQgAAhEIAAFhCAAB4QgAAWEIAAIBCAABoQgAAgEIAAHRCAAB8QgAAfEIAAHhCAAB8QgAAeEIAAIBCAAB0QngAAAB2AAAAcwAAAHAAAABsAAAAdgAAAGoAAAB8AAAAdAAAAG4AAABxAAAAeAAAAG4AAAB0AAAAcgAAAHMAAABmAAAAdgAAAAAAmEIAAI5CAACOQgAArEIAAIhCAACSQgAAjEIAAKRCAACUQgAAnEIAAJhCAACeQgAApEIAAJxCAACeQgAAnEIAAKxCAACaQowAAACRAAAAXgAAAH0AAABeAAAAbgAAAEgAAACQAAAAXAAAAFoAAACGAAAAjAAAAFgAAACYAAAAWAAAAFwAAAA+AAAAjAAAAAAApEIAAKhCAABIQgAApEIAAEhCAABwQgAASEIAAKBCAABIQgAASEIAAKhCAACgQgAASEIAAHhCAABIQgAASEIAAEhCAACkQgAAAQABAQEAAQEAAAEAAQEBAAAAmpnZQGZmpkAAAAAAzczsQAAAAAAAAGBAAAAAADMz80A=");
  base64DecodeToExistingUint8Array(bufferView, 1053538, "wEAAAOBAAAAAAM3MrEA=");
  base64DecodeToExistingUint8Array(bufferView, 1053564, "mpnZQOYAAAAOAQAA4QAAAPAAAAD1AAAABAEAAOsAAAD1AAAA/wAAAPoAAAAJAQAA+gAAAPAAAAAJAQAA/wAAAP8AAADrAAAABgEAAAAAAAEBAAAAAAEAAAAAAQABAAAACgAAAAwAAAANAAAADAAAABEAAAARAAAADAAAAA8AAAAOAAAADQAAAA0AAAAPAAAADAAAAAwAAAANAAAADwAAAAgAAAAOAAAAQA4QAEoOEABWDhAAYw4QAG8OEACADhAAkQ4QAJ0OEACsDhAAug4QAMcOEADUDhAA4w4QAO8OEAD7DhAACA8QABcPEAAfDxAABQAAAAQAAAAGAAAABAAAAAUAAAAFAAAABQAAAAQAAAAFAAAABQAAAAUAAAAFAAAABgAAAAUAAAAEAAAABQAAAAUAAAAFAAAAVAsQAFkLEABdCxAAYwsQAGcLEABsCxAAcQsQAHYLEAB6CxAAfwsQAIQLEACJCxAAjgsQAJQLEACZCxAAnQsQAKILEACnCxAABAAAAAQAAAAGAAAABAAAAAQAAAAFAAAABQAAAAUAAAAFAAAABwAAAAUAAAAHAAAACQAAAAcAAAAGAAAAAwAAAAUAAAAJAAAACQAAAAUAAAAFAAAABgAAAAUAAAAHAAAABQAAAAUAAAAJAAAABQAAAAsAAAALAAAABQAAAPALEAD0CxAA+AsQANQKEADQChAABgsQAAsLEAD+CxAAAwwQAAgMEAAPDBAAFAwQABsMEAAFChAA/wkQACQMEAAnDBAALAwQADUMEAA+DBAAtgkQAEMMEABJDBAATgwQAFUMEABaDBAAXwwQAGgMEABtDBAAeAwQAIMMEAAFAAAABQAAAAkAAAAJAAAAqAwQAK0MEACyDBAAuwwQAAYDBQYHBgMBBwEEAgEGBQIEAQUHAgEBAgQFAwIDBAYDAQYBB28AAABiAAAAYQAAAGkAAABkAAAAawAAAGQAAABhAAAAbAAAAG4AAABfAAAAaQAAAGsAAABmAAAAawAAAHIAAABmAAAAbgAAAGIAAABnAAAAbgAAAHEAAABkAAAAawAAAHIAAABfAAAAawAAAHIAAABgAAAAawAAAHIAAABmAAAAZwAAAHIAAAByAAAAZQAAAD4AAAA6AAAALAAAADAAAAAaAAAALgAAADAAAAA6AAAAMAAAACYAAAA2AAAAPAAAACwAAAA6AAAAKgAAADIAAAAoAAAAOg==");
  base64DecodeToExistingUint8Array(bufferView, 1054488, "IgAAAAAAAAA0AAAAJAAAACIAAAAAAAAAIgAAACo=");
  base64DecodeToExistingUint8Array(bufferView, 1054528, "JgAAAAAAAAAoAAAAIAAAACoAAAAAAAAAFgAAAAoAAAASAAAADgAAAAoAAAAOAAAAFAAAABQAAAAKAAAADgAAAAoAAAASAAAADgAAAAkAAAAQAAAAEAAAAAoAAAAOAAAADgAAABoAAAAKAAAACgAAAAgAAAAQAAAADAAAAAoAAAAUAAAACgAAABQAAAAQAAAACAAAABgAAAAKAAAADAAAAAoAAAASAAAABQADAAQAAwADAAMABQAFAAMAAwAEAAUABQADAAMABQADAAQACgAKAAkACgAKAAoACAAJAAoACgAKAAkACQAKAAoACQAKAAoABgAJAAcACQAJAAkABgAGAAkACQAIAAYABgAJAAkABgAJAAgAJgAoACQAJgAiACIALgAmACoAIAAmACwAIgAoACYAJgAmACYA6gEAAKkBAADMAQAAvQEAAMwBAACfAQAAzAEAAMwBAACfAQAAvQEAAMwBAADMAQAAvQEAAKkBAADMAQAAnwEAAMwBAACpAQAAAAAAAAMAAAABAAAABgAAAAUAAAABAAAAAwAAAAEAAAAFAAAAAAAAAAIAAgAGAAAAAQAAAAIAAwAEAAMAAQAAAAAAAAADAAAABwAAAAEAAAADAAAABAADAAIAAgADAAAAAAAAAAYAAAAGAAAAAQAAAAEAAAAEAAMABwAAAAAAAAADAAAABgAAAAEAAAADAAAAAQYAAAMAAAACAAcAAQUAAAQABAAEAAUAAAAFAAMAAAAEAAQAAgAHAAAABAACAAYAAQYAAAQABAAAAAUAAwAAAAEFAAAEAAUAAgADAAQAAwADAAAAAgACAAcAAAAGAAAAAgADAAUAAAAHAAAABAADAAMAAAAFAAAABgAAAAEAAAAFAAAAAwAAAAEAAAAEAAIAAgACAAYAAAAAAAAABQAAAAEAAAAAAAAABwAAAAQAAwAFAAAAAwAAAAcAAAADAAAAAQAAAAUAAAAFAAAAAgADAAQAAwAGAAAAAAAEAAQABAAAAAUAAwAAAAIABgABBgAAAgAGAAAABAABBgAAAwAAAAQABQAAAAUABAAEAAMAAAACAAcAAQUAAAQABQACAAYADAAAAAwAAAAEAAAADQAAAA4AAAAPAAAAAAAAAAgAAAAEAAAAEAAAABEAAAASAAAAEwAAABQAAAAQAAAABAAAABUAAAAWAAAAFwAAABgAAABc9ulf3AL2ufHBcGzyYcEkSv4MNHFP91/fOOR5Jf4cdGFzc2VydGlvbiBmYWlsZWQ6IHBzaXplID49IHNpemUgKyBtaW5fb3ZlcmhlYWQAAKgFEAAqAAAAsQQAAAkAAABhc3NlcnRpb24gZmFpbGVkOiBwc2l6ZSA8PSBzaXplICsgbWF4X292ZXJoZWFkAACoBRAAKgAAALcEAAANAAAAcndsb2NrIG92ZXJmbG93ZWQgcmVhZCBsb2Nrc10DEABdAAAAFQAAACwAAAAAAAAACAAAAAQAAAAZAAAAQWNjZXNzRXJyb3IADAAAAAwAAAAEAAAAGgAAAHJ3bG9jayBoYXMgbm90IGJlZW4gbG9ja2VkIGZvciByZWFkaW5nAABdAxAAXQAAAD4AAAAJAAAAY2FwYWNpdHkgb3ZlcmZsb3cAAAD/BBAAUAAAABwAAAAFAAAAGwAAAAwAAAAEAAAAHAAAAB0AAAAe");
  base64DecodeToExistingUint8Array(bufferView, 1055796, "AQAAAB8AAABhIGZvcm1hdHRpbmcgdHJhaXQgaW1wbGVtZW50YXRpb24gcmV0dXJuZWQgYW4gZXJyb3Igd2hlbiB0aGUgdW5kZXJseWluZyBzdHJlYW0gZGlkIG5vdAAAUgIQAEgAAACPAgAADgAAAEVycm9yMDEyMzQ1Njc4OWFiY2RlZgAAAAAAAAAEAAAABAAAACYAAABhc3NlcnRpb24gZmFpbGVkOiBwYXJ0cy5sZW4oKSA+PSA0YXNzZXJ0aW9uIGZhaWxlZDogYnVmLmxlbigpID49IE1BWF9TSUdfRElHSVRTLStOYU5pbmYwMC4wZTAwRTBhc3NlcnRpb24gZmFpbGVkOiBidWYubGVuKCkgPj0gbWF4bGVuAAAAUAUQAFcAAACLAgAADQAAAH0AAACbAhAAVQAAAC4AAAAJAAAAYXNzZXJ0aW9uIGZhaWxlZDogb3RoZXIgPiAwYXNzZXJ0aW9uIGZhaWxlZDogbm9ib3Jyb3cgfQA4BBAAUgAAAIQBAAABAAAAYXNzZXJ0aW9uIGZhaWxlZDogZGlnaXRzIDwgNDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwPT0hPW1hdGNoZXMwMDAxMDIwMzA0MDUwNjA3MDgwOTEwMTExMjEzMTQxNTE2MTcxODE5MjAyMTIyMjMyNDI1MjYyNzI4MjkzMDMxMzIzMzM0MzUzNjM3MzgzOTQwNDE0MjQzNDQ0NTQ2NDc0ODQ5NTA1MTUyNTM1NDU1NTY1NzU4NTk2MDYxNjI2MzY0NjU2NjY3Njg2OTcwNzE3MjczNzQ3NTc2Nzc3ODc5ODA4MTgyODM4NDg1ODY4Nzg4ODk5MDkxOTI5Mzk0OTU5Njk3OTg5OS5hdHRlbXB0IHRvIGRpdmlkZSBieSB6ZXJvYXR0ZW1wdCB0byBjYWxjdWxhdGUgdGhlIHJlbWFpbmRlciB3aXRoIGEgZGl2aXNvciBvZiB6ZXJvYXNzZXJ0aW9uIGZhaWxlZDogIWJ1Zi5pc19lbXB0eSgpUAUQAFcAAAC3AAAABQAAAGFzc2VydGlvbiBmYWlsZWQ6IGJ1ZlswXSA+IGInMCcAUAUQAFcAAAC4AAAABQAAAFAFEABXAAAAuQAAAAUAAABQBRAAVwAAAAkBAAAFAAAAUAUQAFcAAAAKAQAABQAAAGVFZS1FLQAAAAAAAN9FGj0DzxrmwfvM/gAAAADKxprHF/5wq9z71P4AAAAAT9y8vvyxd//2+9z+AAAAAAzWa0HvkVa+Efzk/gAAAAA8/H+QrR/QjSz87P4AAAAAg5pVMShcUdNG/PT+AAAAALXJpq2PrHGdYfz8/gAAAADLi+4jdyKc6nv8BP8AAAAAbVN4QJFJzK6W/Az/AAAAAFfOtl15EjyCsfwU/wAAAAA3VvtNNpQQwsv8HP8AAAAAT5hIOG/qlpDm/CT/AAAAAMc6giXLhXTXAP0s/wAAAAD0l7+Xzc+GoBv9NP8AAAAA5awqF5gKNO81/Tz/AAAAAI6yNSr7ZziyUP1E/wAAAAA7P8bS39TIhGv9TP8AAAAAus3TGidE3cWF/VT/AAAAAJbJJbvOn2uToP1c/wAAAACEpWJ9JGys27r9ZP8AAAAA9tpfDVhmq6PV/Wz/AAAAACbxw96T+OLz7/10/wAAAAC4gP+qqK21tQr+fP8AAAAAi0p8bAVfYocl/oT/AAAAAFMwwTRg/7zJP/6M/wAAAABVJrqRjIVOllr+lP8AAAAAvX4pcCR3+d90/pz/AAAAAI+45bifvd+mj/6k/wAAAACUfXSIz1+p+Kn+rP8AAAAAz5uoj5NwRLnE/rT/AAAAAGsVD7/48AiK3/68/wAAAAC2MTFlVSWwzfn+xP8AAAAArH970MbiP5kU/8z/AAAAAAY7KyrEEFzkLv/U/wAAAADTknNpmSQkqkn/3P8AAAAADsoAg/K1h/1j/+T/AAAAAOsaEZJkCOW8fv/s/wAAAADMiFBvCcy8jJn/9P8AAAAALGUZ4lgXt9Gz//z/");
  base64DecodeToExistingUint8Array(bufferView, 1057366, "QJzO/wQ=");
  base64DecodeToExistingUint8Array(bufferView, 1057380, "EKXU6Oj/DAAAAAAAAABirMXreK0DABQAAAAAAIQJlPh4OT+BHgAcAAAAAACzFQfJe86XwDgAJAAAAAAAcFzqe84yfo9TACwAAAAAAGiA6aukONLVbQA0AAAAAABFIpoXJidPn4gAPAAAAAAAJ/vE1DGiY+2iAEQAAAAAAKityIw4Zd6wvQBMAAAAAADbZasajgjHg9gAVAAAAAAAmh1xQvkdXcTyAFwAAAAAAFjnG6YsaU2SDQFkAAAAAADqjXAaZO4B2icBbAAAAAAASnfvmpmjbaJCAXQAAAAAAIVrfbR7eAnyXAF8AAAAAAB3GN15oeRUtHcBhAAAAAAAwsWbW5KGW4aSAYwAAAAAAD1dlsjFUzXIrAGUAAAAAACzoJf6XLQqlccBnAAAAAAA41+gmb2fRt7hAaQAAAAAACWMOds0wpul/AGsAAAAAABcn5ijcprG9hYCtAAAAAAAzr7pVFO/3LcxArwAAAAAAOJBIvIX8/yITALEAAAAAACleFzTm84gzGYCzAAAAAAA31Mhe/NaFpiBAtQAAAAAADowH5fctaDimwLcAAAAAACWs+NcU9HZqLYC5AAAAAAAPESnpNl8m/vQAuwAAAAAABBEpKdMTHa76wL0AAAAAAAanEC2746riwYD/AAAAAAALIRXphDvH9AgAwQBAAAAACkxkenlpBCbOwMMAQAAAACdDJyh+5sQ51UDFAEAAAAAKfQ7YtkgKKxwAxwBAAAAAIXPp3peS0SAiwMkAQAAAAAt3awDQOQhv6UDLAEAAAAAj/9EXi+cZ47AAzQBAAAAAEG4jJydFzPU2gM8AQAAAACpG+O0ktsZnvUDRAEAAAAA2Xffum6/lusPBEwBAAAAAGFzc2VydGlvbiBmYWlsZWQ6IGQubWFudCA+IDDvARAAYgAAAN4BAAAFAAAAYXNzZXJ0aW9uIGZhaWxlZDogZC5tYW50IDwgKDEgPDwgNjEp7wEQAGIAAADfAQAABQAAAO8BEABiAAAA4AEAAAUAAADvARAAYgAAAH8AAAAVAAAA7wEQAGIAAAA1AgAAEQAAAO8BEABiAAAAOAIAAAkAAADvARAAYgAAAG4CAAAJAAAA7wEQAGIAAACrAAAABQAAAGFzc2VydGlvbiBmYWlsZWQ6IGQubWludXMgPiAwAAAA7wEQAGIAAACsAAAABQAAAGFzc2VydGlvbiBmYWlsZWQ6IGQucGx1cyA+IDDvARAAYgAAAK0AAAAFAAAA7wEQAGIAAACwAAAABQAAAGFzc2VydGlvbiBmYWlsZWQ6IGQubWFudCArIGQucGx1cyA8ICgxIDw8IDYxKQAAAO8BEABiAAAAsQAAAAUAAADvARAAYgAAAAwBAAARAAAA7wEQAGIAAAAPAQAACQAAAO8BEABiAAAAQgEAAAkAAABhc3NlcnRpb24gZmFpbGVkOiBkLm1hbnQuY2hlY2tlZF9zdWIoZC5taW51cykuaXNfc29tZSgpAO8BEABiAAAArwAAAAUAAABhc3NlcnRpb24gZmFpbGVkOiBkLm1hbnQuY2hlY2tlZF9hZGQoZC5wbHVzKS5pc19zb21lKCkAAO8BEABiAAAArgAAAAUAAADUAxAAYwAAAA0BAAAFAAAA1AMQAGMAAAAOAQAABQAAANQDEABjAAAADwEAAAUAAADUAxAAYwAAAHQBAAAkAAAA1AMQAGMAAAB5AQAALwAAANQDEABjAAAAhgEAABIAAADUAxAAYwAAAGgBAAANAAAA1AMQAGMAAABOAQAAIgAAANQDEABjAAAAEQEAAAUAAADUAxAAYwAAABABAAAFAAAA1AMQAGMAAAB4AAAABQAAANQDEABjAAAAeQAAAAUAAADUAxAAYwAAAHoAAAAFAAAA1AMQAGMAAAB9AAAABQAAANQDEABjAAAAxAAAAAkAAADUAxAAYwAAAP0AAAANAAAA1AMQAGMAAAAEAQAAEgAAANQDEABjAAAAfAAAAAUAAADUAxAAYwAAAHsAAAAFAAAAAQAAAAoAAABkAAAA6AMAABAnAACghgEAQEIPAICWmAAA4fUFAMqaO8Fv8oYjAAAAge+shVtBbS3uBAAAAR9qv2TtOG7tl6fa9Pk/6QNPGAABPpUuCZnfA/04FQ8v5HQj7PXP0wjcBMTasM28GX8zpgMmH+lOAgAAAXwumFuH075yn9nYhy8VEsZQ3mtwbkrPD9iV1W5xsiawZsatJDYVHVrTQjwOVP9jwHNVzBfv+WXyKLxV98fcgNztbvTO79xf91MFAO8BEABiAAAA8QIAACYAAADvARAAYgAAAOUCAAAmAAAA7wEQAGIAAADOAgAAJgAAADB4MDEyMzQ1Njc4OUFCQ0RFRlJlZkNlbGwgYWxyZWFkeSBtdXRhYmx5IGJvcnJvd2VkUmVmQ2VsbCBhbHJlYWR5IGJvcnJvd2VkAAAdHhAAHx4QACEeEAACAAAAAgAAAAcAAAADAAAABAAAAAQAAAAGAAAAg/miAERObgD8KRUA0VcnAN009QBi28AAPJmVAEGQQwBjUf4Au96rALdhxQA6biQA0k1CAEkG4AAJ6i4AHJLRAOsd/gApsRwA6D6nAPU1ggBEuy4AnOmEALQmcABBfl8A1pE5AFODOQCc9DkAi1+EACj5vQD4HzsA3v+XAA+YBQARL+8AClqLAG0fbQDPfjYACcsnAEZPtwCeZj8ALepfALondQDl68cAPXvxAPc5BwCSUooA+2vqAB+xXwAIXY0AMANWAHv8RgDwq2sAILzPADb0mgDjqR0AXmGRAAgb5gCFmWUAoBRfAI1AaACA2P8AJ3NNAAYGMQDKVhUAyahzAHviYABrjMAAAAAAAAAAAED7Ifk/AAAAAC1EdD4AAACAmEb4PAAAAGBRzHg7AAAAgIMb8DkAAABAICV6OAAAAIAiguM2AAAAAB3zaTU=");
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
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0;
  $4_1 = global$0 - 16 | 0;
  global$0 = $4_1;
  block19 : {
   $6_1 = $79(1536, 1);
   if ($6_1) {
    HEAP32[$4_1 + 12 >> 2] = 0;
    HEAP32[$4_1 + 8 >> 2] = $6_1;
    HEAP32[$4_1 + 4 >> 2] = 1536;
    $2_1 = $4_1 + 4 | 0;
    $56($2_1, 1051844, 1);
    $6_1 = $1_1;
    $57($2_1, 1051845, 5, HEAP32[$1_1 + 340 >> 2], 0);
    $57($2_1, 1051850, 4, HEAPU8[$1_1 + 359 | 0], 0);
    $1_1 = HEAPU8[$1_1 + 361 | 0] << 2;
    $58($2_1, 1051854, 5, HEAP32[$1_1 + 1053732 >> 2], HEAP32[$1_1 + 1053660 >> 2]);
    $1_1 = HEAPU8[$6_1 + 360 | 0] << 2;
    $58($2_1, 1051859, 5, HEAP32[$1_1 + 1054212 >> 2], HEAP32[$1_1 + 1054196 >> 2]);
    $57($2_1, 1051864, 10, HEAPU16[$6_1 + 352 >> 1], 0);
    $57($2_1, 1051874, 5, HEAPU8[$6_1 + 365 | 0], 0);
    $57($2_1, 1051879, 8, (HEAP32[$6_1 + 336 >> 2] + 59 >>> 0) / 60 | 0, 0);
    $57($2_1, 1051887, 7, HEAPU8[$6_1 + 366 | 0], 0);
    $57($2_1, 1051894, 6, HEAPU8[$6_1 + 367 | 0], 0);
    $57($2_1, 1051900, 5, HEAPU8[$6_1 + 368 | 0], 0);
    $57($2_1, 1051905, 11, HEAPU8[$6_1 + 369 | 0], 0);
    $57($2_1, 1051916, 10, HEAPU8[$6_1 + 370 | 0], 0);
    $58($2_1, 1051926, 6, HEAP32[$6_1 + 28 >> 2], HEAP32[$6_1 + 32 >> 2]);
    $1_1 = HEAP8[$6_1 + 371 | 0];
    $57($2_1, 1051932, 6, $1_1, $1_1 >> 31);
    $57($2_1, 1051938, 5, HEAP32[$6_1 + 344 >> 2], 0);
    $54($2_1, 1051943, 8);
    $56($2_1, 1051951, 1);
    $9_1 = -216;
    while (1) {
     if (($9_1 | 0) != -216) {
      $56($4_1 + 4 | 0, 1051979, 1)
     }
     $3_1 = $6_1 + $9_1 | 0;
     $11_1 = $3_1 + 336 | 0;
     $1_1 = $4_1 + 4 | 0;
     $56($1_1, 1051844, 1);
     $8_1 = HEAPU8[$3_1 + 432 | 0];
     $2_1 = $8_1 << 2;
     $58($1_1, 1051980, 4, HEAP32[$2_1 + 1053876 >> 2], HEAP32[$2_1 + 1053804 >> 2]);
     $55($1_1, 1051984, 1, HEAPF32[$3_1 + 344 >> 2]);
     $55($1_1, 1051985, 1, HEAPF32[$3_1 + 348 >> 2]);
     $55($1_1, 1052003, 2, HEAPF32[$3_1 + 352 >> 2]);
     $55($1_1, 1052005, 2, HEAPF32[$3_1 + 356 >> 2]);
     $2_1 = HEAP8[$3_1 + 416 | 0];
     $57($1_1, 1052023, 6, $2_1, $2_1 >> 31);
     $2_1 = HEAP32[$3_1 + 360 >> 2];
     $57($1_1, 1052029, 2, $2_1, $2_1 >> 31);
     $2_1 = HEAP32[$3_1 + 364 >> 2];
     $57($1_1, 1052031, 5, $2_1, $2_1 >> 31);
     $2_1 = HEAP32[$3_1 + 368 >> 2];
     $57($1_1, 1052036, 5, $2_1, $2_1 >> 31);
     $2_1 = HEAP32[$3_1 + 372 >> 2] / 10 | 0;
     $57($1_1, 1052041, 6, $2_1, $2_1 >> 31);
     $7_1 = HEAPU8[$3_1 + 417 | 0];
     $57($1_1, 1051733, 5, $7_1, 0);
     $57($1_1, 1052047, 10, HEAPU16[$3_1 + 396 >> 1], 0);
     $5_1 = $1_1;
     $2_1 = $1_1;
     $1_1 = $7_1 - 1 | 0;
     if ($1_1 >>> 0 <= 2) {
      $1_1 = HEAPU16[Math_imul($1_1, 12) + 1051448 >> 1] + (HEAPU8[$3_1 + 435 | 0] ? 180 : 0) & 65535
     } else {
      $1_1 = 0
     }
     $57($2_1, 1052057, 10, $1_1, 0);
     $57($5_1, 1052067, 7, HEAPU8[$3_1 + 433 | 0], 0);
     $57($5_1, 1052074, 7, HEAPU8[$3_1 + 434 | 0], 0);
     $2_1 = 1;
     $57($5_1, 1051779, 5, ($7_1 ? HEAPU8[$3_1 + 435 | 0] : 0) & 1, 0);
     $57($5_1, 1052081, 6, HEAPU8[$3_1 + 436 | 0], 0);
     $1_1 = 0;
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
                 $10_1 = HEAPU8[$3_1 + 431 | 0];
                 switch ($10_1 - 27 | 0) {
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
                $30($7_1 + 8 | 0, $8_1);
                $1_1 = 1;
                block11 : {
                 $8_1 = HEAP32[$7_1 + 8 >> 2];
                 switch (($8_1 & 255) - 1 | 0) {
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
                $1_1 = $8_1 & 256 ? 9 : 10;
                break block3;
               }
               $30($7_1 + 8 | 0, $8_1);
               $1_1 = 1;
               $8_1 = HEAPU16[$7_1 + 12 >> 1] | HEAPU16[$7_1 + 14 >> 1] << 16;
               switch (($8_1 & 255) - 1 | 0) {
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
              $1_1 = 2;
              break block3;
             }
             $1_1 = 3;
             break block3;
            }
            $1_1 = 4;
            break block3;
           }
           $1_1 = 5;
           break block3;
          }
          $1_1 = 6;
          break block3;
         }
         $1_1 = 7;
         break block3;
        }
        $1_1 = 8;
        break block3;
       }
       $1_1 = $8_1 & 256 ? 9 : 10;
       break block3;
      }
      $12($7_1 + 8 | 0, $8_1);
      $1_1 = HEAPU8[$7_1 + 8 | 0] + 11 | 0;
     }
     global$0 = $7_1 + 16 | 0;
     $7_1 = $1_1;
     $1_1 = 0;
     $8_1 = global$0 - 16 | 0;
     global$0 = $8_1;
     block13 : {
      if (HEAPU8[$11_1 + 95 | 0] != 30) {
       break block13
      }
      $26($8_1 + 4 | 0, $11_1);
      $12_1 = HEAPU16[$8_1 + 4 >> 1] == 65535 ? 255 : HEAPU16[$8_1 + 12 >> 1] | HEAPU16[$8_1 + 14 >> 1] << 16;
      if (($12_1 & 255) == 255) {
       break block13
      }
      $1_1 = $12_1 + 15 | 0;
     }
     global$0 = $8_1 + 16 | 0;
     $1_1 = $1_1 & 255;
     $7_1 = $7_1 & 255;
     $57($5_1, 1051752, 5, $1_1 >>> 0 > $7_1 >>> 0 ? $1_1 : $7_1, 0);
     $57($5_1, 1052087, 5, $43($11_1, $10_1) & 255, 0);
     $1_1 = HEAP32[$3_1 + 376 >> 2];
     $57($5_1, 1052092, 5, $1_1, $1_1 >> 31);
     $1_1 = $10_1 << 2;
     $58($5_1, 1052097, 6, HEAP32[$1_1 + 1054072 >> 2], HEAP32[$1_1 + 1053948 >> 2]);
     $57($5_1, 1052103, 11, HEAPU16[$3_1 + 398 >> 1], 0);
     $57($5_1, 1052114, 11, HEAPU16[$3_1 + 400 >> 1], 0);
     $57($5_1, 1052125, 9, HEAPU16[$3_1 + 412 >> 1], 0);
     $1_1 = HEAP32[$3_1 + 384 >> 2];
     $57($5_1, 1052134, 8, $1_1, $1_1 >> 31);
     $57($5_1, 1052142, 10, HEAPU16[$3_1 + 414 >> 1], 0);
     $1_1 = HEAP32[$3_1 + 388 >> 2];
     $57($5_1, 1052152, 10, $1_1, $1_1 >> 31);
     $57($5_1, 1052162, 4, HEAPU8[$3_1 + 423 | 0], 0);
     $57($5_1, 1052166, 5, HEAPU8[$3_1 + 424 | 0], 0);
     $57($5_1, 1052171, 6, HEAPU16[$3_1 + 404 >> 1], 0);
     $57($5_1, 1051368, 5, HEAPU8[$3_1 + 421 | 0], 0);
     block14 : {
      block16 : {
       switch ($10_1 - 2 | 0) {
       default:
        if ($10_1 - 15 >>> 0 < 2) {
         break block14
        }
       case 1:
       case 2:
        $2_1 = 0;
        break block14;
       case 0:
        break block14;
       case 3:
        break block16;
       };
      }
      $2_1 = HEAPU8[$3_1 + 443 | 0];
     }
     $1_1 = $4_1 + 4 | 0;
     $57($1_1, 1051684, 3, $2_1, 0);
     $57($1_1, 1052177, 4, HEAPU8[$3_1 + 442 | 0], 0);
     $57($1_1, 1052181, 4, HEAPU16[$3_1 + 402 >> 1], 0);
     $2_1 = HEAP8[$3_1 + 422 | 0];
     $57($1_1, 1052185, 8, $2_1, $2_1 >> 31);
     $5_1 = HEAPU8[$3_1 + 426 | 0];
     $57($1_1, 1052193, 4, $5_1 ? HEAPU8[$3_1 + 425 | 0] : 0, 0);
     $57($1_1, 1052197, 9, $5_1, 0);
     $1_1 = HEAP32[$4_1 + 12 >> 2];
     block18 : {
      if (!$1_1) {
       break block18
      }
      if (HEAPU8[($1_1 + HEAP32[$4_1 + 8 >> 2] | 0) - 1 | 0] != 44) {
       break block18
      }
      HEAP32[$4_1 + 12 >> 2] = $1_1 - 1;
     }
     $56($4_1 + 4 | 0, 1051997, 1);
     $9_1 = $9_1 + 108 | 0;
     if ($9_1) {
      continue
     }
     break;
    };
    break block19;
   }
   $102(1, 1536);
   wasm2js_trap();
  }
  $1_1 = $4_1 + 4 | 0;
  $56($1_1, 1051952, 2);
  $54($1_1, 1051954, 11);
  $56($1_1, 1051951, 1);
  $1_1 = HEAP32[$6_1 + 8 >> 2];
  if ($1_1) {
   $7_1 = Math_imul($1_1, 40);
   $3_1 = HEAP32[$6_1 + 4 >> 2];
   $5_1 = 0;
   $9_1 = 0;
   while (1) {
    if ($9_1) {
     $56($4_1 + 4 | 0, 1051979, 1)
    }
    $1_1 = $4_1 + 4 | 0;
    $56($1_1, 1051844, 1);
    $2_1 = $3_1 + $5_1 | 0;
    $57($1_1, 1051998, 5, HEAPU8[$2_1 + 34 | 0], 0);
    $57($1_1, 1051980, 4, HEAPU8[$2_1 + 35 | 0], 0);
    $55($1_1, 1051984, 1, HEAPF32[$2_1 >> 2]);
    $55($1_1, 1051985, 1, HEAPF32[$2_1 + 4 >> 2]);
    $55($1_1, 1052003, 2, HEAPF32[$2_1 + 8 >> 2]);
    $55($1_1, 1052005, 2, HEAPF32[$2_1 + 12 >> 2]);
    $55($1_1, 1052007, 1, HEAPF32[$2_1 + 16 >> 2]);
    $55($1_1, 1052008, 1, HEAPF32[$2_1 + 20 >> 2]);
    $57($1_1, 1052009, 3, HEAPU16[$2_1 + 30 >> 1], 0);
    $57($1_1, 1052012, 5, HEAPU16[$2_1 + 32 >> 1], 0);
    $57($1_1, 1051986, 4, HEAPU16[$2_1 + 28 >> 1], 0);
    $57($1_1, 1051663, 5, HEAPU8[$2_1 + 38 | 0], 0);
    $57($1_1, 1052017, 6, HEAPU8[$2_1 + 39 | 0], 0);
    $1_1 = HEAP32[$4_1 + 12 >> 2];
    block20 : {
     if (!$1_1) {
      break block20
     }
     if (HEAPU8[($1_1 + HEAP32[$4_1 + 8 >> 2] | 0) - 1 | 0] != 44) {
      break block20
     }
     HEAP32[$4_1 + 12 >> 2] = $1_1 - 1;
    }
    $56($4_1 + 4 | 0, 1051997, 1);
    $9_1 = $9_1 - 1 | 0;
    $5_1 = $5_1 + 40 | 0;
    if (($7_1 | 0) != ($5_1 | 0)) {
     continue
    }
    break;
   };
  }
  $1_1 = $4_1 + 4 | 0;
  $56($1_1, 1051952, 2);
  $54($1_1, 1051965, 6);
  $56($1_1, 1051951, 1);
  $1_1 = HEAP32[$6_1 + 20 >> 2];
  if ($1_1) {
   $9_1 = Math_imul($1_1, 12);
   $1_1 = HEAP32[$6_1 + 16 >> 2];
   $5_1 = 0;
   while (1) {
    if ($5_1) {
     $56($4_1 + 4 | 0, 1051979, 1)
    }
    $2_1 = $4_1 + 4 | 0;
    $56($2_1, 1051844, 1);
    $57($2_1, 1051980, 4, HEAPU8[$1_1 + 8 | 0], 0);
    $55($2_1, 1051984, 1, HEAPF32[$1_1 >> 2]);
    $55($2_1, 1051985, 1, HEAPF32[$1_1 + 4 >> 2]);
    $57($2_1, 1051986, 4, HEAPU8[$1_1 + 9 | 0], 0);
    $57($2_1, 1051990, 7, HEAPU8[$1_1 + 10 | 0], 0);
    $2_1 = HEAP32[$4_1 + 12 >> 2];
    block21 : {
     if (!$2_1) {
      break block21
     }
     if (HEAPU8[($2_1 + HEAP32[$4_1 + 8 >> 2] | 0) - 1 | 0] != 44) {
      break block21
     }
     HEAP32[$4_1 + 12 >> 2] = $2_1 - 1;
    }
    $1_1 = $1_1 + 12 | 0;
    $56($4_1 + 4 | 0, 1051997, 1);
    $5_1 = $5_1 - 1 | 0;
    $9_1 = $9_1 - 12 | 0;
    if ($9_1) {
     continue
    }
    break;
   };
  }
  $1_1 = $4_1 + 4 | 0;
  $56($1_1, 1051952, 2);
  $54($1_1, 1051971, 6);
  $56($1_1, 1051951, 1);
  $2_1 = HEAP32[$6_1 + 44 >> 2];
  if ($2_1) {
   $1_1 = HEAP32[$6_1 + 40 >> 2];
   $6_1 = $1_1 + ($2_1 << 3) | 0;
   $5_1 = 0;
   while (1) {
    if ($5_1) {
     $56($4_1 + 4 | 0, 1051979, 1)
    }
    $59($4_1 + 4 | 0, HEAP32[$1_1 >> 2], HEAP32[$1_1 + 4 >> 2]);
    $5_1 = $5_1 - 1 | 0;
    $1_1 = $1_1 + 8 | 0;
    if (($6_1 | 0) != ($1_1 | 0)) {
     continue
    }
    break;
   };
  }
  $56($4_1 + 4 | 0, 1051977, 2);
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
      $7_1 = HEAPU8[$7_1 + 1056296 | 0] | HEAPU8[$7_1 + 1056297 | 0] << 8;
      HEAP8[$5_1 | 0] = $7_1;
      HEAP8[$5_1 + 1 | 0] = $7_1 >>> 8;
      $4_1 = $4_1 - 2 | 0;
      $5_1 = ($9_1 - Math_imul($10_1, 100) & 65535) << 1;
      $5_1 = HEAPU8[$5_1 + 1056296 | 0] | HEAPU8[$5_1 + 1056297 | 0] << 8;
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
     $4_1 = HEAPU8[$4_1 + 1056296 | 0] | HEAPU8[$4_1 + 1056297 | 0] << 8;
     HEAP8[$3_1 | 0] = $4_1;
     HEAP8[$3_1 + 1 | 0] = $4_1 >>> 8;
    }
    if (!($0_1 ? 0 : $8_1)) {
     $2_1 = $2_1 - 1 | 0;
     HEAP8[$2_1 + ($6_1 + 6 | 0) | 0] = HEAPU8[($0_1 << 1) + 1056297 | 0];
    }
    $0_1 = $120($1_1, ($8_1 ^ -1) >>> 31 | 0, 1, 0, ($6_1 + 6 | 0) + $2_1 | 0, 10 - $2_1 | 0);
    global$0 = $6_1 + 16 | 0;
    return $0_1 | 0;
   }
   $3_1 = global$0 - 16 | 0;
   global$0 = $3_1;
   $2_1 = HEAP32[$0_1 >> 2];
   $0_1 = 0;
   while (1) {
    HEAP8[($0_1 + $3_1 | 0) + 15 | 0] = HEAPU8[($2_1 & 15) + 1059138 | 0];
    $0_1 = $0_1 - 1 | 0;
    $2_1 = $2_1 >>> 4 | 0;
    if ($2_1) {
     continue
    }
    break;
   };
   $0_1 = $120($1_1, 1, 1059136, 2, ($0_1 + $3_1 | 0) + 16 | 0, 0 - $0_1 | 0);
   global$0 = $3_1 + 16 | 0;
   return $0_1 | 0;
  }
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $2_1 = HEAP32[$0_1 >> 2];
  $0_1 = 0;
  while (1) {
   HEAP8[($0_1 + $3_1 | 0) + 15 | 0] = HEAPU8[($2_1 & 15) + 1055913 | 0];
   $0_1 = $0_1 - 1 | 0;
   $2_1 = $2_1 >>> 4 | 0;
   if ($2_1) {
    continue
   }
   break;
  };
  $0_1 = $120($1_1, 1, 1059136, 2, ($0_1 + $3_1 | 0) + 16 | 0, 0 - $0_1 | 0);
  global$0 = $3_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $3($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  block : {
   $2_1 = FUNCTION_TABLE[HEAP32[262615]](0) | 0;
   if ($2_1) {
    if (!HEAP32[$2_1 >> 2]) {
     break block
    }
    $126(1050428);
    wasm2js_trap();
   }
   $86();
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
   $141(HEAP32[$3_1 + 4 >> 2] + $4_1 | 0, $0_1, $1_1);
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
      $82($2_1);
      break block3;
     }
     $108(1055456, 46, 1055504);
     wasm2js_trap();
    }
    $108(1055520, 46, 1055568);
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
   $102($0_1, HEAP32[$3_1 + 12 >> 2]);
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
          $5_1 = $75($5_1, $6_1, $4_1, $3_1);
          break block4;
         }
         if ($3_1) {
          break block3
         }
         $5_1 = $4_1;
         break block5;
        }
        $5_1 = $79($3_1, $4_1);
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
  $30($5_1, HEAPU8[$1_1 + 96 | 0]);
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
  HEAP32[$0_1 + 12 >> 2] = HEAP32[$1_1 + 1054624 >> 2];
  HEAP32[$0_1 + 8 >> 2] = HEAP32[$1_1 + 1054552 >> 2];
  HEAP32[$0_1 + 4 >> 2] = HEAP32[$1_1 + 1054480 >> 2];
  HEAP32[$0_1 >> 2] = HEAP32[$1_1 + 1054408 >> 2];
 }
 
 function $11($0_1, $1_1) {
  $1_1 = $1_1 & 255;
  HEAP8[$0_1 + 48 | 0] = HEAPU8[$1_1 + 1053476 | 0];
  HEAP8[$0_1 + 49 | 0] = HEAPU8[$1_1 + 1053640 | 0];
  $1_1 = $1_1 << 2;
  HEAPF32[$0_1 + 36 >> 2] = HEAPF32[$1_1 + 1053404 >> 2];
  HEAP32[$0_1 + 32 >> 2] = HEAP32[$1_1 + 1053332 >> 2];
  HEAPF32[$0_1 + 28 >> 2] = HEAPF32[$1_1 + 1053260 >> 2];
  HEAP32[$0_1 + 24 >> 2] = HEAP32[$1_1 + 1053188 >> 2];
  HEAPF32[$0_1 + 20 >> 2] = HEAPF32[$1_1 + 1053116 >> 2];
  HEAP32[$0_1 + 16 >> 2] = HEAP32[$1_1 + 1053044 >> 2];
  HEAPF32[$0_1 + 12 >> 2] = HEAPF32[$1_1 + 1052972 >> 2];
  HEAPF32[$0_1 + 8 >> 2] = HEAPF32[$1_1 + 1052900 >> 2];
  HEAPF32[$0_1 + 4 >> 2] = HEAPF32[$1_1 + 1052828 >> 2];
  HEAP32[$0_1 >> 2] = HEAP32[$1_1 + 1052756 >> 2];
  HEAP32[$0_1 + 44 >> 2] = HEAP32[$1_1 + 1053568 >> 2];
  HEAPF32[$0_1 + 40 >> 2] = HEAPF32[$1_1 + 1053496 >> 2];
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
  $117($4_1, 8, 1050868);
  wasm2js_trap();
 }
 
 function $14($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  $3_1 = global$0 + -64 | 0;
  global$0 = $3_1;
  $2_1 = Math_imul($1_1, 108) + $0_1 | 0;
  $6_1 = HEAPU8[$2_1 + 201 | 0];
  $4_1 = HEAPU8[$2_1 + 217 | 0];
  $5_1 = HEAPU8[$2_1 + 216 | 0];
  $11($3_1 + 12 | 0, $5_1);
  global$0 = $3_1 - -64 | 0;
  if (HEAPU8[$3_1 + 60 | 0] == 1) {
   $7_1 = $6_1 ? ($4_1 & 1 ? 1 : ($5_1 | 0) == 6 ? 2 : 1) : 1;
   $3_1 = HEAP32[$0_1 + 8 >> 2];
   block : {
    if (!$3_1) {
     $0_1 = 0;
     break block;
    }
    $2_1 = HEAP32[$0_1 + 4 >> 2];
    $0_1 = 0;
    while (1) {
     $6_1 = 0;
     block1 : {
      if (HEAPU8[$2_1 + 34 | 0] != ($1_1 | 0)) {
       break block1
      }
      $5_1 = HEAPU8[$2_1 + 35 | 0];
      $8_1 = $5_1 >>> 0 > 45;
      $4_1 = $5_1 & 31;
      if (($5_1 & 63) >>> 0 >= 32) {
       $4_1 = 2609 >>> $4_1 | 0
      } else {
       $4_1 = ((1 << $4_1) - 1 & 2609) << 32 - $4_1 | 726552735 >>> $4_1
      }
      if (!(($8_1 | $4_1) & 1)) {
       break block1
      }
      if (HEAP8[$2_1 + 38 | 0] & 1) {
       break block1
      }
      $6_1 = (HEAPU8[$2_1 + 35 | 0] - 42 & 255) >>> 0 < 249;
     }
     $2_1 = $2_1 + 40 | 0;
     $0_1 = $0_1 + $6_1 | 0;
     $3_1 = $3_1 - 1 | 0;
     if ($3_1) {
      continue
     }
     break;
    };
   }
   $0_1 = $0_1 >>> 0 < $7_1 >>> 0;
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
     $102($5_1, HEAP32[$6_1 + 12 >> 2]);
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
     $102($4_1, HEAP32[$3_1 + 12 >> 2]);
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
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $2_1 = HEAP32[$0_1 + 8 >> 2];
  if ($2_1) {
   $3_1 = Math_imul($2_1, 40);
   $0_1 = HEAP32[$0_1 + 4 >> 2];
   while (1) {
    block : {
     if (HEAPU8[$0_1 + 34 | 0] != ($1_1 | 0)) {
      break block
     }
     $4_1 = HEAPU8[$0_1 + 35 | 0];
     $5_1 = $4_1 >>> 0 > 45;
     $2_1 = $4_1 & 31;
     if (($4_1 & 63) >>> 0 >= 32) {
      $2_1 = 2609 >>> $2_1 | 0
     } else {
      $2_1 = ((1 << $2_1) - 1 & 2609) << 32 - $2_1 | 726552735 >>> $2_1
     }
     if (($5_1 | $2_1) & 1) {
      break block
     }
     if ((HEAPU8[$0_1 + 35 | 0] - 42 & 255) >>> 0 >= 249) {
      break block
     }
     return 0;
    }
    $0_1 = $0_1 + 40 | 0;
    $3_1 = $3_1 - 40 | 0;
    if ($3_1) {
     continue
    }
    break;
   };
  }
  return 1;
 }
 
 function $18($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = Math_fround(0), wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $1_1 = Math_imul($1_1, 108) + $0_1 | 0;
  $3_1 = HEAPU8[$1_1 + 216 | 0];
  HEAP16[$1_1 + 222 >> 1] = 0;
  HEAP8[$1_1 + 202 | 0] = 0;
  (wasm2js_i32$0 = $1_1, wasm2js_i32$1 = $19($3_1, 19)), HEAP16[wasm2js_i32$0 + 184 >> 1] = wasm2js_i32$1;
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
  $16($0_1, 1050856, 12);
 }
 
 function $19($0_1, $1_1) {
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
       $2_1 = $22($0_1);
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
     $2_1 = HEAPU16[(($0_1 & 255) << 1) + 1054804 >> 1];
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
   HEAP16[$1_1 + 4 >> 1] = HEAPU16[$0_1 + 1054768 >> 1];
   HEAP16[$1_1 + 2 >> 1] = HEAPU16[$0_1 + 1054732 >> 1];
   HEAP16[$1_1 >> 1] = HEAPU16[$0_1 + 1054696 >> 1];
   $2_1 = (HEAPU16[$3_1 + 14 >> 1] + Math_imul(HEAPU16[$3_1 + 16 >> 1], HEAPU16[$3_1 + 12 >> 1]) | 0) + 16 | 0;
  }
  global$0 = $3_1 - -64 | 0;
  return $2_1;
 }
 
 function $20($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $4_1 = Math_imul($1_1, 108) + $0_1 | 0;
  $3_1 = $4_1 + 120 | 0;
  block1 : {
   block : {
    if (!HEAPU8[$4_1 + 217 | 0]) {
     $4_1 = HEAPU8[$4_1 + 201 | 0];
     break block;
    }
    $4_1 = HEAPU8[$3_1 + 81 | 0];
    if (HEAP8[$3_1 + 99 | 0] & 1 ? $4_1 : 0) {
     break block
    }
    $2_1 = HEAPU8[$3_1 + 96 | 0];
    HEAP16[$3_1 + 102 >> 1] = 0;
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
    $4_1 = 11;
    $5_1 = 34;
    $2_1 = 18;
    break block1;
   }
   block2 : {
    if (!($2_1 & 8)) {
     break block2
    }
    if ($4_1 >>> 0 <= 1) {
     break block2
    }
    $2_1 = HEAPU8[$3_1 + 96 | 0];
    HEAP16[$3_1 + 102 >> 1] = 0;
    HEAP8[$3_1 + 82 | 0] = 0;
    (wasm2js_i32$0 = $3_1, wasm2js_i32$1 = $22($2_1)), HEAP16[wasm2js_i32$0 + 64 >> 1] = wasm2js_i32$1;
    HEAP16[$3_1 + 62 >> 1] = 0;
    HEAP8[$3_1 + 95 | 0] = 25;
    HEAP8[$3_1 + 85 | 0] = 0;
    HEAP32[$3_1 + 32 >> 2] = 0;
    HEAP32[$3_1 + 16 >> 2] = 0;
    HEAP32[$3_1 >> 2] = 0;
    HEAP32[$3_1 + 4 >> 2] = 0;
    HEAP32[$3_1 + 44 >> 2] = HEAP32[$3_1 + 44 >> 2] + 1;
    $4_1 = 14;
    $5_1 = 34;
    $2_1 = 24;
    break block1;
   }
   block3 : {
    if (!$4_1) {
     break block3
    }
    if (!(HEAP8[$3_1 + 99 | 0] & 1)) {
     break block3
    }
    $2_1 = $23($3_1, 30);
    HEAP16[$3_1 + 102 >> 1] = 0;
    HEAP8[$3_1 + 82 | 0] = 0;
    HEAP16[$3_1 + 64 >> 1] = $2_1;
    HEAP16[$3_1 + 62 >> 1] = 0;
    HEAP8[$3_1 + 95 | 0] = 30;
    HEAP8[$3_1 + 85 | 0] = 0;
    HEAP32[$3_1 + 32 >> 2] = 0;
    HEAP32[$3_1 + 16 >> 2] = 0;
    HEAP32[$3_1 >> 2] = 0;
    HEAP32[$3_1 + 4 >> 2] = 0;
    HEAP32[$3_1 + 44 >> 2] = HEAP32[$3_1 + 44 >> 2] + 1;
    $4_1 = 14;
    $5_1 = 38;
    $2_1 = 24;
    break block1;
   }
   $2_1 = HEAPU8[$3_1 + 96 | 0];
   HEAP16[$3_1 + 102 >> 1] = 0;
   HEAP8[$3_1 + 82 | 0] = 0;
   (wasm2js_i32$0 = $3_1, wasm2js_i32$1 = $19($2_1, 10)), HEAP16[wasm2js_i32$0 + 64 >> 1] = wasm2js_i32$1;
   HEAP16[$3_1 + 62 >> 1] = 0;
   HEAP8[$3_1 + 95 | 0] = 10;
   HEAP8[$3_1 + 85 | 0] = 0;
   HEAP32[$3_1 + 32 >> 2] = 0;
   HEAP32[$3_1 + 16 >> 2] = 0;
   HEAP32[$3_1 >> 2] = 0;
   HEAP32[$3_1 + 4 >> 2] = 0;
   HEAP32[$3_1 + 44 >> 2] = HEAP32[$3_1 + 44 >> 2] + 1;
   $4_1 = 8;
   $5_1 = 34;
   $2_1 = ($2_1 | 0) == 6 ? 38 : 16;
  }
  HEAP16[$3_1 + 68 >> 1] = $2_1;
  HEAP8[$0_1 + 370 | 0] = $1_1;
  HEAP8[$0_1 + 369 | 0] = $5_1;
  HEAP8[$0_1 + 368 | 0] = $4_1;
  $15($0_1, 5, HEAPF32[$3_1 + 8 >> 2], Math_fround(HEAPF32[$3_1 + 12 >> 2] + Math_fround(-42.0)), 24);
  $16($0_1, 1050953, 11);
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
            $30($3_1, $0_1);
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
 
 function $22($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $33($1_1 + 10 | 0, $0_1);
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
 
 function $23($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  block4 : {
   if (($1_1 & 255) != 30) {
    $4_1 = $43($0_1, $1_1) & 255;
    block : {
     if (!$4_1) {
      break block
     }
     if (($1_1 - 17 & 255) >>> 0 < 2) {
      break block
     }
     block3 : {
      switch ($4_1 - 2 | 0) {
      case 0:
       $2_1 = $1_1 - 7 & 247 ? 4 : 2;
       break block;
      case 3:
       $2_1 = $1_1 - 7 & 247 ? -3 : -1;
       break block;
      case 5:
       break block3;
      default:
       break block;
      };
     }
     $2_1 = $1_1 - 8 & 247 ? 0 : 3;
    }
    $1_1 = $19(HEAPU8[$0_1 + 96 | 0], $1_1) + $2_1 | 0;
    break block4;
   }
   $26($3_1 + 4 | 0, $0_1);
   if (HEAPU16[$3_1 + 4 >> 1] == 65535) {
    $1_1 = 0;
    break block4;
   }
   $2_1 = HEAPU16[$3_1 + 12 >> 1] | HEAPU16[$3_1 + 14 >> 1] << 16;
   $0_1 = $2_1 >>> 16 | 0;
   $1_1 = 70;
   block7 : {
    switch (($2_1 & 255) - 1 | 0) {
    default:
     $1_1 = Math_imul($0_1, 18) + 30 | 0;
     break block4;
    case 0:
     $1_1 = Math_imul(($2_1 & 65280) >>> 8 | 0, 10) + 40 | 0;
     break block4;
    case 1:
     $1_1 = Math_imul($0_1, 5) + 40 | 0;
     break block4;
    case 2:
     break block4;
    case 3:
     break block7;
    };
   }
   $1_1 = Math_imul($0_1, 12) + 34 | 0;
  }
  global$0 = $3_1 + 16 | 0;
  return $1_1;
 }
 
 function $24($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1) {
  var $8_1 = 0;
  $8_1 = HEAP32[$0_1 + 8 >> 2];
  if (($8_1 | 0) == HEAP32[$0_1 >> 2]) {
   $28($0_1)
  }
  HEAP32[$0_1 + 8 >> 2] = $8_1 + 1;
  $8_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($8_1, 40) | 0;
  HEAP8[$8_1 + 39 | 0] = 0;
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
   $1_1 = 13318 >>> $1_1 | 0
  } else {
   $1_1 = ((1 << $1_1) - 1 & 13318) << 32 - $1_1 | 9984 >>> $1_1
  }
  HEAP8[$8_1 + 38 | 0] = $1_1 & 1;
  $16($0_1, 1050943, 10);
 }
 
 function $25($0_1, $1_1) {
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
   $28($0_1)
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + 1;
  $2_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($2_1, 40) | 0;
  HEAP8[$2_1 + 39 | 0] = 0;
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
  $16($0_1, 1050943, 10);
  global$0 = $4_1 - -64 | 0;
 }
 
 function $26($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $2_1 = global$0 + -64 | 0;
  global$0 = $2_1;
  $4_1 = $2_1 + 40 | 0;
  $5_1 = HEAPU8[$1_1 + 96 | 0];
  $6_1 = $5_1 << 2;
  $3_1 = HEAP32[$6_1 + 1055272 >> 2];
  HEAP16[$4_1 + 20 >> 1] = $3_1;
  HEAP16[$4_1 + 22 >> 1] = $3_1 >>> 16;
  $7_1 = $5_1 << 3;
  $3_1 = $7_1;
  $5_1 = HEAP32[$3_1 + 1055128 >> 2];
  $3_1 = HEAP32[$3_1 + 1055132 >> 2];
  HEAP16[$4_1 + 12 >> 1] = $5_1;
  HEAP16[$4_1 + 14 >> 1] = $5_1 >>> 16;
  HEAP16[$4_1 + 16 >> 1] = $3_1;
  HEAP16[$4_1 + 18 >> 1] = $3_1 >>> 16;
  $3_1 = HEAP32[$6_1 + 1055056 >> 2];
  HEAP16[$4_1 + 8 >> 1] = $3_1;
  HEAP16[$4_1 + 10 >> 1] = $3_1 >>> 16;
  $3_1 = HEAP32[$7_1 + 1054916 >> 2];
  $6_1 = HEAP32[$7_1 + 1054912 >> 2];
  HEAP16[$4_1 >> 1] = $6_1;
  HEAP16[$4_1 + 2 >> 1] = $6_1 >>> 16;
  HEAP16[$4_1 + 4 >> 1] = $3_1;
  HEAP16[$4_1 + 6 >> 1] = $3_1 >>> 16;
  HEAP32[$2_1 + 16 >> 2] = HEAPU16[$2_1 + 48 >> 1] | HEAPU16[$2_1 + 50 >> 1] << 16;
  $3_1 = HEAPU16[$2_1 + 44 >> 1] | HEAPU16[$2_1 + 46 >> 1] << 16;
  $4_1 = 0;
  HEAP32[$2_1 + 8 >> 2] = $4_1 | (HEAPU16[$2_1 + 40 >> 1] | HEAPU16[$2_1 + 42 >> 1] << 16);
  HEAP32[$2_1 + 12 >> 2] = $3_1;
  HEAP32[$2_1 + 32 >> 2] = HEAPU16[$2_1 + 60 >> 1] | HEAPU16[$2_1 + 62 >> 1] << 16;
  $3_1 = HEAPU16[$2_1 + 56 >> 1] | HEAPU16[$2_1 + 58 >> 1] << 16;
  HEAP32[$2_1 + 24 >> 2] = HEAPU16[$2_1 + 52 >> 1] | HEAPU16[$2_1 + 54 >> 1] << 16;
  HEAP32[$2_1 + 28 >> 2] = $3_1;
  $3_1 = HEAPU8[$1_1 + 99 | 0] & HEAPU8[$1_1 + 81 | 0] != 0;
  if (!HEAPU8[$1_1 + 97 | 0]) {
   HEAP32[$2_1 + 16 >> 2] = HEAP32[$2_1 + 32 >> 2];
   $1_1 = HEAP32[$2_1 + 28 >> 2];
   HEAP32[$2_1 + 8 >> 2] = HEAP32[$2_1 + 24 >> 2];
   HEAP32[$2_1 + 12 >> 2] = $1_1;
  }
  block : {
   if (!$3_1) {
    HEAP16[$0_1 >> 1] = 65535;
    break block;
   }
   $1_1 = HEAP32[$2_1 + 16 >> 2];
   HEAP16[$0_1 + 8 >> 1] = $1_1;
   HEAP16[$0_1 + 10 >> 1] = $1_1 >>> 16;
   $1_1 = HEAP32[$2_1 + 12 >> 2];
   $3_1 = HEAP32[$2_1 + 8 >> 2];
   HEAP16[$0_1 >> 1] = $3_1;
   HEAP16[$0_1 + 2 >> 1] = $3_1 >>> 16;
   HEAP16[$0_1 + 4 >> 1] = $1_1;
   HEAP16[$0_1 + 6 >> 1] = $1_1 >>> 16;
  }
  global$0 = $2_1 - -64 | 0;
 }
 
 function $27($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $26($1_1 + 4 | 0, $0_1);
  block1 : {
   if (!(!HEAPU8[$1_1 + 12 | 0] & HEAPU16[$1_1 + 4 >> 1] != 65535)) {
    break block1
   }
   $2_1 = HEAPU16[$0_1 + 62 >> 1];
   if ($2_1 >>> 0 < 6) {
    break block1
   }
   if (HEAPU8[$0_1 + 95 | 0] != 30) {
    break block1
   }
   if ((Math_imul(HEAPU16[$1_1 + 14 >> 1], 18) + 4 & 65534) >>> 0 <= $2_1 >>> 0) {
    break block1
   }
   $3_1 = 1;
   if ($2_1 >>> 0 < 14) {
    break block1
   }
   $3_1 = (($2_1 - 14 & 65535) >>> 0) % 18 >>> 0 > 6;
  }
  global$0 = $1_1 + 16 | 0;
  return $3_1;
 }
 
 function $28($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $8($1_1 + 8 | 0, $0_1, HEAP32[$0_1 >> 2], 1, 4, 40);
  $0_1 = HEAP32[$1_1 + 8 >> 2];
  if (($0_1 | 0) != -1) {
   $102($0_1, HEAP32[$1_1 + 12 >> 2]);
   wasm2js_trap();
  }
  global$0 = $1_1 + 16 | 0;
 }
 
 function $29($0_1) {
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
    $30($4_1, HEAPU8[$0_1 + 96 | 0]);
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
 
 function $30($0_1, $1_1) {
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
 
 function $31($0_1, $1_1) {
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
 
 function $32($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $31($1_1 + 4 | 0, $0_1);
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
   $132(1052480);
   wasm2js_trap();
  }
  global$0 = $1_1 + 16 | 0;
  return $0_1;
 }
 
 function $33($0_1, $1_1) {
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
 
 function $34($0_1, $1_1) {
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
    if ($3_1 >>> 0 >= 26) {
     break block1
    }
    if (!(51839969 >>> $3_1 & 1)) {
     break block1
    }
   }
   return 0;
  }
  return Math_fround(Math_abs(Math_fround(HEAPF32[(Math_imul($1_1, 108) + $2_1 | 0) + 8 >> 2] - HEAPF32[$0_1 + 8 >> 2]))) <= Math_fround(66.0);
 }
 
 function $35($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $3_1 = 100;
  $4_1 = 100;
  if ($42($0_1, 10)) {
   $4_1 = (Math_imul(HEAP32[$0_1 + 24 >> 2], 100) | 0) < (Math_imul(HEAP32[$0_1 + 28 >> 2], 45) | 0) ? 118 : 100
  }
  $6_1 = HEAPU8[$0_1 + 97 | 0];
  $5_1 = HEAPU8[$0_1 + 81 | 0];
  $2_1 = $5_1 - 1 | 0;
  if ($2_1 >>> 0 <= 2) {
   $3_1 = HEAP32[Math_imul($2_1, 12) + 1051440 >> 2]
  }
  $2_1 = 100;
  block : {
   if (!HEAPU8[$0_1 + 81 | 0]) {
    break block
   }
   if (!(HEAP8[$0_1 + 99 | 0] & 1)) {
    break block
   }
   $2_1 = HEAP32[(HEAPU8[$0_1 + 96 | 0] << 2) + (HEAPU8[$0_1 + 97 | 0] ? 1054264 : 1054336) >> 2];
  }
  return (Math_imul((Math_imul((Math_imul((Math_imul($1_1, $3_1) | 0) / 100 | 0, $4_1) | 0) / 100 | 0, $5_1 ? ($6_1 & 1 ? 108 : 100) : 100) | 0) / 100 | 0, $2_1) | 0) / 100 | 0;
 }
 
 function $36($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $5_1 = $0_1 + 120 | 0;
  $0_1 = $5_1 + Math_imul($1_1, 108) | 0;
  $4_1 = HEAPU8[$0_1 + 81 | 0];
  if ($4_1 >>> 0 <= 2) {
   $1_1 = HEAP32[$0_1 + 36 >> 2] + Math_imul(HEAP32[($4_1 << 2) + 1051428 >> 2], ($3_1 << 3) / 10 | 0) | 0;
   $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
   HEAP32[$0_1 + 36 >> 2] = ($1_1 | 0) >= 1e3 ? 1e3 : $1_1;
  }
  $6_1 = Math_imul($3_1, 12);
  $1_1 = Math_imul($2_1, 108) + $5_1 | 0;
  $2_1 = HEAPU8[$1_1 + 81 | 0];
  if ($2_1 >>> 0 <= 2) {
   $2_1 = HEAP32[$1_1 + 36 >> 2] + Math_imul(HEAP32[($2_1 << 2) + 1051428 >> 2], ($6_1 | 0) / 10 | 0) | 0;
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
   if (!$42($0_1, 0)) {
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
  if ($42($0_1, 5)) {
   $2_1 = HEAP32[$0_1 + 32 >> 2] + 14 | 0;
   $2_1 = ($2_1 | 0) > 0 ? $2_1 : 0;
   HEAP32[$0_1 + 32 >> 2] = ($2_1 | 0) >= 100 ? 100 : $2_1;
  }
  if ($42($0_1, 3)) {
   $0_1 = HEAP32[$1_1 + 40 >> 2] + (($3_1 << 4) / 100 | 0) | 0;
   HEAP32[$1_1 + 40 >> 2] = ($0_1 | 0) >= 70 ? 70 : $0_1;
  }
 }
 
 function $37($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = Math_fround(0);
  $5_1 = global$0 + -64 | 0;
  global$0 = $5_1;
  $6_1 = $2_1 & 8;
  $4_1 = Math_imul($1_1, 108) + $0_1 | 0;
  $3_1 = $4_1 + 120 | 0;
  $7_1 = HEAPU8[$4_1 + 216 | 0];
  block1 : {
   block2 : {
    block3 : {
     block14 : {
      block12 : {
       block13 : {
        block11 : {
         block10 : {
          block8 : {
           block7 : {
            block9 : {
             block6 : {
              block4 : {
               $8_1 = HEAPF32[$4_1 + 132 >> 2];
               if (!($8_1 >= Math_fround(295.5) & HEAPF32[$4_1 + 140 >> 2] >= Math_fround(0.0))) {
                $4_1 = 0;
                if (HEAPU8[$3_1 + 104 | 0]) {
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
               $38($0_1, $1_1);
               $4_1 = 1;
               break block1;
              }
              $11($5_1 + 12 | 0, $7_1);
              if (!HEAPU8[$5_1 + 60 | 0]) {
               break block3
              }
              break block2;
             }
             $20($0_1, $1_1, $2_1);
             $4_1 = 1;
             break block1;
            }
            if (!$17($0_1, $1_1)) {
             break block8
            }
            $18($0_1, $1_1);
            $4_1 = 1;
            break block1;
           }
           $4_1 = ($6_1 | 0) != 0;
           if ($39($0_1, $1_1, $4_1)) {
            break block10
           }
          }
          if (!HEAPU8[$3_1 + 1 | 0]) {
           if (!HEAPU8[$3_1 | 0]) {
            $4_1 = 0;
            break block1;
           }
           $4_1 = 1;
           HEAP8[$3_1 + 83 | 0] = 1;
           $40($0_1, $1_1, $6_1 ? 15 : 7);
           break block1;
          }
          if (!($2_1 & 3)) {
           break block11
          }
          if ($6_1) {
           break block12
          }
          if (!$34($0_1, $1_1)) {
           break block13
          }
          HEAP8[$3_1 + 95 | 0] = 20;
          HEAP8[$3_1 + 1 | 0] = 0;
          HEAP16[$3_1 + 102 >> 1] = 0;
          HEAP8[$3_1 + 82 | 0] = 0;
          HEAP16[$3_1 + 62 >> 1] = 0;
          HEAP16[$3_1 + 64 >> 1] = 30;
          HEAP8[$3_1 + 85 | 0] = 0;
          HEAP32[$3_1 + 16 >> 2] = 0;
          $4_1 = 1;
          HEAP32[$3_1 + 44 >> 2] = HEAP32[$3_1 + 44 >> 2] + 1;
          HEAP8[$3_1 + 86 | 0] = $2_1 & 2 ? 1 : -1;
          $16($0_1, 1050840, 12);
          break block1;
         }
         $41($0_1, $1_1, $4_1);
         $4_1 = 1;
         break block1;
        }
        if ($6_1) {
         break block12
        }
       }
       $2_1 = 8;
       break block14;
      }
      $2_1 = 16;
     }
     $40($0_1, $1_1, $2_1);
     $4_1 = 1;
     break block1;
    }
    $31($5_1 + 12 | 0, $7_1);
    if (HEAPU16[$5_1 + 12 >> 1] == 3) {
     if (!$14($0_1, $1_1)) {
      break block2
     }
    }
    HEAP16[$3_1 + 102 >> 1] = 0;
    HEAP8[$3_1 + 82 | 0] = 0;
    HEAP16[$3_1 + 62 >> 1] = 0;
    HEAP16[$3_1 + 64 >> 1] = 72;
    HEAP8[$3_1 + 95 | 0] = 26;
    HEAP8[$3_1 + 85 | 0] = 0;
    $4_1 = 1;
    HEAP8[$3_1 + 104 | 0] = 1;
    HEAP8[$3_1 + 2 | 0] = 0;
    HEAP16[$3_1 + 74 >> 1] = 40;
    HEAP32[$3_1 + 20 >> 2] = -1069547520;
    HEAP32[$3_1 + 44 >> 2] = HEAP32[$3_1 + 44 >> 2] + 1;
    HEAPF32[$3_1 + 16 >> 2] = HEAPF32[$3_1 + 16 >> 2] * Math_fround(.30000001192092896);
    $1_1 = HEAP32[$3_1 + 32 >> 2] + 3 | 0;
    $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
    HEAP32[$3_1 + 32 >> 2] = ($1_1 | 0) >= 100 ? 100 : $1_1;
    $16($0_1, 1050856, 12);
    break block1;
   }
   block15 : {
    if (!HEAPU8[$3_1 + 1 | 0]) {
     if (HEAPU8[$3_1 | 0]) {
      break block15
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
     HEAP8[$3_1 + 104 | 0] = 1;
     $38($0_1, $1_1);
     break block1;
    }
    $40($0_1, $1_1, 18);
    $4_1 = 1;
    break block1;
   }
   $40($0_1, $1_1, 17);
   $4_1 = 1;
  }
  global$0 = $5_1 - -64 | 0;
  return $4_1;
 }
 
 function $38($0_1, $1_1) {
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
  HEAP16[$1_1 + 102 >> 1] = 0;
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
  $16($0_1, 1050856, 12);
  global$0 = $3_1 + 112 | 0;
 }
 
 function $39($0_1, $1_1, $2_1) {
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
   $30($5_1, HEAPU8[$3_1 + 96 | 0]);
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
 
 function $40($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $1_1 = Math_imul($1_1, 108) + $0_1 | 0;
  $3_1 = $1_1 + 120 | 0;
  $4_1 = $23($3_1, $2_1);
  HEAP16[$1_1 + 222 >> 1] = 0;
  HEAP8[$1_1 + 202 | 0] = 0;
  HEAP16[$1_1 + 184 >> 1] = $4_1;
  HEAP16[$1_1 + 182 >> 1] = 0;
  HEAP8[$1_1 + 215 | 0] = $2_1;
  HEAP8[$1_1 + 205 | 0] = 0;
  HEAP32[$1_1 + 164 >> 2] = HEAP32[$1_1 + 164 >> 2] + 1;
  $1_1 = 0;
  $4_1 = 0;
  block1 : {
   block : {
    block2 : {
     $5_1 = $2_1 & 255;
     switch ($5_1 - 16 | 0) {
     case 0:
     case 2:
      break block;
     case 1:
      break block1;
     default:
      break block2;
     };
    }
    if (($5_1 | 0) != 8) {
     break block1
    }
   }
   $1_1 = 1;
   $4_1 = 1;
  }
  HEAP8[$3_1 + $4_1 | 0] = 0;
  block8 : {
   block7 : {
    switch ($5_1 - 7 | 0) {
    default:
     HEAP8[$3_1 + 104 | 0] = 1;
     break block8;
    case 0:
     HEAPF32[$3_1 + 16 >> 2] = Math_fround(HEAP8[$3_1 + 80 | 0]) * Math_fround(2.200000047683716);
     break block8;
    case 1:
     HEAPF32[$3_1 + 16 >> 2] = Math_fround(HEAP8[$3_1 + 80 | 0]) * Math_fround(3.4000000953674316);
     block10 : {
      block9 : {
       if (!HEAPU8[$3_1 + 81 | 0]) {
        break block9
       }
       $4_1 = 1;
       if (HEAP8[$3_1 + 97 | 0] & 1) {
        break block9
       }
       if (HEAPU8[$3_1 + 96 | 0] == 10) {
        break block10
       }
      }
      $4_1 = $42($3_1, 1);
     }
     HEAP8[$3_1 + 85 | 0] = $4_1;
     break block8;
    case 8:
     HEAPF32[$3_1 + 16 >> 2] = Math_fround(HEAP8[$3_1 + 80 | 0]) * Math_fround(1.399999976158142);
     break block8;
    case 9:
     break block7;
    };
   }
   HEAPF32[$3_1 + 16 >> 2] = Math_fround(HEAP8[$3_1 + 80 | 0]) * Math_fround(1.7999999523162842);
  }
  $4_1 = 1050840;
  block11 : {
   if (!$1_1) {
    break block11
   }
   $4_1 = 1050828;
   if (!(HEAPF32[$3_1 + 12 >> 2] >= Math_fround(295.5))) {
    break block11
   }
   if (!(HEAPF32[$3_1 + 20 >> 2] >= Math_fround(0.0))) {
    break block11
   }
   if (($43($3_1, $2_1) & 255) != 3) {
    break block11
   }
   $1_1 = HEAPU8[$0_1 + 368 | 0];
   HEAP8[$0_1 + 368 | 0] = $1_1 >>> 0 <= 5 ? 5 : $1_1;
  }
  $16($0_1, $4_1, 12);
 }
 
 function $41($0_1, $1_1, $2_1) {
  var $3_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $1_1 = Math_imul($1_1, 108) + $0_1 | 0;
  $3_1 = HEAPU8[$1_1 + 216 | 0];
  HEAP16[$1_1 + 222 >> 1] = 0;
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
  $16($0_1, 1050856, 12);
 }
 
 function $42($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0;
  block : {
   if (!HEAPU8[$0_1 + 81 | 0]) {
    break block
   }
   $3_1 = HEAPU8[$0_1 + 96 | 0];
   $4_1 = HEAPU8[$3_1 + 1052720 | 0];
   if (!HEAPU8[$0_1 + 99 | 0]) {
    $2_1 = HEAPU8[$0_1 + 97 | 0] & ($1_1 & 255) == ($4_1 | 0);
    break block;
   }
   $2_1 = 1;
   $1_1 = $1_1 & 255;
   if (($1_1 | 0) == ($4_1 | 0)) {
    break block
   }
   $2_1 = 0;
   if (HEAPU8[$0_1 + 97 | 0] != 1) {
    break block
   }
   return ($1_1 | 0) == HEAPU8[$3_1 + 1052738 | 0];
  }
  return $2_1;
 }
 
 function $43($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $4_1 = $1_1 & 255;
  $2_1 = $4_1;
  block : {
   if ($2_1 >>> 0 > 18) {
    break block
   }
   if (!(1 << $2_1 & 491904)) {
    break block
   }
   if (!HEAPU8[$0_1 + 81 | 0]) {
    break block
   }
   $3_1 = HEAPU8[$0_1 + 99 | 0];
   $2_1 = HEAPU8[$0_1 + 96 | 0];
   $5_1 = HEAPU8[$2_1 + 1054246 | 0];
   $2_1 = HEAPU8[$2_1 + 1054228 | 0];
   block2 : {
    block3 : {
     block1 : {
      if (!HEAPU8[$0_1 + 97 | 0]) {
       if (!($3_1 & 1)) {
        break block1
       }
       $3_1 = $5_1;
       switch ($4_1 - 15 | 0) {
       case 1:
        break block;
       case 0:
       case 2:
        break block2;
       default:
        break block3;
       };
      }
      if (!$3_1) {
       break block2
      }
      $3_1 = $2_1;
      block4 : {
       $0_1 = $1_1 & 255;
       switch ($0_1 - 15 | 0) {
       case 1:
        break block;
       case 0:
       case 2:
        break block1;
       default:
        break block4;
       };
      }
      if (($0_1 | 0) != 7) {
       break block
      }
     }
     return $5_1;
    }
    if (($4_1 | 0) != 7) {
     break block
    }
   }
   $3_1 = $2_1;
  }
  return $3_1;
 }
 
 function $44($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = Math_fround(0), $5_1 = 0, $6_1 = 0, $7_1 = Math_fround(0), $8_1 = 0, $9_1 = Math_fround(0), $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = Math_fround(0), $15_1 = 0, $16_1 = 0, $17_1 = Math_fround(0), $18_1 = 0, $19_1 = Math_fround(0), $20_1 = 0, $21_1 = 0, $22_1 = 0, $23_1 = 0, $24_1 = Math_fround(0), $25_1 = 0, $26_1 = 0, wasm2js_i32$0 = 0, wasm2js_f32$0 = Math_fround(0);
  $18_1 = global$0 - 80 | 0;
  global$0 = $18_1;
  $3_1 = Math_imul($1_1, 108) + $0_1 | 0;
  $6_1 = $3_1 + 120 | 0;
  $3_1 = HEAP32[$3_1 + 160 >> 2];
  block : {
   if (($3_1 | 0) <= 0) {
    break block
   }
   if (HEAPU32[$0_1 + 340 >> 2] % 5 | 0) {
    break block
   }
   $5_1 = HEAP32[$6_1 + 24 >> 2];
   if (($5_1 | 0) < 2) {
    break block
   }
   HEAP32[$6_1 + 40 >> 2] = $3_1 - 1;
   HEAP32[$6_1 + 24 >> 2] = $5_1 - 1;
  }
  $3_1 = HEAPU8[$6_1 + 81 | 0];
  block1 : {
   if (!$3_1) {
    break block1
   }
   $5_1 = HEAPU16[$6_1 + 60 >> 1];
   $8_1 = $5_1 - (($5_1 | 0) != 0) | 0;
   HEAP16[$6_1 + 60 >> 1] = $8_1;
   $11_1 = ($8_1 >>> 0) % 6 | 0;
   block2 : {
    if (($3_1 | 0) != 3) {
     break block2
    }
    if ($11_1) {
     break block2
    }
    $3_1 = HEAP32[$6_1 + 32 >> 2] + 1 | 0;
    $3_1 = ($3_1 | 0) > 0 ? $3_1 : 0;
    HEAP32[$6_1 + 32 >> 2] = ($3_1 | 0) >= 100 ? 100 : $3_1;
   }
   $3_1 = $42($6_1, 4);
   block3 : {
    block4 : {
     if (!HEAPU8[$6_1 + 97 | 0]) {
      if (!($3_1 | HEAPU8[$6_1 + 96 | 0] == 14)) {
       break block3
      }
      break block4;
     }
     if (!$3_1) {
      break block3
     }
    }
    $11_1 = HEAP32[$6_1 + 24 >> 2];
    if (($11_1 | 0) <= 0) {
     break block3
    }
    if ((($8_1 & 65535) >>> 0) % (($3_1 ? 10 : 8) >>> 0) | 0) {
     break block1
    }
    $3_1 = HEAP32[$6_1 + 28 >> 2];
    $8_1 = $11_1 + 1 | 0;
    HEAP32[$6_1 + 24 >> 2] = ($3_1 | 0) < ($8_1 | 0) ? $3_1 : $8_1;
   }
   if ($5_1 >>> 0 >= 2) {
    break block1
   }
   if (HEAPU8[$6_1 + 101 | 0] == 1) {
    HEAP8[$6_1 + 97 | 0] = 1;
    HEAP8[$6_1 + 98 | 0] = 1;
    HEAP8[$6_1 + 101 | 0] = 1;
    HEAP8[$6_1 + 81 | 0] = 1;
    HEAP16[$6_1 + 60 >> 1] = HEAPU8[$6_1 + 99 | 0] ? 900 : 720;
    break block1;
   }
   HEAP8[$6_1 + 99 | 0] = 0;
   HEAP8[$6_1 + 97 | 0] = 0;
   HEAP8[$6_1 + 81 | 0] = 0;
   $16($0_1, 1052206, 10);
  }
  HEAP8[$6_1 + 107 | 0] = $2_1 >>> 3 & 1;
  $3_1 = HEAPU16[$6_1 + 68 >> 1];
  HEAP16[$6_1 + 68 >> 1] = $3_1 - (($3_1 | 0) != 0);
  $3_1 = HEAPU16[$6_1 + 70 >> 1];
  HEAP16[$6_1 + 70 >> 1] = $3_1 - (($3_1 | 0) != 0);
  $3_1 = HEAPU16[$6_1 + 72 >> 1];
  HEAP16[$6_1 + 72 >> 1] = $3_1 - (($3_1 | 0) != 0);
  $3_1 = HEAPU16[$6_1 + 74 >> 1];
  HEAP16[$6_1 + 74 >> 1] = $3_1 - (($3_1 | 0) != 0);
  $3_1 = HEAPU8[$6_1 + 88 | 0];
  HEAP8[$6_1 + 88 | 0] = $3_1 - (($3_1 | 0) != 0);
  $3_1 = HEAPU16[$6_1 + 78 >> 1];
  HEAP16[$6_1 + 78 >> 1] = $3_1 - (($3_1 | 0) != 0);
  block9 : {
   block10 : {
    block157 : {
     block7 : {
      switch (HEAPU8[$6_1 + 95 | 0] - 4 | 0) {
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
      case 26:
       $25_1 = $2_1;
       $5_1 = 0;
       $2_1 = 0;
       $8_1 = 0;
       $10_1 = global$0 - 128 | 0;
       global$0 = $10_1;
       $15_1 = $0_1 + 120 | 0;
       $3_1 = $15_1 + Math_imul($1_1, 108) | 0;
       $11_1 = HEAPU16[$3_1 + 62 >> 1];
       $12_1 = $11_1 + 1 | 0;
       HEAP16[$3_1 + 62 >> 1] = $12_1;
       block86 : {
        block13 : {
         block104 : {
          block29 : {
           block27 : {
            block122 : {
             block123 : {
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
                        block20 : {
                         block22 : {
                          block21 : {
                           block12 : {
                            block11 : {
                             $22_1 = HEAPU8[$3_1 + 95 | 0];
                             switch ($22_1 - 9 | 0) {
                             case 0:
                              break block11;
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
                             case 21:
                              break block20;
                             default:
                              break block13;
                             };
                            }
                            if (($11_1 | 0) == 17) {
                             break block21
                            }
                            if (($11_1 | 0) != 10) {
                             break block13
                            }
                            $2_1 = HEAPU8[$3_1 + 96 | 0];
                            break block22;
                           }
                           $5_1 = HEAPU8[$3_1 + 96 | 0];
                           $11($10_1 + 8 | 0, $5_1);
                           if (HEAPU8[$10_1 + 57 | 0] == 1) {
                            if (($12_1 & 65535) != 14) {
                             break block13
                            }
                            $4_1 = Math_fround(252.0);
                            switch ($5_1 - 14 | 0) {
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
                           $7_1 = HEAPF32[$3_1 + 8 >> 2];
                           $4_1 = Math_fround(HEAP8[$3_1 + 80 | 0]);
                           if (($5_1 | 0) == 1) {
                            break block27
                           }
                           if (($5_1 | 0) != 13) {
                            $9_1 = HEAPF32[($15_1 + Math_imul($1_1 ^ 1, 108) | 0) + 8 >> 2];
                            if (($5_1 | 0) == 8) {
                             $2_1 = -6;
                             $5_1 = $12_1 & 65535;
                             while (1) {
                              if (!$2_1) {
                               break block13
                              }
                              $8_1 = $2_1 + 1051062 | 0;
                              $2_1 = $2_1 + 2 | 0;
                              if (($5_1 | 0) != HEAPU16[$8_1 >> 1]) {
                               continue
                              }
                              break;
                             };
                             $4_1 = $9_1 < Math_fround(44.0) ? Math_fround(44.0) : $9_1;
                             $24($0_1, $1_1, 13, $4_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $4_1, Math_fround(58.0), Math_fround(170.0), HEAP32[$10_1 + 52 >> 2] / 3 | 0, 11);
                             HEAP8[$0_1 + 368 | 0] = 9;
                             break block13;
                            }
                            $13_1 = global$0 - 48 | 0;
                            global$0 = $13_1;
                            $20_1 = $19($5_1, 10);
                            while (1) {
                             block28 : {
                              $60($13_1 + 4 | 0, $5_1, 10, $2_1);
                              $8_1 = HEAPU8[$13_1 + 44 | 0] == 2 ? $8_1 : $2_1;
                              $21_1 = $2_1 & 65535;
                              $16_1 = $20_1 & 65535;
                              if ($21_1 >>> 0 >= $16_1 >>> 0) {
                               break block28
                              }
                              $2_1 = ($16_1 >>> 0 > $21_1 >>> 0) + $2_1 | 0;
                              if ($16_1 >>> 0 >= ($2_1 & 65535) >>> 0) {
                               continue
                              }
                             }
                             break;
                            };
                            global$0 = $13_1 + 48 | 0;
                            $2_1 = $8_1 & 65535 ? $8_1 : 14;
                            if (HEAPU8[$3_1 + 81 | 0]) {
                             if (($11_1 + 6 & 65535) >>> 0 >= ($2_1 & 65535) >>> 0) {
                              break block13
                             }
                             $4_1 = $7_1 <= $9_1 ? Math_fround(1.0) : Math_fround(-1.0);
                             if (Math_fround(Math_abs($4_1)) < Math_fround(2147483648.0)) {
                              $2_1 = ~~$4_1
                             } else {
                              $2_1 = -2147483648
                             }
                             HEAP8[$3_1 + 80 | 0] = $4_1 == $4_1 ? ($4_1 > Math_fround(127.0) ? 127 : $4_1 >= Math_fround(-128.0) ? $2_1 : -128) : 0;
                             $2_1 = global$0 - 32 | 0;
                             global$0 = $2_1;
                             $14_1 = ($12_1 & 65535) >>> 0 < 8 ? Math_fround(26.0) : Math_fround(14.0);
                             if (!($14_1 >= Math_fround(0.0))) {
                              HEAPF32[$2_1 + 8 >> 2] = 0;
                              HEAPF32[$2_1 + 12 >> 2] = $14_1;
                              HEAP32[$2_1 + 24 >> 2] = $2_1 + 12;
                              HEAP32[$2_1 + 28 >> 2] = 3;
                              HEAP32[$2_1 + 16 >> 2] = $2_1 + 8;
                              HEAP32[$2_1 + 20 >> 2] = 3;
                              $113(1048827, $2_1 + 16 | 0, 1050464);
                              wasm2js_trap();
                             }
                             global$0 = $2_1 + 32 | 0;
                             $19_1 = $4_1;
                             $4_1 = Math_fround(Math_fround(Math_fround(Math_abs(Math_fround($9_1 - $7_1))) + Math_fround(-46.0)) * Math_fround(.30000001192092896));
                             $4_1 = $4_1 < Math_fround(0.0) ? Math_fround(0.0) : $4_1;
                             HEAPF32[$3_1 + 16 >> 2] = $19_1 * ($4_1 > $14_1 ? $14_1 : $4_1);
                             break block13;
                            }
                            $5_1 = $12_1 & 65535;
                            if (($5_1 | 0) == 3) {
                             break block29
                            }
                            if ($5_1 >>> 0 < 8) {
                             break block13
                            }
                            if (($11_1 + 6 & 65535) >>> 0 >= ($2_1 & 65535) >>> 0) {
                             break block13
                            }
                            $7_1 = Math_fround(Math_abs(HEAPF32[$3_1 + 16 >> 2]));
                            $7_1 = $7_1 != $7_1 ? Math_fround(3.5999999046325684) : $7_1;
                            HEAPF32[$3_1 + 16 >> 2] = ($7_1 > Math_fround(3.5999999046325684) ? $7_1 : Math_fround(3.5999999046325684)) * $4_1;
                            break block13;
                           }
                           HEAP32[$10_1 + 92 >> 2] = 0;
                           HEAP16[$10_1 + 88 >> 1] = 30;
                           HEAP32[$10_1 + 84 >> 2] = 1376268;
                           $8_1 = (Math_imul(HEAP32[$10_1 + 52 >> 2], 38) | 0) / 100 | 0;
                           $11_1 = $10_1 + 68 | 0;
                           $16_1 = $10_1 + 84 | 0;
                           $20_1 = $12_1 & 65535;
                           while (1) {
                            if (($20_1 | 0) == HEAPU16[$16_1 + ($13_1 << 1) >> 1]) {
                             HEAP32[$10_1 + 68 >> 2] = -1082130432;
                             HEAP32[$10_1 + 72 >> 2] = 1065353216;
                             $21_1 = $13_1 ? 1 : 2;
                             $9_1 = Math_fround(Math_fround(Math_fround($13_1 >>> 0) * Math_fround(74.0)) + Math_fround(62.0));
                             $2_1 = 0;
                             while (1) {
                              $5_1 = $2_1;
                              $4_1 = Math_fround($7_1 + Math_fround($9_1 * HEAPF32[$11_1 + ($2_1 << 2) >> 2]));
                              block30 : {
                               if (!($4_1 >= Math_fround(24.0))) {
                                break block30
                               }
                               if (!($4_1 <= Math_fround(1056.0))) {
                                break block30
                               }
                               $24($0_1, $1_1, 21, $4_1, Math_fround(58.0), Math_fround(126.0), $8_1, 4);
                               $2_1 = HEAP32[$0_1 + 8 >> 2];
                               if (!$2_1) {
                                break block30
                               }
                               $2_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($2_1, 40) | 0;
                               if (($2_1 | 0) == 40) {
                                break block30
                               }
                               HEAP8[$2_1 - 4 | 0] = $21_1;
                               HEAP8[$2_1 - 2 | 0] = 1;
                              }
                              $2_1 = 1;
                              if (!($5_1 & 1)) {
                               continue
                              }
                              break;
                             };
                             HEAP8[$0_1 + 368 | 0] = 9;
                            }
                            $13_1 = $13_1 + 1 | 0;
                            if (($13_1 | 0) != 3) {
                             continue
                            }
                            break;
                           };
                           break block13;
                          }
                          if (!HEAPU8[$3_1 + 81 | 0]) {
                           break block13
                          }
                          if (HEAP8[$3_1 + 97 | 0] & 1) {
                           break block13
                          }
                          $2_1 = 2;
                          if (HEAPU8[$3_1 + 96 | 0] != 2) {
                           break block13
                          }
                         }
                         $11($10_1 + 76 | 0, $2_1);
                         if (HEAPU8[$10_1 + 124 | 0] != 1) {
                          break block13
                         }
                         $25($0_1, $1_1);
                         break block13;
                        }
                        $26($10_1 + 76 | 0, $3_1);
                        if (HEAPU16[$10_1 + 76 >> 1] == 65535) {
                         break block13
                        }
                        $2_1 = HEAPU16[$10_1 + 86 >> 1];
                        $5_1 = HEAPU8[$10_1 + 85 | 0];
                        $8_1 = HEAPU8[$10_1 + 84 | 0];
                        $4_1 = HEAPF32[($15_1 + Math_imul($1_1 ^ 1, 108) | 0) + 8 >> 2];
                        if ($27($3_1)) {
                         $13_1 = HEAPU16[$3_1 + 68 >> 1];
                         HEAP16[$3_1 + 68 >> 1] = $13_1 >>> 0 <= 2 ? 2 : $13_1;
                        }
                        $7_1 = HEAPF32[$3_1 + 8 >> 2];
                        block37 : {
                         block38 : {
                          block34 : {
                           block36 : {
                            block32 : {
                             switch ($8_1 - 1 | 0) {
                             case 2:
                              if (($11_1 | 0) == 13) {
                               break block36
                              }
                              if (($11_1 | 0) != 35) {
                               break block13
                              }
                              $4_1 = $4_1 < Math_fround(44.0) ? Math_fround(44.0) : $4_1;
                              $24($0_1, $1_1, 45, $4_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $4_1, Math_fround(132.0), Math_fround(180.0), 237, 16);
                              break block13;
                             default:
                              $5_1 = $12_1 & 65535;
                              if (($5_1 | 0) == 6) {
                               break block37
                              }
                              if ($5_1 >>> 0 <= 13) {
                               break block38
                              }
                              if ($5_1 >>> 0 >= (Math_imul($2_1, 18) + 14 & 65534) >>> 0) {
                               break block38
                              }
                              if ((($11_1 - 13 & 65535) >>> 0) % 18 | 0) {
                               break block38
                              }
                              $2_1 = HEAPU8[$0_1 + 368 | 0];
                              HEAP8[$0_1 + 368 | 0] = $2_1 >>> 0 <= 10 ? 10 : $2_1;
                              HEAP32[$10_1 + 84 >> 2] = -1082130432;
                              HEAP32[$10_1 + 88 >> 2] = 1065353216;
                              $5_1 = $10_1 + 84 | 0;
                              $2_1 = 0;
                              while (1) {
                               $15($0_1, 4, Math_fround($7_1 + Math_fround(HEAPF32[$2_1 + $5_1 >> 2] * Math_fround(30.0))), Math_fround(292.0), 16);
                               $2_1 = $2_1 + 4 | 0;
                               if (($2_1 | 0) != 8) {
                                continue
                               }
                               break;
                              };
                              $16($0_1, 1050852, 4);
                              break block13;
                             case 0:
                              if (($12_1 & 65535) != 14) {
                               break block13
                              }
                              $24($0_1, $1_1, 42, $7_1, Math_fround(330.0), Math_fround(170.0), (($5_1 >>> 0 < 6 ? 500 : 530) >>> 0) / ($5_1 + 1 >>> 0) | 0, 6);
                              $2_1 = HEAP32[$0_1 + 8 >> 2];
                              block39 : {
                               if (!$2_1) {
                                break block39
                               }
                               $2_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($2_1, 40) | 0;
                               if (($2_1 | 0) == 40) {
                                break block39
                               }
                               HEAP8[$2_1 - 4 | 0] = $5_1;
                               HEAP16[$2_1 - 12 >> 1] = Math_imul($5_1, 10) + 14;
                              }
                              HEAP8[$0_1 + 368 | 0] = 10;
                              $16($0_1, 1051032, 4);
                              break block13;
                             case 1:
                              break block32;
                             case 3:
                              break block34;
                             };
                            }
                            if (($12_1 & 65535) >>> 0 <= 13) {
                             break block13
                            }
                            $8_1 = $11_1 - 13 | 0;
                            $5_1 = (($8_1 & 65535) >>> 0) / 5 | 0;
                            if ($8_1 - Math_imul($5_1, 5) & 65535) {
                             break block13
                            }
                            if ($2_1 >>> 0 <= $5_1 >>> 0) {
                             break block13
                            }
                            $4_1 = Math_fround(HEAP8[$3_1 + 80 | 0]);
                            $7_1 = Math_fround($7_1 - Math_fround(Math_fround(Math_imul(($5_1 >>> 0) % 3 | 0, 18) + 46 >>> 0) * $4_1));
                            $7_1 = $7_1 < Math_fround(4.0) ? Math_fround(4.0) : $7_1;
                            $7_1 = $7_1 > Math_fround(1076.0) ? Math_fround(1076.0) : $7_1;
                            $8_1 = (($2_1 >>> 0 < 7 ? 465 : 480) >>> 0) / ($2_1 + 1 >>> 0) | 0;
                            $2_1 = ($5_1 | 0) == ($2_1 - 1 & 65535);
                            $8_1 = $8_1 << $2_1;
                            $9_1 = Math_fround(Math_fround(HEAPF32[$3_1 + 12 >> 2] + Math_fround(-66.0)) - Math_fround(Math_imul($5_1 & 3, 26) >>> 0));
                            $14_1 = $2_1 ? Math_fround(92.0) : Math_fround(38.0);
                            $17_1 = Math_fround($14_1 * Math_fround(.800000011920929));
                            $2_1 = HEAP32[$0_1 + 8 >> 2];
                            if (($2_1 | 0) == HEAP32[$0_1 >> 2]) {
                             $28($0_1)
                            }
                            HEAP32[$0_1 + 8 >> 2] = $2_1 + 1;
                            $2_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($2_1, 40) | 0;
                            HEAP8[$2_1 + 39 | 0] = 0;
                            HEAP8[$2_1 + 35 | 0] = 43;
                            HEAP8[$2_1 + 36 | 0] = 1;
                            HEAP8[$2_1 + 37 | 0] = 0;
                            HEAP8[$2_1 + 38 | 0] = 1;
                            HEAP8[$2_1 + 34 | 0] = $1_1;
                            HEAP16[$2_1 + 32 >> 1] = 0;
                            HEAP32[$2_1 + 28 >> 2] = 110;
                            HEAP32[$2_1 + 24 >> 2] = $8_1;
                            HEAPF32[$2_1 + 20 >> 2] = $17_1;
                            HEAPF32[$2_1 + 16 >> 2] = $14_1;
                            HEAPF32[$2_1 + 12 >> 2] = Math_fround(Math_fround(($5_1 & 1) >>> 0) * Math_fround(1.2000000476837158)) + Math_fround(-2.4000000953674316);
                            HEAPF32[$2_1 + 8 >> 2] = $4_1 * Math_fround(7.0);
                            HEAPF32[$2_1 + 4 >> 2] = $9_1;
                            HEAPF32[$2_1 >> 2] = $7_1;
                            $16($0_1, 1050943, 10);
                            break block13;
                           }
                           HEAP32[$10_1 + 84 >> 2] = -1082130432;
                           HEAP32[$10_1 + 88 >> 2] = 1065353216;
                           $8_1 = $10_1 + 84 | 0;
                           $2_1 = 0;
                           while (1) {
                            $5_1 = $2_1;
                            $7_1 = HEAPF32[$8_1 + ($2_1 << 2) >> 2];
                            $24($0_1, $1_1, 44, Math_fround($4_1 + Math_fround($7_1 * Math_fround(250.0))), Math_fround(56.0), Math_fround(190.0), 59, 4);
                            $2_1 = HEAP32[$0_1 + 8 >> 2];
                            block40 : {
                             if (!$2_1) {
                              break block40
                             }
                             $2_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($2_1, 40) | 0;
                             if (($2_1 | 0) == 40) {
                              break block40
                             }
                             HEAP8[$2_1 - 4 | 0] = 2;
                             HEAPF32[$2_1 - 32 >> 2] = -$7_1;
                             HEAP16[$2_1 - 12 >> 1] = 42;
                            }
                            $2_1 = 1;
                            if (!($5_1 & 1)) {
                             continue
                            }
                            break;
                           };
                           HEAP8[$0_1 + 368 | 0] = 10;
                           $16($0_1, 1051036, 5);
                           break block13;
                          }
                          if (($12_1 & 65535) >>> 0 <= 13) {
                           break block13
                          }
                          $8_1 = $11_1 - 13 | 0;
                          $5_1 = (($8_1 & 65535) >>> 0) / 12 | 0;
                          if ($8_1 - Math_imul($5_1, 12) & 65535) {
                           break block13
                          }
                          if ($2_1 >>> 0 <= $5_1 >>> 0) {
                           break block13
                          }
                          $4_1 = $4_1 < Math_fround(44.0) ? Math_fround(44.0) : $4_1;
                          $5_1 = ($5_1 | 0) == ($2_1 - 1 & 65535);
                          $24($0_1, $1_1, 45, $4_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $4_1, $5_1 ? Math_fround(142.0) : Math_fround(74.0), Math_fround(180.0), (($2_1 >>> 0 < 5 ? 425 : 462) >>> 0) / ($2_1 + 1 >>> 0) << $5_1, 13);
                          HEAP8[$0_1 + 368 | 0] = 7;
                          break block13;
                         }
                         $5_1 = $11_1 - 8 | 0;
                         $8_1 = $5_1 & 65535;
                         if ($8_1 >>> 0 > 65521) {
                          break block13
                         }
                         $13_1 = $5_1;
                         $5_1 = ($8_1 >>> 0) / 18 | 0;
                         if ($13_1 - Math_imul($5_1, 18) & 65535) {
                          break block13
                         }
                         if ($2_1 >>> 0 <= $5_1 >>> 0) {
                          break block13
                         }
                         HEAP32[$3_1 + 16 >> 2] = 0;
                         $9_1 = $5_1 & 1 ? Math_fround(1.0) : Math_fround(-1.0);
                         $7_1 = Math_fround($4_1 + Math_fround(($4_1 >= $7_1 ? $9_1 : Math_fround(-$9_1)) * Math_fround(40.0)));
                         $9_1 = Math_fround(Math_fround($4_1 + $4_1) - $7_1);
                         $7_1 = $7_1 >= Math_fround(44.0) ? ($7_1 <= Math_fround(1036.0) ? $7_1 : $9_1) : $9_1;
                         HEAPF32[$3_1 + 8 >> 2] = $7_1;
                         HEAP8[$3_1 + 80 | 0] = $4_1 >= $7_1 ? 1 : -1;
                         $16($0_1, 1050828, 12);
                         break block13;
                        }
                        $16($0_1, 1050828, 12);
                        break block13;
                       }
                       $2_1 = $15_1 + Math_imul($1_1 ^ 1, 108) | 0;
                       $9_1 = HEAPF32[$2_1 + 8 >> 2];
                       block41 : {
                        if (HEAPU16[$2_1 + 68 >> 1]) {
                         break block41
                        }
                        $8_1 = HEAPU8[$2_1 + 95 | 0];
                        block42 : {
                         if ($8_1 >>> 0 > 22) {
                          break block42
                         }
                         if (1 << $8_1 & 6316032) {
                          break block41
                         }
                         if (($8_1 | 0) != 12) {
                          break block42
                         }
                         if (HEAPU8[$2_1 + 106 | 0]) {
                          break block41
                         }
                         if (HEAPU8[$2_1 + 84 | 0] > 3) {
                          break block41
                         }
                        }
                        $5_1 = HEAPF32[$2_1 + 12 >> 2] >= Math_fround(295.5) & HEAPF32[$2_1 + 20 >> 2] >= Math_fround(0.0) & ($8_1 | 0) != 10;
                       }
                       $7_1 = HEAPF32[$3_1 + 8 >> 2];
                       $8_1 = $7_1 <= $9_1;
                       $17_1 = HEAPF32[$3_1 + 12 >> 2];
                       $13_1 = HEAP8[$3_1 + 80 | 0];
                       if ($29($3_1)) {
                        $16_1 = HEAPU16[$3_1 + 68 >> 1];
                        HEAP16[$3_1 + 68 >> 1] = $16_1 >>> 0 <= 2 ? 2 : $16_1;
                       }
                       $4_1 = $8_1 ? Math_fround(1.0) : Math_fround(-1.0);
                       $14_1 = Math_fround($13_1 | 0);
                       block57 : {
                        block64 : {
                         block62 : {
                          block58 : {
                           block50 : {
                            block49 : {
                             block48 : {
                              block61 : {
                               block59 : {
                                block60 : {
                                 block46 : {
                                  block45 : {
                                   block43 : {
                                    block51 : {
                                     block47 : {
                                      block44 : {
                                       if (($22_1 | 0) != 29) {
                                        $8_1 = $10_1 + 76 | 0;
                                        $30($8_1, HEAPU8[$3_1 + 96 | 0]);
                                        $8_1 = $8_1 + (($22_1 | 0) == 28 ? 4 : 0) | 0;
                                        $13_1 = HEAPU16[$8_1 >> 1] | HEAPU16[$8_1 + 2 >> 1] << 16;
                                        $8_1 = $13_1 >>> 16 | 0;
                                        switch (($13_1 & 255) - 1 | 0) {
                                        case 0:
                                         break block43;
                                        case 1:
                                         break block44;
                                        case 2:
                                         break block45;
                                        case 3:
                                         break block46;
                                        case 4:
                                         break block47;
                                        case 5:
                                         break block48;
                                        case 6:
                                         break block49;
                                        case 7:
                                         break block50;
                                        default:
                                         break block51;
                                        };
                                       }
                                       $2_1 = HEAPU8[$3_1 + 81 | 0];
                                       $12($10_1 + 76 | 0, HEAPU8[$3_1 + 96 | 0]);
                                       $2_1 = $2_1 >>> 0 > 1 ? 482 : 268;
                                       block54 : {
                                        switch (HEAPU16[$10_1 + 76 >> 1] - 1 | 0) {
                                        default:
                                         $2_1 = $12_1 & 65535;
                                         if ($2_1 >>> 0 < 4) {
                                          break block13
                                         }
                                         if ($2_1 >>> 0 >= (Math_imul(HEAPU16[$10_1 + 80 >> 1], HEAPU16[$10_1 + 78 >> 1]) + 12 & 65535) >>> 0) {
                                          break block13
                                         }
                                         HEAP8[$3_1 + 80 | 0] = $4_1 == $4_1 ? ($4_1 > Math_fround(127.0) ? 127 : $4_1 >= Math_fround(-128.0) ? (Math_fround(Math_abs($4_1)) < Math_fround(2147483648.0) ? ~~$4_1 : -2147483648) : -128) : 0;
                                         $19_1 = $4_1;
                                         $4_1 = ($12_1 & 65535) >>> 0 < 12 ? Math_fround(26.0) : Math_fround(14.0);
                                         $7_1 = Math_fround(Math_fround(Math_fround(Math_abs(Math_fround($9_1 - $7_1))) + Math_fround(-46.0)) * Math_fround(.30000001192092896));
                                         $7_1 = $7_1 < Math_fround(0.0) ? Math_fround(0.0) : $7_1;
                                         HEAPF32[$3_1 + 16 >> 2] = $19_1 * ($4_1 < $7_1 ? $4_1 : $7_1);
                                         break block13;
                                        case 0:
                                         if (($12_1 & 65535) != 15) {
                                          break block13
                                         }
                                         $24($0_1, $1_1, 33, Math_fround($7_1 + Math_fround($14_1 * Math_fround(214.0))), Math_fround(372.0), Math_fround(86.0), ($2_1 << 1 >>> 0) / 9 | 0, 1);
                                         $2_1 = HEAP32[$0_1 + 8 >> 2];
                                         block56 : {
                                          if (!$2_1) {
                                           break block56
                                          }
                                          $2_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($2_1, 40) | 0;
                                          if (($2_1 | 0) == 40) {
                                           break block56
                                          }
                                          HEAP8[$2_1 - 4 | 0] = 6;
                                          HEAPF32[$2_1 - 36 >> 2] = $17_1 + Math_fround(-44.0);
                                          HEAP16[$2_1 - 12 >> 1] = 56;
                                         }
                                         HEAP8[$0_1 + 368 | 0] = 10;
                                         break block13;
                                        case 1:
                                         if (($12_1 & 65535) >>> 0 <= 11) {
                                          break block13
                                         }
                                         $5_1 = $11_1 - 11 | 0;
                                         if ($5_1 & 7) {
                                          break block13
                                         }
                                         $8_1 = ($5_1 & 65528) >>> 3 | 0;
                                         $5_1 = HEAPU16[$10_1 + 78 >> 1];
                                         if ($8_1 >>> 0 >= $5_1 >>> 0) {
                                          break block13
                                         }
                                         $4_1 = $9_1 < Math_fround(44.0) ? Math_fround(44.0) : $9_1;
                                         $8_1 = ($8_1 | 0) == ($5_1 - 1 & 65535);
                                         $24($0_1, $1_1, 34, $4_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $4_1, $8_1 ? Math_fround(92.0) : Math_fround(64.0), Math_fround(112.0), ($2_1 >>> 0) / ($5_1 + 1 >>> 0) << $8_1, 16);
                                         HEAP8[$0_1 + 368 | 0] = 7;
                                         break block13;
                                        case 2:
                                         break block54;
                                        };
                                       }
                                       $5_1 = 12;
                                       $2_1 = HEAPU16[$10_1 + 78 >> 1];
                                       if (($12_1 & 65535) >>> 0 >= 12) {
                                        $5_1 = ($11_1 - ((($11_1 - 11 & 65535) >>> 0) % 17 | 0) | 0) + 18 | 0
                                       }
                                       $8_1 = $5_1 & 65535;
                                       if (($8_1 | 0) != ($11_1 + 5 & 65535)) {
                                        break block57
                                       }
                                       if ($8_1 >>> 0 < (Math_imul($2_1, 17) + 12 & 65535) >>> 0) {
                                        break block58
                                       }
                                       break block57;
                                      }
                                      if (($11_1 - 5 & 65535) >>> 0 > 65527) {
                                       break block13
                                      }
                                      $2_1 = $12_1 & 65535;
                                      if ($2_1 >>> 0 >= (Math_imul($8_1, 7) + 8 & 65535) >>> 0) {
                                       break block13
                                      }
                                      HEAPF32[$3_1 + 16 >> 2] = $14_1 * Math_fround(3.799999952316284);
                                      if ($2_1 >>> 0 < 8) {
                                       break block13
                                      }
                                      if ((($11_1 - 7 & 65535) >>> 0) % 7 | 0) {
                                       break block13
                                      }
                                      $16($0_1, 1050840, 12);
                                      break block13;
                                     }
                                     $14_1 = Math_fround(0.0);
                                     $2_1 = $12_1 & 65535;
                                     if ($2_1 >>> 0 < 10) {
                                      break block59
                                     }
                                     if ($2_1 >>> 0 < 22) {
                                      break block60
                                     }
                                     if ($2_1 >>> 0 < 28) {
                                      break block59
                                     }
                                     break block61;
                                    }
                                    if (($12_1 & 65535) != 9) {
                                     break block13
                                    }
                                    HEAP32[$3_1 + 20 >> 2] = -1056754893;
                                    HEAP8[$3_1 + 80 | 0] = $4_1 == $4_1 ? ($4_1 > Math_fround(127.0) ? 127 : $4_1 >= Math_fround(-128.0) ? (Math_fround(Math_abs($4_1)) < Math_fround(2147483648.0) ? ~~$4_1 : -2147483648) : -128) : 0;
                                    $19_1 = $4_1;
                                    $4_1 = Math_fround(Math_fround(Math_fround(Math_abs(Math_fround($9_1 - $7_1))) + Math_fround(-30.0)) / Math_fround(24.0));
                                    $4_1 = $4_1 < Math_fround(1.0) ? Math_fround(1.0) : $4_1;
                                    HEAPF32[$3_1 + 16 >> 2] = $19_1 * ($4_1 > Math_fround(10.399999618530273) ? Math_fround(10.399999618530273) : $4_1);
                                    $16($0_1, 1050828, 12);
                                    break block13;
                                   }
                                   $2_1 = $12_1 & 65535;
                                   if (($2_1 | 0) == 3) {
                                    break block62
                                   }
                                   if ($2_1 >>> 0 < 7) {
                                    break block13
                                   }
                                   if ($2_1 >>> 0 <= 26) {
                                    HEAPF32[$3_1 + 16 >> 2] = $14_1 * Math_fround(8.199999809265137);
                                    if (!((($12_1 & 255) >>> 0) % 6 | 0)) {
                                     $15($0_1, 4, Math_fround($7_1 + Math_fround($14_1 * Math_fround(-18.0))), Math_fround($17_1 + Math_fround(-4.0)), 12)
                                    }
                                    if (($12_1 & 65535) != 9) {
                                     break block13
                                    }
                                    $16($0_1, 1051036, 5);
                                    break block13;
                                   }
                                   if (($2_1 | 0) != 27) {
                                    break block13
                                   }
                                   HEAP8[$3_1 + 85 | 0] = 0;
                                   break block13;
                                  }
                                  if (($12_1 & 65535) != 13) {
                                   break block13
                                  }
                                  $2_1 = HEAPU8[$0_1 + 368 | 0];
                                  HEAP8[$0_1 + 368 | 0] = $2_1 >>> 0 <= 10 ? 10 : $2_1;
                                  $15($0_1, 5, $7_1, Math_fround($17_1 + Math_fround(-46.0)), 18);
                                  HEAP32[$10_1 + 84 >> 2] = -1082130432;
                                  HEAP32[$10_1 + 88 >> 2] = 1065353216;
                                  $5_1 = $10_1 + 84 | 0;
                                  $2_1 = 0;
                                  while (1) {
                                   $15($0_1, 4, Math_fround($7_1 + Math_fround(HEAPF32[$2_1 + $5_1 >> 2] * Math_fround(50.0))), Math_fround(292.0), 16);
                                   $2_1 = $2_1 + 4 | 0;
                                   if (($2_1 | 0) != 8) {
                                    continue
                                   }
                                   break;
                                  };
                                  $16($0_1, 1051212, 5);
                                  break block13;
                                 }
                                 block63 : {
                                  $8_1 = $12_1 & 65535;
                                  if (($8_1 | 0) != 7) {
                                   if ($8_1 >>> 0 < 7) {
                                    break block13
                                   }
                                   if (!($8_1 >>> 0 < 23 & $5_1)) {
                                    break block63
                                   }
                                   break block64;
                                  }
                                  $16($0_1, 1051032, 4);
                                  if ($5_1) {
                                   break block64
                                  }
                                  break block13;
                                 }
                                 if (($8_1 | 0) != 24) {
                                  break block13
                                 }
                                 $16($0_1, 1050828, 12);
                                 break block13;
                                }
                                $9_1 = Math_fround(Math_fround($9_1 - $7_1) * Math_fround(.23999999463558197));
                                $9_1 = $9_1 < Math_fround(-24.0) ? Math_fround(-24.0) : $9_1;
                                $14_1 = $9_1 > Math_fround(24.0) ? Math_fround(24.0) : $9_1;
                               }
                               HEAPF32[$3_1 + 16 >> 2] = $14_1;
                              }
                              if (($11_1 | 0) != 27) {
                               if (($11_1 | 0) != 7) {
                                break block13
                               }
                               $15($0_1, 4, $7_1, Math_fround(292.0), 18);
                               $16($0_1, 1051036, 5);
                               break block13;
                              }
                              HEAP16[$3_1 + 68 >> 1] = 0;
                              HEAP8[$3_1 + 80 | 0] = $4_1 == $4_1 ? ($4_1 > Math_fround(127.0) ? 127 : $4_1 >= Math_fround(-128.0) ? (Math_fround(Math_abs($4_1)) < Math_fround(2147483648.0) ? ~~$4_1 : -2147483648) : -128) : 0;
                              $15($0_1, 4, Math_fround($7_1 + Math_fround(-16.0)), Math_fround(292.0), 18);
                              $15($0_1, 4, Math_fround($7_1 + Math_fround(16.0)), Math_fround(292.0), 18);
                              $2_1 = HEAPU8[$0_1 + 368 | 0];
                              HEAP8[$0_1 + 368 | 0] = $2_1 >>> 0 <= 8 ? 8 : $2_1;
                              $16($0_1, 1050852, 4);
                              break block13;
                             }
                             if (($12_1 & 65535) != 12) {
                              break block13
                             }
                             $24($0_1, $1_1, 31, Math_fround($7_1 + Math_fround($14_1 * Math_fround(78.0))), Math_fround(110.0), Math_fround(66.0), 52, 1);
                             $2_1 = HEAP32[$0_1 + 8 >> 2];
                             if (!$2_1) {
                              break block13
                             }
                             $2_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($2_1, 40) | 0;
                             if (($2_1 | 0) == 40) {
                              break block13
                             }
                             HEAP8[$2_1 - 4 | 0] = 3;
                             HEAPF32[$2_1 - 36 >> 2] = $17_1 + Math_fround(-40.0);
                             HEAP16[$2_1 - 12 >> 1] = 30;
                             break block13;
                            }
                            if (($12_1 & 65535) >>> 0 <= 10) {
                             break block13
                            }
                            $2_1 = $11_1 - 10 | 0;
                            $5_1 = (($2_1 & 65535) >>> 0) / 6 | 0;
                            if ($2_1 - Math_imul($5_1, 6) & 65535) {
                             break block13
                            }
                            if ($5_1 >>> 0 >= $8_1 >>> 0) {
                             break block13
                            }
                            $11_1 = $5_1 & 1;
                            $4_1 = Math_fround(Math_fround($17_1 + Math_fround(-52.0)) - Math_fround(Math_imul($11_1, 14) >>> 0));
                            $8_1 = 128 / ($8_1 >>> 0) | 0;
                            $2_1 = HEAP32[$0_1 + 8 >> 2];
                            if (($2_1 | 0) == HEAP32[$0_1 >> 2]) {
                             $28($0_1)
                            }
                            HEAP32[$0_1 + 8 >> 2] = $2_1 + 1;
                            $2_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($2_1, 40) | 0;
                            HEAP8[$2_1 + 39 | 0] = 0;
                            HEAP8[$2_1 + 35 | 0] = 32;
                            HEAP8[$2_1 + 36 | 0] = 1;
                            HEAP8[$2_1 + 37 | 0] = 0;
                            HEAP8[$2_1 + 38 | 0] = 0;
                            HEAP8[$2_1 + 34 | 0] = $1_1;
                            HEAP16[$2_1 + 32 >> 1] = 0;
                            HEAP32[$2_1 + 28 >> 2] = 112;
                            HEAP32[$2_1 + 24 >> 2] = $8_1;
                            HEAP32[$2_1 + 16 >> 2] = 1103101952;
                            HEAP32[$2_1 + 20 >> 2] = 1101004800;
                            HEAPF32[$2_1 + 12 >> 2] = $11_1 ? Math_fround(.800000011920929) : Math_fround(-1.399999976158142);
                            HEAPF32[$2_1 + 8 >> 2] = Math_fround(Math_fround(Math_fround($5_1 >>> 0) * Math_fround(.5)) + Math_fround(4.400000095367432)) * $14_1;
                            HEAPF32[$2_1 + 4 >> 2] = $4_1;
                            HEAPF32[$2_1 >> 2] = $7_1 + Math_fround($14_1 * Math_fround(26.0));
                            $16($0_1, 1050943, 10);
                            break block13;
                           }
                           if (($12_1 & 65535) != 9) {
                            break block13
                           }
                           HEAPF32[$3_1 + 16 >> 2] = $14_1 * Math_fround(2.5999999046325684);
                           $16($0_1, 1050828, 12);
                           break block13;
                          }
                          HEAP32[$3_1 + 16 >> 2] = 0;
                          $4_1 = Math_fround($4_1 * Math_fround(48.0));
                          $4_1 = Math_fround($9_1 - (($5_1 - 12 & 65535) >>> 0 < 17 ? $4_1 : Math_fround(-$4_1)));
                          $7_1 = Math_fround(Math_fround($9_1 + $9_1) - $4_1);
                          $4_1 = $4_1 >= Math_fround(44.0) ? ($4_1 <= Math_fround(1036.0) ? $4_1 : $7_1) : $7_1;
                          HEAPF32[$3_1 + 8 >> 2] = $4_1;
                          HEAP8[$3_1 + 80 | 0] = $4_1 <= $9_1 ? 1 : -1;
                          $15($0_1, 4, $4_1, Math_fround(292.0), 14);
                          $16($0_1, 1050828, 12);
                          break block57;
                         }
                         HEAP8[$3_1 + 85 | 0] = 1;
                         break block13;
                        }
                        $7_1 = Math_fround($9_1 - $7_1);
                        $9_1 = Math_fround(Math_abs($7_1));
                        if (!($9_1 > Math_fround(48.0))) {
                         break block13
                        }
                        if (!($9_1 < Math_fround(330.0))) {
                         break block13
                        }
                        if (!(Math_fround($7_1 * $14_1) > Math_fround(0.0))) {
                         break block13
                        }
                        $4_1 = Math_fround(HEAPF32[$2_1 + 8 >> 2] + Math_fround($4_1 * Math_fround(-7.400000095367432)));
                        $4_1 = $4_1 < Math_fround(44.0) ? Math_fround(44.0) : $4_1;
                        HEAPF32[$2_1 + 8 >> 2] = $4_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $4_1;
                        break block13;
                       }
                       if (($12_1 & 65535) != 4) {
                        break block13
                       }
                       $16($0_1, 1051032, 4);
                       break block13;
                      }
                      block67 : {
                       block66 : {
                        block65 : {
                         block68 : {
                          $4_1 = HEAPF32[$3_1 + 20 >> 2];
                          if (!(HEAPF32[$3_1 + 12 >> 2] >= Math_fround(295.5) & $4_1 >= Math_fround(0.0))) {
                           $2_1 = HEAP8[$3_1 + 80 | 0];
                           $31($10_1 + 76 | 0, HEAPU8[$3_1 + 96 | 0]);
                           $7_1 = Math_fround($2_1 | 0);
                           switch (HEAPU16[$10_1 + 76 >> 1] - 1 | 0) {
                           case 0:
                            break block65;
                           case 1:
                            break block66;
                           case 2:
                            break block67;
                           default:
                            break block68;
                           };
                          }
                          HEAP32[$3_1 + 16 >> 2] = 0;
                          break block13;
                         }
                         if (($12_1 & 65535) != 8) {
                          break block13
                         }
                         HEAPF32[$3_1 + 20 >> 2] = HEAPF32[$10_1 + 84 >> 2];
                         HEAPF32[$3_1 + 16 >> 2] = HEAPF32[$10_1 + 80 >> 2] * $7_1;
                         $16($0_1, 1050828, 12);
                         break block13;
                        }
                        if (($12_1 & 65535) != 8) {
                         break block13
                        }
                        HEAP32[$3_1 + 20 >> 2] = 1095761920;
                        HEAPF32[$3_1 + 16 >> 2] = $7_1 * Math_fround(1.399999976158142);
                        $16($0_1, 1050828, 12);
                        break block13;
                       }
                       $2_1 = $12_1 & 65535;
                       if ($2_1 >>> 0 <= 7) {
                        break block13
                       }
                       if ($2_1 >>> 0 >= (Math_imul(HEAPU16[$10_1 + 78 >> 1], 6) + 8 & 65534) >>> 0) {
                        break block13
                       }
                       HEAP32[$3_1 + 20 >> 2] = 1050253722;
                       HEAPF32[$3_1 + 16 >> 2] = $7_1 * Math_fround(3.5999999046325684);
                       if ((($11_1 - 7 & 65535) >>> 0) % 6 | 0) {
                        break block13
                       }
                       $16($0_1, 1050840, 12);
                       break block13;
                      }
                      $5_1 = $12_1 & 65535;
                      $2_1 = HEAPU16[$10_1 + 78 >> 1];
                      if ($5_1 >>> 0 < (($2_1 << 3) + 8 & 65528) >>> 0) {
                       $4_1 = $4_1 != $4_1 ? Math_fround(.20000000298023224) : $4_1;
                       HEAPF32[$3_1 + 20 >> 2] = $4_1 < Math_fround(.20000000298023224) ? $4_1 : Math_fround(.20000000298023224);
                      }
                      if ($5_1 >>> 0 < 8) {
                       break block13
                      }
                      if ($12_1 & 7) {
                       break block13
                      }
                      $5_1 = $11_1 - 7 | 0;
                      if (($5_1 & 65528) >>> 3 >>> 0 >= $2_1 >>> 0) {
                       break block13
                      }
                      $25($0_1, $1_1);
                      $4_1 = HEAPF32[$3_1 + 12 >> 2];
                      $8_1 = HEAP8[$3_1 + 80 | 0];
                      $11_1 = $32(HEAPU8[$3_1 + 96 | 0]);
                      $2_1 = HEAP32[$0_1 + 8 >> 2];
                      if (!$2_1) {
                       break block13
                      }
                      $2_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($2_1, 40) | 0;
                      if (($2_1 | 0) == 40) {
                       break block13
                      }
                      HEAP32[$2_1 - 28 >> 2] = 1087163597;
                      HEAP32[$2_1 - 16 >> 2] = $11_1;
                      HEAPF32[$2_1 - 36 >> 2] = $4_1 + Math_fround(-30.0);
                      HEAPF32[$2_1 - 32 >> 2] = ($5_1 & 65535 ? Math_fround(8.399999618530273) : Math_fround(6.0)) * Math_fround($8_1 | 0);
                      if (HEAPU8[$3_1 + 97 | 0] != 1) {
                       break block13
                      }
                      $5_1 = $2_1 - 24 | 0;
                      HEAP32[$5_1 >> 2] = 1103101952;
                      HEAP32[$5_1 + 4 >> 2] = 1101004800;
                      $2_1 = $2_1 - 5 | 0;
                      HEAP8[$2_1 | 0] = 32;
                      HEAP8[$2_1 + 1 | 0] = 1;
                      break block13;
                     }
                     $7_1 = HEAPF32[($15_1 + Math_imul($1_1 ^ 1, 108) | 0) + 8 >> 2];
                     $2_1 = HEAPU8[$3_1 + 96 | 0];
                     $33($10_1 + 76 | 0, $2_1);
                     block72 : {
                      block77 : {
                       block76 : {
                        block73 : {
                         block70 : {
                          switch (HEAPU8[$10_1 + 76 | 0] - 1 | 0) {
                          default:
                           $5_1 = $12_1 & 65535;
                           if ($5_1 >>> 0 < 4) {
                            break block13
                           }
                           $8_1 = HEAPU16[$10_1 + 80 >> 1];
                           if ($5_1 >>> 0 >= (Math_imul($8_1, HEAPU16[$10_1 + 78 >> 1]) + 12 & 65535) >>> 0) {
                            break block13
                           }
                           $9_1 = HEAPF32[$3_1 + 8 >> 2];
                           $4_1 = $9_1 <= $7_1 ? Math_fround(1.0) : Math_fround(-1.0);
                           $13_1 = $5_1 >>> 0 < 12;
                           if ($13_1) {
                            break block72
                           }
                           if (($2_1 | 0) != 2) {
                            break block72
                           }
                           if (!$8_1) {
                            break block73
                           }
                           if ((($11_1 - 11 & 65535) >>> 0) % ($8_1 >>> 0) | 0) {
                            break block72
                           }
                           $9_1 = Math_fround($4_1 * Math_fround(46.0));
                           block74 : {
                            block75 : {
                             if (($5_1 | 0) == 12) {
                              $7_1 = Math_fround($7_1 - $9_1);
                              if (!($7_1 >= Math_fround(44.0))) {
                               break block74
                              }
                              if (!($7_1 <= Math_fround(1036.0))) {
                               break block74
                              }
                              HEAPF32[$3_1 + 8 >> 2] = $7_1;
                              break block75;
                             }
                             $7_1 = Math_fround($7_1 + $9_1);
                             if (!($7_1 >= Math_fround(44.0))) {
                              break block74
                             }
                             if (!($7_1 <= Math_fround(1036.0))) {
                              break block74
                             }
                             HEAPF32[$3_1 + 8 >> 2] = $7_1;
                             $4_1 = Math_fround(-$4_1);
                            }
                            HEAP8[$3_1 + 80 | 0] = $4_1 == $4_1 ? ($4_1 > Math_fround(127.0) ? 127 : $4_1 >= Math_fround(-128.0) ? (Math_fround(Math_abs($4_1)) < Math_fround(2147483648.0) ? ~~$4_1 : -2147483648) : -128) : 0;
                           }
                           HEAP32[$3_1 + 16 >> 2] = 0;
                           $16($0_1, 1051032, 4);
                           break block13;
                          case 0:
                           if (($12_1 & 65535) >>> 0 <= 11) {
                            break block13
                           }
                           $8_1 = HEAPU16[$10_1 + 80 >> 1];
                           if (!$8_1) {
                            break block76
                           }
                           $11_1 = $11_1 - 11 | 0;
                           $5_1 = (($11_1 & 65535) >>> 0) / ($8_1 >>> 0) | 0;
                           if ($11_1 - Math_imul($5_1, $8_1) & 65535) {
                            break block13
                           }
                           $8_1 = HEAPU16[$10_1 + 78 >> 1];
                           if ($8_1 >>> 0 <= $5_1 >>> 0) {
                            break block13
                           }
                           $4_1 = $7_1 < Math_fround(44.0) ? Math_fround(44.0) : $7_1;
                           $5_1 = ($5_1 | 0) == ($8_1 - 1 & 65535);
                           $24($0_1, $1_1, 9, $4_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $4_1, $5_1 ? Math_fround(92.0) : Math_fround(62.0), Math_fround(130.0), HEAPU32[($2_1 << 2) + 1054840 >> 2] / ($8_1 + 1 >>> 0) << $5_1, 15);
                           HEAP8[$0_1 + 368 | 0] = 8;
                           break block13;
                          case 1:
                           break block70;
                          };
                         }
                         if (($12_1 & 65535) != 12) {
                          break block13
                         }
                         $5_1 = HEAPU8[$10_1 + 77 | 0];
                         if (!$5_1) {
                          break block77
                         }
                         $4_1 = $7_1 < Math_fround(44.0) ? Math_fround(44.0) : $7_1;
                         $24($0_1, $1_1, 10, $4_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $4_1, Math_fround(128.0), Math_fround(150.0), ((HEAP32[($2_1 << 2) + 1054840 >> 2] & 65535) >>> 0) / ($5_1 >>> 0) | 0, 17);
                         $2_1 = HEAP32[$0_1 + 8 >> 2];
                         if (!$2_1) {
                          break block13
                         }
                         $2_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($2_1, 40) | 0;
                         if (($2_1 | 0) == 40) {
                          break block13
                         }
                         HEAP8[$2_1 - 4 | 0] = $5_1;
                         HEAP16[$2_1 - 12 >> 1] = Math_imul($5_1, 10) + 25;
                         break block13;
                        }
                        $133(1051584);
                        wasm2js_trap();
                       }
                       $133(1051600);
                       wasm2js_trap();
                      }
                      $132(1051616);
                      wasm2js_trap();
                     }
                     HEAP8[$3_1 + 80 | 0] = $4_1 == $4_1 ? ($4_1 > Math_fround(127.0) ? 127 : $4_1 >= Math_fround(-128.0) ? (Math_fround(Math_abs($4_1)) < Math_fround(2147483648.0) ? ~~$4_1 : -2147483648) : -128) : 0;
                     $19_1 = $4_1;
                     $4_1 = $13_1 ? Math_fround(26.0) : Math_fround(14.0);
                     $7_1 = Math_fround(Math_fround(Math_fround(Math_abs(Math_fround($7_1 - $9_1))) + Math_fround(-46.0)) * Math_fround(.30000001192092896));
                     $7_1 = $7_1 < Math_fround(0.0) ? Math_fround(0.0) : $7_1;
                     HEAPF32[$3_1 + 16 >> 2] = $19_1 * ($4_1 < $7_1 ? $4_1 : $7_1);
                     break block13;
                    }
                    if (($12_1 & 65535) != 20) {
                     break block13
                    }
                    HEAP32[$3_1 + 36 >> 2] = 0;
                    HEAP8[$3_1 + 97 | 0] = HEAPU8[$3_1 + 98 | 0];
                    $2_1 = HEAPU8[$3_1 + 100 | 0];
                    HEAP8[$3_1 + 99 | 0] = $2_1;
                    $5_1 = HEAPU8[$3_1 + 81 | 0] + 1 | 0;
                    HEAP8[$3_1 + 81 | 0] = $5_1;
                    $5_1 = $5_1 & 255;
                    $8_1 = $5_1 - 1 | 0;
                    if ($8_1 >>> 0 <= 2) {
                     $2_1 = HEAPU16[Math_imul($8_1, 12) + 1051448 >> 1] + ($2_1 & 1 ? 180 : 0) | 0
                    } else {
                     $2_1 = 0
                    }
                    HEAP16[$3_1 + 60 >> 1] = $2_1;
                    if ($5_1 >>> 0 >= 2) {
                     HEAP32[$3_1 + 32 >> 2] = 100
                    }
                    $4_1 = HEAPF32[$3_1 + 8 >> 2];
                    $7_1 = HEAPF32[$3_1 + 12 >> 2];
                    $15($0_1, 5, $4_1, Math_fround($7_1 + Math_fround(-42.0)), 24);
                    $15($0_1, 4, $4_1, Math_fround($7_1 + Math_fround(-6.0)), 14);
                    $2_1 = HEAPU8[$3_1 + 99 | 0];
                    HEAP8[$0_1 + 368 | 0] = $2_1 ? 18 : 13;
                    HEAP8[$0_1 + 366 | 0] = $2_1 ? 14 : 9;
                    $2_1 = $15_1 + Math_imul($1_1 ^ 1, 108) | 0;
                    $7_1 = HEAPF32[$2_1 + 8 >> 2];
                    if (Math_fround(Math_abs(Math_fround($7_1 - $4_1))) > Math_fround(150.0)) {
                     break block13
                    }
                    if (HEAPU16[$2_1 + 68 >> 1]) {
                     break block13
                    }
                    $5_1 = HEAPU8[$2_1 + 95 | 0];
                    block78 : {
                     if ($5_1 >>> 0 > 22) {
                      break block78
                     }
                     if (1 << $5_1 & 6316032) {
                      break block13
                     }
                     if (($5_1 | 0) != 12) {
                      break block78
                     }
                     if (HEAPU8[$2_1 + 106 | 0]) {
                      break block13
                     }
                     if (HEAPU8[$2_1 + 84 | 0] > 3) {
                      break block13
                     }
                    }
                    $4_1 = $4_1 <= $7_1 ? Math_fround(10.0) : Math_fround(-10.0);
                    block79 : {
                     if (!(HEAPF32[$2_1 + 12 >> 2] >= Math_fround(295.5))) {
                      break block79
                     }
                     if (!(HEAPF32[$2_1 + 20 >> 2] >= Math_fround(0.0))) {
                      break block79
                     }
                     HEAP16[$2_1 + 102 >> 1] = 0;
                     HEAP8[$2_1 + 82 | 0] = 0;
                     HEAP16[$2_1 + 62 >> 1] = 0;
                     HEAP16[$2_1 + 64 >> 1] = 0;
                     HEAP8[$2_1 + 95 | 0] = 11;
                     HEAP8[$2_1 + 85 | 0] = 0;
                     HEAP16[$2_1 + 76 >> 1] = 0;
                     HEAP16[$2_1 + 66 >> 1] = 12;
                     HEAP32[$2_1 + 44 >> 2] = HEAP32[$2_1 + 44 >> 2] + 1;
                    }
                    HEAPF32[$2_1 + 16 >> 2] = $4_1;
                    HEAP16[$2_1 + 70 >> 1] = 0;
                    break block13;
                   }
                   $2_1 = $1_1 ^ 1;
                   block81 : {
                    block83 : {
                     block82 : {
                      block80 : {
                       if (($12_1 & 65535) == 4) {
                        $5_1 = $15_1 + Math_imul($2_1, 108) | 0;
                        if (HEAPU8[$5_1 + 95 | 0] == 20) {
                         break block80
                        }
                        if (!$34($0_1, $1_1)) {
                         break block81
                        }
                        if (HEAPU8[$5_1 + 1 | 0]) {
                         break block80
                        }
                        HEAP16[$5_1 + 102 >> 1] = 0;
                        HEAP8[$5_1 + 82 | 0] = 0;
                        HEAP16[$5_1 + 62 >> 1] = 0;
                        HEAP16[$5_1 + 64 >> 1] = 0;
                        HEAP8[$5_1 + 95 | 0] = 21;
                        HEAP8[$5_1 + 85 | 0] = 0;
                        HEAP32[$5_1 + 16 >> 2] = 0;
                        HEAP8[$3_1 + 103 | 0] = 1;
                        HEAP16[$3_1 + 64 >> 1] = 38;
                        HEAP32[$5_1 + 44 >> 2] = HEAP32[$5_1 + 44 >> 2] + 1;
                        $16($0_1, 1051062, 5);
                       }
                       if (HEAPU8[$3_1 + 103 | 0] != 1) {
                        break block81
                       }
                       if (($11_1 - 4 & 65535) >>> 0 > 6) {
                        break block82
                       }
                       if (HEAPU8[($15_1 + Math_imul($2_1, 108) | 0) + 1 | 0]) {
                        break block80
                       }
                       $9_1 = HEAPF32[$3_1 + 8 >> 2];
                       $4_1 = Math_fround(HEAP8[$3_1 + 86 | 0]);
                       break block83;
                      }
                      $11_1 = global$0 - 16 | 0;
                      global$0 = $11_1;
                      HEAP32[$11_1 + 8 >> 2] = $1_1;
                      HEAP32[$11_1 + 12 >> 2] = $2_1;
                      $13_1 = $0_1 + 120 | 0;
                      $20_1 = $11_1 + 8 | 0;
                      block85 : {
                       block84 : {
                        while (1) {
                         $16_1 = HEAP32[$20_1 + ($21_1 << 2) >> 2];
                         if ($16_1 >>> 0 >= 2) {
                          break block84
                         }
                         $5_1 = $13_1 + Math_imul($16_1, 108) | 0;
                         HEAP8[$5_1 + 95 | 0] = 11;
                         HEAP16[$5_1 + 102 >> 1] = 0;
                         HEAP8[$5_1 + 82 | 0] = 0;
                         HEAP8[$5_1 + 85 | 0] = 0;
                         HEAP16[$5_1 + 76 >> 1] = 0;
                         HEAP16[$5_1 + 62 >> 1] = 0;
                         HEAP16[$5_1 + 64 >> 1] = 0;
                         HEAP16[$5_1 + 66 >> 1] = 10;
                         HEAP16[$5_1 + 68 >> 1] = 10;
                         HEAP8[$5_1 + 89 | 0] = 3;
                         HEAP8[$5_1 + 90 | 0] = 54;
                         HEAP32[$5_1 >> 2] = 0;
                         HEAP32[$5_1 + 4 >> 2] = 0;
                         $21_1 = 1;
                         HEAP32[$5_1 + 44 >> 2] = HEAP32[$5_1 + 44 >> 2] + 1;
                         HEAPF32[$5_1 + 16 >> 2] = HEAPF32[$5_1 + 8 >> 2] >= HEAPF32[($13_1 + Math_imul(1 - $16_1 | 0, 108) | 0) + 8 >> 2] ? Math_fround(7.0) : Math_fround(-7.0);
                         $5_1 = $8_1;
                         $8_1 = 1;
                         if (!$5_1) {
                          continue
                         }
                         break;
                        };
                        HEAP8[$0_1 + 366 | 0] = 6;
                        $15($0_1, 2, Math_fround(Math_fround(HEAPF32[($13_1 + Math_imul($1_1, 108) | 0) + 8 >> 2] + HEAPF32[($13_1 + Math_imul($2_1, 108) | 0) + 8 >> 2]) * Math_fround(.5)), Math_fround(250.0), 14);
                        $16($0_1, 1050911, 4);
                        global$0 = $11_1 + 16 | 0;
                        break block85;
                       }
                       $117($16_1, 2, 1050916);
                       wasm2js_trap();
                      }
                      break block81;
                     }
                     $9_1 = HEAPF32[$3_1 + 8 >> 2];
                     $4_1 = Math_fround(HEAP8[$3_1 + 86 | 0]);
                     $5_1 = $12_1 & 65535;
                     if ($5_1 >>> 0 < 18) {
                      break block83
                     }
                     if (($5_1 | 0) != 18) {
                      break block81
                     }
                     $11($10_1 + 76 | 0, HEAPU8[$3_1 + 96 | 0]);
                     $8_1 = $35($3_1, (HEAP32[$10_1 + 100 >> 2] / 2 | 0) + 70 | 0);
                     $5_1 = $15_1 + Math_imul($2_1, 108) | 0;
                     $7_1 = Math_fround($9_1 + Math_fround($4_1 * Math_fround(44.0)));
                     $7_1 = $7_1 < Math_fround(44.0) ? Math_fround(44.0) : $7_1;
                     $7_1 = $7_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $7_1;
                     HEAPF32[$5_1 + 8 >> 2] = $7_1;
                     HEAP16[$5_1 + 76 >> 1] = 1;
                     HEAP8[$5_1 + 95 | 0] = 12;
                     HEAP8[$5_1 + 88 | 0] = 8;
                     HEAP32[$5_1 + 52 >> 2] = $8_1;
                     HEAP32[$5_1 + 48 >> 2] = $8_1;
                     HEAP16[$5_1 + 102 >> 1] = 0;
                     HEAP8[$5_1 + 82 | 0] = 0;
                     HEAP16[$5_1 + 62 >> 1] = 0;
                     HEAP16[$5_1 + 64 >> 1] = 0;
                     HEAP8[$5_1 + 106 | 0] = 0;
                     HEAP16[$5_1 + 84 >> 1] = 4;
                     HEAP32[$5_1 + 20 >> 2] = -1060320051;
                     HEAPF32[$5_1 + 16 >> 2] = $4_1 * Math_fround(6.0);
                     HEAP32[$5_1 + 44 >> 2] = HEAP32[$5_1 + 44 >> 2] + 1;
                     $11_1 = HEAP32[$5_1 + 24 >> 2] - $8_1 | 0;
                     HEAP32[$5_1 + 24 >> 2] = ($11_1 | 0) > 0 ? $11_1 : 0;
                     $11_1 = HEAP32[$5_1 + 32 >> 2] + 8 | 0;
                     $11_1 = ($11_1 | 0) > 0 ? $11_1 : 0;
                     HEAP32[$5_1 + 32 >> 2] = ($11_1 | 0) >= 100 ? 100 : $11_1;
                     $4_1 = HEAPF32[$5_1 + 12 >> 2];
                     $5_1 = HEAP32[$3_1 + 32 >> 2] + 10 | 0;
                     $5_1 = ($5_1 | 0) > 0 ? $5_1 : 0;
                     HEAP32[$3_1 + 32 >> 2] = ($5_1 | 0) >= 100 ? 100 : $5_1;
                     $36($0_1, $1_1, $2_1, $8_1);
                     if (!$1_1) {
                      HEAP32[$0_1 + 344 >> 2] = $8_1 + HEAP32[$0_1 + 344 >> 2]
                     }
                     HEAP8[$0_1 + 368 | 0] = 9;
                     HEAP8[$0_1 + 366 | 0] = 7;
                     $15($0_1, 1, $7_1, Math_fround($4_1 + Math_fround(-40.0)), 16);
                     $16($0_1, 1051067, 9);
                     break block81;
                    }
                    $2_1 = $15_1 + Math_imul($2_1, 108) | 0;
                    $7_1 = Math_fround(HEAP8[$3_1 + 80 | 0]);
                    if (Math_fround(Math_abs($7_1)) < Math_fround(2147483648.0)) {
                     $5_1 = ~~$7_1
                    } else {
                     $5_1 = -2147483648
                    }
                    HEAP8[$2_1 + 80 | 0] = 0 - ($7_1 == $7_1 ? ($7_1 > Math_fround(127.0) ? 127 : $7_1 >= Math_fround(-128.0) ? $5_1 : -128) : 0);
                    $14_1 = HEAPF32[$2_1 + 8 >> 2];
                    $4_1 = Math_fround($9_1 + Math_fround((($12_1 & 65535) >>> 0 < 12 ? $7_1 : $4_1) * Math_fround(30.0)));
                    $4_1 = $4_1 < Math_fround(44.0) ? Math_fround(44.0) : $4_1;
                    HEAPF32[$2_1 + 8 >> 2] = $14_1 + Math_fround(Math_fround(($4_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $4_1) - $14_1) * Math_fround(.3499999940395355));
                   }
                   if (HEAPU8[$3_1 + 95 | 0] != 20) {
                    break block86
                   }
                   break block13;
                  }
                  $9_1 = HEAPF32[($15_1 + Math_imul($1_1 ^ 1, 108) | 0) + 8 >> 2];
                  $14_1 = HEAPF32[$3_1 + 12 >> 2];
                  $4_1 = HEAPF32[$3_1 + 8 >> 2];
                  $7_1 = Math_fround(HEAP8[$3_1 + 80 | 0]);
                  block108 : {
                   block109 : {
                    block101 : {
                     block112 : {
                      block113 : {
                       block114 : {
                        block98 : {
                         block97 : {
                          block96 : {
                           block95 : {
                            block107 : {
                             block93 : {
                              block106 : {
                               block91 : {
                                block90 : {
                                 block89 : {
                                  block105 : {
                                   block87 : {
                                    switch (HEAPU8[$3_1 + 96 | 0] - 1 | 0) {
                                    case 1:
                                     if (($11_1 | 0) == 6) {
                                      break block105
                                     }
                                     if (($11_1 | 0) != 12) {
                                      break block13
                                     }
                                     $17_1 = $4_1 <= $9_1 ? Math_fround(50.0) : Math_fround(-50.0);
                                     $7_1 = Math_fround($9_1 + $17_1);
                                     $17_1 = Math_fround($9_1 - $17_1);
                                     $7_1 = $7_1 >= Math_fround(44.0) ? ($7_1 <= Math_fround(1036.0) ? $7_1 : $17_1) : $17_1;
                                     HEAPF32[$3_1 + 8 >> 2] = $7_1;
                                     HEAP8[$3_1 + 80 | 0] = $7_1 <= $9_1 ? 1 : -1;
                                     $19_1 = $4_1;
                                     $4_1 = Math_fround($14_1 + Math_fround(-42.0));
                                     $15($0_1, 5, $19_1, $4_1, 14);
                                     $15($0_1, 5, $7_1, $4_1, 14);
                                     $16($0_1, 1051032, 4);
                                     break block13;
                                    case 5:
                                     if (!$11_1) {
                                      break block106
                                     }
                                     if (($11_1 | 0) != 14) {
                                      break block13
                                     }
                                     HEAP32[$3_1 + 20 >> 2] = 1091567616;
                                     HEAPF32[$3_1 + 16 >> 2] = $7_1 * Math_fround(5.400000095367432);
                                     $16($0_1, 1051036, 5);
                                     break block13;
                                    case 7:
                                     if (($11_1 | 0) == 3) {
                                      break block107
                                     }
                                     if (($11_1 | 0) != 17) {
                                      break block13
                                     }
                                     $2_1 = HEAPU8[$0_1 + 368 | 0];
                                     HEAP8[$0_1 + 368 | 0] = $2_1 >>> 0 <= 8 ? 8 : $2_1;
                                     HEAP32[$10_1 + 84 >> 2] = -1082130432;
                                     HEAP32[$10_1 + 88 >> 2] = 1065353216;
                                     $5_1 = $10_1 + 84 | 0;
                                     $2_1 = 0;
                                     while (1) {
                                      $7_1 = HEAPF32[$2_1 + $5_1 >> 2];
                                      $15($0_1, 4, Math_fround($4_1 + Math_fround($7_1 * Math_fround(40.0))), Math_fround(292.0), 14);
                                      $15($0_1, 4, Math_fround($4_1 + Math_fround($7_1 * Math_fround(84.0))), Math_fround(292.0), 18);
                                      $2_1 = $2_1 + 4 | 0;
                                      if (($2_1 | 0) != 8) {
                                       continue
                                      }
                                      break;
                                     };
                                     $16($0_1, 1050852, 4);
                                     break block13;
                                    case 12:
                                     if (($11_1 | 0) == 2) {
                                      break block108
                                     }
                                     if (($11_1 | 0) == 9) {
                                      break block109
                                     }
                                     if (($11_1 | 0) != 15) {
                                      break block13
                                     }
                                     HEAP8[$3_1 + 85 | 0] = 0;
                                     break block13;
                                    case 13:
                                     if (($12_1 & 65535) != 9) {
                                      break block13
                                     }
                                     while (1) {
                                      $2_1 = $5_1;
                                      $9_1 = Math_fround($4_1 + Math_fround($7_1 * Math_fround((Math_imul($2_1, 72) + 70 & 65534) >>> 0)));
                                      block110 : {
                                       if (!($9_1 >= Math_fround(24.0))) {
                                        break block110
                                       }
                                       if (!($9_1 <= Math_fround(1056.0))) {
                                        break block110
                                       }
                                       $24($0_1, $1_1, 23, $9_1, Math_fround(36.0), Math_fround(104.0), 76, Math_imul($2_1, 9) + 8 | 0);
                                      }
                                      $5_1 = $2_1 + 1 | 0;
                                      if (($2_1 & 65535) >>> 0 < 2) {
                                       continue
                                      }
                                      break;
                                     };
                                     break block13;
                                    case 15:
                                     if (($12_1 & 65535) != 9) {
                                      break block13
                                     }
                                     while (1) {
                                      $2_1 = $5_1;
                                      $9_1 = Math_fround($4_1 + Math_fround($7_1 * Math_fround((Math_imul($2_1, 58) - -64 & 65534) >>> 0)));
                                      block111 : {
                                       if (!($9_1 >= Math_fround(24.0))) {
                                        break block111
                                       }
                                       if (!($9_1 <= Math_fround(1056.0))) {
                                        break block111
                                       }
                                       $24($0_1, $1_1, 28, $9_1, Math_fround(44.0), Math_fround(66.0), 74, Math_imul($2_1, 9) + 6 | 0);
                                      }
                                      $5_1 = $2_1 + 1 | 0;
                                      if (($2_1 & 65535) >>> 0 < 2) {
                                       continue
                                      }
                                      break;
                                     };
                                     break block13;
                                    case 16:
                                     if (($11_1 | 0) == 2) {
                                      break block112
                                     }
                                     if (($11_1 | 0) == 10) {
                                      break block113
                                     }
                                     if (($11_1 | 0) != 15) {
                                      break block13
                                     }
                                     HEAP8[$3_1 + 85 | 0] = 0;
                                     break block13;
                                    case 14:
                                     break block101;
                                    case 0:
                                     break block87;
                                    case 2:
                                     break block89;
                                    case 3:
                                     break block90;
                                    case 4:
                                     break block91;
                                    case 6:
                                     break block93;
                                    case 8:
                                     break block95;
                                    case 9:
                                     break block96;
                                    case 10:
                                     break block97;
                                    case 11:
                                     break block98;
                                    default:
                                     break block104;
                                    };
                                   }
                                   $2_1 = $12_1 & 65535;
                                   if (($2_1 | 0) == 3) {
                                    break block114
                                   }
                                   if ($2_1 >>> 0 < 4) {
                                    break block13
                                   }
                                   if ($2_1 >>> 0 <= 20) {
                                    HEAPF32[$3_1 + 16 >> 2] = $7_1 * Math_fround(7.599999904632568);
                                    if ((($12_1 & 255) >>> 0) % 6 | 0) {
                                     break block13
                                    }
                                    $15($0_1, 4, Math_fround($4_1 + Math_fround($7_1 * Math_fround(-18.0))), Math_fround($14_1 + Math_fround(-4.0)), 12);
                                    break block13;
                                   }
                                   if (($2_1 | 0) != 21) {
                                    break block13
                                   }
                                   HEAP8[$3_1 + 85 | 0] = 0;
                                   break block13;
                                  }
                                  HEAP16[$3_1 + 68 >> 1] = 9;
                                  break block13;
                                 }
                                 if (($12_1 & 65535) != 5) {
                                  break block13
                                 }
                                 $16($0_1, 1050828, 12);
                                 break block13;
                                }
                                if (($12_1 & 65535) != 8) {
                                 break block13
                                }
                                $4_1 = $9_1 < Math_fround(44.0) ? Math_fround(44.0) : $9_1;
                                $24($0_1, $1_1, 5, $4_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $4_1, Math_fround(40.0), Math_fround(112.0), 96, 20);
                                break block13;
                               }
                               if (($12_1 & 65535) != 10) {
                                break block13
                               }
                               $4_1 = Math_fround($4_1 + Math_fround($7_1 * Math_fround(150.0)));
                               $4_1 = $4_1 < Math_fround(44.0) ? Math_fround(44.0) : $4_1;
                               $24($0_1, $1_1, 6, $4_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $4_1, Math_fround(46.0), Math_fround(70.0), 74, 34);
                               break block13;
                              }
                              HEAP32[$3_1 + 20 >> 2] = -1054238310;
                              HEAPF32[$3_1 + 16 >> 2] = $7_1 * Math_fround(3.200000047683716);
                              break block13;
                             }
                             if (($12_1 & 65535) != 9) {
                              break block13
                             }
                             $5_1 = HEAPU8[$3_1 + 81 | 0] ? 5 : 3;
                             while (1) {
                              $9_1 = Math_fround($4_1 + Math_fround(Math_fround(Math_fround(Math_fround(($2_1 & 65535) >>> 0) * Math_fround(46.0)) + Math_fround(62.0)) * $7_1));
                              block115 : {
                               if (!($9_1 >= Math_fround(24.0))) {
                                break block115
                               }
                               if (!($9_1 <= Math_fround(1056.0))) {
                                break block115
                               }
                               $24($0_1, $1_1, 11, $9_1, Math_fround(34.0), Math_fround(76.0), 72, Math_imul($2_1, 6) + 4 | 0);
                              }
                              $2_1 = $2_1 + 1 | 0;
                              if ($5_1 >>> 0 > ($2_1 & 65535) >>> 0) {
                               continue
                              }
                              break;
                             };
                             break block13;
                            }
                            HEAP32[$3_1 + 20 >> 2] = -1063465779;
                            break block13;
                           }
                           if (($12_1 & 65535) != 9) {
                            break block13
                           }
                           $2_1 = HEAPU8[$3_1 + 81 | 0];
                           $5_1 = $2_1 ? 8 : 4;
                           $2_1 = $2_1 ? 1051048 : 1051044;
                           while (1) {
                            $9_1 = Math_fround($4_1 + Math_fround(Math_fround(HEAPF32[$2_1 >> 2] * $7_1) * Math_fround(66.0)));
                            $9_1 = $9_1 < Math_fround(44.0) ? Math_fround(44.0) : $9_1;
                            $24($0_1, $1_1, 15, $9_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $9_1, Math_fround(26.0), Math_fround(104.0), 70, 10);
                            $8_1 = HEAP32[$0_1 + 8 >> 2];
                            block116 : {
                             if (!$8_1) {
                              break block116
                             }
                             $8_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($8_1, 40) | 0;
                             if (($8_1 | 0) == 40) {
                              break block116
                             }
                             HEAP16[$8_1 - 12 >> 1] = 120;
                            }
                            $2_1 = $2_1 + 4 | 0;
                            $5_1 = $5_1 - 4 | 0;
                            if ($5_1) {
                             continue
                            }
                            break;
                           };
                           break block13;
                          }
                          if (($12_1 & 65535) != 10) {
                           break block13
                          }
                          HEAP16[$10_1 + 96 >> 1] = 30;
                          HEAP32[$10_1 + 92 >> 2] = 1119354880;
                          HEAP16[$10_1 + 88 >> 1] = 20;
                          HEAP32[$10_1 + 84 >> 2] = 0;
                          $8_1 = $10_1 + 84 | 0;
                          while (1) {
                           $5_1 = $2_1;
                           $2_1 = $8_1 + ($2_1 << 3) | 0;
                           $4_1 = Math_fround($9_1 + Math_fround(HEAPF32[$2_1 >> 2] * $7_1));
                           block117 : {
                            if (!($4_1 >= Math_fround(44.0))) {
                             break block117
                            }
                            if (!($4_1 <= Math_fround(1036.0))) {
                             break block117
                            }
                            $24($0_1, $1_1, 16, $4_1, Math_fround(46.0), Math_fround(120.0), 72, HEAPU16[$2_1 + 4 >> 1]);
                           }
                           $2_1 = 1;
                           if (!($5_1 & 1)) {
                            continue
                           }
                           break;
                          };
                          break block13;
                         }
                         if (($12_1 & 65535) != 9) {
                          break block13
                         }
                         HEAP32[$3_1 + 20 >> 2] = -1056545178;
                         $7_1 = $4_1 <= $9_1 ? Math_fround(1.0) : Math_fround(-1.0);
                         if (Math_fround(Math_abs($7_1)) < Math_fround(2147483648.0)) {
                          $2_1 = ~~$7_1
                         } else {
                          $2_1 = -2147483648
                         }
                         HEAP8[$3_1 + 80 | 0] = $7_1 == $7_1 ? ($7_1 > Math_fround(127.0) ? 127 : $7_1 >= Math_fround(-128.0) ? $2_1 : -128) : 0;
                         $4_1 = Math_fround(Math_fround(Math_fround(Math_abs(Math_fround($9_1 - $4_1))) + Math_fround(-30.0)) / Math_fround(25.0));
                         $4_1 = $4_1 < Math_fround(1.0) ? Math_fround(1.0) : $4_1;
                         HEAPF32[$3_1 + 16 >> 2] = $7_1 * ($4_1 > Math_fround(9.5) ? Math_fround(9.5) : $4_1);
                         $16($0_1, 1050828, 12);
                         break block13;
                        }
                        if (($12_1 & 65535) != 10) {
                         break block13
                        }
                        $9_1 = Math_fround(104.0);
                        $2_1 = 1;
                        $8_1 = HEAPU8[$3_1 + 81 | 0];
                        while (1) {
                         $5_1 = $2_1;
                         $9_1 = Math_fround($4_1 + Math_fround($9_1 * $7_1));
                         block118 : {
                          if (!($9_1 >= Math_fround(44.0))) {
                           break block118
                          }
                          if (!($9_1 <= Math_fround(1036.0))) {
                           break block118
                          }
                          $24($0_1, $1_1, 20, $9_1, Math_fround(56.0), Math_fround(20.0), 84, 16);
                          $2_1 = HEAP32[$0_1 + 8 >> 2];
                          if (!$2_1) {
                           break block118
                          }
                          $2_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($2_1, 40) | 0;
                          if (($2_1 | 0) == 40) {
                           break block118
                          }
                          HEAP16[$2_1 - 12 >> 1] = 116;
                         }
                         $2_1 = 0;
                         $9_1 = Math_fround(200.0);
                         if ($5_1 & ($8_1 | 0) != 0) {
                          continue
                         }
                         break;
                        };
                        break block13;
                       }
                       HEAP8[$3_1 + 85 | 0] = 1;
                       break block13;
                      }
                      HEAP16[$10_1 + 96 >> 1] = 13;
                      HEAP32[$10_1 + 92 >> 2] = 1123811328;
                      HEAP16[$10_1 + 88 >> 1] = 4;
                      HEAP32[$10_1 + 84 >> 2] = 1115947008;
                      $8_1 = $10_1 + 84 | 0;
                      while (1) {
                       $5_1 = $2_1;
                       $2_1 = $8_1 + ($2_1 << 3) | 0;
                       $9_1 = Math_fround($4_1 + Math_fround(HEAPF32[$2_1 >> 2] * $7_1));
                       block119 : {
                        if (!($9_1 >= Math_fround(24.0))) {
                         break block119
                        }
                        if (!($9_1 <= Math_fround(1056.0))) {
                         break block119
                        }
                        $24($0_1, $1_1, 30, $9_1, Math_fround(44.0), Math_fround(108.0), 82, HEAPU16[$2_1 + 4 >> 1]);
                       }
                       $2_1 = 1;
                       if (!($5_1 & 1)) {
                        continue
                       }
                       break;
                      };
                      break block13;
                     }
                     HEAP8[$3_1 + 85 | 0] = 1;
                     break block13;
                    }
                    if (($12_1 & 65535) != 10) {
                     break block13
                    }
                    HEAP16[$10_1 + 96 >> 1] = 28;
                    HEAP32[$10_1 + 92 >> 2] = -1029177344;
                    HEAP16[$10_1 + 88 >> 1] = 18;
                    HEAP32[$10_1 + 84 >> 2] = 0;
                    $8_1 = $10_1 + 84 | 0;
                    while (1) {
                     $5_1 = $2_1;
                     $2_1 = $8_1 + ($2_1 << 3) | 0;
                     $4_1 = Math_fround($9_1 + Math_fround(HEAPF32[$2_1 >> 2] * $7_1));
                     block120 : {
                      if (!($4_1 >= Math_fround(44.0))) {
                       break block120
                      }
                      if (!($4_1 <= Math_fround(1036.0))) {
                       break block120
                      }
                      $24($0_1, $1_1, 26, $4_1, Math_fround(48.0), Math_fround(92.0), 78, HEAPU16[$2_1 + 4 >> 1]);
                     }
                     $2_1 = 1;
                     if (!($5_1 & 1)) {
                      continue
                     }
                     break;
                    };
                    break block13;
                   }
                   HEAP16[$10_1 + 96 >> 1] = 12;
                   HEAP32[$10_1 + 92 >> 2] = 1120665600;
                   HEAP16[$10_1 + 88 >> 1] = 4;
                   HEAP32[$10_1 + 84 >> 2] = 1113587712;
                   $8_1 = $10_1 + 84 | 0;
                   while (1) {
                    $5_1 = $2_1;
                    $2_1 = $8_1 + ($2_1 << 3) | 0;
                    $9_1 = Math_fround($4_1 + Math_fround(HEAPF32[$2_1 >> 2] * $7_1));
                    block121 : {
                     if (!($9_1 >= Math_fround(24.0))) {
                      break block121
                     }
                     if (!($9_1 <= Math_fround(1056.0))) {
                      break block121
                     }
                     $24($0_1, $1_1, 21, $9_1, Math_fround(40.0), Math_fround(84.0), 80, HEAPU16[$2_1 + 4 >> 1]);
                    }
                    $2_1 = 1;
                    if (!($5_1 & 1)) {
                     continue
                    }
                    break;
                   };
                   break block13;
                  }
                  HEAP8[$3_1 + 85 | 0] = 1;
                  break block13;
                 }
                 $2_1 = 29;
                 break block122;
                }
                $8_1 = 24;
                break block123;
               }
               $2_1 = $5_1;
               if (($2_1 | 0) == 3) {
                break block122
               }
               $8_1 = 17;
               if (($2_1 | 0) == 9) {
                break block123
               }
              }
              $8_1 = 4;
             }
             $2_1 = $8_1;
             $4_1 = Math_fround(HEAPF32[$3_1 + 12 >> 2] + Math_fround(-46.0));
            }
            $11_1 = HEAP8[$3_1 + 80 | 0];
            $7_1 = HEAPF32[$3_1 + 8 >> 2];
            $11($10_1 + 76 | 0, $5_1);
            $13_1 = HEAP32[$10_1 + 120 >> 2];
            $8_1 = HEAP32[$0_1 + 8 >> 2];
            if (($8_1 | 0) == HEAP32[$0_1 >> 2]) {
             $28($0_1)
            }
            HEAP8[$0_1 + 368 | 0] = 9;
            HEAP32[$0_1 + 8 >> 2] = $8_1 + 1;
            $8_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($8_1, 40) | 0;
            HEAP32[$8_1 + 36 >> 2] = 65539;
            HEAP8[$8_1 + 35 | 0] = $2_1;
            HEAP8[$8_1 + 34 | 0] = $1_1;
            HEAP16[$8_1 + 32 >> 1] = 0;
            HEAP32[$8_1 + 28 >> 2] = 110;
            HEAP32[$8_1 + 24 >> 2] = ($13_1 | 0) / 3;
            HEAP32[$8_1 + 12 >> 2] = 0;
            HEAP32[$8_1 + 16 >> 2] = 1112539136;
            HEAPF32[$8_1 + 4 >> 2] = $4_1;
            $2_1 = ($5_1 | 0) == 3 | ($5_1 | 0) == 16;
            HEAPF32[$8_1 + 20 >> 2] = $2_1 ? Math_fround(88.0) : Math_fround(56.0);
            $4_1 = Math_fround($11_1 | 0);
            HEAPF32[$8_1 + 8 >> 2] = ($2_1 ? Math_fround(8.0) : Math_fround(7.0)) * $4_1;
            HEAPF32[$8_1 >> 2] = Math_fround($4_1 * Math_fround(44.0)) + $7_1;
            $16($0_1, 1050943, 10);
            break block13;
           }
           $8_1 = $12_1 & 65535;
           if (($8_1 | 0) == 6) {
            HEAPF32[$3_1 + 16 >> 2] = $4_1 * Math_fround(7.0)
           }
           $5_1 = 0;
           HEAP32[$10_1 + 92 >> 2] = 0;
           HEAP16[$10_1 + 88 >> 1] = 30;
           HEAP32[$10_1 + 84 >> 2] = 1441806;
           $11_1 = (Math_imul(HEAP32[$10_1 + 52 >> 2], 42) | 0) / 100 | 0;
           $2_1 = $10_1 + 84 | 0;
           while (1) {
            block124 : {
             if (($8_1 | 0) != HEAPU16[$2_1 >> 1]) {
              break block124
             }
             $9_1 = Math_fround($7_1 + Math_fround(Math_fround(Math_fround(Math_fround($5_1 >>> 0) * Math_fround(78.0)) + Math_fround(84.0)) * $4_1));
             if (!($9_1 >= Math_fround(24.0))) {
              break block124
             }
             if (!($9_1 <= Math_fround(1056.0))) {
              break block124
             }
             $24($0_1, $1_1, 8, $9_1, Math_fround(44.0), Math_fround(120.0), $11_1, 3);
             HEAP8[$0_1 + 368 | 0] = 9;
            }
            $2_1 = $2_1 + 2 | 0;
            $5_1 = $5_1 + 1 | 0;
            if (($5_1 | 0) != 3) {
             continue
            }
            break;
           };
           break block13;
          }
          HEAPF32[$3_1 + 16 >> 2] = $4_1 * Math_fround(9.5);
          break block13;
         }
         if (($12_1 & 65535) != 4) {
          break block13
         }
         HEAP32[$3_1 + 20 >> 2] = -1052770304;
         $16($0_1, 1050828, 12);
        }
        $26($10_1 + 76 | 0, $3_1);
        block125 : {
         $16_1 = HEAPU16[$10_1 + 76 >> 1];
         if (($16_1 | 0) == 65535) {
          break block125
         }
         $20_1 = HEAPU16[$10_1 + 82 >> 1];
         $21_1 = HEAPU16[$10_1 + 80 >> 1];
         $26_1 = HEAPU16[$10_1 + 78 >> 1];
         $2_1 = 13;
         block127 : {
          block128 : {
           block126 : {
            block129 : {
             $5_1 = HEAPU8[$3_1 + 95 | 0];
             switch ($5_1 - 19 | 0) {
             case 1:
             case 2:
             case 3:
             case 4:
             case 5:
             case 6:
              break block125;
             case 0:
             case 9:
              break block126;
             case 7:
              break block127;
             case 8:
              break block128;
             default:
              break block129;
             };
            }
            if (($5_1 | 0) == 9) {
             break block128
            }
            break block125;
           }
           $23_1 = 1;
          }
          $2_1 = ((Math_imul(HEAPU16[$3_1 + 64 >> 1], 5) & 65535) >>> 0) / 9 | 0;
         }
         if (($12_1 & 65535) != ($2_1 | 0)) {
          break block125
         }
         $11_1 = HEAP32[$0_1 + 8 >> 2];
         $5_1 = Math_imul($11_1, 40);
         $13_1 = HEAP32[$0_1 + 4 >> 2];
         $2_1 = $13_1;
         while (1) {
          if ($5_1) {
           $5_1 = $5_1 - 40 | 0;
           $8_1 = $2_1;
           $2_1 = $2_1 + 40 | 0;
           if (HEAPU8[$8_1 + 34 | 0] != ($1_1 | 0)) {
            continue
           }
           if ((HEAPU8[$8_1 + 35 | 0] - 35 & 255) >>> 0 >= 7) {
            continue
           }
           break block125;
          }
          break;
         };
         $4_1 = HEAPF32[($15_1 + Math_imul($1_1 ^ 1, 108) | 0) + 8 >> 2];
         $4_1 = $4_1 < Math_fround(44.0) ? Math_fround(44.0) : $4_1;
         $14_1 = $4_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $4_1;
         $8_1 = $23_1 ? $20_1 : $26_1;
         $9_1 = HEAPF32[$3_1 + 12 >> 2];
         $7_1 = HEAPF32[$3_1 + 8 >> 2];
         $4_1 = Math_fround(HEAP8[$3_1 + 80 | 0]);
         block138 : {
          block130 : {
           switch ((($23_1 ? $21_1 : $16_1) & 65535) - 1 | 0) {
           case 3:
            if (!($8_1 & 65535)) {
             break block138
            }
            $7_1 = Math_fround(Math_fround(($8_1 - 1 & 65535) >>> 0) * Math_fround(.5));
            $2_1 = 0;
            while (1) {
             $4_1 = Math_fround($14_1 + Math_fround(Math_fround(Math_fround(($2_1 & 65535) >>> 0) - $7_1) * Math_fround(54.0)));
             block139 : {
              if (!($4_1 >= Math_fround(24.0))) {
               break block139
              }
              if (!($4_1 <= Math_fround(1056.0))) {
               break block139
              }
              $24($0_1, $1_1, 38, $4_1, Math_fround(42.0), Math_fround(96.0), 72, Math_imul($2_1, 6) + 13 | 0);
             }
             $2_1 = $2_1 + 1 | 0;
             if (($2_1 & 65535) >>> 0 < ($8_1 & 65535) >>> 0) {
              continue
             }
             break;
            };
            break block138;
           case 1:
            $20_1 = $8_1 & 65535;
            if (!$20_1) {
             break block138
            }
            $5_1 = Math_imul($11_1, 40);
            $14_1 = Math_fround($9_1 + Math_fround(-50.0));
            $17_1 = Math_fround($4_1 * Math_fround(9.199999809265137));
            $21_1 = 88 / ($20_1 >>> 0) | 0;
            $24_1 = Math_fround(Math_fround(($8_1 - 1 & 65535) >>> 0) * Math_fround(.5));
            $2_1 = 0;
            $8_1 = $11_1;
            while (1) {
             $9_1 = Math_fround(Math_fround(($2_1 & 65535) >>> 0) - $24_1);
             $19_1 = Math_fround($9_1 * Math_fround(.699999988079071));
             if (HEAP32[$0_1 >> 2] == ($8_1 | 0)) {
              $28($0_1);
              $13_1 = HEAP32[$0_1 + 4 >> 2];
             }
             $15_1 = $5_1 + $13_1 | 0;
             HEAPF32[$15_1 >> 2] = $7_1 + Math_fround(Math_fround(Math_fround(Math_fround(Math_abs($9_1)) * Math_fround(-8.0)) + Math_fround(30.0)) * $4_1);
             $8_1 = $8_1 + 1 | 0;
             HEAP32[$0_1 + 8 >> 2] = $8_1;
             HEAP8[$15_1 + 39 | 0] = $23_1;
             $16_1 = $15_1 + 35 | 0;
             HEAP8[$16_1 | 0] = 36;
             HEAP8[$16_1 + 1 | 0] = 1;
             HEAP8[$16_1 + 2 | 0] = 0;
             HEAP8[$16_1 + 3 | 0] = 0;
             HEAP8[$15_1 + 34 | 0] = $1_1;
             HEAP16[$15_1 + 32 >> 1] = 4;
             HEAP32[$15_1 + 28 >> 2] = 58;
             HEAP32[$15_1 + 24 >> 2] = $21_1;
             $16_1 = $15_1 + 16 | 0;
             HEAP32[$16_1 >> 2] = 1105199104;
             HEAP32[$16_1 + 4 >> 2] = 1101004800;
             HEAPF32[$15_1 + 12 >> 2] = $19_1;
             HEAPF32[$15_1 + 8 >> 2] = $17_1;
             HEAPF32[$15_1 + 4 >> 2] = $14_1 + Math_fround($9_1 * Math_fround(12.0));
             $5_1 = $5_1 + 40 | 0;
             $2_1 = $2_1 + 1 | 0;
             if ($20_1 >>> 0 > ($2_1 & 65535) >>> 0) {
              continue
             }
             break;
            };
            break block138;
           default:
            $24($0_1, $1_1, 35, $14_1, Math_fround(46.0), Math_fround(116.0), 80, 14);
            break block138;
           case 2:
            if (($11_1 | 0) == HEAP32[$0_1 >> 2]) {
             $28($0_1);
             $13_1 = HEAP32[$0_1 + 4 >> 2];
            }
            HEAP32[$0_1 + 8 >> 2] = $11_1 + 1;
            $2_1 = Math_imul($11_1, 40) + $13_1 | 0;
            HEAP8[$2_1 + 39 | 0] = $23_1;
            HEAP8[$2_1 + 35 | 0] = 37;
            HEAP8[$2_1 + 36 | 0] = 1;
            HEAP8[$2_1 + 37 | 0] = 0;
            HEAP8[$2_1 + 38 | 0] = 0;
            HEAP8[$2_1 + 34 | 0] = $1_1;
            HEAP16[$2_1 + 32 >> 1] = 4;
            HEAP32[$2_1 + 28 >> 2] = 74;
            HEAP32[$2_1 + 20 >> 2] = 1117257728;
            HEAP32[$2_1 + 24 >> 2] = 80;
            HEAP32[$2_1 + 12 >> 2] = 0;
            HEAP32[$2_1 + 16 >> 2] = 1108869120;
            HEAPF32[$2_1 + 8 >> 2] = $4_1 * Math_fround(6.0);
            HEAP32[$2_1 + 4 >> 2] = 1132527616;
            HEAPF32[$2_1 >> 2] = $7_1 + Math_fround($4_1 * Math_fround(40.0));
            break block138;
           case 4:
            $24($0_1, $1_1, 39, $7_1, Math_fround(128.0), Math_fround(108.0), 40, 3);
            $2_1 = HEAP32[$0_1 + 8 >> 2];
            if (!$2_1) {
             break block138
            }
            $2_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($2_1, 40) | 0;
            if (($2_1 | 0) == 40) {
             break block138
            }
            HEAP8[$2_1 - 4 | 0] = 2;
            HEAPF32[$2_1 - 36 >> 2] = $9_1 + Math_fround(-44.0);
            HEAP16[$2_1 - 12 >> 1] = 52;
            break block138;
           case 5:
            $4_1 = Math_fround($7_1 + Math_fround($4_1 * Math_fround(78.0)));
            $4_1 = $4_1 < Math_fround(44.0) ? Math_fround(44.0) : $4_1;
            $24($0_1, $1_1, 40, $4_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $4_1, Math_fround(48.0), Math_fround(26.0), 80, 16);
            $2_1 = HEAP32[$0_1 + 8 >> 2];
            if (!$2_1) {
             break block138
            }
            $2_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($2_1, 40) | 0;
            if (($2_1 | 0) == 40) {
             break block138
            }
            HEAP16[$2_1 - 12 >> 1] = 190;
            break block138;
           case 6:
            if (($11_1 | 0) == HEAP32[$0_1 >> 2]) {
             $28($0_1);
             $13_1 = HEAP32[$0_1 + 4 >> 2];
            }
            HEAP32[$0_1 + 8 >> 2] = $11_1 + 1;
            $2_1 = Math_imul($11_1, 40) + $13_1 | 0;
            HEAP8[$2_1 + 39 | 0] = $23_1;
            HEAP8[$2_1 + 35 | 0] = 41;
            HEAP8[$2_1 + 36 | 0] = 2;
            HEAP8[$2_1 + 37 | 0] = 0;
            HEAP8[$2_1 + 38 | 0] = 0;
            HEAP8[$2_1 + 34 | 0] = $1_1;
            HEAP16[$2_1 + 32 >> 1] = 4;
            HEAP32[$2_1 + 28 >> 2] = 120;
            HEAP32[$2_1 + 20 >> 2] = 1104150528;
            HEAP32[$2_1 + 24 >> 2] = 48;
            HEAP32[$2_1 + 12 >> 2] = 0;
            HEAP32[$2_1 + 16 >> 2] = 1107820544;
            HEAPF32[$2_1 + 8 >> 2] = $4_1 * Math_fround(12.0);
            HEAPF32[$2_1 + 4 >> 2] = $9_1 + Math_fround(-46.0);
            HEAPF32[$2_1 >> 2] = $7_1 + Math_fround($4_1 * Math_fround(32.0));
            break block138;
           case 0:
            break block130;
           };
          }
          HEAP32[$10_1 + 84 >> 2] = -1082130432;
          HEAP32[$10_1 + 88 >> 2] = 1065353216;
          $8_1 = $10_1 + 84 | 0;
          $2_1 = 0;
          while (1) {
           $5_1 = $2_1;
           $4_1 = Math_fround($7_1 + Math_fround(HEAPF32[$8_1 + ($2_1 << 2) >> 2] * Math_fround(62.0)));
           block140 : {
            if (!($4_1 >= Math_fround(24.0))) {
             break block140
            }
            if (!($4_1 <= Math_fround(1056.0))) {
             break block140
            }
            $24($0_1, $1_1, 35, $4_1, Math_fround(48.0), Math_fround(104.0), 80, 6);
           }
           $2_1 = 1;
           if (!($5_1 & 1)) {
            continue
           }
           break;
          };
         }
         $2_1 = HEAP32[$0_1 + 8 >> 2];
         if ($2_1 >>> 0 >= $11_1 >>> 0) {
          if (($2_1 | 0) != ($11_1 | 0)) {
           $5_1 = Math_imul($2_1, 40);
           $2_1 = Math_imul($11_1, 40);
           $5_1 = $5_1 - $2_1 | 0;
           $2_1 = ($2_1 + HEAP32[$0_1 + 4 >> 2] | 0) + 39 | 0;
           while (1) {
            HEAP8[$2_1 | 0] = $23_1;
            $2_1 = $2_1 + 40 | 0;
            $5_1 = $5_1 - 40 | 0;
            if ($5_1) {
             continue
            }
            break;
           };
          }
          $16($0_1, 1050943, 10);
          break block125;
         }
         $116($11_1, $2_1, $2_1, 1051800);
         wasm2js_trap();
        }
        block141 : {
         if (($12_1 & 65535) >>> 0 < 8) {
          break block141
         }
         if (($22_1 | 0) != 4) {
          break block141
         }
         $4_1 = Math_fround(HEAPF32[$3_1 + 16 >> 2] * Math_fround(.800000011920929));
         HEAPF32[$3_1 + 16 >> 2] = $4_1;
         if (!(Math_fround($4_1 * Math_fround(HEAP8[$3_1 + 80 | 0])) > Math_fround(0.0))) {
          break block141
         }
         if ($37($0_1, $1_1, $25_1)) {
          break block86
         }
        }
        block151 : {
         block156 : {
          block155 : {
           block142 : {
            if (HEAPU8[$3_1 + 102 | 0] != 1) {
             break block142
            }
            $2_1 = HEAPF32[$3_1 + 12 >> 2] >= Math_fround(295.5) & HEAPF32[$3_1 + 20 >> 2] >= Math_fround(0.0);
            block149 : {
             block148 : {
              block146 : {
               block145 : {
                block153 : {
                 block152 : {
                  block154 : {
                   block144 : {
                    switch ($22_1 - 7 | 0) {
                    default:
                     switch ($22_1 - 27 | 0) {
                     case 0:
                      break block148;
                     case 1:
                      break block149;
                     default:
                      break block142;
                     };
                    case 0:
                    case 1:
                    case 8:
                     if (!$2_1) {
                      break block142
                     }
                     block150 : {
                      if (HEAP32[$3_1 + 32 >> 2] < 100) {
                       break block150
                      }
                      if (HEAPU8[$3_1 + 4 | 0]) {
                       break block151
                      }
                      if (!HEAPU8[$3_1 + 2 | 0]) {
                       break block150
                      }
                      if (HEAPU8[$3_1 + 3 | 0]) {
                       break block151
                      }
                     }
                     $2_1 = $25_1 & 8;
                     if (HEAPU8[$3_1 + 97 | 0]) {
                      break block152
                     }
                     if (!HEAPU8[$3_1 + 2 | 0]) {
                      break block153
                     }
                     if (HEAPU16[$3_1 + 74 >> 1]) {
                      break block153
                     }
                     if (!$2_1) {
                      break block154
                     }
                     if (!$17($0_1, $1_1)) {
                      break block153
                     }
                     $18($0_1, $1_1);
                     break block86;
                    case 3:
                    case 4:
                    case 5:
                    case 6:
                    case 7:
                    case 9:
                    case 11:
                     break block142;
                    case 2:
                     break block144;
                    case 10:
                     break block145;
                    case 12:
                     break block146;
                    };
                   }
                   if (!$2_1) {
                    break block142
                   }
                   if (HEAPU8[$3_1 + 103 | 0] != 1) {
                    break block142
                   }
                   if (HEAP32[$3_1 + 32 >> 2] < 100) {
                    break block142
                   }
                   if (HEAPU8[$3_1 + 4 | 0]) {
                    break block151
                   }
                   if (!HEAPU8[$3_1 + 2 | 0]) {
                    break block142
                   }
                   if (!HEAPU8[$3_1 + 3 | 0]) {
                    break block142
                   }
                   break block151;
                  }
                  if (!$14($0_1, $1_1)) {
                   break block153
                  }
                  $38($0_1, $1_1);
                  break block86;
                 }
                 $5_1 = ($2_1 | 0) != 0;
                 if ($39($0_1, $1_1, $5_1)) {
                  break block155
                 }
                }
                if (($22_1 | 0) == 8) {
                 break block142
                }
                if (HEAPU8[$3_1 + 1 | 0]) {
                 break block156
                }
                if (!HEAPU8[$3_1 | 0]) {
                 break block142
                }
                if (($12_1 & 65535) >>> 0 < 7) {
                 break block142
                }
                $5_1 = HEAPU8[$3_1 + 83 | 0];
                if ($5_1 >>> 0 > 2) {
                 break block142
                }
                HEAP8[$3_1 + 83 | 0] = $5_1 + 1;
                $40($0_1, $1_1, $2_1 ? 15 : 7);
                break block86;
               }
               if (!HEAPU8[$3_1 + 1 | 0]) {
                break block142
               }
               $40($0_1, $1_1, 18);
               break block86;
              }
              if (!$2_1) {
               break block142
              }
              if (HEAPU8[$3_1 + 103 | 0] != 1) {
               break block142
              }
              if (HEAP32[$3_1 + 32 >> 2] < 100) {
               break block142
              }
              if (HEAPU8[$3_1 + 4 | 0]) {
               break block151
              }
              if (!HEAPU8[$3_1 + 2 | 0]) {
               break block142
              }
              if (HEAPU8[$3_1 + 3 | 0]) {
               break block151
              }
              break block142;
             }
             if (!$2_1) {
              break block142
             }
             if (HEAPU8[$3_1 + 103 | 0] != 1) {
              break block142
             }
             if (HEAP32[$3_1 + 32 >> 2] < 100) {
              break block142
             }
             if (HEAPU8[$3_1 + 4 | 0]) {
              break block151
             }
             if (!HEAPU8[$3_1 + 2 | 0]) {
              break block142
             }
             if (HEAPU8[$3_1 + 3 | 0]) {
              break block151
             }
             break block142;
            }
            if (!$2_1) {
             break block142
            }
            if (HEAPU8[$3_1 + 103 | 0] != 1) {
             break block142
            }
            if (HEAP32[$3_1 + 32 >> 2] < 100) {
             break block142
            }
            if (HEAPU8[$3_1 + 4 | 0]) {
             break block151
            }
            if (!HEAPU8[$3_1 + 2 | 0]) {
             break block142
            }
            if (HEAPU8[$3_1 + 3 | 0]) {
             break block151
            }
           }
           if (HEAPU16[$3_1 + 62 >> 1] < HEAPU16[$3_1 + 64 >> 1]) {
            break block86
           }
           HEAP16[$3_1 + 102 >> 1] = 0;
           HEAP8[$3_1 + 82 | 0] = 0;
           HEAP16[$3_1 + 62 >> 1] = 0;
           HEAP16[$3_1 + 64 >> 1] = 0;
           HEAP8[$3_1 + 85 | 0] = 0;
           HEAP32[$3_1 + 44 >> 2] = HEAP32[$3_1 + 44 >> 2] + 1;
           HEAP8[$3_1 + 95 | 0] = HEAPF32[$3_1 + 12 >> 2] >= Math_fround(295.5) ? (HEAPF32[$3_1 + 20 >> 2] >= Math_fround(0.0) ? 0 : 3) : 3;
           break block86;
          }
          $41($0_1, $1_1, $5_1);
          break block86;
         }
         $40($0_1, $1_1, $2_1 ? 16 : 8);
         break block86;
        }
        $20($0_1, $1_1, $25_1);
       }
       global$0 = $10_1 + 128 | 0;
       break block9;
      case 8:
       $0_1 = HEAPU16[$6_1 + 62 >> 1] + 1 | 0;
       HEAP16[$6_1 + 62 >> 1] = $0_1 >>> 0 >= 65535 ? 65535 : $0_1;
       if (HEAPU8[$6_1 + 106 | 0] != 1) {
        break block9
       }
       $0_1 = HEAPU16[$6_1 + 66 >> 1];
       if (!$0_1) {
        HEAP8[$6_1 + 95 | 0] = 22;
        HEAP8[$6_1 + 106 | 0] = 0;
        HEAP16[$6_1 + 102 >> 1] = 0;
        HEAP8[$6_1 + 82 | 0] = 0;
        HEAP16[$6_1 + 62 >> 1] = 0;
        HEAP16[$6_1 + 64 >> 1] = 16;
        HEAP16[$6_1 + 84 >> 1] = 0;
        HEAP16[$6_1 + 68 >> 1] = 22;
        HEAP32[$6_1 + 44 >> 2] = HEAP32[$6_1 + 44 >> 2] + 1;
        break block9;
       }
       HEAP16[$6_1 + 66 >> 1] = $0_1 - 1;
       break block9;
      case 1:
      case 18:
       $3_1 = HEAPU16[$6_1 + 62 >> 1] + 1 | 0;
       HEAP16[$6_1 + 62 >> 1] = $3_1;
       if (HEAPU16[$6_1 + 64 >> 1] > ($3_1 & 65535) >>> 0) {
        break block9
       }
       break block157;
      case 7:
      case 19:
       break block7;
      case 9:
      case 10:
      case 17:
       break block9;
      default:
       break block10;
      };
     }
     $3_1 = HEAPU16[$6_1 + 62 >> 1] + 1 | 0;
     HEAP16[$6_1 + 62 >> 1] = $3_1 >>> 0 >= 65535 ? 65535 : $3_1;
     $3_1 = HEAPU16[$6_1 + 66 >> 1];
     if (!$3_1) {
      break block157
     }
     HEAP16[$6_1 + 66 >> 1] = $3_1 - 1;
     break block9;
    }
    HEAP16[$6_1 + 62 >> 1] = 0;
    HEAP16[$6_1 + 64 >> 1] = 0;
    HEAP8[$6_1 + 95 | 0] = 0;
    HEAP16[$6_1 + 102 >> 1] = 0;
    HEAP8[$6_1 + 82 | 0] = 0;
    HEAP8[$6_1 + 85 | 0] = 0;
    HEAP32[$6_1 + 44 >> 2] = HEAP32[$6_1 + 44 >> 2] + 1;
   }
   block158 : {
    $5_1 = HEAPU8[$6_1 + 6 | 0];
    $13_1 = HEAPU8[$6_1 + 7 | 0];
    if (!($5_1 | $13_1)) {
     break block158
    }
    if (HEAP32[$6_1 + 36 >> 2] < 1e3) {
     break block158
    }
    $3_1 = HEAPU8[$6_1 + 81 | 0];
    if ($3_1 >>> 0 > 2) {
     break block158
    }
    if (!(HEAPF32[$6_1 + 12 >> 2] >= Math_fround(295.5))) {
     break block158
    }
    if (!(HEAPF32[$6_1 + 20 >> 2] >= Math_fround(0.0))) {
     break block158
    }
    $2_1 = HEAPU8[$6_1 + 101 | 0] ? 1 : $5_1 >>> 0 < $13_1 >>> 0;
    block161 : {
     block160 : {
      if (!(HEAP8[$6_1 + 99 | 0] & 1 ? $3_1 : 0)) {
       if (!$3_1) {
        break block160
       }
       $1_1 = HEAPU8[$6_1 + 97 | 0];
       $3_1 = $1_1 ^ $2_1;
       HEAP8[$6_1 + 100 | 0] = $3_1;
       $2_1 = $3_1 & 1 ? $1_1 : $2_1;
       break block161;
      }
      HEAP8[$6_1 + 100 | 0] = 1;
      $2_1 = HEAPU8[$6_1 + 97 | 0];
      break block161;
     }
     HEAP8[$6_1 + 100 | 0] = 0;
    }
    HEAP8[$6_1 + 95 | 0] = 24;
    HEAP32[$6_1 >> 2] = 0;
    HEAP32[$6_1 + 4 >> 2] = 0;
    HEAP16[$6_1 + 102 >> 1] = 0;
    HEAP8[$6_1 + 82 | 0] = 0;
    HEAP16[$6_1 + 62 >> 1] = 0;
    HEAP16[$6_1 + 64 >> 1] = 42;
    HEAP8[$6_1 + 85 | 0] = 0;
    HEAP16[$6_1 + 68 >> 1] = 46;
    HEAP32[$6_1 + 16 >> 2] = 0;
    HEAP8[$6_1 + 98 | 0] = $2_1 & 1;
    HEAP32[$6_1 + 44 >> 2] = HEAP32[$6_1 + 44 >> 2] + 1;
    $16($0_1, 1052216, 8);
    break block9;
   }
   if ($37($0_1, $1_1, $2_1)) {
    break block9
   }
   $7_1 = HEAPF32[$6_1 + 12 >> 2];
   block162 : {
    if (HEAPU16[$6_1 + 72 >> 1]) {
     $9_1 = HEAPF32[$6_1 + 20 >> 2];
     break block162;
    }
    $9_1 = HEAPF32[$6_1 + 20 >> 2];
    if (!($7_1 >= Math_fround(295.5))) {
     break block162
    }
    if (!($9_1 >= Math_fround(0.0))) {
     break block162
    }
    block163 : {
     if (!HEAPU8[$6_1 + 94 | 0]) {
      if (!HEAPU8[$6_1 + 3 | 0]) {
       break block162
      }
      $1_1 = $2_1 & 1 ? -1 : $2_1 >>> 1 & 1;
      break block163;
     }
     $1_1 = HEAPU8[$6_1 + 93 | 0];
    }
    $3_1 = HEAPU8[$6_1 + 96 | 0];
    $11($18_1 + 4 | 0, $3_1);
    HEAP8[$6_1 + 94 | 0] = 0;
    HEAP8[$6_1 + 3 | 0] = 0;
    $2_1 = $1_1 & 255;
    if (!$2_1) {
     HEAP16[$6_1 + 102 >> 1] = 0;
     HEAP8[$6_1 + 82 | 0] = 0;
     HEAP16[$6_1 + 62 >> 1] = 0;
     HEAP16[$6_1 + 64 >> 1] = 20;
     HEAP8[$6_1 + 95 | 0] = 6;
     HEAP8[$6_1 + 85 | 0] = 0;
     HEAP16[$6_1 + 70 >> 1] = 10;
     HEAP16[$6_1 + 72 >> 1] = 24;
     HEAP32[$6_1 + 44 >> 2] = HEAP32[$6_1 + 44 >> 2] + 1;
     HEAPF32[$6_1 + 16 >> 2] = HEAPF32[$6_1 + 16 >> 2] * Math_fround(.30000001192092896);
     $16($0_1, 1051332, 12);
     break block9;
    }
    $4_1 = HEAPF32[$6_1 + 8 >> 2];
    HEAP8[$6_1 + 95 | 0] = 4;
    HEAP16[$6_1 + 102 >> 1] = 0;
    HEAP8[$6_1 + 82 | 0] = 0;
    HEAP16[$6_1 + 62 >> 1] = 0;
    HEAP8[$6_1 + 85 | 0] = 0;
    HEAP16[$6_1 + 72 >> 1] = 24;
    HEAP32[$6_1 + 44 >> 2] = HEAP32[$6_1 + 44 >> 2] + 1;
    $2_1 = ($2_1 | 0) == HEAPU8[$6_1 + 80 | 0];
    HEAP16[$6_1 + 64 >> 1] = $2_1 ? 13 : 15;
    HEAP16[$6_1 + 68 >> 1] = $2_1 ? 5 : 9;
    (wasm2js_i32$0 = $6_1, wasm2js_f32$0 = Math_fround(($2_1 ? Math_fround(1.0) : Math_fround(.8199999928474426)) * Math_fround(Math_fround(Math_fround(HEAPF32[$18_1 + 16 >> 2] * Math_fround($1_1 << 24 >> 24)) * $45($6_1)) * (($3_1 | 0) != 15 ? Math_fround(1.0) : HEAPU8[$6_1 + 81 | 0] ? (HEAP8[$6_1 + 97 | 0] & 1 ? Math_fround(1.0) : Math_fround(1.850000023841858)) : Math_fround(1.0))))), HEAPF32[wasm2js_i32$0 + 16 >> 2] = wasm2js_f32$0;
    $15($0_1, 4, $4_1, Math_fround($7_1 + Math_fround(-6.0)), 12);
    $16($0_1, 1051344, 4);
    break block9;
   }
   $8_1 = HEAPU8[$6_1 + 96 | 0];
   $11($18_1 + 4 | 0, $8_1);
   $4_1 = HEAPF32[$18_1 + 8 >> 2];
   $14_1 = $45($6_1);
   HEAP16[$6_1 + 62 >> 1] = HEAPU16[$6_1 + 62 >> 1] + 1;
   $3_1 = $2_1 >>> 1 & 1;
   $5_1 = $2_1 & 1;
   $1_1 = $3_1 - $5_1 | 0;
   $4_1 = Math_fround($4_1 * $14_1);
   block171 : {
    block170 : {
     block169 : {
      block168 : {
       block167 : {
        block166 : {
         block165 : {
          block164 : {
           if (!($7_1 >= Math_fround(295.5))) {
            break block164
           }
           if (!($9_1 >= Math_fround(0.0))) {
            break block164
           }
           HEAP16[$6_1 + 104 >> 1] = 0;
           if (HEAPU8[$6_1 + 5 | 0]) {
            break block165
           }
           if ($2_1 & 8) {
            break block166
           }
           if (($3_1 | 0) != ($5_1 | 0)) {
            break block167
           }
           HEAPF32[$6_1 + 16 >> 2] = HEAPF32[$6_1 + 16 >> 2] * Math_fround(.550000011920929);
           $0_1 = 0;
           break block168;
          }
          $14_1 = Math_fround($4_1 * Math_fround(1.149999976158142));
          $17_1 = Math_fround(-$14_1);
          if (!($14_1 >= Math_fround(0.0))) {
           break block169
          }
          $24_1 = Math_fround($1_1 | 0);
          $19_1 = Math_fround(Math_fround($24_1 * Math_fround(.18000000715255737)) + HEAPF32[$6_1 + 16 >> 2]);
          $17_1 = $17_1 > $19_1 ? $17_1 : $19_1;
          HEAPF32[$6_1 + 16 >> 2] = $14_1 < $17_1 ? $14_1 : $17_1;
          if (($3_1 | 0) == ($5_1 | 0)) {
           break block170
          }
          if (!(Math_fround(HEAPF32[$18_1 + 12 >> 2] * Math_fround(.5)) > $9_1)) {
           break block170
          }
          HEAPF32[$6_1 + 16 >> 2] = Math_fround($4_1 * $24_1) * Math_fround(.949999988079071);
          break block170;
         }
         HEAP8[$6_1 + 95 | 0] = 3;
         HEAP8[$6_1 + 5 | 0] = 0;
         HEAP16[$6_1 + 102 >> 1] = 0;
         HEAP8[$6_1 + 82 | 0] = 0;
         HEAP16[$6_1 + 62 >> 1] = 0;
         HEAP16[$6_1 + 64 >> 1] = 0;
         HEAP8[$6_1 + 85 | 0] = 0;
         HEAPF32[$6_1 + 20 >> 2] = HEAPF32[$18_1 + 12 >> 2];
         HEAP32[$6_1 + 44 >> 2] = HEAP32[$6_1 + 44 >> 2] + 1;
         HEAPF32[$6_1 + 16 >> 2] = Math_fround($4_1 * Math_fround($1_1 | 0)) * Math_fround(.949999988079071);
         break block171;
        }
        HEAPF32[$6_1 + 16 >> 2] = HEAPF32[$6_1 + 16 >> 2] * Math_fround(.5);
        $0_1 = 2;
        break block168;
       }
       HEAPF32[$6_1 + 16 >> 2] = Math_fround($4_1 * Math_fround($1_1 | 0)) * (HEAPU8[$6_1 + 80 | 0] == ($1_1 & 255) ? Math_fround(1.0) : Math_fround(.800000011920929));
       $0_1 = 1;
      }
      if (($0_1 | 0) == HEAPU8[$6_1 + 95 | 0]) {
       break block9
      }
      HEAP16[$6_1 + 62 >> 1] = 0;
      HEAP8[$6_1 + 95 | 0] = $0_1;
      break block9;
     }
     HEAPF32[$18_1 + 56 >> 2] = $17_1;
     HEAPF32[$18_1 + 60 >> 2] = $14_1;
     HEAP32[$18_1 + 72 >> 2] = $18_1 + 60;
     HEAP32[$18_1 + 76 >> 2] = 3;
     HEAP32[$18_1 + 64 >> 2] = $18_1 + 56;
     HEAP32[$18_1 + 68 >> 2] = 3;
     $113(1048827, $18_1 - -64 | 0, 1050464);
     wasm2js_trap();
    }
    HEAP8[$6_1 + 95 | 0] = 3;
    if (!HEAPU8[$6_1 + 5 | 0]) {
     break block9
    }
    if (HEAPU8[$6_1 + 105 | 0]) {
     break block9
    }
    block173 : {
     block172 : {
      if ($8_1) {
       break block172
      }
      if (!HEAPU8[$6_1 + 81 | 0]) {
       break block172
      }
      if (!(HEAP8[$6_1 + 97 | 0] & 1)) {
       break block173
      }
     }
     if (!$42($6_1, 2)) {
      break block9
     }
    }
    HEAP8[$6_1 + 105 | 0] = 1;
    HEAP8[$6_1 + 5 | 0] = 0;
    HEAPF32[$6_1 + 20 >> 2] = HEAPF32[$18_1 + 12 >> 2] * Math_fround(.8600000143051147);
    HEAPF32[$6_1 + 16 >> 2] = $4_1 * $24_1;
    $15($0_1, 5, HEAPF32[$6_1 + 8 >> 2], Math_fround($7_1 + Math_fround(-6.0)), 12);
   }
   $16($0_1, 1051348, 4);
  }
  $0_1 = 0;
  while (1) {
   $2_1 = $0_1 + $6_1 | 0;
   $1_1 = HEAPU8[$2_1 | 0];
   HEAP8[$2_1 | 0] = $1_1 - (($1_1 | 0) != 0);
   $0_1 = $0_1 + 1 | 0;
   if (($0_1 | 0) != 8) {
    continue
   }
   break;
  };
  $0_1 = HEAPU8[$6_1 + 94 | 0];
  HEAP8[$6_1 + 94 | 0] = $0_1 - (($0_1 | 0) != 0);
  global$0 = $18_1 + 80 | 0;
 }
 
 function $45($0_1) {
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
   $1_1 = $42($0_1, 9) ? Math_fround(1.159999966621399) : Math_fround(1.0);
  }
  $0_1 = $2_1 - 1 | 0;
  if ($0_1 >>> 0 <= 2) {
   $1_1 = Math_fround($1_1 * HEAPF32[Math_imul($0_1, 12) + 1051444 >> 2])
  }
  return $1_1;
 }
 
 function $46($0_1) {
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
 
 function $47($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = Math_fround(0), $7_1 = 0, $8_1 = Math_fround(0), $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = Math_fround(0), $16_1 = 0, $17_1 = Math_fround(0), $18_1 = 0, $19_1 = Math_fround(0);
  $3_1 = global$0 - 80 | 0;
  global$0 = $3_1;
  $4_1 = $1_1 + 120 | 0;
  $5_1 = $4_1 + Math_imul($2_1, 108) | 0;
  $9_1 = HEAPU8[$5_1 + 95 | 0];
  block : {
   if (!(1 << $9_1 & 2114946944 ? $9_1 >>> 0 <= 30 : 0)) {
    HEAP8[$0_1 + 40 | 0] = 2;
    break block;
   }
   $48($3_1 + 36 | 0, $5_1, HEAPU16[$5_1 + 62 >> 1]);
   block1 : {
    $10_1 = HEAPU8[$3_1 + 76 | 0];
    if (($10_1 | 0) == 2) {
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
    $6_1 = HEAPF32[$3_1 + 40 >> 2];
    $7_1 = HEAPU8[$5_1 + 81 | 0];
    block2 : {
     if (!$7_1) {
      break block2
     }
     if (HEAP8[$5_1 + 97 | 0] & 1) {
      break block2
     }
     $6_1 = HEAPU8[$5_1 + 96 | 0] == 3 ? Math_fround($6_1 * Math_fround(1.2999999523162842)) : $6_1;
    }
    $13_1 = HEAPF32[$3_1 + 52 >> 2];
    $14_1 = HEAPF32[$3_1 + 48 >> 2];
    $15_1 = HEAPF32[$3_1 + 44 >> 2];
    $11_1 = HEAP32[$3_1 + 36 >> 2];
    $12_1 = HEAPU8[$3_1 + 72 | 0];
    $16_1 = HEAPU8[$3_1 + 73 | 0];
    $18_1 = HEAPU16[$3_1 + 74 >> 1];
    $1_1 = $42($5_1, 8);
    block3 : {
     if (($9_1 | 0) != 29) {
      break block3
     }
     if ($7_1 >>> 0 < 2) {
      break block3
     }
     $11_1 = (Math_imul($11_1, 9) | 0) / 5 | 0;
    }
    $7_1 = HEAPU8[$5_1 + 82 | 0];
    if ($7_1 & $12_1) {
     break block1
    }
    $4_1 = Math_imul($2_1 ^ 1, 108) + $4_1 | 0;
    if (HEAPU16[$4_1 + 68 >> 1]) {
     break block1
    }
    $2_1 = HEAPU8[$4_1 + 95 | 0];
    block4 : {
     if ($2_1 >>> 0 > 22) {
      break block4
     }
     if (1 << $2_1 & 6316032) {
      break block1
     }
     if (($2_1 | 0) != 12) {
      break block4
     }
     if (HEAPU8[$4_1 + 106 | 0]) {
      break block1
     }
     if (HEAPU8[$4_1 + 84 | 0] > 3) {
      break block1
     }
    }
    if (($16_1 | 0) == 3) {
     if (!(HEAPF32[$4_1 + 12 >> 2] >= Math_fround(295.5))) {
      break block1
     }
     if (!(HEAPF32[$4_1 + 20 >> 2] >= Math_fround(0.0))) {
      break block1
     }
     if (($2_1 | 0) == 5) {
      break block1
     }
    }
    $17_1 = $1_1 ? ($10_1 & 1 ? $6_1 : Math_fround($6_1 * Math_fround(1.2200000286102295))) : $6_1;
    $8_1 = Math_fround(Math_fround(HEAPF32[$4_1 + 8 >> 2] - HEAPF32[$5_1 + 8 >> 2]) * Math_fround(HEAP8[$5_1 + 80 | 0]));
    if ($17_1 < Math_fround($8_1 + Math_fround(-20.0))) {
     break block1
    }
    if (Math_fround(-$15_1) > Math_fround($8_1 + Math_fround(20.0))) {
     break block1
    }
    $19_1 = $49($4_1);
    $6_1 = HEAPF32[$4_1 + 12 >> 2];
    $8_1 = HEAPF32[$5_1 + 12 >> 2];
    if ($6_1 < Math_fround($8_1 - $14_1)) {
     break block1
    }
    if (Math_fround($8_1 - $13_1) < Math_fround($6_1 - $19_1)) {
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
    HEAP8[$0_1 + 40 | 0] = $10_1;
    HEAP16[$0_1 + 38 >> 1] = $18_1;
    HEAP8[$0_1 + 37 | 0] = $16_1;
    HEAP8[$0_1 + 36 | 0] = $12_1;
    HEAPF32[$0_1 + 16 >> 2] = $13_1;
    HEAPF32[$0_1 + 12 >> 2] = $14_1;
    HEAPF32[$0_1 + 8 >> 2] = $15_1;
    HEAPF32[$0_1 + 4 >> 2] = $17_1;
    HEAP32[$0_1 >> 2] = $11_1;
    HEAP8[$5_1 + 82 | 0] = $7_1 | $12_1;
    break block;
   }
   HEAP8[$0_1 + 40 | 0] = 2;
  }
  global$0 = $3_1 + 80 | 0;
 }
 
 function $48($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = Math_fround(0), $11_1 = 0, $12_1 = 0, $13_1 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = Math_fround(0), $16_1 = 0, $17_1 = 0;
  $3_1 = global$0 - 96 | 0;
  global$0 = $3_1;
  block14 : {
   block15 : {
    $5_1 = HEAPU8[$1_1 + 95 | 0];
    if (($5_1 | 0) != 30) {
     $6_1 = HEAPU8[$1_1 + 96 | 0];
     $11_1 = $43($1_1, $5_1) & 255;
     if ($11_1) {
      $4_1 = $2_1 & 65535;
      $1_1 = 0;
      block1 : {
       block3 : {
        block4 : {
         block2 : {
          switch ($11_1 - 5 | 0) {
          case 0:
           $1_1 = 1;
           switch ($5_1 - 16 | 0) {
           case 1:
            break block1;
           case 0:
           case 2:
            break block3;
           default:
            break block4;
           };
          case 2:
           break block2;
          default:
           break block1;
          };
         }
         $1_1 = $5_1 - 8 & -9 ? 0 : -3;
         break block1;
        }
        if (($5_1 | 0) != 8) {
         break block1
        }
       }
       $1_1 = 2;
      }
      $1_1 = $1_1 + $4_1 | 0;
      $60($3_1, $6_1, $5_1, ($1_1 | 0) > 0 ? $1_1 : 0);
      $1_1 = 2;
      block10 : {
       block7 : {
        block11 : {
         block9 : {
          block8 : {
           block6 : {
            block5 : {
             $4_1 = HEAPU8[$3_1 + 40 | 0];
             if (($4_1 | 0) != 2) {
              HEAP32[$3_1 + 44 >> 2] = HEAPU8[$3_1 + 39 | 0] | $4_1 << 8 | (HEAPU8[$3_1 + 41 | 0] << 16 | HEAPU8[$3_1 + 42 | 0] << 24);
              HEAP8[$3_1 + 48 | 0] = HEAPU8[$3_1 + 43 | 0];
              $6_1 = 327936 >>> $5_1 | 0;
              $7_1 = HEAPU8[$3_1 + 38 | 0];
              $12_1 = HEAPU8[$3_1 + 37 | 0];
              $16_1 = HEAPU8[$3_1 + 36 | 0];
              $4_1 = HEAPU16[$3_1 + 34 >> 1];
              $1_1 = HEAPU16[$3_1 + 32 >> 1];
              $17_1 = HEAP32[$3_1 + 28 >> 2];
              $14_1 = HEAPF32[$3_1 + 24 >> 2];
              $13_1 = HEAPF32[$3_1 + 20 >> 2];
              $8_1 = HEAPF32[$3_1 + 16 >> 2];
              $9_1 = HEAPF32[$3_1 + 12 >> 2];
              $15_1 = HEAPF32[$3_1 + 8 >> 2];
              $10_1 = HEAPF32[$3_1 + 4 >> 2];
              $2_1 = HEAP32[$3_1 >> 2];
              switch ($11_1 - 2 | 0) {
              case 5:
               break block10;
              case 0:
               break block5;
              case 1:
               break block6;
              case 2:
               break block7;
              case 3:
               break block8;
              case 4:
               break block9;
              default:
               break block11;
              };
             }
             block12 : {
              if (($11_1 | 0) != 2) {
               break block12
              }
              if ($5_1 - 17 >>> 0 < 2) {
               break block12
              }
              $1_1 = $19($6_1, $5_1);
              block13 : {
               while (1) {
                $4_1 = $1_1;
                if ($1_1 & 65535) {
                 $60($3_1 + 52 | 0, $6_1, $5_1, $1_1);
                 $1_1 = $1_1 - 1 | 0;
                 if (HEAPU8[$3_1 + 92 | 0] == 2) {
                  continue
                 }
                 break block13;
                }
                break;
               };
               $60($3_1 + 52 | 0, $6_1, $5_1, 0);
               $1_1 = 2;
               if (HEAPU8[$3_1 + 92 | 0] == 2) {
                break block12
               }
              }
              $1_1 = 2;
              $2_1 = $2_1 & 65535;
              if ($2_1 >>> 0 < ($4_1 + 2 & 65535) >>> 0) {
               break block12
              }
              if ($2_1 >>> 0 > ($4_1 + 5 & 65535) >>> 0) {
               break block12
              }
              $60($3_1 + 52 | 0, $6_1, $5_1, $4_1);
              $2_1 = HEAPU8[$3_1 + 92 | 0];
              if (($2_1 | 0) == 2) {
               break block12
              }
              $1_1 = HEAP32[$3_1 + 64 >> 2];
              $5_1 = 0;
              HEAP32[$0_1 + 8 >> 2] = $5_1 | HEAP32[$3_1 + 60 >> 2];
              HEAP32[$0_1 + 12 >> 2] = $1_1;
              $1_1 = HEAP32[$3_1 + 72 >> 2];
              HEAP32[$0_1 + 16 >> 2] = HEAP32[$3_1 + 68 >> 2];
              HEAP32[$0_1 + 20 >> 2] = $1_1;
              $1_1 = HEAP32[$3_1 + 80 >> 2];
              HEAP32[$0_1 + 24 >> 2] = HEAP32[$3_1 + 76 >> 2];
              HEAP32[$0_1 + 28 >> 2] = $1_1;
              HEAP32[$0_1 + 32 >> 2] = HEAP32[$3_1 + 84 >> 2];
              $1_1 = HEAPU8[$3_1 + 93 | 0] | HEAPU8[$3_1 + 94 | 0] << 8;
              HEAP8[$0_1 + 41 | 0] = $1_1;
              HEAP8[$0_1 + 42 | 0] = $1_1 >>> 8;
              HEAP8[$0_1 + 43 | 0] = HEAPU8[$3_1 + 95 | 0];
              $1_1 = HEAP32[$3_1 + 52 >> 2];
              $9_1 = HEAPF32[$3_1 + 56 >> 2];
              $4_1 = HEAP32[$3_1 + 88 >> 2];
              HEAP8[$0_1 + 39 | 0] = $4_1 >>> 24;
              $4_1 = $4_1 >>> 8 | 0;
              HEAP8[$0_1 + 37 | 0] = $4_1;
              HEAP8[$0_1 + 38 | 0] = $4_1 >>> 8;
              HEAP8[$0_1 + 36 | 0] = 2;
              HEAPF32[$0_1 + 4 >> 2] = $9_1 + Math_fround(10.0);
              HEAP32[$0_1 >> 2] = (Math_imul($1_1, 46) | 0) / 100;
              $1_1 = $2_1;
             }
             HEAP8[$0_1 + 40 | 0] = $1_1;
             break block14;
            }
            $2_1 = (Math_imul($2_1, 66) | 0) / 100 | 0;
            break block15;
           }
           $8_1 = $8_1 != $8_1 ? Math_fround(0.0) : $8_1;
           $8_1 = $8_1 < Math_fround(0.0) ? $8_1 : Math_fround(0.0);
           $2_1 = (Math_imul($2_1, 97) | 0) / 100 | 0;
           $15_1 = Math_fround($10_1 * ($6_1 & 1 ? Math_fround(.9399999976158142) : Math_fround(.699999988079071)));
           break block15;
          }
          $2_1 = (Math_imul($2_1, 94) | 0) / 100 | 0;
          break block15;
         }
         $10_1 = Math_fround($10_1 * Math_fround(1.100000023841858));
         if (!($6_1 & 1)) {
          break block15
         }
         if ($7_1 & 1) {
          break block15
         }
         $1_1 = $1_1 - 6 | 0;
         $13_1 = Math_fround($13_1 * Math_fround(-.4000000059604645));
         $7_1 = 0;
         break block15;
        }
        $9_1 = Math_fround($9_1 + Math_fround(8.0));
        $10_1 = Math_fround($10_1 * Math_fround(1.2000000476837158));
        break block15;
       }
       if (!($6_1 & 1)) {
        $9_1 = Math_fround($9_1 + Math_fround(14.0));
        $1_1 = $1_1 + 2 | 0;
        break block15;
       }
       $13_1 = Math_fround($13_1 * Math_fround(.6000000238418579));
       $2_1 = (Math_imul($2_1, 90) | 0) / 100 | 0;
       $14_1 = Math_fround(-7.599999904632568);
       $7_1 = 1;
       break block15;
      }
      if (!($6_1 & 1)) {
       $4_1 = $4_1 + 3 | 0;
       $2_1 = (Math_imul($2_1, 106) | 0) / 100 | 0;
       break block15;
      }
      $12_1 = ($5_1 | 0) == 8 ? 2 : $12_1;
      $4_1 = $4_1 + 4 | 0;
      $2_1 = (Math_imul($2_1, 116) | 0) / 100 | 0;
      break block15;
     }
     $60($0_1, $6_1, $5_1, $2_1);
     break block14;
    }
    $26($3_1 + 52 | 0, $1_1);
    if (HEAPU16[$3_1 + 52 >> 1] != 65535) {
     if (!HEAPU8[$3_1 + 60 | 0]) {
      $1_1 = 2;
      $5_1 = $2_1 & 65535;
      block16 : {
       if ($5_1 >>> 0 < 14) {
        break block16
       }
       $4_1 = HEAPU16[$3_1 + 62 >> 1];
       $6_1 = $4_1 - 1 | 0;
       $7_1 = $6_1 & 65535;
       $2_1 = (($2_1 - 14 & 65535) >>> 0) / 18 | 0;
       $7_1 = $2_1 >>> 0 > $7_1 >>> 0 ? $7_1 : $2_1;
       $11_1 = Math_imul($7_1, 18);
       $12_1 = $11_1 + 19 | 0;
       if ($5_1 >>> 0 > ($12_1 & 65535) >>> 0) {
        break block16
       }
       $5_1 = $11_1 + 14 | 0;
       $1_1 = 1;
       $4_1 = (($4_1 >>> 0 < 5 ? 425 : 462) >>> 0) / ($4_1 + 1 >>> 0) | 0;
       $7_1 = 1 << ($7_1 & 7);
       $6_1 = $6_1 & 65535;
       block17 : {
        if ($6_1 >>> 0 > $2_1 >>> 0) {
         $10_1 = Math_fround(78.0);
         $9_1 = Math_fround(.6000000238418579);
         break block17;
        }
        $4_1 = $4_1 << 1;
        $8_1 = Math_fround(-9.199999809265137);
        $10_1 = Math_fround(110.0);
        $9_1 = Math_fround(9.0);
       }
       HEAP8[$0_1 + 39 | 0] = 1;
       HEAP8[$0_1 + 37 | 0] = 0;
       HEAP8[$0_1 + 36 | 0] = $7_1;
       HEAP32[$0_1 + 32 >> 2] = 1507356;
       HEAP16[$0_1 + 30 >> 1] = $12_1;
       HEAP16[$0_1 + 28 >> 1] = $5_1;
       HEAPF32[$0_1 + 24 >> 2] = $8_1;
       HEAPF32[$0_1 + 20 >> 2] = $9_1;
       HEAP32[$0_1 + 12 >> 2] = 1124204544;
       HEAP32[$0_1 + 16 >> 2] = -1054867456;
       HEAPF32[$0_1 + 8 >> 2] = $10_1;
       HEAPF32[$0_1 + 4 >> 2] = $10_1;
       HEAP32[$0_1 >> 2] = $4_1;
       HEAP8[$0_1 + 38 | 0] = $2_1 >>> 0 >= $6_1 >>> 0;
      }
      HEAP8[$0_1 + 40 | 0] = $1_1;
      break block14;
     }
     HEAP8[$0_1 + 40 | 0] = 2;
     break block14;
    }
    HEAP8[$0_1 + 40 | 0] = 2;
    break block14;
   }
   HEAP8[$0_1 + 38 | 0] = $7_1;
   HEAP8[$0_1 + 37 | 0] = $12_1;
   HEAP8[$0_1 + 36 | 0] = $16_1;
   HEAP16[$0_1 + 34 >> 1] = $4_1;
   HEAP16[$0_1 + 32 >> 1] = $1_1;
   HEAP32[$0_1 + 28 >> 2] = $17_1;
   HEAPF32[$0_1 + 24 >> 2] = $14_1;
   HEAPF32[$0_1 + 20 >> 2] = $13_1;
   HEAPF32[$0_1 + 16 >> 2] = $8_1;
   HEAPF32[$0_1 + 12 >> 2] = $9_1;
   HEAPF32[$0_1 + 8 >> 2] = $15_1;
   HEAPF32[$0_1 + 4 >> 2] = $10_1;
   HEAP32[$0_1 >> 2] = $2_1;
   $1_1 = HEAP32[$3_1 + 44 >> 2];
   HEAP8[$0_1 + 39 | 0] = $1_1;
   HEAP8[$0_1 + 40 | 0] = $1_1 >>> 8;
   HEAP8[$0_1 + 41 | 0] = $1_1 >>> 16;
   HEAP8[$0_1 + 42 | 0] = $1_1 >>> 24;
   HEAP8[$0_1 + 43 | 0] = HEAPU8[$3_1 + 48 | 0];
  }
  global$0 = $3_1 + 96 | 0;
 }
 
 function $49($0_1) {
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
    if (HEAPU8[$0_1 + 107 | 0] != 1) {
     break block
    }
   }
   $1_1 = Math_fround(50.0);
  }
  return $1_1;
 }
 
 function $50($0_1, $1_1) {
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
     HEAP8[$2_1 + 104 | 0] = 0;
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
       HEAP16[$2_1 + 102 >> 1] = 0;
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
      HEAP8[$2_1 + 106 | 0] = 1;
      HEAPF32[$2_1 + 16 >> 2] = $3_1 * Math_fround(.5);
      $4_1 = 12;
      break block4;
     }
     $6_1 = HEAPU8[$2_1 + 96 | 0];
     $31($5_1, $6_1);
     $4_1 = HEAPU16[$5_1 >> 1];
     HEAP8[$2_1 + 82 | 0] = 255;
     HEAPF32[$2_1 + 16 >> 2] = $3_1 * Math_fround(.20000000298023224);
     HEAP16[$2_1 + 62 >> 1] = ($4_1 | 0) == 1 ? 51 : 57;
     $31($5_1, $6_1);
     block8 : {
      if (HEAPU16[$5_1 >> 1] != 1) {
       break block8
      }
      if (HEAPU8[$0_1 + 360 | 0] != 1) {
       break block8
      }
      $2_1 = HEAPU8[$0_1 + 368 | 0];
      HEAP8[$0_1 + 368 | 0] = $2_1 >>> 0 <= 9 ? 9 : $2_1;
      $16($0_1, 1050852, 4);
      HEAP32[$5_1 + 8 >> 2] = -1082130432;
      HEAP32[$5_1 + 12 >> 2] = 1065353216;
      $11_1 = $5_1 + 8 | 0;
      $4_1 = 0;
      while (1) {
       $3_1 = HEAPF32[($12_1 << 2) + $11_1 >> 2];
       $15($0_1, 4, Math_fround($7_1 + Math_fround($3_1 * Math_fround(34.0))), Math_fround(292.0), 16);
       $13_1 = ($32($6_1) << 1 >>> 0) / 5 | 0;
       $2_1 = HEAP32[$0_1 + 8 >> 2];
       if (($2_1 | 0) == HEAP32[$0_1 >> 2]) {
        $28($0_1)
       }
       $12_1 = 1;
       HEAP32[$0_1 + 8 >> 2] = $2_1 + 1;
       $2_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($2_1, 40) | 0;
       HEAP8[$2_1 + 39 | 0] = 0;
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
     $16($0_1, 1051424, 4);
     break block2;
    }
    $117($1_1, 2, 1051408);
    wasm2js_trap();
   }
   $6_1 = HEAPU8[$2_1 + 106 | 0];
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
    $16($0_1, 1050852, 4);
    break block2;
   }
   $16($0_1, 1051424, 4);
  }
  $0_1 = Math_imul($1_1, 108) + $0_1 | 0;
  $3_1 = HEAPF32[$0_1 + 128 >> 2];
  $3_1 = $3_1 < Math_fround(44.0) ? Math_fround(44.0) : $3_1;
  HEAPF32[$0_1 + 128 >> 2] = $3_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $3_1;
  global$0 = $5_1 + 16 | 0;
 }
 
 function $51($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $2_1 = global$0 - 48 | 0;
  global$0 = $2_1;
  $1_1 = HEAPU16[$0_1 + 62 >> 1];
  $3_1 = HEAPU16[$0_1 + 64 >> 1];
  block : {
   if ($1_1 >>> 0 > $3_1 >>> 0) {
    break block
   }
   while (1) {
    $48($2_1 + 4 | 0, $0_1, $1_1);
    if (HEAPU8[$2_1 + 44 | 0] != 2) {
     $5_1 = HEAPU8[$2_1 + 41 | 0];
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
  return $5_1;
 }
 
 function $52($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0;
  $1_1 = global$0 - 48 | 0;
  global$0 = $1_1;
  $3_1 = $23($0_1, HEAPU8[$0_1 + 95 | 0]);
  block : {
   while (1) {
    $2_1 = $3_1;
    if ($2_1 & 65535) {
     $48($1_1 + 4 | 0, $0_1, $2_1);
     $3_1 = $2_1 - 1 | 0;
     if (HEAPU8[$1_1 + 44 | 0] == 2) {
      continue
     }
     break block;
    }
    break;
   };
   $48($1_1 + 4 | 0, $0_1, 0);
   $2_1 = HEAPU8[$1_1 + 44 | 0] == 2 ? 14 : 0;
  }
  global$0 = $1_1 + 48 | 0;
  return $2_1;
 }
 
 function $53($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
  var $6_1 = 0, $7_1 = 0, $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = Math_fround(0), $16_1 = 0, $17_1 = 0, $18_1 = Math_fround(0), $19_1 = 0, $20_1 = 0, $21_1 = 0, $22_1 = 0;
  block3 : {
   block4 : {
    block1 : {
     block2 : {
      block : {
       if ($1_1 >>> 0 <= 1) {
        $6_1 = $0_1 + 120 | 0;
        $7_1 = $6_1 + Math_imul($1_1, 108) | 0;
        $10_1 = $35($7_1, HEAP32[$3_1 >> 2]);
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
       $117($1_1, 2, 1051352);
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
   $15_1 = Math_fround($18_1 + Math_fround($49($6_1) * Math_fround(-.6200000047683716)))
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
       HEAP8[$7_1 + 102 | 0] = 1;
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
      HEAP16[$6_1 + 102 >> 1] = 0;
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
       $1_1 = HEAP32[$6_1 + 36 >> 2] + Math_imul(HEAP32[($1_1 << 2) + 1051428 >> 2], 70) | 0;
       $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
       HEAP32[$6_1 + 36 >> 2] = ($1_1 | 0) >= 1e3 ? 1e3 : $1_1;
      }
      HEAP8[$6_1 + 89 | 0] = 2;
      HEAP8[$6_1 + 90 | 0] = 54;
      if (($16_1 | 0) != -1) {
       break block7
      }
      HEAP16[$7_1 + 102 >> 1] = 0;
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
     $16($0_1, 1051368, 5);
     break block8;
    }
    HEAP8[$0_1 + 368 | 0] = 5;
    HEAP8[$0_1 + 366 | 0] = 11;
    $15($0_1, 3, $9_1, $15_1, 20);
    $16($0_1, 1051403, 5);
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
     if ($5_1 >>> 0 > 30) {
      break block14
     }
     if (!(1 << $5_1 & 2114946944)) {
      break block14
     }
     $11_1 = HEAPU16[$6_1 + 62 >> 1] <= ($52($6_1) & 65535) >>> 0;
     $5_1 = HEAPU8[$6_1 + 95 | 0];
    }
    block16 : {
     block15 : {
      if ($5_1 >>> 0 > 30) {
       break block15
      }
      $20_1 = 1;
      if (!(1 << $5_1 & 2114946944)) {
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
    $12_1 = HEAPU8[$6_1 + 81 | 0];
    block18 : {
     if (!$12_1) {
      break block18
     }
     if (!($5_1 & 1)) {
      break block18
     }
     $4_1 = (Math_imul($4_1, 88) | 0) / 100 | 0;
    }
    $4_1 = (Math_imul($12_1 ? (HEAP8[$6_1 + 99 | 0] & 1 ? 94 : 100) : 100, $4_1) | 0) / 100 | 0;
    block21 : {
     block20 : {
      block19 : {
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
      if ($42($6_1, 6)) {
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
          HEAP16[$6_1 + 102 >> 1] = 0;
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
         HEAP16[$6_1 + 102 >> 1] = 0;
         HEAP8[$6_1 + 82 | 0] = 0;
         HEAP16[$6_1 + 62 >> 1] = 0;
         HEAP16[$6_1 + 64 >> 1] = 0;
         HEAP8[$6_1 + 85 | 0] = 0;
         HEAP8[$6_1 + 106 | 0] = 0;
         HEAP32[$6_1 + 44 >> 2] = HEAP32[$6_1 + 44 >> 2] + 1;
         HEAP8[$6_1 + 84 | 0] = HEAPU8[$6_1 + 84 | 0] + 1;
         if (($12_1 | 0) <= 0) {
          break block25
         }
         $8_1 = HEAPF32[$3_1 + 24 >> 2];
         break block26;
        }
        HEAP8[$6_1 + 95 | 0] = 12;
        HEAP16[$6_1 + 102 >> 1] = 0;
        HEAP8[$6_1 + 82 | 0] = 0;
        HEAP16[$6_1 + 62 >> 1] = 0;
        HEAP16[$6_1 + 64 >> 1] = 0;
        HEAP8[$6_1 + 85 | 0] = 0;
        HEAP8[$6_1 + 106 | 0] = 0;
        HEAP32[$6_1 + 44 >> 2] = HEAP32[$6_1 + 44 >> 2] + 1;
        HEAP8[$6_1 + 84 | 0] = HEAPU8[$6_1 + 84 | 0] + 1;
        $8_1 = Math_fround(-4.599999904632568);
        if (($12_1 | 0) <= 0) {
         break block25
        }
        break block26;
       }
       HEAP8[$6_1 + 95 | 0] = 12;
       HEAP16[$6_1 + 102 >> 1] = 0;
       HEAP8[$6_1 + 82 | 0] = 0;
       HEAP16[$6_1 + 62 >> 1] = 0;
       HEAP16[$6_1 + 64 >> 1] = 0;
       HEAP8[$6_1 + 85 | 0] = 0;
       HEAP8[$6_1 + 106 | 0] = 0;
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
    $36($0_1, $1_1, $2_1, $4_1);
    HEAP8[$7_1 + 103 | 0] = 1;
    block27 : {
     if (($16_1 | 0) != -1) {
      break block27
     }
     $8_1 = HEAPF32[$6_1 + 8 >> 2];
     if (($13_1 > Math_fround(0.0) ? $8_1 >= Math_fround(1034.0) : $8_1 <= Math_fround(46.0)) ^ 1) {
      break block27
     }
     $2_1 = HEAPU8[$7_1 + 95 | 0];
     if (1 << $2_1 & 1644168192 ? $2_1 >>> 0 <= 30 : 0) {
      break block27
     }
     HEAPF32[$7_1 + 16 >> 2] = HEAPF32[$6_1 + 16 >> 2] * Math_fround(-.800000011920929);
    }
    if (!$1_1) {
     $1_1 = $10_1 & 65535;
     HEAP32[$0_1 + 344 >> 2] = HEAP32[$0_1 + 344 >> 2] + Math_imul($4_1, $1_1 >>> 0 >= 8 ? 8 : $1_1);
    }
    block29 : {
     block30 : {
      if (!(!HEAPU8[$0_1 + 358 | 0] & HEAPU8[$0_1 + 359 | 0] != 3)) {
       if (!($11_1 | $20_1)) {
        break block29
       }
       $1_1 = $11_1 ? 1 : 4;
       break block30;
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
    block32 : {
     block31 : {
      if (!$11_1) {
       if ($1_1) {
        break block31
       }
       if (!$3_1) {
        $15($0_1, 0, $9_1, $15_1, 12);
        $1_1 = 1051373;
        break block32;
       }
       $15($0_1, 1, $9_1, $15_1, 16);
       $16($0_1, 1051067, 9);
       break block8;
      }
      $15($0_1, 6, $9_1, $15_1, 18);
      $16($0_1, $1_1 ? 1051382 : $3_1 ? 1051067 : 1051373, 9);
      $16($0_1, 1051391, 7);
      break block8;
     }
     $15($0_1, 5, $9_1, $15_1, 16);
     $1_1 = 1051382;
    }
    $16($0_1, $1_1, 9);
    break block8;
   }
   block33 : {
    if (!($17_1 & 1)) {
     $1_1 = 0;
     if (!HEAPU8[$3_1 + 39 | 0]) {
      break block33
     }
     block35 : {
      block34 : {
       if (!HEAPU8[$7_1 + 81 | 0]) {
        break block34
       }
       if (HEAP8[$7_1 + 97 | 0] & 1) {
        break block34
       }
       $1_1 = 2;
       if (HEAPU8[$7_1 + 96 | 0] == 1) {
        break block35
       }
      }
      $1_1 = $42($7_1, 7) ? 3 : 9;
     }
     $1_1 = ($10_1 | 0) / ($1_1 | 0) | 0;
     $1_1 = ($1_1 | 0) <= 3 ? 3 : $1_1;
     break block33;
    }
    $1_1 = ($10_1 | 0) / 5 | 0;
    $1_1 = ($1_1 | 0) <= 4 ? 4 : $1_1;
   }
   HEAP8[$6_1 + 95 | 0] = 5;
   HEAP16[$6_1 + 102 >> 1] = 0;
   HEAP8[$6_1 + 82 | 0] = 0;
   HEAP16[$6_1 + 62 >> 1] = 0;
   HEAP8[$6_1 + 85 | 0] = 0;
   HEAP16[$6_1 + 64 >> 1] = HEAPU16[$3_1 + 34 >> 1];
   HEAP32[$6_1 + 44 >> 2] = HEAP32[$6_1 + 44 >> 2] + 1;
   HEAP8[$6_1 + 107 | 0] = $4_1 >>> 3 & 1;
   $1_1 = HEAP32[$6_1 + 24 >> 2] - $1_1 | 0;
   HEAP32[$6_1 + 24 >> 2] = ($1_1 | 0) <= 1 ? 1 : $1_1;
   $14_1 = Math_fround($13_1 * Math_fround(Math_fround(HEAPF32[$3_1 + 20 >> 2] * Math_fround(.699999988079071)) + Math_fround(1.2000000476837158)));
   HEAPF32[$6_1 + 16 >> 2] = $14_1;
   $1_1 = HEAP32[$6_1 + 32 >> 2] + 4 | 0;
   $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
   HEAP32[$6_1 + 32 >> 2] = ($1_1 | 0) >= 100 ? 100 : $1_1;
   $1_1 = HEAPU8[$6_1 + 81 | 0];
   if ($1_1 >>> 0 <= 2) {
    $1_1 = HEAP32[$6_1 + 36 >> 2] + (HEAP32[($1_1 << 2) + 1051428 >> 2] << 4) | 0;
    $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
    HEAP32[$6_1 + 36 >> 2] = ($1_1 | 0) >= 1e3 ? 1e3 : $1_1;
   }
   $1_1 = HEAP32[$7_1 + 32 >> 2] + 4 | 0;
   $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
   HEAP32[$7_1 + 32 >> 2] = ($1_1 | 0) >= 100 ? 100 : $1_1;
   $1_1 = HEAPU8[$7_1 + 81 | 0];
   if ($1_1 >>> 0 <= 2) {
    $1_1 = HEAP32[$7_1 + 36 >> 2] + Math_imul(HEAP32[($1_1 << 2) + 1051428 >> 2], 10) | 0;
    $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
    HEAP32[$7_1 + 36 >> 2] = ($1_1 | 0) >= 1e3 ? 1e3 : $1_1;
   }
   block36 : {
    if (($16_1 | 0) != -1) {
     break block36
    }
    if (($13_1 > Math_fround(0.0) ? $8_1 >= Math_fround(1034.0) : $8_1 <= Math_fround(46.0)) ^ 1) {
     break block36
    }
    $1_1 = HEAPU8[$7_1 + 95 | 0];
    if (1 << $1_1 & 1644168192 ? $1_1 >>> 0 <= 30 : 0) {
     break block36
    }
    HEAPF32[$7_1 + 16 >> 2] = $14_1 * Math_fround(-.800000011920929);
   }
   HEAP8[$0_1 + 368 | 0] = 2;
   HEAP8[$0_1 + 366 | 0] = HEAPU8[$3_1 + 39 | 0] ? 6 : 4;
   $15($0_1, 2, $9_1, $15_1, 12);
   $16($0_1, 1051398, 5);
  }
  return ($19_1 | 0) != 0;
 }
 
 function $54($0_1, $1_1, $2_1) {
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
   $141($3_1 + $5_1 | 0, $1_1, $2_1)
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
 
 function $55($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = Math_fround(0);
  $4_1 = global$0 - 32 | 0;
  global$0 = $4_1;
  $54($0_1, $1_1, $2_1);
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
  $115($0_1, 1052620, 1048576, $4_1 + 16 | 0);
  $1_1 = HEAP32[$0_1 + 8 >> 2];
  if (($1_1 | 0) == HEAP32[$0_1 >> 2]) {
   $7($0_1, $1_1, 1)
  }
  HEAP32[$0_1 + 8 >> 2] = $1_1 + 1;
  HEAP8[$1_1 + HEAP32[$0_1 + 4 >> 2] | 0] = 44;
  global$0 = $4_1 + 32 | 0;
 }
 
 function $56($0_1, $1_1, $2_1) {
  var $3_1 = 0;
  $3_1 = HEAP32[$0_1 + 8 >> 2];
  if (HEAP32[$0_1 >> 2] - $3_1 >>> 0 < $2_1 >>> 0) {
   $7($0_1, $3_1, $2_1);
   $3_1 = HEAP32[$0_1 + 8 >> 2];
  }
  if ($2_1) {
   $141(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1)
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
 }
 
 function $57($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0;
  $5_1 = global$0 - 16 | 0;
  global$0 = $5_1;
  HEAP32[$5_1 >> 2] = $3_1;
  HEAP32[$5_1 + 4 >> 2] = $4_1;
  $54($0_1, $1_1, $2_1);
  HEAP32[$5_1 + 12 >> 2] = 4;
  HEAP32[$5_1 + 8 >> 2] = $5_1;
  $115($0_1, 1052620, 1049069, $5_1 + 8 | 0);
  $1_1 = HEAP32[$0_1 + 8 >> 2];
  if (($1_1 | 0) == HEAP32[$0_1 >> 2]) {
   $7($0_1, $1_1, 1)
  }
  HEAP32[$0_1 + 8 >> 2] = $1_1 + 1;
  HEAP8[$1_1 + HEAP32[$0_1 + 4 >> 2] | 0] = 44;
  global$0 = $5_1 + 16 | 0;
 }
 
 function $58($0_1, $1_1, $2_1, $3_1, $4_1) {
  $54($0_1, $1_1, $2_1);
  $59($0_1, $3_1, $4_1);
  $1_1 = HEAP32[$0_1 + 8 >> 2];
  if (($1_1 | 0) == HEAP32[$0_1 >> 2]) {
   $7($0_1, $1_1, 1)
  }
  HEAP32[$0_1 + 8 >> 2] = $1_1 + 1;
  HEAP8[$1_1 + HEAP32[$0_1 + 4 >> 2] | 0] = 44;
 }
 
 function $59($0_1, $1_1, $2_1) {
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
 
 function $60($0_1, $1_1, $2_1, $3_1) {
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
                   HEAP16[$2_1 + 4 >> 1] = HEAPU16[$5_1 + 1054768 >> 1];
                   HEAP16[$2_1 + 2 >> 1] = HEAPU16[$5_1 + 1054732 >> 1];
                   HEAP16[$2_1 >> 1] = HEAPU16[$5_1 + 1054696 >> 1];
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
           $33($5_1 + 10 | 0, $1_1);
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
              HEAP8[$2_1 + 39 | 0] = HEAPU8[1052535];
              $9_1 = $8_1 - 1 & 65535;
              $13_1 = (($3_1 - 12 & 65535) >>> 0) / ($4_1 >>> 0) | 0;
              $7_1 = $9_1 >>> 0 <= $13_1 >>> 0;
              HEAP8[$2_1 + 38 | 0] = $7_1;
              HEAPF32[$2_1 + 24 >> 2] = $7_1 ? Math_fround(-9.0) : Math_fround(0.0);
              HEAPF32[$2_1 + 20 >> 2] = $7_1 ? Math_fround(10.0) : Math_fround(.800000011920929);
              HEAP32[$2_1 >> 2] = HEAPU32[(($1_1 & 255) << 2) + 1054840 >> 2] / ($8_1 + 1 >>> 0) << $7_1;
              $1_1 = $9_1 >>> 0 < $13_1 >>> 0 ? $9_1 : $13_1;
              HEAP8[$2_1 + 36 | 0] = 1 << ($1_1 & 7);
              $1_1 = Math_imul($1_1, $4_1) + 12 | 0;
              HEAP16[$2_1 + 28 >> 1] = $1_1;
              HEAP16[$2_1 + 30 >> 1] = ($1_1 + $4_1 | 0) - 2;
              $4_1 = 1;
              break block30;
             }
             $132(1052572);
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
          $9_1 = $32($1_1);
          $31($7_1 + 4 | 0, $1_1);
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
                            $30($21_1, $1_1);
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
                     $132(1052588);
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
             $132(1052604);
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
        $132(1052540);
        wasm2js_trap();
       }
       $132(1052556);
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
 
 function $61($0_1, $1_1) {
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
 
 function $62($0_1, $1_1, $2_1) {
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
   $141(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1);
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
  return 0;
 }
 
 function $63($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  if (HEAPU8[1059612] != 1) {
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
      $3_1 = $79(4096, 1);
      if (!$3_1) {
       break block2
      }
      $5_1 = 4;
      $1_1 = 0;
     }
     block5 : {
      switch (HEAPU8[1059612] - 1 | 0) {
      case 1:
       $113(1050184, 125, 1050248);
       wasm2js_trap();
      case 0:
       HEAP8[1059612] = 2;
       $2_1 = HEAP32[264899];
       if ($2_1) {
        $0_1 = HEAP32[264898];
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
       $4(1059588, 4, 372);
       $4(1059600, 1, 1);
       break;
      default:
       break block5;
      };
     }
     HEAP8[1059612] = 1;
     HEAP32[264902] = $6_1;
     HEAP32[264901] = $3_1;
     HEAP32[264900] = $4_1;
     HEAP32[264899] = $7_1;
     HEAP32[264898] = $5_1;
     HEAP32[264897] = $8_1;
     HEAP32[264896] = $1_1;
     break block6;
    }
    $102(1, 4096);
    wasm2js_trap();
   }
  }
  return 1059584;
 }
 
 function $64($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $115($0_1, 1052620, $1_1, $2_1) | 0;
 }
 
 function $65($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0;
  $10_1 = global$0 - 384 | 0;
  global$0 = $10_1;
  $2_1 = $10_1 + 12 | 0;
  $5_1 = HEAPU8[((($0_1 >>> 8 & 255) >>> 0) % 18 | 0) + 1051564 | 0];
  $9_1 = HEAPU8[((($0_1 >>> 16 & 255) >>> 0) % 18 | 0) + 1051564 | 0];
  $3_1 = $0_1 >>> 24 | 0;
  $6_1 = $3_1 >>> 0 >= 3 ? 3 : $3_1;
  $7_1 = $1_1 >>> 8 | 0;
  $17_1 = $1_1 >>> 16 | 0;
  $3_1 = global$0 - 112 | 0;
  global$0 = $3_1;
  $4_1 = $3_1 + 56 | 0;
  $8_1 = HEAPU8[((($0_1 & 255) >>> 0) % 18 | 0) + 1051564 | 0];
  $11($4_1, $8_1);
  $12_1 = HEAP32[$3_1 + 56 >> 2];
  $11($4_1, $5_1);
  $13_1 = HEAP32[$3_1 + 56 >> 2];
  block3 : {
   block2 : {
    block1 : {
     block : {
      $14_1 = $79(320, 4);
      if ($14_1) {
       $15_1 = $79(288, 4);
       if (!$15_1) {
        break block
       }
       $0_1 = 1;
       $11_1 = ($6_1 & 255) == 3;
       if (!$11_1) {
        $16_1 = 7;
        $0_1 = $79(7, 1);
        if (!$0_1) {
         break block1
        }
        $4_1 = HEAPU8[1051028] | HEAPU8[1051029] << 8 | (HEAPU8[1051030] << 16 | HEAPU8[1051031] << 24);
        HEAP8[$0_1 + 3 | 0] = $4_1;
        HEAP8[$0_1 + 4 | 0] = $4_1 >>> 8;
        HEAP8[$0_1 + 5 | 0] = $4_1 >>> 16;
        HEAP8[$0_1 + 6 | 0] = $4_1 >>> 24;
        $4_1 = HEAPU8[1051025] | HEAPU8[1051026] << 8 | (HEAPU8[1051027] << 16 | HEAPU8[1051028] << 24);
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
       $4_1 = $79(128, 4);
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
       $142($2_1 + 152 | 0, 0, 48);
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
       HEAP8[$2_1 + 226 | 0] = 0;
       HEAP8[$2_1 + 227 | 0] = 0;
       HEAP8[$2_1 + 228 | 0] = 0;
       HEAP8[$2_1 + 229 | 0] = 0;
       HEAP8[$2_1 + 230 | 0] = 0;
       HEAP8[$2_1 + 231 | 0] = 0;
       HEAP8[$2_1 + 232 | 0] = 0;
       HEAP8[$2_1 + 232 | 0] = 0;
       HEAP8[$2_1 + 233 | 0] = 0;
       HEAP8[$2_1 + 234 | 0] = 0;
       HEAP8[$2_1 + 235 | 0] = 0;
       HEAP32[$2_1 + 256 >> 2] = $13_1;
       HEAP32[$2_1 + 252 >> 2] = $13_1;
       HEAP32[$2_1 + 244 >> 2] = 0;
       HEAP32[$2_1 + 248 >> 2] = 0;
       HEAP32[$2_1 + 236 >> 2] = 1143275520;
       HEAP32[$2_1 + 240 >> 2] = 1133772800;
       $142($2_1 + 260 | 0, 0, 48);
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
       HEAP8[$2_1 + 332 | 0] = 0;
       HEAP8[$2_1 + 333 | 0] = 0;
       HEAP8[$2_1 + 334 | 0] = 0;
       HEAP8[$2_1 + 335 | 0] = 0;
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
      $102(4, 320);
      wasm2js_trap();
     }
     $102(4, 288);
     wasm2js_trap();
    }
    $102(1, 7);
    wasm2js_trap();
   }
   $102(4, 128);
   wasm2js_trap();
  }
  $5_1 = 0;
  $0_1 = 0;
  block6 : {
   $3_1 = FUNCTION_TABLE[HEAP32[262615]](0) | 0;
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
       $141(($1_1 + $5_1 | 0) - 372 | 0, $2_1, 372);
       break block5;
      }
      $5_1 = HEAP32[$4_1 >> 2];
      if (($5_1 | 0) == ($6_1 | 0)) {
       $0_1 = global$0 - 16 | 0;
       global$0 = $0_1;
       $8($0_1 + 8 | 0, $4_1, $5_1, 1, 4, 372);
       $1_1 = HEAP32[$0_1 + 8 >> 2];
       if (($1_1 | 0) != -1) {
        $102($1_1, HEAP32[$0_1 + 12 >> 2]);
        wasm2js_trap();
       }
       global$0 = $0_1 + 16 | 0;
       $1_1 = HEAP32[$3_1 + 8 >> 2];
      }
      $141(Math_imul($6_1, 372) + $1_1 | 0, $2_1, 372);
      $0_1 = $6_1 + 1 | 0;
      HEAP32[$3_1 + 12 >> 2] = $0_1;
     }
     HEAP32[$3_1 >> 2] = HEAP32[$3_1 >> 2] + 1;
     break block6;
    }
    $126(1050380);
    wasm2js_trap();
   }
   $0($2_1);
   $86();
   wasm2js_trap();
  }
  global$0 = $10_1 + 384 | 0;
  return $0_1 | 0;
 }
 
 function $66($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 + 12 >> 2] = $0_1;
  if ($0_1) {
   block : {
    $1_1 = $2_1 + 12 | 0;
    $0_1 = FUNCTION_TABLE[HEAP32[262615]](0) | 0;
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
     $126(1050268);
     wasm2js_trap();
    }
    $86();
    wasm2js_trap();
   }
  }
  global$0 = $2_1 + 16 | 0;
 }
 
 function $67() {
  var $0_1 = 0;
  block : {
   $0_1 = FUNCTION_TABLE[HEAP32[262615]](0) | 0;
   if ($0_1) {
    if (HEAPU32[$0_1 >> 2] < 2147483647) {
     break block
    }
    $128(1050284);
    wasm2js_trap();
   }
   $86();
   wasm2js_trap();
  }
  return HEAP32[$0_1 + 20 >> 2];
 }
 
 function $68($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0, $3_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 + 12 >> 2] = $0_1;
  if ($0_1) {
   block1 : {
    $1_1 = $2_1 + 12 | 0;
    $0_1 = FUNCTION_TABLE[HEAP32[262615]](0) | 0;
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
     $126(1050300);
     wasm2js_trap();
    }
    $86();
    wasm2js_trap();
   }
  }
  global$0 = $2_1 + 16 | 0;
 }
 
 function $69($0_1, $1_1) {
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
    $0_1 = FUNCTION_TABLE[HEAP32[262615]](0) | 0;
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
     $126(1050348);
     wasm2js_trap();
    }
    $86();
    wasm2js_trap();
   }
  }
  global$0 = $3_1 + 16 | 0;
 }
 
 function $70($0_1, $1_1) {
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
    $3_1 = FUNCTION_TABLE[HEAP32[262615]](0) | 0;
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
      $126(1050396);
      wasm2js_trap();
     }
     HEAP32[$2_1 + 8 >> 2] = 1;
     HEAP32[$2_1 + 12 >> 2] = $5_1;
     HEAP32[$2_1 + 24 >> 2] = $2_1 + 12;
     HEAP32[$2_1 + 28 >> 2] = 2;
     HEAP32[$2_1 + 16 >> 2] = $2_1 + 8;
     HEAP32[$2_1 + 20 >> 2] = 2;
     $113(1048797, $2_1 + 16 | 0, 1050412);
     wasm2js_trap();
    }
    $86();
    wasm2js_trap();
   }
  }
  global$0 = $4_1 + 16 | 0;
 }
 
 function $71($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0, $3_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 + 12 >> 2] = $0_1;
  if ($0_1) {
   block1 : {
    $0_1 = $2_1 + 12 | 0;
    $1_1 = FUNCTION_TABLE[HEAP32[262615]](0) | 0;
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
       HEAP8[$0_1 + 329 | 0] = 1;
       HEAP8[$0_1 + 309 | 0] = 1;
       HEAP16[$0_1 + 288 >> 1] = HEAPU8[$0_1 + 327 | 0] ? 900 : 720;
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
     $126(1050316);
     wasm2js_trap();
    }
    $86();
    wasm2js_trap();
   }
  }
  global$0 = $2_1 + 16 | 0;
 }
 
 function $72($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 >> 2] = $0_1;
  block : {
   if (!$0_1) {
    $0_1 = $3(1050264, 2);
    break block;
   }
   $4_1 = $2_1 + 4 | 0;
   $3_1 = global$0 - 16 | 0;
   global$0 = $3_1;
   block4 : {
    $0_1 = FUNCTION_TABLE[HEAP32[262615]](0) | 0;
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
        $1_1 = $79(2, 1);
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
      $128(1050332);
      wasm2js_trap();
     }
     $102(1, 2);
     wasm2js_trap();
    }
    $86();
    wasm2js_trap();
   }
   $0_1 = $3(HEAP32[$2_1 + 8 >> 2], HEAP32[$2_1 + 12 >> 2]);
   $4($4_1, 1, 1);
  }
  global$0 = $2_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $73($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = Math_fround(0), $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0.0, $12_1 = 0, $13_1 = 0, $14_1 = 0.0, $15_1 = 0, $16_1 = 0.0, $17_1 = Math_fround(0), $18_1 = 0, $19_1 = 0, $20_1 = 0, $21_1 = 0, $22_1 = 0, $23_1 = 0, $24_1 = 0, $25_1 = Math_fround(0), $26_1 = 0, $27_1 = 0, $28_1 = 0, $29_1 = 0, $30_1 = Math_fround(0), $31_1 = Math_fround(0), $32_1 = 0, $33_1 = Math_fround(0), $34_1 = 0, $35_1 = 0, $36_1 = 0, $37_1 = 0.0, $38_1 = 0, $39_1 = 0, $40_1 = 0, $41_1 = 0, $42_1 = 0, $43_1 = 0, $44_1 = 0, $45_1 = 0, $46_1 = 0, $47_1 = 0, $48_1 = 0, $49_1 = 0, $50_1 = 0, $51_1 = 0, $52_1 = 0, $53_1 = 0, $54_1 = 0, $55_1 = 0, $56_1 = 0, $57_1 = 0, $58_1 = 0, $59_1 = 0, $60_1 = 0, $61_1 = 0, $62_1 = 0, $63_1 = 0, $64_1 = Math_fround(0), wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $43_1 = global$0 - 48 | 0;
  global$0 = $43_1;
  HEAP32[$43_1 + 8 >> 2] = $1_1;
  HEAP32[$43_1 + 4 >> 2] = $0_1;
  HEAP32[$43_1 + 12 >> 2] = $2_1;
  block : {
   if (!$0_1) {
    $0_1 = $3(1050264, 2);
    break block;
   }
   HEAP32[$43_1 + 40 >> 2] = $43_1 + 12;
   HEAP32[$43_1 + 36 >> 2] = $43_1 + 8;
   HEAP32[$43_1 + 32 >> 2] = $43_1 + 47;
   HEAP32[$43_1 + 28 >> 2] = $43_1 + 4;
   $62_1 = $43_1 + 16 | 0;
   $1_1 = $43_1 + 28 | 0;
   $51_1 = global$0 - 16 | 0;
   global$0 = $51_1;
   block280 : {
    block1 : {
     $49_1 = FUNCTION_TABLE[HEAP32[262615]](0) | 0;
     if (!$49_1) {
      break block1
     }
     block3 : {
      if (!HEAP32[$49_1 >> 2]) {
       HEAP32[$49_1 >> 2] = -1;
       block4 : {
        block2 : {
         $0_1 = HEAP32[HEAP32[$1_1 >> 2] >> 2] - 1 | 0;
         if ($0_1 >>> 0 < HEAPU32[$49_1 + 12 >> 2]) {
          $4_1 = HEAP32[$49_1 + 8 >> 2] + Math_imul($0_1, 372) | 0;
          if (HEAP32[$4_1 >> 2] != -1) {
           break block2
          }
         }
         $0_1 = 2;
         $1_1 = $79(2, 1);
         if (!$1_1) {
          break block3
         }
         HEAP8[$1_1 | 0] = 123;
         HEAP8[$1_1 + 1 | 0] = 125;
         HEAP32[$49_1 >> 2] = HEAP32[$49_1 >> 2] + 1;
         HEAP32[$51_1 + 12 >> 2] = 2;
         HEAP32[$51_1 + 8 >> 2] = $1_1;
         break block4;
        }
        $13_1 = HEAP32[HEAP32[$1_1 + 8 >> 2] >> 2];
        $10_1 = ($13_1 | 0) != -1;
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
         $15_1 = Math_imul($0_1, 12);
         $0_1 = HEAP32[$4_1 + 16 >> 2] + 9 | 0;
         while (1) {
          $1_1 = HEAPU8[$0_1 | 0];
          HEAP8[$0_1 | 0] = $1_1 - (($1_1 | 0) != 0);
          $0_1 = $0_1 + 12 | 0;
          $15_1 = $15_1 - 12 | 0;
          if ($15_1) {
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
          $26_1 = $2_1 + 21 | 0;
          while (1) {
           if (!HEAPU8[$26_1 - 12 | 0]) {
            if ($0_1 >>> 0 > $40_1 + 1 >>> 0) {
             $0_1 = $0_1 + ($40_1 ^ -1) | 0;
             while (1) {
              if (HEAPU8[$26_1 | 0]) {
               $15_1 = $2_1 + Math_imul($40_1, 12) | 0;
               $9_1 = $26_1 - 9 | 0;
               HEAP32[$15_1 + 8 >> 2] = HEAP32[$9_1 + 8 >> 2];
               $1_1 = HEAP32[$9_1 + 4 >> 2];
               HEAP32[$15_1 >> 2] = HEAP32[$9_1 >> 2];
               HEAP32[$15_1 + 4 >> 2] = $1_1;
               $40_1 = $40_1 + 1 | 0;
              }
              $26_1 = $26_1 + 12 | 0;
              $0_1 = $0_1 - 1 | 0;
              if ($0_1) {
               continue
              }
              break;
             };
            }
            HEAP32[$20_1 + 8 >> 2] = $40_1;
            break block5;
           }
           $26_1 = $26_1 + 12 | 0;
           $40_1 = $40_1 + 1 | 0;
           if (($0_1 | 0) != ($40_1 | 0)) {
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
         $15_1 = HEAPU8[$1_1 | 0];
         HEAP8[$1_1 | 0] = $15_1 - (($15_1 | 0) != 0);
         $0_1 = $0_1 + 108 | 0;
         if (($0_1 | 0) != 426) {
          continue
         }
         break;
        };
        HEAP32[$3_1 + 12 >> 2] = $8_1;
        HEAP32[$3_1 + 8 >> 2] = $5_1;
        HEAP32[$3_1 + 4 >> 2] = $13_1;
        HEAP32[$3_1 >> 2] = $10_1;
        $0_1 = $3_1;
        $15_1 = 1;
        while (1) {
         if (HEAP32[$0_1 >> 2] == 1) {
          $13($4_1, $39_1, HEAP32[$0_1 + 4 >> 2])
         }
         $39_1 = 1;
         $1_1 = $15_1 & 1;
         $15_1 = 0;
         $0_1 = $2_1;
         if ($1_1) {
          continue
         }
         break;
        };
        block279 : {
         block278 : {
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
                    $38_1 = $4_1 + 120 | 0;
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
                  $50($4_1, 0);
                  $50($4_1, 1);
                  $46($4_1);
                 }
                 if (HEAPU16[$4_1 + 352 >> 1] != 62) {
                  break block14
                 }
                 $18_1 = 1;
                 while (1) {
                  $1_1 = $38_1 + Math_imul($15_1, 108) | 0;
                  block15 : {
                   if (HEAP32[$1_1 + 24 >> 2] <= 0) {
                    break block15
                   }
                   if (HEAPU8[$1_1 + 95 | 0] == 14) {
                    break block15
                   }
                   $0_1 = HEAPU8[$4_1 + 323 | 0] != 14;
                   if (((HEAPU8[$4_1 + 215 | 0] == 14 ? ($0_1 ? 1 : -1) : $0_1 ? -1 : 0) & 255) != ($15_1 & 255)) {
                    break block15
                   }
                   HEAP16[$1_1 + 102 >> 1] = 0;
                   HEAP8[$1_1 + 82 | 0] = 0;
                   HEAP16[$1_1 + 62 >> 1] = 0;
                   HEAP16[$1_1 + 64 >> 1] = 0;
                   HEAP8[$1_1 + 95 | 0] = 13;
                   HEAP8[$1_1 + 85 | 0] = 0;
                   HEAP32[$1_1 + 44 >> 2] = HEAP32[$1_1 + 44 >> 2] + 1;
                  }
                  $15_1 = 1;
                  $0_1 = $18_1 & 1;
                  $18_1 = 0;
                  if ($0_1) {
                   continue
                  }
                  break;
                 };
                 break block14;
                }
                $16($4_1, 1050884, 10);
                $0_1 = HEAPU16[$4_1 + 352 >> 1];
                break block11;
               }
               HEAP8[$4_1 + 369 | 0] = $0_1 - 1;
               break block10;
              }
              HEAP32[$3_1 + 16 >> 2] = 0;
              HEAP32[$3_1 + 20 >> 2] = 0;
              $59_1 = $4_1 + 48 | 0;
              $52_1 = $3_1 + 473 | 0;
              $53_1 = $3_1 + 489 | 0;
              $60_1 = $3_1 + 128 | 0;
              $5_1 = $3_1 + 232 | 0;
              $18_1 = $3_1 + 16 | 0;
              $0_1 = $3_1;
              while (1) {
               block16 : {
                if (HEAP32[$0_1 >> 2] == 1) {
                 $0_1 = HEAP32[$0_1 + 4 >> 2];
                 break block16;
                }
                block59 : {
                 block53 : {
                  block21 : {
                   block43 : {
                    block44 : {
                     block46 : {
                      block64 : {
                       block55 : {
                        block54 : {
                         block63 : {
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
                               $32_1 = HEAPU8[$5_1 | 0];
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
                               $0_1 = HEAPU8[(Math_imul($15_1, 108) + $4_1 | 0) + 216 | 0] - 5 & 255;
                               if ($0_1 >>> 0 > 12) {
                                break block19
                               }
                               $5_1 = HEAP32[($0_1 << 2) + 1052668 >> 2];
                              }
                              $0_1 = HEAPU8[$4_1 + 363 | 0] + $5_1 | 0;
                              $32_1 = $0_1 >>> 0 >= 8 ? 8 : $0_1;
                             }
                             $45_1 = $15_1 ^ 1;
                             HEAP32[$3_1 + 116 >> 2] = $45_1;
                             $23_1 = $38_1 + Math_imul($15_1, 108) | 0;
                             $54_1 = HEAP32[$23_1 >> 2];
                             $55_1 = HEAP32[$23_1 + 4 >> 2];
                             $56_1 = HEAP32[$23_1 + 56 >> 2];
                             $0_1 = HEAPU8[$23_1 + 87 | 0] | HEAPU8[$23_1 + 88 | 0] << 8 | (HEAPU8[$23_1 + 89 | 0] << 16 | HEAPU8[$23_1 + 90 | 0] << 24);
                             $21_1 = HEAPU8[$23_1 + 91 | 0] | HEAPU8[$23_1 + 92 | 0] << 8 | (HEAPU8[$23_1 + 93 | 0] << 16 | HEAPU8[$23_1 + 94 | 0] << 24);
                             $57_1 = HEAP32[$23_1 + 48 >> 2];
                             $58_1 = HEAP32[$23_1 + 52 >> 2];
                             $35_1 = HEAP32[$23_1 + 76 >> 2];
                             $19_1 = HEAPU16[$23_1 + 74 >> 1];
                             $46_1 = HEAPU16[$23_1 + 66 >> 1] | HEAPU16[$23_1 + 68 >> 1] << 16;
                             $6_1 = HEAPU16[$23_1 + 70 >> 1] | HEAPU16[$23_1 + 72 >> 1] << 16;
                             $34_1 = HEAPU8[$23_1 + 85 | 0] | HEAPU8[$23_1 + 86 | 0] << 8;
                             $36_1 = HEAPU8[$23_1 + 84 | 0];
                             $41_1 = HEAPU16[$23_1 + 106 >> 1];
                             $42_1 = HEAPU8[$23_1 + 83 | 0];
                             $47_1 = HEAPU8[$23_1 + 104 | 0];
                             $40_1 = HEAPU8[$23_1 + 105 | 0];
                             $63_1 = HEAP32[$23_1 + 44 >> 2];
                             $44_1 = HEAPU8[$23_1 + 81 | 0] | HEAPU8[$23_1 + 82 | 0] << 8;
                             $50_1 = HEAPU8[$23_1 + 102 | 0];
                             $24_1 = HEAPU8[$23_1 + 103 | 0];
                             $48_1 = HEAPU16[$23_1 + 62 >> 1] | HEAPU16[$23_1 + 64 >> 1] << 16;
                             $26_1 = HEAP32[$23_1 + 40 >> 2];
                             $61_1 = HEAPU8[$23_1 + 95 | 0];
                             $27_1 = HEAPU16[$23_1 + 60 >> 1];
                             $29_1 = HEAPU16[$23_1 + 100 >> 1];
                             $28_1 = HEAP32[$23_1 + 24 >> 2];
                             $22_1 = HEAP32[$23_1 + 28 >> 2];
                             $12_1 = HEAP32[$23_1 + 32 >> 2];
                             $20_1 = HEAP32[$23_1 + 36 >> 2];
                             $13_1 = HEAP32[$23_1 + 96 >> 2];
                             $10_1 = HEAP32[$23_1 + 8 >> 2];
                             $8_1 = HEAP32[$23_1 + 12 >> 2];
                             $5_1 = HEAP32[$23_1 + 16 >> 2];
                             $1_1 = HEAP32[$23_1 + 20 >> 2];
                             HEAP8[$3_1 + 200 | 0] = HEAPU8[$23_1 + 80 | 0];
                             HEAP32[$3_1 + 136 >> 2] = $5_1;
                             HEAP32[$3_1 + 140 >> 2] = $1_1;
                             HEAP32[$3_1 + 128 >> 2] = $10_1;
                             HEAP32[$3_1 + 132 >> 2] = $8_1;
                             HEAP32[$3_1 + 216 >> 2] = $13_1;
                             HEAP32[$3_1 + 152 >> 2] = $12_1;
                             HEAP32[$3_1 + 156 >> 2] = $20_1;
                             HEAP32[$3_1 + 144 >> 2] = $28_1;
                             HEAP32[$3_1 + 148 >> 2] = $22_1;
                             HEAP16[$3_1 + 220 >> 1] = $29_1;
                             HEAP16[$3_1 + 180 >> 1] = $27_1;
                             HEAP8[$3_1 + 215 | 0] = $61_1;
                             HEAP32[$3_1 + 160 >> 2] = $26_1;
                             HEAP16[$3_1 + 182 >> 1] = $48_1;
                             HEAP16[$3_1 + 184 >> 1] = $48_1 >>> 16;
                             HEAP8[$3_1 + 223 | 0] = $24_1;
                             HEAP8[$3_1 + 222 | 0] = $50_1;
                             HEAP8[$3_1 + 201 | 0] = $44_1;
                             HEAP8[$3_1 + 202 | 0] = $44_1 >>> 8;
                             HEAP32[$3_1 + 164 >> 2] = $63_1;
                             HEAP8[$3_1 + 225 | 0] = $40_1;
                             HEAP8[$3_1 + 224 | 0] = $47_1;
                             HEAP8[$3_1 + 203 | 0] = $42_1;
                             HEAP16[$3_1 + 226 >> 1] = $41_1;
                             HEAP8[$3_1 + 204 | 0] = $36_1;
                             HEAP8[$3_1 + 205 | 0] = $34_1;
                             HEAP8[$3_1 + 206 | 0] = $34_1 >>> 8;
                             HEAP16[$3_1 + 186 >> 1] = $46_1;
                             HEAP16[$3_1 + 188 >> 1] = $46_1 >>> 16;
                             HEAP16[$3_1 + 190 >> 1] = $6_1;
                             HEAP16[$3_1 + 192 >> 1] = $6_1 >>> 16;
                             HEAP16[$3_1 + 194 >> 1] = $19_1;
                             HEAP32[$3_1 + 196 >> 2] = $35_1;
                             HEAP32[$3_1 + 168 >> 2] = $57_1;
                             HEAP32[$3_1 + 172 >> 2] = $58_1;
                             HEAP8[$3_1 + 207 | 0] = $0_1;
                             HEAP8[$3_1 + 208 | 0] = $0_1 >>> 8;
                             HEAP8[$3_1 + 209 | 0] = $0_1 >>> 16;
                             HEAP8[$3_1 + 210 | 0] = $0_1 >>> 24;
                             HEAP8[$3_1 + 211 | 0] = $21_1;
                             HEAP8[$3_1 + 212 | 0] = $21_1 >>> 8;
                             HEAP8[$3_1 + 213 | 0] = $21_1 >>> 16;
                             HEAP8[$3_1 + 214 | 0] = $21_1 >>> 24;
                             HEAP32[$3_1 + 176 >> 2] = $56_1;
                             HEAP32[$3_1 + 120 >> 2] = $54_1;
                             HEAP32[$3_1 + 124 >> 2] = $55_1;
                             $21_1 = $38_1 + Math_imul($45_1, 108) | 0;
                             $44_1 = HEAPU8[$21_1 + 91 | 0] | HEAPU8[$21_1 + 92 | 0] << 8 | (HEAPU8[$21_1 + 93 | 0] << 16 | HEAPU8[$21_1 + 94 | 0] << 24);
                             $35_1 = HEAP32[$21_1 >> 2];
                             $36_1 = HEAP32[$21_1 + 4 >> 2];
                             $41_1 = HEAP32[$21_1 + 48 >> 2];
                             $42_1 = HEAP32[$21_1 + 52 >> 2];
                             $40_1 = HEAP32[$21_1 + 56 >> 2];
                             $24_1 = HEAP32[$21_1 + 76 >> 2];
                             $26_1 = HEAPU16[$21_1 + 74 >> 1];
                             $54_1 = HEAPU16[$21_1 + 70 >> 1] | HEAPU16[$21_1 + 72 >> 1] << 16;
                             $27_1 = HEAPU16[$21_1 + 68 >> 1];
                             $55_1 = HEAPU16[$21_1 + 66 >> 1];
                             $48_1 = HEAPU8[$21_1 + 83 | 0] | HEAPU8[$21_1 + 84 | 0] << 8 | (HEAPU8[$21_1 + 85 | 0] << 16 | HEAPU8[$21_1 + 86 | 0] << 24);
                             $45_1 = HEAPU8[$21_1 + 87 | 0] | HEAPU8[$21_1 + 88 | 0] << 8 | (HEAPU8[$21_1 + 89 | 0] << 16 | HEAPU8[$21_1 + 90 | 0] << 24);
                             $29_1 = HEAP32[$21_1 + 104 >> 2];
                             $34_1 = HEAP32[$21_1 + 44 >> 2];
                             $28_1 = HEAPU8[$21_1 + 82 | 0];
                             $22_1 = HEAPU8[$21_1 + 102 | 0];
                             $56_1 = HEAPU8[$21_1 + 103 | 0];
                             $6_1 = HEAPU16[$21_1 + 62 >> 1];
                             $57_1 = HEAPU16[$21_1 + 64 >> 1];
                             $12_1 = HEAP32[$21_1 + 40 >> 2];
                             $46_1 = HEAPU8[$21_1 + 95 | 0];
                             $20_1 = HEAPU16[$21_1 + 60 >> 1];
                             $13_1 = HEAPU16[$21_1 + 100 >> 1];
                             $10_1 = HEAP32[$21_1 + 24 >> 2];
                             $8_1 = HEAP32[$21_1 + 28 >> 2];
                             $5_1 = HEAP32[$21_1 + 36 >> 2];
                             $1_1 = HEAP32[$21_1 + 32 >> 2];
                             $58_1 = HEAPU8[$21_1 + 81 | 0];
                             $0_1 = HEAP32[$21_1 + 96 >> 2];
                             $17_1 = HEAPF32[$21_1 + 8 >> 2];
                             $30_1 = HEAPF32[$21_1 + 12 >> 2];
                             $7_1 = HEAPF32[$21_1 + 16 >> 2];
                             $25_1 = HEAPF32[$21_1 + 20 >> 2];
                             HEAP8[$3_1 + 312 | 0] = HEAPU8[$21_1 + 80 | 0];
                             HEAPF32[$3_1 + 252 >> 2] = $25_1;
                             HEAPF32[$3_1 + 248 >> 2] = $7_1;
                             HEAPF32[$3_1 + 244 >> 2] = $30_1;
                             HEAPF32[$3_1 + 240 >> 2] = $17_1;
                             HEAP32[$3_1 + 328 >> 2] = $0_1;
                             HEAP8[$3_1 + 313 | 0] = $58_1;
                             HEAP32[$3_1 + 264 >> 2] = $1_1;
                             HEAP32[$3_1 + 268 >> 2] = $5_1;
                             HEAP32[$3_1 + 256 >> 2] = $10_1;
                             HEAP32[$3_1 + 260 >> 2] = $8_1;
                             HEAP16[$3_1 + 332 >> 1] = $13_1;
                             HEAP16[$3_1 + 292 >> 1] = $20_1;
                             HEAP8[$3_1 + 327 | 0] = $46_1;
                             HEAP32[$3_1 + 272 >> 2] = $12_1;
                             HEAP16[$3_1 + 296 >> 1] = $57_1;
                             HEAP16[$3_1 + 294 >> 1] = $6_1;
                             HEAP8[$3_1 + 335 | 0] = $56_1;
                             HEAP8[$3_1 + 334 | 0] = $22_1;
                             HEAP8[$3_1 + 314 | 0] = $28_1;
                             HEAP32[$3_1 + 276 >> 2] = $34_1;
                             HEAP32[$3_1 + 336 >> 2] = $29_1;
                             HEAP8[$3_1 + 315 | 0] = $48_1;
                             HEAP8[$3_1 + 316 | 0] = $48_1 >>> 8;
                             HEAP8[$3_1 + 317 | 0] = $48_1 >>> 16;
                             HEAP8[$3_1 + 318 | 0] = $48_1 >>> 24;
                             HEAP8[$3_1 + 319 | 0] = $45_1;
                             HEAP8[$3_1 + 320 | 0] = $45_1 >>> 8;
                             HEAP8[$3_1 + 321 | 0] = $45_1 >>> 16;
                             HEAP8[$3_1 + 322 | 0] = $45_1 >>> 24;
                             HEAP16[$3_1 + 298 >> 1] = $55_1;
                             HEAP16[$3_1 + 300 >> 1] = $27_1;
                             HEAP16[$3_1 + 302 >> 1] = $54_1;
                             HEAP16[$3_1 + 304 >> 1] = $54_1 >>> 16;
                             HEAP16[$3_1 + 306 >> 1] = $26_1;
                             HEAP32[$3_1 + 308 >> 2] = $24_1;
                             HEAP32[$3_1 + 288 >> 2] = $40_1;
                             HEAP32[$3_1 + 280 >> 2] = $41_1;
                             HEAP32[$3_1 + 284 >> 2] = $42_1;
                             HEAP32[$3_1 + 232 >> 2] = $35_1;
                             HEAP32[$3_1 + 236 >> 2] = $36_1;
                             HEAP8[$3_1 + 323 | 0] = $44_1;
                             HEAP8[$3_1 + 324 | 0] = $44_1 >>> 8;
                             HEAP8[$3_1 + 325 | 0] = $44_1 >>> 16;
                             HEAP8[$3_1 + 326 | 0] = $44_1 >>> 24;
                             $36_1 = $59_1 + Math_imul($15_1, 36) | 0;
                             $141($3_1 + 340 | 0, $36_1, 36);
                             $28_1 = HEAPU8[$3_1 + 216 | 0];
                             $11($3_1 + 376 | 0, $28_1);
                             $0_1 = HEAP32[$4_1 + 348 >> 2];
                             $0_1 = $0_1 << 13 ^ $0_1;
                             $0_1 = $0_1 >>> 17 ^ $0_1;
                             $5_1 = $0_1 << 5 ^ $0_1;
                             $0_1 = $5_1 << 13 ^ $5_1;
                             $0_1 = $0_1 >>> 17 ^ $0_1;
                             $1_1 = $0_1 << 5 ^ $0_1;
                             HEAP32[$4_1 + 348 >> 2] = $1_1;
                             $22_1 = HEAPU16[$3_1 + 368 >> 1];
                             HEAP16[$3_1 + 368 >> 1] = $22_1 - (($22_1 | 0) != 0);
                             $0_1 = HEAPU16[$3_1 + 372 >> 1];
                             $40_1 = $0_1 - (($0_1 | 0) != 0) | 0;
                             HEAP16[$3_1 + 372 >> 1] = $40_1;
                             $0_1 = HEAPU16[$3_1 + 370 >> 1];
                             $27_1 = $0_1 - (($0_1 | 0) != 0) | 0;
                             HEAP16[$3_1 + 370 >> 1] = $27_1;
                             $35_1 = ($1_1 >>> 8 >>> 0) % 100 | 0;
                             $41_1 = ($5_1 >>> 8 >>> 0) % 100 | 0;
                             if (($61_1 | 0) != 21) {
                              $7_1 = Math_fround($17_1 - HEAPF32[$3_1 + 128 >> 2]);
                              $8_1 = $7_1 >= Math_fround(0.0);
                              $0_1 = $8_1 ? 1 : 2;
                              $33_1 = Math_fround(Math_abs($7_1));
                              if ($61_1 >>> 0 >= 4) {
                               if (($61_1 | 0) == 5) {
                                break block20
                               }
                               $0_1 = 0;
                               if (!($50_1 & 1)) {
                                break block21
                               }
                               if (($63_1 | 0) == HEAP32[$3_1 + 364 >> 2]) {
                                break block21
                               }
                               HEAP32[$3_1 + 364 >> 2] = $63_1;
                               if ($32_1 >>> 0 > 8) {
                                break block22
                               }
                               if ($41_1 >>> 0 >= HEAPU32[($32_1 << 2) + 1050480 >> 2]) {
                                break block21
                               }
                               $8_1 = global$0 - 16 | 0;
                               global$0 = $8_1;
                               $10_1 = $3_1 + 120 | 0;
                               $5_1 = HEAPU8[$10_1 + 103 | 0];
                               block28 : {
                                block39 : {
                                 block41 : {
                                  block33 : {
                                   block40 : {
                                    block34 : {
                                     block36 : {
                                      block29 : {
                                       block38 : {
                                        block27 : {
                                         block24 : {
                                          block23 : {
                                           if (HEAP32[$10_1 + 32 >> 2] <= 99) {
                                            $1_1 = HEAPU8[$10_1 + 95 | 0];
                                            break block23;
                                           }
                                           block35 : {
                                            block31 : {
                                             block30 : {
                                              block25 : {
                                               if (!($5_1 & 1)) {
                                                block26 : {
                                                 $1_1 = HEAPU8[$10_1 + 95 | 0];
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
                                               $1_1 = HEAPU8[$10_1 + 95 | 0];
                                               if ($35_1 >>> 0 >= ($32_1 << 3) + 25 >>> 0) {
                                                break block23
                                               }
                                               if (($1_1 | 0) == 15) {
                                                break block23
                                               }
                                               $0_1 = HEAPU8[$10_1 + 81 | 0];
                                               if (HEAP8[$10_1 + 99 | 0] & 1 ? $0_1 : 0) {
                                                break block30
                                               }
                                               if ($0_1 >>> 0 > 1) {
                                                break block31
                                               }
                                               $0_1 = 256;
                                               break block28;
                                              }
                                              $1_1 = HEAPU16[$10_1 + 74 >> 1];
                                              block32 : {
                                               if (!HEAPU8[$10_1 + 97 | 0]) {
                                                break block32
                                               }
                                               if ($1_1) {
                                                break block32
                                               }
                                               if ($35_1 >>> 0 < 40) {
                                                break block33
                                               }
                                              }
                                              if ($1_1) {
                                               break block28
                                              }
                                              if ($35_1 >>> 0 < 40) {
                                               break block34
                                              }
                                              break block28;
                                             }
                                             $0_1 = ($35_1 >>> 0) % 5 >>> 0 < 2;
                                             break block35;
                                            }
                                            $0_1 = HEAPU8[$10_1 + 97 | 0] ^ 1;
                                           }
                                           $0_1 = $0_1 & 1 ? 264 : 256;
                                           break block28;
                                          }
                                          block37 : {
                                           switch ($1_1 - 7 | 0) {
                                           case 0:
                                            break block24;
                                           case 1:
                                            break block36;
                                           default:
                                            break block37;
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
                                         if ($35_1 >>> 0 > 44) {
                                          break block38
                                         }
                                         if (HEAPU8[$10_1 + 83 | 0] >= 2) {
                                          break block38
                                         }
                                         break block39;
                                        }
                                        if ($35_1 >>> 0 > 44) {
                                         break block38
                                        }
                                        if (HEAPU8[$10_1 + 83 | 0] < 2) {
                                         break block39
                                        }
                                       }
                                       $0_1 = $35_1 >>> 0 < 85 ? 32 : $32_1 >>> 0 < 2 ? 32 : 40;
                                       break block28;
                                      }
                                      $0_1 = 32;
                                      break block28;
                                     }
                                     $5_1 = $5_1 | $35_1 >>> 0 < 40;
                                     $1_1 = !HEAPU16[$10_1 + 74 >> 1];
                                     if ($1_1 & HEAPU8[$10_1 + 97 | 0] == 1) {
                                      break block40
                                     }
                                     if (!($1_1 & $5_1)) {
                                      break block28
                                     }
                                    }
                                    $0_1 = HEAPU8[$10_1 + 96 | 0];
                                    if ($0_1 >>> 0 > 13) {
                                     break block41
                                    }
                                    if (!(1 << $0_1 & 8591)) {
                                     break block41
                                    }
                                    if (($35_1 >>> 0) % 5 >>> 0 >= 2) {
                                     break block41
                                    }
                                    $0_1 = 72;
                                    break block28;
                                   }
                                   if (!($5_1 & 1)) {
                                    break block28
                                   }
                                  }
                                  $9($8_1 + 8 | 0, $10_1, $33_1, $35_1);
                                  $0_1 = HEAP32[$8_1 + 8 >> 2] & 1 ? HEAP32[$8_1 + 12 >> 2] : 0;
                                  break block28;
                                 }
                                 $0_1 = 64;
                                 break block28;
                                }
                                $0_1 = ($35_1 >>> 0) % 3 | 0 ? 16 : 24;
                               }
                               global$0 = $8_1 + 16 | 0;
                               break block21;
                              }
                              block47 : {
                               block45 : {
                                block42 : {
                                 if (($61_1 | 0) != 3) {
                                  if ($33_1 < Math_fround(150.0)) {
                                   break block42
                                  }
                                  if ($46_1 >>> 0 > 30) {
                                   break block43
                                  }
                                  $1_1 = 1 << $46_1;
                                  if ($1_1 & 1644167168) {
                                   break block44
                                  }
                                  if ($1_1 & 402653184) {
                                   break block45
                                  }
                                  if (($46_1 | 0) != 10) {
                                   break block43
                                  }
                                  if ($58_1) {
                                   break block44
                                  }
                                  if (!($33_1 < Math_fround(260.0))) {
                                   break block43
                                  }
                                  break block44;
                                 }
                                 $1_1 = HEAPU8[$3_1 + 375 | 0];
                                 $17_1 = HEAPF32[$3_1 + 132 >> 2];
                                 $7_1 = HEAPF32[$3_1 + 140 >> 2];
                                 if ($19_1) {
                                  break block46
                                 }
                                 if (!($1_1 & 1)) {
                                  break block46
                                 }
                                 if ($47_1 & 1) {
                                  break block46
                                 }
                                 if (!($7_1 > Math_fround(-2.0))) {
                                  break block46
                                 }
                                 if ($17_1 < Math_fround(236.0)) {
                                  break block47
                                 }
                                 break block46;
                                }
                                if ($46_1 >>> 0 > 30) {
                                 break block43
                                }
                                if (1 << $46_1 & 2114946944) {
                                 break block44
                                }
                                break block43;
                               }
                               if ($33_1 < Math_fround(280.0)) {
                                break block44
                               }
                               break block43;
                              }
                              $31($3_1 + 480 | 0, $28_1);
                              block52 : {
                               block48 : {
                                switch (HEAPU16[$3_1 + 480 >> 1] - 1 | 0) {
                                default:
                                 if (!($33_1 >= Math_fround(60.0))) {
                                  break block46
                                 }
                                 if (!($33_1 < Math_fround(210.0))) {
                                  break block46
                                 }
                                 break block52;
                                case 1:
                                 if (!($33_1 < Math_fround(110.0))) {
                                  break block46
                                 }
                                 break block52;
                                case 2:
                                 if (!($33_1 > Math_fround(90.0))) {
                                  break block46
                                 }
                                 break block52;
                                case 0:
                                 break block48;
                                };
                               }
                               if (!($33_1 < Math_fround(120.0))) {
                                break block46
                               }
                              }
                              if ($41_1 >>> 0 >= ($32_1 >>> 1 | 0) + 3 >>> 0) {
                               break block46
                              }
                              HEAP8[$3_1 + 375 | 0] = 0;
                              $141($36_1, $3_1 + 340 | 0, 36);
                              $0_1 = 72;
                              break block53;
                             }
                             if (($6_1 | 0) == 6) {
                              break block54
                             }
                             break block55;
                            }
                            $0_1 = 0;
                            block58 : {
                             switch ($1_1 - 1 | 0) {
                             case 0:
                              $0_1 = 8;
                              break block59;
                             case 1:
                              $0_1 = HEAPU32[$4_1 + 340 >> 2] % 70 >>> 0 < 2 ? 4 : 0;
                              break block59;
                             case 2:
                              break block58;
                             default:
                              break block59;
                             };
                            }
                            $17_1 = HEAPF32[($38_1 + Math_imul($15_1, 108) | 0) + 8 >> 2];
                            $8_1 = $38_1 + Math_imul($15_1 ^ 1, 108) | 0;
                            $1_1 = 0;
                            $0_1 = HEAP32[$4_1 + 8 >> 2];
                            block60 : {
                             if (!$0_1) {
                              break block60
                             }
                             $5_1 = Math_imul($0_1, 40);
                             $0_1 = HEAP32[$4_1 + 4 >> 2];
                             while (1) {
                              block61 : {
                               if (HEAPU8[$0_1 + 34 | 0] == ($15_1 | 0)) {
                                break block61
                               }
                               if (!(Math_fround(Math_abs(Math_fround(HEAPF32[$0_1 >> 2] - $17_1))) < Math_fround(120.0))) {
                                break block61
                               }
                               $1_1 = 1;
                               break block60;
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
                            block62 : {
                             if (!(1 << $0_1 & 2114946944 ? $0_1 >>> 0 <= 30 : 0)) {
                              if ($1_1) {
                               break block62
                              }
                              break block63;
                             }
                             if (!$1_1 & (Math_fround(Math_abs(Math_fround($7_1 - $17_1))) < Math_fround(170.0) ^ -1)) {
                              break block63
                             }
                            }
                            $0_1 = (($51($8_1) & 255) != 2 ? 8 : 0) | ($7_1 >= $17_1 ? 1 : 2);
                            break block59;
                           }
                           $1_1 = $40_1 & 65535;
                           HEAP16[$3_1 + 372 >> 1] = $1_1 >>> 0 <= 8 ? 8 : $1_1;
                           $0_1 = $0_1 | HEAPU8[$3_1 + 374 | 0] << 3 & 8;
                           break block21;
                          }
                          $117($32_1, 9, 1050516);
                          wasm2js_trap();
                         }
                         $0_1 = 0;
                         break block59;
                        }
                        if ($32_1 >>> 0 <= 8) {
                         $0_1 = 32;
                         if ($41_1 >>> 0 >= HEAP32[($32_1 << 2) + 1050568 >> 2] >>> 1 >>> 0) {
                          break block55
                         }
                         break block64;
                        }
                        $117($32_1, 9, 1050760);
                        wasm2js_trap();
                       }
                       $0_1 = 0;
                      }
                      $141($36_1, $3_1 + 340 | 0, 36);
                      break block53;
                     }
                     $0_1 = 0;
                     block65 : {
                      if (!($1_1 & 1)) {
                       break block65
                      }
                      if (HEAP8[$3_1 + 224 | 0] & 1) {
                       break block65
                      }
                      if (!($7_1 > Math_fround(1.0))) {
                       break block65
                      }
                      if (!($33_1 < Math_fround(HEAPF32[$3_1 + 404 >> 2] + Math_fround(24.0)))) {
                       break block65
                      }
                      if (!($17_1 > Math_fround(204.0))) {
                       break block65
                      }
                      HEAP8[$3_1 + 375 | 0] = 0;
                      $0_1 = $41_1 >>> 0 < 65 ? 32 : 16;
                     }
                     $141($36_1, $3_1 + 340 | 0, 36);
                     break block53;
                    }
                    if (($34_1 | 0) == HEAP32[$3_1 + 348 >> 2]) {
                     break block43
                    }
                    block67 : {
                     block66 : {
                      if ($32_1 >>> 0 <= 8) {
                       if ($6_1 >>> 0 < HEAPU16[($32_1 << 1) + 1050532 >> 1] >>> 1 >>> 0) {
                        break block43
                       }
                       HEAP32[$3_1 + 348 >> 2] = $34_1;
                       $1_1 = $3_1 + 232 | 0;
                       $5_1 = $52($1_1) & 65535;
                       if (($51($1_1) & 255) != 3) {
                        if ($5_1 >>> 0 <= $6_1 >>> 0) {
                         break block43
                        }
                        $1_1 = $5_1 - $6_1 | 0;
                        $10_1 = $1_1 >>> 0 <= $5_1 >>> 0 ? $1_1 : 0;
                        $5_1 = $32_1 << 2;
                        $1_1 = HEAP32[$5_1 + 1050568 >> 2];
                        if ($1_1 >>> 0 > $41_1 >>> 0) {
                         break block66
                        }
                        if (($10_1 & 65535) >>> 0 >= 12) {
                         break block43
                        }
                        if ($41_1 >>> 0 >= $1_1 + HEAP32[$5_1 + 1050604 >> 2] >>> 0) {
                         break block43
                        }
                        if (HEAPU16[$3_1 + 192 >> 1]) {
                         break block43
                        }
                        $141($36_1, $3_1 + 340 | 0, 36);
                        $0_1 = 128;
                        break block53;
                       }
                       if ($5_1 >>> 0 <= $6_1 >>> 0) {
                        break block67
                       }
                       if ($41_1 >>> 0 >= HEAPU32[($32_1 << 2) + 1050568 >> 2]) {
                        break block67
                       }
                       $141($36_1, $3_1 + 340 | 0, 36);
                       $0_1 = $35_1 >>> 0 >= 50 ? 4 : $0_1 | 4;
                       break block53;
                      }
                      $117($32_1, 9, 1050552);
                      wasm2js_trap();
                     }
                     $40_1 = $10_1 + 6 | 0;
                     HEAP16[$3_1 + 372 >> 1] = $40_1;
                     (wasm2js_i32$0 = $3_1, wasm2js_i32$1 = ($51($3_1 + 232 | 0) & 255) != 2 ^ $35_1 >>> 0 >= Math_imul($32_1, 6) + 45 >>> 0), HEAP8[wasm2js_i32$0 + 374 | 0] = wasm2js_i32$1;
                     break block43;
                    }
                    $141($36_1, $3_1 + 340 | 0, 36);
                    $0_1 = 0;
                    break block53;
                   }
                   $1_1 = $8_1 ? 2 : 1;
                   HEAP32[$3_1 + 460 >> 2] = $60_1;
                   $5_1 = HEAP32[$4_1 + 4 >> 2];
                   HEAP32[$3_1 + 448 >> 2] = $5_1;
                   HEAP32[$3_1 + 452 >> 2] = $5_1 + Math_imul(HEAP32[$4_1 + 8 >> 2], 40);
                   HEAP32[$3_1 + 456 >> 2] = $3_1 + 116;
                   $12_1 = $3_1 + 480 | 0;
                   block70 : {
                    block69 : {
                     $29_1 = $3_1 + 448 | 0;
                     $19_1 = HEAP32[$29_1 >> 2];
                     $13_1 = HEAP32[$29_1 + 4 >> 2];
                     if (($19_1 | 0) != ($13_1 | 0)) {
                      $10_1 = HEAP32[$29_1 + 12 >> 2];
                      $8_1 = HEAP32[HEAP32[$29_1 + 8 >> 2] >> 2];
                      while (1) {
                       block68 : {
                        if (($8_1 | 0) != HEAPU8[$19_1 + 34 | 0]) {
                         break block68
                        }
                        if (!HEAPU8[$19_1 + 36 | 0]) {
                         break block68
                        }
                        $17_1 = Math_fround(Math_abs(Math_fround(HEAPF32[$19_1 >> 2] - HEAPF32[$10_1 >> 2])));
                        $7_1 = Math_fround(Math_abs(HEAPF32[$19_1 + 8 >> 2]));
                        $31_1 = Math_fround(Math_fround($7_1 * Math_fround(15.0)) + Math_fround(20.0));
                        $5_1 = HEAPU8[$19_1 + 35 | 0];
                        $45_1 = $5_1 >>> 0 > 45;
                        $20_1 = $5_1 & 31;
                        if (($5_1 & 63) >>> 0 >= 32) {
                         $5_1 = 2609 >>> $20_1 | 0
                        } else {
                         $5_1 = ((1 << $20_1) - 1 & 2609) << 32 - $20_1 | 726552735 >>> $20_1
                        }
                        $5_1 = ($45_1 | $5_1) & 1;
                        if ($17_1 < ($5_1 ? $31_1 : Math_fround(46.0))) {
                         break block69
                        }
                       }
                       $19_1 = $19_1 + 40 | 0;
                       if (($13_1 | 0) != ($19_1 | 0)) {
                        continue
                       }
                       break;
                      };
                      HEAP32[$29_1 >> 2] = $19_1;
                     }
                     HEAP8[$12_1 + 8 | 0] = 2;
                     break block70;
                    }
                    HEAPF32[$12_1 + 12 >> 2] = $7_1;
                    HEAP8[$12_1 + 8 | 0] = $5_1;
                    HEAP32[$29_1 >> 2] = $19_1 + 40;
                    $5_1 = $19_1 + 30 | 0;
                    $5_1 = HEAPU16[$5_1 >> 1] | HEAPU16[$5_1 + 2 >> 1] << 16;
                    HEAPF32[$12_1 >> 2] = $17_1;
                    HEAP32[$12_1 + 4 >> 2] = $5_1;
                   }
                   block76 : {
                    block75 : {
                     block71 : {
                      $5_1 = HEAPU8[$3_1 + 488 | 0];
                      if (($5_1 | 0) == 2) {
                       break block71
                      }
                      $8_1 = HEAPU8[$53_1 | 0] | HEAPU8[$53_1 + 1 | 0] << 8 | (HEAPU8[$53_1 + 2 | 0] << 16 | HEAPU8[$53_1 + 3 | 0] << 24);
                      HEAP8[$52_1 | 0] = $8_1;
                      HEAP8[$52_1 + 1 | 0] = $8_1 >>> 8;
                      HEAP8[$52_1 + 2 | 0] = $8_1 >>> 16;
                      HEAP8[$52_1 + 3 | 0] = $8_1 >>> 24;
                      $8_1 = HEAPU8[$53_1 + 3 | 0] | HEAPU8[$53_1 + 4 | 0] << 8 | (HEAPU8[$53_1 + 5 | 0] << 16 | HEAPU8[$53_1 + 6 | 0] << 24);
                      HEAP8[$52_1 + 3 | 0] = $8_1;
                      HEAP8[$52_1 + 4 | 0] = $8_1 >>> 8;
                      HEAP8[$52_1 + 5 | 0] = $8_1 >>> 16;
                      HEAP8[$52_1 + 6 | 0] = $8_1 >>> 24;
                      HEAP8[$3_1 + 472 | 0] = $5_1;
                      $5_1 = HEAP32[$3_1 + 484 >> 2];
                      HEAP32[$3_1 + 464 >> 2] = HEAP32[$3_1 + 480 >> 2];
                      HEAP32[$3_1 + 468 >> 2] = $5_1;
                      $42_1 = $3_1 + 464 | 0;
                      $24_1 = global$0 - 32 | 0;
                      global$0 = $24_1;
                      $19_1 = HEAP32[$29_1 >> 2];
                      $5_1 = HEAP32[$29_1 + 4 >> 2];
                      if (($19_1 | 0) != ($5_1 | 0)) {
                       $26_1 = ($5_1 - $19_1 >>> 0) / 40 | 0;
                       $20_1 = $24_1 + 16 | 0;
                       $17_1 = HEAPF32[HEAP32[$29_1 + 12 >> 2] >> 2];
                       $13_1 = HEAP32[HEAP32[$29_1 + 8 >> 2] >> 2];
                       while (1) {
                        block72 : {
                         if (($13_1 | 0) != HEAPU8[$19_1 + 34 | 0]) {
                          break block72
                         }
                         if (!HEAPU8[$19_1 + 36 | 0]) {
                          break block72
                         }
                         $31_1 = Math_fround(Math_abs(Math_fround(HEAPF32[$19_1 >> 2] - $17_1)));
                         $7_1 = Math_fround(Math_abs(HEAPF32[$19_1 + 8 >> 2]));
                         $64_1 = Math_fround(Math_fround($7_1 * Math_fround(15.0)) + Math_fround(20.0));
                         $5_1 = HEAPU8[$19_1 + 35 | 0];
                         $12_1 = $5_1 >>> 0 > 45;
                         $8_1 = $5_1 & 31;
                         if (($5_1 & 63) >>> 0 >= 32) {
                          $5_1 = 2609 >>> $8_1 | 0
                         } else {
                          $5_1 = ((1 << $8_1) - 1 & 2609) << 32 - $8_1 | 726552735 >>> $8_1
                         }
                         $10_1 = ($12_1 | $5_1) & 1;
                         if (!($31_1 < ($10_1 ? $64_1 : Math_fround(46.0)))) {
                          break block72
                         }
                         $5_1 = $19_1 + 30 | 0;
                         HEAP32[$24_1 + 20 >> 2] = HEAPU16[$5_1 >> 1] | HEAPU16[$5_1 + 2 >> 1] << 16;
                         $5_1 = HEAP32[$42_1 + 12 >> 2];
                         HEAP32[$24_1 + 8 >> 2] = HEAP32[$42_1 + 8 >> 2];
                         HEAP32[$24_1 + 12 >> 2] = $5_1;
                         $5_1 = HEAP32[$42_1 + 4 >> 2];
                         $8_1 = HEAP32[$42_1 >> 2];
                         HEAP32[$24_1 >> 2] = $8_1;
                         HEAP32[$24_1 + 4 >> 2] = $5_1;
                         HEAPF32[$24_1 + 16 >> 2] = $31_1;
                         $12_1 = ((wasm2js_scratch_store_f32($31_1), wasm2js_scratch_load_i32(2)) | 0) < ($8_1 ^ $8_1 >> 31 >>> 1) ? $20_1 : $24_1;
                         $5_1 = $12_1;
                         $8_1 = HEAP32[$5_1 >> 2];
                         $5_1 = HEAP32[$5_1 + 4 >> 2];
                         HEAP32[$42_1 >> 2] = $8_1;
                         HEAP32[$42_1 + 4 >> 2] = $5_1;
                         HEAPF32[$24_1 + 28 >> 2] = $7_1;
                         HEAP8[$24_1 + 24 | 0] = $10_1;
                         $5_1 = HEAP32[$12_1 + 12 >> 2];
                         HEAP32[$42_1 + 8 >> 2] = HEAP32[$12_1 + 8 >> 2];
                         HEAP32[$42_1 + 12 >> 2] = $5_1;
                        }
                        $19_1 = $19_1 + 40 | 0;
                        $26_1 = $26_1 - 1 | 0;
                        if ($26_1) {
                         continue
                        }
                        break;
                       };
                      }
                      $5_1 = HEAP32[$42_1 + 12 >> 2];
                      $8_1 = $3_1 + 432 | 0;
                      HEAP32[$8_1 + 8 >> 2] = HEAP32[$42_1 + 8 >> 2];
                      HEAP32[$8_1 + 12 >> 2] = $5_1;
                      $5_1 = HEAP32[$42_1 + 4 >> 2];
                      HEAP32[$8_1 >> 2] = HEAP32[$42_1 >> 2];
                      HEAP32[$8_1 + 4 >> 2] = $5_1;
                      global$0 = $24_1 + 32 | 0;
                      $13_1 = HEAPU8[$3_1 + 440 | 0];
                      if (($13_1 | 0) == 2) {
                       break block71
                      }
                      $5_1 = HEAP32[$4_1 + 340 >> 2] - HEAPU16[$3_1 + 436 >> 1] | 0;
                      if (($5_1 | 0) == HEAP32[$3_1 + 360 >> 2]) {
                       break block71
                      }
                      $10_1 = HEAPU16[$3_1 + 438 >> 1];
                      HEAP32[$3_1 + 360 >> 2] = $5_1;
                      block74 : {
                       if ($32_1 >>> 0 <= 8) {
                        block73 : {
                         $8_1 = $32_1 << 2;
                         $5_1 = HEAP32[$8_1 + 1050568 >> 2];
                         if ($5_1 >>> 0 > $41_1 >>> 0) {
                          if ($13_1 & 1) {
                           break block73
                          }
                          if ($10_1 >>> 0 <= 6) {
                           break block74
                          }
                          $27_1 = 14;
                          HEAP16[$3_1 + 370 >> 1] = 14;
                          HEAP32[$3_1 + 344 >> 2] = $35_1 >>> 0 < 50 ? $0_1 : $1_1;
                          break block71;
                         }
                         if ($41_1 >>> 0 >= $5_1 + HEAP32[$8_1 + 1050604 >> 2] >>> 0) {
                          break block71
                         }
                         if (HEAPU16[$3_1 + 192 >> 1]) {
                          break block71
                         }
                         $141($36_1, $3_1 + 340 | 0, 36);
                         $0_1 = 128;
                         break block53;
                        }
                        if (!($33_1 > Math_fround(190.0))) {
                         break block74
                        }
                        $10($3_1 + 480 | 0, $28_1);
                        if ($35_1 >>> 0 >= HEAP32[$3_1 + 488 >> 2] + 30 >>> 0) {
                         break block74
                        }
                        $141($36_1, $3_1 + 340 | 0, 36);
                        $0_1 = $1_1 | 4;
                        break block53;
                       }
                       $117($32_1, 9, 1050640);
                       wasm2js_trap();
                      }
                      HEAP16[$3_1 + 372 >> 1] = 18;
                      $5_1 = ($35_1 ^ -1) & 1;
                      HEAP8[$3_1 + 374 | 0] = $5_1;
                      break block75;
                     }
                     if (!($40_1 & 65535)) {
                      break block76
                     }
                     $5_1 = HEAPU8[$3_1 + 374 | 0];
                    }
                    $141($36_1, $3_1 + 340 | 0, 36);
                    $0_1 = $0_1 | $5_1 << 3 & 248;
                    break block53;
                   }
                   block131 : {
                    block130 : {
                     block86 : {
                      block87 : {
                       block78 : {
                        block85 : {
                         block83 : {
                          block84 : {
                           block80 : {
                            block77 : {
                             if ($30_1 >= Math_fround(295.5) & $25_1 >= Math_fround(0.0)) {
                              break block77
                             }
                             if (!($25_1 > Math_fround(-3.0))) {
                              break block77
                             }
                             if (!($33_1 < Math_fround(120.0))) {
                              break block77
                             }
                             if (($34_1 | 0) == HEAP32[$3_1 + 352 >> 2]) {
                              break block77
                             }
                             if ($46_1 - 11 >>> 0 < 2) {
                              break block78
                             }
                             block79 : {
                              switch ($46_1 - 21 | 0) {
                              case 0:
                               break block78;
                              case 2:
                               break block80;
                              default:
                               break block79;
                              };
                             }
                             HEAP32[$3_1 + 352 >> 2] = $34_1;
                             if ($32_1 >>> 0 <= 8) {
                              if ($41_1 >>> 0 >= HEAPU32[($32_1 << 2) + 1050656 >> 2]) {
                               break block77
                              }
                              block81 : {
                               if (HEAPU8[$3_1 + 217 | 0]) {
                                break block81
                               }
                               block82 : {
                                switch ($28_1 | 0) {
                                case 0:
                                case 3:
                                 break block82;
                                default:
                                 break block81;
                                };
                               }
                               if (HEAPU16[$3_1 + 194 >> 1]) {
                                break block81
                               }
                               $141($36_1, $3_1 + 340 | 0, 36);
                               $0_1 = 72;
                               break block53;
                              }
                              if ($35_1 >>> 0 >= 35) {
                               HEAP8[$3_1 + 374 | 0] = 0;
                               HEAP16[$3_1 + 372 >> 1] = 20;
                               break block77;
                              }
                              $141($36_1, $3_1 + 340 | 0, 36);
                              $0_1 = 32;
                              break block53;
                             }
                             $117($32_1, 9, 1050692);
                             wasm2js_trap();
                            }
                            if ($46_1 >>> 0 > 30) {
                             break block78
                            }
                            if (1 << $46_1 & 2114946944) {
                             break block83
                            }
                            if (($46_1 | 0) == 20) {
                             break block84
                            }
                            if (($46_1 | 0) != 23) {
                             break block78
                            }
                           }
                           if ($55_1 >>> 0 <= 6) {
                            break block78
                           }
                           break block85;
                          }
                          if ($6_1 >>> 0 < 7) {
                           break block78
                          }
                          if (!($56_1 & 1)) {
                           break block85
                          }
                          break block78;
                         }
                         $5_1 = $52($3_1 + 232 | 0);
                         if ($57_1 >>> 0 <= ($6_1 + 8 & 65535) >>> 0) {
                          break block78
                         }
                         if ($6_1 >>> 0 <= ($5_1 & 65535) >>> 0) {
                          break block78
                         }
                        }
                        if (!($33_1 < Math_fround(HEAPF32[$3_1 + 404 >> 2] + Math_fround(26.0)))) {
                         break block78
                        }
                        if (($34_1 | 0) == HEAP32[$3_1 + 356 >> 2]) {
                         break block78
                        }
                        HEAP32[$3_1 + 356 >> 2] = $34_1;
                        if ($32_1 >>> 0 > 8) {
                         break block86
                        }
                        if ($41_1 >>> 0 >= HEAPU32[($32_1 << 2) + 1050708 >> 2]) {
                         break block78
                        }
                        $141($36_1, $3_1 + 340 | 0, 36);
                        if (HEAP32[$3_1 + 152 >> 2] > 99) {
                         if ($35_1 >>> 0 < Math_imul($32_1, 6) + 40 >>> 0) {
                          break block87
                         }
                        }
                        $0_1 = $35_1 >>> 0 < 60 ? 32 : 16;
                        break block53;
                       }
                       block90 : {
                        block89 : {
                         block88 : {
                          if ($22_1 >>> 0 > 1) {
                           break block88
                          }
                          if (!($33_1 > Math_fround(70.0))) {
                           break block88
                          }
                          if ($27_1 & 65535) {
                           break block89
                          }
                         }
                         if ($22_1 >>> 0 >= 2) {
                          break block90
                         }
                         $26_1 = $3_1 + 340 | 0;
                         $22_1 = $3_1 + 232 | 0;
                         $29_1 = global$0 - 96 | 0;
                         global$0 = $29_1;
                         $28_1 = $3_1 + 120 | 0;
                         $12_1 = HEAPU8[$28_1 + 96 | 0];
                         $10($29_1 + 20 | 0, $12_1);
                         $11($29_1 + 36 | 0, $12_1);
                         block94 : {
                          block91 : {
                           if ($32_1 >>> 0 < 9) {
                            HEAP32[$26_1 + 4 >> 2] = 0;
                            $5_1 = HEAP32[$4_1 + 348 >> 2];
                            $5_1 = $5_1 << 13 ^ $5_1;
                            $5_1 = $5_1 >>> 17 ^ $5_1;
                            $8_1 = $5_1 << 5 ^ $5_1;
                            $5_1 = $8_1 << 13 ^ $8_1;
                            $5_1 = $5_1 >>> 17 ^ $5_1;
                            $13_1 = $5_1 << 5 ^ $5_1;
                            HEAP32[$4_1 + 348 >> 2] = $13_1;
                            $27_1 = ($13_1 >>> 8 >>> 0) % 100 | 0;
                            $5_1 = HEAP32[($32_1 << 2) + 1050776 >> 2];
                            HEAP16[$26_1 + 28 >> 1] = ($27_1 >>> 0) % (($5_1 >>> 0 <= 1 ? 1 : $5_1) >>> 0) + ($5_1 >>> 1);
                            $24_1 = ($8_1 >>> 8 >>> 0) % 100 | 0;
                            $8_1 = $32_1 << 3;
                            $20_1 = HEAPU8[$28_1 + 81 | 0];
                            $10_1 = HEAPU16[$28_1 + 74 >> 1];
                            if (HEAP32[$28_1 + 36 >> 2] < 1e3) {
                             break block91
                            }
                            if ($20_1 >>> 0 >= 3) {
                             break block91
                            }
                            if (!($33_1 > Math_fround(160.0))) {
                             block92 : {
                              block93 : {
                               $5_1 = HEAPU8[$22_1 + 95 | 0];
                               switch ($5_1 - 21 | 0) {
                               case 1:
                                break block91;
                               case 0:
                               case 2:
                                break block92;
                               default:
                                break block93;
                               };
                              }
                              if ($5_1 - 11 >>> 0 >= 2) {
                               break block91
                              }
                             }
                            }
                            if ($27_1 >>> 0 >= $8_1 + 16 >>> 0) {
                             break block91
                            }
                            $0_1 = $13_1 ^ $13_1 << 13;
                            $0_1 = $0_1 >>> 17 ^ $0_1;
                            $0_1 = $0_1 << 5 ^ $0_1;
                            HEAP32[$4_1 + 348 >> 2] = $0_1;
                            $1_1 = (HEAPU8[$28_1 + 97 | 0] ^ ($0_1 >>> 8 >>> 0) % 100 >>> 0 < ($20_1 ? ($32_1 << 2) + 50 | 0 : 50) >>> 0) & 1 ? 1024 : 512;
                            break block94;
                           }
                           $117($32_1, 9, 1050812);
                           wasm2js_trap();
                          }
                          block95 : {
                           if (HEAP32[$28_1 + 32 >> 2] <= 99) {
                            break block95
                           }
                           block96 : {
                            block97 : {
                             $5_1 = HEAPU8[$22_1 + 95 | 0];
                             switch ($5_1 - 21 | 0) {
                             case 0:
                             case 2:
                              break block95;
                             case 1:
                              break block96;
                             default:
                              break block97;
                             };
                            }
                            if ($5_1 - 11 >>> 0 < 2) {
                             break block95
                            }
                           }
                           if ($24_1 >>> 0 >= Math_imul($32_1, 3) + 10 >>> 0) {
                            break block95
                           }
                           block101 : {
                            block100 : {
                             if (!(HEAP8[$28_1 + 99 | 0] & 1 ? $20_1 : 0)) {
                              $5_1 = HEAPU8[$28_1 + 97 | 0];
                              block99 : {
                               if (!$5_1) {
                                if ($33_1 < Math_fround(150.0)) {
                                 break block99
                                }
                                if (HEAP8[$29_1 + 85 | 0] & 1) {
                                 break block99
                                }
                                if ($20_1 >>> 0 <= 1) {
                                 break block95
                                }
                                break block100;
                               }
                               $12($29_1 + 90 | 0, $12_1);
                               if (HEAPU16[$29_1 + 90 >> 1] != 1) {
                                break block99
                               }
                               if (!($33_1 >= Math_fround(60.0))) {
                                break block95
                               }
                               if (!($33_1 < Math_fround(330.0))) {
                                break block95
                               }
                              }
                              if ($20_1 >>> 0 > 1) {
                               break block100
                              }
                              $1_1 = 256;
                              break block94;
                             }
                             $0_1 = ($27_1 >>> 0) % 5 >>> 0 < 2;
                             break block101;
                            }
                            $0_1 = $5_1 ^ 1;
                           }
                           $1_1 = $0_1 ? 264 : 256;
                           break block94;
                          }
                          $8_1 = $8_1 + 30 | 0;
                          block104 : {
                           block103 : {
                            block102 : {
                             $5_1 = HEAPU8[$28_1 + 97 | 0];
                             if (!$5_1) {
                              if (!$10_1) {
                               break block102
                              }
                              break block103;
                             }
                             if ($10_1) {
                              break block103
                             }
                             if ($27_1 >>> 0 >= Math_imul($8_1, 3) >>> 2 >>> 0) {
                              break block102
                             }
                             $9($29_1 + 8 | 0, $28_1, $33_1, $24_1);
                             if (HEAP32[$29_1 + 8 >> 2] != 1) {
                              break block102
                             }
                             $1_1 = HEAP32[$29_1 + 12 >> 2];
                             break block94;
                            }
                            $10_1 = $5_1 ^ 1;
                            break block104;
                           }
                           $10_1 = 0;
                          }
                          block129 : {
                           block107 : {
                            block105 : {
                             block114 : {
                              block110 : {
                               block112 : {
                                block113 : {
                                 block115 : {
                                  block116 : {
                                   block117 : {
                                    block118 : {
                                     block119 : {
                                      block120 : {
                                       block121 : {
                                        block122 : {
                                         block124 : {
                                          block125 : {
                                           block126 : {
                                            block127 : {
                                             block123 : {
                                              block111 : {
                                               block109 : {
                                                block108 : {
                                                 block106 : {
                                                  if (!($33_1 > Math_fround(250.0))) {
                                                   if (!($33_1 > Math_fround(HEAPF32[$29_1 + 64 >> 2] + Math_fround(14.0)))) {
                                                    $34_1 = 1;
                                                    if (HEAPU8[$22_1 + 56 | 0] & 8) {
                                                     $34_1 = !(HEAPF32[$22_1 + 12 >> 2] >= Math_fround(295.5)) | !(HEAPF32[$22_1 + 20 >> 2] >= Math_fround(0.0))
                                                    }
                                                    if (!($33_1 < Math_fround(62.0))) {
                                                     break block105
                                                    }
                                                    if ($24_1 >>> 0 >= HEAP32[$29_1 + 32 >> 2] + (HEAPU8[$22_1 + 95 | 0] == 2 ? 12 : 0) >>> 0) {
                                                     break block105
                                                    }
                                                    $1_1 = ($27_1 >>> 0 < 65 ? $1_1 : $0_1) | 32;
                                                    break block94;
                                                   }
                                                   $5_1 = HEAP32[$29_1 + 20 >> 2];
                                                   if ($5_1 >>> 0 <= $24_1 >>> 0) {
                                                    if ($24_1 >>> 0 < $5_1 + HEAP32[$29_1 + 28 >> 2] >>> 0) {
                                                     break block106
                                                    }
                                                    if ($10_1 & HEAPU8[$29_1 + 84 | 0] ? $27_1 >>> 0 <= 59 : 0) {
                                                     break block107
                                                    }
                                                    if ($27_1 >>> 0 >= 30) {
                                                     HEAP32[$26_1 + 28 >> 2] = 655360;
                                                     $1_1 = $0_1 | 8;
                                                     HEAP32[$26_1 + 4 >> 2] = $1_1;
                                                     break block94;
                                                    }
                                                    HEAP32[$26_1 + 4 >> 2] = $0_1;
                                                    HEAP16[$26_1 + 28 >> 1] = 0;
                                                    HEAP16[$26_1 + 30 >> 1] = (($24_1 >>> 0) % 12 | 0) + 8;
                                                    $1_1 = $0_1;
                                                    break block94;
                                                   }
                                                   if ($10_1 & $27_1 >>> 0 < (($8_1 & 255) >>> 0) / 3 >>> 0) {
                                                    break block108
                                                   }
                                                   if ($27_1 >>> 0 <= 82) {
                                                    HEAP32[$26_1 + 4 >> 2] = $1_1;
                                                    HEAP16[$26_1 + 28 >> 1] = 0;
                                                    HEAP16[$26_1 + 30 >> 1] = (($27_1 >>> 0) % 14 | 0) + 8;
                                                    break block94;
                                                   }
                                                   $1_1 = $1_1 | 128;
                                                   break block94;
                                                  }
                                                  if ($10_1 & $24_1 >>> 0 < HEAPU32[$29_1 + 24 >> 2]) {
                                                   break block109
                                                  }
                                                  if ($10_1 & $24_1 >>> 0 < 26 & ($12_1 & 30) == 10) {
                                                   break block110
                                                  }
                                                  if ($27_1 >>> 0 < 18) {
                                                   break block111
                                                  }
                                                  if ($27_1 >>> 0 >= (HEAP32[$29_1 + 28 >> 2] >>> 1 | 0) + 18 >>> 0) {
                                                   HEAP32[$26_1 + 4 >> 2] = $1_1;
                                                   HEAP16[$26_1 + 28 >> 1] = 0;
                                                   HEAP16[$26_1 + 30 >> 1] = (($24_1 >>> 0) % 20 | 0) + 14;
                                                   break block94;
                                                  }
                                                  HEAP8[$26_1 + 35 | 0] = 1;
                                                  $1_1 = $1_1 | 4;
                                                  break block94;
                                                 }
                                                 HEAP8[$26_1 + 35 | 0] = 1;
                                                 $1_1 = $1_1 | 4;
                                                 break block94;
                                                }
                                                switch ($12_1 - 1 | 0) {
                                                case 0:
                                                 break block112;
                                                case 1:
                                                 break block113;
                                                case 4:
                                                 break block115;
                                                case 5:
                                                 break block116;
                                                case 6:
                                                 break block117;
                                                case 7:
                                                 break block118;
                                                case 8:
                                                 break block119;
                                                case 9:
                                                 break block120;
                                                case 10:
                                                 break block121;
                                                case 11:
                                                 break block122;
                                                case 12:
                                                 break block123;
                                                case 13:
                                                 break block124;
                                                case 14:
                                                 break block125;
                                                case 15:
                                                 break block126;
                                                case 16:
                                                 break block127;
                                                default:
                                                 break block114;
                                                };
                                               }
                                               $1_1 = ($12_1 | 0) != 4 ? 64 : $27_1 >>> 0 < 40 ? 72 : 64;
                                               break block94;
                                              }
                                              $1_1 = $1_1 | 128;
                                              break block94;
                                             }
                                             if (!($33_1 < Math_fround(125.0))) {
                                              break block94
                                             }
                                             $1_1 = $24_1 & 1 ? 72 : 64;
                                             break block94;
                                            }
                                            if (!($24_1 & 1)) {
                                             break block110
                                            }
                                            break block114;
                                           }
                                           if (!($24_1 & 1)) {
                                            break block110
                                           }
                                           break block114;
                                          }
                                          if (!($24_1 & 1)) {
                                           break block110
                                          }
                                          break block114;
                                         }
                                         if (!($24_1 & 1)) {
                                          break block110
                                         }
                                         break block114;
                                        }
                                        if (!($24_1 & 1)) {
                                         break block110
                                        }
                                        break block114;
                                       }
                                       if (!($24_1 & 1)) {
                                        break block110
                                       }
                                       break block114;
                                      }
                                      if (!($24_1 & 1)) {
                                       break block110
                                      }
                                      break block114;
                                     }
                                     if (!($24_1 & 1)) {
                                      break block110
                                     }
                                     break block114;
                                    }
                                    if ($33_1 < Math_fround(112.0)) {
                                     break block110
                                    }
                                    break block114;
                                   }
                                   if (!($24_1 & 1)) {
                                    break block110
                                   }
                                   break block114;
                                  }
                                  if (!($33_1 < Math_fround(150.0))) {
                                   break block114
                                  }
                                  if (!(($24_1 >>> 0) % 3 | 0)) {
                                   break block110
                                  }
                                  break block114;
                                 }
                                 if (!($24_1 & 1)) {
                                  break block110
                                 }
                                 break block114;
                                }
                                if (!($24_1 & 1)) {
                                 break block110
                                }
                                break block114;
                               }
                               if ($24_1 & 1) {
                                break block114
                               }
                              }
                              $1_1 = 72;
                              break block94;
                             }
                             $1_1 = $33_1 > Math_fround(175.0) ? (HEAPU8[$29_1 + 84 | 0] ? 64 : $1_1) : 64;
                             break block94;
                            }
                            if ($27_1 >>> 0 < 34) {
                             $1_1 = 16;
                             break block94;
                            }
                            if ($27_1 >>> 0 < 46) {
                             $1_1 = 24;
                             break block94;
                            }
                            if ($27_1 >>> 0 < 61) {
                             $1_1 = 32;
                             break block94;
                            }
                            block128 : {
                             if ($27_1 >>> 0 > 68) {
                              break block128
                             }
                             if (!($32_1 >>> 0 < 3 | $34_1)) {
                              break block128
                             }
                             $1_1 = 40;
                             break block94;
                            }
                            if ($27_1 >>> 0 <= 75) {
                             HEAP8[$26_1 + 35 | 0] = 1;
                             $1_1 = $1_1 | 4;
                             break block94;
                            }
                            if (!($10_1 & $27_1 >>> 0 < 82)) {
                             break block129
                            }
                           }
                           $1_1 = 64;
                           break block94;
                          }
                          if ($27_1 >>> 0 <= 86) {
                           $1_1 = $0_1 | 128;
                           break block94;
                          }
                          HEAP16[$26_1 + 28 >> 1] = 0;
                          HEAP16[$26_1 + 30 >> 1] = (($24_1 >>> 0) % 12 | 0) + 10;
                          $1_1 = $24_1 >>> 0 < 50 ? $0_1 : $0_1 | 8;
                          HEAP32[$26_1 + 4 >> 2] = $1_1;
                         }
                         global$0 = $29_1 + 96 | 0;
                         $0_1 = $1_1;
                         $141($36_1, $26_1, 36);
                         break block53;
                        }
                        $0_1 = HEAP32[$3_1 + 344 >> 2];
                        $141($36_1, $3_1 + 340 | 0, 36);
                        break block53;
                       }
                       $0_1 = HEAP32[$3_1 + 344 >> 2];
                       $141($36_1, $3_1 + 340 | 0, 36);
                       $0_1 = $33_1 > Math_fround(300.0) ? $1_1 : $0_1 & 11;
                       break block53;
                      }
                      $1_1 = HEAPU8[$3_1 + 201 | 0];
                      if (HEAP8[$3_1 + 219 | 0] & 1 ? $1_1 : 0) {
                       break block130
                      }
                      $0_1 = 256;
                      if ($1_1 >>> 0 <= 1) {
                       break block53
                      }
                      $0_1 = HEAPU8[$3_1 + 217 | 0] ^ 1;
                      break block131;
                     }
                     $117($32_1, 9, 1050744);
                     wasm2js_trap();
                    }
                    $0_1 = ($41_1 >>> 0) % 5 >>> 0 < 2;
                   }
                   $0_1 = $0_1 & 1 ? 264 : 256;
                   break block53;
                  }
                  $141($36_1, $3_1 + 340 | 0, 36);
                 }
                 $0_1 = (HEAP32[$36_1 >> 2] ^ -1 | -2033) & $0_1;
                 HEAP32[$36_1 >> 2] = $0_1;
                }
                $13($4_1, $15_1, $0_1);
               }
               HEAP32[$18_1 >> 2] = $0_1;
               $15_1 = 1;
               $1_1 = $39_1 & 1;
               $5_1 = $3_1 + 120 | 0;
               $39_1 = 0;
               $0_1 = $2_1;
               $18_1 = $9_1;
               if ($1_1) {
                continue
               }
               break;
              };
              $8_1 = HEAP32[$3_1 + 16 >> 2];
              $44($4_1, 0, $8_1);
              $9_1 = HEAP32[$3_1 + 20 >> 2];
              $44($4_1, 1, $9_1);
              $18_1 = 1;
              $15_1 = 0;
              while (1) {
               $0_1 = $38_1 + Math_imul($15_1, 108) | 0;
               block132 : {
                if (HEAPU8[$0_1 + 95 | 0] != 21) {
                 break block132
                }
                if (HEAPU8[($38_1 + Math_imul($15_1 ^ 1, 108) | 0) + 95 | 0] == 20) {
                 break block132
                }
                HEAP16[$0_1 + 102 >> 1] = 0;
                HEAP8[$0_1 + 82 | 0] = 0;
                HEAP16[$0_1 + 62 >> 1] = 0;
                HEAP16[$0_1 + 64 >> 1] = 0;
                HEAP8[$0_1 + 95 | 0] = 0;
                HEAP8[$0_1 + 85 | 0] = 0;
                HEAP32[$0_1 + 44 >> 2] = HEAP32[$0_1 + 44 >> 2] + 1;
               }
               $15_1 = 1;
               $0_1 = $18_1 & 1;
               $18_1 = 0;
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
                block133 : {
                 block134 : {
                  $1_1 = $0_1;
                  $2_1 = $5_1 + ($0_1 << 3) | 0;
                  $0_1 = HEAP32[$2_1 >> 2];
                  if ($0_1 >>> 0 < 2) {
                   $10_1 = $38_1 + Math_imul($0_1, 108) | 0;
                   if (!(HEAPF32[$10_1 + 12 >> 2] >= Math_fround(295.5))) {
                    break block133
                   }
                   if (!(HEAPF32[$10_1 + 20 >> 2] >= Math_fround(0.0))) {
                    break block133
                   }
                   $0_1 = HEAPU8[$10_1 + 95 | 0];
                   if ($0_1 >>> 0 > 22) {
                    break block133
                   }
                   if (1 << $0_1 & 4194351) {
                    break block134
                   }
                   break block133;
                  }
                  $117($0_1, 2, 1051148);
                  wasm2js_trap();
                 }
                 HEAP8[$10_1 + 80 | 0] = HEAPU8[$2_1 + 4 | 0];
                }
                $0_1 = 1;
                if (!($1_1 & 1)) {
                 continue
                }
                break;
               };
              }
              $50($4_1, 0);
              $50($4_1, 1);
              $46($4_1);
              $0_1 = HEAPU8[$4_1 + 215 | 0];
              block135 : {
               if (($0_1 | 0) == 21) {
                break block135
               }
               if ($29($38_1)) {
                break block135
               }
               if ($27($38_1)) {
                break block135
               }
               if (HEAP8[$4_1 + 226 | 0] & 1 & ($0_1 | 0) == 12) {
                break block135
               }
               $1_1 = HEAPU8[$4_1 + 323 | 0];
               if (($1_1 | 0) == 21) {
                break block135
               }
               $0_1 = $4_1 + 228 | 0;
               if ($29($0_1)) {
                break block135
               }
               if ($27($0_1)) {
                break block135
               }
               if (HEAP8[$4_1 + 334 | 0] & 1 & ($1_1 | 0) == 12) {
                break block135
               }
               if (Math_fround(Math_abs(Math_fround(HEAPF32[$4_1 + 132 >> 2] - HEAPF32[$4_1 + 240 >> 2]))) >= Math_fround(54.0)) {
                break block135
               }
               $31_1 = HEAPF32[$4_1 + 236 >> 2];
               $17_1 = HEAPF32[$4_1 + 128 >> 2];
               $30_1 = Math_fround($31_1 - $17_1);
               $7_1 = Math_fround(Math_abs($30_1));
               if ($7_1 >= Math_fround(44.0)) {
                break block135
               }
               $25_1 = Math_fround(Math_fround(Math_fround(44.0) - $7_1) * Math_fround(.5));
               if ($30_1 > Math_fround(0.0)) {
                $7_1 = Math_fround(1.0)
               } else {
                $7_1 = $30_1 == Math_fround(0.0) ? (HEAP8[$4_1 + 200 | 0] > 0 ? Math_fround(1.0) : Math_fround(-1.0)) : Math_fround(-1.0)
               }
               $7_1 = Math_fround($25_1 * $7_1);
               HEAPF32[$4_1 + 236 >> 2] = $31_1 + $7_1;
               HEAPF32[$4_1 + 128 >> 2] = $17_1 - $7_1;
               $0_1 = 0;
               while (1) {
                $1_1 = $38_1 + Math_imul($0_1, 108) | 0;
                $17_1 = HEAPF32[$1_1 + 8 >> 2];
                $7_1 = $17_1 < Math_fround(44.0) ? Math_fround(44.0) : $17_1;
                $7_1 = $7_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $7_1;
                if ($7_1 != $17_1) {
                 HEAPF32[$1_1 + 8 >> 2] = $7_1;
                 $0_1 = $38_1 + Math_imul($0_1 ^ 1, 108) | 0;
                 $7_1 = Math_fround(Math_fround($7_1 + HEAPF32[$0_1 + 8 >> 2]) - $17_1);
                 $7_1 = $7_1 < Math_fround(44.0) ? Math_fround(44.0) : $7_1;
                 HEAPF32[$0_1 + 8 >> 2] = $7_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $7_1;
                }
                $0_1 = 1;
                $1_1 = $15_1 & 1;
                $15_1 = 0;
                if ($1_1) {
                 continue
                }
                break;
               };
              }
              $0_1 = $3_1 + 28 | 0;
              $47($0_1, $4_1, 0);
              $47($3_1 + 72 | 0, $4_1, 1);
              if (HEAPU8[$3_1 + 68 | 0] != 2) {
               HEAP32[$3_1 + 236 >> 2] = -1;
               $53($4_1, 0, 1, $0_1, $9_1, $3_1 + 232 | 0);
              }
              if (HEAPU8[$3_1 + 112 | 0] != 2) {
               HEAP32[$3_1 + 236 >> 2] = -1;
               $53($4_1, 1, 0, $3_1 + 72 | 0, $8_1, $3_1 + 232 | 0);
              }
              block162 : {
               block151 : {
                block153 : {
                 block156 : {
                  $10_1 = HEAP32[$4_1 + 8 >> 2];
                  block136 : {
                   if (!$10_1) {
                    break block136
                   }
                   $13_1 = 0;
                   $5_1 = 0;
                   while (1) {
                    $15_1 = $13_1;
                    $2_1 = $5_1;
                    $5_1 = $2_1 + 1 | 0;
                    $0_1 = $5_1;
                    $8_1 = HEAP32[$4_1 + 8 >> 2];
                    if ($0_1 >>> 0 < $8_1 >>> 0) {
                     while (1) {
                      block138 : {
                       block150 : {
                        block143 : {
                         block147 : {
                          block142 : {
                           block149 : {
                            block148 : {
                             block145 : {
                              block140 : {
                               block137 : {
                                $1_1 = HEAP32[$4_1 + 8 >> 2];
                                if ($1_1 >>> 0 > $2_1 >>> 0) {
                                 if ($0_1 >>> 0 >= $1_1 >>> 0) {
                                  break block137
                                 }
                                 $1_1 = HEAP32[$4_1 + 4 >> 2];
                                 $28_1 = $1_1 + Math_imul($2_1, 40) | 0;
                                 $20_1 = HEAPU8[$28_1 + 34 | 0];
                                 $22_1 = $1_1 + $15_1 | 0;
                                 $18_1 = HEAPU8[$22_1 + 74 | 0];
                                 if (($20_1 | 0) == ($18_1 | 0)) {
                                  break block138
                                 }
                                 $1_1 = HEAPU8[$28_1 + 35 | 0];
                                 $12_1 = $1_1 >>> 0 > 45;
                                 $9_1 = $1_1 & 31;
                                 if (($1_1 & 63) >>> 0 >= 32) {
                                  $1_1 = 2609 >>> $9_1 | 0
                                 } else {
                                  $1_1 = ((1 << $9_1) - 1 & 2609) << 32 - $9_1 | 726552735 >>> $9_1
                                 }
                                 if (!(($12_1 | $1_1) & 1)) {
                                  break block138
                                 }
                                 $1_1 = $22_1 + 40 | 0;
                                 $9_1 = HEAPU8[$1_1 + 35 | 0];
                                 $19_1 = $9_1 >>> 0 > 45;
                                 $12_1 = $9_1 & 31;
                                 if (($9_1 & 63) >>> 0 >= 32) {
                                  $12_1 = 2609 >>> $12_1 | 0
                                 } else {
                                  $12_1 = ((1 << $12_1) - 1 & 2609) << 32 - $12_1 | 726552735 >>> $12_1
                                 }
                                 if (!(($19_1 | $12_1) & 1)) {
                                  break block138
                                 }
                                 if (!HEAPU16[$28_1 + 28 >> 1]) {
                                  break block138
                                 }
                                 if (!HEAPU16[$22_1 + 68 >> 1]) {
                                  break block138
                                 }
                                 $30_1 = HEAPF32[$28_1 >> 2];
                                 $31_1 = HEAPF32[$1_1 >> 2];
                                 if (!(Math_fround(Math_abs(Math_fround($30_1 - $31_1))) < Math_fround(Math_fround(HEAPF32[$28_1 + 16 >> 2] + HEAPF32[$22_1 + 56 >> 2]) * Math_fround(.5)))) {
                                  break block138
                                 }
                                 $17_1 = HEAPF32[$28_1 + 4 >> 2];
                                 $7_1 = HEAPF32[$22_1 + 44 >> 2];
                                 if (!(Math_fround(Math_abs(Math_fround($17_1 - $7_1))) < Math_fround(Math_fround(HEAPF32[$28_1 + 20 >> 2] + HEAPF32[$22_1 + 60 >> 2]) * Math_fround(.5)))) {
                                  break block138
                                 }
                                 block141 : {
                                  if (!HEAPU8[$28_1 + 38 | 0]) {
                                   $1_1 = 0;
                                   block139 : {
                                    if (HEAPU8[$28_1 + 35 | 0] != 12) {
                                     break block139
                                    }
                                    if ($20_1 >>> 0 > 1) {
                                     break block140
                                    }
                                    $9_1 = $38_1 + Math_imul($20_1, 108) | 0;
                                    if (!HEAPU8[$9_1 + 81 | 0]) {
                                     break block139
                                    }
                                    if (HEAP8[$9_1 + 97 | 0] & 1) {
                                     break block139
                                    }
                                    $1_1 = HEAPU8[$9_1 + 96 | 0] == 8;
                                   }
                                   if (!HEAPU8[$22_1 + 78 | 0]) {
                                    break block141
                                   }
                                   $7_1 = Math_fround(Math_fround($17_1 + $7_1) * Math_fround(.5));
                                   $25_1 = Math_fround(Math_fround($30_1 + $31_1) * Math_fround(.5));
                                   if ($1_1) {
                                    break block142
                                   }
                                   HEAP16[$28_1 + 28 >> 1] = 0;
                                   break block143;
                                  }
                                  $1_1 = 1;
                                  if (HEAPU8[$22_1 + 78 | 0] != 1) {
                                   break block141
                                  }
                                  $7_1 = Math_fround(Math_fround($17_1 + $7_1) * Math_fround(.5));
                                  $25_1 = Math_fround(Math_fround($30_1 + $31_1) * Math_fround(.5));
                                  break block142;
                                 }
                                 block146 : {
                                  block144 : {
                                   if (HEAPU8[$22_1 + 75 | 0] != 12) {
                                    break block144
                                   }
                                   if ($18_1 >>> 0 > 1) {
                                    break block145
                                   }
                                   $9_1 = $38_1 + Math_imul($18_1, 108) | 0;
                                   if (!HEAPU8[$9_1 + 81 | 0]) {
                                    break block144
                                   }
                                   if (!(HEAP8[$9_1 + 97 | 0] & 1)) {
                                    break block146
                                   }
                                  }
                                  $7_1 = Math_fround(Math_fround($17_1 + $7_1) * Math_fround(.5));
                                  $25_1 = Math_fround(Math_fround($30_1 + $31_1) * Math_fround(.5));
                                  if ($1_1) {
                                   break block147
                                  }
                                  break block142;
                                 }
                                 $7_1 = Math_fround(Math_fround($17_1 + $7_1) * Math_fround(.5));
                                 $25_1 = Math_fround(Math_fround($30_1 + $31_1) * Math_fround(.5));
                                 $9_1 = HEAPU8[$9_1 + 96 | 0] == 8;
                                 if (($9_1 | 0) == ($1_1 | 0)) {
                                  break block142
                                 }
                                 if ($9_1) {
                                  break block148
                                 }
                                 break block149;
                                }
                                $117($2_1, $1_1, 1051236);
                                wasm2js_trap();
                               }
                               $117($0_1, $1_1, 1051252);
                               wasm2js_trap();
                              }
                              $117($20_1, 2, 1050444);
                              wasm2js_trap();
                             }
                             $117($18_1, 2, 1050444);
                             wasm2js_trap();
                            }
                            HEAP16[$28_1 + 28 >> 1] = 0;
                           }
                           if ($1_1) {
                            break block147
                           }
                           break block143;
                          }
                          HEAP16[$28_1 + 28 >> 1] = 0;
                         }
                         $1_1 = HEAP32[$4_1 + 8 >> 2];
                         if ($1_1 >>> 0 <= $0_1 >>> 0) {
                          break block150
                         }
                         HEAP16[(HEAP32[$4_1 + 4 >> 2] + $15_1 | 0) + 68 >> 1] = 0;
                        }
                        $15($4_1, 2, $25_1, $7_1, 14);
                        $16($4_1, 1051124, 5);
                        break block138;
                       }
                       $117($0_1, $1_1, 1051268);
                       wasm2js_trap();
                      }
                      $15_1 = $15_1 + 40 | 0;
                      $0_1 = $0_1 + 1 | 0;
                      if (($8_1 | 0) != ($0_1 | 0)) {
                       continue
                      }
                      break;
                     }
                    }
                    $13_1 = $13_1 + 40 | 0;
                    if (($5_1 | 0) != ($10_1 | 0)) {
                     continue
                    }
                    break;
                   };
                   $8_1 = HEAP32[$4_1 + 8 >> 2];
                   if (!$8_1) {
                    break block136
                   }
                   $18_1 = 0;
                   while (1) {
                    $20_1 = HEAP32[$4_1 + 8 >> 2];
                    if ($20_1 >>> 0 <= $18_1 >>> 0) {
                     break block151
                    }
                    $9_1 = Math_imul($18_1, 40);
                    $0_1 = $9_1 + HEAP32[$4_1 + 4 >> 2] | 0;
                    block152 : {
                     if (HEAPU8[$0_1 + 35 | 0] != 15) {
                      break block152
                     }
                     if (HEAPU16[$0_1 + 32 >> 1]) {
                      break block152
                     }
                     if (!HEAPU16[$0_1 + 28 >> 1]) {
                      break block152
                     }
                     $30_1 = HEAPF32[$0_1 + 16 >> 2];
                     $31_1 = HEAPF32[$0_1 >> 2];
                     $15_1 = 0;
                     $13_1 = HEAPU8[$0_1 + 34 | 0];
                     $0_1 = 0;
                     while (1) {
                      $12_1 = HEAP32[$4_1 + 8 >> 2];
                      if ($12_1 >>> 0 <= $0_1 >>> 0) {
                       break block153
                      }
                      $5_1 = HEAP32[$4_1 + 4 >> 2];
                      $22_1 = $5_1 + $15_1 | 0;
                      $2_1 = $22_1 + 34 | 0;
                      block154 : {
                       if (($13_1 | 0) == HEAPU8[$2_1 | 0]) {
                        break block154
                       }
                       $1_1 = HEAPU8[$22_1 + 35 | 0];
                       $19_1 = $1_1 >>> 0 > 45;
                       $10_1 = $1_1 & 31;
                       if (($1_1 & 63) >>> 0 >= 32) {
                        $1_1 = 2609 >>> $10_1 | 0
                       } else {
                        $1_1 = ((1 << $10_1) - 1 & 2609) << 32 - $10_1 | 726552735 >>> $10_1
                       }
                       if (!(($19_1 | $1_1) & 1)) {
                        break block154
                       }
                       $1_1 = $22_1 + 28 | 0;
                       $10_1 = HEAPU16[$1_1 >> 1];
                       if (!$10_1) {
                        break block154
                       }
                       $17_1 = HEAPF32[$22_1 >> 2];
                       if (Math_fround(Math_abs(Math_fround($17_1 - $31_1))) > Math_fround(Math_fround(Math_fround($30_1 + HEAPF32[$22_1 + 16 >> 2]) * Math_fround(.5)) + Math_fround(4.0))) {
                        break block154
                       }
                       $7_1 = HEAPF32[$22_1 + 4 >> 2];
                       block155 : {
                        if (!HEAPU8[$22_1 + 38 | 0]) {
                         HEAP8[$2_1 | 0] = $13_1;
                         HEAP16[$22_1 + 36 >> 1] = 1;
                         HEAP16[$1_1 >> 1] = $10_1 >>> 0 <= 60 ? 60 : $10_1;
                         $1_1 = $22_1 + 8 | 0;
                         HEAPF32[$1_1 >> 2] = -HEAPF32[$1_1 >> 2];
                         break block155;
                        }
                        if ($12_1 >>> 0 <= $18_1 >>> 0) {
                         break block156
                        }
                        HEAP16[($5_1 + $9_1 | 0) + 28 >> 1] = 0;
                       }
                       $15($4_1, 3, $17_1, $7_1, 14);
                       $16($4_1, 1051124, 5);
                      }
                      $15_1 = $15_1 + 40 | 0;
                      $0_1 = $0_1 + 1 | 0;
                      if (($20_1 | 0) != ($0_1 | 0)) {
                       continue
                      }
                      break;
                     };
                    }
                    $18_1 = $18_1 + 1 | 0;
                    if (($8_1 | 0) != ($18_1 | 0)) {
                     continue
                    }
                    break;
                   };
                  }
                  $1_1 = 1;
                  while (1) {
                   $5_1 = $38_1 + Math_imul($39_1, 108) | 0;
                   $2_1 = HEAPU8[$5_1 + 95 | 0];
                   $10_1 = $2_1 - 27 & 255;
                   $8_1 = 0;
                   block157 : {
                    if ($10_1 >>> 0 > 1) {
                     break block157
                    }
                    $0_1 = $3_1 + 232 | 0;
                    $30($0_1, HEAPU8[$5_1 + 96 | 0]);
                    $8_1 = 0;
                    if (HEAPU8[$0_1 + (($2_1 | 0) == 28 ? 4 : 0) | 0] != 3) {
                     break block157
                    }
                    $8_1 = (HEAPU16[$5_1 + 62 >> 1] - 11 & 65535) >>> 0 < 10;
                   }
                   $9_1 = HEAP32[$4_1 + 8 >> 2];
                   if ($9_1) {
                    $33_1 = Math_fround(HEAPF32[$5_1 + 12 >> 2] + Math_fround(-46.0));
                    $0_1 = $38_1 + Math_imul($39_1 ^ 1, 108) | 0;
                    $25_1 = Math_fround(HEAPF32[$0_1 + 12 >> 2] + Math_fround(-44.0));
                    $30_1 = HEAPF32[$0_1 + 8 >> 2];
                    $31_1 = HEAPF32[$5_1 + 8 >> 2];
                    $15_1 = 0;
                    $0_1 = 0;
                    while (1) {
                     block160 : {
                      $2_1 = HEAP32[$4_1 + 8 >> 2];
                      if ($2_1 >>> 0 > $0_1 >>> 0) {
                       block161 : {
                        block159 : {
                         block158 : {
                          $13_1 = HEAP32[$4_1 + 4 >> 2] + $15_1 | 0;
                          if (HEAPU8[$13_1 + 34 | 0] == ($39_1 | 0)) {
                           switch (HEAPU8[$13_1 + 35 | 0] - 31 | 0) {
                           case 0:
                           case 2:
                            break block158;
                           case 1:
                            break block159;
                           default:
                            break block160;
                           }
                          }
                          if ($8_1) {
                           break block161
                          }
                          break block160;
                         }
                         if ($10_1 >>> 0 < 3) {
                          break block160
                         }
                         $2_1 = $13_1 + 28 | 0;
                         HEAP16[$2_1 >> 1] = HEAPU16[$2_1 >> 1] != 0;
                         break block160;
                        }
                        $5_1 = $13_1 + 12 | 0;
                        $17_1 = HEAPF32[$5_1 >> 2];
                        if (!(Math_fround(Math_abs($17_1)) < Math_fround(3.0))) {
                         break block160
                        }
                        if (HEAPU16[$13_1 + 30 >> 1] < 7) {
                         break block160
                        }
                        $2_1 = $13_1 + 8 | 0;
                        $7_1 = HEAPF32[$2_1 >> 2];
                        if (!(Math_fround(Math_fround($30_1 - HEAPF32[$13_1 >> 2]) * $7_1) > Math_fround(0.0))) {
                         break block160
                        }
                        $7_1 = Math_fround($7_1 * Math_fround(1.0119999647140503));
                        $7_1 = $7_1 < Math_fround(-8.0) ? Math_fround(-8.0) : $7_1;
                        HEAPF32[$2_1 >> 2] = $7_1 > Math_fround(8.0) ? Math_fround(8.0) : $7_1;
                        $7_1 = Math_fround($25_1 - HEAPF32[$13_1 + 4 >> 2]);
                        $7_1 = Math_fround($17_1 + ($7_1 != $7_1 ? Math_fround(NaN) : Math_fround((wasm2js_scratch_store_i32(2, (wasm2js_scratch_store_f32($7_1), wasm2js_scratch_load_i32(2)) & -2147483648 | 1065353216), wasm2js_scratch_load_f32()) * Math_fround(.1599999964237213))));
                        $7_1 = $7_1 < Math_fround(-1.7999999523162842) ? Math_fround(-1.7999999523162842) : $7_1;
                        HEAPF32[$5_1 >> 2] = $7_1 > Math_fround(1.7999999523162842) ? Math_fround(1.7999999523162842) : $7_1;
                        break block160;
                       }
                       $2_1 = HEAPU8[$13_1 + 35 | 0];
                       $12_1 = $2_1 >>> 0 > 45;
                       $5_1 = $2_1 & 31;
                       if (($2_1 & 63) >>> 0 >= 32) {
                        $2_1 = 2609 >>> $5_1 | 0
                       } else {
                        $2_1 = ((1 << $5_1) - 1 & 2609) << 32 - $5_1 | 726552735 >>> $5_1
                       }
                       if (!(($12_1 | $2_1) & 1)) {
                        break block160
                       }
                       if (HEAPU8[$13_1 + 38 | 0]) {
                        break block160
                       }
                       $2_1 = $13_1 + 28 | 0;
                       if (!HEAPU16[$2_1 >> 1]) {
                        break block160
                       }
                       $17_1 = HEAPF32[$13_1 >> 2];
                       if (!(Math_fround(Math_abs(Math_fround($17_1 - $31_1))) < Math_fround(124.0))) {
                        break block160
                       }
                       $7_1 = HEAPF32[$13_1 + 4 >> 2];
                       if (!(Math_fround(Math_abs(Math_fround($7_1 - $33_1))) < Math_fround(90.0))) {
                        break block160
                       }
                       HEAP16[$2_1 >> 1] = 0;
                       $15($4_1, 2, $17_1, $7_1, 14);
                       $16($4_1, 1051124, 5);
                       break block160;
                      }
                      $117($0_1, $2_1, 1052464);
                      wasm2js_trap();
                     }
                     $15_1 = $15_1 + 40 | 0;
                     $0_1 = $0_1 + 1 | 0;
                     if (($9_1 | 0) != ($0_1 | 0)) {
                      continue
                     }
                     break;
                    };
                   }
                   $39_1 = 1;
                   $0_1 = $1_1;
                   $1_1 = 0;
                   if ($0_1) {
                    continue
                   }
                   break;
                  };
                  $39_1 = HEAP32[$4_1 + 8 >> 2];
                  if (!$39_1) {
                   break block162
                  }
                  $0_1 = HEAP32[$4_1 + 4 >> 2];
                  while (1) {
                   block166 : {
                    $1_1 = HEAPU8[$0_1 + 34 | 0];
                    if ($1_1 >>> 0 < 2) {
                     $2_1 = $38_1 + Math_imul($1_1, 108) | 0;
                     $9_1 = $38_1 + Math_imul(1 - $1_1 | 0, 108) | 0;
                     $7_1 = HEAPF32[$9_1 + 12 >> 2];
                     $5_1 = 0;
                     block163 : {
                      if (HEAPU16[$9_1 + 68 >> 1]) {
                       break block163
                      }
                      $1_1 = HEAPU8[$9_1 + 95 | 0];
                      block164 : {
                       if ($1_1 >>> 0 > 22) {
                        break block164
                       }
                       if (1 << $1_1 & 6316032) {
                        break block163
                       }
                       if (($1_1 | 0) != 12) {
                        break block164
                       }
                       if (HEAPU8[$9_1 + 106 | 0]) {
                        break block163
                       }
                       if (HEAPU8[$9_1 + 84 | 0] > 3) {
                        break block163
                       }
                      }
                      $5_1 = $7_1 >= Math_fround(295.5) & HEAPF32[$9_1 + 20 >> 2] >= Math_fround(0.0);
                     }
                     $1_1 = HEAPU8[$2_1 + 95 | 0];
                     $17_1 = HEAPF32[$2_1 + 8 >> 2];
                     $31_1 = HEAPF32[$9_1 + 8 >> 2];
                     block168 : {
                      switch (HEAPU8[$0_1 + 35 | 0] - 39 | 0) {
                      case 5:
                       $7_1 = Math_fround(Math_fround(HEAPU16[$0_1 + 30 >> 1]) / Math_fround(30.0));
                       $7_1 = $7_1 != $7_1 ? Math_fround(1.0) : $7_1;
                       HEAPF32[$0_1 >> 2] = $31_1 - Math_fround(HEAPF32[$0_1 + 8 >> 2] * Math_fround(Math_fround(Math_fround(Math_fround(1.0) - ($7_1 < Math_fround(1.0) ? $7_1 : Math_fround(1.0))) * Math_fround(226.0)) + Math_fround(24.0)));
                       break block166;
                      case 0:
                       $7_1 = HEAPF32[$2_1 + 12 >> 2];
                       HEAPF32[$0_1 >> 2] = $17_1;
                       HEAPF32[$0_1 + 4 >> 2] = $7_1 + Math_fround(-44.0);
                       if (!(10491904 >>> $1_1 & 1)) {
                        break block166
                       }
                       $1_1 = $0_1 + 28 | 0;
                       HEAP16[$1_1 >> 1] = HEAPU16[$1_1 >> 1] != 0;
                       break block166;
                      case 3:
                       HEAPF32[$0_1 >> 2] = $17_1;
                       if (($1_1 | 0) != 30) {
                        $1_1 = $0_1 + 28 | 0;
                        HEAP16[$1_1 >> 1] = HEAPU16[$1_1 >> 1] != 0;
                       }
                       if (!$5_1) {
                        break block166
                       }
                       $17_1 = Math_fround($17_1 - $31_1);
                       $7_1 = Math_fround(Math_abs($17_1));
                       if (!($7_1 > Math_fround(58.0))) {
                        break block166
                       }
                       $7_1 = Math_fround($7_1 * Math_fround(.11999999731779099));
                       $7_1 = $7_1 < Math_fround(3.0) ? Math_fround(3.0) : $7_1;
                       $7_1 = Math_fround($31_1 + Math_fround((wasm2js_scratch_store_i32(2, (wasm2js_scratch_store_f32($17_1), wasm2js_scratch_load_i32(2)) & -2147483648 | 1065353216), wasm2js_scratch_load_f32()) * ($7_1 > Math_fround(26.0) ? Math_fround(26.0) : $7_1)));
                       $7_1 = $7_1 < Math_fround(44.0) ? Math_fround(44.0) : $7_1;
                       HEAPF32[$9_1 + 8 >> 2] = $7_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $7_1;
                       break block166;
                      case 4:
                       break block168;
                      default:
                       break block166;
                      };
                     }
                     if (HEAPU16[$0_1 + 30 >> 1] <= 7) {
                      break block166
                     }
                     $1_1 = $0_1 + 8 | 0;
                     $25_1 = HEAPF32[$1_1 >> 2];
                     $30_1 = Math_fround($31_1 - HEAPF32[$0_1 >> 2]);
                     $31_1 = Math_fround(Math_fround($7_1 + Math_fround(-44.0)) - HEAPF32[$0_1 + 4 >> 2]);
                     $7_1 = Math_fround(Math_sqrt(Math_fround(Math_fround($30_1 * $30_1) + Math_fround($31_1 * $31_1))));
                     $7_1 = $7_1 != $7_1 ? Math_fround(1.0) : $7_1;
                     $17_1 = $7_1 > Math_fround(1.0) ? $7_1 : Math_fround(1.0);
                     HEAPF32[$1_1 >> 2] = $25_1 + Math_fround(Math_fround(Math_fround(Math_fround($30_1 / $17_1) * Math_fround(13.0)) - $25_1) * Math_fround(.30000001192092896));
                     $1_1 = $0_1 + 12 | 0;
                     $7_1 = HEAPF32[$1_1 >> 2];
                     HEAPF32[$1_1 >> 2] = $7_1 + Math_fround(Math_fround(Math_fround(Math_fround($31_1 / $17_1) * Math_fround(13.0)) - $7_1) * Math_fround(.30000001192092896));
                     break block166;
                    }
                    $117($1_1, 2, 1051784);
                    wasm2js_trap();
                   }
                   $0_1 = $0_1 + 40 | 0;
                   $39_1 = $39_1 - 1 | 0;
                   if ($39_1) {
                    continue
                   }
                   break;
                  };
                  break block162;
                 }
                 $117($18_1, $12_1, 1051108);
                 wasm2js_trap();
                }
                $117($0_1, $12_1, 1051092);
                wasm2js_trap();
               }
               $117($18_1, $20_1, 1051076);
               wasm2js_trap();
              }
              $5_1 = 1;
              $39_1 = 0;
              while (1) {
               $0_1 = $38_1 + Math_imul($39_1, 108) | 0;
               block170 : {
                if (HEAPU8[$0_1 + 96 | 0] != 3) {
                 break block170
                }
                if (HEAPU8[$0_1 + 95 | 0] != 19) {
                 break block170
                }
                if ((HEAPU16[$0_1 + 62 >> 1] - 4 & 65535) >>> 0 > 18) {
                 break block170
                }
                $2_1 = HEAP32[$4_1 + 8 >> 2];
                if (!$2_1) {
                 break block170
                }
                $30_1 = Math_fround(HEAPF32[$0_1 + 12 >> 2] + Math_fround(-46.0));
                $31_1 = HEAPF32[$0_1 + 8 >> 2];
                $15_1 = 0;
                $0_1 = 0;
                while (1) {
                 block171 : {
                  $1_1 = HEAP32[$4_1 + 8 >> 2];
                  if ($1_1 >>> 0 > $0_1 >>> 0) {
                   $8_1 = HEAP32[$4_1 + 4 >> 2] + $15_1 | 0;
                   if (HEAPU8[$8_1 + 34 | 0] == ($39_1 | 0)) {
                    break block171
                   }
                   $1_1 = HEAPU8[$8_1 + 35 | 0];
                   $12_1 = $1_1 >>> 0 > 45;
                   $9_1 = $1_1 & 31;
                   if (($1_1 & 63) >>> 0 >= 32) {
                    $1_1 = 2609 >>> $9_1 | 0
                   } else {
                    $1_1 = ((1 << $9_1) - 1 & 2609) << 32 - $9_1 | 726552735 >>> $9_1
                   }
                   if (!(($12_1 | $1_1) & 1)) {
                    break block171
                   }
                   if (HEAPU8[$8_1 + 38 | 0]) {
                    break block171
                   }
                   $1_1 = $8_1 + 28 | 0;
                   if (!HEAPU16[$1_1 >> 1]) {
                    break block171
                   }
                   $17_1 = HEAPF32[$8_1 >> 2];
                   if (!(Math_fround(Math_abs(Math_fround($17_1 - $31_1))) < Math_fround(78.0))) {
                    break block171
                   }
                   $7_1 = HEAPF32[$8_1 + 4 >> 2];
                   if (!(Math_fround(Math_abs(Math_fround($7_1 - $30_1))) < Math_fround(60.0))) {
                    break block171
                   }
                   HEAP16[$1_1 >> 1] = 0;
                   $15($4_1, 2, $17_1, $7_1, 14);
                   $16($4_1, 1051124, 5);
                   break block171;
                  }
                  $117($0_1, $1_1, 1051220);
                  wasm2js_trap();
                 }
                 $15_1 = $15_1 + 40 | 0;
                 $0_1 = $0_1 + 1 | 0;
                 if (($2_1 | 0) != ($0_1 | 0)) {
                  continue
                 }
                 break;
                };
               }
               $39_1 = 1;
               $0_1 = $5_1 & 1;
               $5_1 = 0;
               if ($0_1) {
                continue
               }
               break;
              };
              $42_1 = HEAP32[$4_1 + 8 >> 2];
              if ($42_1) {
               $59_1 = $3_1 + 236 | 0;
               $18_1 = 0;
               $15_1 = 0;
               while (1) {
                block172 : {
                 block178 : {
                  block180 : {
                   block179 : {
                    block173 : {
                     $0_1 = HEAP32[$4_1 + 8 >> 2];
                     if ($0_1 >>> 0 > $15_1 >>> 0) {
                      $8_1 = HEAP32[$4_1 + 4 >> 2] + $18_1 | 0;
                      $60_1 = $8_1 + 28 | 0;
                      $1_1 = HEAPU16[$60_1 >> 1];
                      if (!$1_1) {
                       break block172
                      }
                      $2_1 = HEAPU8[$8_1 + 34 | 0];
                      if ($2_1 >>> 0 > 1) {
                       break block173
                      }
                      $0_1 = $38_1 + Math_imul($2_1, 108) | 0;
                      $13_1 = 0;
                      $44_1 = $38_1 + Math_imul(1 - $2_1 | 0, 108) | 0;
                      block174 : {
                       if (HEAPU16[$44_1 + 68 >> 1]) {
                        break block174
                       }
                       $2_1 = HEAPU8[$44_1 + 95 | 0];
                       block175 : {
                        if ($2_1 >>> 0 > 22) {
                         break block175
                        }
                        if (1 << $2_1 & 6316032) {
                         break block174
                        }
                        if (($2_1 | 0) != 12) {
                         break block175
                        }
                        if (HEAPU8[$44_1 + 106 | 0]) {
                         break block174
                        }
                        if (HEAPU8[$44_1 + 84 | 0] >= 4) {
                         break block174
                        }
                       }
                       $13_1 = HEAPF32[$44_1 + 12 >> 2] >= Math_fround(295.5) & HEAPF32[$44_1 + 20 >> 2] >= Math_fround(0.0);
                      }
                      $30_1 = HEAPF32[$0_1 + 8 >> 2];
                      $31_1 = HEAPF32[$44_1 + 8 >> 2];
                      HEAP16[$60_1 >> 1] = $1_1 - 1;
                      $0_1 = $8_1 + 30 | 0;
                      $5_1 = HEAPU16[$0_1 >> 1] + 1 | 0;
                      HEAP16[$0_1 >> 1] = $5_1;
                      $2_1 = $8_1 + 37 | 0;
                      $9_1 = HEAPU8[$2_1 | 0];
                      HEAP8[$2_1 | 0] = $9_1 - (($9_1 | 0) != 0);
                      $0_1 = $8_1 + 32 | 0;
                      $1_1 = HEAPU16[$0_1 >> 1];
                      HEAP16[$0_1 >> 1] = $1_1 - (($1_1 | 0) != 0);
                      block177 : {
                       block176 : {
                        $50_1 = HEAPU8[$8_1 + 35 | 0];
                        if (($50_1 | 0) == 7) {
                         break block176
                        }
                        if (($50_1 | 0) == 41) {
                         break block176
                        }
                        $25_1 = HEAPF32[$8_1 + 8 >> 2];
                        break block177;
                       }
                       $1_1 = $5_1 & 65535;
                       if ($1_1 >>> 0 >= 35) {
                        $0_1 = $8_1 + 8 | 0;
                        $17_1 = HEAPF32[$8_1 >> 2];
                        $7_1 = Math_fround(HEAPF32[$0_1 >> 2] + ($17_1 <= $30_1 ? Math_fround(.699999988079071) : Math_fround(-.699999988079071)));
                        $7_1 = $7_1 < Math_fround(-10.0) ? Math_fround(-10.0) : $7_1;
                        $25_1 = $7_1 > Math_fround(10.0) ? Math_fround(10.0) : $7_1;
                        HEAPF32[$0_1 >> 2] = $25_1;
                        if (!(Math_fround(Math_abs(Math_fround($17_1 - $30_1))) < Math_fround(16.0))) {
                         break block177
                        }
                        break block178;
                       }
                       $0_1 = $8_1 + 8 | 0;
                       $25_1 = Math_fround(HEAPF32[$0_1 >> 2] * Math_fround(.9549999833106995));
                       HEAPF32[$0_1 >> 2] = $25_1;
                       if (($1_1 | 0) == 34) {
                        break block179
                       }
                      }
                      block181 : {
                       if (!HEAPU8[$8_1 + 38 | 0]) {
                        if ($9_1 >>> 0 < 2) {
                         break block180
                        }
                        if (($50_1 | 0) == 1) {
                         break block181
                        }
                        break block180;
                       }
                       if ($9_1 >>> 0 < 2) {
                        break block180
                       }
                      }
                      $25_1 = Math_fround($25_1 * Math_fround(.30000001192092896));
                      break block180;
                     }
                     $117($15_1, $0_1, 1051164);
                     wasm2js_trap();
                    }
                    $117($2_1, 2, 1051180);
                    wasm2js_trap();
                   }
                   HEAP8[$2_1 | 0] = 0;
                   HEAP8[$8_1 + 36 | 0] = 1;
                  }
                  $30_1 = Math_fround($25_1 + HEAPF32[$8_1 >> 2]);
                  HEAPF32[$8_1 >> 2] = $30_1;
                  $17_1 = HEAPF32[$8_1 + 12 >> 2];
                  $40_1 = $8_1 + 4 | 0;
                  $25_1 = Math_fround($17_1 + HEAPF32[$40_1 >> 2]);
                  block182 : {
                   if (($50_1 | 0) != 19) {
                    break block182
                   }
                   if ($17_1 != Math_fround(0.0)) {
                    break block182
                   }
                   $2_1 = 0;
                   $47_1 = global$0 - 16 | 0;
                   global$0 = $47_1;
                   $7_1 = Math_fround(Math_fround(($5_1 & 65535) >>> 0) * Math_fround(.23999999463558197));
                   $11_1 = +$7_1;
                   block216 : {
                    block218 : {
                     block217 : {
                      $48_1 = (wasm2js_scratch_store_f32($7_1), wasm2js_scratch_load_i32(2));
                      $0_1 = $48_1 & 2147483647;
                      if ($0_1 >>> 0 >= 1061752795) {
                       if ($0_1 >>> 0 >= 1081824210) {
                        if ($0_1 >>> 0 >= 1088565718) {
                         block213 : {
                          block212 : {
                           block215 : {
                            block214 : {
                             if ($0_1 >>> 0 <= 2139095039) {
                              HEAP32[$47_1 + 8 >> 2] = 0;
                              HEAP32[$47_1 + 12 >> 2] = 0;
                              block183 : {
                               if ($0_1 >>> 0 <= 1305022426) {
                                $14_1 = $11_1;
                                $11_1 = $11_1 * .6366197723675814 + 6755399441055744.0 + -6755399441055744.0;
                                $14_1 = $14_1 + $11_1 * -1.5707963109016418 + $11_1 * -1.5893254773528196e-08;
                                $0_1 = Math_abs($11_1) < 2147483647.0 ? ~~$11_1 : -2147483648;
                                break block183;
                               }
                               $9_1 = ($0_1 >>> 23 | 0) - 150 | 0;
                               HEAPF64[$47_1 >> 3] = (wasm2js_scratch_store_i32(2, $0_1 - ($9_1 << 23) | 0), wasm2js_scratch_load_f32());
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
                               $142($6_1 + 480 | 0, 0, 80);
                               $10_1 = HEAP32[264809];
                               $5_1 = $10_1;
                               $0_1 = ($9_1 - 3 | 0) / 24 | 0;
                               $54_1 = ($0_1 | 0) > 0 ? $0_1 : 0;
                               $1_1 = $54_1;
                               $12_1 = ($1_1 << 2) + 1059252 | 0;
                               while (1) {
                                HEAPF64[$6_1 + ($2_1 << 3) >> 3] = ($1_1 | 0) < 0 ? 0.0 : +HEAP32[$12_1 >> 2];
                                $0_1 = $2_1 >>> 0 < $5_1 >>> 0;
                                if ($0_1) {
                                 $12_1 = $12_1 + 4 | 0;
                                 $1_1 = $1_1 + 1 | 0;
                                 $2_1 = $0_1 + $2_1 | 0;
                                 if ($5_1 >>> 0 >= $2_1 >>> 0) {
                                  continue
                                 }
                                }
                                break;
                               };
                               $1_1 = 0;
                               while (1) {
                                $0_1 = $1_1 << 3;
                                HEAPF64[$0_1 + ($6_1 + 320 | 0) >> 3] = HEAPF64[$47_1 >> 3] * HEAPF64[$0_1 + $6_1 >> 3] + 0.0;
                                $0_1 = $1_1 >>> 0 < $10_1 >>> 0;
                                if ($0_1) {
                                 $1_1 = $0_1 + $1_1 | 0;
                                 if ($10_1 >>> 0 >= $1_1 >>> 0) {
                                  continue
                                 }
                                }
                                break;
                               };
                               $8_1 = $9_1 + Math_imul($54_1, -24) | 0;
                               $5_1 = $8_1 - 24 | 0;
                               $55_1 = $5_1 >>> 0 > 2046;
                               $56_1 = $5_1 >>> 0 < 4294965305;
                               $57_1 = ($5_1 | 0) < -1022;
                               $58_1 = ($5_1 | 0) > 1023;
                               wasm2js_scratch_store_i32(0, 0);
                               $24_1 = $55_1 ? ($5_1 >>> 0 >= 3069 ? 3069 : $5_1) - 2046 | 0 : $8_1 - 1047 | 0;
                               $26_1 = $56_1 ? ($5_1 >>> 0 <= 4294964336 ? -2960 : $5_1) + 1938 | 0 : $8_1 + 945 | 0;
                               wasm2js_scratch_store_i32(1, ($58_1 ? $24_1 : $57_1 ? $26_1 : $5_1) + 1023 << 20);
                               $37_1 = ($58_1 ? ($55_1 ? Infinity : 8988465674311579538646525.0e283) : $57_1 ? ($56_1 ? 0.0 : 2.004168360008973e-292) : 1.0) * +wasm2js_scratch_load_f64();
                               $9_1 = ($6_1 + ($10_1 << 2) | 0) + 476 | 0;
                               $27_1 = 47 - $8_1 & 31;
                               $35_1 = 48 - $8_1 & 31;
                               $36_1 = ($5_1 | 0) > 0;
                               $29_1 = $5_1 - 1 | 0;
                               $1_1 = $10_1;
                               block202 : {
                                label29 : while (1) {
                                 $0_1 = $1_1;
                                 $14_1 = HEAPF64[($6_1 + 320 | 0) + ($0_1 << 3) >> 3];
                                 block184 : {
                                  if (!$0_1) {
                                   break block184
                                  }
                                  $19_1 = $6_1 + 480 | 0;
                                  $2_1 = $0_1;
                                  while (1) {
                                   $11_1 = $14_1 * 5.9604644775390625e-08;
                                   if (Math_abs($11_1) < 2147483647.0) {
                                    $1_1 = ~~$11_1
                                   } else {
                                    $1_1 = -2147483648
                                   }
                                   $16_1 = +($1_1 | 0);
                                   $11_1 = $14_1 + $16_1 * -16777216.0;
                                   if (Math_abs($11_1) < 2147483647.0) {
                                    $1_1 = ~~$11_1
                                   } else {
                                    $1_1 = -2147483648
                                   }
                                   HEAP32[$19_1 >> 2] = $1_1;
                                   $14_1 = HEAPF64[($6_1 + ($2_1 << 3) | 0) + 312 >> 3] + $16_1;
                                   $1_1 = ($2_1 | 0) == 1;
                                   if ($1_1) {
                                    break block184
                                   }
                                   $19_1 = $19_1 + 4 | 0;
                                   $2_1 = $1_1 ? 1 : $2_1 - 1 | 0;
                                   if ($2_1) {
                                    continue
                                   }
                                   break;
                                  };
                                 }
                                 wasm2js_scratch_store_i32(0, 0);
                                 block186 : {
                                  block185 : {
                                   if (!$58_1) {
                                    if ($57_1) {
                                     break block185
                                    }
                                    $1_1 = $5_1;
                                    break block186;
                                   }
                                   $11_1 = $14_1 * 8988465674311579538646525.0e283;
                                   $14_1 = $55_1 ? $11_1 * 8988465674311579538646525.0e283 : $11_1;
                                   $1_1 = $24_1;
                                   break block186;
                                  }
                                  $11_1 = $14_1 * 2.004168360008973e-292;
                                  $14_1 = $56_1 ? $11_1 * 2.004168360008973e-292 : $11_1;
                                  $1_1 = $26_1;
                                 }
                                 wasm2js_scratch_store_i32(1, $1_1 + 1023 << 20);
                                 $11_1 = $14_1 * +wasm2js_scratch_load_f64();
                                 $11_1 = $11_1 + Math_floor($11_1 * .125) * -8.0;
                                 if (Math_abs($11_1) < 2147483647.0) {
                                  $34_1 = ~~$11_1
                                 } else {
                                  $34_1 = -2147483648
                                 }
                                 $14_1 = $11_1 - +($34_1 | 0);
                                 block188 : {
                                  block199 : {
                                   block190 : {
                                    block189 : {
                                     block187 : {
                                      if (!$36_1) {
                                       $45_1 = HEAP32[($6_1 + ($0_1 << 2) | 0) + 476 >> 2] >> 23;
                                       if (!$5_1) {
                                        break block187
                                       }
                                       $45_1 = 2;
                                       $1_1 = 0;
                                       if (!($14_1 >= .5)) {
                                        break block188
                                       }
                                       break block189;
                                      }
                                      $2_1 = ($6_1 + ($0_1 << 2) | 0) + 476 | 0;
                                      $1_1 = HEAP32[$2_1 >> 2];
                                      $20_1 = $1_1 >> $35_1;
                                      $1_1 = $1_1 - ($20_1 << $35_1) | 0;
                                      HEAP32[$2_1 >> 2] = $1_1;
                                      $34_1 = $20_1 + $34_1 | 0;
                                      $45_1 = $1_1 >> $27_1;
                                     }
                                     if (($45_1 | 0) <= 0) {
                                      break block190
                                     }
                                    }
                                    $19_1 = 1;
                                    block191 : {
                                     if (!$0_1) {
                                      break block191
                                     }
                                     $1_1 = 0;
                                     $12_1 = 0;
                                     if (($0_1 | 0) != 1) {
                                      $28_1 = $0_1 & 1;
                                      $22_1 = $0_1 & 30;
                                      $2_1 = $6_1 + 480 | 0;
                                      while (1) {
                                       $20_1 = HEAP32[$2_1 >> 2];
                                       block193 : {
                                        block192 : {
                                         if ($12_1) {
                                          $12_1 = 16777215
                                         } else {
                                          if (!$20_1) {
                                           break block192
                                          }
                                          $12_1 = 16777216;
                                         }
                                         HEAP32[$2_1 >> 2] = $12_1 - $20_1;
                                         $12_1 = 0;
                                         break block193;
                                        }
                                        $12_1 = 1;
                                       }
                                       $20_1 = $2_1 + 4 | 0;
                                       $41_1 = HEAP32[$20_1 >> 2];
                                       block195 : {
                                        block194 : {
                                         if ($12_1) {
                                          if (!$41_1) {
                                           break block194
                                          }
                                          $12_1 = 16777216;
                                         } else {
                                          $12_1 = 16777215
                                         }
                                         HEAP32[$20_1 >> 2] = $12_1 - $41_1;
                                         $12_1 = 1;
                                         $19_1 = 0;
                                         break block195;
                                        }
                                        $12_1 = 0;
                                        $19_1 = 1;
                                       }
                                       $2_1 = $2_1 + 8 | 0;
                                       $1_1 = $1_1 + 2 | 0;
                                       if (($22_1 | 0) != ($1_1 | 0)) {
                                        continue
                                       }
                                       break;
                                      };
                                      if (!$28_1) {
                                       break block191
                                      }
                                     }
                                     $1_1 = ($6_1 + 480 | 0) + ($1_1 << 2) | 0;
                                     $2_1 = HEAP32[$1_1 >> 2];
                                     if ($12_1) {
                                      $12_1 = 16777215
                                     } else {
                                      $19_1 = 1;
                                      if (!$2_1) {
                                       break block191
                                      }
                                      $12_1 = 16777216;
                                     }
                                     HEAP32[$1_1 >> 2] = $12_1 - $2_1;
                                     $19_1 = 0;
                                    }
                                    block196 : {
                                     if (!$36_1) {
                                      break block196
                                     }
                                     $2_1 = 8388607;
                                     block197 : {
                                      switch ($29_1 | 0) {
                                      case 1:
                                       $2_1 = 4194303;
                                       break;
                                      case 0:
                                       break block197;
                                      default:
                                       break block196;
                                      };
                                     }
                                     $1_1 = ($6_1 + ($0_1 << 2) | 0) + 476 | 0;
                                     HEAP32[$1_1 >> 2] = HEAP32[$1_1 >> 2] & $2_1;
                                    }
                                    $34_1 = $34_1 + 1 | 0;
                                    if (($45_1 | 0) == 2) {
                                     break block199
                                    }
                                   }
                                   $1_1 = $45_1;
                                   break block188;
                                  }
                                  $11_1 = 1.0 - $14_1;
                                  $14_1 = $19_1 ? $11_1 : $11_1 - $37_1;
                                  $1_1 = 2;
                                 }
                                 $22_1 = $1_1;
                                 if ($14_1 == 0.0) {
                                  $2_1 = $9_1;
                                  $1_1 = $0_1;
                                  block200 : {
                                   $19_1 = $0_1 - 1 | 0;
                                   if ($10_1 >>> 0 > $19_1 >>> 0) {
                                    break block200
                                   }
                                   $12_1 = 0;
                                   while (1) {
                                    block201 : {
                                     $12_1 = HEAP32[($6_1 + 480 | 0) + ($19_1 << 2) >> 2] | $12_1;
                                     if ($10_1 >>> 0 >= $19_1 >>> 0) {
                                      break block201
                                     }
                                     $19_1 = $19_1 - ($10_1 >>> 0 < $19_1 >>> 0) | 0;
                                     if ($10_1 >>> 0 <= $19_1 >>> 0) {
                                      continue
                                     }
                                    }
                                    break;
                                   };
                                   $1_1 = $0_1;
                                   if (!$12_1) {
                                    break block200
                                   }
                                   $2_1 = ($6_1 + ($0_1 << 2) | 0) + 476 | 0;
                                   while (1) {
                                    $0_1 = $0_1 - 1 | 0;
                                    $5_1 = $5_1 - 24 | 0;
                                    $1_1 = HEAP32[$2_1 >> 2];
                                    $2_1 = $2_1 - 4 | 0;
                                    if (!$1_1) {
                                     continue
                                    }
                                    break;
                                   };
                                   break block202;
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
                                  $12_1 = $0_1 + 1 | 0;
                                  while (1) {
                                   $2_1 = $12_1 << 3;
                                   $0_1 = $2_1 + $6_1 | 0;
                                   HEAPF64[$0_1 >> 3] = HEAP32[($12_1 + $54_1 << 2) + 1059252 >> 2];
                                   HEAPF64[$2_1 + ($6_1 + 320 | 0) >> 3] = HEAPF64[$47_1 >> 3] * HEAPF64[$0_1 >> 3] + 0.0;
                                   if ($1_1 >>> 0 <= $12_1 >>> 0) {
                                    continue label29
                                   }
                                   $0_1 = ($1_1 >>> 0 > $12_1 >>> 0) + $12_1 | 0;
                                   $12_1 = $0_1;
                                   if ($0_1 >>> 0 <= $1_1 >>> 0) {
                                    continue
                                   }
                                   break;
                                  };
                                  continue;
                                 }
                                 break;
                                };
                                block203 : {
                                 block205 : {
                                  block204 : {
                                   $2_1 = 0 - $5_1 | 0;
                                   if (($2_1 | 0) <= 1023) {
                                    if (($2_1 | 0) >= -1022) {
                                     break block203
                                    }
                                    $14_1 = $14_1 * 2.004168360008973e-292;
                                    if ($2_1 >>> 0 <= 4294965304) {
                                     break block204
                                    }
                                    $2_1 = 969 - $5_1 | 0;
                                    break block203;
                                   }
                                   $14_1 = $14_1 * 8988465674311579538646525.0e283;
                                   if ($2_1 >>> 0 > 2046) {
                                    break block205
                                   }
                                   $2_1 = -1023 - $5_1 | 0;
                                   break block203;
                                  }
                                  $14_1 = $14_1 * 2.004168360008973e-292;
                                  $2_1 = ($2_1 >>> 0 <= 4294964336 ? -2960 : $2_1) + 1938 | 0;
                                  break block203;
                                 }
                                 $14_1 = $14_1 * 8988465674311579538646525.0e283;
                                 $2_1 = ($2_1 >>> 0 >= 3069 ? 3069 : $2_1) - 2046 | 0;
                                }
                                wasm2js_scratch_store_i32(0, 0);
                                wasm2js_scratch_store_i32(1, $2_1 + 1023 << 20);
                                $14_1 = $14_1 * +wasm2js_scratch_load_f64();
                                if ($14_1 >= 16777216.0) {
                                 $2_1 = ($6_1 + 480 | 0) + ($0_1 << 2) | 0;
                                 $16_1 = $14_1;
                                 $11_1 = $14_1 * 5.9604644775390625e-08;
                                 if (Math_abs($11_1) < 2147483647.0) {
                                  $1_1 = ~~$11_1
                                 } else {
                                  $1_1 = -2147483648
                                 }
                                 $14_1 = +($1_1 | 0);
                                 $11_1 = $16_1 + $14_1 * -16777216.0;
                                 if (Math_abs($11_1) < 2147483647.0) {
                                  $1_1 = ~~$11_1
                                 } else {
                                  $1_1 = -2147483648
                                 }
                                 HEAP32[$2_1 >> 2] = $1_1;
                                 $5_1 = $8_1;
                                 $0_1 = $0_1 + 1 | 0;
                                }
                                HEAP32[($6_1 + 480 | 0) + ($0_1 << 2) >> 2] = Math_abs($14_1) < 2147483647.0 ? ~~$14_1 : -2147483648;
                               }
                               block207 : {
                                block208 : {
                                 block206 : {
                                  if (($5_1 | 0) <= 1023) {
                                   if (($5_1 | 0) < -1022) {
                                    break block206
                                   }
                                   $14_1 = 1.0;
                                   break block207;
                                  }
                                  if ($5_1 >>> 0 > 2046) {
                                   break block208
                                  }
                                  $5_1 = $5_1 - 1023 | 0;
                                  $14_1 = 8988465674311579538646525.0e283;
                                  break block207;
                                 }
                                 if ($5_1 >>> 0 > 4294965304) {
                                  $5_1 = $5_1 + 969 | 0;
                                  $14_1 = 2.004168360008973e-292;
                                  break block207;
                                 }
                                 $5_1 = ($5_1 >>> 0 <= 4294964336 ? -2960 : $5_1) + 1938 | 0;
                                 $14_1 = 0.0;
                                 break block207;
                                }
                                $5_1 = ($5_1 >>> 0 >= 3069 ? 3069 : $5_1) - 2046 | 0;
                                $14_1 = Infinity;
                               }
                               wasm2js_scratch_store_i32(0, 0);
                               wasm2js_scratch_store_i32(1, $5_1 + 1023 << 20);
                               $14_1 = $14_1 * +wasm2js_scratch_load_f64();
                               if ($0_1 & 1) {
                                $5_1 = $0_1
                               } else {
                                HEAPF64[($6_1 + 320 | 0) + ($0_1 << 3) >> 3] = $14_1 * +HEAP32[($6_1 + 480 | 0) + ($0_1 << 2) >> 2];
                                $14_1 = $14_1 * 5.9604644775390625e-08;
                                $5_1 = $0_1 - 1 | 0;
                               }
                               if ($0_1) {
                                $2_1 = ($6_1 + ($5_1 << 3) | 0) + 312 | 0;
                                $1_1 = ($6_1 + ($5_1 << 2) | 0) + 476 | 0;
                                while (1) {
                                 $11_1 = $14_1 * 5.9604644775390625e-08;
                                 HEAPF64[$2_1 >> 3] = $11_1 * +HEAP32[$1_1 >> 2];
                                 HEAPF64[$2_1 + 8 >> 3] = $14_1 * +HEAP32[$1_1 + 4 >> 2];
                                 $2_1 = $2_1 - 16 | 0;
                                 $1_1 = $1_1 - 8 | 0;
                                 $14_1 = $11_1 * 5.9604644775390625e-08;
                                 $9_1 = ($5_1 | 0) != 1;
                                 $5_1 = $5_1 - 2 | 0;
                                 if ($9_1) {
                                  continue
                                 }
                                 break;
                                };
                               }
                               $12_1 = $0_1 + 1 | 0;
                               $19_1 = ($6_1 + 320 | 0) + ($0_1 << 3) | 0;
                               $2_1 = $0_1;
                               while (1) {
                                $5_1 = $2_1;
                                $28_1 = $0_1 - $2_1 | 0;
                                $1_1 = $10_1 >>> 0 < $28_1 >>> 0 ? $10_1 : $28_1;
                                block210 : {
                                 block209 : {
                                  if (!$1_1) {
                                   $14_1 = 0.0;
                                   $1_1 = 0;
                                   break block209;
                                  }
                                  $1_1 = $1_1 + 1 | 0;
                                  $20_1 = $1_1 & 1;
                                  $8_1 = $1_1 & -2;
                                  $14_1 = 0.0;
                                  $2_1 = 0;
                                  $1_1 = 0;
                                  while (1) {
                                   $9_1 = $2_1 + $19_1 | 0;
                                   $14_1 = $14_1 + HEAPF64[$2_1 + 1059520 >> 3] * HEAPF64[$9_1 >> 3] + HEAPF64[$2_1 + 1059528 >> 3] * HEAPF64[$9_1 + 8 >> 3];
                                   $2_1 = $2_1 + 16 | 0;
                                   $1_1 = $1_1 + 2 | 0;
                                   if (($8_1 | 0) != ($1_1 | 0)) {
                                    continue
                                   }
                                   break;
                                  };
                                  if (!$20_1) {
                                   break block210
                                  }
                                 }
                                 $14_1 = $14_1 + HEAPF64[($1_1 << 3) + 1059520 >> 3] * HEAPF64[($6_1 + 320 | 0) + ($1_1 + $5_1 << 3) >> 3];
                                }
                                HEAPF64[($6_1 + 160 | 0) + ($28_1 << 3) >> 3] = $14_1;
                                $19_1 = $19_1 - 8 | 0;
                                $2_1 = $5_1 - 1 | 0;
                                if ($5_1) {
                                 continue
                                }
                                break;
                               };
                               $5_1 = $12_1 & 3;
                               block211 : {
                                if (!$5_1) {
                                 $14_1 = 0.0;
                                 $1_1 = $0_1;
                                 break block211;
                                }
                                $2_1 = ($6_1 + 160 | 0) + ($0_1 << 3) | 0;
                                $14_1 = 0.0;
                                $1_1 = $0_1;
                                while (1) {
                                 $1_1 = $1_1 - 1 | 0;
                                 $14_1 = $14_1 + HEAPF64[$2_1 >> 3];
                                 $2_1 = $2_1 - 8 | 0;
                                 $5_1 = $5_1 - 1 | 0;
                                 if ($5_1) {
                                  continue
                                 }
                                 break;
                                };
                               }
                               if ($0_1 >>> 0 >= 3) {
                                $2_1 = ($6_1 + ($1_1 << 3) | 0) + 136 | 0;
                                while (1) {
                                 $14_1 = $14_1 + HEAPF64[$2_1 + 24 >> 3] + HEAPF64[$2_1 + 16 >> 3] + HEAPF64[$2_1 + 8 >> 3] + HEAPF64[$2_1 >> 3];
                                 $2_1 = $2_1 - 32 | 0;
                                 $0_1 = ($1_1 | 0) != 3;
                                 $1_1 = $1_1 - 4 | 0;
                                 if ($0_1) {
                                  continue
                                 }
                                 break;
                                };
                               }
                               HEAPF64[$47_1 + 8 >> 3] = $22_1 ? -$14_1 : $14_1;
                               global$0 = $6_1 + 560 | 0;
                               $0_1 = $34_1 & 7;
                               if (($48_1 | 0) >= 0) {
                                $14_1 = HEAPF64[$47_1 + 8 >> 3];
                                break block183;
                               }
                               $0_1 = 0 - $0_1 | 0;
                               $14_1 = -HEAPF64[$47_1 + 8 >> 3];
                              }
                              switch (($0_1 & 3) - 1 | 0) {
                              case 0:
                               break block212;
                              case 1:
                               break block213;
                              case 2:
                               break block214;
                              default:
                               break block215;
                              };
                             }
                             $7_1 = Math_fround($7_1 - $7_1);
                             break block216;
                            }
                            $16_1 = $14_1 * $14_1;
                            $11_1 = $14_1 * $16_1;
                            $7_1 = Math_fround($11_1 * ($16_1 * $16_1) * ($16_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($14_1 + $11_1 * ($16_1 * .008333329385889463 + -.16666666641626524)));
                            break block216;
                           }
                           $16_1 = $14_1 * $14_1;
                           $11_1 = $16_1 * $16_1;
                           $7_1 = Math_fround($16_1 * -.499999997251031 + 1.0 + $11_1 * .04166662332373906 + $16_1 * $11_1 * ($16_1 * 2.439044879627741e-05 + -.001388676377460993));
                           break block216;
                          }
                          $16_1 = $14_1 * $14_1;
                          $11_1 = $16_1 * -$14_1;
                          $7_1 = Math_fround($11_1 * ($16_1 * $16_1) * ($16_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($11_1 * ($16_1 * .008333329385889463 + -.16666666641626524) - $14_1));
                          break block216;
                         }
                         $16_1 = $14_1 * $14_1;
                         $11_1 = $16_1 * $16_1;
                         $7_1 = Math_fround(-Math_fround($16_1 * -.499999997251031 + 1.0 + $11_1 * .04166662332373906 + $16_1 * $11_1 * ($16_1 * 2.439044879627741e-05 + -.001388676377460993)));
                         break block216;
                        }
                        if ($0_1 >>> 0 > 1085271519) {
                         break block217
                        }
                        if (($48_1 | 0) >= 0) {
                         $16_1 = $11_1 + -4.71238898038469;
                         $37_1 = $16_1 * $16_1;
                         $11_1 = $16_1 * $37_1;
                         $7_1 = Math_fround($11_1 * ($37_1 * $37_1) * ($37_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($16_1 + $11_1 * ($37_1 * .008333329385889463 + -.16666666641626524)));
                         break block216;
                        }
                        $16_1 = -4.71238898038469 - $11_1;
                        $37_1 = $16_1 * $16_1;
                        $11_1 = $16_1 * $37_1;
                        $7_1 = Math_fround($11_1 * ($37_1 * $37_1) * ($37_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($16_1 + $11_1 * ($37_1 * .008333329385889463 + -.16666666641626524)));
                        break block216;
                       }
                       if ($0_1 >>> 0 > 1075235811) {
                        break block218
                       }
                       if (($48_1 | 0) >= 0) {
                        $16_1 = 1.5707963267948966 - $11_1;
                        $37_1 = $16_1 * $16_1;
                        $11_1 = $16_1 * $37_1;
                        $7_1 = Math_fround($11_1 * ($37_1 * $37_1) * ($37_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($16_1 + $11_1 * ($37_1 * .008333329385889463 + -.16666666641626524)));
                        break block216;
                       }
                       $16_1 = $11_1 + 1.5707963267948966;
                       $37_1 = $16_1 * $16_1;
                       $11_1 = $16_1 * $37_1;
                       $7_1 = Math_fround($11_1 * ($37_1 * $37_1) * ($37_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($16_1 + $11_1 * ($37_1 * .008333329385889463 + -.16666666641626524)));
                       break block216;
                      }
                      if ($0_1 >>> 0 >= 964689920) {
                       $16_1 = $11_1 * $11_1;
                       $11_1 = $16_1 * $16_1;
                       $7_1 = Math_fround($16_1 * -.499999997251031 + 1.0 + $11_1 * .04166662332373906 + $16_1 * $11_1 * ($16_1 * 2.439044879627741e-05 + -.001388676377460993));
                       break block216;
                      }
                      HEAPF32[$47_1 + 8 >> 2] = $7_1 + Math_fround(1329227995784915872903807.0e12);
                      $7_1 = Math_fround(1.0);
                      break block216;
                     }
                     $11_1 = (($48_1 | 0) >= 0 ? -6.283185307179586 : 6.283185307179586) + $11_1;
                     $16_1 = $11_1 * $11_1;
                     $11_1 = $16_1 * $16_1;
                     $7_1 = Math_fround($16_1 * -.499999997251031 + 1.0 + $11_1 * .04166662332373906 + $16_1 * $11_1 * ($16_1 * 2.439044879627741e-05 + -.001388676377460993));
                     break block216;
                    }
                    $11_1 = (($48_1 | 0) >= 0 ? -3.141592653589793 : 3.141592653589793) + $11_1;
                    $16_1 = $11_1 * $11_1;
                    $11_1 = $16_1 * $16_1;
                    $7_1 = Math_fround(-Math_fround($16_1 * -.499999997251031 + 1.0 + $11_1 * .04166662332373906 + $16_1 * $11_1 * ($16_1 * 2.439044879627741e-05 + -.001388676377460993)));
                   }
                   global$0 = $47_1 + 16 | 0;
                   $25_1 = Math_fround(Math_fround($7_1 + $7_1) + $25_1);
                  }
                  HEAPF32[$40_1 >> 2] = $25_1;
                  block222 : {
                   block220 : {
                    if (!($17_1 > Math_fround(0.0) & $25_1 > Math_fround(288.0))) {
                     block219 : {
                      if (($50_1 | 0) == 33) {
                       break block219
                      }
                      if (($50_1 | 0) == 44) {
                       break block219
                      }
                      if ($30_1 < Math_fround(-16.0)) {
                       break block178
                      }
                      if ($30_1 > Math_fround(1096.0)) {
                       break block178
                      }
                     }
                     $39_1 = HEAP32[$4_1 + 8 >> 2];
                     if ($39_1 >>> 0 <= $15_1 >>> 0) {
                      break block220
                     }
                     block224 : {
                      block221 : {
                       block223 : {
                        $0_1 = HEAP32[$4_1 + 4 >> 2] + $18_1 | 0;
                        switch (HEAPU8[$0_1 + 35 | 0] - 6 | 0) {
                        case 0:
                         break block221;
                        case 4:
                         break block223;
                        default:
                         break block222;
                        };
                       }
                       if ($13_1) {
                        break block224
                       }
                       break block222;
                      }
                      if (!(HEAPU16[$0_1 + 32 >> 1] != 0 & $13_1)) {
                       break block222
                      }
                     }
                     $17_1 = Math_fround(HEAPF32[$0_1 >> 2] - $31_1);
                     $7_1 = Math_fround(Math_abs($17_1));
                     if (!($7_1 < Math_fround(170.0))) {
                      break block222
                     }
                     if (!($7_1 > Math_fround(6.0))) {
                      break block222
                     }
                     $7_1 = Math_fround(Math_fround((wasm2js_scratch_store_i32(2, (wasm2js_scratch_store_f32($17_1), wasm2js_scratch_load_i32(2)) & -2147483648 | 1065353216), wasm2js_scratch_load_f32()) * Math_fround(1.899999976158142)) + HEAPF32[$44_1 + 8 >> 2]);
                     $7_1 = $7_1 < Math_fround(44.0) ? Math_fround(44.0) : $7_1;
                     HEAPF32[$44_1 + 8 >> 2] = $7_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $7_1;
                     break block222;
                    }
                    HEAP16[$60_1 >> 1] = 0;
                    $15($4_1, 4, $30_1, Math_fround(292.0), 12);
                    break block172;
                   }
                   $117($15_1, $39_1, 1051196);
                   wasm2js_trap();
                  }
                  if (HEAPU16[$0_1 + 32 >> 1] == 1) {
                   $16($4_1, 1051212, 5);
                   $0_1 = HEAPU8[$4_1 + 368 | 0];
                   HEAP8[$4_1 + 368 | 0] = $0_1 >>> 0 <= 4 ? 4 : $0_1;
                   $39_1 = HEAP32[$4_1 + 8 >> 2];
                  }
                  block227 : {
                   block225 : {
                    if ($15_1 >>> 0 < $39_1 >>> 0) {
                     $10_1 = HEAP32[$4_1 + 4 >> 2] + $18_1 | 0;
                     $141($3_1 + 120 | 0, $10_1, 40);
                     $1_1 = HEAPU8[$3_1 + 154 | 0];
                     $8_1 = 1 - $1_1 | 0;
                     if ($8_1 >>> 0 > 1) {
                      break block225
                     }
                     if (HEAPU16[$3_1 + 152 >> 1]) {
                      break block172
                     }
                     if (HEAPU8[$3_1 + 157 | 0]) {
                      break block172
                     }
                     $2_1 = HEAPU8[$3_1 + 156 | 0];
                     if (!$2_1) {
                      break block172
                     }
                     $9_1 = $38_1 + Math_imul($8_1, 108) | 0;
                     if (HEAPU16[$9_1 + 68 >> 1]) {
                      break block172
                     }
                     $0_1 = HEAPU8[$9_1 + 95 | 0];
                     block226 : {
                      if ($0_1 >>> 0 > 22) {
                       break block226
                      }
                      if (1 << $0_1 & 6316032) {
                       break block172
                      }
                      if (($0_1 | 0) != 12) {
                       break block226
                      }
                      if (HEAPU8[$9_1 + 106 | 0]) {
                       break block172
                      }
                      if (HEAPU8[$9_1 + 84 | 0] > 3) {
                       break block172
                      }
                     }
                     $30_1 = HEAPF32[$3_1 + 120 >> 2];
                     $31_1 = HEAPF32[$3_1 + 136 >> 2];
                     if (Math_fround(Math_abs(Math_fround($30_1 - HEAPF32[$9_1 + 8 >> 2]))) > Math_fround(Math_fround($31_1 * Math_fround(.5)) + Math_fround(20.0))) {
                      break block172
                     }
                     $17_1 = HEAPF32[$3_1 + 124 >> 2];
                     $25_1 = HEAPF32[$9_1 + 12 >> 2];
                     $7_1 = $49($9_1);
                     if (Math_fround(Math_abs(Math_fround($17_1 - Math_fround($25_1 - Math_fround($7_1 * Math_fround(.5)))))) > Math_fround(Math_fround($7_1 + HEAPF32[$3_1 + 140 >> 2]) * Math_fround(.5))) {
                      break block172
                     }
                     $12_1 = HEAPU8[$3_1 + 158 | 0];
                     $0_1 = HEAPU8[($3_1 + 120 | 0) + 35 | 0];
                     $13_1 = $0_1 >>> 0 > 45;
                     $5_1 = $0_1 & 31;
                     if (($0_1 & 63) >>> 0 >= 32) {
                      $0_1 = 2609 >>> $5_1 | 0
                     } else {
                      $0_1 = ((1 << $5_1) - 1 & 2609) << 32 - $5_1 | 726552735 >>> $5_1
                     }
                     $20_1 = ($13_1 | $0_1) & 1;
                     if (!$20_1) {
                      break block227
                     }
                     if ($12_1 & 1) {
                      break block227
                     }
                     if (!HEAPU8[$9_1 + 81 | 0]) {
                      break block227
                     }
                     if (HEAP8[$9_1 + 97 | 0] & 1) {
                      break block227
                     }
                     if (HEAPU8[$9_1 + 96 | 0] != 16) {
                      break block227
                     }
                     $0_1 = HEAP32[$4_1 + 348 >> 2];
                     $0_1 = $0_1 << 13 ^ $0_1;
                     $0_1 = $0_1 >>> 17 ^ $0_1;
                     $0_1 = $0_1 << 5 ^ $0_1;
                     HEAP32[$4_1 + 348 >> 2] = $0_1;
                     if (($0_1 >>> 8 >>> 0) % 100 >>> 0 > 49) {
                      break block227
                     }
                     HEAP16[$10_1 + 28 >> 1] = 0;
                     $15($4_1, 4, $30_1, $17_1, 16);
                     $16($4_1, 1051032, 4);
                     break block172;
                    }
                    $117($15_1, $39_1, 1051284);
                    wasm2js_trap();
                   }
                   $117($8_1, 2, 1051300);
                   wasm2js_trap();
                  }
                  block241 : {
                   block236 : {
                    block240 : {
                     block238 : {
                      block231 : {
                       block233 : {
                        block235 : {
                         block239 : {
                          block234 : {
                           block237 : {
                            block230 : {
                             block228 : {
                              block229 : {
                               block232 : {
                                $22_1 = HEAPU8[$3_1 + 155 | 0];
                                switch ($22_1 - 31 | 0) {
                                case 0:
                                case 2:
                                case 8:
                                case 11:
                                 break block228;
                                case 1:
                                case 4:
                                case 5:
                                case 6:
                                case 7:
                                case 9:
                                case 10:
                                 break block229;
                                case 3:
                                case 12:
                                case 14:
                                 break block230;
                                case 13:
                                 break block231;
                                default:
                                 break block232;
                                };
                               }
                               switch ($22_1 - 9 | 0) {
                               case 1:
                                break block228;
                               case 0:
                                break block230;
                               default:
                                break block229;
                               };
                              }
                              $5_1 = HEAP32[$3_1 + 144 >> 2];
                              if (($2_1 | 0) != 1) {
                               break block233
                              }
                              if (!$20_1) {
                               break block234
                              }
                              $13_1 = 1;
                              if ($12_1 & 1) {
                               break block235
                              }
                              break block236;
                             }
                             $0_1 = ($2_1 | 0) != 1;
                             break block237;
                            }
                            $0_1 = $31_1 < Math_fround(92.0);
                           }
                           $5_1 = HEAP32[$3_1 + 144 >> 2];
                           if (($2_1 | 0) != 1) {
                            if (!$0_1) {
                             break block233
                            }
                            break block238;
                           }
                           if ($0_1) {
                            break block238
                           }
                           if ($20_1) {
                            break block239
                           }
                          }
                          $27_1 = 0;
                          $25_1 = Math_fround(1.7999999523162842);
                          $0_1 = $12_1;
                          break block240;
                         }
                         $13_1 = 1;
                         if (!($12_1 & 1)) {
                          break block236
                         }
                        }
                        $25_1 = Math_fround(8.600000381469727);
                        $7_1 = Math_fround(-7.0);
                        $0_1 = 30;
                        break block241;
                       }
                       $25_1 = $20_1 ? ($12_1 & 1 ? Math_fround(2.5999999046325684) : Math_fround(4.599999904632568)) : Math_fround(1.7999999523162842);
                       $27_1 = 0;
                       $0_1 = 0;
                       break block240;
                      }
                      $27_1 = 1;
                      $25_1 = Math_fround(0.0);
                      $5_1 = HEAP32[$3_1 + 144 >> 2];
                      $0_1 = 0;
                      break block240;
                     }
                     $27_1 = 1;
                     $25_1 = Math_fround(0.0);
                     $0_1 = 0;
                    }
                    $7_1 = $20_1 ? Math_fround(-7.0) : Math_fround(-8.399999618530273);
                    $13_1 = $0_1 | ($20_1 | $27_1) ^ 1;
                    $0_1 = $12_1 & 1 ? 30 : 21;
                    break block241;
                   }
                   $13_1 = 0;
                   $25_1 = Math_fround(4.599999904632568);
                   $7_1 = Math_fround(-7.0);
                   $0_1 = 21;
                  }
                  HEAP32[$59_1 >> 2] = 0;
                  HEAP32[$59_1 + 4 >> 2] = 0;
                  HEAP32[$59_1 + 8 >> 2] = 0;
                  HEAP32[$59_1 + 12 >> 2] = 0;
                  HEAP8[$10_1 + 37 | 0] = 9;
                  $9_1 = $10_1 + 36 | 0;
                  $2_1 = HEAPU8[$9_1 | 0] - 1 | 0;
                  HEAP8[$9_1 | 0] = $2_1;
                  HEAP32[$3_1 + 260 >> 2] = 0;
                  HEAP32[$3_1 + 232 >> 2] = $5_1;
                  HEAP8[$3_1 + 272 | 0] = $12_1;
                  HEAP16[$3_1 + 266 >> 1] = 15;
                  HEAP16[$3_1 + 268 >> 1] = 0;
                  HEAP16[$3_1 + 264 >> 1] = $0_1;
                  HEAPF32[$3_1 + 256 >> 2] = $7_1;
                  HEAPF32[$3_1 + 252 >> 2] = $25_1;
                  HEAP8[$3_1 + 271 | 0] = 1;
                  HEAP8[$3_1 + 270 | 0] = $13_1 & 1;
                  block245 : {
                   block244 : {
                    block243 : {
                     block242 : {
                      if ($2_1 & 255) {
                       break block242
                      }
                      if (($22_1 | 0) == 7) {
                       break block243
                      }
                      if (($22_1 | 0) == 41) {
                       break block243
                      }
                      if (!$20_1) {
                       break block242
                      }
                      HEAP16[$10_1 + 28 >> 1] = 0;
                     }
                     if ($22_1 >>> 0 <= 39) {
                      if (($22_1 | 0) == 7) {
                       break block243
                      }
                      if (($22_1 | 0) == 15) {
                       break block244
                      }
                      if (($22_1 | 0) == 20) {
                       break block244
                      }
                      break block245;
                     }
                     switch ($22_1 - 40 | 0) {
                     case 1:
                      break block243;
                     case 0:
                      break block244;
                     default:
                      break block245;
                     };
                    }
                    HEAP8[$9_1 | 0] = 0;
                    $0_1 = $22_1 - 15 | 0;
                    if ($0_1 >>> 0 > 25) {
                     break block245
                    }
                    if (!(1 << $0_1 & 33554465)) {
                     break block245
                    }
                   }
                   HEAP16[$10_1 + 28 >> 1] = 8;
                  }
                  $0_1 = HEAP32[($3_1 + 16 | 0) + ($8_1 << 2) >> 2];
                  HEAPF32[$3_1 + 384 >> 2] = HEAPF32[$3_1 + 128 >> 2];
                  HEAP32[$3_1 + 380 >> 2] = $20_1;
                  HEAPF32[$3_1 + 376 >> 2] = $30_1;
                  if (!$53($4_1, $1_1, $8_1, $3_1 + 232 | 0, $0_1, $3_1 + 376 | 0)) {
                   break block172
                  }
                  $0_1 = HEAP32[$4_1 + 8 >> 2];
                  if ($0_1 >>> 0 > $15_1 >>> 0) {
                   HEAP16[(HEAP32[$4_1 + 4 >> 2] + $18_1 | 0) + 28 >> 1] = 0;
                   break block172;
                  }
                  $117($15_1, $0_1, 1051316);
                  wasm2js_trap();
                 }
                 HEAP16[$60_1 >> 1] = 0;
                }
                $18_1 = $18_1 + 40 | 0;
                $15_1 = $15_1 + 1 | 0;
                if (($42_1 | 0) != ($15_1 | 0)) {
                 continue
                }
                break;
               };
              }
              $1_1 = 0;
              $0_1 = HEAP32[$4_1 + 8 >> 2];
              if ($0_1) {
               block246 : {
                $2_1 = HEAP32[$4_1 + 4 >> 2];
                $13_1 = $2_1 + 68 | 0;
                while (1) {
                 if (!HEAPU16[$13_1 - 40 >> 1]) {
                  if ($0_1 >>> 0 > $1_1 + 1 >>> 0) {
                   $0_1 = $0_1 + ($1_1 ^ -1) | 0;
                   while (1) {
                    if (HEAPU16[$13_1 >> 1]) {
                     $141($2_1 + Math_imul($1_1, 40) | 0, $13_1 - 28 | 0, 40);
                     $1_1 = $1_1 + 1 | 0;
                    }
                    $13_1 = $13_1 + 40 | 0;
                    $0_1 = $0_1 - 1 | 0;
                    if ($0_1) {
                     continue
                    }
                    break;
                   };
                  }
                  HEAP32[$4_1 + 8 >> 2] = $1_1;
                  break block246;
                 }
                 $13_1 = $13_1 + 40 | 0;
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
               block247 : {
                if ($2_1 >>> 0 < 2) {
                 break block247
                }
                if (($0_1 | 0) <= 0) {
                 break block247
                }
                if (($1_1 | 0) > 0) {
                 break block10
                }
               }
               $8_1 = ($0_1 | 0) <= 0;
               $10_1 = ($1_1 | 0) <= 0;
               $0_1 = 0;
               $13_1 = global$0 - 16 | 0;
               global$0 = $13_1;
               HEAP16[$4_1 + 352 >> 1] = 130;
               HEAP8[$4_1 + 360 | 0] = 2;
               HEAP32[$4_1 + 8 >> 2] = 0;
               $5_1 = 188;
               while (1) {
                HEAP16[$4_1 + $5_1 >> 1] = 0;
                $5_1 = $5_1 + 108 | 0;
                if (($5_1 | 0) != 404) {
                 continue
                }
                break;
               };
               block262 : {
                block261 : {
                 block258 : {
                  block260 : {
                   block253 : {
                    if ($8_1 | $10_1) {
                     $9_1 = $4_1 + 120 | 0;
                     HEAP8[$4_1 + 368 | 0] = 16;
                     HEAP16[$4_1 + 366 >> 1] = 12302;
                     $16($4_1, 1050993, 2);
                     HEAP16[$13_1 + 8 >> 1] = $8_1 | ($10_1 ? 256 : 0);
                     $2_1 = $13_1 + 8 | 0;
                     $5_1 = 0;
                     while (1) {
                      if (HEAPU8[$2_1 + $5_1 | 0]) {
                       $1_1 = $9_1 + Math_imul($5_1, 108) | 0;
                       HEAP16[$1_1 + 102 >> 1] = 0;
                       HEAP8[$1_1 + 82 | 0] = 0;
                       HEAP16[$1_1 + 62 >> 1] = 0;
                       HEAP16[$1_1 + 64 >> 1] = 0;
                       HEAP8[$1_1 + 95 | 0] = 14;
                       HEAP8[$1_1 + 85 | 0] = 0;
                       HEAP32[$1_1 + 44 >> 2] = HEAP32[$1_1 + 44 >> 2] + 1;
                      }
                      $5_1 = 1;
                      $1_1 = $0_1;
                      $0_1 = 1;
                      if (!$1_1) {
                       continue
                      }
                      break;
                     };
                     block256 : {
                      block252 : {
                       block255 : {
                        block254 : {
                         block248 : {
                          if (!$8_1) {
                           if (!$10_1) {
                            break block248
                           }
                           HEAP8[$4_1 + 207 | 0] = HEAPU8[$4_1 + 207 | 0] + 1;
                           block250 : {
                            block251 : {
                             block249 : {
                              $2_1 = HEAP32[$4_1 + 144 >> 2] == HEAP32[$4_1 + 148 >> 2];
                              $5_1 = $2_1 ? 13 : 5;
                              if ($5_1 >>> 0 <= 2147483647) {
                               if ($5_1) {
                                break block249
                               }
                               HEAP32[$13_1 + 8 >> 2] = 1;
                               HEAP32[$13_1 + 4 >> 2] = 0;
                               $0_1 = 0;
                               break block250;
                              }
                              HEAP32[$13_1 + 4 >> 2] = 0;
                              break block251;
                             }
                             $0_1 = $79($5_1, 1);
                             if (!$0_1) {
                              HEAP32[$13_1 + 8 >> 2] = $5_1;
                              HEAP32[$13_1 + 4 >> 2] = 1;
                              break block251;
                             }
                             HEAP32[$13_1 + 8 >> 2] = $0_1;
                             HEAP32[$13_1 + 4 >> 2] = $5_1;
                             $0_1 = 0;
                             break block250;
                            }
                            $0_1 = 1;
                           }
                           HEAP32[$13_1 >> 2] = $0_1;
                           $1_1 = HEAP32[$13_1 + 4 >> 2];
                           if (HEAP32[$13_1 >> 2] == 1) {
                            break block252
                           }
                           $0_1 = HEAP32[$13_1 + 8 >> 2];
                           if ($5_1) {
                            $141($0_1, $2_1 ? 1051e3 : 1050995, $5_1)
                           }
                           $4($4_1 + 24 | 0, 1, 1);
                           HEAP32[$4_1 + 32 >> 2] = $5_1;
                           HEAP32[$4_1 + 28 >> 2] = $0_1;
                           HEAP32[$4_1 + 24 >> 2] = $1_1;
                           HEAP32[$4_1 + 344 >> 2] = (HEAP32[$4_1 + 344 >> 2] + (HEAP32[$4_1 + 144 >> 2] + ($2_1 ? 2500 : 1e3) | 0) | 0) + Math_imul(HEAPU32[$4_1 + 336 >> 2] / 60 | 0, 10);
                           break block253;
                          }
                          if ($10_1) {
                           break block254
                          }
                         }
                         HEAP8[$4_1 + 315 | 0] = HEAPU8[$4_1 + 315 | 0] + 1;
                         $1_1 = $79(5, 1);
                         if (!$1_1) {
                          break block255
                         }
                         HEAP8[$1_1 + 4 | 0] = HEAPU8[1050999];
                         $0_1 = HEAPU8[1050995] | HEAPU8[1050996] << 8 | (HEAPU8[1050997] << 16 | HEAPU8[1050998] << 24);
                         HEAP8[$1_1 | 0] = $0_1;
                         HEAP8[$1_1 + 1 | 0] = $0_1 >>> 8;
                         HEAP8[$1_1 + 2 | 0] = $0_1 >>> 16;
                         HEAP8[$1_1 + 3 | 0] = $0_1 >>> 24;
                         $4($4_1 + 24 | 0, 1, 1);
                         HEAP32[$4_1 + 32 >> 2] = 5;
                         HEAP32[$4_1 + 28 >> 2] = $1_1;
                         HEAP32[$4_1 + 24 >> 2] = 5;
                         break block253;
                        }
                        $2_1 = $79(12, 1);
                        if (!$2_1) {
                         break block256
                        }
                        $0_1 = HEAPU8[1051021] | HEAPU8[1051022] << 8 | (HEAPU8[1051023] << 16 | HEAPU8[1051024] << 24);
                        HEAP8[$2_1 + 8 | 0] = $0_1;
                        HEAP8[$2_1 + 9 | 0] = $0_1 >>> 8;
                        HEAP8[$2_1 + 10 | 0] = $0_1 >>> 16;
                        HEAP8[$2_1 + 11 | 0] = $0_1 >>> 24;
                        $1_1 = HEAPU8[1051017] | HEAPU8[1051018] << 8 | (HEAPU8[1051019] << 16 | HEAPU8[1051020] << 24);
                        $0_1 = HEAPU8[1051013] | HEAPU8[1051014] << 8 | (HEAPU8[1051015] << 16 | HEAPU8[1051016] << 24);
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
                        break block253;
                       }
                       $102(1, 5);
                       wasm2js_trap();
                      }
                      $102($1_1, HEAP32[$13_1 + 8 >> 2]);
                      wasm2js_trap();
                     }
                     $102(1, 12);
                     wasm2js_trap();
                    }
                    block259 : {
                     block257 : {
                      $0_1 = HEAP32[$4_1 + 148 >> 2];
                      $1_1 = (Math_imul(HEAP32[$4_1 + 144 >> 2], 1e3) | 0) / ((($0_1 | 0) <= 1 ? 1 : $0_1) | 0) | 0;
                      $0_1 = HEAP32[$4_1 + 256 >> 2];
                      $0_1 = (Math_imul(HEAP32[$4_1 + 252 >> 2], 1e3) | 0) / ((($0_1 | 0) <= 1 ? 1 : $0_1) | 0) | 0;
                      if (($1_1 | 0) <= ($0_1 | 0)) {
                       if (($0_1 | 0) > ($1_1 | 0)) {
                        break block257
                       }
                       $0_1 = $79(4, 1);
                       if (!$0_1) {
                        break block258
                       }
                       HEAP8[$0_1 | 0] = 68;
                       HEAP8[$0_1 + 1 | 0] = 82;
                       HEAP8[$0_1 + 2 | 0] = 65;
                       HEAP8[$0_1 + 3 | 0] = 87;
                       $4($4_1 + 24 | 0, 1, 1);
                       HEAP32[$4_1 + 32 >> 2] = 4;
                       HEAP32[$4_1 + 28 >> 2] = $0_1;
                       HEAP32[$4_1 + 24 >> 2] = 4;
                       break block259;
                      }
                      HEAP8[$4_1 + 323 | 0] = 14;
                      HEAP16[$4_1 + 330 >> 1] = 0;
                      HEAP8[$4_1 + 310 | 0] = 0;
                      HEAP16[$4_1 + 290 >> 1] = 0;
                      HEAP16[$4_1 + 292 >> 1] = 0;
                      HEAP8[$4_1 + 313 | 0] = 0;
                      HEAP8[$4_1 + 207 | 0] = HEAPU8[$4_1 + 207 | 0] + 1;
                      HEAP32[$4_1 + 272 >> 2] = HEAP32[$4_1 + 272 >> 2] + 1;
                      $2_1 = $79(14, 1);
                      if (!$2_1) {
                       break block260
                      }
                      $1_1 = HEAPU8[1050989] | HEAPU8[1050990] << 8 | (HEAPU8[1050991] << 16 | HEAPU8[1050992] << 24);
                      $0_1 = HEAPU8[1050985] | HEAPU8[1050986] << 8 | (HEAPU8[1050987] << 16 | HEAPU8[1050988] << 24);
                      HEAP8[$2_1 + 6 | 0] = $0_1;
                      HEAP8[$2_1 + 7 | 0] = $0_1 >>> 8;
                      HEAP8[$2_1 + 8 | 0] = $0_1 >>> 16;
                      HEAP8[$2_1 + 9 | 0] = $0_1 >>> 24;
                      HEAP8[$2_1 + 10 | 0] = $1_1;
                      HEAP8[$2_1 + 11 | 0] = $1_1 >>> 8;
                      HEAP8[$2_1 + 12 | 0] = $1_1 >>> 16;
                      HEAP8[$2_1 + 13 | 0] = $1_1 >>> 24;
                      $1_1 = HEAPU8[1050983] | HEAPU8[1050984] << 8 | (HEAPU8[1050985] << 16 | HEAPU8[1050986] << 24);
                      $0_1 = HEAPU8[1050979] | HEAPU8[1050980] << 8 | (HEAPU8[1050981] << 16 | HEAPU8[1050982] << 24);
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
                      break block259;
                     }
                     HEAP8[$4_1 + 215 | 0] = 14;
                     HEAP16[$4_1 + 222 >> 1] = 0;
                     HEAP8[$4_1 + 202 | 0] = 0;
                     HEAP16[$4_1 + 182 >> 1] = 0;
                     HEAP16[$4_1 + 184 >> 1] = 0;
                     HEAP8[$4_1 + 205 | 0] = 0;
                     HEAP8[$4_1 + 315 | 0] = HEAPU8[$4_1 + 315 | 0] + 1;
                     HEAP32[$4_1 + 164 >> 2] = HEAP32[$4_1 + 164 >> 2] + 1;
                     $2_1 = $79(15, 1);
                     if (!$2_1) {
                      break block261
                     }
                     $1_1 = HEAPU8[1050975] | HEAPU8[1050976] << 8 | (HEAPU8[1050977] << 16 | HEAPU8[1050978] << 24);
                     $0_1 = HEAPU8[1050971] | HEAPU8[1050972] << 8 | (HEAPU8[1050973] << 16 | HEAPU8[1050974] << 24);
                     HEAP8[$2_1 + 7 | 0] = $0_1;
                     HEAP8[$2_1 + 8 | 0] = $0_1 >>> 8;
                     HEAP8[$2_1 + 9 | 0] = $0_1 >>> 16;
                     HEAP8[$2_1 + 10 | 0] = $0_1 >>> 24;
                     HEAP8[$2_1 + 11 | 0] = $1_1;
                     HEAP8[$2_1 + 12 | 0] = $1_1 >>> 8;
                     HEAP8[$2_1 + 13 | 0] = $1_1 >>> 16;
                     HEAP8[$2_1 + 14 | 0] = $1_1 >>> 24;
                     $1_1 = HEAPU8[1050968] | HEAPU8[1050969] << 8 | (HEAPU8[1050970] << 16 | HEAPU8[1050971] << 24);
                     $0_1 = HEAPU8[1050964] | HEAPU8[1050965] << 8 | (HEAPU8[1050966] << 16 | HEAPU8[1050967] << 24);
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
                    $16($4_1, 1050884, 10);
                   }
                   global$0 = $13_1 + 16 | 0;
                   break block262;
                  }
                  $102(1, 14);
                  wasm2js_trap();
                 }
                 $102(1, 4);
                 wasm2js_trap();
                }
                $102(1, 15);
                wasm2js_trap();
               }
               break block10;
              }
              $1_1 = 0;
              $5_1 = $4_1 + 120 | 0;
              $0_1 = 1;
              while (1) {
               $9_1 = $5_1 + Math_imul($1_1, 108) | 0;
               block263 : {
                if (HEAPU16[$9_1 + 78 >> 1]) {
                 break block263
                }
                $1_1 = HEAPU8[$9_1 + 95 | 0];
                if ($1_1 - 11 >>> 0 < 2) {
                 break block263
                }
                block264 : {
                 switch ($1_1 - 21 | 0) {
                 case 0:
                 case 2:
                  break block263;
                 default:
                  break block264;
                 };
                }
                $1_1 = HEAP32[$9_1 + 24 >> 2];
                $2_1 = HEAP32[$9_1 + 28 >> 2];
                if (($1_1 | 0) >= ($2_1 | 0)) {
                 break block263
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
              block265 : {
               if (HEAPU32[$4_1 + 340 >> 2] % 6 | 0) {
                break block265
               }
               $0_1 = HEAP32[$4_1 + 152 >> 2] + 1 | 0;
               $0_1 = ($0_1 | 0) > 0 ? $0_1 : 0;
               HEAP32[$4_1 + 152 >> 2] = ($0_1 | 0) >= 100 ? 100 : $0_1;
               $0_1 = HEAPU8[$4_1 + 201 | 0];
               if ($0_1 >>> 0 > 2) {
                break block265
               }
               $0_1 = HEAP32[$4_1 + 156 >> 2] + Math_imul(HEAP32[($0_1 << 2) + 1051428 >> 2], 20) | 0;
               $0_1 = ($0_1 | 0) > 0 ? $0_1 : 0;
               HEAP32[$4_1 + 156 >> 2] = ($0_1 | 0) >= 1e3 ? 1e3 : $0_1;
              }
              break block10;
             }
             $50($4_1, 0);
             $50($4_1, 1);
             $46($4_1);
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
             block267 : {
              if ($0_1 >>> 0 > HEAPU8[$4_1 + 315 | 0]) {
               $0_1 = HEAPU8[$4_1 + 365 | 0] + 1 | 0;
               $10_1 = $0_1 >>> 0 >= 255 ? 255 : $0_1;
               HEAP8[$4_1 + 365 | 0] = $10_1;
               $8_1 = $4_1 + 48 | 0;
               $9_1 = $4_1 + 365 | 0;
               $15_1 = 1;
               while (1) {
                $0_1 = $38_1 + Math_imul($18_1, 108) | 0;
                $5_1 = HEAPU8[$0_1 + 99 | 0];
                $2_1 = HEAPU8[$0_1 + 97 | 0];
                $1_1 = HEAPU8[$0_1 + 96 | 0];
                block266 : {
                 if ($15_1 & 1) {
                  $11($3_1 + 232 | 0, $1_1);
                  HEAP32[$3_1 + 376 >> 2] = 0;
                  HEAP32[$3_1 + 380 >> 2] = 0;
                  HEAP32[$3_1 + 384 >> 2] = 0;
                  HEAP32[$3_1 + 388 >> 2] = 0;
                  HEAP32[$3_1 + 120 >> 2] = 0;
                  HEAP32[$3_1 + 124 >> 2] = 0;
                  HEAP32[$3_1 + 128 >> 2] = 0;
                  HEAP32[$3_1 + 132 >> 2] = 0;
                  HEAP16[$3_1 + 136 >> 1] = 0;
                  HEAP32[$3_1 + 464 >> 2] = 0;
                  HEAP8[$3_1 + 468 | 0] = 0;
                  HEAP32[$3_1 + 480 >> 2] = 0;
                  HEAP16[$3_1 + 484 >> 1] = 0;
                  $25_1 = Math_fround(420.0);
                  $27_1 = 1;
                  $1_1 = HEAP32[$3_1 + 232 >> 2];
                  break block266;
                 }
                 $11($3_1 + 232 | 0, $1_1);
                 HEAP32[$3_1 + 376 >> 2] = 0;
                 HEAP32[$3_1 + 380 >> 2] = 0;
                 HEAP32[$3_1 + 384 >> 2] = 0;
                 HEAP32[$3_1 + 388 >> 2] = 0;
                 HEAP32[$3_1 + 120 >> 2] = 0;
                 HEAP32[$3_1 + 124 >> 2] = 0;
                 HEAP32[$3_1 + 128 >> 2] = 0;
                 HEAP32[$3_1 + 132 >> 2] = 0;
                 HEAP16[$3_1 + 136 >> 1] = 0;
                 HEAP32[$3_1 + 464 >> 2] = 0;
                 HEAP8[$3_1 + 468 | 0] = 0;
                 HEAP32[$3_1 + 480 >> 2] = 0;
                 HEAP16[$3_1 + 484 >> 1] = 0;
                 $25_1 = Math_fround(660.0);
                 $27_1 = 255;
                 $1_1 = HEAP32[$3_1 + 232 >> 2];
                }
                HEAP32[$0_1 + 28 >> 2] = $1_1;
                HEAP32[$0_1 + 24 >> 2] = $1_1;
                HEAP32[$0_1 + 20 >> 2] = 0;
                HEAP32[$0_1 + 12 >> 2] = 1133772800;
                HEAP32[$0_1 + 16 >> 2] = 0;
                HEAPF32[$0_1 + 8 >> 2] = $25_1;
                HEAP32[$0_1 >> 2] = 0;
                HEAP32[$0_1 + 4 >> 2] = 0;
                $1_1 = HEAP32[$3_1 + 380 >> 2];
                HEAP32[$0_1 + 40 >> 2] = HEAP32[$3_1 + 376 >> 2];
                HEAP32[$0_1 + 44 >> 2] = $1_1;
                $1_1 = HEAP32[$3_1 + 388 >> 2];
                HEAP32[$0_1 + 48 >> 2] = HEAP32[$3_1 + 384 >> 2];
                HEAP32[$0_1 + 52 >> 2] = $1_1;
                $13_1 = HEAP32[$3_1 + 124 >> 2];
                $1_1 = HEAP32[$3_1 + 120 >> 2];
                HEAP16[$0_1 + 62 >> 1] = $1_1;
                HEAP16[$0_1 + 64 >> 1] = $1_1 >>> 16;
                HEAP16[$0_1 + 66 >> 1] = $13_1;
                HEAP16[$0_1 + 68 >> 1] = $13_1 >>> 16;
                $13_1 = HEAP32[$3_1 + 132 >> 2];
                $1_1 = HEAP32[$3_1 + 128 >> 2];
                HEAP16[$0_1 + 70 >> 1] = $1_1;
                HEAP16[$0_1 + 72 >> 1] = $1_1 >>> 16;
                HEAP16[$0_1 + 74 >> 1] = $13_1;
                HEAP16[$0_1 + 76 >> 1] = $13_1 >>> 16;
                HEAP16[$0_1 + 78 >> 1] = HEAPU16[$3_1 + 136 >> 1];
                HEAP8[$0_1 + 80 | 0] = $27_1;
                HEAP32[$0_1 + 88 >> 2] = 0;
                HEAP32[$0_1 + 92 >> 2] = 0;
                HEAP8[$0_1 + 100 | 0] = $5_1;
                HEAP8[$0_1 + 98 | 0] = $2_1;
                HEAP8[$0_1 + 86 | 0] = HEAPU8[$3_1 + 468 | 0];
                $1_1 = HEAP32[$3_1 + 464 >> 2];
                HEAP16[$0_1 + 82 >> 1] = $1_1;
                HEAP16[$0_1 + 84 >> 1] = $1_1 >>> 16;
                $1_1 = HEAP32[$3_1 + 480 >> 2];
                HEAP16[$0_1 + 102 >> 1] = $1_1;
                HEAP16[$0_1 + 104 >> 1] = $1_1 >>> 16;
                HEAP16[$0_1 + 106 >> 1] = HEAPU16[$3_1 + 484 >> 1];
                $0_1 = $8_1 + Math_imul($18_1, 36) | 0;
                HEAP32[$0_1 >> 2] = 0;
                HEAP32[$0_1 + 4 >> 2] = 0;
                HEAP32[$0_1 + 8 >> 2] = 0;
                HEAP32[$0_1 + 12 >> 2] = 0;
                HEAP32[$0_1 + 16 >> 2] = 0;
                HEAP32[$0_1 + 20 >> 2] = 0;
                HEAP32[$0_1 + 24 >> 2] = 0;
                HEAP16[$0_1 + 28 >> 1] = 14;
                HEAP16[$0_1 + 34 >> 1] = 0;
                HEAP16[$0_1 + 30 >> 1] = 0;
                HEAP16[$0_1 + 32 >> 1] = 0;
                $18_1 = 1;
                $0_1 = $15_1 & 1;
                $15_1 = 0;
                if ($0_1) {
                 continue
                }
                break;
               };
               break block267;
              }
              HEAP8[$4_1 + 371 | 0] = 1;
              HEAP8[$4_1 + 360 | 0] = 3;
              $1_1 = $79(6, 1);
              if ($1_1) {
               $0_1 = HEAPU8[1051133] | HEAPU8[1051134] << 8;
               HEAP8[$1_1 + 4 | 0] = $0_1;
               HEAP8[$1_1 + 5 | 0] = $0_1 >>> 8;
               $0_1 = HEAPU8[1051129] | HEAPU8[1051130] << 8 | (HEAPU8[1051131] << 16 | HEAPU8[1051132] << 24);
               HEAP8[$1_1 | 0] = $0_1;
               HEAP8[$1_1 + 1 | 0] = $0_1 >>> 8;
               HEAP8[$1_1 + 2 | 0] = $0_1 >>> 16;
               HEAP8[$1_1 + 3 | 0] = $0_1 >>> 24;
               $4($4_1 + 24 | 0, 1, 1);
               HEAP32[$4_1 + 32 >> 2] = 6;
               HEAP32[$4_1 + 28 >> 2] = $1_1;
               HEAP32[$4_1 + 24 >> 2] = 6;
               $16($4_1, 1051135, 6);
               break block10;
              }
              $102(1, 6);
              wasm2js_trap();
             }
             block269 : {
              block268 : {
               if (!HEAPU8[$4_1 + 357 | 0]) {
                if (HEAPU8[$4_1 + 329 | 0]) {
                 break block268
                }
                break block269;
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
             block277 : {
              if (($10_1 & 255) >>> 0 <= 2) {
               HEAP32[$3_1 + 344 >> 2] = 1;
               HEAP32[$3_1 + 340 >> 2] = $9_1;
               $9_1 = $3_1 + 232 | 0;
               $2_1 = 0;
               $8_1 = global$0 - 16 | 0;
               global$0 = $8_1;
               block276 : {
                block273 : {
                 block275 : {
                  block274 : {
                   $5_1 = $3_1 + 340 | 0;
                   block271 : {
                    block270 : {
                     if ($5_1 & 1) {
                      $18_1 = $5_1 >>> 1 | 0;
                      break block270;
                     }
                     $18_1 = HEAPU8[1048788];
                     if (!$18_1) {
                      break block271
                     }
                     $1_1 = 1048788;
                     while (1) {
                      $1_1 = $1_1 + 1 | 0;
                      block272 : {
                       if ($18_1 << 24 >> 24 < 0) {
                        if (($18_1 & 255) == 128) {
                         $0_1 = HEAPU8[$1_1 | 0] | HEAPU8[$1_1 + 1 | 0] << 8;
                         $34_1 = $0_1 + $34_1 | 0;
                         $1_1 = ($0_1 + $1_1 | 0) + 2 | 0;
                         break block272;
                        }
                        $0_1 = ($18_1 & 3) << 24;
                        $1_1 = (($1_1 + (($0_1 << 5 & 1073741824 | $0_1 << 7) >>> 29 | 0) | 0) + ($18_1 >>> 1 & 2) | 0) + ($18_1 >>> 2 & 2) | 0;
                        $2_1 = !$34_1 | $2_1;
                        break block272;
                       }
                       $0_1 = $18_1 & 255;
                       $1_1 = $1_1 + $0_1 | 0;
                       $34_1 = $0_1 + $34_1 | 0;
                      }
                      $18_1 = HEAPU8[$1_1 | 0];
                      if ($18_1) {
                       continue
                      }
                      break;
                     };
                     $18_1 = 0;
                     if ($34_1 >>> 0 < 16 & $2_1) {
                      break block270
                     }
                     $2_1 = 0;
                     $18_1 = $34_1 << 1;
                     if (($18_1 | 0) < 0) {
                      break block273
                     }
                    }
                    if ($18_1) {
                     break block274
                    }
                   }
                   $1_1 = 1;
                   $18_1 = 0;
                   break block275;
                  }
                  $2_1 = 1;
                  $1_1 = $79($18_1, 1);
                  if (!$1_1) {
                   break block273
                  }
                 }
                 HEAP32[$8_1 + 8 >> 2] = 0;
                 HEAP32[$8_1 + 4 >> 2] = $1_1;
                 HEAP32[$8_1 >> 2] = $18_1;
                 if (!$115($8_1, 1055764, 1048788, $5_1)) {
                  break block276
                 }
                 $0_1 = global$0 - 32 | 0;
                 global$0 = $0_1;
                 HEAP32[$0_1 + 4 >> 2] = 86;
                 HEAP32[$0_1 >> 2] = 1055804;
                 HEAP32[$0_1 + 12 >> 2] = 1055788;
                 HEAP32[$0_1 + 8 >> 2] = $8_1 + 15;
                 HEAP32[$0_1 + 24 >> 2] = $0_1 + 8;
                 HEAP32[$0_1 + 28 >> 2] = 32;
                 HEAP32[$0_1 + 16 >> 2] = $0_1;
                 HEAP32[$0_1 + 20 >> 2] = 34;
                 $113(1049065, $0_1 + 16 | 0, 1055892);
                 wasm2js_trap();
                }
                $102($2_1, $18_1);
                wasm2js_trap();
               }
               HEAP32[$9_1 + 8 >> 2] = HEAP32[$8_1 + 8 >> 2];
               $0_1 = HEAP32[$8_1 + 4 >> 2];
               HEAP32[$9_1 >> 2] = HEAP32[$8_1 >> 2];
               HEAP32[$9_1 + 4 >> 2] = $0_1;
               global$0 = $8_1 + 16 | 0;
               $15_1 = HEAP32[$3_1 + 232 >> 2];
               $0_1 = HEAP32[$3_1 + 236 >> 2];
               $18_1 = HEAP32[$3_1 + 240 >> 2];
               break block277;
              }
              $15_1 = 11;
              $0_1 = $79(11, 1);
              if ($0_1) {
               $1_1 = HEAPU8[1050939] | HEAPU8[1050940] << 8 | (HEAPU8[1050941] << 16 | HEAPU8[1050942] << 24);
               HEAP8[$0_1 + 7 | 0] = $1_1;
               HEAP8[$0_1 + 8 | 0] = $1_1 >>> 8;
               HEAP8[$0_1 + 9 | 0] = $1_1 >>> 16;
               HEAP8[$0_1 + 10 | 0] = $1_1 >>> 24;
               $2_1 = HEAPU8[1050936] | HEAPU8[1050937] << 8 | (HEAPU8[1050938] << 16 | HEAPU8[1050939] << 24);
               $1_1 = HEAPU8[1050932] | HEAPU8[1050933] << 8 | (HEAPU8[1050934] << 16 | HEAPU8[1050935] << 24);
               HEAP8[$0_1 | 0] = $1_1;
               HEAP8[$0_1 + 1 | 0] = $1_1 >>> 8;
               HEAP8[$0_1 + 2 | 0] = $1_1 >>> 16;
               HEAP8[$0_1 + 3 | 0] = $1_1 >>> 24;
               HEAP8[$0_1 + 4 | 0] = $2_1;
               HEAP8[$0_1 + 5 | 0] = $2_1 >>> 8;
               HEAP8[$0_1 + 6 | 0] = $2_1 >>> 16;
               HEAP8[$0_1 + 7 | 0] = $2_1 >>> 24;
               $18_1 = 11;
               break block277;
              }
              $102(1, 11);
              wasm2js_trap();
             }
             $4($4_1 + 24 | 0, 1, 1);
             HEAP32[$4_1 + 32 >> 2] = $18_1;
             HEAP32[$4_1 + 28 >> 2] = $0_1;
             HEAP32[$4_1 + 24 >> 2] = $15_1;
             $16($4_1, 1050884, 10);
             break block10;
            }
            HEAP8[$4_1 + 371 | 0] = 0;
            HEAP8[$4_1 + 360 | 0] = 3;
            $0_1 = $79(8, 1);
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
             $16($4_1, 1051141, 7);
             break block10;
            }
            $102(1, 8);
            wasm2js_trap();
           }
           if (($0_1 & 65535) == 36) {
            $1_1 = $79(6, 1);
            if (!$1_1) {
             break block278
            }
            $0_1 = HEAPU8[1050898] | HEAPU8[1050899] << 8;
            HEAP8[$1_1 + 4 | 0] = $0_1;
            HEAP8[$1_1 + 5 | 0] = $0_1 >>> 8;
            $0_1 = HEAPU8[1050894] | HEAPU8[1050895] << 8 | (HEAPU8[1050896] << 16 | HEAPU8[1050897] << 24);
            HEAP8[$1_1 | 0] = $0_1;
            HEAP8[$1_1 + 1 | 0] = $0_1 >>> 8;
            HEAP8[$1_1 + 2 | 0] = $0_1 >>> 16;
            HEAP8[$1_1 + 3 | 0] = $0_1 >>> 24;
            $4($4_1 + 24 | 0, 1, 1);
            HEAP32[$4_1 + 32 >> 2] = 6;
            HEAP32[$4_1 + 28 >> 2] = $1_1;
            HEAP32[$4_1 + 24 >> 2] = 6;
            $16($4_1, 1050900, 11);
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
          break block279;
         }
         $102(1, 6);
         wasm2js_trap();
        }
        $1($51_1 + 4 | 0, $4_1);
        HEAP32[$49_1 >> 2] = HEAP32[$49_1 >> 2] + 1;
        $0_1 = HEAP32[$51_1 + 4 >> 2];
        if (($0_1 | 0) == -1) {
         break block1
        }
       }
       $1_1 = HEAP32[$51_1 + 12 >> 2];
       HEAP32[$62_1 + 4 >> 2] = HEAP32[$51_1 + 8 >> 2];
       HEAP32[$62_1 + 8 >> 2] = $1_1;
       HEAP32[$62_1 >> 2] = $0_1;
       global$0 = $51_1 + 16 | 0;
       break block280;
      }
      $126(1050364);
      wasm2js_trap();
     }
     $102(1, 2);
     wasm2js_trap();
    }
    $86();
    wasm2js_trap();
   }
   $0_1 = $3(HEAP32[$43_1 + 20 >> 2], HEAP32[$43_1 + 24 >> 2]);
   $4($62_1, 1, 1);
  }
  global$0 = $43_1 + 48 | 0;
  return $0_1 | 0;
 }
 
 function $74() {
  return $3(1052644, 21) | 0;
 }
 
 function $75($0_1, $1_1, $2_1, $3_1) {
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
             $2_1 = $80($2_1, $3_1);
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
              if (($5_1 | 0) == HEAP32[265018]) {
               break block5
              }
              if (($5_1 | 0) != HEAP32[265017]) {
               $8_1 = HEAP32[$5_1 + 4 >> 2];
               if ($8_1 & 2) {
                break block4
               }
               $8_1 = $8_1 & -8;
               $4_1 = $8_1 + $4_1 | 0;
               if ($4_1 >>> 0 < $1_1 >>> 0) {
                break block4
               }
               $83($5_1, $8_1);
               $5_1 = $4_1 - $1_1 | 0;
               if ($5_1 >>> 0 >= 16) {
                HEAP32[$6_1 >> 2] = $1_1 | HEAP32[$6_1 >> 2] & 1 | 2;
                $1_1 = $1_1 + $7_1 | 0;
                HEAP32[$1_1 + 4 >> 2] = $5_1 | 3;
                $4_1 = $4_1 + $7_1 | 0;
                HEAP32[$4_1 + 4 >> 2] = HEAP32[$4_1 + 4 >> 2] | 1;
                $84($1_1, $5_1);
                break block6;
               }
               HEAP32[$6_1 >> 2] = $4_1 | HEAP32[$6_1 >> 2] & 1 | 2;
               $1_1 = $4_1 + $7_1 | 0;
               HEAP32[$1_1 + 4 >> 2] = HEAP32[$1_1 + 4 >> 2] | 1;
               break block6;
              }
              $4_1 = $4_1 + HEAP32[265015] | 0;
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
              HEAP32[265017] = $1_1;
              HEAP32[265015] = $5_1;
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
             $84($1_1, $4_1);
             break block6;
            }
            $4_1 = $4_1 + HEAP32[265016] | 0;
            if ($4_1 >>> 0 > $1_1 >>> 0) {
             break block8
            }
            break block4;
           }
           $3_1 = $1_1 >>> 0 > $3_1 >>> 0 ? $3_1 : $1_1;
           if ($3_1) {
            $141($2_1, $0_1, $3_1)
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
           $108(1055520, 46, 1055568);
           wasm2js_trap();
          }
          $108(1055456, 46, 1055504);
          wasm2js_trap();
         }
         $108(1055520, 46, 1055568);
         wasm2js_trap();
        }
        $108(1055456, 46, 1055504);
        wasm2js_trap();
       }
       HEAP32[$6_1 >> 2] = $1_1 | $8_1 & 1 | 2;
       $5_1 = $1_1 + $7_1 | 0;
       $1_1 = $4_1 - $1_1 | 0;
       HEAP32[$5_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[265016] = $1_1;
       HEAP32[265018] = $5_1;
      }
      if (!$7_1) {
       break block4
      }
      break block2;
     }
     $1_1 = $81($3_1);
     if (!$1_1) {
      break block3
     }
     $2_1 = HEAP32[$6_1 >> 2];
     $2_1 = ($2_1 & 3 ? -4 : -8) + ($2_1 & -8) | 0;
     $2_1 = $2_1 >>> 0 > $3_1 >>> 0 ? $3_1 : $2_1;
     if ($2_1) {
      $141($1_1, $0_1, $2_1)
     }
     $2_1 = $1_1;
    }
    $82($0_1);
   }
   $0_1 = $2_1;
  }
  return $0_1;
 }
 
 function $76($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $4_1 = $2_1;
  $2_1 = $1_1 + $2_1 | 0;
  if ($4_1 >>> 0 > $2_1 >>> 0) {
   $102(0, 0);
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
       $1_1 = $75($8_1, $6_1, 1, $2_1);
       break block1;
      }
      if (!$2_1) {
       $1_1 = 1;
       break block2;
      }
      $1_1 = $79($2_1, 1);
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
   $102(HEAP32[$3_1 + 8 >> 2], HEAP32[$3_1 + 12 >> 2]);
   wasm2js_trap();
  }
  $1_1 = HEAP32[$3_1 + 8 >> 2];
  HEAP32[$0_1 >> 2] = $4_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $3_1 + 16 | 0;
 }
 
 function $77($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $5_1 = global$0 - 32 | 0;
  global$0 = $5_1;
  $7_1 = HEAP32[264910];
  HEAP32[264910] = $7_1 + 1;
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
          if (HEAPU8[1059620]) {
           break block
          }
          HEAP8[1059620] = 1;
          HEAP32[264904] = HEAP32[264904] + 1;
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
        $6_1 = HEAP32[264907];
        if (($6_1 | 0) < 0) {
         break block1
        }
        $7_1 = $6_1 + 1 | 0;
        if (($6_1 | 0) > ($7_1 | 0)) {
         break block4
        }
        HEAP32[264907] = $7_1;
        if (!HEAP32[264908]) {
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
        FUNCTION_TABLE[HEAP32[HEAP32[264909] + 20 >> 2]](HEAP32[264908], $5_1 + 16 | 0);
        break block5;
       }
       FUNCTION_TABLE[HEAP32[$1_1 + 24 >> 2]]($5_1, $0_1);
       wasm2js_trap();
      }
      $0_1 = HEAP32[264907];
      HEAP32[264907] = $0_1 - 1;
      if (($0_1 | 0) <= 0) {
       break block6
      }
      HEAP8[1059620] = 0;
      if ($3_1) {
       break block7
      }
     }
     wasm2js_trap();
    }
    $0_1 = global$0 - 16 | 0;
    global$0 = $0_1;
    HEAP32[$0_1 + 4 >> 2] = 28;
    HEAP32[$0_1 >> 2] = 1055584;
    HEAP32[$0_1 + 8 >> 2] = $0_1;
    HEAP32[$0_1 + 12 >> 2] = 34;
    $113(1049069, $0_1 + 8 | 0, 1055612);
    wasm2js_trap();
   }
   $113(1055672, 77, 1055712);
   wasm2js_trap();
  }
  wasm2js_trap();
 }
 
 function $78($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP8[1060096] = 1;
 }
 
 function $79($0_1, $1_1) {
  if ($1_1 >>> 0 >= 9) {
   return $80($1_1, $0_1)
  }
  return $81($0_1);
 }
 
 function $80($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $0_1 = $0_1 >>> 0 <= 16 ? 16 : $0_1;
  block : {
   if (-65587 - $0_1 >>> 0 <= $1_1 >>> 0) {
    break block
   }
   $4_1 = $1_1 >>> 0 < 11 ? 16 : $1_1 + 11 & -8;
   $2_1 = $81(($4_1 + $0_1 | 0) + 12 | 0);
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
     $84($1_1, $2_1);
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
    $84($1_1, $4_1);
   }
   $3_1 = $0_1 + 8 | 0;
  }
  return $3_1;
 }
 
 function $81($0_1) {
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
      $8_1 = HEAP32[265014];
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
          $4_1 = HEAP32[265013];
          $5_1 = $0_1 >>> 0 < 11 ? 16 : $0_1 + 11 & 504;
          $0_1 = $5_1 >>> 3 | 0;
          $1_1 = $4_1 >>> $0_1 | 0;
          if ($1_1 & 3) {
           $6_1 = $0_1 + (($1_1 ^ -1) & 1) | 0;
           $1_1 = $6_1 << 3;
           $0_1 = $1_1 + 1059788 | 0;
           $2_1 = HEAP32[$1_1 + 1059796 >> 2];
           $3_1 = HEAP32[$2_1 + 8 >> 2];
           if (($0_1 | 0) == ($3_1 | 0)) {
            break block3
           }
           HEAP32[$3_1 + 12 >> 2] = $0_1;
           HEAP32[$0_1 + 8 >> 2] = $3_1;
           break block4;
          }
          if (HEAPU32[265015] >= $5_1 >>> 0) {
           break block1
          }
          if ($1_1) {
           break block5
          }
          $0_1 = HEAP32[265014];
          if (!$0_1) {
           break block1
          }
          if ($0_1) {
           $0_1 = 31 - Math_clz32($0_1 - 1 ^ $0_1) | 0
          } else {
           $0_1 = 32
          }
          $1_1 = HEAP32[($0_1 << 2) + 1059644 >> 2];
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
            $1_1 = (HEAP32[$2_1 + 28 >> 2] << 2) + 1059644 | 0;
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
         (wasm2js_i32$0 = 1060052, wasm2js_i32$1 = __wasm_rotl_i32($6_1) & $4_1), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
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
       $2_1 = $1_1 + 1059788 | 0;
       $0_1 = HEAP32[$1_1 + 1059796 >> 2];
       $3_1 = HEAP32[$0_1 + 8 >> 2];
       block12 : {
        if (($2_1 | 0) != ($3_1 | 0)) {
         HEAP32[$3_1 + 12 >> 2] = $2_1;
         HEAP32[$2_1 + 8 >> 2] = $3_1;
         break block12;
        }
        (wasm2js_i32$0 = 1060052, wasm2js_i32$1 = __wasm_rotl_i32($6_1) & $4_1), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
       }
       HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
       $7_1 = $0_1 + $5_1 | 0;
       $6_1 = $1_1 - $5_1 | 0;
       HEAP32[$7_1 + 4 >> 2] = $6_1 | 1;
       HEAP32[$0_1 + $1_1 >> 2] = $6_1;
       $2_1 = HEAP32[265015];
       if ($2_1) {
        $1_1 = HEAP32[265017];
        $4_1 = HEAP32[265013];
        $3_1 = 1 << ($2_1 >>> 3);
        block13 : {
         if (!($4_1 & $3_1)) {
          HEAP32[265013] = $3_1 | $4_1;
          $3_1 = ($2_1 & -8) + 1059788 | 0;
          $4_1 = $3_1;
          break block13;
         }
         $2_1 = $2_1 & -8;
         $4_1 = $2_1 + 1059788 | 0;
         $3_1 = HEAP32[$2_1 + 1059796 >> 2];
        }
        HEAP32[$4_1 + 8 >> 2] = $1_1;
        HEAP32[$3_1 + 12 >> 2] = $1_1;
        HEAP32[$1_1 + 12 >> 2] = $4_1;
        HEAP32[$1_1 + 8 >> 2] = $3_1;
       }
       $0_1 = $0_1 + 8 | 0;
       HEAP32[265017] = $7_1;
       HEAP32[265015] = $6_1;
       break block;
      }
      (wasm2js_i32$0 = 1060056, wasm2js_i32$1 = HEAP32[265014] & __wasm_rotl_i32(HEAP32[$2_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
     }
     block16 : {
      block14 : {
       if ($3_1 >>> 0 >= 16) {
        HEAP32[$2_1 + 4 >> 2] = $5_1 | 3;
        $6_1 = $2_1 + $5_1 | 0;
        HEAP32[$6_1 + 4 >> 2] = $3_1 | 1;
        HEAP32[$3_1 + $6_1 >> 2] = $3_1;
        $1_1 = HEAP32[265015];
        if (!$1_1) {
         break block14
        }
        $0_1 = HEAP32[265017];
        $4_1 = HEAP32[265013];
        $7_1 = 1 << ($1_1 >>> 3);
        block15 : {
         if (!($4_1 & $7_1)) {
          HEAP32[265013] = $4_1 | $7_1;
          $4_1 = ($1_1 & -8) + 1059788 | 0;
          $1_1 = $4_1;
          break block15;
         }
         $4_1 = $1_1 & -8;
         $1_1 = $4_1 + 1059788 | 0;
         $4_1 = HEAP32[$4_1 + 1059796 >> 2];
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
      HEAP32[265017] = $6_1;
      HEAP32[265015] = $3_1;
     }
     $0_1 = $2_1 + 8 | 0;
     if (!$0_1) {
      break block1
     }
     break block;
    }
    $3_1 = 0 - $5_1 | 0;
    $2_1 = HEAP32[($7_1 << 2) + 1059644 >> 2];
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
       $0_1 = HEAP32[($0_1 << 2) + 1059644 >> 2];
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
    $0_1 = HEAP32[265015];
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
      $2_1 = (HEAP32[$1_1 + 28 >> 2] << 2) + 1059644 | 0;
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
     (wasm2js_i32$0 = 1060056, wasm2js_i32$1 = HEAP32[265014] & __wasm_rotl_i32(HEAP32[$1_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
    }
    block26 : {
     if ($3_1 >>> 0 >= 16) {
      HEAP32[$1_1 + 4 >> 2] = $5_1 | 3;
      $0_1 = $1_1 + $5_1 | 0;
      HEAP32[$0_1 + 4 >> 2] = $3_1 | 1;
      HEAP32[$0_1 + $3_1 >> 2] = $3_1;
      if ($3_1 >>> 0 >= 256) {
       $85($0_1, $3_1);
       break block26;
      }
      $2_1 = HEAP32[265013];
      $4_1 = 1 << ($3_1 >>> 3);
      block27 : {
       if (!($2_1 & $4_1)) {
        HEAP32[265013] = $2_1 | $4_1;
        $3_1 = ($3_1 & 248) + 1059788 | 0;
        $2_1 = $3_1;
        break block27;
       }
       $4_1 = $3_1 & 248;
       $2_1 = $4_1 + 1059788 | 0;
       $3_1 = HEAP32[$4_1 + 1059796 >> 2];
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
        $1_1 = HEAP32[265015];
        if ($1_1 >>> 0 < $5_1 >>> 0) {
         $0_1 = HEAP32[265016];
         if ($0_1 >>> 0 <= $5_1 >>> 0) {
          $0_1 = $9_1 + 4 | 0;
          block29 : {
           block28 : {
            $1_1 = $5_1 + 65583 & -65536;
            if (!$1_1) {
             break block28
            }
            $4_1 = HEAPU8[1060097];
            HEAP8[1060097] = 1;
            $2_1 = 1060112;
            if ($1_1 >>> 0 > 54e3) {
             break block28
            }
            if ($4_1) {
             break block28
            }
            $3_1 = 54e3;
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
          $0_1 = $4_1 + HEAP32[265019] | 0;
          HEAP32[265019] = $0_1;
          $2_1 = HEAP32[265020];
          HEAP32[265020] = $0_1 >>> 0 > $2_1 >>> 0 ? $0_1 : $2_1;
          block31 : {
           block30 : {
            $2_1 = HEAP32[265018];
            if ($2_1) {
             $0_1 = 1059772;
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
            $0_1 = HEAP32[265022];
            if (!($0_1 >>> 0 <= $1_1 >>> 0 ? $0_1 : 0)) {
             HEAP32[265022] = $1_1
            }
            HEAP32[265023] = 4095;
            HEAP32[264946] = $6_1;
            HEAP32[264944] = $4_1;
            HEAP32[264943] = $1_1;
            HEAP32[264950] = 1059788;
            HEAP32[264952] = 1059796;
            HEAP32[264949] = 1059788;
            HEAP32[264954] = 1059804;
            HEAP32[264951] = 1059796;
            HEAP32[264956] = 1059812;
            HEAP32[264953] = 1059804;
            HEAP32[264958] = 1059820;
            HEAP32[264955] = 1059812;
            HEAP32[264960] = 1059828;
            HEAP32[264957] = 1059820;
            HEAP32[264962] = 1059836;
            HEAP32[264959] = 1059828;
            HEAP32[264964] = 1059844;
            HEAP32[264961] = 1059836;
            HEAP32[264966] = 1059852;
            HEAP32[264963] = 1059844;
            HEAP32[264965] = 1059852;
            HEAP32[264968] = 1059860;
            HEAP32[264967] = 1059860;
            HEAP32[264970] = 1059868;
            HEAP32[264969] = 1059868;
            HEAP32[264972] = 1059876;
            HEAP32[264971] = 1059876;
            HEAP32[264974] = 1059884;
            HEAP32[264973] = 1059884;
            HEAP32[264976] = 1059892;
            HEAP32[264975] = 1059892;
            HEAP32[264978] = 1059900;
            HEAP32[264977] = 1059900;
            HEAP32[264980] = 1059908;
            HEAP32[264979] = 1059908;
            HEAP32[264982] = 1059916;
            HEAP32[264984] = 1059924;
            HEAP32[264981] = 1059916;
            HEAP32[264986] = 1059932;
            HEAP32[264983] = 1059924;
            HEAP32[264988] = 1059940;
            HEAP32[264985] = 1059932;
            HEAP32[264990] = 1059948;
            HEAP32[264987] = 1059940;
            HEAP32[264992] = 1059956;
            HEAP32[264989] = 1059948;
            HEAP32[264994] = 1059964;
            HEAP32[264991] = 1059956;
            HEAP32[264996] = 1059972;
            HEAP32[264993] = 1059964;
            HEAP32[264998] = 1059980;
            HEAP32[264995] = 1059972;
            HEAP32[265e3] = 1059988;
            HEAP32[264997] = 1059980;
            HEAP32[265002] = 1059996;
            HEAP32[264999] = 1059988;
            HEAP32[265004] = 1060004;
            HEAP32[265001] = 1059996;
            HEAP32[265006] = 1060012;
            HEAP32[265003] = 1060004;
            HEAP32[265008] = 1060020;
            HEAP32[265005] = 1060012;
            HEAP32[265010] = 1060028;
            HEAP32[265007] = 1060020;
            HEAP32[265012] = 1060036;
            HEAP32[265009] = 1060028;
            $0_1 = $1_1 + 15 & -8;
            $2_1 = $0_1 - 8 | 0;
            HEAP32[265018] = $2_1;
            HEAP32[265011] = 1060036;
            $4_1 = $4_1 - 40 | 0;
            $0_1 = ($4_1 + ($1_1 - $0_1 | 0) | 0) + 8 | 0;
            HEAP32[265016] = $0_1;
            HEAP32[$2_1 + 4 >> 2] = $0_1 | 1;
            HEAP32[($1_1 + $4_1 | 0) + 4 >> 2] = 40;
            HEAP32[265021] = 2097152;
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
          $0_1 = HEAP32[265022];
          HEAP32[265022] = $0_1 >>> 0 < $1_1 >>> 0 ? $0_1 : $1_1;
          $3_1 = $1_1 + $4_1 | 0;
          $0_1 = 1059772;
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
           $0_1 = 1059772;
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
           HEAP32[265018] = $3_1;
           $8_1 = $4_1 - 40 | 0;
           $0_1 = ($8_1 + ($1_1 - $0_1 | 0) | 0) + 8 | 0;
           HEAP32[265016] = $0_1;
           HEAP32[$3_1 + 4 >> 2] = $0_1 | 1;
           HEAP32[($1_1 + $8_1 | 0) + 4 >> 2] = 40;
           HEAP32[265021] = 2097152;
           $0_1 = ($7_1 - 32 & -8) - 8 | 0;
           $3_1 = $0_1 >>> 0 < $2_1 + 16 >>> 0 ? $2_1 : $0_1;
           HEAP32[$3_1 + 4 >> 2] = 27;
           $8_1 = HEAP32[264944];
           $11_1 = HEAP32[264943];
           $0_1 = HEAP32[264946];
           $10_1 = $3_1 + 16 | 0;
           HEAP32[$10_1 >> 2] = HEAP32[264945];
           HEAP32[$10_1 + 4 >> 2] = $0_1;
           $0_1 = $3_1 + 8 | 0;
           HEAP32[$0_1 >> 2] = $11_1;
           HEAP32[$0_1 + 4 >> 2] = $8_1;
           HEAP32[264946] = $6_1;
           HEAP32[264944] = $4_1;
           HEAP32[264943] = $1_1;
           HEAP32[264945] = $0_1;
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
            $85($2_1, $0_1);
            break block32;
           }
           $1_1 = HEAP32[265013];
           $4_1 = 1 << ($0_1 >>> 3);
           block37 : {
            if (!($1_1 & $4_1)) {
             HEAP32[265013] = $1_1 | $4_1;
             $0_1 = ($0_1 & 248) + 1059788 | 0;
             $1_1 = $0_1;
             break block37;
            }
            $0_1 = $0_1 & 248;
            $1_1 = $0_1 + 1059788 | 0;
            $0_1 = HEAP32[$0_1 + 1059796 >> 2];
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
          if (HEAP32[265018] == ($3_1 | 0)) {
           break block38
          }
          if (HEAP32[265017] == ($3_1 | 0)) {
           break block39
          }
          $2_1 = HEAP32[$3_1 + 4 >> 2];
          if (($2_1 & 3) == 1) {
           $1_1 = $2_1 & -8;
           $83($3_1, $1_1);
           $5_1 = $1_1 + $5_1 | 0;
           $3_1 = $1_1 + $3_1 | 0;
           $2_1 = HEAP32[$3_1 + 4 >> 2];
          }
          HEAP32[$3_1 + 4 >> 2] = $2_1 & -2;
          HEAP32[$0_1 + 4 >> 2] = $5_1 | 1;
          HEAP32[$0_1 + $5_1 >> 2] = $5_1;
          if ($5_1 >>> 0 >= 256) {
           $85($0_1, $5_1);
           break block40;
          }
          $1_1 = HEAP32[265013];
          $2_1 = 1 << ($5_1 >>> 3);
          block41 : {
           if (!($1_1 & $2_1)) {
            HEAP32[265013] = $1_1 | $2_1;
            $5_1 = ($5_1 & 248) + 1059788 | 0;
            $3_1 = $5_1;
            break block41;
           }
           $1_1 = $5_1 & 248;
           $3_1 = $1_1 + 1059788 | 0;
           $5_1 = HEAP32[$1_1 + 1059796 >> 2];
          }
          HEAP32[$3_1 + 8 >> 2] = $0_1;
          HEAP32[$5_1 + 12 >> 2] = $0_1;
          HEAP32[$0_1 + 12 >> 2] = $3_1;
          HEAP32[$0_1 + 8 >> 2] = $5_1;
          break block40;
         }
         $1_1 = $0_1 - $5_1 | 0;
         HEAP32[265016] = $1_1;
         $0_1 = HEAP32[265018];
         $2_1 = $0_1 + $5_1 | 0;
         HEAP32[265018] = $2_1;
         HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
         HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
         $0_1 = $0_1 + 8 | 0;
         break block;
        }
        $0_1 = HEAP32[265017];
        $2_1 = $1_1 - $5_1 | 0;
        block42 : {
         if ($2_1 >>> 0 <= 15) {
          HEAP32[265017] = 0;
          HEAP32[265015] = 0;
          HEAP32[$0_1 + 4 >> 2] = $1_1 | 3;
          $1_1 = $0_1 + $1_1 | 0;
          HEAP32[$1_1 + 4 >> 2] = HEAP32[$1_1 + 4 >> 2] | 1;
          break block42;
         }
         HEAP32[265015] = $2_1;
         $4_1 = $0_1 + $5_1 | 0;
         HEAP32[265017] = $4_1;
         HEAP32[$4_1 + 4 >> 2] = $2_1 | 1;
         HEAP32[$0_1 + $1_1 >> 2] = $2_1;
         HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
        }
        $0_1 = $0_1 + 8 | 0;
        break block;
       }
       HEAP32[$0_1 + 4 >> 2] = $4_1 + $7_1;
       $0_1 = HEAP32[265018];
       $1_1 = $0_1 + 15 & -8;
       $2_1 = $1_1 - 8 | 0;
       HEAP32[265018] = $2_1;
       $4_1 = $4_1 + HEAP32[265016] | 0;
       $1_1 = ($4_1 + ($0_1 - $1_1 | 0) | 0) + 8 | 0;
       HEAP32[265016] = $1_1;
       HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[($0_1 + $4_1 | 0) + 4 >> 2] = 40;
       HEAP32[265021] = 2097152;
       break block32;
      }
      HEAP32[265018] = $0_1;
      $1_1 = HEAP32[265016] + $5_1 | 0;
      HEAP32[265016] = $1_1;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      break block40;
     }
     HEAP32[265017] = $0_1;
     $1_1 = HEAP32[265015] + $5_1 | 0;
     HEAP32[265015] = $1_1;
     HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
     HEAP32[$0_1 + $1_1 >> 2] = $1_1;
    }
    $0_1 = $4_1 + 8 | 0;
    break block;
   }
   $0_1 = 0;
   $1_1 = HEAP32[265016];
   if ($1_1 >>> 0 <= $5_1 >>> 0) {
    break block
   }
   $1_1 = $1_1 - $5_1 | 0;
   HEAP32[265016] = $1_1;
   $0_1 = HEAP32[265018];
   $2_1 = $0_1 + $5_1 | 0;
   HEAP32[265018] = $2_1;
   HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
   HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
   $0_1 = $0_1 + 8 | 0;
  }
  global$0 = $9_1 + 16 | 0;
  return $0_1;
 }
 
 function $82($0_1) {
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
    if (($1_1 | 0) == HEAP32[265017]) {
     if ((HEAP32[$2_1 + 4 >> 2] & 3) != 3) {
      break block
     }
     HEAP32[265015] = $0_1;
     HEAP32[$2_1 + 4 >> 2] = HEAP32[$2_1 + 4 >> 2] & -2;
     HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
     HEAP32[$2_1 >> 2] = $0_1;
     return;
    }
    $83($1_1, $3_1);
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
           if (($2_1 | 0) == HEAP32[265018]) {
            break block2
           }
           if (($2_1 | 0) == HEAP32[265017]) {
            break block3
           }
           $4_1 = $2_1;
           $2_1 = $3_1 & -8;
           $83($4_1, $2_1);
           $0_1 = $0_1 + $2_1 | 0;
           HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
           HEAP32[$0_1 + $1_1 >> 2] = $0_1;
           if (HEAP32[265017] != ($1_1 | 0)) {
            break block4
           }
           HEAP32[265015] = $0_1;
           return;
          }
          HEAP32[$2_1 + 4 >> 2] = $3_1 & -2;
          HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
          HEAP32[$0_1 + $1_1 >> 2] = $0_1;
         }
         if ($0_1 >>> 0 < 256) {
          break block5
         }
         $85($1_1, $0_1);
         $0_1 = HEAP32[265023] - 1 | 0;
         HEAP32[265023] = $0_1;
         if ($0_1) {
          break block1
         }
         $0_1 = HEAP32[264945];
         if ($0_1) {
          break block6
         }
         $0_1 = 4095;
         break block7;
        }
        HEAP32[265018] = $1_1;
        $0_1 = HEAP32[265016] + $0_1 | 0;
        HEAP32[265016] = $0_1;
        HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
        if (HEAP32[265017] == ($1_1 | 0)) {
         HEAP32[265015] = 0;
         HEAP32[265017] = 0;
        }
        $2_1 = HEAP32[265021];
        if ($2_1 >>> 0 >= $0_1 >>> 0) {
         break block1
        }
        $0_1 = HEAP32[265018];
        if (!$0_1) {
         break block1
        }
        $3_1 = HEAP32[265016];
        if ($3_1 >>> 0 < 41) {
         break block8
        }
        $1_1 = 1059772;
        while (1) {
         $4_1 = HEAP32[$1_1 >> 2];
         if ($0_1 >>> 0 >= $4_1 >>> 0 & $0_1 >>> 0 < HEAP32[$1_1 + 4 >> 2] + $4_1 >>> 0) {
          break block8
         }
         $1_1 = HEAP32[$1_1 + 8 >> 2];
         continue;
        };
       }
       HEAP32[265017] = $1_1;
       $0_1 = HEAP32[265015] + $0_1 | 0;
       HEAP32[265015] = $0_1;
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
     HEAP32[265023] = $0_1;
     return;
    }
    $2_1 = HEAP32[265013];
    $3_1 = 1 << ($0_1 >>> 3);
    block9 : {
     if (!($2_1 & $3_1)) {
      HEAP32[265013] = $2_1 | $3_1;
      $0_1 = ($0_1 & 248) + 1059788 | 0;
      $2_1 = $0_1;
      break block9;
     }
     $0_1 = $0_1 & 248;
     $2_1 = $0_1 + 1059788 | 0;
     $0_1 = HEAP32[$0_1 + 1059796 >> 2];
    }
    HEAP32[$2_1 + 8 >> 2] = $1_1;
    HEAP32[$0_1 + 12 >> 2] = $1_1;
    HEAP32[$1_1 + 12 >> 2] = $2_1;
    HEAP32[$1_1 + 8 >> 2] = $0_1;
    return;
   }
   $0_1 = HEAP32[264945];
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
   HEAP32[265023] = $0_1;
   if ($2_1 >>> 0 >= $3_1 >>> 0) {
    break block1
   }
   HEAP32[265021] = -1;
  }
 }
 
 function $83($0_1, $1_1) {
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
       $1_1 = (HEAP32[$0_1 + 28 >> 2] << 2) + 1059644 | 0;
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
     (wasm2js_i32$0 = 1060052, wasm2js_i32$1 = HEAP32[265013] & __wasm_rotl_i32($1_1 >>> 3 | 0)), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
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
  (wasm2js_i32$0 = 1060056, wasm2js_i32$1 = HEAP32[265014] & __wasm_rotl_i32(HEAP32[$0_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
 }
 
 function $84($0_1, $1_1) {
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
     if (($0_1 | 0) == HEAP32[265017]) {
      if ((HEAP32[$2_1 + 4 >> 2] & 3) != 3) {
       break block
      }
      HEAP32[265015] = $1_1;
      HEAP32[$2_1 + 4 >> 2] = HEAP32[$2_1 + 4 >> 2] & -2;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      HEAP32[$2_1 >> 2] = $1_1;
      return;
     }
     $83($0_1, $3_1);
    }
    block2 : {
     $3_1 = HEAP32[$2_1 + 4 >> 2];
     block4 : {
      if (!($3_1 & 2)) {
       if (($2_1 | 0) == HEAP32[265018]) {
        break block2
       }
       if (($2_1 | 0) == HEAP32[265017]) {
        break block3
       }
       $4_1 = $2_1;
       $2_1 = $3_1 & -8;
       $83($4_1, $2_1);
       $1_1 = $1_1 + $2_1 | 0;
       HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[$0_1 + $1_1 >> 2] = $1_1;
       if (HEAP32[265017] != ($0_1 | 0)) {
        break block4
       }
       HEAP32[265015] = $1_1;
       return;
      }
      HEAP32[$2_1 + 4 >> 2] = $3_1 & -2;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      HEAP32[$0_1 + $1_1 >> 2] = $1_1;
     }
     if ($1_1 >>> 0 >= 256) {
      $85($0_1, $1_1);
      return;
     }
     $2_1 = HEAP32[265013];
     $3_1 = 1 << ($1_1 >>> 3);
     block5 : {
      if (!($2_1 & $3_1)) {
       HEAP32[265013] = $2_1 | $3_1;
       $1_1 = ($1_1 & 248) + 1059788 | 0;
       $2_1 = $1_1;
       break block5;
      }
      $1_1 = $1_1 & 248;
      $2_1 = $1_1 + 1059788 | 0;
      $1_1 = HEAP32[$1_1 + 1059796 >> 2];
     }
     HEAP32[$2_1 + 8 >> 2] = $0_1;
     HEAP32[$1_1 + 12 >> 2] = $0_1;
     HEAP32[$0_1 + 12 >> 2] = $2_1;
     HEAP32[$0_1 + 8 >> 2] = $1_1;
     return;
    }
    HEAP32[265018] = $0_1;
    $1_1 = HEAP32[265016] + $1_1 | 0;
    HEAP32[265016] = $1_1;
    HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
    if (HEAP32[265017] != ($0_1 | 0)) {
     break block1
    }
    HEAP32[265015] = 0;
    HEAP32[265017] = 0;
   }
   return;
  }
  HEAP32[265017] = $0_1;
  $1_1 = HEAP32[265015] + $1_1 | 0;
  HEAP32[265015] = $1_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
  HEAP32[$0_1 + $1_1 >> 2] = $1_1;
 }
 
 function $85($0_1, $1_1) {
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
  $3_1 = ($0_1 << 2) + 1059644 | 0;
  $4_1 = 1 << $0_1;
  if (!($4_1 & HEAP32[265014])) {
   HEAP32[$3_1 >> 2] = $2_1;
   HEAP32[$2_1 + 24 >> 2] = $3_1;
   HEAP32[$2_1 + 12 >> 2] = $2_1;
   HEAP32[$2_1 + 8 >> 2] = $2_1;
   HEAP32[265014] = $4_1 | HEAP32[265014];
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
 
 function $86() {
  var $0_1 = 0;
  $0_1 = global$0 - 16 | 0;
  global$0 = $0_1;
  HEAP32[$0_1 >> 2] = $0_1 + 15;
  HEAP32[$0_1 + 4 >> 2] = 11;
  $113(1048990, $0_1, 1050168);
  wasm2js_trap();
 }
 
 function $87($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0;
  $0_1 = global$0 - 16 | 0;
  global$0 = $0_1;
  $3_1 = FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1055644, 11) | 0;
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
     $3_1 = FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1056173, 2) | 0;
     break block;
    }
    $3_1 = FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1056100, 1) | 0;
   }
   $1_1 = $3_1;
   HEAP8[$2_1 + 4 | 0] = $1_1;
  }
  global$0 = $0_1 + 16 | 0;
  return $1_1 & 1;
 }
 
 function $88($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $1_1 = HEAP32[263863];
  HEAP32[$0_1 + 8 >> 2] = 0 | HEAP32[263862];
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $1_1 = HEAP32[263861];
  HEAP32[$0_1 >> 2] = HEAP32[263860];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
 }
 
 function $89($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $1_1 = HEAP32[263859];
  HEAP32[$0_1 + 8 >> 2] = 0 | HEAP32[263858];
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $1_1 = HEAP32[263857];
  HEAP32[$0_1 >> 2] = HEAP32[263856];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
 }
 
 function $90($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  if (HEAP32[$0_1 >> 2] != -1) {
   return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], HEAP32[$0_1 + 4 >> 2], HEAP32[$0_1 + 8 >> 2]) | 0
  }
  $0_1 = HEAP32[HEAP32[$0_1 + 12 >> 2] >> 2];
  return $115(HEAP32[$1_1 >> 2], HEAP32[$1_1 + 4 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $91($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP32[$0_1 + 4 >> 2] = 1055628;
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $92($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0;
  $2_1 = $0_1;
  $0_1 = HEAP32[$1_1 + 4 >> 2];
  HEAP32[$2_1 >> 2] = HEAP32[$1_1 >> 2];
  HEAP32[$2_1 + 4 >> 2] = $0_1;
 }
 
 function $93($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0;
  $2_1 = HEAP32[$1_1 + 4 >> 2];
  $3_1 = HEAP32[$1_1 >> 2];
  $1_1 = $79(8, 4);
  if (!$1_1) {
   $103(4, 8);
   wasm2js_trap();
  }
  HEAP32[$1_1 + 4 >> 2] = $2_1;
  HEAP32[$1_1 >> 2] = $3_1;
  HEAP32[$0_1 + 4 >> 2] = 1055628;
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $94($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $95($0_1, $1_1) {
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
 
 function $96($0_1, $1_1, $2_1) {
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
   $141(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1);
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
  return 0;
 }
 
 function $97($0_1, $1_1) {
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
   $115($2_1 + 20 | 0, 1055344, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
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
  HEAP32[$0_1 + 4 >> 2] = 1055656;
  HEAP32[$0_1 >> 2] = $1_1;
  global$0 = $2_1 + 32 | 0;
 }
 
 function $98($0_1, $1_1) {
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
   $115($2_1 + 16 | 0, 1055344, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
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
  $1_1 = $79(12, 4);
  if (!$1_1) {
   $103(4, 12);
   wasm2js_trap();
  }
  HEAP32[$1_1 + 8 >> 2] = HEAP32[$2_1 + 24 >> 2];
  $4_1 = HEAP32[$2_1 + 20 >> 2];
  HEAP32[$1_1 >> 2] = HEAP32[$2_1 + 16 >> 2];
  HEAP32[$1_1 + 4 >> 2] = $4_1;
  HEAP32[$0_1 + 4 >> 2] = 1055656;
  HEAP32[$0_1 >> 2] = $1_1;
  global$0 = $2_1 + 32 | 0;
 }
 
 function $99($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP32[$0_1 >> 2] = 0;
 }
 
 function $100($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $115($0_1, 1055344, $1_1, $2_1) | 0;
 }
 
 function $101($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $1_1 = $1_1 + $2_1 | 0;
  if ($1_1 >>> 0 < $2_1 >>> 0) {
   $102(0, 0);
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
       $2_1 = $75($5_1, $2_1, 1, $1_1);
       break block1;
      }
      if (!$1_1) {
       $2_1 = 1;
       break block2;
      }
      $2_1 = $79($1_1, 1);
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
   $102(HEAP32[$3_1 + 8 >> 2], HEAP32[$3_1 + 12 >> 2]);
   wasm2js_trap();
  }
  $1_1 = HEAP32[$3_1 + 8 >> 2];
  HEAP32[$0_1 >> 2] = $4_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $3_1 + 16 | 0;
 }
 
 function $102($0_1, $1_1) {
  if ($0_1) {
   $103($0_1, $1_1);
   wasm2js_trap();
  }
  $113(1055728, 35, 1055748);
  wasm2js_trap();
 }
 
 function $103($0_1, $1_1) {
  var $2_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 + 12 >> 2] = $1_1;
  HEAP32[$2_1 + 8 >> 2] = $0_1;
  $0_1 = $2_1 + 8 | 0;
  $1_1 = HEAP32[$0_1 >> 2];
  $2_1 = HEAP32[$0_1 + 4 >> 2];
  $0_1 = HEAP32[264906];
  FUNCTION_TABLE[($0_1 ? $0_1 : 10) | 0]($1_1, $2_1);
  wasm2js_trap();
 }
 
 function $104($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1055908, 5) | 0;
 }
 
 function $105($0_1, $1_1) {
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
   $101($0_1, $5_1, $3_1)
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
 
 function $106($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0;
  $3_1 = HEAP32[$0_1 + 8 >> 2];
  block1 : {
   block : {
    if (HEAP32[$0_1 >> 2] - $3_1 >>> 0 < $2_1 >>> 0) {
     $101($0_1, $3_1, $2_1);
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
   $141(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1);
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
  return 0;
 }
 
 function $107($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $115($0_1, 1055764, $1_1, $2_1) | 0;
 }
 
 function $108($0_1, $1_1, $2_1) {
  $113($0_1, $1_1 << 1 | 1, $2_1);
  wasm2js_trap();
 }
 
 function $109($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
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
        HEAP32[$5_1 + 4 >> 2] = 1056036;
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
       HEAP32[$5_1 + 28 >> 2] = 1056496;
       HEAP16[$5_1 + 24 >> 1] = 2;
       break block4;
      }
      HEAP16[$5_1 + 24 >> 1] = 2;
      HEAP32[$5_1 + 20 >> 2] = 1;
      HEAP32[$5_1 + 16 >> 2] = 1056496;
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
   $108(1056579, 33, 1056612);
   wasm2js_trap();
  }
  $108(1056628, 31, 1056660);
  wasm2js_trap();
 }
 
 function $110($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $4_1 = HEAPU16[$0_1 + 12 >> 1];
  block : {
   if (!$4_1) {
    $1_1 = $123(HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2], $1_1);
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
     $1_1 = $123(HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2], $3_1);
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
    if ($123($7_1, $6_1, $3_1)) {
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
 
 function $111($0_1, $1_1, $2_1) {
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
            $1_1 = HEAP32[$5_1 + 1056736 >> 2];
            $5_1 = HEAP32[$5_1 + 1056740 >> 2];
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
            $140($11_1, $1_1, $8_1, $4_1, $3_1);
            $140($15_1 + 16 | 0, $1_1, $8_1, $14_1, $7_1);
            $140($15_1, $1_1, $8_1, $17_1, $9_1);
            $1_1 = 0 - ($26_1 + HEAPU16[$13_1 + 1056744 >> 1] | 0) | 0;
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
            $5_1 = HEAPU16[$13_1 + 1056746 >> 1];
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
           $108(1058032, 28, 1058208);
           wasm2js_trap();
          }
          $108(1058224, 29, 1058256);
          wasm2js_trap();
         }
         $108(1058272, 28, 1058300);
         wasm2js_trap();
        }
        $108(1058516, 54, 1058572);
        wasm2js_trap();
       }
       $108(1058444, 55, 1058500);
       wasm2js_trap();
      }
      $108(1058332, 45, 1058380);
      wasm2js_trap();
     }
     $1_1 = $8_1 >>> 0 < 1e5;
     $22_1 = $1_1 ? 4 : 5;
     $18_1 = $1_1 ? 1e4 : 1e5;
     break block8;
    }
    $117($1_1, 81, 1058144);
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
             $132(1058396);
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
          $117(17, 17, 1058412);
          wasm2js_trap();
         }
         $117($1_1, 17, 1058428);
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
  HEAP32[$0_1 + 4 >> 2] = 1055932;
  HEAP32[$0_1 >> 2] = $1_1 + 8;
  HEAP32[$0_1 + 12 >> 2] = 1055932;
  HEAP32[$0_1 + 8 >> 2] = $1_1 + 12;
  HEAP32[$0_1 + 20 >> 2] = HEAP32[264806];
  HEAP32[$0_1 + 16 >> 2] = HEAP32[264803];
  HEAP32[$0_1 + 48 >> 2] = $0_1 + 8;
  HEAP32[$0_1 + 52 >> 2] = 32;
  HEAP32[$0_1 + 40 >> 2] = $0_1;
  HEAP32[$0_1 + 44 >> 2] = 32;
  HEAP32[$0_1 + 32 >> 2] = $0_1 + 16;
  HEAP32[$0_1 + 36 >> 2] = 34;
  $113(1048876, $0_1 + 32 | 0, 1056104);
  wasm2js_trap();
 }
 
 function $112($0_1, $1_1, $2_1) {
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
               $142($8_1 + 8 | 0, 0, 152);
               HEAP32[$8_1 + 164 >> 2] = $7_1;
               $1_1 = $13_1;
               HEAP32[$8_1 + 168 >> 2] = $1_1;
               HEAP32[$8_1 + 324 >> 2] = $1_1 ? 2 : 1;
               $142($8_1 + 172 | 0, 0, 152);
               HEAP32[$8_1 + 328 >> 2] = $12_1;
               $1_1 = $4_1;
               HEAP32[$8_1 + 332 >> 2] = $1_1;
               HEAP32[$8_1 + 488 >> 2] = $1_1 ? 2 : 1;
               $142($8_1 + 336 | 0, 0, 152);
               $142($8_1 + 496 | 0, 0, 156);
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
                 $119($8_1, $11_1);
                 $119($8_1 + 164 | 0, $11_1);
                 $119($8_1 + 328 | 0, $11_1);
                 break block4;
                }
                $119($8_1 + 492 | 0, 0 - $11_1 << 16 >> 16);
               }
               block5 : {
                if (($15_1 | 0) < 0) {
                 $1_1 = 0 - $15_1 & 65535;
                 $135($8_1, $1_1);
                 $135($8_1 + 164 | 0, $1_1);
                 $135($8_1 + 328 | 0, $1_1);
                 break block5;
                }
                $135($8_1 + 492 | 0, $3_1 & 32767);
               }
               $141($8_1 + 1148 | 0, $8_1, 164);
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
                     $116(0, $5_1, 40, 1056176);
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
               $141($3_1, $1_1, 164);
               $21_1 = $119($3_1, 1);
               $3_1 = $8_1 + 820 | 0;
               $141($3_1, $1_1, 164);
               $22_1 = $119($3_1, 2);
               $3_1 = $8_1 + 984 | 0;
               $141($3_1, $1_1, 164);
               block54 : {
                block44 : {
                 block43 : {
                  $23_1 = $119($3_1, 3);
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
                    $141($8_1 + 1148 | 0, $8_1, 164);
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
                 $119($8_1, 1);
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
                 $142($1_1 + 2 | 0, 48, $9_1);
                 break block54;
                }
                HEAP8[$2_1 | 0] = 49;
                if ($6_1) {
                 $142($2_1 + 1 | 0, 48, $6_1)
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
               $116(0, $12_1, 17, 1058844);
               wasm2js_trap();
              }
              $108(1058032, 28, 1058748);
              wasm2js_trap();
             }
             $108(1058224, 29, 1058764);
             wasm2js_trap();
            }
            $108(1058272, 28, 1058780);
            wasm2js_trap();
           }
           $108(1058516, 54, 1058876);
           wasm2js_trap();
          }
          $108(1058444, 55, 1058860);
          wasm2js_trap();
         }
         $117(17, 17, 1058812);
         wasm2js_trap();
        }
        $117($12_1, 17, 1058828);
        wasm2js_trap();
       }
       HEAP16[$0_1 + 8 >> 1] = $15_1;
       HEAP32[$0_1 + 4 >> 2] = $12_1;
       HEAP32[$0_1 >> 2] = $2_1;
       global$0 = $8_1 + 1312 | 0;
       return;
      }
      $116(0, $4_1, 40, 1056176);
      wasm2js_trap();
     }
     $117(40, 40, 1056176);
     wasm2js_trap();
    }
    $116(0, $1_1, 40, 1056176);
    wasm2js_trap();
   }
   $108(1056147, 26, 1056176);
   wasm2js_trap();
  }
  $116(0, $3_1, 40, 1056176);
  wasm2js_trap();
 }
 
 function $113($0_1, $1_1, $2_1) {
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
   $77($2_1, 1055368, HEAP32[$1_1 + 4 >> 2], HEAPU8[$0_1 + 8 | 0], HEAPU8[$0_1 + 9 | 0]);
   wasm2js_trap();
  }
  HEAP32[$0_1 >> 2] = -1;
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $2_1 = $0_1;
  $0_1 = HEAP32[$1_1 + 8 >> 2];
  $77($2_1, 1055396, HEAP32[$1_1 + 4 >> 2], HEAPU8[$0_1 + 8 | 0], HEAPU8[$0_1 + 9 | 0]);
  wasm2js_trap();
 }
 
 function $114($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return $124($1_1, HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $115($0_1, $1_1, $2_1, $3_1) {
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
 
 function $116($0_1, $1_1, $2_1, $3_1) {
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
    $113(1048581, $4_1 + 16 | 0, $3_1);
    wasm2js_trap();
   }
   HEAP32[$4_1 + 8 >> 2] = $0_1;
   HEAP32[$4_1 + 12 >> 2] = $2_1;
   HEAP32[$4_1 + 24 >> 2] = $4_1 + 12;
   HEAP32[$4_1 + 28 >> 2] = 35;
   HEAP32[$4_1 + 16 >> 2] = $4_1 + 8;
   HEAP32[$4_1 + 20 >> 2] = 35;
   $113(1048676, $4_1 + 16 | 0, $3_1);
   wasm2js_trap();
  }
  HEAP32[$4_1 + 8 >> 2] = $1_1;
  HEAP32[$4_1 + 12 >> 2] = $2_1;
  HEAP32[$4_1 + 24 >> 2] = $4_1 + 12;
  HEAP32[$4_1 + 28 >> 2] = 35;
  HEAP32[$4_1 + 16 >> 2] = $4_1 + 8;
  HEAP32[$4_1 + 20 >> 2] = 35;
  $113(1048733, $4_1 + 16 | 0, $3_1);
  wasm2js_trap();
 }
 
 function $117($0_1, $1_1, $2_1) {
  var $3_1 = 0;
  $3_1 = global$0 - 32 | 0;
  global$0 = $3_1;
  HEAP32[$3_1 + 12 >> 2] = $1_1;
  HEAP32[$3_1 + 8 >> 2] = $0_1;
  HEAP32[$3_1 + 24 >> 2] = $3_1 + 8;
  HEAP32[$3_1 + 28 >> 2] = 35;
  HEAP32[$3_1 + 16 >> 2] = $3_1 + 12;
  HEAP32[$3_1 + 20 >> 2] = 35;
  $113(1048621, $3_1 + 16 | 0, $2_1);
  wasm2js_trap();
 }
 
 function $118($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0;
  $9_1 = global$0 - 160 | 0;
  global$0 = $9_1;
  $142($9_1, 0, 160);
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
      $117($1_1, 40, 1056176);
      wasm2js_trap();
     }
     $117($1_1, 40, 1056176);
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
     $117($3_1, 40, 1056176);
     wasm2js_trap();
    }
    $117($3_1, 40, 1056176);
    wasm2js_trap();
   }
   $141($0_1, $9_1, 160);
   HEAP32[$0_1 + 160 >> 2] = $8_1;
   global$0 = $9_1 + 160 | 0;
   return;
  }
  $116(0, $5_1, 40, 1056176);
  wasm2js_trap();
 }
 
 function $119($0_1, $1_1) {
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
        $142($0_1, 0, $1_1);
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
       $117($1_1, 40, 1056176);
       wasm2js_trap();
      }
      $117($3_1, 40, 1056176);
      wasm2js_trap();
     }
     $117($6_1, 40, 1056176);
     wasm2js_trap();
    }
    $108(1056192, 29, 1056176);
    wasm2js_trap();
   }
   $117($2_1, 40, 1056176);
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
 
 function $120($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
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
     $6_1 = $121($2_1, $3_1);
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
      if ($122($12_1, $13_1, $11_1, $2_1, $3_1)) {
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
     if ($122($0_1, $8_1, $11_1, $2_1, $3_1)) {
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
   if ($122($1_1, $0_1, $11_1, $2_1, $3_1)) {
    break block6
   }
   $7_1 = FUNCTION_TABLE[HEAP32[$0_1 + 12 >> 2]]($1_1, $4_1, $5_1) | 0;
  }
  return $7_1;
 }
 
 function $121($0_1, $1_1) {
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
 
 function $122($0_1, $1_1, $2_1, $3_1, $4_1) {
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
 
 function $123($0_1, $1_1, $2_1) {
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
             if (FUNCTION_TABLE[$3_1 | 0]($0_1, 1056221, 64) | 0) {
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
      if (FUNCTION_TABLE[HEAP32[$1_1 + 12 >> 2]]($0_1, 1056221, $2_1) | 0) {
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
 
 function $124($0_1, $1_1, $2_1) {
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
         $4_1 = $121($1_1, $2_1);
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
 
 function $125($0_1, $1_1) {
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
    $7_1 = HEAPU8[$7_1 + 1056296 | 0] | HEAPU8[$7_1 + 1056297 | 0] << 8;
    HEAP8[$4_1 | 0] = $7_1;
    HEAP8[$4_1 + 1 | 0] = $7_1 >>> 8;
    $2_1 = $2_1 - 2 | 0;
    $4_1 = ($9_1 - Math_imul($10_1, 100) & 65535) << 1;
    $4_1 = HEAPU8[$4_1 + 1056296 | 0] | HEAPU8[$4_1 + 1056297 | 0] << 8;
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
   $2_1 = HEAPU8[$2_1 + 1056296 | 0] | HEAPU8[$2_1 + 1056297 | 0] << 8;
   HEAP8[$6_1 | 0] = $2_1;
   HEAP8[$6_1 + 1 | 0] = $2_1 >>> 8;
  }
  if (!($0_1 ? 0 : $8_1)) {
   $3_1 = $3_1 - 1 | 0;
   HEAP8[$3_1 + ($5_1 + 6 | 0) | 0] = HEAPU8[($0_1 << 1) + 1056297 | 0];
  }
  $0_1 = $120($1_1, 1, 1, 0, ($5_1 + 6 | 0) + $3_1 | 0, 10 - $3_1 | 0);
  global$0 = $5_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $126($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  HEAP32[$1_1 >> 2] = $1_1 + 15;
  HEAP32[$1_1 + 4 >> 2] = 36;
  $113(1049069, $1_1, $0_1);
  wasm2js_trap();
 }
 
 function $127($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return $124($1_1, 1059186, 24) | 0;
 }
 
 function $128($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  HEAP32[$1_1 >> 2] = $1_1 + 15;
  HEAP32[$1_1 + 4 >> 2] = 37;
  $113(1049069, $1_1, $0_1);
  wasm2js_trap();
 }
 
 function $129($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return $124($1_1, 1059154, 32) | 0;
 }
 
 function $130($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$0_1 + 4 >> 2] + 12 >> 2]](HEAP32[$0_1 >> 2], $1_1) | 0;
 }
 
 function $131($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return $115(HEAP32[$1_1 >> 2], HEAP32[$1_1 + 4 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $132($0_1) {
  $113(1056497, 51, $0_1);
  wasm2js_trap();
 }
 
 function $133($0_1) {
  $113(1056522, 115, $0_1);
  wasm2js_trap();
 }
 
 function $134($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1, $9_1, $10_1, $11_1) {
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
          $142($7_1 + 1 | 0, 48, $5_1);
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
         $142($1_1 + 1 | 0, 48, $6_1);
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
       $116(0, $3_1, $2_1, 1059088);
       wasm2js_trap();
      }
      if ($2_1 >>> 0 >= $3_1 >>> 0) {
       break block7
      }
      $116(0, $3_1, $2_1, 1059120);
      wasm2js_trap();
     }
     HEAP32[$0_1 >> 2] = 0;
     return;
    }
    $116(0, $3_1, $2_1, 1059104);
    wasm2js_trap();
   }
   HEAP16[$0_1 + 8 >> 1] = $4_1;
   HEAP32[$0_1 + 4 >> 2] = $3_1;
   HEAP32[$0_1 >> 2] = $1_1;
   return;
  }
  HEAP32[$0_1 >> 2] = 0;
 }
 
 function $135($0_1, $1_1) {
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
      $9_1 = HEAP32[($2_1 << 2) + 1058892 >> 2] >>> $2_1 | 0;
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
     $1_1 = HEAP32[($1_1 << 2) + 1058892 >> 2];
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
      $118($0_1, 1058932, 2)
     }
     if ($1_1 & 32) {
      $118($0_1, 1058940, 3)
     }
     if ($1_1 & 64) {
      $118($0_1, 1058952, 5)
     }
     if ($1_1 & 128) {
      $118($0_1, 1058972, 10)
     }
     if ($1_1 & 256) {
      $118($0_1, 1059012, 19)
     }
     $119($0_1, $1_1);
     return;
    }
    break block3;
   }
   $116(0, $7_1, 40, 1056176);
   wasm2js_trap();
  }
  $117(40, 40, 1056176);
  wasm2js_trap();
 }
 
 function $136($0_1, $1_1) {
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
   $2_1 = HEAPU8[$2_1 + 1056296 | 0] | HEAPU8[$2_1 + 1056297 | 0] << 8;
   HEAP8[$3_1 + 14 | 0] = $2_1;
   HEAP8[$3_1 + 15 | 0] = $2_1 >>> 8;
   $2_1 = 1;
  }
  if (!($4_1 ? 0 : $0_1)) {
   $2_1 = $2_1 - 1 | 0;
   HEAP8[$2_1 + ($3_1 + 13 | 0) | 0] = HEAPU8[($4_1 << 1) + 1056297 | 0];
  }
  $0_1 = $120($1_1, 1, 1, 0, ($3_1 + 13 | 0) + $2_1 | 0, 3 - $2_1 | 0);
  global$0 = $3_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $137($0_1, $1_1) {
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
    $3_1 = HEAPU8[$3_1 + 1056296 | 0] | HEAPU8[$3_1 + 1056297 | 0] << 8;
    HEAP8[$8_1 | 0] = $3_1;
    HEAP8[$8_1 + 1 | 0] = $3_1 >>> 8;
    $8_1 = $11_1 - 2 | 0;
    $3_1 = ($12_1 - Math_imul($13_1, 100) & 65535) << 1;
    $3_1 = HEAPU8[$3_1 + 1056296 | 0] | HEAPU8[$3_1 + 1056297 | 0] << 8;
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
   $2_1 = HEAPU8[$2_1 + 1056296 | 0] | HEAPU8[$2_1 + 1056297 | 0] << 8;
   HEAP8[$6_1 | 0] = $2_1;
   HEAP8[$6_1 + 1 | 0] = $2_1 >>> 8;
   $5_1 = 0;
  }
  if (!(!($0_1 | $5_1) & ($9_1 | $10_1) != 0)) {
   $4_1 = $4_1 - 1 | 0;
   HEAP8[$4_1 + ($7_1 + 12 | 0) | 0] = HEAPU8[($0_1 << 1) + 1056297 | 0];
  }
  $0_1 = $9_1;
  if (($0_1 | 0) > 0) {
   $0_1 = 1
  } else {
   $0_1 = ($0_1 | 0) >= 0
  }
  $0_1 = $120($1_1, $0_1, 1, 0, ($7_1 + 12 | 0) + $4_1 | 0, 20 - $4_1 | 0);
  global$0 = $7_1 + 32 | 0;
  return $0_1 | 0;
 }
 
 function $138($0_1, $1_1) {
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
       $4_1 = HEAPU8[$4_1 + 1056296 | 0] | HEAPU8[$4_1 + 1056297 | 0] << 8;
       HEAP8[$8_1 | 0] = $4_1;
       HEAP8[$8_1 + 1 | 0] = $4_1 >>> 8;
       $8_1 = $10_1 - 2 | 0;
       $4_1 = ($12_1 - Math_imul($13_1, 100) & 65535) << 1;
       $4_1 = HEAPU8[$4_1 + 1056296 | 0] | HEAPU8[$4_1 + 1056297 | 0] << 8;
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
      $2_1 = HEAPU8[$2_1 + 1056296 | 0] | HEAPU8[$2_1 + 1056297 | 0] << 8;
      HEAP8[$5_1 | 0] = $2_1;
      HEAP8[$5_1 + 1 | 0] = $2_1 >>> 8;
      $2_1 = 0;
     }
     if (!(!($2_1 | $3_1) & ($9_1 | $14_1) != 0)) {
      $0_1 = $0_1 - 1 | 0;
      HEAP8[$0_1 + ($7_1 + 12 | 0) | 0] = HEAPU8[($3_1 << 1) + 1056297 | 0];
     }
     $0_1 = $120($1_1, 1, 1, 0, ($7_1 + 12 | 0) + $0_1 | 0, 20 - $0_1 | 0);
     global$0 = $7_1 + 32 | 0;
     break block1;
    }
    $3_1 = HEAP32[$2_1 >> 2];
    $2_1 = HEAP32[$2_1 + 4 >> 2];
    $0_1 = 0;
    while (1) {
     HEAP8[($0_1 + $6_1 | 0) + 15 | 0] = HEAPU8[($3_1 & 15) + 1055913 | 0];
     $0_1 = $0_1 - 1 | 0;
     $5_1 = $2_1;
     $2_1 = $2_1 >>> 4 | 0;
     $3_1 = ($5_1 & 15) << 28 | $3_1 >>> 4;
     if ($2_1 | $3_1) {
      continue
     }
     break;
    };
    $0_1 = $120($1_1, 1, 1059136, 2, ($0_1 + $6_1 | 0) + 16 | 0, 0 - $0_1 | 0);
    break block1;
   }
   $3_1 = HEAP32[$2_1 >> 2];
   $2_1 = HEAP32[$2_1 + 4 >> 2];
   $0_1 = 0;
   while (1) {
    HEAP8[($0_1 + $6_1 | 0) + 15 | 0] = HEAPU8[($3_1 & 15) + 1059138 | 0];
    $0_1 = $0_1 - 1 | 0;
    $5_1 = $2_1;
    $2_1 = $2_1 >>> 4 | 0;
    $3_1 = ($5_1 & 15) << 28 | $3_1 >>> 4;
    if ($2_1 | $3_1) {
     continue
    }
    break;
   };
   $0_1 = $120($1_1, 1, 1059136, 2, ($0_1 + $6_1 | 0) + 16 | 0, 0 - $0_1 | 0);
  }
  global$0 = $6_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $139($0_1, $1_1) {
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
           $111($0_1 + 32 | 0, $0_1 + 96 | 0, $0_1 + 15 | 0);
           $3_1 = ($2_1 | 0) < 0;
           $11_1 = $3_1 ? 1056027 : 1;
           $3_1 = $3_1 ? 1056027 : 1056028;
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
          $7_1 = $4_1 ? ($5_1 ? 1056027 : 1056028) : $5_1 ? 1056027 : 1;
          $4_1 = $4_1 | $2_1 >>> 31;
          if (($3_1 | 0) != 2) {
           break block9
          }
          HEAP16[$0_1 + 32 >> 1] = 2;
          break block10;
         }
         $112($0_1 + 80 | 0, $0_1 + 96 | 0, $0_1 + 15 | 0);
        }
        $7_1 = $4_1 ? $3_1 : $11_1;
        $4_1 = $2_1 | $4_1;
        $109($0_1, HEAP32[$0_1 + 80 >> 2], HEAP32[$0_1 + 84 >> 2], HEAPU16[$0_1 + 88 >> 1], 1, $0_1 + 32 | 0);
        $9_1 = HEAP32[$0_1 + 4 >> 2];
        $3_1 = HEAP32[$0_1 >> 2];
        break block11;
       }
       HEAP32[$0_1 + 40 >> 2] = 3;
       HEAP32[$0_1 + 36 >> 2] = 1056029;
       HEAP16[$0_1 + 32 >> 1] = 2;
       $7_1 = 1;
       $4_1 = 0;
       $9_1 = 1;
       $3_1 = $0_1 + 32 | 0;
       break block11;
      }
      HEAP32[$0_1 + 40 >> 2] = 3;
      HEAP32[$0_1 + 36 >> 2] = 1056032;
      HEAP16[$0_1 + 32 >> 1] = 2;
      $3_1 = $0_1 + 32 | 0;
      break block11;
     }
     HEAP32[$0_1 + 48 >> 2] = 1;
     HEAP16[$0_1 + 44 >> 1] = 0;
     $9_1 = 2;
     HEAP32[$0_1 + 40 >> 2] = 2;
     HEAP32[$0_1 + 36 >> 2] = 1056036;
     $3_1 = $0_1 + 32 | 0;
    }
    HEAP32[$0_1 + 92 >> 2] = $9_1;
    HEAP32[$0_1 + 88 >> 2] = $3_1;
    HEAP32[$0_1 + 84 >> 2] = $4_1;
    HEAP32[$0_1 + 80 >> 2] = $7_1;
    $1_1 = $110($1_1, $0_1 + 80 | 0);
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
            $111($0_1 + 96 | 0, $0_1 + 112 | 0, $0_1 + 7 | 0);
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
           $3_1 = $6_1 ? ($3_1 ? 1056027 : 1056028) : $3_1 ? 1056027 : 1;
           $4_1 = $6_1 | $2_1 >>> 31;
           if (($5_1 | 0) == 2) {
            break block20
           }
           HEAP32[$0_1 + 32 >> 2] = 3;
           HEAP32[$0_1 + 28 >> 2] = 1056032;
           HEAP16[$0_1 + 24 >> 1] = 2;
           break block21;
          }
          $112($0_1 + 144 | 0, $0_1 + 112 | 0, $0_1 + 7 | 0);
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
         $4_1 = $11_1 ? 1056027 : 1;
         $11_1 = $11_1 ? 1056027 : 1056028;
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
         HEAP32[$0_1 + 40 >> 2] = 1056496;
         HEAP16[$0_1 + 36 >> 1] = 2;
         HEAP32[$0_1 + 44 >> 2] = 1;
         HEAP32[$0_1 + 52 >> 2] = $3_1 + 1;
         $9_1 = 5;
         break block24;
        }
        HEAP32[$0_1 + 32 >> 2] = 3;
        HEAP32[$0_1 + 28 >> 2] = 1056029;
        HEAP16[$0_1 + 24 >> 1] = 2;
        $3_1 = 1;
        $4_1 = 0;
        $9_1 = 1;
        break block21;
       }
       HEAP32[$0_1 + 32 >> 2] = 3;
       HEAP16[$0_1 + 24 >> 1] = 2;
       HEAP32[$0_1 + 28 >> 2] = 1056038;
       break block21;
      }
      $108(1056579, 33, 1056692);
      wasm2js_trap();
     }
     $108(1056628, 31, 1056708);
     wasm2js_trap();
    }
    $3_1 = $6_1 ? $11_1 : $4_1;
    $4_1 = $6_1 | $10_1;
    HEAP16[$7_1 + 12 >> 1] = 1;
    HEAP16[$7_1 >> 1] = 2;
    $5_1 = ($2_1 | 0) <= 0;
    HEAP32[$7_1 + 8 >> 2] = $5_1 ? 2 : 1;
    HEAP32[$7_1 + 4 >> 2] = $5_1 ? 1056726 : 1056724;
    $5_1 = $2_1 - 1 | 0;
    $2_1 = $5_1 >> 31;
    HEAP16[$7_1 + 14 >> 1] = ($2_1 ^ $5_1) - $2_1;
   }
   HEAP32[$0_1 + 108 >> 2] = $9_1;
   HEAP32[$0_1 + 100 >> 2] = $4_1;
   HEAP32[$0_1 + 96 >> 2] = $3_1;
   HEAP32[$0_1 + 104 >> 2] = $0_1 + 24;
   $1_1 = $110($1_1, $0_1 + 96 | 0);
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
     $108(1056044, 37, 1056084);
     wasm2js_trap();
    }
    block32 : {
     block31 : {
      $3_1 = $0_1 - 2 & 255;
      if ($3_1) {
       $0_1 = 1;
       $1_1 = ($2_1 | 0) < 0;
       $1_1 = $26_1 ? ($1_1 ? 1056027 : 1056028) : $1_1 ? 1056027 : 1;
       $9_1 = $2_1 >>> 31 | $26_1;
       if (($3_1 | 0) != 2) {
        break block31
       }
       HEAP16[$10_1 + 1040 >> 1] = 2;
       if ($24_1) {
        break block32
       }
       HEAP32[$10_1 + 1048 >> 2] = 1;
       HEAP32[$10_1 + 1044 >> 2] = 1056035;
       $3_1 = $10_1 + 1040 | 0;
       break block33;
      }
      HEAP32[$10_1 + 1048 >> 2] = 3;
      HEAP32[$10_1 + 1044 >> 2] = 1056029;
      HEAP16[$10_1 + 1040 >> 1] = 2;
      $1_1 = 1;
      $9_1 = 0;
      $0_1 = 1;
      $3_1 = $10_1 + 1040 | 0;
      break block33;
     }
     HEAP32[$10_1 + 1048 >> 2] = 3;
     HEAP32[$10_1 + 1044 >> 2] = 1056032;
     HEAP16[$10_1 + 1040 >> 1] = 2;
     $3_1 = $10_1 + 1040 | 0;
     break block33;
    }
    HEAP32[$10_1 + 1056 >> 2] = $24_1;
    HEAP16[$10_1 + 1052 >> 1] = 0;
    $0_1 = 2;
    HEAP32[$10_1 + 1048 >> 2] = 2;
    HEAP32[$10_1 + 1044 >> 2] = 1056036;
    $3_1 = $10_1 + 1040 | 0;
    break block33;
   }
   $1_1 = ($2_1 | 0) < 0;
   $35_1 = $1_1 ? 1056027 : 1;
   $36_1 = $1_1 ? 1056027 : 1056028;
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
           $6_1 = HEAP32[$3_1 + 1056736 >> 2];
           $9_1 = HEAP32[$3_1 + 1056740 >> 2];
           $11_1 = $0_1;
           $3_1 = $2_1 & 31;
           if (($2_1 & 63) >>> 0 >= 32) {
            $1_1 = $0_1 << $3_1;
            $0_1 = 0;
           } else {
            $1_1 = (1 << $3_1) - 1 & $11_1 >>> 32 - $3_1 | $1_1 << $3_1;
            $0_1 = $11_1 << $3_1;
           }
           $140($21_1, $6_1, $9_1, $0_1, $1_1);
           $2_1 = HEAP32[$21_1 + 4 >> 2] >>> 31 | 0;
           $3_1 = $2_1 + HEAP32[$21_1 + 8 >> 2] | 0;
           $1_1 = HEAP32[$21_1 + 12 >> 2];
           $1_1 = $2_1 >>> 0 > $3_1 >>> 0 ? $1_1 + 1 | 0 : $1_1;
           $11_1 = $1_1;
           $6_1 = $3_1;
           $15_1 = -64 - ($4_1 + HEAPU16[$5_1 + 1056744 >> 1] | 0) | 0;
           $0_1 = $15_1 & 31;
           if (($15_1 & 63) >>> 0 >= 32) {
            $0_1 = $1_1 >>> $0_1 | 0
           } else {
            $0_1 = ((1 << $0_1) - 1 & $1_1) << 32 - $0_1 | $3_1 >>> $0_1
           }
           $18_1 = HEAPU16[$5_1 + 1056746 >> 1];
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
            if (HEAPU32[($12_1 << 2) + 1058888 >> 2] > $0_1 >>> 0) {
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
          $108(1058032, 28, 1058060);
          wasm2js_trap();
         }
         $108(1058076, 36, 1058112);
         wasm2js_trap();
        }
        $108(1056579, 33, 1058128);
        wasm2js_trap();
       }
       $117($3_1, 81, 1058144);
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
          $132(1058160);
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
         $134($8_1, $17_1, $12_1, 0, $18_1, $14_1, $3_1, $5_1, $0_1, $1_1, $19_1, $9_1);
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
        $134($8_1, $17_1, $12_1, $15_1, $18_1, $14_1, $3_1, $5_1, $19_1, $9_1, $11_1, $0_1);
        break block43;
       }
       $117($12_1, $12_1, 1058176);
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
      $134($8_1, $17_1, $12_1, $15_1, $18_1, $14_1, $11_1, $1_1, $0_1, $6_1, $19_1, $9_1);
      break block43;
     }
     $117($1_1, $12_1, 1058192);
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
                    $142($8_1 + 20 | 0, 0, 152);
                    $142($8_1 + 180 | 0, 0, 156);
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
                      $119($8_1 + 12 | 0, $2_1);
                      break block50;
                     }
                     $119($8_1 + 176 | 0, 0 - $2_1 << 16 >> 16);
                    }
                    block51 : {
                     if (($17_1 | 0) < 0) {
                      $135($8_1 + 12 | 0, 0 - $17_1 & 65535);
                      break block51;
                     }
                     $135($8_1 + 176 | 0, $1_1 & 32767);
                    }
                    $141($8_1 + 668 | 0, $8_1 + 176 | 0, 164);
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
                    $3_1 = HEAP32[($7_1 << 2) + 1058892 >> 2] << 1;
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
                    $141($1_1, $0_1, 164);
                    $25_1 = $119($1_1, 1);
                    $1_1 = $8_1 + 504 | 0;
                    $141($1_1, $0_1, 164);
                    $20_1 = $119($1_1, 2);
                    $1_1 = $8_1 + 668 | 0;
                    $141($1_1, $0_1, 164);
                    $38_1 = $8_1 + 172 | 0;
                    $39_1 = $8_1 + 336 | 0;
                    $40_1 = $8_1 + 500 | 0;
                    $41_1 = $8_1 + 664 | 0;
                    $30_1 = $119($1_1, 3);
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
                     $117($12_1, $12_1, 1058684);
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
                     $142($3_1 + $15_1 | 0, 48, $0_1);
                    }
                    HEAP16[$19_1 + 8 >> 1] = $17_1;
                    HEAP32[$19_1 + 4 >> 2] = $16_1;
                    break block92;
                   }
                   $108(1058032, 28, 1058588);
                   wasm2js_trap();
                  }
                  $108(1058224, 29, 1058604);
                  wasm2js_trap();
                 }
                 $108(1058272, 28, 1058620);
                 wasm2js_trap();
                }
                $108(1058516, 54, 1058732);
                wasm2js_trap();
               }
               $108(1058444, 55, 1058716);
               wasm2js_trap();
              }
              $108(1056120, 27, 1056176);
              wasm2js_trap();
             }
             $116($3_1, $16_1, $12_1, 1058700);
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
                  $142($1_1 + 1 | 0, 48, $3_1);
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
                  $142($15_1 + 1 | 0, 48, $1_1);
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
                $117($1_1, $12_1, 1058636);
                wasm2js_trap();
               }
               $116(0, $0_1, $12_1, 1058652);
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
            $116(0, $0_1, $12_1, 1058668);
            wasm2js_trap();
           }
           HEAP32[$19_1 >> 2] = $15_1;
           global$0 = $8_1 + 832 | 0;
           break block105;
          }
          $116(0, $2_1, 40, 1056176);
          wasm2js_trap();
         }
         $116(0, $0_1, 40, 1056176);
         wasm2js_trap();
        }
        $117(40, 40, 1056176);
        wasm2js_trap();
       }
       $116(0, $9_1, 40, 1056176);
       wasm2js_trap();
      }
      $116(0, $1_1, 40, 1056176);
      wasm2js_trap();
     }
     $108(1056147, 26, 1056176);
     wasm2js_trap();
    }
   }
   $1_1 = $26_1 ? $36_1 : $35_1;
   $9_1 = $26_1 | $37_1;
   $0_1 = HEAP16[$10_1 + 1096 >> 1];
   if (($0_1 | 0) > ($18_1 | 0)) {
    $109($10_1 + 8 | 0, HEAP32[$10_1 + 1088 >> 2], HEAP32[$10_1 + 1092 >> 2], $0_1, $24_1, $10_1 + 1040 | 0);
    $0_1 = HEAP32[$10_1 + 12 >> 2];
    $3_1 = HEAP32[$10_1 + 8 >> 2];
    break block33;
   }
   $0_1 = 2;
   HEAP16[$10_1 + 1040 >> 1] = 2;
   if (!$24_1) {
    $0_1 = 1;
    HEAP32[$10_1 + 1048 >> 2] = 1;
    HEAP32[$10_1 + 1044 >> 2] = 1056035;
    $3_1 = $10_1 + 1040 | 0;
    break block33;
   }
   HEAP32[$10_1 + 1056 >> 2] = $24_1;
   HEAP16[$10_1 + 1052 >> 1] = 0;
   HEAP32[$10_1 + 1048 >> 2] = 2;
   HEAP32[$10_1 + 1044 >> 2] = 1056036;
   $3_1 = $10_1 + 1040 | 0;
  }
  HEAP32[$10_1 + 1100 >> 2] = $0_1;
  HEAP32[$10_1 + 1096 >> 2] = $3_1;
  HEAP32[$10_1 + 1092 >> 2] = $9_1;
  HEAP32[$10_1 + 1088 >> 2] = $1_1;
  $0_1 = $110($34_1, $10_1 + 1088 | 0);
  global$0 = $10_1 + 1136 | 0;
  return $0_1 | 0;
 }
 
 function $140($0_1, $1_1, $2_1, $3_1, $4_1) {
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
 
 function $141($0_1, $1_1, $2_1) {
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
 
 function $142($0_1, $1_1, $2_1) {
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
 var FUNCTION_TABLE = [null, $136, $2, $139, $137, $63, $6, $62, $61, $64, $78, $87, $6, $96, $95, $100, $94, $93, $91, $92, $6, $90, $98, $97, $99, $89, $88, $6, $106, $105, $107, $104, $130, $131, $114, $125, $127, $129, $138];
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
  "ce_create": $65, 
  "ce_destroy": $66, 
  "ce_out_ptr": $67, 
  "ce_set_boss": $68, 
  "ce_set_dummy": $69, 
  "ce_set_hp": $70, 
  "ce_set_wild": $71, 
  "ce_snapshot": $72, 
  "ce_step": $73, 
  "ce_version": $74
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
