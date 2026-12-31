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
  base64DecodeToExistingUint8Array(bufferView, 1048576, "wAFfwAFfwADAAS7AABZzbGljZSBpbmRleCBzdGFydHMgYXQgwA0gYnV0IGVuZHMgYXQgwAAgaW5kZXggb3V0IG9mIGJvdW5kczogdGhlIGxlbiBpcyDAEiBidXQgdGhlIGluZGV4IGlzIMAAEnJhbmdlIHN0YXJ0IGluZGV4IMAiIG91dCBvZiByYW5nZSBmb3Igc2xpY2Ugb2YgbGVuZ3RoIMAAEHJhbmdlIGVuZCBpbmRleCDAIiBvdXQgb2YgcmFuZ2UgZm9yIHNsaWNlIG9mIGxlbmd0aCDAAAZST1VORCDAABFtaW4gPiBtYXguIG1pbiA9IMAILCBtYXggPSDAACRtaW4gPiBtYXgsIG9yIGVpdGhlciB3YXMgTmFOLiBtaW4gPSDACCwgbWF4ID0gwAAQYXNzZXJ0aW9uIGBsZWZ0IMAXIHJpZ2h0YCBmYWlsZWQKICBsZWZ0OiDACQogcmlnaHQ6IMAAEGFzc2VydGlvbiBgbGVmdCDAECByaWdodGAgZmFpbGVkOiDACQogIGxlZnQ6IMAJCiByaWdodDogwABIY2Fubm90IGFjY2VzcyBhIFRocmVhZCBMb2NhbCBTdG9yYWdlIHZhbHVlIGR1cmluZyBvciBhZnRlciBkZXN0cnVjdGlvbjogwADAAjogwAAvcnVzdGMvMmQ4MTQ0Yjc4ODA1OTdiNmU2ZDNkZmQ2M2E5YTllZmFlM2Y1MzNkMy9saWJyYXJ5L2NvcmUvc3JjL251bS9pbXAvZmx0MmRlYy9zdHJhdGVneS9ncmlzdS5ycwBzcmMvZ2lhbnQucnMAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9hbGxvYy9zcmMvZm10LnJzAC9ydXN0Yy8yZDgxNDRiNzg4MDU5N2I2ZTZkM2RmZDYzYTlhOWVmYWUzZjUzM2QzL2xpYnJhcnkvY29yZS9zcmMvbnVtL2ltcC9kaXlfZmxvYXQucnMAc3JjL21vdmVzLnJzAC9ydXN0Yy8yZDgxNDRiNzg4MDU5N2I2ZTZkM2RmZDYzYTlhOWVmYWUzZjUzM2QzL2xpYnJhcnkvc3RkL3NyYy9zeXMvdGhyZWFkX2xvY2FsL25vX3RocmVhZHMucnMAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9zdGQvc3JjL3N5cy9zeW5jL3J3bG9jay9ub190aHJlYWRzLnJzAHNyYy9haXIucnMAc3JjL2Z1c2lvbi5ycwAvcnVzdGMvMmQ4MTQ0Yjc4ODA1OTdiNmU2ZDNkZmQ2M2E5YTllZmFlM2Y1MzNkMy9saWJyYXJ5L2NvcmUvc3JjL251bS9pbXAvZmx0MmRlYy9zdHJhdGVneS9kcmFnb24ucnMAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9jb3JlL3NyYy9udW0vaW1wL2JpZ251bS5ycwBzcmMvc2ltLnJzAC9ydXN0Yy8yZDgxNDRiNzg4MDU5N2I2ZTZkM2RmZDYzYTlhOWVmYWUzZjUzM2QzL2xpYnJhcnkvc3RkL3NyYy90aHJlYWQvbG9jYWwucnMAc3JjL2FpLnJzAHNyYy9pbnZlcnNlLnJzAC9ydXN0Yy8yZDgxNDRiNzg4MDU5N2I2ZTZkM2RmZDYzYTlhOWVmYWUzZjUzM2QzL2xpYnJhcnkvYWxsb2Mvc3JjL3Jhd192ZWMvbW9kLnJzAC9ydXN0Yy8yZDgxNDRiNzg4MDU5N2I2ZTZkM2RmZDYzYTlhOWVmYWUzZjUzM2QzL2xpYnJhcnkvY29yZS9zcmMvbnVtL2ltcC9mbHQyZGVjL21vZC5ycwAvcnVzdC9kZXBzL2RsbWFsbG9jLTAuMi4xMy9zcmMvZGxtYWxsb2MucnMAc3JjL2xpYi5ycwBzcmMvdWx0cmEucnMAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9jb3JlL3NyYy9udW0vZjMyLnJzAKsEEABPAAAArAEAABkAAABBdHRlbXB0ZWQgdG8gaW5pdGlhbGl6ZSB0aHJlYWQtbG9jYWwgd2hpbGUgaXQgaXMgYmVpbmcgZHJvcHBlZAAAEwMQAF4AAABrAAAADQAAAHt9AADoBRAACgAAAF8AAAAZAAAA6AUQAAoAAAA3AAAAGAAAAOgFEAAKAAAAvgAAABkAAADoBRAACgAAAM0AAAAZAAAA6AUQAAoAAABsAAAAFQAAAOgFEAAKAAAAoAAAABkAAADoBRAACgAAAH8AAAAZAAAA6AUQAAoAAACvAAAAGQAAAOgFEAAKAAAATQAAABkAAADoBRAACgAAAJEAAAAZAAAA6AUQAAoAAACTAAAALwAAAOgFEAAKAAAALgAAABkAAACgBBAACgAAAL4FAABAAAAABgAAAAAGEABLAAAAHQYAAAkAAAAKAAAAGgAAACwAAAA6AAAARgAAAE4AAABVAAAAWgAAAF4AAAD7BBAACQAAAIwAAAAYAAAAFgATABAADgAMAAoACQAIAAcAAAD7BBAACQAAALIAAABfAAAAFgAAACAAAAAsAAAANgAAAD4AAABGAAAATAAAAFIAAABWAAAAAAAAAAEAAAACAAAAAwAAAAUAAAAHAAAACQAAAAsAAAANAAAA+wQQAAkAAADTAAAAGAAAAAUAAAAOAAAAGgAAACYAAAAyAAAAPAAAAEQAAABMAAAAUgAAAPsEEAAJAAAA7QAAABQAAAAMAAAAGAAAACgAAAA2AAAAQgAAAEwAAABUAAAAWgAAAF4AAAD7BBAACQAAAAYBAAAUAAAA+wQQAAkAAAB/AAAAOAAAACIAAAAaAAAAEwAAAA8AAAAMAAAACQAAAAcAAAAGAAAABQAAAPsEEAAJAAAATgEAABUAAAB3aG9vc2hfaGVhdnl3aG9vc2hfbGlnaHR0aHVkc3BlY2lhbF9jYXN0HwAAAMv///9lAAAAFAAAANn////0////8v///xkAAAC7////8P////f///8gAAAADwAAAFYAAACu////6////yEAAAD9////+v///5MAAABw////NQAAAHX///8sAAAA4P///zcAAAD3////9P///wgAAAAdAAAA4P///wEAAADf////CAAAANX///86AAAAFgAAABMAAADY////AwAAAMr///8BAAAA/P///9P///8cAAAA+////wsAAAA1AAAADQAAAC0AAADQ////5v///9D///9fAAAAoAQQAAoAAAC8AQAAEQAAAHJvdW5kX2JlbGxGSUdIVCFmaWdodF9zdGFydHRlY2gAoAQQAAoAAAAhBQAAGwAAAEZJTkFMIFJPVU5EcHJvamVjdGlsZXN1cGVyX2ZsYXNoVElNRSBPVkVSIC0gQ1BVVElNRSBPVkVSIC0gUDFrb0suTy4hUEVSRkVDVCBLLk8uIURPVUJMRSBLLk8uIVJPVU5EIDF3YXJwZHJpbGwAAAAAAIA/AACAPwAAgL8MABYAIAB0aHJvd2hpdF9oZWF2eaAEEAAKAAAAMgYAACsAAACgBBAACgAAADgGAAAuAAAAoAQQAAoAAAA+BgAAJQAAAGNsYXNoREVGRUFUZGVmZWF0dmljdG9yeaAEEAAKAAAAmgYAABoAAACgBBAACgAAAOcFAAAgAAAAoAQQAAoAAADrBQAAGwAAAKAEEAAKAAAAGQYAAC8AAABidXJzdAAAAKAEEAAKAAAA2gUAAC4AAACgBBAACgAAALcFAAAwAAAAoAQQAAoAAAC3BQAARgAAAKAEEAAKAAAAxgUAACkAAACgBBAACgAAAE0GAAAhAAAAoAQQAAoAAABPBgAAFAAAAKAEEAAKAAAAiwYAAB0AAABwYXJyeV9zdGFuY2VkYXNoanVtcKAEEAAKAAAARgcAAB8AAABhcm1vcmhpdF9saWdodGhpdF9zdXBlcmNvdW50ZXJibG9ja3BhcnJ5oAQQAAoAAACpBgAAFgAAAGxhbmQBAAAAAgAAAAMAAAB9AAAAheuRP9ACAACMAAAA9iicP9ACAACYAAAACtejP1gCAABrYWlyb2JyYW12ZXNwZXJjb3Jhc29saXN1bWJyYXJ1bWJvbml2YXRhbWJvb3JpZWxuYWRpcnphcmVrbWlyZWxhYm9sZG9hbGJhcmV2ZXNicnVtYWFzY3VhAAECAwQFBgcICQoLDA0ODxARAADzBRAADAAAAI0AAABCAAAA8wUQAAwAAACeAAAAIwAAAPMFEAAMAAAAqgAAAE8AAABnaWFudF9zd2luZ2dpYW50X2NhbGwAAABaAhAADAAAAKoBAAAVAAAAZ2lhbnRfYmxvdwAAWgIQAAwAAAAyAQAACQAAAGdpYW50X2JyZWFrAFoCEAAMAAAAswAAABIAAABpZGxld2Fsa2Nyb3VjaGxpZ2h0aGVhdnlzcGVjaWFsc3VwZXJoaXRzdHVua25vY2tkb3dubG93c3dlZXBhaXJfbGlnaHRhaXJfaGVhdnlza2lsbHRocm93bmdldHVwc3RhZ2dlcnBvd2VydWx0cmFhaXJfcG93ZXJmZXJhbGZlcmFsX3NraWxsZmVyYWxfc3VwZXJmdXNlZGNhbGzbAxAADQAAAMMCAAAfAAAA2wMQAA0AAAA9AgAAJwAAAGludHJvZmlnaHRyb3VuZF9lbmRtYXRjaF9lbmR7ZnJhbWVtb2Rlc3RhZ2VwaGFzZXBoYXNlVGltZXJyb3VuZHRpbWVyU2VjaGl0c3RvcHNsb3dtb3NoYWtlc3VwZXJGcmVlemVzdXBlck93bmVyYmFubmVyd2lubmVyc2NvcmVmaWdodGVyc1tdLGR1ZWxkdWVsUHVzaGdpYW50c3Byb2plY3RpbGVzc3BhcmtzZXZlbnRzXX0sa2luZHh5bGlmZW1heExpZmV9b3duZXJ2eHZ5d2hhZ2VkZWxheXNlY29uZHN0YW5kdG90YWxocG1heEhwdGltZXJjb29scmVzdHJlYWR5YXRzaWRlZmxhc2hmYWNpbmdtZXRlcnNwaXJpdHBvd2VyVGltZXJwb3dlclRvdGFsaW52ZXJzZXR1cm5pbmdmdXNpbmd0b3VjaHZlbm9tYWN0aW9uYWN0aW9uRnJhbWVhY3Rpb25Ub3RhbGNvbWJvSGl0c2NvbWJvRG1nY29tYm9UaW1lcmxhc3RIaXREbWd3aW5zaW52dWxuZG93bnN0dW50aHJvd0Rpcm5vdGVub3RlVGltZXJwb3dlcl9kb3ducG93ZXJfdXBza3lfcGFnb2RhbW9sdGVuX2FudmlsY3liZXJfcm9vZnRvcGNvcmFsX2hhcmJvcmFtYmVyX29ic2VydmF0b3J5Y2xvY2t3b3JrX3NhbmN0dW1yb290X3ZpbGxhZ2Vmcm96ZW5fY2FyaWxsb25zdG9ybV9mZXN0aXZhbG1pcnJvcl9wYWxhY2VlZGdlX29mX25pZ2h0bW9vbmxpdF9zYXZhbm5hcGFwZXJfZ2FyZGVuZWxkZXJfZm9yZXN0Y3Jvd25fb2Zfbm9vbm92ZXJ0dXJuZWRfbGFrZWZvZ19tb29yZHJhZ29uc19jcmFkbGUAAAAFBRAADgAAAHYCAAAuAAAA0AMQAAoAAAA8AAAAHg==");
  base64DecodeToExistingUint8Array(bufferView, 1052910, "wEAAAJRCAADQQTMzs0AAAAAACAANABcADwABAAABAAAAAAYDEAAMAAAAkgEAAA0AAAAGAxAADAAAAJQBAAARAAAA8wUQAAwAAABVAAAADQAAAAUFEAAOAAAANAEAABYAAAAFBRAADgAAAPoAAAARAAAABwAAAAwAAAAEAAAACAAAAAkAAAAKAAAAb3Blbi1jbGFzaC1ydXN0IDkuMC4wAAAAAQ==");
  base64DecodeToExistingUint8Array(bufferView, 1053088, "AQAAAAE=");
  base64DecodeToExistingUint8Array(bufferView, 1053108, "AQAAAAEAAAABAAAAAQAAAAABAgMEBQYHAQgECgIDCQoAAQAAYAQAAEIEAAAkBAAACwQAAPwDAAAQBAAA3gMAAKYEAADoAwAAGgQAAPwDAABMBAAABgQAABoEAAA4BAAAJAQAALYDAABMBAAAmpmZQM3MbEBmZqZAzcyMQJqZiUAzM5NAZmaWQAAAoEAAAIBAzcyMQAAAgEBmZpZAMzOTQM3MbEAAAJBAZmaWQDMzg0CamYlAmplZwWZmRsEzM2PBMzNTwQAAUMGamVnBAABgwc3MXMGamUnBZmZWwc3MTMFmZlbBzcxcwWZmRsGamVnBzcxcwc3MTMEAAFDBzcwcQZqZ+UAAADBBMzMTQc3MDEEzMyNBAAAgQZqZKUFmZgZBmpkZQc3MDEHNzBxBzcwcQQAAAEEAACBBZmYmQQAAEEEzMxNBPAAAADsAAAA4AAAANgAAADIAAAA6AAAAMgAAADoAAAA4AAAANgAAADkAAAA6AAAANgAAADkAAAA4AAAAOAAAADYAAAA6AAAAAAB4QgAAYEIAAGRCAACEQgAAWEIAAHhCAABYQgAAgEIAAGhCAACAQgAAdEIAAHxCAAB8QgAAeEIAAHxCAAB4QgAAgEIAAHRCeAAAAHYAAABzAAAAcAAAAGwAAAB2AAAAagAAAHwAAAB0AAAAbgAAAHEAAAB4AAAAbgAAAHQAAAByAAAAcwAAAGYAAAB2AAAAAACYQgAAjkIAAI5CAACsQgAAiEIAAJJCAACMQgAApEIAAJRCAACcQgAAmEIAAJ5CAACkQgAAnEIAAJ5CAACcQgAArEIAAJpCjAAAAJEAAABeAAAAfQAAAF4AAABuAAAASAAAAJAAAABcAAAAWgAAAIYAAACMAAAAWAAAAJgAAABYAAAAXAAAAD4AAACMAAAAAACkQgAAqEIAAEhCAACkQgAASEIAAHBCAABIQgAAoEIAAEhCAABIQgAAqEIAAKBCAABIQgAAeEIAAEhCAABIQgAASEIAAKRCAAABAAEBAQABAQAAAQABAQEAAACamdlAZmamQAAAAADNzOxAAAAAAAAAYEAAAAAAMzPzQA==");
  base64DecodeToExistingUint8Array(bufferView, 1053926, "wEAAAOBAAAAAAM3MrEA=");
  base64DecodeToExistingUint8Array(bufferView, 1053952, "mpnZQOYAAAAOAQAA4QAAAPAAAAD1AAAABAEAAOsAAAD1AAAA/wAAAPoAAAAJAQAA+gAAAPAAAAAJAQAA/wAAAP8AAADrAAAABgEAAAAAAAEBAAAAAAEAAAAAAQABAAAABQAAAAQAAAAGAAAABAAAAAUAAAAFAAAABQAAAAQAAAAFAAAABQAAAAUAAAAFAAAABgAAAAUAAAAEAAAABQAAAAUAAAAFAAAAUAwQAFUMEABZDBAAXwwQAGMMEABoDBAAbQwQAHIMEAB2DBAAewwQAIAMEACFDBAAigwQAJAMEACVDBAAmQwQAJ4MEACjDBAACgAAAAwAAAANAAAADAAAABEAAAARAAAADAAAAA8AAAAOAAAADQAAAA0AAAAPAAAADAAAAAwAAAANAAAADwAAAAgAAAAOAAAA1A8QAN4PEADqDxAA9w8QAAMQEAAUEBAAJRAQADEQEABAEBAAThAQAFsQEABoEBAAdxAQAIMQEACPEBAAnBAQAKsQEACzEBAABAAAAAQAAAAGAAAABAAAAAQAAAAFAAAABQAAAAUAAAAFAAAABwAAAAUAAAAHAAAACQAAAAcAAAAGAAAAAwAAAAUAAAAJAAAACQAAAAUAAAAFAAAABgAAAAUAAAAHAAAABQAAAAUAAAAJAAAABQAAAAsAAAALAAAABQAAAAQAAABMDRAAUA0QAFQNEADQCxAAzAsQAAIMEAAHDBAAWg0QAF8NEABkDRAAaw0QAHANEAB3DRAAAQsQAPsKEACADRAAgw0QAIgNEACRDRAAmg0QALIKEACfDRAApQ0QAKoNEACxDRAAtg0QALsNEADEDRAAyQ0QANQNEADfDRAA5A0QAAUAAAAFAAAACQAAAAkAAAAIDhAADQ4QABIOEAAbDhAABgMFBgcGAwEHAQQCAQYFAgQBBQcCAQECBAUDAgMEBgMBBgEHZAAAAGMAAABiAAAAYgAAAGIAAABiAAAAYgAAAGIAAABiAAAAYgAAAGQAAABiAAAAYgAAAGIAAABiAAAAYgAAAGMAAABkAAAAZAAAAGQAAABjAAAAYwAAAD4AAAA6AAAALAAAADAAAAAaAAAALgAAADAAAAA6AAAAMAAAACYAAAA2AAAAPAAAACwAAAA6AAAAKgAAADIAAAAoAAAAOg==");
  base64DecodeToExistingUint8Array(bufferView, 1054828, "IgAAAAAAAAA0AAAAJAAAACIAAAAAAAAAIgAAACo=");
  base64DecodeToExistingUint8Array(bufferView, 1054868, "JgAAAAAAAAAoAAAAIAAAACoAAAAAAAAAFgAAAAoAAAASAAAADgAAAAoAAAAOAAAAFAAAABQAAAAKAAAADgAAAAoAAAASAAAADgAAAAkAAAAQAAAAEAAAAAoAAAAOAAAADgAAABoAAAAKAAAACgAAAAgAAAAQAAAADAAAAAoAAAAUAAAACgAAABQAAAAQAAAACAAAABgAAAAKAAAADAAAAAoAAAASAAAAAgIBAAACAAACAAABAQABAgECAQAEAQMCAAEAAwQCAgADBAADAAABAQICAAEAAgEAAQACAgECBQADAAQAAwADAAMABQAFAAMAAwAEAAUABQADAAMABQADAAQACgAKAAkACgAKAAoACAAJAAoACgAKAAkACQAKAAoACQAKAAoABgAJAAcACQAJAAkABgAGAAkACQAIAAYABgAJAAkABgAJAAgAJgAoACQAJgAiACIALgAmACoAIAAmACwAIgAoACYAJgAmACYAAADqAQAAqQEAAMwBAAC9AQAAzAEAAJ8BAADMAQAAzAEAAJ8BAAC9AQAAzAEAAMwBAAC9AQAAqQEAAMwBAACfAQAAzAEAAKkB");
  base64DecodeToExistingUint8Array(bufferView, 1055316, "AwAAAAEAAAAGAAAABQAAAAEAAAADAAAAAQAAAAUAAAAAAAAAAgACAAYAAAABAAAAAgADAAQAAwABAAAAAAAAAAMAAAAHAAAAAQAAAAMAAAAEAAMAAgACAAMAAAAAAAAABgAAAAYAAAABAAAAAQAAAAQAAwAHAAAAAAAAAAMAAAAGAAAAAQAAAAMAAAABBgAAAwAAAAIABwABBQAABAAEAAQABQAAAAUAAwAAAAQABAACAAcAAAAEAAIABgABBgAABAAEAAAABQADAAAAAQUAAAQABQACAAMABAADAAMAAAACAAIABwAAAAYAAAACAAMABQAAAAcAAAAEAAMAAwAAAAUAAAAGAAAAAQAAAAUAAAADAAAAAQAAAAQAAgACAAIABgAAAAAAAAAFAAAAAQAAAAAAAAAHAAAABAADAAUAAAADAAAABwAAAAMAAAABAAAABQAAAAUAAAACAAMABAADAAYAAAAAAAQABAAEAAAABQADAAAAAgAGAAEGAAACAAYAAAAEAAEGAAADAAAABAAFAAAABQAEAAQAAwAAAAIABwABBQAABAAFAAIABgACBwUIBwACCAUGAQkDBgQJBgcAAG8AAABiAAAAYQAAAGkAAABkAAAAawAAAGQAAABhAAAAbAAAAG4AAABfAAAAaQAAAGsAAABmAAAAawAAAHIAAABmAAAAbgAAAGIAAABnAAAAbgAAAHEAAABkAAAAawAAAHIAAABfAAAAawAAAHIAAABgAAAAawAAAHIAAABmAAAAZwAAAHIAAAByAAAAZQAAAA0AAAAMAAAABAAAAA4AAAAPAAAAEAAAAAAAAAAIAAAABAAAABEAAAASAAAAEwAAABQAAAAVAAAAEAAAAAQAAAAWAAAAFwAAABgAAAAZAAAAXPbpX9wC9rnxwXBs8mHBJEr+DDRxT/df3zjkeSX+HHRhc3NlcnRpb24gZmFpbGVkOiBwc2l6ZSA+PSBzaXplICsgbWluX292ZXJoZWFkAAC9BRAAKgAAALEEAAAJAAAAYXNzZXJ0aW9uIGZhaWxlZDogcHNpemUgPD0gc2l6ZSArIG1heF9vdmVyaGVhZAAAvQUQACoAAAC3BAAADQAAAHJ3bG9jayBvdmVyZmxvd2VkIHJlYWQgbG9ja3NyAxAAXQAAABUAAAAsAAAAAAAAAAgAAAAEAAAAGgAAAEFjY2Vzc0Vycm9yAA0AAAAMAAAABAAAABsAAAByd2xvY2sgaGFzIG5vdCBiZWVuIGxvY2tlZCBmb3IgcmVhZGluZwAAcgMQAF0AAAA+AAAACQAAAGNhcGFjaXR5IG92ZXJmbG93AAAAFAUQAFAAAAAcAAAABQAAABwAAAAMAAAABAAAAB0AAAAeAAAAHw==");
  base64DecodeToExistingUint8Array(bufferView, 1056360, "AQAAACAAAABhIGZvcm1hdHRpbmcgdHJhaXQgaW1wbGVtZW50YXRpb24gcmV0dXJuZWQgYW4gZXJyb3Igd2hlbiB0aGUgdW5kZXJseWluZyBzdHJlYW0gZGlkIG5vdAAAZwIQAEgAAACPAgAADgAAAEVycm9yMDEyMzQ1Njc4OWFiY2RlZgAAAAAAAAAEAAAABAAAACcAAABhc3NlcnRpb24gZmFpbGVkOiBwYXJ0cy5sZW4oKSA+PSA0YXNzZXJ0aW9uIGZhaWxlZDogYnVmLmxlbigpID49IE1BWF9TSUdfRElHSVRTLStOYU5pbmYwMC4wZTAwRTBhc3NlcnRpb24gZmFpbGVkOiBidWYubGVuKCkgPj0gbWF4bGVuAAAAZQUQAFcAAACLAgAADQAAAH0AAACwAhAAVQAAAC4AAAAJAAAAYXNzZXJ0aW9uIGZhaWxlZDogb3RoZXIgPiAwYXNzZXJ0aW9uIGZhaWxlZDogbm9ib3Jyb3cgfQBNBBAAUgAAAIQBAAABAAAAYXNzZXJ0aW9uIGZhaWxlZDogZGlnaXRzIDwgNDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwPT0hPW1hdGNoZXMwMDAxMDIwMzA0MDUwNjA3MDgwOTEwMTExMjEzMTQxNTE2MTcxODE5MjAyMTIyMjMyNDI1MjYyNzI4MjkzMDMxMzIzMzM0MzUzNjM3MzgzOTQwNDE0MjQzNDQ0NTQ2NDc0ODQ5NTA1MTUyNTM1NDU1NTY1NzU4NTk2MDYxNjI2MzY0NjU2NjY3Njg2OTcwNzE3MjczNzQ3NTc2Nzc3ODc5ODA4MTgyODM4NDg1ODY4Nzg4ODk5MDkxOTI5Mzk0OTU5Njk3OTg5OS5hdHRlbXB0IHRvIGRpdmlkZSBieSB6ZXJvYXR0ZW1wdCB0byBjYWxjdWxhdGUgdGhlIHJlbWFpbmRlciB3aXRoIGEgZGl2aXNvciBvZiB6ZXJvYXNzZXJ0aW9uIGZhaWxlZDogIWJ1Zi5pc19lbXB0eSgpZQUQAFcAAAC3AAAABQAAAGFzc2VydGlvbiBmYWlsZWQ6IGJ1ZlswXSA+IGInMCcAZQUQAFcAAAC4AAAABQAAAGUFEABXAAAAuQAAAAUAAABlBRAAVwAAAAkBAAAFAAAAZQUQAFcAAAAKAQAABQAAAGVFZS1FLQAA30UaPQPPGubB+8z+AAAAAMrGmscX/nCr3PvU/gAAAABP3Ly+/LF3//b73P4AAAAADNZrQe+RVr4R/OT+AAAAADz8f5CtH9CNLPzs/gAAAACDmlUxKFxR00b89P4AAAAAtcmmrY+scZ1h/Pz+AAAAAMuL7iN3Ipzqe/wE/wAAAABtU3hAkUnMrpb8DP8AAAAAV862XXkSPIKx/BT/AAAAADdW+002lBDCy/wc/wAAAABPmEg4b+qWkOb8JP8AAAAAxzqCJcuFdNcA/Sz/AAAAAPSXv5fNz4agG/00/wAAAADlrCoXmAo07zX9PP8AAAAAjrI1KvtnOLJQ/UT/AAAAADs/xtLf1MiEa/1M/wAAAAC6zdMaJ0TdxYX9VP8AAAAAlsklu86fa5Og/Vz/AAAAAISlYn0kbKzbuv1k/wAAAAD22l8NWGaro9X9bP8AAAAAJvHD3pP44vPv/XT/AAAAALiA/6qorbW1Cv58/wAAAACLSnxsBV9ihyX+hP8AAAAAUzDBNGD/vMk//oz/AAAAAFUmupGMhU6WWv6U/wAAAAC9filwJHf533T+nP8AAAAAj7jluJ+936aP/qT/AAAAAJR9dIjPX6n4qf6s/wAAAADPm6iPk3BEucT+tP8AAAAAaxUPv/jwCIrf/rz/AAAAALYxMWVVJbDN+f7E/wAAAACsf3vQxuI/mRT/zP8AAAAABjsrKsQQXOQu/9T/AAAAANOSc2mZJCSqSf/c/wAAAAAOygCD8rWH/WP/5P8AAAAA6xoRkmQI5bx+/+z/AAAAAMyIUG8JzLyMmf/0/wAAAAAsZRniWBe30bP//P8=");
  base64DecodeToExistingUint8Array(bufferView, 1057926, "QJzO/wQ=");
  base64DecodeToExistingUint8Array(bufferView, 1057940, "EKXU6Oj/DAAAAAAAAABirMXreK0DABQAAAAAAIQJlPh4OT+BHgAcAAAAAACzFQfJe86XwDgAJAAAAAAAcFzqe84yfo9TACwAAAAAAGiA6aukONLVbQA0AAAAAABFIpoXJidPn4gAPAAAAAAAJ/vE1DGiY+2iAEQAAAAAAKityIw4Zd6wvQBMAAAAAADbZasajgjHg9gAVAAAAAAAmh1xQvkdXcTyAFwAAAAAAFjnG6YsaU2SDQFkAAAAAADqjXAaZO4B2icBbAAAAAAASnfvmpmjbaJCAXQAAAAAAIVrfbR7eAnyXAF8AAAAAAB3GN15oeRUtHcBhAAAAAAAwsWbW5KGW4aSAYwAAAAAAD1dlsjFUzXIrAGUAAAAAACzoJf6XLQqlccBnAAAAAAA41+gmb2fRt7hAaQAAAAAACWMOds0wpul/AGsAAAAAABcn5ijcprG9hYCtAAAAAAAzr7pVFO/3LcxArwAAAAAAOJBIvIX8/yITALEAAAAAACleFzTm84gzGYCzAAAAAAA31Mhe/NaFpiBAtQAAAAAADowH5fctaDimwLcAAAAAACWs+NcU9HZqLYC5AAAAAAAPESnpNl8m/vQAuwAAAAAABBEpKdMTHa76wL0AAAAAAAanEC2746riwYD/AAAAAAALIRXphDvH9AgAwQBAAAAACkxkenlpBCbOwMMAQAAAACdDJyh+5sQ51UDFAEAAAAAKfQ7YtkgKKxwAxwBAAAAAIXPp3peS0SAiwMkAQAAAAAt3awDQOQhv6UDLAEAAAAAj/9EXi+cZ47AAzQBAAAAAEG4jJydFzPU2gM8AQAAAACpG+O0ktsZnvUDRAEAAAAA2Xffum6/lusPBEwBAAAAAGFzc2VydGlvbiBmYWlsZWQ6IGQubWFudCA+IDD3ARAAYgAAAN4BAAAFAAAAYXNzZXJ0aW9uIGZhaWxlZDogZC5tYW50IDwgKDEgPDwgNjEp9wEQAGIAAADfAQAABQAAAPcBEABiAAAA4AEAAAUAAAD3ARAAYgAAAH8AAAAVAAAA9wEQAGIAAAA1AgAAEQAAAPcBEABiAAAAOAIAAAkAAAD3ARAAYgAAAG4CAAAJAAAA9wEQAGIAAACrAAAABQAAAGFzc2VydGlvbiBmYWlsZWQ6IGQubWludXMgPiAwAAAA9wEQAGIAAACsAAAABQAAAGFzc2VydGlvbiBmYWlsZWQ6IGQucGx1cyA+IDD3ARAAYgAAAK0AAAAFAAAA9wEQAGIAAACwAAAABQAAAGFzc2VydGlvbiBmYWlsZWQ6IGQubWFudCArIGQucGx1cyA8ICgxIDw8IDYxKQAAAPcBEABiAAAAsQAAAAUAAAD3ARAAYgAAAAwBAAARAAAA9wEQAGIAAAAPAQAACQAAAPcBEABiAAAAQgEAAAkAAABhc3NlcnRpb24gZmFpbGVkOiBkLm1hbnQuY2hlY2tlZF9zdWIoZC5taW51cykuaXNfc29tZSgpAPcBEABiAAAArwAAAAUAAABhc3NlcnRpb24gZmFpbGVkOiBkLm1hbnQuY2hlY2tlZF9hZGQoZC5wbHVzKS5pc19zb21lKCkAAPcBEABiAAAArgAAAAUAAADpAxAAYwAAAA0BAAAFAAAA6QMQAGMAAAAOAQAABQAAAOkDEABjAAAADwEAAAUAAADpAxAAYwAAAHQBAAAkAAAA6QMQAGMAAAB5AQAALwAAAOkDEABjAAAAhgEAABIAAADpAxAAYwAAAGgBAAANAAAA6QMQAGMAAABOAQAAIgAAAOkDEABjAAAAEQEAAAUAAADpAxAAYwAAABABAAAFAAAA6QMQAGMAAAB4AAAABQAAAOkDEABjAAAAeQAAAAUAAADpAxAAYwAAAHoAAAAFAAAA6QMQAGMAAAB9AAAABQAAAOkDEABjAAAAxAAAAAkAAADpAxAAYwAAAP0AAAANAAAA6QMQAGMAAAAEAQAAEgAAAOkDEABjAAAAfAAAAAUAAADpAxAAYwAAAHsAAAAFAAAAAQAAAAoAAABkAAAA6AMAABAnAACghgEAQEIPAICWmAAA4fUFAMqaO8Fv8oYjAAAAge+shVtBbS3uBAAAAR9qv2TtOG7tl6fa9Pk/6QNPGAABPpUuCZnfA/04FQ8v5HQj7PXP0wjcBMTasM28GX8zpgMmH+lOAgAAAXwumFuH075yn9nYhy8VEsZQ3mtwbkrPD9iV1W5xsiawZsatJDYVHVrTQjwOVP9jwHNVzBfv+WXyKLxV98fcgNztbvTO79xf91MFAPcBEABiAAAA8QIAACYAAAD3ARAAYgAAAOUCAAAmAAAA9wEQAGIAAADOAgAAJgAAADB4MDEyMzQ1Njc4OUFCQ0RFRlJlZkNlbGwgYWxyZWFkeSBtdXRhYmx5IGJvcnJvd2VkUmVmQ2VsbCBhbHJlYWR5IGJvcnJvd2VkAABRIBAAUyAQAFUgEAACAAAAAgAAAAcAAAADAAAABAAAAAQAAAAGAAAAg/miAERObgD8KRUA0VcnAN009QBi28AAPJmVAEGQQwBjUf4Au96rALdhxQA6biQA0k1CAEkG4AAJ6i4AHJLRAOsd/gApsRwA6D6nAPU1ggBEuy4AnOmEALQmcABBfl8A1pE5AFODOQCc9DkAi1+EACj5vQD4HzsA3v+XAA+YBQARL+8AClqLAG0fbQDPfjYACcsnAEZPtwCeZj8ALepfALondQDl68cAPXvxAPc5BwCSUooA+2vqAB+xXwAIXY0AMANWAHv8RgDwq2sAILzPADb0mgDjqR0AXmGRAAgb5gCFmWUAoBRfAI1AaACA2P8AJ3NNAAYGMQDKVhUAyahzAHviYABrjMAAAAAAAAAAAED7Ifk/AAAAAC1EdD4AAACAmEb4PAAAAGBRzHg7AAAAgIMb8DkAAABAICV6OAAAAIAiguM2AAAAAB3zaTU=");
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
  $4_1 = global$0 - 32 | 0;
  global$0 = $4_1;
  block23 : {
   $2_1 = $86(1536, 1);
   if ($2_1) {
    HEAP32[$4_1 + 16 >> 2] = 0;
    HEAP32[$4_1 + 12 >> 2] = $2_1;
    HEAP32[$4_1 + 8 >> 2] = 1536;
    $3_1 = $4_1 + 8 | 0;
    $61($3_1, 1052196, 1);
    $62($3_1, 1052197, 5, HEAP32[$1_1 + 408 >> 2], 0);
    $62($3_1, 1052202, 4, HEAPU8[$1_1 + 429 | 0], 0);
    $2_1 = HEAPU8[$1_1 + 431 | 0] << 2;
    $63($3_1, 1052206, 5, HEAP32[$2_1 + 1054264 >> 2], HEAP32[$2_1 + 1054192 >> 2]);
    $2_1 = HEAPU8[$1_1 + 430 | 0] << 2;
    $63($3_1, 1052211, 5, HEAP32[$2_1 + 1054608 >> 2], HEAP32[$2_1 + 1054592 >> 2]);
    $62($3_1, 1052216, 10, HEAPU16[$1_1 + 422 >> 1], 0);
    $62($3_1, 1052226, 5, HEAPU8[$1_1 + 435 | 0], 0);
    $62($3_1, 1052231, 8, (HEAP32[$1_1 + 404 >> 2] + 59 >>> 0) / 60 | 0, 0);
    $62($3_1, 1052239, 7, HEAPU8[$1_1 + 436 | 0], 0);
    $62($3_1, 1052246, 6, HEAPU8[$1_1 + 437 | 0], 0);
    $62($3_1, 1052252, 5, HEAPU8[$1_1 + 438 | 0], 0);
    $62($3_1, 1052257, 11, HEAPU8[$1_1 + 439 | 0], 0);
    $62($3_1, 1052268, 10, HEAPU8[$1_1 + 440 | 0], 0);
    $63($3_1, 1052278, 6, HEAP32[$1_1 + 28 >> 2], HEAP32[$1_1 + 32 >> 2]);
    $2_1 = HEAP8[$1_1 + 441 | 0];
    $62($3_1, 1052284, 6, $2_1, $2_1 >> 31);
    $62($3_1, 1052290, 5, HEAP32[$1_1 + 412 >> 2], 0);
    $59($3_1, 1052295, 8);
    $61($3_1, 1052303, 1);
    $12_1 = -224;
    while (1) {
     $11_1 = $1_1 + $12_1 | 0;
     $7_1 = $11_1 + 344 | 0;
     if (($12_1 | 0) != -224) {
      $61($4_1 + 8 | 0, 1052349, 1)
     }
     $5_1 = $4_1 + 8 | 0;
     $61($5_1, 1052196, 1);
     $10_1 = $4_1 + 20 | 0;
     $8_1 = global$0 - 80 | 0;
     global$0 = $8_1;
     $9_1 = HEAPU8[$7_1 + 100 | 0];
     block3 : {
      block1 : {
       block2 : {
        block : {
         $2_1 = HEAPU8[$7_1 + 99 | 0];
         $6_1 = HEAPU8[$7_1 + 98 | 0];
         if (($2_1 | 0) != ($6_1 | 0)) {
          break block
         }
         if (($6_1 | 0) != ($9_1 | 0)) {
          break block
         }
         $3_1 = $8_1 + 24 | 0;
         $2_1 = $2_1 << 2;
         HEAP32[$3_1 + 4 >> 2] = HEAP32[$2_1 + 1054048 >> 2];
         HEAP32[$3_1 >> 2] = HEAP32[$2_1 + 1054120 >> 2];
         $2_1 = HEAP32[$8_1 + 24 >> 2];
         $9_1 = HEAP32[$8_1 + 28 >> 2];
         $14($8_1 + 56 | 0, $9_1);
         $6_1 = HEAP32[$8_1 + 60 >> 2];
         if (HEAP32[$8_1 + 56 >> 2] == 1) {
          break block1
         }
         $3_1 = HEAP32[$8_1 + 64 >> 2];
         if ($9_1) {
          $149($3_1, $2_1, $9_1)
         }
         HEAP32[$10_1 + 8 >> 2] = $9_1;
         HEAP32[$10_1 + 4 >> 2] = $3_1;
         HEAP32[$10_1 >> 2] = $6_1;
         break block2;
        }
        $3_1 = $8_1 + 16 | 0;
        $2_1 = $2_1 << 2;
        HEAP32[$3_1 + 4 >> 2] = HEAP32[$2_1 + 1054048 >> 2];
        HEAP32[$3_1 >> 2] = HEAP32[$2_1 + 1054120 >> 2];
        $2_1 = HEAP32[$8_1 + 20 >> 2];
        HEAP32[$8_1 + 32 >> 2] = HEAP32[$8_1 + 16 >> 2];
        HEAP32[$8_1 + 36 >> 2] = $2_1;
        $3_1 = $8_1 + 8 | 0;
        $2_1 = $6_1 << 2;
        HEAP32[$3_1 + 4 >> 2] = HEAP32[$2_1 + 1054048 >> 2];
        HEAP32[$3_1 >> 2] = HEAP32[$2_1 + 1054120 >> 2];
        $2_1 = HEAP32[$8_1 + 12 >> 2];
        HEAP32[$8_1 + 40 >> 2] = HEAP32[$8_1 + 8 >> 2];
        HEAP32[$8_1 + 44 >> 2] = $2_1;
        $2_1 = $9_1 << 2;
        HEAP32[$8_1 + 4 >> 2] = HEAP32[$2_1 + 1054048 >> 2];
        HEAP32[$8_1 >> 2] = HEAP32[$2_1 + 1054120 >> 2];
        $2_1 = HEAP32[$8_1 + 4 >> 2];
        HEAP32[$8_1 + 48 >> 2] = HEAP32[$8_1 >> 2];
        HEAP32[$8_1 + 52 >> 2] = $2_1;
        HEAP32[$8_1 + 76 >> 2] = 3;
        HEAP32[$8_1 + 68 >> 2] = 3;
        HEAP32[$8_1 + 60 >> 2] = 3;
        HEAP32[$8_1 + 72 >> 2] = $8_1 + 48;
        HEAP32[$8_1 + 64 >> 2] = $8_1 + 40;
        HEAP32[$8_1 + 56 >> 2] = $8_1 + 32;
        $112($10_1, 1048576, $8_1 + 56 | 0);
       }
       global$0 = $8_1 + 80 | 0;
       break block3;
      }
      $110($6_1, HEAP32[$8_1 + 64 >> 2]);
      wasm2js_trap();
     }
     $63($5_1, 1052350, 4, HEAP32[$4_1 + 24 >> 2], HEAP32[$4_1 + 28 >> 2]);
     $4($10_1, 1, 1);
     $60($5_1, 1052354, 1, HEAPF32[$7_1 >> 2]);
     $60($5_1, 1052355, 1, HEAPF32[$7_1 + 4 >> 2]);
     $60($5_1, 1052373, 2, HEAPF32[$7_1 + 8 >> 2]);
     $60($5_1, 1052375, 2, HEAPF32[$7_1 + 12 >> 2]);
     $2_1 = HEAP8[$7_1 + 72 | 0];
     $62($5_1, 1052439, 6, $2_1, $2_1 >> 31);
     $2_1 = HEAP32[$7_1 + 16 >> 2];
     $62($5_1, 1052403, 2, $2_1, $2_1 >> 31);
     $2_1 = HEAP32[$7_1 + 20 >> 2];
     $62($5_1, 1052405, 5, $2_1, $2_1 >> 31);
     $2_1 = HEAP32[$7_1 + 24 >> 2];
     $62($5_1, 1052445, 5, $2_1, $2_1 >> 31);
     $2_1 = HEAP32[$7_1 + 28 >> 2] / 10 | 0;
     $62($5_1, 1052450, 6, $2_1, $2_1 >> 31);
     $6_1 = HEAPU8[$7_1 + 73 | 0];
     $62($5_1, 1052081, 5, $6_1, 0);
     $62($5_1, 1052456, 10, HEAPU16[$7_1 + 52 >> 1], 0);
     $3_1 = $4_1 + 8 | 0;
     $2_1 = $6_1 - 1 | 0;
     if ($2_1 >>> 0 <= 2) {
      $2_1 = HEAPU16[Math_imul($2_1, 12) + 1051700 >> 1] + (HEAPU8[$11_1 + 447 | 0] ? 180 : 0) & 65535
     } else {
      $2_1 = 0
     }
     $62($3_1, 1052466, 10, $2_1, 0);
     $62($3_1, 1052476, 7, HEAPU8[$7_1 + 101 | 0], 0);
     $62($3_1, 1052483, 7, HEAPU8[$7_1 + 102 | 0], 0);
     $62($3_1, 1052127, 5, ($6_1 ? HEAPU8[$7_1 + 103 | 0] : 0) & 1, 0);
     $62($3_1, 1052490, 6, HEAPU8[$7_1 + 104 | 0], 0);
     $9_1 = HEAPU8[$7_1 + 97 | 0];
     $2_1 = $9_1 - 9 | 0;
     if (($2_1 & 255) >>> 0 <= 21) {
      $3_1 = HEAP32[($2_1 << 2) + 1054660 >> 2]
     } else {
      $3_1 = 98
     }
     $2_1 = HEAPU8[(($3_1 + $12_1 | 0) + $1_1 | 0) + 344 | 0];
     $5_1 = 0;
     $3_1 = global$0 - 16 | 0;
     global$0 = $3_1;
     block7 : {
      block6 : {
       block16 : {
        block14 : {
         block13 : {
          block12 : {
           block11 : {
            block10 : {
             block9 : {
              block8 : {
               block5 : {
                switch ($9_1 - 27 | 0) {
                case 0:
                 $32($3_1 + 8 | 0, $2_1);
                 $5_1 = 1;
                 block15 : {
                  $2_1 = HEAP32[$3_1 + 8 >> 2];
                  switch (($2_1 & 255) - 1 | 0) {
                  case 2:
                   break block10;
                  case 3:
                   break block11;
                  case 4:
                   break block12;
                  case 5:
                   break block13;
                  case 6:
                   break block14;
                  case 7:
                   break block15;
                  case 0:
                   break block8;
                  case 1:
                   break block9;
                  default:
                   break block7;
                  };
                 }
                 $5_1 = $2_1 & 256 ? 9 : 10;
                 break block7;
                case 1:
                 break block5;
                case 2:
                 break block6;
                default:
                 break block7;
                };
               }
               $32($3_1 + 8 | 0, $2_1);
               $5_1 = 1;
               $2_1 = HEAPU16[$3_1 + 12 >> 1] | HEAPU16[$3_1 + 14 >> 1] << 16;
               switch (($2_1 & 255) - 1 | 0) {
               case 2:
                break block10;
               case 3:
                break block11;
               case 4:
                break block12;
               case 5:
                break block13;
               case 6:
                break block14;
               case 7:
                break block16;
               case 0:
                break block8;
               case 1:
                break block9;
               default:
                break block7;
               };
              }
              $5_1 = 2;
              break block7;
             }
             $5_1 = 3;
             break block7;
            }
            $5_1 = 4;
            break block7;
           }
           $5_1 = 5;
           break block7;
          }
          $5_1 = 6;
          break block7;
         }
         $5_1 = 7;
         break block7;
        }
        $5_1 = 8;
        break block7;
       }
       $5_1 = $2_1 & 256 ? 9 : 10;
       break block7;
      }
      $13($3_1 + 8 | 0, $2_1);
      $5_1 = HEAPU8[$3_1 + 8 | 0] + 11 | 0;
     }
     global$0 = $3_1 + 16 | 0;
     $3_1 = 0;
     $6_1 = global$0 - 16 | 0;
     global$0 = $6_1;
     block17 : {
      if (HEAPU8[$7_1 + 97 | 0] != 30) {
       break block17
      }
      $28($6_1 + 4 | 0, $7_1);
      $2_1 = HEAPU16[$6_1 + 4 >> 1] == 65535 ? 255 : HEAPU16[$6_1 + 12 >> 1] | HEAPU16[$6_1 + 14 >> 1] << 16;
      if (($2_1 & 255) == 255) {
       break block17
      }
      $3_1 = $2_1 + 15 | 0;
     }
     global$0 = $6_1 + 16 | 0;
     $3_1 = $3_1 & 255;
     $2_1 = $5_1 & 255;
     $2_1 = $2_1 >>> 0 < $3_1 >>> 0 ? $3_1 : $2_1;
     $3_1 = $4_1 + 8 | 0;
     $62($3_1, 1052100, 5, $2_1, 0);
     $62($3_1, 1052496, 5, $45($7_1, $9_1) & 255, 0);
     $2_1 = HEAP32[$7_1 + 32 >> 2];
     $62($3_1, 1052501, 5, $2_1, $2_1 >> 31);
     $2_1 = $9_1 << 2;
     $63($3_1, 1052506, 6, HEAP32[$2_1 + 1054464 >> 2], HEAP32[$2_1 + 1054336 >> 2]);
     $62($3_1, 1052512, 11, HEAPU16[$7_1 + 54 >> 1], 0);
     $62($3_1, 1052523, 11, HEAPU16[$7_1 + 56 >> 1], 0);
     $62($3_1, 1052534, 9, HEAPU16[$7_1 + 68 >> 1], 0);
     $2_1 = HEAP32[$7_1 + 40 >> 2];
     $62($3_1, 1052543, 8, $2_1, $2_1 >> 31);
     $62($3_1, 1052551, 10, HEAPU16[$7_1 + 70 >> 1], 0);
     $2_1 = HEAP32[$7_1 + 44 >> 2];
     $62($3_1, 1052561, 10, $2_1, $2_1 >> 31);
     $62($3_1, 1052571, 4, HEAPU8[$7_1 + 79 | 0], 0);
     $62($3_1, 1052434, 5, HEAPU8[$7_1 + 80 | 0], 0);
     $62($3_1, 1052575, 6, HEAPU16[$7_1 + 60 >> 1], 0);
     $62($3_1, 1051620, 5, HEAPU8[$7_1 + 77 | 0], 0);
     $2_1 = 1;
     block18 : {
      block20 : {
       switch ($9_1 - 2 | 0) {
       default:
        if ($9_1 - 15 >>> 0 < 2) {
         break block18
        }
       case 1:
       case 2:
        $2_1 = 0;
        break block18;
       case 0:
        break block18;
       case 3:
        break block20;
       };
      }
      $2_1 = HEAPU8[$11_1 + 455 | 0];
     }
     $6_1 = $4_1 + 8 | 0;
     $62($6_1, 1052032, 3, $2_1, 0);
     $62($6_1, 1052581, 4, HEAPU8[$7_1 + 110 | 0], 0);
     $62($6_1, 1052585, 4, HEAPU16[$7_1 + 58 >> 1], 0);
     $2_1 = HEAP8[$7_1 + 78 | 0];
     $62($6_1, 1052589, 8, $2_1, $2_1 >> 31);
     $3_1 = HEAPU8[$7_1 + 82 | 0];
     $62($6_1, 1052597, 4, $3_1 ? HEAPU8[$11_1 + 425 | 0] : 0, 0);
     $62($6_1, 1052601, 9, $3_1, 0);
     $2_1 = HEAP32[$4_1 + 16 >> 2];
     block22 : {
      if (!$2_1) {
       break block22
      }
      if (HEAPU8[($2_1 + HEAP32[$4_1 + 12 >> 2] | 0) - 1 | 0] != 44) {
       break block22
      }
      HEAP32[$4_1 + 16 >> 2] = $2_1 - 1;
     }
     $61($4_1 + 8 | 0, 1052367, 1);
     $12_1 = $12_1 + 112 | 0;
     if ($12_1) {
      continue
     }
     break;
    };
    break block23;
   }
   $110(1, 1536);
   wasm2js_trap();
  }
  $3_1 = $4_1 + 8 | 0;
  $61($3_1, 1052304, 2);
  $62($3_1, 1052306, 4, HEAPU16[$1_1 + 420 >> 1], 0);
  $2_1 = HEAP32[$1_1 + 400 >> 2];
  $62($3_1, 1052310, 8, $2_1, $2_1 >> 31);
  $59($3_1, 1052318, 6);
  $61($3_1, 1052303, 1);
  $12_1 = 0;
  $10_1 = -56;
  while (1) {
   if (($10_1 | 0) != -56) {
    $61($4_1 + 8 | 0, 1052349, 1)
   }
   $6_1 = $4_1 + 8 | 0;
   $61($6_1, 1052196, 1);
   $3_1 = $1_1 + $10_1 | 0;
   $62($6_1, 1052393, 5, HEAPU8[$3_1 + 424 | 0], 0);
   $62($6_1, 1052197, 5, HEAPU16[$3_1 + 412 >> 1], 0);
   $62($6_1, 1052398, 5, HEAPU16[$3_1 + 414 >> 1], 0);
   $2_1 = HEAP32[$3_1 + 400 >> 2];
   $62($6_1, 1052403, 2, $2_1, $2_1 >> 31);
   $2_1 = HEAP32[$3_1 + 404 >> 2];
   $62($6_1, 1052405, 5, $2_1, $2_1 >> 31);
   $62($6_1, 1052410, 5, HEAPU16[$3_1 + 416 >> 1], 0);
   $62($6_1, 1052415, 4, HEAPU16[$3_1 + 418 >> 1], 0);
   $62($6_1, 1052419, 4, HEAPU16[$3_1 + 420 >> 1], 0);
   $62($6_1, 1052423, 5, $48($1_1, $12_1), 0);
   $60($6_1, 1052428, 2, HEAPF32[$3_1 + 408 >> 2]);
   $2_1 = HEAP8[$3_1 + 422 | 0];
   $62($6_1, 1052430, 4, $2_1, $2_1 >> 31);
   $62($6_1, 1052434, 5, HEAPU8[$3_1 + 423 | 0], 0);
   $2_1 = HEAP32[$4_1 + 16 >> 2];
   block24 : {
    if (!$2_1) {
     break block24
    }
    if (HEAPU8[($2_1 + HEAP32[$4_1 + 12 >> 2] | 0) - 1 | 0] != 44) {
     break block24
    }
    HEAP32[$4_1 + 16 >> 2] = $2_1 - 1;
   }
   $2_1 = $4_1 + 8 | 0;
   $61($2_1, 1052367, 1);
   $12_1 = $12_1 + 1 | 0;
   $10_1 = $10_1 + 28 | 0;
   if ($10_1) {
    continue
   }
   break;
  };
  $61($2_1, 1052304, 2);
  $59($2_1, 1052324, 11);
  $61($2_1, 1052303, 1);
  $2_1 = HEAP32[$1_1 + 8 >> 2];
  if ($2_1) {
   $6_1 = Math_imul($2_1, 40);
   $3_1 = HEAP32[$1_1 + 4 >> 2];
   $10_1 = 0;
   $12_1 = 0;
   while (1) {
    if ($12_1) {
     $61($4_1 + 8 | 0, 1052349, 1)
    }
    $11_1 = $4_1 + 8 | 0;
    $61($11_1, 1052196, 1);
    $9_1 = $3_1 + $10_1 | 0;
    $62($11_1, 1052368, 5, HEAPU8[$9_1 + 34 | 0], 0);
    $62($11_1, 1052350, 4, HEAPU8[$9_1 + 35 | 0], 0);
    $60($11_1, 1052354, 1, HEAPF32[$9_1 >> 2]);
    $60($11_1, 1052355, 1, HEAPF32[$9_1 + 4 >> 2]);
    $60($11_1, 1052373, 2, HEAPF32[$9_1 + 8 >> 2]);
    $60($11_1, 1052375, 2, HEAPF32[$9_1 + 12 >> 2]);
    $60($11_1, 1052377, 1, HEAPF32[$9_1 + 16 >> 2]);
    $60($11_1, 1052378, 1, HEAPF32[$9_1 + 20 >> 2]);
    $62($11_1, 1052379, 3, HEAPU16[$9_1 + 30 >> 1], 0);
    $62($11_1, 1052382, 5, HEAPU16[$9_1 + 32 >> 1], 0);
    $62($11_1, 1052356, 4, HEAPU16[$9_1 + 28 >> 1], 0);
    $62($11_1, 1052011, 5, HEAPU8[$9_1 + 38 | 0], 0);
    $62($11_1, 1052387, 6, HEAPU8[$9_1 + 39 | 0], 0);
    $2_1 = HEAP32[$4_1 + 16 >> 2];
    block25 : {
     if (!$2_1) {
      break block25
     }
     if (HEAPU8[($2_1 + HEAP32[$4_1 + 12 >> 2] | 0) - 1 | 0] != 44) {
      break block25
     }
     HEAP32[$4_1 + 16 >> 2] = $2_1 - 1;
    }
    $61($4_1 + 8 | 0, 1052367, 1);
    $12_1 = $12_1 - 1 | 0;
    $10_1 = $10_1 + 40 | 0;
    if (($6_1 | 0) != ($10_1 | 0)) {
     continue
    }
    break;
   };
  }
  $2_1 = $4_1 + 8 | 0;
  $61($2_1, 1052304, 2);
  $59($2_1, 1052335, 6);
  $61($2_1, 1052303, 1);
  $2_1 = HEAP32[$1_1 + 20 >> 2];
  if ($2_1) {
   $12_1 = Math_imul($2_1, 12);
   $5_1 = HEAP32[$1_1 + 16 >> 2];
   $10_1 = 0;
   while (1) {
    if ($10_1) {
     $61($4_1 + 8 | 0, 1052349, 1)
    }
    $3_1 = $4_1 + 8 | 0;
    $61($3_1, 1052196, 1);
    $62($3_1, 1052350, 4, HEAPU8[$5_1 + 8 | 0], 0);
    $60($3_1, 1052354, 1, HEAPF32[$5_1 >> 2]);
    $60($3_1, 1052355, 1, HEAPF32[$5_1 + 4 >> 2]);
    $62($3_1, 1052356, 4, HEAPU8[$5_1 + 9 | 0], 0);
    $62($3_1, 1052360, 7, HEAPU8[$5_1 + 10 | 0], 0);
    $2_1 = HEAP32[$4_1 + 16 >> 2];
    block26 : {
     if (!$2_1) {
      break block26
     }
     if (HEAPU8[($2_1 + HEAP32[$4_1 + 12 >> 2] | 0) - 1 | 0] != 44) {
      break block26
     }
     HEAP32[$4_1 + 16 >> 2] = $2_1 - 1;
    }
    $5_1 = $5_1 + 12 | 0;
    $61($4_1 + 8 | 0, 1052367, 1);
    $10_1 = $10_1 - 1 | 0;
    $12_1 = $12_1 - 12 | 0;
    if ($12_1) {
     continue
    }
    break;
   };
  }
  $2_1 = $4_1 + 8 | 0;
  $61($2_1, 1052304, 2);
  $59($2_1, 1052341, 6);
  $61($2_1, 1052303, 1);
  $2_1 = HEAP32[$1_1 + 44 >> 2];
  if ($2_1) {
   $5_1 = HEAP32[$1_1 + 40 >> 2];
   $1_1 = $5_1 + ($2_1 << 3) | 0;
   $10_1 = 0;
   while (1) {
    if ($10_1) {
     $61($4_1 + 8 | 0, 1052349, 1)
    }
    $64($4_1 + 8 | 0, HEAP32[$5_1 >> 2], HEAP32[$5_1 + 4 >> 2]);
    $10_1 = $10_1 - 1 | 0;
    $5_1 = $5_1 + 8 | 0;
    if (($1_1 | 0) != ($5_1 | 0)) {
     continue
    }
    break;
   };
  }
  $61($4_1 + 8 | 0, 1052347, 2);
  HEAP32[$0_1 + 8 >> 2] = HEAP32[$4_1 + 16 >> 2];
  $1_1 = HEAP32[$4_1 + 12 >> 2];
  HEAP32[$0_1 >> 2] = HEAP32[$4_1 + 8 >> 2];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $4_1 + 32 | 0;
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
      $7_1 = HEAPU8[$7_1 + 1056860 | 0] | HEAPU8[$7_1 + 1056861 | 0] << 8;
      HEAP8[$5_1 | 0] = $7_1;
      HEAP8[$5_1 + 1 | 0] = $7_1 >>> 8;
      $4_1 = $4_1 - 2 | 0;
      $5_1 = ($9_1 - Math_imul($10_1, 100) & 65535) << 1;
      $5_1 = HEAPU8[$5_1 + 1056860 | 0] | HEAPU8[$5_1 + 1056861 | 0] << 8;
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
     $4_1 = HEAPU8[$4_1 + 1056860 | 0] | HEAPU8[$4_1 + 1056861 | 0] << 8;
     HEAP8[$3_1 | 0] = $4_1;
     HEAP8[$3_1 + 1 | 0] = $4_1 >>> 8;
    }
    if (!($0_1 ? 0 : $8_1)) {
     $2_1 = $2_1 - 1 | 0;
     HEAP8[$2_1 + ($6_1 + 6 | 0) | 0] = HEAPU8[($0_1 << 1) + 1056861 | 0];
    }
    $0_1 = $128($1_1, ($8_1 ^ -1) >>> 31 | 0, 1, 0, ($6_1 + 6 | 0) + $2_1 | 0, 10 - $2_1 | 0);
    global$0 = $6_1 + 16 | 0;
    return $0_1 | 0;
   }
   $3_1 = global$0 - 16 | 0;
   global$0 = $3_1;
   $2_1 = HEAP32[$0_1 >> 2];
   $0_1 = 0;
   while (1) {
    HEAP8[($0_1 + $3_1 | 0) + 15 | 0] = HEAPU8[($2_1 & 15) + 1059698 | 0];
    $0_1 = $0_1 - 1 | 0;
    $2_1 = $2_1 >>> 4 | 0;
    if ($2_1) {
     continue
    }
    break;
   };
   $0_1 = $128($1_1, 1, 1059696, 2, ($0_1 + $3_1 | 0) + 16 | 0, 0 - $0_1 | 0);
   global$0 = $3_1 + 16 | 0;
   return $0_1 | 0;
  }
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $2_1 = HEAP32[$0_1 >> 2];
  $0_1 = 0;
  while (1) {
   HEAP8[($0_1 + $3_1 | 0) + 15 | 0] = HEAPU8[($2_1 & 15) + 1056477 | 0];
   $0_1 = $0_1 - 1 | 0;
   $2_1 = $2_1 >>> 4 | 0;
   if ($2_1) {
    continue
   }
   break;
  };
  $0_1 = $128($1_1, 1, 1059696, 2, ($0_1 + $3_1 | 0) + 16 | 0, 0 - $0_1 | 0);
  global$0 = $3_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $3($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  block : {
   $2_1 = FUNCTION_TABLE[HEAP32[262624]](0) | 0;
   if ($2_1) {
    if (!HEAP32[$2_1 >> 2]) {
     break block
    }
    $134(1050464);
    wasm2js_trap();
   }
   $93();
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
   $149(HEAP32[$3_1 + 4 >> 2] + $4_1 | 0, $0_1, $1_1);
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
      $89($2_1);
      break block3;
     }
     $117(1056020, 46, 1056068);
     wasm2js_trap();
    }
    $117(1056084, 46, 1056132);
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
   $110($0_1, HEAP32[$3_1 + 12 >> 2]);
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
          $5_1 = $82($5_1, $6_1, $4_1, $3_1);
          break block4;
         }
         if ($3_1) {
          break block3
         }
         $5_1 = $4_1;
         break block5;
        }
        $5_1 = $86($3_1, $4_1);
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
  $32($5_1, HEAPU8[$1_1 + 100 | 0]);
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
  var $2_1 = 0;
  if (HEAPU8[$0_1 + 424 | 0] == 1) {
   $2_1 = global$0 - 16 | 0;
   HEAP16[$2_1 + 14 >> 1] = HEAPU8[$0_1 + 425 | 0] | HEAPU8[$0_1 + 426 | 0] << 8;
   return HEAPU8[($2_1 + 14 | 0) + $1_1 | 0];
  }
  block : {
   if (HEAPU8[$0_1 + 429 | 0]) {
    break block
   }
   if (HEAP8[$0_1 + 427 | 0] & 1) {
    break block
   }
   $1_1 = HEAPU8[(Math_imul($1_1, 112) + $0_1 | 0) + 218 | 0] - 5 & 255;
   if ($1_1 >>> 0 > 12) {
    break block
   }
   $2_1 = HEAP32[($1_1 << 2) + 1053072 >> 2];
  }
  $0_1 = HEAPU8[$0_1 + 433 | 0] + $2_1 | 0;
  return $0_1 >>> 0 >= 8 ? 8 : $0_1;
 }
 
 function $11($0_1, $1_1) {
  $1_1 = ($1_1 & 255) << 2;
  HEAP32[$0_1 + 12 >> 2] = HEAP32[$1_1 + 1054964 >> 2];
  HEAP32[$0_1 + 8 >> 2] = HEAP32[$1_1 + 1054892 >> 2];
  HEAP32[$0_1 + 4 >> 2] = HEAP32[$1_1 + 1054820 >> 2];
  HEAP32[$0_1 >> 2] = HEAP32[$1_1 + 1054748 >> 2];
 }
 
 function $12($0_1, $1_1) {
  $1_1 = $1_1 & 255;
  HEAP8[$0_1 + 48 | 0] = HEAPU8[$1_1 + 1053864 | 0];
  HEAP8[$0_1 + 49 | 0] = HEAPU8[$1_1 + 1054028 | 0];
  $1_1 = $1_1 << 2;
  HEAPF32[$0_1 + 36 >> 2] = HEAPF32[$1_1 + 1053792 >> 2];
  HEAP32[$0_1 + 32 >> 2] = HEAP32[$1_1 + 1053720 >> 2];
  HEAPF32[$0_1 + 28 >> 2] = HEAPF32[$1_1 + 1053648 >> 2];
  HEAP32[$0_1 + 24 >> 2] = HEAP32[$1_1 + 1053576 >> 2];
  HEAPF32[$0_1 + 20 >> 2] = HEAPF32[$1_1 + 1053504 >> 2];
  HEAP32[$0_1 + 16 >> 2] = HEAP32[$1_1 + 1053432 >> 2];
  HEAPF32[$0_1 + 12 >> 2] = HEAPF32[$1_1 + 1053360 >> 2];
  HEAPF32[$0_1 + 8 >> 2] = HEAPF32[$1_1 + 1053288 >> 2];
  HEAPF32[$0_1 + 4 >> 2] = HEAPF32[$1_1 + 1053216 >> 2];
  HEAP32[$0_1 >> 2] = HEAP32[$1_1 + 1053144 >> 2];
  HEAP32[$0_1 + 44 >> 2] = HEAP32[$1_1 + 1053956 >> 2];
  HEAPF32[$0_1 + 40 >> 2] = HEAPF32[$1_1 + 1053884 >> 2];
 }
 
 function $13($0_1, $1_1) {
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
 
 function $14($0_1, $1_1) {
  var $2_1 = 0;
  block1 : {
   block2 : {
    block : {
     if ($1_1 >>> 0 <= 2147483647) {
      if ($1_1) {
       break block
      }
      HEAP32[$0_1 + 8 >> 2] = 1;
      HEAP32[$0_1 + 4 >> 2] = 0;
      $1_1 = 0;
      break block1;
     }
     HEAP32[$0_1 + 4 >> 2] = 0;
     break block2;
    }
    $2_1 = $86($1_1, 1);
    if (!$2_1) {
     HEAP32[$0_1 + 8 >> 2] = $1_1;
     HEAP32[$0_1 + 4 >> 2] = 1;
     break block2;
    }
    HEAP32[$0_1 + 8 >> 2] = $2_1;
    HEAP32[$0_1 + 4 >> 2] = $1_1;
    $1_1 = 0;
    break block1;
   }
   $1_1 = 1;
  }
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $15($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $3_1 = global$0 - 80 | 0;
  global$0 = $3_1;
  $0_1 = Math_imul($1_1, 112) + $0_1 | 0;
  $4_1 = HEAP32[$0_1 + 168 >> 2];
  HEAP32[$0_1 + 168 >> 2] = $2_1;
  $1_1 = 0;
  $5_1 = HEAPU8[$0_1 + 214 | 0];
  HEAP8[$0_1 + 214 | 0] = $5_1 - (($5_1 | 0) != 0);
  $6_1 = ($4_1 ^ -1) & $2_1;
  $4_1 = $6_1 & 4080;
  $5_1 = 0;
  while (1) {
   if ($4_1) {
    $4_1 = $4_1 - 1 & $4_1;
    $5_1 = $5_1 + 1 | 0;
    continue;
   }
   break;
  };
  $4_1 = HEAPU8[$0_1 + 203 | 0] + $5_1 | 0;
  HEAP8[$0_1 + 203 | 0] = $4_1 >>> 0 >= 255 ? 255 : $4_1;
  HEAP32[$3_1 + 72 >> 2] = 5;
  HEAP32[$3_1 + 76 >> 2] = 4;
  HEAP32[$3_1 + 64 >> 2] = 8;
  HEAP32[$3_1 + 68 >> 2] = 2048;
  HEAP32[$3_1 + 56 >> 2] = 7;
  HEAP32[$3_1 + 60 >> 2] = 1024;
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
  $5_1 = $0_1 + 204 | 0;
  $4_1 = $0_1 + 120 | 0;
  block : {
   while (1) {
    $0_1 = $1_1 + $3_1 | 0;
    $7_1 = HEAP32[$0_1 + 12 >> 2];
    if ($6_1 & $7_1) {
     $0_1 = HEAP32[$0_1 + 8 >> 2];
     if ($0_1 >>> 0 >= 9) {
      break block
     }
     HEAP8[$0_1 + $5_1 | 0] = ($7_1 | 0) == 4 ? 5 : 9;
    }
    $1_1 = $1_1 + 8 | 0;
    if (($1_1 | 0) != 72) {
     continue
    }
    break;
   };
   HEAP8[$3_1 + 20 | 0] = 1;
   HEAP32[$3_1 + 16 >> 2] = 2;
   HEAP8[$3_1 + 12 | 0] = 255;
   HEAP32[$3_1 + 8 >> 2] = 1;
   $2_1 = $2_1 & 8;
   $5_1 = $3_1 + 8 | 0;
   $1_1 = 0;
   while (1) {
    $0_1 = $1_1;
    block1 : {
     if ($2_1) {
      break block1
     }
     $1_1 = $5_1 + ($0_1 << 3) | 0;
     if (!($6_1 & HEAP32[$1_1 >> 2])) {
      break block1
     }
     $1_1 = HEAPU8[$1_1 + 4 | 0];
     block3 : {
      if (!(HEAPU8[$4_1 + 94 | 0] ? ($1_1 | 0) == HEAPU8[$4_1 + 93 | 0] : 0)) {
       HEAP8[$4_1 + 93 | 0] = $1_1;
       $1_1 = 13;
       break block3;
      }
      HEAP8[$4_1 + 96 | 0] = 6;
      HEAP8[$4_1 + 95 | 0] = $1_1;
      $1_1 = 0;
     }
     HEAP8[$4_1 + 94 | 0] = $1_1;
    }
    $1_1 = 1;
    if (!($0_1 & 1)) {
     continue
    }
    break;
   };
   global$0 = $3_1 + 80 | 0;
   return;
  }
  $125($0_1, 9, 1051120);
  wasm2js_trap();
 }
 
 function $16($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  $3_1 = global$0 + -64 | 0;
  global$0 = $3_1;
  $2_1 = Math_imul($1_1, 112) + $0_1 | 0;
  $5_1 = HEAPU8[$2_1 + 193 | 0];
  $4_1 = HEAPU8[$2_1 + 221 | 0];
  $6_1 = HEAPU8[$2_1 + 220 | 0];
  $12($3_1 + 12 | 0, $6_1);
  global$0 = $3_1 - -64 | 0;
  if (HEAPU8[$3_1 + 60 | 0] == 1) {
   $7_1 = $5_1 ? ($4_1 & 1 ? 1 : ($6_1 | 0) == 6 ? 2 : 1) : 1;
   $3_1 = HEAP32[$0_1 + 8 >> 2];
   block : {
    if (!$3_1) {
     $0_1 = 0;
     break block;
    }
    $2_1 = HEAP32[$0_1 + 4 >> 2];
    $0_1 = 0;
    while (1) {
     $5_1 = 0;
     block1 : {
      if (HEAPU8[$2_1 + 34 | 0] != ($1_1 | 0)) {
       break block1
      }
      $6_1 = HEAPU8[$2_1 + 35 | 0];
      $8_1 = $6_1 >>> 0 > 47;
      $4_1 = $6_1 & 31;
      if (($6_1 & 63) >>> 0 >= 32) {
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
      $5_1 = HEAPU8[$2_1 + 35 | 0];
      $5_1 = ($5_1 - 42 & 255) >>> 0 < 249 & ($5_1 & 254) != 46;
     }
     $2_1 = $2_1 + 40 | 0;
     $0_1 = $0_1 + $5_1 | 0;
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
 
 function $17($0_1, $1_1, $2_1) {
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
     $110($4_1, HEAP32[$3_1 + 12 >> 2]);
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
 
 function $18($0_1, $1_1, $2_1, $3_1, $4_1) {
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
     $110($5_1, HEAP32[$6_1 + 12 >> 2]);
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
 
 function $19($0_1, $1_1) {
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
     $5_1 = $4_1 >>> 0 > 47;
     $2_1 = $4_1 & 31;
     if (($4_1 & 63) >>> 0 >= 32) {
      $2_1 = 2609 >>> $2_1 | 0
     } else {
      $2_1 = ((1 << $2_1) - 1 & 2609) << 32 - $2_1 | 726552735 >>> $2_1
     }
     if (($5_1 | $2_1) & 1) {
      break block
     }
     $2_1 = HEAPU8[$0_1 + 35 | 0];
     if ($2_1 - 35 >>> 0 < 7) {
      break block
     }
     if ($2_1 - 46 >>> 0 <= 1) {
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
 
 function $20($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = Math_fround(0), wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $1_1 = Math_imul($1_1, 112) + $0_1 | 0;
  $3_1 = HEAPU8[$1_1 + 220 | 0];
  HEAP16[$1_1 + 226 >> 1] = 0;
  HEAP8[$1_1 + 194 | 0] = 0;
  (wasm2js_i32$0 = $1_1, wasm2js_i32$1 = $21($3_1, 19)), HEAP16[wasm2js_i32$0 + 176 >> 1] = wasm2js_i32$1;
  HEAP16[$1_1 + 174 >> 1] = 0;
  HEAP8[$1_1 + 217 | 0] = 19;
  HEAP8[$1_1 + 197 | 0] = 0;
  HEAP8[$1_1 + 206 | 0] = 0;
  HEAP16[$1_1 + 186 >> 1] = 34;
  HEAP32[$1_1 + 128 >> 2] = 0;
  HEAP32[$1_1 + 156 >> 2] = HEAP32[$1_1 + 156 >> 2] + 1;
  $2_1 = HEAP32[$1_1 + 144 >> 2] + 3 | 0;
  $2_1 = ($2_1 | 0) > 0 ? $2_1 : 0;
  HEAP32[$1_1 + 144 >> 2] = ($2_1 | 0) >= 100 ? 100 : $2_1;
  $1_1 = $1_1 + 120 | 0;
  block1 : {
   block2 : {
    switch ($3_1 | 0) {
    case 0:
     HEAP16[$1_1 + 60 >> 1] = 9;
     $4_1 = Math_fround(HEAP8[$1_1 + 72 | 0]);
     HEAPF32[$1_1 + 8 >> 2] = $4_1 + $4_1;
     break block1;
    case 3:
     break block2;
    default:
     break block1;
    };
   }
   HEAPF32[$1_1 + 8 >> 2] = Math_fround(HEAP8[$1_1 + 72 | 0]) * Math_fround(2.5999999046325684);
  }
  $17($0_1, 1050892, 12);
 }
 
 function $21($0_1, $1_1) {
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
       $12($3_1 + 12 | 0, $0_1);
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
       $2_1 = $24($0_1);
       break block4;
      case 19:
       $2_1 = 72;
       break block4;
      case 20:
      case 21:
      case 22:
       $2_1 = $23($0_1, $1_1);
       break block4;
      case 12:
       break block8;
      default:
       break block4;
      };
     }
     $2_1 = HEAPU16[(($0_1 & 255) << 1) + 1055198 >> 1];
     break block4;
    }
    $12($3_1 + 12 | 0, $0_1);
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
   HEAP16[$1_1 + 4 >> 1] = HEAPU16[$0_1 + 1055162 >> 1];
   HEAP16[$1_1 + 2 >> 1] = HEAPU16[$0_1 + 1055126 >> 1];
   HEAP16[$1_1 >> 1] = HEAPU16[$0_1 + 1055090 >> 1];
   $2_1 = (HEAPU16[$3_1 + 14 >> 1] + Math_imul(HEAPU16[$3_1 + 16 >> 1], HEAPU16[$3_1 + 12 >> 1]) | 0) + 16 | 0;
  }
  global$0 = $3_1 - -64 | 0;
  return $2_1;
 }
 
 function $22($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $4_1 = Math_imul($1_1, 112) + $0_1 | 0;
  $3_1 = $4_1 + 120 | 0;
  block1 : {
   block : {
    if (!HEAPU8[$4_1 + 221 | 0]) {
     $4_1 = HEAPU8[$4_1 + 193 | 0];
     break block;
    }
    $4_1 = HEAPU8[$3_1 + 73 | 0];
    if (HEAP8[$3_1 + 103 | 0] & 1 ? $4_1 : 0) {
     break block
    }
    $2_1 = HEAPU8[$3_1 + 99 | 0];
    HEAP16[$3_1 + 106 >> 1] = 0;
    HEAP8[$3_1 + 74 | 0] = 0;
    (wasm2js_i32$0 = $3_1, wasm2js_i32$1 = $23($2_1, 29)), HEAP16[wasm2js_i32$0 + 56 >> 1] = wasm2js_i32$1;
    HEAP16[$3_1 + 54 >> 1] = 0;
    HEAP8[$3_1 + 97 | 0] = 29;
    HEAP8[$3_1 + 77 | 0] = 0;
    HEAP32[$3_1 + 84 >> 2] = 0;
    HEAP32[$3_1 + 88 >> 2] = 0;
    HEAP32[$3_1 + 24 >> 2] = 0;
    HEAP8[$3_1 + 92 | 0] = 0;
    HEAP32[$3_1 + 8 >> 2] = 0;
    HEAP32[$3_1 + 36 >> 2] = HEAP32[$3_1 + 36 >> 2] + 1;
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
    $2_1 = HEAPU8[$3_1 + 99 | 0];
    HEAP16[$3_1 + 106 >> 1] = 0;
    HEAP8[$3_1 + 74 | 0] = 0;
    (wasm2js_i32$0 = $3_1, wasm2js_i32$1 = $24($2_1)), HEAP16[wasm2js_i32$0 + 56 >> 1] = wasm2js_i32$1;
    HEAP16[$3_1 + 54 >> 1] = 0;
    HEAP8[$3_1 + 97 | 0] = 25;
    HEAP8[$3_1 + 77 | 0] = 0;
    HEAP32[$3_1 + 84 >> 2] = 0;
    HEAP32[$3_1 + 88 >> 2] = 0;
    HEAP32[$3_1 + 24 >> 2] = 0;
    HEAP8[$3_1 + 92 | 0] = 0;
    HEAP32[$3_1 + 8 >> 2] = 0;
    HEAP32[$3_1 + 36 >> 2] = HEAP32[$3_1 + 36 >> 2] + 1;
    $4_1 = 14;
    $5_1 = 34;
    $2_1 = 24;
    break block1;
   }
   block3 : {
    if (!$4_1) {
     break block3
    }
    if (!(HEAP8[$3_1 + 103 | 0] & 1)) {
     break block3
    }
    $2_1 = $25($3_1, 30);
    HEAP16[$3_1 + 106 >> 1] = 0;
    HEAP8[$3_1 + 74 | 0] = 0;
    HEAP16[$3_1 + 56 >> 1] = $2_1;
    HEAP16[$3_1 + 54 >> 1] = 0;
    HEAP8[$3_1 + 97 | 0] = 30;
    HEAP8[$3_1 + 77 | 0] = 0;
    HEAP32[$3_1 + 84 >> 2] = 0;
    HEAP32[$3_1 + 88 >> 2] = 0;
    HEAP32[$3_1 + 24 >> 2] = 0;
    HEAP8[$3_1 + 92 | 0] = 0;
    HEAP32[$3_1 + 8 >> 2] = 0;
    HEAP32[$3_1 + 36 >> 2] = HEAP32[$3_1 + 36 >> 2] + 1;
    $4_1 = 14;
    $5_1 = 38;
    $2_1 = 24;
    break block1;
   }
   $2_1 = HEAPU8[$3_1 + 99 | 0];
   HEAP16[$3_1 + 106 >> 1] = 0;
   HEAP8[$3_1 + 74 | 0] = 0;
   (wasm2js_i32$0 = $3_1, wasm2js_i32$1 = $21($2_1, 10)), HEAP16[wasm2js_i32$0 + 56 >> 1] = wasm2js_i32$1;
   HEAP16[$3_1 + 54 >> 1] = 0;
   HEAP8[$3_1 + 97 | 0] = 10;
   HEAP8[$3_1 + 77 | 0] = 0;
   HEAP32[$3_1 + 84 >> 2] = 0;
   HEAP32[$3_1 + 88 >> 2] = 0;
   HEAP32[$3_1 + 24 >> 2] = 0;
   HEAP8[$3_1 + 92 | 0] = 0;
   HEAP32[$3_1 + 8 >> 2] = 0;
   HEAP32[$3_1 + 36 >> 2] = HEAP32[$3_1 + 36 >> 2] + 1;
   $4_1 = 8;
   $5_1 = 34;
   $2_1 = ($2_1 | 0) == 6 ? 38 : 16;
  }
  HEAP16[$3_1 + 60 >> 1] = $2_1;
  HEAP8[$0_1 + 440 | 0] = $1_1;
  HEAP8[$0_1 + 439 | 0] = $5_1;
  HEAP8[$0_1 + 438 | 0] = $4_1;
  $18($0_1, 5, HEAPF32[$3_1 >> 2], Math_fround(HEAPF32[$3_1 + 4 >> 2] + Math_fround(-42.0)), 24);
  $17($0_1, 1051205, 11);
 }
 
 function $23($0_1, $1_1) {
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
            $32($3_1, $0_1);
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
           $13($2_1 + 2 | 0, $0_1);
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
 
 function $24($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $35($1_1 + 10 | 0, $0_1);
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
 
 function $25($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0;
  $4_1 = global$0 - 16 | 0;
  global$0 = $4_1;
  block4 : {
   if (($1_1 & 255) != 30) {
    $2_1 = $45($0_1, $1_1) & 255;
    block : {
     if (!$2_1) {
      break block
     }
     if (($1_1 - 17 & 255) >>> 0 < 2) {
      break block
     }
     block3 : {
      switch ($2_1 - 2 | 0) {
      case 0:
       $3_1 = $1_1 - 7 & 247 ? 4 : 2;
       break block;
      case 3:
       $3_1 = $1_1 - 7 & 247 ? -3 : -1;
       break block;
      case 5:
       break block3;
      default:
       break block;
      };
     }
     $3_1 = $1_1 - 8 & 247 ? 0 : 3;
    }
    $2_1 = $1_1 - 9 & 255;
    if ($2_1 >>> 0 <= 21) {
     $2_1 = HEAP32[($2_1 << 2) + 1054660 >> 2]
    } else {
     $2_1 = 98
    }
    $1_1 = $21(HEAPU8[$2_1 + $0_1 | 0], $1_1) + $3_1 | 0;
    break block4;
   }
   $28($4_1 + 4 | 0, $0_1);
   if (HEAPU16[$4_1 + 4 >> 1] == 65535) {
    $1_1 = 0;
    break block4;
   }
   $3_1 = HEAPU16[$4_1 + 12 >> 1] | HEAPU16[$4_1 + 14 >> 1] << 16;
   $0_1 = $3_1 >>> 16 | 0;
   $1_1 = 70;
   block7 : {
    switch (($3_1 & 255) - 1 | 0) {
    default:
     $1_1 = Math_imul($0_1, 18) + 30 | 0;
     break block4;
    case 0:
     $1_1 = Math_imul(($3_1 & 65280) >>> 8 | 0, 10) + 40 | 0;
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
  global$0 = $4_1 + 16 | 0;
  return $1_1;
 }
 
 function $26($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1) {
  var $8_1 = 0;
  $8_1 = HEAP32[$0_1 + 8 >> 2];
  if (($8_1 | 0) == HEAP32[$0_1 >> 2]) {
   $30($0_1)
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
   $1_1 = 46086 >>> $1_1 | 0
  } else {
   $1_1 = ((1 << $1_1) - 1 & 46086) << 32 - $1_1 | 9984 >>> $1_1
  }
  HEAP8[$8_1 + 38 | 0] = $1_1 & 1;
  $17($0_1, 1051195, 10);
 }
 
 function $27($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = Math_fround(0), $7_1 = Math_fround(0), $8_1 = Math_fround(0), $9_1 = 0, $10_1 = 0, $11_1 = Math_fround(0), $12_1 = 0, $13_1 = Math_fround(0);
  $4_1 = global$0 + -64 | 0;
  global$0 = $4_1;
  $9_1 = 120;
  $3_1 = Math_imul($1_1, 112) + $0_1 | 0;
  $2_1 = $3_1 + 120 | 0;
  $12_1 = HEAP8[$3_1 + 192 | 0];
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
                  $3_1 = HEAPU8[$3_1 + 220 | 0];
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
                 $12($4_1 + 12 | 0, 2);
                 $3_1 = HEAP32[$4_1 + 44 >> 2];
                 $9_1 = 62;
                 $6_1 = Math_fround(14.0);
                 $7_1 = Math_fround(10.5);
                 $5_1 = 0;
                 if (!HEAPU8[$2_1 + 73 | 0]) {
                  break block10
                 }
                 $10_1 = 1;
                 if (HEAP8[$2_1 + 101 | 0] & 1) {
                  break block10
                 }
                 $3_1 = (Math_imul($3_1, 3) | 0) / 4 | 0;
                 break block11;
                }
                $12($4_1 + 12 | 0, 4);
                $3_1 = HEAP32[$4_1 + 44 >> 2];
                $9_1 = 100;
                $7_1 = Math_fround(6.400000095367432);
                $10_1 = 1;
                if (!HEAPU8[$2_1 + 73 | 0]) {
                 break block12
                }
                $5_1 = 1;
                if (HEAP8[$2_1 + 101 | 0] & 1) {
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
           $12($4_1 + 12 | 0, $3_1);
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
         $12($4_1 + 12 | 0, $3_1);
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
      $12($4_1 + 12 | 0, $3_1);
      $3_1 = HEAP32[$4_1 + 44 >> 2];
      break block11;
     }
     $5_1 = 1;
     $6_1 = Math_fround(24.0);
     break block11;
    }
    $10_1 = 1;
   }
   $11_1 = Math_fround(HEAPF32[$2_1 + 4 >> 2] + Math_fround(-44.0));
  }
  $13_1 = HEAPF32[$2_1 >> 2];
  $2_1 = HEAP32[$0_1 + 8 >> 2];
  if (($2_1 | 0) == HEAP32[$0_1 >> 2]) {
   $30($0_1)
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
  $17($0_1, 1051195, 10);
  global$0 = $4_1 - -64 | 0;
 }
 
 function $28($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $2_1 = global$0 - 32 | 0;
  global$0 = $2_1;
  block1 : {
   if (!(HEAP8[$1_1 + 103 | 0] & 1 ? HEAPU8[$1_1 + 73 | 0] : 0)) {
    HEAP16[$0_1 >> 1] = 65535;
    break block1;
   }
   $3_1 = $2_1 + 8 | 0;
   $65($3_1, HEAPU8[$1_1 + 99 | 0]);
   $5_1 = HEAPU16[$2_1 + 28 >> 1] | HEAPU16[$2_1 + 30 >> 1] << 16;
   $6_1 = HEAPU16[$2_1 + 16 >> 1] | HEAPU16[$2_1 + 18 >> 1] << 16;
   $4_1 = HEAPU8[$1_1 + 101 | 0];
   $65($3_1, HEAPU8[$1_1 + 100 | 0]);
   $1_1 = $4_1 ? $3_1 : $2_1 + 20 | 0;
   $3_1 = HEAP32[$1_1 >> 2];
   $1_1 = HEAP32[$1_1 + 4 >> 2];
   $4_1 = $4_1 ? $6_1 : $5_1;
   HEAP16[$0_1 + 8 >> 1] = $4_1;
   HEAP16[$0_1 + 10 >> 1] = $4_1 >>> 16;
   HEAP16[$0_1 >> 1] = $3_1;
   HEAP16[$0_1 + 2 >> 1] = $3_1 >>> 16;
   HEAP16[$0_1 + 4 >> 1] = $1_1;
   HEAP16[$0_1 + 6 >> 1] = $1_1 >>> 16;
  }
  global$0 = $2_1 + 32 | 0;
 }
 
 function $29($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $28($1_1 + 4 | 0, $0_1);
  block1 : {
   if (!(!HEAPU8[$1_1 + 12 | 0] & HEAPU16[$1_1 + 4 >> 1] != 65535)) {
    break block1
   }
   $2_1 = HEAPU16[$0_1 + 54 >> 1];
   if ($2_1 >>> 0 < 6) {
    break block1
   }
   if (HEAPU8[$0_1 + 97 | 0] != 30) {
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
 
 function $30($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $8($1_1 + 8 | 0, $0_1, HEAP32[$0_1 >> 2], 1, 4, 40);
  $0_1 = HEAP32[$1_1 + 8 >> 2];
  if (($0_1 | 0) != -1) {
   $110($0_1, HEAP32[$1_1 + 12 >> 2]);
   wasm2js_trap();
  }
  global$0 = $1_1 + 16 | 0;
 }
 
 function $31($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  block2 : {
   block1 : {
    block : {
     $3_1 = HEAPU8[$0_1 + 97 | 0];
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
    $32($4_1, HEAPU8[$0_1 + 100 | 0]);
    if (HEAPU8[(($3_1 | 0) == 28 ? 4 : 0) + $4_1 | 0] != 5) {
     break block2
    }
    $2_1 = (HEAPU16[$0_1 + 54 >> 1] - 10 & 65535) >>> 0 < 18;
    break block2;
   }
   $13($1_1 + 2 | 0, HEAPU8[$0_1 + 99 | 0]);
   if (HEAPU16[$1_1 + 2 >> 1] != 3) {
    break block2
   }
   $0_1 = HEAPU16[$0_1 + 54 >> 1];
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
 
 function $32($0_1, $1_1) {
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
 
 function $33($0_1, $1_1) {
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
 
 function $34($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $33($1_1 + 4 | 0, $0_1);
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
   $140(1052884);
   wasm2js_trap();
  }
  global$0 = $1_1 + 16 | 0;
  return $0_1;
 }
 
 function $35($0_1, $1_1) {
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
 
 function $36($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0;
  block1 : {
   $2_1 = $0_1 + 120 | 0;
   $0_1 = $2_1 + Math_imul($1_1 ^ 1, 112) | 0;
   block : {
    if (!(HEAPF32[$0_1 + 4 >> 2] >= Math_fround(295.5))) {
     break block
    }
    if (!(HEAPF32[$0_1 + 12 >> 2] >= Math_fround(0.0))) {
     break block
    }
    if (HEAPU16[$0_1 + 60 >> 1]) {
     break block
    }
    $3_1 = HEAPU8[$0_1 + 97 | 0] - 5 & 255;
    if ($3_1 >>> 0 >= 26) {
     break block1
    }
    if (!(51839969 >>> $3_1 & 1)) {
     break block1
    }
   }
   return 0;
  }
  return Math_fround(Math_abs(Math_fround(HEAPF32[Math_imul($1_1, 112) + $2_1 >> 2] - HEAPF32[$0_1 >> 2]))) <= Math_fround(66.0);
 }
 
 function $37($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0;
  $6_1 = 100;
  $7_1 = 100;
  if ($44($0_1, 10)) {
   $7_1 = (Math_imul(HEAP32[$0_1 + 16 >> 2], 100) | 0) < (Math_imul(HEAP32[$0_1 + 20 >> 2], 45) | 0) ? 118 : 100
  }
  $10_1 = HEAPU8[$0_1 + 101 | 0];
  $5_1 = HEAPU8[$0_1 + 98 | 0];
  $2_1 = HEAPU8[$0_1 + 99 | 0];
  $3_1 = HEAPU8[$0_1 + 100 | 0];
  if (!(($5_1 | 0) == ($2_1 | 0) & ($3_1 | 0) == ($5_1 | 0))) {
   $1_1 = (Math_imul((HEAP32[Math_imul($3_1, 12) + 1050912 >> 2] + (HEAP32[Math_imul($2_1, 12) + 1050904 >> 2] + HEAP32[Math_imul($5_1, 12) + 1050908 >> 2] | 0) | 0) + 1e3 | 0, $1_1) + 500 | 0) / 1e3 | 0
  }
  $5_1 = $1_1;
  $8_1 = HEAPU8[$0_1 + 73 | 0];
  $1_1 = $8_1 - 1 | 0;
  if ($1_1 >>> 0 <= 2) {
   $6_1 = HEAP32[Math_imul($1_1, 12) + 1051692 >> 2]
  }
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  $1_1 = 100;
  block : {
   if (!HEAPU8[$0_1 + 73 | 0]) {
    break block
   }
   if (!(HEAP8[$0_1 + 103 | 0] & 1)) {
    break block
   }
   $3_1 = $2_1 + 4 | 0;
   $4_1 = HEAPU8[$0_1 + 99 | 0] | HEAPU8[$0_1 + 98 | 0] << 8 | HEAPU8[$0_1 + 100 | 0] << 16;
   $1_1 = global$0 - 48 | 0;
   global$0 = $1_1;
   HEAP32[$1_1 + 12 >> 2] = $0_1;
   HEAP16[$1_1 + 16 >> 1] = $4_1;
   HEAP8[$1_1 + 18 | 0] = $4_1 >>> 16;
   $0_1 = $1_1 + 16 | 0;
   HEAP32[$1_1 + 28 >> 2] = $0_1 | 3;
   HEAP32[$1_1 + 20 >> 2] = $0_1;
   HEAP32[$1_1 + 24 >> 2] = $1_1 + 12;
   HEAP32[$1_1 + 44 >> 2] = $1_1 + 20;
   $0_1 = 0;
   while (1) {
    $4_1 = HEAP32[$1_1 + 44 >> 2];
    $9_1 = HEAP32[$4_1 >> 2];
    HEAP32[$4_1 >> 2] = $9_1 + 1;
    HEAP32[($1_1 + 32 | 0) + $0_1 >> 2] = HEAP32[(HEAPU8[$9_1 | 0] << 2) + (HEAPU8[HEAP32[HEAP32[$4_1 + 4 >> 2] >> 2] + 101 | 0] ? 1055764 : 1055836) >> 2];
    $0_1 = $0_1 + 4 | 0;
    if (($0_1 | 0) != 12) {
     continue
    }
    break;
   };
   HEAP32[$3_1 + 8 >> 2] = HEAP32[$1_1 + 40 >> 2];
   $0_1 = HEAP32[$1_1 + 36 >> 2];
   HEAP32[$3_1 >> 2] = HEAP32[$1_1 + 32 >> 2];
   HEAP32[$3_1 + 4 >> 2] = $0_1;
   global$0 = $1_1 + 48 | 0;
   $0_1 = 0;
   $1_1 = 0;
   while (1) {
    $1_1 = HEAP32[($2_1 + 4 | 0) + $0_1 >> 2] + $1_1 | 0;
    $0_1 = $0_1 + 4 | 0;
    if (($0_1 | 0) != 12) {
     continue
    }
    break;
   };
   $1_1 = ($1_1 | 0) / 3 | 0;
  }
  global$0 = $2_1 + 16 | 0;
  return (Math_imul((Math_imul((Math_imul((Math_imul($5_1, $6_1) | 0) / 100 | 0, $7_1) | 0) / 100 | 0, $8_1 ? ($10_1 & 1 ? 108 : 100) : 100) | 0) / 100 | 0, $1_1) | 0) / 100 | 0;
 }
 
 function $38($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $5_1 = $0_1 + 120 | 0;
  $0_1 = $5_1 + Math_imul($1_1, 112) | 0;
  $4_1 = HEAPU8[$0_1 + 73 | 0];
  if ($4_1 >>> 0 <= 2) {
   $1_1 = HEAP32[$0_1 + 28 >> 2] + Math_imul(HEAP32[($4_1 << 2) + 1051680 >> 2], ($3_1 << 3) / 10 | 0) | 0;
   $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
   HEAP32[$0_1 + 28 >> 2] = ($1_1 | 0) >= 1e3 ? 1e3 : $1_1;
  }
  $6_1 = Math_imul($3_1, 12);
  $1_1 = Math_imul($2_1, 112) + $5_1 | 0;
  $2_1 = HEAPU8[$1_1 + 73 | 0];
  if ($2_1 >>> 0 <= 2) {
   $2_1 = HEAP32[$1_1 + 28 >> 2] + Math_imul(HEAP32[($2_1 << 2) + 1051680 >> 2], ($6_1 | 0) / 10 | 0) | 0;
   $2_1 = ($2_1 | 0) > 0 ? $2_1 : 0;
   HEAP32[$1_1 + 28 >> 2] = ($2_1 | 0) >= 1e3 ? 1e3 : $2_1;
  }
  block : {
   if (!$4_1) {
    break block
   }
   if (HEAP8[$0_1 + 101 | 0] & 1) {
    break block
   }
   if (HEAPU8[$0_1 + 99 | 0] != 5) {
    break block
   }
   $2_1 = HEAP32[$0_1 + 16 >> 2];
   if (($2_1 | 0) <= 0) {
    break block
   }
   $4_1 = HEAP32[$0_1 + 20 >> 2];
   $2_1 = $2_1 + ((Math_imul($3_1, 10) | 0) / 100 | 0) | 0;
   HEAP32[$0_1 + 16 >> 2] = ($2_1 | 0) > ($4_1 | 0) ? $4_1 : $2_1;
  }
  block1 : {
   if (!$44($0_1, 0)) {
    break block1
   }
   $2_1 = HEAP32[$0_1 + 16 >> 2];
   if (($2_1 | 0) <= 0) {
    break block1
   }
   $4_1 = HEAP32[$0_1 + 20 >> 2];
   $2_1 = $2_1 + (($6_1 | 0) / 100 | 0) | 0;
   HEAP32[$0_1 + 16 >> 2] = ($2_1 | 0) > ($4_1 | 0) ? $4_1 : $2_1;
  }
  if ($44($0_1, 5)) {
   $2_1 = HEAP32[$0_1 + 24 >> 2] + 14 | 0;
   $2_1 = ($2_1 | 0) > 0 ? $2_1 : 0;
   HEAP32[$0_1 + 24 >> 2] = ($2_1 | 0) >= 100 ? 100 : $2_1;
  }
  if ($44($0_1, 3)) {
   $0_1 = HEAP32[$1_1 + 32 >> 2] + (($3_1 << 4) / 100 | 0) | 0;
   HEAP32[$1_1 + 32 >> 2] = ($0_1 | 0) >= 70 ? 70 : $0_1;
  }
 }
 
 function $39($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = Math_fround(0);
  $5_1 = global$0 + -64 | 0;
  global$0 = $5_1;
  $6_1 = $2_1 & 8;
  $4_1 = Math_imul($1_1, 112) + $0_1 | 0;
  $3_1 = $4_1 + 120 | 0;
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
               $7_1 = HEAPF32[$4_1 + 124 >> 2];
               if (!($7_1 >= Math_fround(295.5) & HEAPF32[$4_1 + 132 >> 2] >= Math_fround(0.0))) {
                $4_1 = 0;
                if (HEAPU8[$3_1 + 108 | 0]) {
                 break block1
                }
                $2_1 = HEAPU8[$3_1 + 86 | 0];
                if (!$2_1) {
                 break block2
                }
                if (!($7_1 < Math_fround(270.0))) {
                 break block2
                }
                if (HEAPU16[$3_1 + 66 >> 1]) {
                 break block2
                }
                if ($6_1) {
                 break block3
                }
                if (HEAPU8[$3_1 + 101 | 0] != 1) {
                 break block4
                }
                break block3;
               }
               block5 : {
                if (HEAP32[$3_1 + 24 >> 2] < 100) {
                 break block5
                }
                if (HEAPU8[$3_1 + 88 | 0]) {
                 break block6
                }
                if (!HEAPU8[$3_1 + 86 | 0]) {
                 break block5
                }
                if (HEAPU8[$3_1 + 87 | 0]) {
                 break block6
                }
               }
               if (HEAPU8[$3_1 + 101 | 0]) {
                break block7
               }
               if (!HEAPU8[$3_1 + 86 | 0]) {
                break block8
               }
               if (HEAPU16[$3_1 + 66 >> 1]) {
                break block8
               }
               if ($6_1) {
                break block9
               }
               if (!$16($0_1, $1_1)) {
                break block8
               }
               $40($0_1, $1_1);
               $4_1 = 1;
               break block1;
              }
              $12($5_1 + 12 | 0, HEAPU8[$3_1 + 100 | 0]);
              if (!HEAPU8[$5_1 + 60 | 0]) {
               break block3
              }
              break block2;
             }
             $22($0_1, $1_1, $2_1);
             $4_1 = 1;
             break block1;
            }
            if (!$19($0_1, $1_1)) {
             break block8
            }
            $20($0_1, $1_1);
            $4_1 = 1;
            break block1;
           }
           $4_1 = ($6_1 | 0) != 0;
           if ($41($0_1, $1_1, $4_1)) {
            break block10
           }
          }
          if (!HEAPU8[$3_1 + 85 | 0]) {
           if (!HEAPU8[$3_1 + 84 | 0]) {
            $4_1 = 0;
            break block1;
           }
           $4_1 = 1;
           HEAP8[$3_1 + 75 | 0] = 1;
           $42($0_1, $1_1, $6_1 ? 15 : 7);
           break block1;
          }
          if (!($2_1 & 3)) {
           break block11
          }
          if ($6_1) {
           break block12
          }
          if (!$36($0_1, $1_1)) {
           break block13
          }
          HEAP8[$3_1 + 97 | 0] = 20;
          HEAP8[$3_1 + 85 | 0] = 0;
          HEAP16[$3_1 + 106 >> 1] = 0;
          HEAP8[$3_1 + 74 | 0] = 0;
          HEAP16[$3_1 + 54 >> 1] = 0;
          HEAP16[$3_1 + 56 >> 1] = 30;
          HEAP8[$3_1 + 77 | 0] = 0;
          HEAP32[$3_1 + 8 >> 2] = 0;
          $4_1 = 1;
          HEAP32[$3_1 + 36 >> 2] = HEAP32[$3_1 + 36 >> 2] + 1;
          HEAP8[$3_1 + 78 | 0] = $2_1 & 2 ? 1 : -1;
          $17($0_1, 1050876, 12);
          break block1;
         }
         $43($0_1, $1_1, $4_1);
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
     $42($0_1, $1_1, $2_1);
     $4_1 = 1;
     break block1;
    }
    $33($5_1 + 12 | 0, HEAPU8[$3_1 + 100 | 0]);
    if (HEAPU16[$5_1 + 12 >> 1] == 3) {
     if (!$16($0_1, $1_1)) {
      break block2
     }
    }
    HEAP16[$3_1 + 106 >> 1] = 0;
    HEAP8[$3_1 + 74 | 0] = 0;
    HEAP16[$3_1 + 54 >> 1] = 0;
    HEAP16[$3_1 + 56 >> 1] = 72;
    HEAP8[$3_1 + 97 | 0] = 26;
    HEAP8[$3_1 + 77 | 0] = 0;
    $4_1 = 1;
    HEAP8[$3_1 + 108 | 0] = 1;
    HEAP8[$3_1 + 86 | 0] = 0;
    HEAP16[$3_1 + 66 >> 1] = 40;
    HEAP32[$3_1 + 12 >> 2] = -1069547520;
    HEAP32[$3_1 + 36 >> 2] = HEAP32[$3_1 + 36 >> 2] + 1;
    HEAPF32[$3_1 + 8 >> 2] = HEAPF32[$3_1 + 8 >> 2] * Math_fround(.30000001192092896);
    $1_1 = HEAP32[$3_1 + 24 >> 2] + 3 | 0;
    $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
    HEAP32[$3_1 + 24 >> 2] = ($1_1 | 0) >= 100 ? 100 : $1_1;
    $17($0_1, 1050892, 12);
    break block1;
   }
   block15 : {
    if (!HEAPU8[$3_1 + 85 | 0]) {
     if (HEAPU8[$3_1 + 84 | 0]) {
      break block15
     }
     if ($6_1) {
      break block1
     }
     if (!$2_1) {
      break block1
     }
     if (HEAPU16[$3_1 + 66 >> 1]) {
      break block1
     }
     $12($5_1 + 12 | 0, HEAPU8[$3_1 + 100 | 0]);
     if (HEAPU8[$5_1 + 60 | 0] != 1) {
      break block1
     }
     if (HEAPU8[$3_1 + 101 | 0]) {
      break block1
     }
     if (!$16($0_1, $1_1)) {
      break block1
     }
     $4_1 = 1;
     HEAP8[$3_1 + 108 | 0] = 1;
     $40($0_1, $1_1);
     break block1;
    }
    $42($0_1, $1_1, 18);
    $4_1 = 1;
    break block1;
   }
   $42($0_1, $1_1, 17);
   $4_1 = 1;
  }
  global$0 = $5_1 - -64 | 0;
  return $4_1;
 }
 
 function $40($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = Math_fround(0);
  $3_1 = global$0 - 112 | 0;
  global$0 = $3_1;
  $1_1 = Math_imul($1_1, 112) + $0_1 | 0;
  $4_1 = HEAPU8[$1_1 + 220 | 0];
  $12($3_1 + 8 | 0, $4_1);
  $2_1 = 42;
  if (($4_1 | 0) != 13) {
   $12($3_1 + 60 | 0, $4_1);
   $2_1 = HEAPU8[$3_1 + 108 | 0] ? 32 : 34;
  }
  $1_1 = $1_1 + 120 | 0;
  HEAP16[$1_1 + 106 >> 1] = 0;
  HEAP8[$1_1 + 74 | 0] = 0;
  HEAP16[$1_1 + 56 >> 1] = $2_1;
  HEAP16[$1_1 + 54 >> 1] = 0;
  HEAP8[$1_1 + 97 | 0] = 9;
  HEAP8[$1_1 + 77 | 0] = 0;
  HEAP8[$1_1 + 86 | 0] = 0;
  HEAP16[$1_1 + 66 >> 1] = 28;
  HEAP32[$1_1 + 36 >> 2] = HEAP32[$1_1 + 36 >> 2] + 1;
  $2_1 = HEAP32[$1_1 + 24 >> 2] + 3 | 0;
  $2_1 = ($2_1 | 0) > 0 ? $2_1 : 0;
  HEAP32[$1_1 + 24 >> 2] = ($2_1 | 0) >= 100 ? 100 : $2_1;
  $5_1 = HEAPF32[$3_1 + 48 >> 2];
  block1 : {
   if (!(!(HEAP8[$3_1 + 56 | 0] & 1) & $5_1 > Math_fround(0.0))) {
    if (!(HEAPF32[$1_1 + 4 >> 2] >= Math_fround(295.5))) {
     break block1
    }
    if (!(HEAPF32[$1_1 + 12 >> 2] >= Math_fround(0.0))) {
     break block1
    }
    HEAPF32[$1_1 + 8 >> 2] = HEAPF32[$1_1 + 8 >> 2] * Math_fround(.20000000298023224);
    break block1;
   }
   HEAPF32[$1_1 + 8 >> 2] = $5_1 * Math_fround(HEAP8[$1_1 + 72 | 0]);
   if ($4_1) {
    break block1
   }
   HEAP32[$1_1 + 12 >> 2] = -1063256064;
  }
  $17($0_1, 1050892, 12);
  global$0 = $3_1 + 112 | 0;
 }
 
 function $41($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $4_1 = global$0 - 16 | 0;
  global$0 = $4_1;
  $3_1 = Math_imul($1_1, 112) + $0_1 | 0;
  block : {
   if (!HEAPU8[$3_1 + 206 | 0]) {
    break block
   }
   $3_1 = $3_1 + 120 | 0;
   if (HEAPU16[$3_1 + 66 >> 1]) {
    break block
   }
   $5_1 = $4_1 + 8 | 0;
   $32($5_1, HEAPU8[$3_1 + 100 | 0]);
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
 
 function $42($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $1_1 = Math_imul($1_1, 112) + $0_1 | 0;
  $3_1 = $1_1 + 120 | 0;
  $4_1 = $25($3_1, $2_1);
  HEAP16[$1_1 + 226 >> 1] = 0;
  HEAP8[$1_1 + 194 | 0] = 0;
  HEAP16[$1_1 + 176 >> 1] = $4_1;
  HEAP16[$1_1 + 174 >> 1] = 0;
  HEAP8[$1_1 + 217 | 0] = $2_1;
  HEAP8[$1_1 + 197 | 0] = 0;
  HEAP32[$1_1 + 156 >> 2] = HEAP32[$1_1 + 156 >> 2] + 1;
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
  HEAP8[($3_1 + $4_1 | 0) + 84 | 0] = 0;
  block8 : {
   block7 : {
    switch ($5_1 - 7 | 0) {
    default:
     HEAP8[$3_1 + 108 | 0] = 1;
     break block8;
    case 0:
     HEAPF32[$3_1 + 8 >> 2] = Math_fround(HEAP8[$3_1 + 72 | 0]) * Math_fround(2.200000047683716);
     break block8;
    case 1:
     HEAPF32[$3_1 + 8 >> 2] = Math_fround(HEAP8[$3_1 + 72 | 0]) * Math_fround(3.4000000953674316);
     block10 : {
      block9 : {
       if (!HEAPU8[$3_1 + 73 | 0]) {
        break block9
       }
       $4_1 = 1;
       if (HEAP8[$3_1 + 101 | 0] & 1) {
        break block9
       }
       if (HEAPU8[$3_1 + 99 | 0] == 10) {
        break block10
       }
      }
      $4_1 = $44($3_1, 1);
     }
     HEAP8[$3_1 + 77 | 0] = $4_1;
     break block8;
    case 8:
     HEAPF32[$3_1 + 8 >> 2] = Math_fround(HEAP8[$3_1 + 72 | 0]) * Math_fround(1.399999976158142);
     break block8;
    case 9:
     break block7;
    };
   }
   HEAPF32[$3_1 + 8 >> 2] = Math_fround(HEAP8[$3_1 + 72 | 0]) * Math_fround(1.7999999523162842);
  }
  $4_1 = 1050876;
  block11 : {
   if (!$1_1) {
    break block11
   }
   $4_1 = 1050864;
   if (!(HEAPF32[$3_1 + 4 >> 2] >= Math_fround(295.5))) {
    break block11
   }
   if (!(HEAPF32[$3_1 + 12 >> 2] >= Math_fround(0.0))) {
    break block11
   }
   if (($45($3_1, $2_1) & 255) != 3) {
    break block11
   }
   $1_1 = HEAPU8[$0_1 + 438 | 0];
   HEAP8[$0_1 + 438 | 0] = $1_1 >>> 0 <= 5 ? 5 : $1_1;
  }
  $17($0_1, $4_1, 12);
 }
 
 function $43($0_1, $1_1, $2_1) {
  var $3_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $1_1 = Math_imul($1_1, 112) + $0_1 | 0;
  $3_1 = HEAPU8[$1_1 + 220 | 0];
  HEAP16[$1_1 + 226 >> 1] = 0;
  HEAP8[$1_1 + 194 | 0] = 0;
  $2_1 = $2_1 ? 28 : 27;
  (wasm2js_i32$0 = $1_1, wasm2js_i32$1 = $23($3_1, $2_1)), HEAP16[wasm2js_i32$0 + 176 >> 1] = wasm2js_i32$1;
  HEAP16[$1_1 + 174 >> 1] = 0;
  HEAP8[$1_1 + 217 | 0] = $2_1;
  HEAP8[$1_1 + 197 | 0] = 0;
  HEAP8[$1_1 + 206 | 0] = 0;
  HEAP16[$1_1 + 186 >> 1] = 34;
  HEAP32[$1_1 + 156 >> 2] = HEAP32[$1_1 + 156 >> 2] + 1;
  HEAPF32[$1_1 + 128 >> 2] = HEAPF32[$1_1 + 128 >> 2] * Math_fround(.20000000298023224);
  $2_1 = $1_1;
  $1_1 = HEAP32[$1_1 + 144 >> 2] + 3 | 0;
  $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
  HEAP32[$2_1 + 144 >> 2] = ($1_1 | 0) >= 100 ? 100 : $1_1;
  $17($0_1, 1050892, 12);
 }
 
 function $44($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $3_1 = HEAPU8[$0_1 + 99 | 0];
  $5_1 = HEAPU8[$3_1 + 1053124 | 0];
  block1 : {
   if (!HEAPU8[$0_1 + 101 | 0]) {
    $2_1 = 0;
    block : {
     if (HEAPU8[$0_1 + 100 | 0] == ($3_1 | 0)) {
      break block
     }
     $2_1 = 0;
     if ($3_1 >>> 0 > 12) {
      break block
     }
     $2_1 = 0;
     if (!(1 << $3_1 & 5076)) {
      break block
     }
     $2_1 = HEAPU8[$3_1 + 1055744 | 0] == ($1_1 & 255);
    }
    if (!HEAPU8[$0_1 + 73 | 0]) {
     break block1
    }
    $4_1 = HEAPU8[$0_1 + 103 | 0] & ($5_1 | 0) == ($1_1 & 255) | $2_1;
    break block1;
   }
   if (!HEAPU8[$0_1 + 73 | 0]) {
    break block1
   }
   $1_1 = $1_1 & 255;
   $2_1 = ($1_1 | 0) == ($5_1 | 0);
   $0_1 = HEAPU8[$0_1 + 103 | 0];
   $4_1 = $2_1 | $0_1;
   if ($2_1) {
    break block1
   }
   if (!($0_1 & 1)) {
    break block1
   }
   $4_1 = ($1_1 | 0) == HEAPU8[$3_1 + 1055744 | 0];
  }
  return $4_1 & 1;
 }
 
 function $45($0_1, $1_1) {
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
   if (!HEAPU8[$0_1 + 73 | 0]) {
    break block
   }
   $3_1 = HEAPU8[$0_1 + 103 | 0];
   $2_1 = HEAPU8[$0_1 + 98 | 0];
   $5_1 = HEAPU8[$2_1 + 1054642 | 0];
   $2_1 = HEAPU8[$2_1 + 1054624 | 0];
   block2 : {
    block3 : {
     block1 : {
      if (!HEAPU8[$0_1 + 101 | 0]) {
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
 
 function $46($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = Math_fround(0), $6_1 = Math_fround(0), $7_1 = 0, $8_1 = 0, $9_1 = Math_fround(0), $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = Math_fround(0), $15_1 = Math_fround(0), $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = 0, $21_1 = 0, $22_1 = 0, $23_1 = 0, $24_1 = Math_fround(0), $25_1 = Math_fround(0), $26_1 = 0, wasm2js_i32$0 = 0, wasm2js_f32$0 = Math_fround(0);
  $21_1 = global$0 + -64 | 0;
  global$0 = $21_1;
  $47($0_1, $1_1, $2_1);
  if (!HEAPU16[$0_1 + 420 >> 1]) {
   $11_1 = $0_1 + 120 | 0;
   $8_1 = $11_1 + Math_imul($1_1, 112) | 0;
   $3_1 = HEAP32[$8_1 + 32 >> 2];
   block : {
    if (($3_1 | 0) <= 0) {
     break block
    }
    if (HEAPU32[$0_1 + 408 >> 2] % 5 | 0) {
     break block
    }
    $4_1 = HEAP32[$8_1 + 16 >> 2];
    if (($4_1 | 0) < 2) {
     break block
    }
    HEAP32[$8_1 + 32 >> 2] = $3_1 - 1;
    HEAP32[$8_1 + 16 >> 2] = $4_1 - 1;
   }
   $3_1 = HEAPU8[$8_1 + 73 | 0];
   block1 : {
    if (!$3_1) {
     break block1
    }
    $4_1 = HEAPU16[$8_1 + 52 >> 1];
    $7_1 = $4_1 - (($4_1 | 0) != 0) | 0;
    HEAP16[$8_1 + 52 >> 1] = $7_1;
    $18_1 = ($7_1 >>> 0) % 6 | 0;
    block2 : {
     if (($3_1 | 0) != 3) {
      break block2
     }
     if ($18_1) {
      break block2
     }
     $3_1 = HEAP32[$8_1 + 24 >> 2] + 1 | 0;
     $3_1 = ($3_1 | 0) > 0 ? $3_1 : 0;
     HEAP32[$8_1 + 24 >> 2] = ($3_1 | 0) >= 100 ? 100 : $3_1;
    }
    $3_1 = $44($8_1, 4);
    block3 : {
     block4 : {
      if (!HEAPU8[$8_1 + 101 | 0]) {
       if (!($3_1 | HEAPU8[$8_1 + 99 | 0] == 14)) {
        break block3
       }
       break block4;
      }
      if (!$3_1) {
       break block3
      }
     }
     $18_1 = HEAP32[$8_1 + 16 >> 2];
     if (($18_1 | 0) <= 0) {
      break block3
     }
     if ((($7_1 & 65535) >>> 0) % (($3_1 ? 10 : 8) >>> 0) | 0) {
      break block1
     }
     $3_1 = HEAP32[$8_1 + 20 >> 2];
     $7_1 = $18_1 + 1 | 0;
     HEAP32[$8_1 + 16 >> 2] = ($3_1 | 0) < ($7_1 | 0) ? $3_1 : $7_1;
    }
    if ($4_1 >>> 0 >= 2) {
     break block1
    }
    if (HEAPU8[$8_1 + 105 | 0] == 1) {
     HEAP8[$8_1 + 101 | 0] = 1;
     HEAP8[$8_1 + 102 | 0] = 1;
     HEAP8[$8_1 + 105 | 0] = 1;
     HEAP8[$8_1 + 73 | 0] = 1;
     HEAP16[$8_1 + 52 >> 1] = HEAPU8[$8_1 + 103 | 0] ? 900 : 720;
     break block1;
    }
    HEAP8[$8_1 + 103 | 0] = 0;
    HEAP8[$8_1 + 101 | 0] = 0;
    HEAP8[$8_1 + 73 | 0] = 0;
    $17($0_1, 1052610, 10);
   }
   HEAP8[$8_1 + 111 | 0] = $2_1 >>> 3 & 1;
   $3_1 = HEAPU16[$8_1 + 60 >> 1];
   HEAP16[$8_1 + 60 >> 1] = $3_1 - (($3_1 | 0) != 0);
   $3_1 = HEAPU16[$8_1 + 62 >> 1];
   HEAP16[$8_1 + 62 >> 1] = $3_1 - (($3_1 | 0) != 0);
   $3_1 = HEAPU16[$8_1 + 64 >> 1];
   HEAP16[$8_1 + 64 >> 1] = $3_1 - (($3_1 | 0) != 0);
   $3_1 = HEAPU16[$8_1 + 66 >> 1];
   HEAP16[$8_1 + 66 >> 1] = $3_1 - (($3_1 | 0) != 0);
   $3_1 = HEAPU8[$8_1 + 80 | 0];
   HEAP8[$8_1 + 80 | 0] = $3_1 - (($3_1 | 0) != 0);
   $3_1 = HEAPU16[$8_1 + 70 >> 1];
   HEAP16[$8_1 + 70 >> 1] = $3_1 - (($3_1 | 0) != 0);
   block9 : {
    block10 : {
     block157 : {
      block7 : {
       switch (HEAPU8[$8_1 + 97 | 0] - 4 | 0) {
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
       case 27:
        $18_1 = $2_1;
        $4_1 = 0;
        $2_1 = 0;
        $7_1 = 0;
        $10_1 = global$0 - 128 | 0;
        global$0 = $10_1;
        $16_1 = $0_1 + 120 | 0;
        $3_1 = $16_1 + Math_imul($1_1, 112) | 0;
        $11_1 = HEAPU16[$3_1 + 54 >> 1];
        $12_1 = $11_1 + 1 | 0;
        HEAP16[$3_1 + 54 >> 1] = $12_1;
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
                              $22_1 = HEAPU8[$3_1 + 97 | 0];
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
                             $2_1 = HEAPU8[$3_1 + 100 | 0];
                             break block22;
                            }
                            $4_1 = HEAPU8[$3_1 + 99 | 0];
                            $12($10_1 + 8 | 0, $4_1);
                            if (HEAPU8[$10_1 + 57 | 0] == 1) {
                             if (($12_1 & 65535) != 14) {
                              break block13
                             }
                             $5_1 = Math_fround(252.0);
                             switch ($4_1 - 14 | 0) {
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
                            $6_1 = HEAPF32[$3_1 >> 2];
                            $5_1 = Math_fround(HEAP8[$3_1 + 72 | 0]);
                            if (($4_1 | 0) == 1) {
                             break block27
                            }
                            if (($4_1 | 0) != 13) {
                             $9_1 = HEAPF32[$16_1 + Math_imul($1_1 ^ 1, 112) >> 2];
                             if (($4_1 | 0) == 8) {
                              $2_1 = -6;
                              $4_1 = $12_1 & 65535;
                              while (1) {
                               if (!$2_1) {
                                break block13
                               }
                               $7_1 = $2_1 + 1051314 | 0;
                               $2_1 = $2_1 + 2 | 0;
                               if (($4_1 | 0) != HEAPU16[$7_1 >> 1]) {
                                continue
                               }
                               break;
                              };
                              $5_1 = $9_1 < Math_fround(44.0) ? Math_fround(44.0) : $9_1;
                              $26($0_1, $1_1, 13, $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1, Math_fround(58.0), Math_fround(170.0), HEAP32[$10_1 + 52 >> 2] / 3 | 0, 11);
                              HEAP8[$0_1 + 438 | 0] = 9;
                              break block13;
                             }
                             $13_1 = global$0 - 48 | 0;
                             global$0 = $13_1;
                             $19_1 = $21($4_1, 10);
                             while (1) {
                              block28 : {
                               $66($13_1 + 4 | 0, $4_1, 10, $2_1);
                               $7_1 = HEAPU8[$13_1 + 44 | 0] == 2 ? $7_1 : $2_1;
                               $20_1 = $2_1 & 65535;
                               $17_1 = $19_1 & 65535;
                               if ($20_1 >>> 0 >= $17_1 >>> 0) {
                                break block28
                               }
                               $2_1 = ($17_1 >>> 0 > $20_1 >>> 0) + $2_1 | 0;
                               if ($17_1 >>> 0 >= ($2_1 & 65535) >>> 0) {
                                continue
                               }
                              }
                              break;
                             };
                             global$0 = $13_1 + 48 | 0;
                             $2_1 = $7_1 & 65535 ? $7_1 : 14;
                             if (HEAPU8[$3_1 + 73 | 0]) {
                              if (($11_1 + 6 & 65535) >>> 0 >= ($2_1 & 65535) >>> 0) {
                               break block13
                              }
                              $5_1 = $6_1 <= $9_1 ? Math_fround(1.0) : Math_fround(-1.0);
                              if (Math_fround(Math_abs($5_1)) < Math_fround(2147483648.0)) {
                               $2_1 = ~~$5_1
                              } else {
                               $2_1 = -2147483648
                              }
                              HEAP8[$3_1 + 72 | 0] = $5_1 == $5_1 ? ($5_1 > Math_fround(127.0) ? 127 : $5_1 >= Math_fround(-128.0) ? $2_1 : -128) : 0;
                              $2_1 = global$0 - 32 | 0;
                              global$0 = $2_1;
                              $14_1 = ($12_1 & 65535) >>> 0 < 8 ? Math_fround(26.0) : Math_fround(14.0);
                              if (!($14_1 >= Math_fround(0.0))) {
                               HEAPF32[$2_1 + 8 >> 2] = 0;
                               HEAPF32[$2_1 + 12 >> 2] = $14_1;
                               HEAP32[$2_1 + 24 >> 2] = $2_1 + 12;
                               HEAP32[$2_1 + 28 >> 2] = 1;
                               HEAP32[$2_1 + 16 >> 2] = $2_1 + 8;
                               HEAP32[$2_1 + 20 >> 2] = 1;
                               $122(1048835, $2_1 + 16 | 0, 1050500);
                               wasm2js_trap();
                              }
                              global$0 = $2_1 + 32 | 0;
                              $15_1 = $5_1;
                              $5_1 = Math_fround(Math_fround(Math_fround(Math_abs(Math_fround($9_1 - $6_1))) + Math_fround(-46.0)) * Math_fround(.30000001192092896));
                              $5_1 = $5_1 < Math_fround(0.0) ? Math_fround(0.0) : $5_1;
                              HEAPF32[$3_1 + 8 >> 2] = $15_1 * ($5_1 > $14_1 ? $14_1 : $5_1);
                              break block13;
                             }
                             $4_1 = $12_1 & 65535;
                             if (($4_1 | 0) == 3) {
                              break block29
                             }
                             if ($4_1 >>> 0 < 8) {
                              break block13
                             }
                             if (($11_1 + 6 & 65535) >>> 0 >= ($2_1 & 65535) >>> 0) {
                              break block13
                             }
                             $6_1 = Math_fround(Math_abs(HEAPF32[$3_1 + 8 >> 2]));
                             $6_1 = $6_1 != $6_1 ? Math_fround(3.5999999046325684) : $6_1;
                             HEAPF32[$3_1 + 8 >> 2] = ($6_1 > Math_fround(3.5999999046325684) ? $6_1 : Math_fround(3.5999999046325684)) * $5_1;
                             break block13;
                            }
                            HEAP32[$10_1 + 92 >> 2] = 0;
                            HEAP16[$10_1 + 88 >> 1] = 30;
                            HEAP32[$10_1 + 84 >> 2] = 1376268;
                            $7_1 = (Math_imul(HEAP32[$10_1 + 52 >> 2], 38) | 0) / 100 | 0;
                            $11_1 = $10_1 + 68 | 0;
                            $17_1 = $10_1 + 84 | 0;
                            $19_1 = $12_1 & 65535;
                            while (1) {
                             if (($19_1 | 0) == HEAPU16[$17_1 + ($13_1 << 1) >> 1]) {
                              HEAP32[$10_1 + 68 >> 2] = -1082130432;
                              HEAP32[$10_1 + 72 >> 2] = 1065353216;
                              $20_1 = $13_1 ? 1 : 2;
                              $9_1 = Math_fround(Math_fround(Math_fround($13_1 >>> 0) * Math_fround(74.0)) + Math_fround(62.0));
                              $2_1 = 0;
                              while (1) {
                               $4_1 = $2_1;
                               $5_1 = Math_fround($6_1 + Math_fround($9_1 * HEAPF32[$11_1 + ($2_1 << 2) >> 2]));
                               block30 : {
                                if (!($5_1 >= Math_fround(24.0))) {
                                 break block30
                                }
                                if (!($5_1 <= Math_fround(1056.0))) {
                                 break block30
                                }
                                $26($0_1, $1_1, 21, $5_1, Math_fround(58.0), Math_fround(126.0), $7_1, 4);
                                $2_1 = HEAP32[$0_1 + 8 >> 2];
                                if (!$2_1) {
                                 break block30
                                }
                                $2_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($2_1, 40) | 0;
                                if (($2_1 | 0) == 40) {
                                 break block30
                                }
                                HEAP8[$2_1 - 4 | 0] = $20_1;
                                HEAP8[$2_1 - 2 | 0] = 1;
                               }
                               $2_1 = 1;
                               if (!($4_1 & 1)) {
                                continue
                               }
                               break;
                              };
                              HEAP8[$0_1 + 438 | 0] = 9;
                             }
                             $13_1 = $13_1 + 1 | 0;
                             if (($13_1 | 0) != 3) {
                              continue
                             }
                             break;
                            };
                            break block13;
                           }
                           if (!HEAPU8[$3_1 + 73 | 0]) {
                            break block13
                           }
                           if (HEAP8[$3_1 + 101 | 0] & 1) {
                            break block13
                           }
                           $2_1 = 2;
                           if (HEAPU8[$3_1 + 100 | 0] != 2) {
                            break block13
                           }
                          }
                          $12($10_1 + 76 | 0, $2_1);
                          if (HEAPU8[$10_1 + 124 | 0] != 1) {
                           break block13
                          }
                          $27($0_1, $1_1);
                          break block13;
                         }
                         $28($10_1 + 76 | 0, $3_1);
                         if (HEAPU16[$10_1 + 76 >> 1] == 65535) {
                          break block13
                         }
                         $2_1 = HEAPU16[$10_1 + 86 >> 1];
                         $4_1 = HEAPU8[$10_1 + 85 | 0];
                         $7_1 = HEAPU8[$10_1 + 84 | 0];
                         $5_1 = HEAPF32[$16_1 + Math_imul($1_1 ^ 1, 112) >> 2];
                         if ($29($3_1)) {
                          $13_1 = HEAPU16[$3_1 + 60 >> 1];
                          HEAP16[$3_1 + 60 >> 1] = $13_1 >>> 0 <= 2 ? 2 : $13_1;
                         }
                         $6_1 = HEAPF32[$3_1 >> 2];
                         block37 : {
                          block38 : {
                           block34 : {
                            block36 : {
                             block32 : {
                              switch ($7_1 - 1 | 0) {
                              case 2:
                               if (($11_1 | 0) == 13) {
                                break block36
                               }
                               if (($11_1 | 0) != 35) {
                                break block13
                               }
                               $5_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
                               $26($0_1, $1_1, 45, $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1, Math_fround(132.0), Math_fround(180.0), 237, 16);
                               break block13;
                              default:
                               $4_1 = $12_1 & 65535;
                               if (($4_1 | 0) == 6) {
                                break block37
                               }
                               if ($4_1 >>> 0 <= 13) {
                                break block38
                               }
                               if ($4_1 >>> 0 >= (Math_imul($2_1, 18) + 14 & 65534) >>> 0) {
                                break block38
                               }
                               if ((($11_1 - 13 & 65535) >>> 0) % 18 | 0) {
                                break block38
                               }
                               $2_1 = HEAPU8[$0_1 + 438 | 0];
                               HEAP8[$0_1 + 438 | 0] = $2_1 >>> 0 <= 10 ? 10 : $2_1;
                               HEAP32[$10_1 + 84 >> 2] = -1082130432;
                               HEAP32[$10_1 + 88 >> 2] = 1065353216;
                               $4_1 = $10_1 + 84 | 0;
                               $2_1 = 0;
                               while (1) {
                                $18($0_1, 4, Math_fround($6_1 + Math_fround(HEAPF32[$2_1 + $4_1 >> 2] * Math_fround(30.0))), Math_fround(292.0), 16);
                                $2_1 = $2_1 + 4 | 0;
                                if (($2_1 | 0) != 8) {
                                 continue
                                }
                                break;
                               };
                               $17($0_1, 1050888, 4);
                               break block13;
                              case 0:
                               if (($12_1 & 65535) != 14) {
                                break block13
                               }
                               $26($0_1, $1_1, 42, $6_1, Math_fround(330.0), Math_fround(170.0), (($4_1 >>> 0 < 6 ? 500 : 530) >>> 0) / ($4_1 + 1 >>> 0) | 0, 6);
                               $2_1 = HEAP32[$0_1 + 8 >> 2];
                               block39 : {
                                if (!$2_1) {
                                 break block39
                                }
                                $2_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($2_1, 40) | 0;
                                if (($2_1 | 0) == 40) {
                                 break block39
                                }
                                HEAP8[$2_1 - 4 | 0] = $4_1;
                                HEAP16[$2_1 - 12 >> 1] = Math_imul($4_1, 10) + 14;
                               }
                               HEAP8[$0_1 + 438 | 0] = 10;
                               $17($0_1, 1051284, 4);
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
                             $7_1 = $11_1 - 13 | 0;
                             $4_1 = (($7_1 & 65535) >>> 0) / 5 | 0;
                             if ($7_1 - Math_imul($4_1, 5) & 65535) {
                              break block13
                             }
                             if ($2_1 >>> 0 <= $4_1 >>> 0) {
                              break block13
                             }
                             $5_1 = Math_fround(HEAP8[$3_1 + 72 | 0]);
                             $6_1 = Math_fround($6_1 - Math_fround(Math_fround(Math_imul(($4_1 >>> 0) % 3 | 0, 18) + 46 >>> 0) * $5_1));
                             $6_1 = $6_1 < Math_fround(4.0) ? Math_fround(4.0) : $6_1;
                             $6_1 = $6_1 > Math_fround(1076.0) ? Math_fround(1076.0) : $6_1;
                             $7_1 = (($2_1 >>> 0 < 7 ? 465 : 480) >>> 0) / ($2_1 + 1 >>> 0) | 0;
                             $2_1 = ($4_1 | 0) == ($2_1 - 1 & 65535);
                             $7_1 = $7_1 << $2_1;
                             $9_1 = Math_fround(Math_fround(HEAPF32[$3_1 + 4 >> 2] + Math_fround(-66.0)) - Math_fround(Math_imul($4_1 & 3, 26) >>> 0));
                             $14_1 = $2_1 ? Math_fround(92.0) : Math_fround(38.0);
                             $15_1 = Math_fround($14_1 * Math_fround(.800000011920929));
                             $2_1 = HEAP32[$0_1 + 8 >> 2];
                             if (($2_1 | 0) == HEAP32[$0_1 >> 2]) {
                              $30($0_1)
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
                             HEAP32[$2_1 + 24 >> 2] = $7_1;
                             HEAPF32[$2_1 + 20 >> 2] = $15_1;
                             HEAPF32[$2_1 + 16 >> 2] = $14_1;
                             HEAPF32[$2_1 + 12 >> 2] = Math_fround(Math_fround(($4_1 & 1) >>> 0) * Math_fround(1.2000000476837158)) + Math_fround(-2.4000000953674316);
                             HEAPF32[$2_1 + 8 >> 2] = $5_1 * Math_fround(7.0);
                             HEAPF32[$2_1 + 4 >> 2] = $9_1;
                             HEAPF32[$2_1 >> 2] = $6_1;
                             $17($0_1, 1051195, 10);
                             break block13;
                            }
                            HEAP32[$10_1 + 84 >> 2] = -1082130432;
                            HEAP32[$10_1 + 88 >> 2] = 1065353216;
                            $7_1 = $10_1 + 84 | 0;
                            $2_1 = 0;
                            while (1) {
                             $4_1 = $2_1;
                             $6_1 = HEAPF32[$7_1 + ($2_1 << 2) >> 2];
                             $26($0_1, $1_1, 44, Math_fround($5_1 + Math_fround($6_1 * Math_fround(250.0))), Math_fround(56.0), Math_fround(190.0), 59, 4);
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
                              HEAPF32[$2_1 - 32 >> 2] = -$6_1;
                              HEAP16[$2_1 - 12 >> 1] = 42;
                             }
                             $2_1 = 1;
                             if (!($4_1 & 1)) {
                              continue
                             }
                             break;
                            };
                            HEAP8[$0_1 + 438 | 0] = 10;
                            $17($0_1, 1051288, 5);
                            break block13;
                           }
                           if (($12_1 & 65535) >>> 0 <= 13) {
                            break block13
                           }
                           $7_1 = $11_1 - 13 | 0;
                           $4_1 = (($7_1 & 65535) >>> 0) / 12 | 0;
                           if ($7_1 - Math_imul($4_1, 12) & 65535) {
                            break block13
                           }
                           if ($2_1 >>> 0 <= $4_1 >>> 0) {
                            break block13
                           }
                           $5_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
                           $4_1 = ($4_1 | 0) == ($2_1 - 1 & 65535);
                           $26($0_1, $1_1, 45, $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1, $4_1 ? Math_fround(142.0) : Math_fround(74.0), Math_fround(180.0), (($2_1 >>> 0 < 5 ? 425 : 462) >>> 0) / ($2_1 + 1 >>> 0) << $4_1, 13);
                           HEAP8[$0_1 + 438 | 0] = 7;
                           break block13;
                          }
                          $4_1 = $11_1 - 8 | 0;
                          $7_1 = $4_1 & 65535;
                          if ($7_1 >>> 0 > 65521) {
                           break block13
                          }
                          $11_1 = $4_1;
                          $4_1 = ($7_1 >>> 0) / 18 | 0;
                          if ($11_1 - Math_imul($4_1, 18) & 65535) {
                           break block13
                          }
                          if ($2_1 >>> 0 <= $4_1 >>> 0) {
                           break block13
                          }
                          HEAP32[$3_1 + 8 >> 2] = 0;
                          $9_1 = $4_1 & 1 ? Math_fround(1.0) : Math_fround(-1.0);
                          $6_1 = Math_fround($5_1 + Math_fround(($5_1 >= $6_1 ? $9_1 : Math_fround(-$9_1)) * Math_fround(40.0)));
                          $9_1 = Math_fround(Math_fround($5_1 + $5_1) - $6_1);
                          $6_1 = $6_1 >= Math_fround(44.0) ? ($6_1 <= Math_fround(1036.0) ? $6_1 : $9_1) : $9_1;
                          HEAPF32[$3_1 >> 2] = $6_1;
                          HEAP8[$3_1 + 72 | 0] = $5_1 >= $6_1 ? 1 : -1;
                          $17($0_1, 1050864, 12);
                          break block13;
                         }
                         $17($0_1, 1050864, 12);
                         break block13;
                        }
                        $2_1 = $16_1 + Math_imul($1_1 ^ 1, 112) | 0;
                        $9_1 = HEAPF32[$2_1 >> 2];
                        block41 : {
                         if (HEAPU16[$2_1 + 60 >> 1]) {
                          break block41
                         }
                         $7_1 = HEAPU8[$2_1 + 97 | 0];
                         block42 : {
                          if ($7_1 >>> 0 > 22) {
                           break block42
                          }
                          if (1 << $7_1 & 6316032) {
                           break block41
                          }
                          if (($7_1 | 0) != 12) {
                           break block42
                          }
                          if (HEAPU8[$2_1 + 110 | 0]) {
                           break block41
                          }
                          if (HEAPU8[$2_1 + 76 | 0] > 3) {
                           break block41
                          }
                         }
                         $4_1 = HEAPF32[$2_1 + 4 >> 2] >= Math_fround(295.5) & HEAPF32[$2_1 + 12 >> 2] >= Math_fround(0.0) & ($7_1 | 0) != 10;
                        }
                        $6_1 = HEAPF32[$3_1 >> 2];
                        $7_1 = $6_1 <= $9_1;
                        $15_1 = HEAPF32[$3_1 + 4 >> 2];
                        $13_1 = HEAP8[$3_1 + 72 | 0];
                        if ($31($3_1)) {
                         $17_1 = HEAPU16[$3_1 + 60 >> 1];
                         HEAP16[$3_1 + 60 >> 1] = $17_1 >>> 0 <= 2 ? 2 : $17_1;
                        }
                        $5_1 = $7_1 ? Math_fround(1.0) : Math_fround(-1.0);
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
                                         $7_1 = $10_1 + 76 | 0;
                                         $32($7_1, HEAPU8[$3_1 + 100 | 0]);
                                         $7_1 = $7_1 + (($22_1 | 0) == 28 ? 4 : 0) | 0;
                                         $13_1 = HEAPU16[$7_1 >> 1] | HEAPU16[$7_1 + 2 >> 1] << 16;
                                         $7_1 = $13_1 >>> 16 | 0;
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
                                        $2_1 = HEAPU8[$3_1 + 73 | 0];
                                        $13($10_1 + 76 | 0, HEAPU8[$3_1 + 99 | 0]);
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
                                          HEAP8[$3_1 + 72 | 0] = $5_1 == $5_1 ? ($5_1 > Math_fround(127.0) ? 127 : $5_1 >= Math_fround(-128.0) ? (Math_fround(Math_abs($5_1)) < Math_fround(2147483648.0) ? ~~$5_1 : -2147483648) : -128) : 0;
                                          $15_1 = $5_1;
                                          $5_1 = ($12_1 & 65535) >>> 0 < 12 ? Math_fround(26.0) : Math_fround(14.0);
                                          $6_1 = Math_fround(Math_fround(Math_fround(Math_abs(Math_fround($9_1 - $6_1))) + Math_fround(-46.0)) * Math_fround(.30000001192092896));
                                          $6_1 = $6_1 < Math_fround(0.0) ? Math_fround(0.0) : $6_1;
                                          HEAPF32[$3_1 + 8 >> 2] = $15_1 * ($5_1 < $6_1 ? $5_1 : $6_1);
                                          break block13;
                                         case 0:
                                          if (($12_1 & 65535) != 15) {
                                           break block13
                                          }
                                          $26($0_1, $1_1, 33, Math_fround($6_1 + Math_fround($14_1 * Math_fround(214.0))), Math_fround(372.0), Math_fround(86.0), ($2_1 << 1 >>> 0) / 9 | 0, 1);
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
                                           HEAPF32[$2_1 - 36 >> 2] = $15_1 + Math_fround(-44.0);
                                           HEAP16[$2_1 - 12 >> 1] = 56;
                                          }
                                          HEAP8[$0_1 + 438 | 0] = 10;
                                          break block13;
                                         case 1:
                                          if (($12_1 & 65535) >>> 0 <= 11) {
                                           break block13
                                          }
                                          $4_1 = $11_1 - 11 | 0;
                                          if ($4_1 & 7) {
                                           break block13
                                          }
                                          $7_1 = ($4_1 & 65528) >>> 3 | 0;
                                          $4_1 = HEAPU16[$10_1 + 78 >> 1];
                                          if ($7_1 >>> 0 >= $4_1 >>> 0) {
                                           break block13
                                          }
                                          $5_1 = $9_1 < Math_fround(44.0) ? Math_fround(44.0) : $9_1;
                                          $7_1 = ($7_1 | 0) == ($4_1 - 1 & 65535);
                                          $26($0_1, $1_1, 34, $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1, $7_1 ? Math_fround(92.0) : Math_fround(64.0), Math_fround(112.0), ($2_1 >>> 0) / ($4_1 + 1 >>> 0) << $7_1, 16);
                                          HEAP8[$0_1 + 438 | 0] = 7;
                                          break block13;
                                         case 2:
                                          break block54;
                                         };
                                        }
                                        $4_1 = 12;
                                        $2_1 = HEAPU16[$10_1 + 78 >> 1];
                                        if (($12_1 & 65535) >>> 0 >= 12) {
                                         $4_1 = ($11_1 - ((($11_1 - 11 & 65535) >>> 0) % 17 | 0) | 0) + 18 | 0
                                        }
                                        $7_1 = $4_1 & 65535;
                                        if (($7_1 | 0) != ($11_1 + 5 & 65535)) {
                                         break block57
                                        }
                                        if ($7_1 >>> 0 < (Math_imul($2_1, 17) + 12 & 65535) >>> 0) {
                                         break block58
                                        }
                                        break block57;
                                       }
                                       if (($11_1 - 5 & 65535) >>> 0 > 65527) {
                                        break block13
                                       }
                                       $2_1 = $12_1 & 65535;
                                       if ($2_1 >>> 0 >= (Math_imul($7_1, 7) + 8 & 65535) >>> 0) {
                                        break block13
                                       }
                                       HEAPF32[$3_1 + 8 >> 2] = $14_1 * Math_fround(3.799999952316284);
                                       if ($2_1 >>> 0 < 8) {
                                        break block13
                                       }
                                       if ((($11_1 - 7 & 65535) >>> 0) % 7 | 0) {
                                        break block13
                                       }
                                       $17($0_1, 1050876, 12);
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
                                     HEAP32[$3_1 + 12 >> 2] = -1056754893;
                                     HEAP8[$3_1 + 72 | 0] = $5_1 == $5_1 ? ($5_1 > Math_fround(127.0) ? 127 : $5_1 >= Math_fround(-128.0) ? (Math_fround(Math_abs($5_1)) < Math_fround(2147483648.0) ? ~~$5_1 : -2147483648) : -128) : 0;
                                     $15_1 = $5_1;
                                     $5_1 = Math_fround(Math_fround(Math_fround(Math_abs(Math_fround($9_1 - $6_1))) + Math_fround(-30.0)) / Math_fround(24.0));
                                     $5_1 = $5_1 < Math_fround(1.0) ? Math_fround(1.0) : $5_1;
                                     HEAPF32[$3_1 + 8 >> 2] = $15_1 * ($5_1 > Math_fround(10.399999618530273) ? Math_fround(10.399999618530273) : $5_1);
                                     $17($0_1, 1050864, 12);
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
                                     HEAPF32[$3_1 + 8 >> 2] = $14_1 * Math_fround(8.199999809265137);
                                     if (!((($12_1 & 255) >>> 0) % 6 | 0)) {
                                      $18($0_1, 4, Math_fround($6_1 + Math_fround($14_1 * Math_fround(-18.0))), Math_fround($15_1 + Math_fround(-4.0)), 12)
                                     }
                                     if (($12_1 & 65535) != 9) {
                                      break block13
                                     }
                                     $17($0_1, 1051288, 5);
                                     break block13;
                                    }
                                    if (($2_1 | 0) != 27) {
                                     break block13
                                    }
                                    HEAP8[$3_1 + 77 | 0] = 0;
                                    break block13;
                                   }
                                   if (($12_1 & 65535) != 13) {
                                    break block13
                                   }
                                   $2_1 = HEAPU8[$0_1 + 438 | 0];
                                   HEAP8[$0_1 + 438 | 0] = $2_1 >>> 0 <= 10 ? 10 : $2_1;
                                   $18($0_1, 5, $6_1, Math_fround($15_1 + Math_fround(-46.0)), 18);
                                   HEAP32[$10_1 + 84 >> 2] = -1082130432;
                                   HEAP32[$10_1 + 88 >> 2] = 1065353216;
                                   $4_1 = $10_1 + 84 | 0;
                                   $2_1 = 0;
                                   while (1) {
                                    $18($0_1, 4, Math_fround($6_1 + Math_fround(HEAPF32[$2_1 + $4_1 >> 2] * Math_fround(50.0))), Math_fround(292.0), 16);
                                    $2_1 = $2_1 + 4 | 0;
                                    if (($2_1 | 0) != 8) {
                                     continue
                                    }
                                    break;
                                   };
                                   $17($0_1, 1051464, 5);
                                   break block13;
                                  }
                                  block63 : {
                                   $7_1 = $12_1 & 65535;
                                   if (($7_1 | 0) != 7) {
                                    if ($7_1 >>> 0 < 7) {
                                     break block13
                                    }
                                    if (!($7_1 >>> 0 < 23 & $4_1)) {
                                     break block63
                                    }
                                    break block64;
                                   }
                                   $17($0_1, 1051284, 4);
                                   if ($4_1) {
                                    break block64
                                   }
                                   break block13;
                                  }
                                  if (($7_1 | 0) != 24) {
                                   break block13
                                  }
                                  $17($0_1, 1050864, 12);
                                  break block13;
                                 }
                                 $9_1 = Math_fround(Math_fround($9_1 - $6_1) * Math_fround(.23999999463558197));
                                 $9_1 = $9_1 < Math_fround(-24.0) ? Math_fround(-24.0) : $9_1;
                                 $14_1 = $9_1 > Math_fround(24.0) ? Math_fround(24.0) : $9_1;
                                }
                                HEAPF32[$3_1 + 8 >> 2] = $14_1;
                               }
                               if (($11_1 | 0) != 27) {
                                if (($11_1 | 0) != 7) {
                                 break block13
                                }
                                $18($0_1, 4, $6_1, Math_fround(292.0), 18);
                                $17($0_1, 1051288, 5);
                                break block13;
                               }
                               HEAP16[$3_1 + 60 >> 1] = 0;
                               HEAP8[$3_1 + 72 | 0] = $5_1 == $5_1 ? ($5_1 > Math_fround(127.0) ? 127 : $5_1 >= Math_fround(-128.0) ? (Math_fround(Math_abs($5_1)) < Math_fround(2147483648.0) ? ~~$5_1 : -2147483648) : -128) : 0;
                               $18($0_1, 4, Math_fround($6_1 + Math_fround(-16.0)), Math_fround(292.0), 18);
                               $18($0_1, 4, Math_fround($6_1 + Math_fround(16.0)), Math_fround(292.0), 18);
                               $2_1 = HEAPU8[$0_1 + 438 | 0];
                               HEAP8[$0_1 + 438 | 0] = $2_1 >>> 0 <= 8 ? 8 : $2_1;
                               $17($0_1, 1050888, 4);
                               break block13;
                              }
                              if (($12_1 & 65535) != 12) {
                               break block13
                              }
                              $26($0_1, $1_1, 31, Math_fround($6_1 + Math_fround($14_1 * Math_fround(78.0))), Math_fround(110.0), Math_fround(66.0), 52, 1);
                              $2_1 = HEAP32[$0_1 + 8 >> 2];
                              if (!$2_1) {
                               break block13
                              }
                              $2_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($2_1, 40) | 0;
                              if (($2_1 | 0) == 40) {
                               break block13
                              }
                              HEAP8[$2_1 - 4 | 0] = 3;
                              HEAPF32[$2_1 - 36 >> 2] = $15_1 + Math_fround(-40.0);
                              HEAP16[$2_1 - 12 >> 1] = 30;
                              break block13;
                             }
                             if (($12_1 & 65535) >>> 0 <= 10) {
                              break block13
                             }
                             $2_1 = $11_1 - 10 | 0;
                             $4_1 = (($2_1 & 65535) >>> 0) / 6 | 0;
                             if ($2_1 - Math_imul($4_1, 6) & 65535) {
                              break block13
                             }
                             if ($4_1 >>> 0 >= $7_1 >>> 0) {
                              break block13
                             }
                             $11_1 = $4_1 & 1;
                             $5_1 = Math_fround(Math_fround($15_1 + Math_fround(-52.0)) - Math_fround(Math_imul($11_1, 14) >>> 0));
                             $7_1 = 128 / ($7_1 >>> 0) | 0;
                             $2_1 = HEAP32[$0_1 + 8 >> 2];
                             if (($2_1 | 0) == HEAP32[$0_1 >> 2]) {
                              $30($0_1)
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
                             HEAP32[$2_1 + 24 >> 2] = $7_1;
                             HEAP32[$2_1 + 16 >> 2] = 1103101952;
                             HEAP32[$2_1 + 20 >> 2] = 1101004800;
                             HEAPF32[$2_1 + 12 >> 2] = $11_1 ? Math_fround(.800000011920929) : Math_fround(-1.399999976158142);
                             HEAPF32[$2_1 + 8 >> 2] = Math_fround(Math_fround(Math_fround($4_1 >>> 0) * Math_fround(.5)) + Math_fround(4.400000095367432)) * $14_1;
                             HEAPF32[$2_1 + 4 >> 2] = $5_1;
                             HEAPF32[$2_1 >> 2] = $6_1 + Math_fround($14_1 * Math_fround(26.0));
                             $17($0_1, 1051195, 10);
                             break block13;
                            }
                            if (($12_1 & 65535) != 9) {
                             break block13
                            }
                            HEAPF32[$3_1 + 8 >> 2] = $14_1 * Math_fround(2.5999999046325684);
                            $17($0_1, 1050864, 12);
                            break block13;
                           }
                           HEAP32[$3_1 + 8 >> 2] = 0;
                           $5_1 = Math_fround($5_1 * Math_fround(48.0));
                           $5_1 = Math_fround($9_1 - (($4_1 - 12 & 65535) >>> 0 < 17 ? $5_1 : Math_fround(-$5_1)));
                           $6_1 = Math_fround(Math_fround($9_1 + $9_1) - $5_1);
                           $5_1 = $5_1 >= Math_fround(44.0) ? ($5_1 <= Math_fround(1036.0) ? $5_1 : $6_1) : $6_1;
                           HEAPF32[$3_1 >> 2] = $5_1;
                           HEAP8[$3_1 + 72 | 0] = $5_1 <= $9_1 ? 1 : -1;
                           $18($0_1, 4, $5_1, Math_fround(292.0), 14);
                           $17($0_1, 1050864, 12);
                           break block57;
                          }
                          HEAP8[$3_1 + 77 | 0] = 1;
                          break block13;
                         }
                         $6_1 = Math_fround($9_1 - $6_1);
                         $9_1 = Math_fround(Math_abs($6_1));
                         if (!($9_1 > Math_fround(48.0))) {
                          break block13
                         }
                         if (!($9_1 < Math_fround(330.0))) {
                          break block13
                         }
                         if (!(Math_fround($6_1 * $14_1) > Math_fround(0.0))) {
                          break block13
                         }
                         $5_1 = Math_fround(HEAPF32[$2_1 >> 2] + Math_fround($5_1 * Math_fround(-7.400000095367432)));
                         $5_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
                         HEAPF32[$2_1 >> 2] = $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1;
                         break block13;
                        }
                        if (($12_1 & 65535) != 4) {
                         break block13
                        }
                        $17($0_1, 1051284, 4);
                        break block13;
                       }
                       block67 : {
                        block66 : {
                         block65 : {
                          block68 : {
                           $5_1 = HEAPF32[$3_1 + 12 >> 2];
                           if (!(HEAPF32[$3_1 + 4 >> 2] >= Math_fround(295.5) & $5_1 >= Math_fround(0.0))) {
                            $2_1 = HEAP8[$3_1 + 72 | 0];
                            $33($10_1 + 76 | 0, HEAPU8[$3_1 + 100 | 0]);
                            $6_1 = Math_fround($2_1 | 0);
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
                           HEAP32[$3_1 + 8 >> 2] = 0;
                           break block13;
                          }
                          if (($12_1 & 65535) != 8) {
                           break block13
                          }
                          HEAPF32[$3_1 + 12 >> 2] = HEAPF32[$10_1 + 84 >> 2];
                          HEAPF32[$3_1 + 8 >> 2] = HEAPF32[$10_1 + 80 >> 2] * $6_1;
                          $17($0_1, 1050864, 12);
                          break block13;
                         }
                         if (($12_1 & 65535) != 8) {
                          break block13
                         }
                         HEAP32[$3_1 + 12 >> 2] = 1095761920;
                         HEAPF32[$3_1 + 8 >> 2] = $6_1 * Math_fround(1.399999976158142);
                         $17($0_1, 1050864, 12);
                         break block13;
                        }
                        $2_1 = $12_1 & 65535;
                        if ($2_1 >>> 0 <= 7) {
                         break block13
                        }
                        if ($2_1 >>> 0 >= (Math_imul(HEAPU16[$10_1 + 78 >> 1], 6) + 8 & 65534) >>> 0) {
                         break block13
                        }
                        HEAP32[$3_1 + 12 >> 2] = 1050253722;
                        HEAPF32[$3_1 + 8 >> 2] = $6_1 * Math_fround(3.5999999046325684);
                        if ((($11_1 - 7 & 65535) >>> 0) % 6 | 0) {
                         break block13
                        }
                        $17($0_1, 1050876, 12);
                        break block13;
                       }
                       $4_1 = $12_1 & 65535;
                       $2_1 = HEAPU16[$10_1 + 78 >> 1];
                       if ($4_1 >>> 0 < (($2_1 << 3) + 8 & 65528) >>> 0) {
                        $5_1 = $5_1 != $5_1 ? Math_fround(.20000000298023224) : $5_1;
                        HEAPF32[$3_1 + 12 >> 2] = $5_1 < Math_fround(.20000000298023224) ? $5_1 : Math_fround(.20000000298023224);
                       }
                       if ($4_1 >>> 0 < 8) {
                        break block13
                       }
                       if ($12_1 & 7) {
                        break block13
                       }
                       $4_1 = $11_1 - 7 | 0;
                       if (($4_1 & 65528) >>> 3 >>> 0 >= $2_1 >>> 0) {
                        break block13
                       }
                       $27($0_1, $1_1);
                       $5_1 = HEAPF32[$3_1 + 4 >> 2];
                       $7_1 = HEAP8[$3_1 + 72 | 0];
                       $11_1 = $34(HEAPU8[$3_1 + 100 | 0]);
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
                       HEAPF32[$2_1 - 36 >> 2] = $5_1 + Math_fround(-30.0);
                       HEAPF32[$2_1 - 32 >> 2] = ($4_1 & 65535 ? Math_fround(8.399999618530273) : Math_fround(6.0)) * Math_fround($7_1 | 0);
                       if (HEAPU8[$3_1 + 101 | 0] != 1) {
                        break block13
                       }
                       $4_1 = $2_1 - 24 | 0;
                       HEAP32[$4_1 >> 2] = 1103101952;
                       HEAP32[$4_1 + 4 >> 2] = 1101004800;
                       $2_1 = $2_1 - 5 | 0;
                       HEAP8[$2_1 | 0] = 32;
                       HEAP8[$2_1 + 1 | 0] = 1;
                       break block13;
                      }
                      $6_1 = HEAPF32[$16_1 + Math_imul($1_1 ^ 1, 112) >> 2];
                      $2_1 = HEAPU8[$3_1 + 99 | 0];
                      $35($10_1 + 76 | 0, $2_1);
                      block72 : {
                       block77 : {
                        block76 : {
                         block73 : {
                          block70 : {
                           switch (HEAPU8[$10_1 + 76 | 0] - 1 | 0) {
                           default:
                            $4_1 = $12_1 & 65535;
                            if ($4_1 >>> 0 < 4) {
                             break block13
                            }
                            $7_1 = HEAPU16[$10_1 + 80 >> 1];
                            if ($4_1 >>> 0 >= (Math_imul($7_1, HEAPU16[$10_1 + 78 >> 1]) + 12 & 65535) >>> 0) {
                             break block13
                            }
                            $9_1 = HEAPF32[$3_1 >> 2];
                            $5_1 = $9_1 <= $6_1 ? Math_fround(1.0) : Math_fround(-1.0);
                            $13_1 = $4_1 >>> 0 < 12;
                            if ($13_1) {
                             break block72
                            }
                            if (($2_1 | 0) != 2) {
                             break block72
                            }
                            if (!$7_1) {
                             break block73
                            }
                            if ((($11_1 - 11 & 65535) >>> 0) % ($7_1 >>> 0) | 0) {
                             break block72
                            }
                            $9_1 = Math_fround($5_1 * Math_fround(46.0));
                            block74 : {
                             block75 : {
                              if (($4_1 | 0) == 12) {
                               $6_1 = Math_fround($6_1 - $9_1);
                               if (!($6_1 >= Math_fround(44.0))) {
                                break block74
                               }
                               if (!($6_1 <= Math_fround(1036.0))) {
                                break block74
                               }
                               HEAPF32[$3_1 >> 2] = $6_1;
                               break block75;
                              }
                              $6_1 = Math_fround($6_1 + $9_1);
                              if (!($6_1 >= Math_fround(44.0))) {
                               break block74
                              }
                              if (!($6_1 <= Math_fround(1036.0))) {
                               break block74
                              }
                              HEAPF32[$3_1 >> 2] = $6_1;
                              $5_1 = Math_fround(-$5_1);
                             }
                             HEAP8[$3_1 + 72 | 0] = $5_1 == $5_1 ? ($5_1 > Math_fround(127.0) ? 127 : $5_1 >= Math_fround(-128.0) ? (Math_fround(Math_abs($5_1)) < Math_fround(2147483648.0) ? ~~$5_1 : -2147483648) : -128) : 0;
                            }
                            HEAP32[$3_1 + 8 >> 2] = 0;
                            $17($0_1, 1051284, 4);
                            break block13;
                           case 0:
                            if (($12_1 & 65535) >>> 0 <= 11) {
                             break block13
                            }
                            $7_1 = HEAPU16[$10_1 + 80 >> 1];
                            if (!$7_1) {
                             break block76
                            }
                            $11_1 = $11_1 - 11 | 0;
                            $4_1 = (($11_1 & 65535) >>> 0) / ($7_1 >>> 0) | 0;
                            if ($11_1 - Math_imul($4_1, $7_1) & 65535) {
                             break block13
                            }
                            $7_1 = HEAPU16[$10_1 + 78 >> 1];
                            if ($7_1 >>> 0 <= $4_1 >>> 0) {
                             break block13
                            }
                            $5_1 = $6_1 < Math_fround(44.0) ? Math_fround(44.0) : $6_1;
                            $4_1 = ($4_1 | 0) == ($7_1 - 1 & 65535);
                            $26($0_1, $1_1, 9, $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1, $4_1 ? Math_fround(92.0) : Math_fround(62.0), Math_fround(130.0), HEAPU32[($2_1 << 2) + 1055236 >> 2] / ($7_1 + 1 >>> 0) << $4_1, 15);
                            HEAP8[$0_1 + 438 | 0] = 8;
                            break block13;
                           case 1:
                            break block70;
                           };
                          }
                          if (($12_1 & 65535) != 12) {
                           break block13
                          }
                          $4_1 = HEAPU8[$10_1 + 77 | 0];
                          if (!$4_1) {
                           break block77
                          }
                          $5_1 = $6_1 < Math_fround(44.0) ? Math_fround(44.0) : $6_1;
                          $26($0_1, $1_1, 10, $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1, Math_fround(128.0), Math_fround(150.0), ((HEAP32[($2_1 << 2) + 1055236 >> 2] & 65535) >>> 0) / ($4_1 >>> 0) | 0, 17);
                          $2_1 = HEAP32[$0_1 + 8 >> 2];
                          if (!$2_1) {
                           break block13
                          }
                          $2_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($2_1, 40) | 0;
                          if (($2_1 | 0) == 40) {
                           break block13
                          }
                          HEAP8[$2_1 - 4 | 0] = $4_1;
                          HEAP16[$2_1 - 12 >> 1] = Math_imul($4_1, 10) + 25;
                          break block13;
                         }
                         $141(1051836);
                         wasm2js_trap();
                        }
                        $141(1051852);
                        wasm2js_trap();
                       }
                       $140(1051868);
                       wasm2js_trap();
                      }
                      HEAP8[$3_1 + 72 | 0] = $5_1 == $5_1 ? ($5_1 > Math_fround(127.0) ? 127 : $5_1 >= Math_fround(-128.0) ? (Math_fround(Math_abs($5_1)) < Math_fround(2147483648.0) ? ~~$5_1 : -2147483648) : -128) : 0;
                      $15_1 = $5_1;
                      $5_1 = $13_1 ? Math_fround(26.0) : Math_fround(14.0);
                      $6_1 = Math_fround(Math_fround(Math_fround(Math_abs(Math_fround($6_1 - $9_1))) + Math_fround(-46.0)) * Math_fround(.30000001192092896));
                      $6_1 = $6_1 < Math_fround(0.0) ? Math_fround(0.0) : $6_1;
                      HEAPF32[$3_1 + 8 >> 2] = $15_1 * ($5_1 < $6_1 ? $5_1 : $6_1);
                      break block13;
                     }
                     if (($12_1 & 65535) != 20) {
                      break block13
                     }
                     HEAP32[$3_1 + 28 >> 2] = 0;
                     HEAP8[$3_1 + 101 | 0] = HEAPU8[$3_1 + 102 | 0];
                     $2_1 = HEAPU8[$3_1 + 104 | 0];
                     HEAP8[$3_1 + 103 | 0] = $2_1;
                     $4_1 = HEAPU8[$3_1 + 73 | 0] + 1 | 0;
                     HEAP8[$3_1 + 73 | 0] = $4_1;
                     $4_1 = $4_1 & 255;
                     $7_1 = $4_1 - 1 | 0;
                     if ($7_1 >>> 0 <= 2) {
                      $2_1 = HEAPU16[Math_imul($7_1, 12) + 1051700 >> 1] + ($2_1 & 1 ? 180 : 0) | 0
                     } else {
                      $2_1 = 0
                     }
                     HEAP16[$3_1 + 52 >> 1] = $2_1;
                     if ($4_1 >>> 0 >= 2) {
                      HEAP32[$3_1 + 24 >> 2] = 100
                     }
                     $5_1 = HEAPF32[$3_1 >> 2];
                     $6_1 = HEAPF32[$3_1 + 4 >> 2];
                     $18($0_1, 5, $5_1, Math_fround($6_1 + Math_fround(-42.0)), 24);
                     $18($0_1, 4, $5_1, Math_fround($6_1 + Math_fround(-6.0)), 14);
                     $2_1 = HEAPU8[$3_1 + 103 | 0];
                     HEAP8[$0_1 + 438 | 0] = $2_1 ? 18 : 13;
                     HEAP8[$0_1 + 436 | 0] = $2_1 ? 14 : 9;
                     $2_1 = $16_1 + Math_imul($1_1 ^ 1, 112) | 0;
                     $6_1 = HEAPF32[$2_1 >> 2];
                     if (Math_fround(Math_abs(Math_fround($6_1 - $5_1))) > Math_fround(150.0)) {
                      break block13
                     }
                     if (HEAPU16[$2_1 + 60 >> 1]) {
                      break block13
                     }
                     $4_1 = HEAPU8[$2_1 + 97 | 0];
                     block78 : {
                      if ($4_1 >>> 0 > 22) {
                       break block78
                      }
                      if (1 << $4_1 & 6316032) {
                       break block13
                      }
                      if (($4_1 | 0) != 12) {
                       break block78
                      }
                      if (HEAPU8[$2_1 + 110 | 0]) {
                       break block13
                      }
                      if (HEAPU8[$2_1 + 76 | 0] > 3) {
                       break block13
                      }
                     }
                     $5_1 = $5_1 <= $6_1 ? Math_fround(10.0) : Math_fround(-10.0);
                     block79 : {
                      if (!(HEAPF32[$2_1 + 4 >> 2] >= Math_fround(295.5))) {
                       break block79
                      }
                      if (!(HEAPF32[$2_1 + 12 >> 2] >= Math_fround(0.0))) {
                       break block79
                      }
                      HEAP16[$2_1 + 106 >> 1] = 0;
                      HEAP8[$2_1 + 74 | 0] = 0;
                      HEAP16[$2_1 + 54 >> 1] = 0;
                      HEAP16[$2_1 + 56 >> 1] = 0;
                      HEAP8[$2_1 + 97 | 0] = 11;
                      HEAP8[$2_1 + 77 | 0] = 0;
                      HEAP16[$2_1 + 68 >> 1] = 0;
                      HEAP16[$2_1 + 58 >> 1] = 12;
                      HEAP32[$2_1 + 36 >> 2] = HEAP32[$2_1 + 36 >> 2] + 1;
                     }
                     HEAPF32[$2_1 + 8 >> 2] = $5_1;
                     HEAP16[$2_1 + 62 >> 1] = 0;
                     break block13;
                    }
                    $2_1 = $1_1 ^ 1;
                    block81 : {
                     block83 : {
                      block82 : {
                       block80 : {
                        if (($12_1 & 65535) == 4) {
                         $4_1 = $16_1 + Math_imul($2_1, 112) | 0;
                         if (HEAPU8[$4_1 + 97 | 0] == 20) {
                          break block80
                         }
                         if (!$36($0_1, $1_1)) {
                          break block81
                         }
                         if (HEAPU8[$4_1 + 85 | 0]) {
                          break block80
                         }
                         HEAP16[$4_1 + 106 >> 1] = 0;
                         HEAP8[$4_1 + 74 | 0] = 0;
                         HEAP16[$4_1 + 54 >> 1] = 0;
                         HEAP16[$4_1 + 56 >> 1] = 0;
                         HEAP8[$4_1 + 97 | 0] = 21;
                         HEAP8[$4_1 + 77 | 0] = 0;
                         HEAP32[$4_1 + 8 >> 2] = 0;
                         HEAP8[$3_1 + 107 | 0] = 1;
                         HEAP16[$3_1 + 56 >> 1] = 38;
                         HEAP32[$4_1 + 36 >> 2] = HEAP32[$4_1 + 36 >> 2] + 1;
                         $17($0_1, 1051314, 5);
                        }
                        if (HEAPU8[$3_1 + 107 | 0] != 1) {
                         break block81
                        }
                        if (($11_1 - 4 & 65535) >>> 0 > 6) {
                         break block82
                        }
                        if (HEAPU8[($16_1 + Math_imul($2_1, 112) | 0) + 85 | 0]) {
                         break block80
                        }
                        $9_1 = HEAPF32[$3_1 >> 2];
                        $5_1 = Math_fround(HEAP8[$3_1 + 78 | 0]);
                        break block83;
                       }
                       $11_1 = global$0 - 16 | 0;
                       global$0 = $11_1;
                       HEAP32[$11_1 + 8 >> 2] = $1_1;
                       HEAP32[$11_1 + 12 >> 2] = $2_1;
                       $13_1 = $0_1 + 120 | 0;
                       $19_1 = $11_1 + 8 | 0;
                       block85 : {
                        block84 : {
                         while (1) {
                          $17_1 = HEAP32[$19_1 + ($20_1 << 2) >> 2];
                          if ($17_1 >>> 0 >= 2) {
                           break block84
                          }
                          $4_1 = $13_1 + Math_imul($17_1, 112) | 0;
                          HEAP8[$4_1 + 97 | 0] = 11;
                          HEAP16[$4_1 + 106 >> 1] = 0;
                          HEAP8[$4_1 + 74 | 0] = 0;
                          HEAP8[$4_1 + 77 | 0] = 0;
                          HEAP16[$4_1 + 68 >> 1] = 0;
                          HEAP32[$4_1 + 84 >> 2] = 0;
                          HEAP32[$4_1 + 88 >> 2] = 0;
                          HEAP16[$4_1 + 54 >> 1] = 0;
                          HEAP16[$4_1 + 56 >> 1] = 0;
                          HEAP16[$4_1 + 58 >> 1] = 10;
                          HEAP16[$4_1 + 60 >> 1] = 10;
                          HEAP8[$4_1 + 92 | 0] = 0;
                          HEAP8[$4_1 + 81 | 0] = 3;
                          HEAP8[$4_1 + 82 | 0] = 54;
                          $20_1 = 1;
                          HEAP32[$4_1 + 36 >> 2] = HEAP32[$4_1 + 36 >> 2] + 1;
                          HEAPF32[$4_1 + 8 >> 2] = HEAPF32[$4_1 >> 2] >= HEAPF32[$13_1 + Math_imul(1 - $17_1 | 0, 112) >> 2] ? Math_fround(7.0) : Math_fround(-7.0);
                          $4_1 = $7_1;
                          $7_1 = 1;
                          if (!$4_1) {
                           continue
                          }
                          break;
                         };
                         HEAP8[$0_1 + 436 | 0] = 6;
                         $18($0_1, 2, Math_fround(Math_fround(HEAPF32[$13_1 + Math_imul($1_1, 112) >> 2] + HEAPF32[$13_1 + Math_imul($2_1, 112) >> 2]) * Math_fround(.5)), Math_fround(250.0), 14);
                         $17($0_1, 1051163, 4);
                         global$0 = $11_1 + 16 | 0;
                         break block85;
                        }
                        $125($17_1, 2, 1051168);
                        wasm2js_trap();
                       }
                       break block81;
                      }
                      $9_1 = HEAPF32[$3_1 >> 2];
                      $5_1 = Math_fround(HEAP8[$3_1 + 78 | 0]);
                      $4_1 = $12_1 & 65535;
                      if ($4_1 >>> 0 < 18) {
                       break block83
                      }
                      if (($4_1 | 0) != 18) {
                       break block81
                      }
                      $12($10_1 + 76 | 0, HEAPU8[$3_1 + 98 | 0]);
                      $7_1 = $37($3_1, (HEAP32[$10_1 + 100 >> 2] / 2 | 0) + 70 | 0);
                      $4_1 = $16_1 + Math_imul($2_1, 112) | 0;
                      $6_1 = Math_fround($9_1 + Math_fround($5_1 * Math_fround(44.0)));
                      $6_1 = $6_1 < Math_fround(44.0) ? Math_fround(44.0) : $6_1;
                      $6_1 = $6_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $6_1;
                      HEAPF32[$4_1 >> 2] = $6_1;
                      HEAP16[$4_1 + 68 >> 1] = 1;
                      HEAP8[$4_1 + 97 | 0] = 12;
                      HEAP8[$4_1 + 80 | 0] = 8;
                      HEAP32[$4_1 + 44 >> 2] = $7_1;
                      HEAP32[$4_1 + 40 >> 2] = $7_1;
                      HEAP16[$4_1 + 106 >> 1] = 0;
                      HEAP8[$4_1 + 74 | 0] = 0;
                      HEAP16[$4_1 + 54 >> 1] = 0;
                      HEAP16[$4_1 + 56 >> 1] = 0;
                      HEAP8[$4_1 + 110 | 0] = 0;
                      HEAP16[$4_1 + 76 >> 1] = 4;
                      HEAP32[$4_1 + 12 >> 2] = -1060320051;
                      HEAPF32[$4_1 + 8 >> 2] = $5_1 * Math_fround(6.0);
                      HEAP32[$4_1 + 36 >> 2] = HEAP32[$4_1 + 36 >> 2] + 1;
                      $11_1 = HEAP32[$4_1 + 16 >> 2] - $7_1 | 0;
                      HEAP32[$4_1 + 16 >> 2] = ($11_1 | 0) > 0 ? $11_1 : 0;
                      $11_1 = HEAP32[$4_1 + 24 >> 2] + 8 | 0;
                      $11_1 = ($11_1 | 0) > 0 ? $11_1 : 0;
                      HEAP32[$4_1 + 24 >> 2] = ($11_1 | 0) >= 100 ? 100 : $11_1;
                      $5_1 = HEAPF32[$4_1 + 4 >> 2];
                      $4_1 = HEAP32[$3_1 + 24 >> 2] + 10 | 0;
                      $4_1 = ($4_1 | 0) > 0 ? $4_1 : 0;
                      HEAP32[$3_1 + 24 >> 2] = ($4_1 | 0) >= 100 ? 100 : $4_1;
                      $38($0_1, $1_1, $2_1, $7_1);
                      if (!$1_1) {
                       HEAP32[$0_1 + 412 >> 2] = $7_1 + HEAP32[$0_1 + 412 >> 2]
                      }
                      HEAP8[$0_1 + 438 | 0] = 9;
                      HEAP8[$0_1 + 436 | 0] = 7;
                      $18($0_1, 1, $6_1, Math_fround($5_1 + Math_fround(-40.0)), 16);
                      $17($0_1, 1051319, 9);
                      break block81;
                     }
                     $2_1 = $16_1 + Math_imul($2_1, 112) | 0;
                     $6_1 = Math_fround(HEAP8[$3_1 + 72 | 0]);
                     if (Math_fround(Math_abs($6_1)) < Math_fround(2147483648.0)) {
                      $4_1 = ~~$6_1
                     } else {
                      $4_1 = -2147483648
                     }
                     HEAP8[$2_1 + 72 | 0] = 0 - ($6_1 == $6_1 ? ($6_1 > Math_fround(127.0) ? 127 : $6_1 >= Math_fround(-128.0) ? $4_1 : -128) : 0);
                     $14_1 = HEAPF32[$2_1 >> 2];
                     $5_1 = Math_fround($9_1 + Math_fround((($12_1 & 65535) >>> 0 < 12 ? $6_1 : $5_1) * Math_fround(30.0)));
                     $5_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
                     HEAPF32[$2_1 >> 2] = $14_1 + Math_fround(Math_fround(($5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1) - $14_1) * Math_fround(.3499999940395355));
                    }
                    if (HEAPU8[$3_1 + 97 | 0] != 20) {
                     break block86
                    }
                    break block13;
                   }
                   $9_1 = HEAPF32[$16_1 + Math_imul($1_1 ^ 1, 112) >> 2];
                   $14_1 = HEAPF32[$3_1 + 4 >> 2];
                   $5_1 = HEAPF32[$3_1 >> 2];
                   $6_1 = Math_fround(HEAP8[$3_1 + 72 | 0]);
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
                                     switch (HEAPU8[$3_1 + 100 | 0] - 1 | 0) {
                                     case 1:
                                      if (($11_1 | 0) == 6) {
                                       break block105
                                      }
                                      if (($11_1 | 0) != 12) {
                                       break block13
                                      }
                                      $15_1 = $5_1 <= $9_1 ? Math_fround(50.0) : Math_fround(-50.0);
                                      $6_1 = Math_fround($9_1 + $15_1);
                                      $15_1 = Math_fround($9_1 - $15_1);
                                      $6_1 = $6_1 >= Math_fround(44.0) ? ($6_1 <= Math_fround(1036.0) ? $6_1 : $15_1) : $15_1;
                                      HEAPF32[$3_1 >> 2] = $6_1;
                                      HEAP8[$3_1 + 72 | 0] = $6_1 <= $9_1 ? 1 : -1;
                                      $15_1 = $5_1;
                                      $5_1 = Math_fround($14_1 + Math_fround(-42.0));
                                      $18($0_1, 5, $15_1, $5_1, 14);
                                      $18($0_1, 5, $6_1, $5_1, 14);
                                      $17($0_1, 1051284, 4);
                                      break block13;
                                     case 5:
                                      if (!$11_1) {
                                       break block106
                                      }
                                      if (($11_1 | 0) != 14) {
                                       break block13
                                      }
                                      HEAP32[$3_1 + 12 >> 2] = 1091567616;
                                      HEAPF32[$3_1 + 8 >> 2] = $6_1 * Math_fround(5.400000095367432);
                                      $17($0_1, 1051288, 5);
                                      break block13;
                                     case 7:
                                      if (($11_1 | 0) == 3) {
                                       break block107
                                      }
                                      if (($11_1 | 0) != 17) {
                                       break block13
                                      }
                                      $2_1 = HEAPU8[$0_1 + 438 | 0];
                                      HEAP8[$0_1 + 438 | 0] = $2_1 >>> 0 <= 8 ? 8 : $2_1;
                                      HEAP32[$10_1 + 84 >> 2] = -1082130432;
                                      HEAP32[$10_1 + 88 >> 2] = 1065353216;
                                      $4_1 = $10_1 + 84 | 0;
                                      $2_1 = 0;
                                      while (1) {
                                       $6_1 = HEAPF32[$2_1 + $4_1 >> 2];
                                       $18($0_1, 4, Math_fround($5_1 + Math_fround($6_1 * Math_fround(40.0))), Math_fround(292.0), 14);
                                       $18($0_1, 4, Math_fround($5_1 + Math_fround($6_1 * Math_fround(84.0))), Math_fround(292.0), 18);
                                       $2_1 = $2_1 + 4 | 0;
                                       if (($2_1 | 0) != 8) {
                                        continue
                                       }
                                       break;
                                      };
                                      $17($0_1, 1050888, 4);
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
                                      HEAP8[$3_1 + 77 | 0] = 0;
                                      break block13;
                                     case 13:
                                      if (($12_1 & 65535) != 9) {
                                       break block13
                                      }
                                      while (1) {
                                       $2_1 = $4_1;
                                       $9_1 = Math_fround($5_1 + Math_fround($6_1 * Math_fround((Math_imul($2_1, 72) + 70 & 65534) >>> 0)));
                                       block110 : {
                                        if (!($9_1 >= Math_fround(24.0))) {
                                         break block110
                                        }
                                        if (!($9_1 <= Math_fround(1056.0))) {
                                         break block110
                                        }
                                        $26($0_1, $1_1, 23, $9_1, Math_fround(36.0), Math_fround(104.0), 76, Math_imul($2_1, 9) + 8 | 0);
                                       }
                                       $4_1 = $2_1 + 1 | 0;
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
                                       $2_1 = $4_1;
                                       $9_1 = Math_fround($5_1 + Math_fround($6_1 * Math_fround((Math_imul($2_1, 58) - -64 & 65534) >>> 0)));
                                       block111 : {
                                        if (!($9_1 >= Math_fround(24.0))) {
                                         break block111
                                        }
                                        if (!($9_1 <= Math_fround(1056.0))) {
                                         break block111
                                        }
                                        $26($0_1, $1_1, 28, $9_1, Math_fround(44.0), Math_fround(66.0), 74, Math_imul($2_1, 9) + 6 | 0);
                                       }
                                       $4_1 = $2_1 + 1 | 0;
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
                                      HEAP8[$3_1 + 77 | 0] = 0;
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
                                     HEAPF32[$3_1 + 8 >> 2] = $6_1 * Math_fround(7.599999904632568);
                                     if ((($12_1 & 255) >>> 0) % 6 | 0) {
                                      break block13
                                     }
                                     $18($0_1, 4, Math_fround($5_1 + Math_fround($6_1 * Math_fround(-18.0))), Math_fround($14_1 + Math_fround(-4.0)), 12);
                                     break block13;
                                    }
                                    if (($2_1 | 0) != 21) {
                                     break block13
                                    }
                                    HEAP8[$3_1 + 77 | 0] = 0;
                                    break block13;
                                   }
                                   HEAP16[$3_1 + 60 >> 1] = 9;
                                   break block13;
                                  }
                                  if (($12_1 & 65535) != 5) {
                                   break block13
                                  }
                                  $17($0_1, 1050864, 12);
                                  break block13;
                                 }
                                 if (($12_1 & 65535) != 8) {
                                  break block13
                                 }
                                 $5_1 = $9_1 < Math_fround(44.0) ? Math_fround(44.0) : $9_1;
                                 $26($0_1, $1_1, 5, $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1, Math_fround(40.0), Math_fround(112.0), 96, 20);
                                 break block13;
                                }
                                if (($12_1 & 65535) != 10) {
                                 break block13
                                }
                                $5_1 = Math_fround($5_1 + Math_fround($6_1 * Math_fround(150.0)));
                                $5_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
                                $26($0_1, $1_1, 6, $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1, Math_fround(46.0), Math_fround(70.0), 74, 34);
                                break block13;
                               }
                               HEAP32[$3_1 + 12 >> 2] = -1054238310;
                               HEAPF32[$3_1 + 8 >> 2] = $6_1 * Math_fround(3.200000047683716);
                               break block13;
                              }
                              if (($12_1 & 65535) != 9) {
                               break block13
                              }
                              $4_1 = HEAPU8[$3_1 + 73 | 0] ? 5 : 3;
                              while (1) {
                               $9_1 = Math_fround($5_1 + Math_fround(Math_fround(Math_fround(Math_fround(($2_1 & 65535) >>> 0) * Math_fround(46.0)) + Math_fround(62.0)) * $6_1));
                               block115 : {
                                if (!($9_1 >= Math_fround(24.0))) {
                                 break block115
                                }
                                if (!($9_1 <= Math_fround(1056.0))) {
                                 break block115
                                }
                                $26($0_1, $1_1, 11, $9_1, Math_fround(34.0), Math_fround(76.0), 72, Math_imul($2_1, 6) + 4 | 0);
                               }
                               $2_1 = $2_1 + 1 | 0;
                               if ($4_1 >>> 0 > ($2_1 & 65535) >>> 0) {
                                continue
                               }
                               break;
                              };
                              break block13;
                             }
                             HEAP32[$3_1 + 12 >> 2] = -1063465779;
                             break block13;
                            }
                            if (($12_1 & 65535) != 9) {
                             break block13
                            }
                            $2_1 = HEAPU8[$3_1 + 73 | 0];
                            $4_1 = $2_1 ? 8 : 4;
                            $2_1 = $2_1 ? 1051300 : 1051296;
                            while (1) {
                             $9_1 = Math_fround($5_1 + Math_fround(Math_fround(HEAPF32[$2_1 >> 2] * $6_1) * Math_fround(66.0)));
                             $9_1 = $9_1 < Math_fround(44.0) ? Math_fround(44.0) : $9_1;
                             $26($0_1, $1_1, 15, $9_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $9_1, Math_fround(26.0), Math_fround(104.0), 70, 10);
                             $7_1 = HEAP32[$0_1 + 8 >> 2];
                             block116 : {
                              if (!$7_1) {
                               break block116
                              }
                              $7_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($7_1, 40) | 0;
                              if (($7_1 | 0) == 40) {
                               break block116
                              }
                              HEAP16[$7_1 - 12 >> 1] = 120;
                             }
                             $2_1 = $2_1 + 4 | 0;
                             $4_1 = $4_1 - 4 | 0;
                             if ($4_1) {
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
                           $7_1 = $10_1 + 84 | 0;
                           while (1) {
                            $4_1 = $2_1;
                            $2_1 = $7_1 + ($2_1 << 3) | 0;
                            $5_1 = Math_fround($9_1 + Math_fround(HEAPF32[$2_1 >> 2] * $6_1));
                            block117 : {
                             if (!($5_1 >= Math_fround(44.0))) {
                              break block117
                             }
                             if (!($5_1 <= Math_fround(1036.0))) {
                              break block117
                             }
                             $26($0_1, $1_1, 16, $5_1, Math_fround(46.0), Math_fround(120.0), 72, HEAPU16[$2_1 + 4 >> 1]);
                            }
                            $2_1 = 1;
                            if (!($4_1 & 1)) {
                             continue
                            }
                            break;
                           };
                           break block13;
                          }
                          if (($12_1 & 65535) != 9) {
                           break block13
                          }
                          HEAP32[$3_1 + 12 >> 2] = -1056545178;
                          $6_1 = $5_1 <= $9_1 ? Math_fround(1.0) : Math_fround(-1.0);
                          if (Math_fround(Math_abs($6_1)) < Math_fround(2147483648.0)) {
                           $2_1 = ~~$6_1
                          } else {
                           $2_1 = -2147483648
                          }
                          HEAP8[$3_1 + 72 | 0] = $6_1 == $6_1 ? ($6_1 > Math_fround(127.0) ? 127 : $6_1 >= Math_fround(-128.0) ? $2_1 : -128) : 0;
                          $5_1 = Math_fround(Math_fround(Math_fround(Math_abs(Math_fround($9_1 - $5_1))) + Math_fround(-30.0)) / Math_fround(25.0));
                          $5_1 = $5_1 < Math_fround(1.0) ? Math_fround(1.0) : $5_1;
                          HEAPF32[$3_1 + 8 >> 2] = $6_1 * ($5_1 > Math_fround(9.5) ? Math_fround(9.5) : $5_1);
                          $17($0_1, 1050864, 12);
                          break block13;
                         }
                         if (($12_1 & 65535) != 10) {
                          break block13
                         }
                         $9_1 = Math_fround(104.0);
                         $2_1 = 1;
                         $7_1 = HEAPU8[$3_1 + 73 | 0];
                         while (1) {
                          $4_1 = $2_1;
                          $9_1 = Math_fround($5_1 + Math_fround($9_1 * $6_1));
                          block118 : {
                           if (!($9_1 >= Math_fround(44.0))) {
                            break block118
                           }
                           if (!($9_1 <= Math_fround(1036.0))) {
                            break block118
                           }
                           $26($0_1, $1_1, 20, $9_1, Math_fround(56.0), Math_fround(20.0), 84, 16);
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
                          if ($4_1 & ($7_1 | 0) != 0) {
                           continue
                          }
                          break;
                         };
                         break block13;
                        }
                        HEAP8[$3_1 + 77 | 0] = 1;
                        break block13;
                       }
                       HEAP16[$10_1 + 96 >> 1] = 13;
                       HEAP32[$10_1 + 92 >> 2] = 1123811328;
                       HEAP16[$10_1 + 88 >> 1] = 4;
                       HEAP32[$10_1 + 84 >> 2] = 1115947008;
                       $7_1 = $10_1 + 84 | 0;
                       while (1) {
                        $4_1 = $2_1;
                        $2_1 = $7_1 + ($2_1 << 3) | 0;
                        $9_1 = Math_fround($5_1 + Math_fround(HEAPF32[$2_1 >> 2] * $6_1));
                        block119 : {
                         if (!($9_1 >= Math_fround(24.0))) {
                          break block119
                         }
                         if (!($9_1 <= Math_fround(1056.0))) {
                          break block119
                         }
                         $26($0_1, $1_1, 30, $9_1, Math_fround(44.0), Math_fround(108.0), 82, HEAPU16[$2_1 + 4 >> 1]);
                        }
                        $2_1 = 1;
                        if (!($4_1 & 1)) {
                         continue
                        }
                        break;
                       };
                       break block13;
                      }
                      HEAP8[$3_1 + 77 | 0] = 1;
                      break block13;
                     }
                     if (($12_1 & 65535) != 10) {
                      break block13
                     }
                     HEAP16[$10_1 + 96 >> 1] = 28;
                     HEAP32[$10_1 + 92 >> 2] = -1029177344;
                     HEAP16[$10_1 + 88 >> 1] = 18;
                     HEAP32[$10_1 + 84 >> 2] = 0;
                     $7_1 = $10_1 + 84 | 0;
                     while (1) {
                      $4_1 = $2_1;
                      $2_1 = $7_1 + ($2_1 << 3) | 0;
                      $5_1 = Math_fround($9_1 + Math_fround(HEAPF32[$2_1 >> 2] * $6_1));
                      block120 : {
                       if (!($5_1 >= Math_fround(44.0))) {
                        break block120
                       }
                       if (!($5_1 <= Math_fround(1036.0))) {
                        break block120
                       }
                       $26($0_1, $1_1, 26, $5_1, Math_fround(48.0), Math_fround(92.0), 78, HEAPU16[$2_1 + 4 >> 1]);
                      }
                      $2_1 = 1;
                      if (!($4_1 & 1)) {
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
                    $7_1 = $10_1 + 84 | 0;
                    while (1) {
                     $4_1 = $2_1;
                     $2_1 = $7_1 + ($2_1 << 3) | 0;
                     $9_1 = Math_fround($5_1 + Math_fround(HEAPF32[$2_1 >> 2] * $6_1));
                     block121 : {
                      if (!($9_1 >= Math_fround(24.0))) {
                       break block121
                      }
                      if (!($9_1 <= Math_fround(1056.0))) {
                       break block121
                      }
                      $26($0_1, $1_1, 21, $9_1, Math_fround(40.0), Math_fround(84.0), 80, HEAPU16[$2_1 + 4 >> 1]);
                     }
                     $2_1 = 1;
                     if (!($4_1 & 1)) {
                      continue
                     }
                     break;
                    };
                    break block13;
                   }
                   HEAP8[$3_1 + 77 | 0] = 1;
                   break block13;
                  }
                  $2_1 = 29;
                  break block122;
                 }
                 $7_1 = 24;
                 break block123;
                }
                $2_1 = $4_1;
                if (($2_1 | 0) == 3) {
                 break block122
                }
                $7_1 = 17;
                if (($2_1 | 0) == 9) {
                 break block123
                }
               }
               $7_1 = 4;
              }
              $2_1 = $7_1;
              $5_1 = Math_fround(HEAPF32[$3_1 + 4 >> 2] + Math_fround(-46.0));
             }
             $11_1 = HEAP8[$3_1 + 72 | 0];
             $6_1 = HEAPF32[$3_1 >> 2];
             $12($10_1 + 76 | 0, $4_1);
             $13_1 = HEAP32[$10_1 + 120 >> 2];
             $7_1 = HEAP32[$0_1 + 8 >> 2];
             if (($7_1 | 0) == HEAP32[$0_1 >> 2]) {
              $30($0_1)
             }
             HEAP8[$0_1 + 438 | 0] = 9;
             HEAP32[$0_1 + 8 >> 2] = $7_1 + 1;
             $7_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($7_1, 40) | 0;
             HEAP32[$7_1 + 36 >> 2] = 65539;
             HEAP8[$7_1 + 35 | 0] = $2_1;
             HEAP8[$7_1 + 34 | 0] = $1_1;
             HEAP16[$7_1 + 32 >> 1] = 0;
             HEAP32[$7_1 + 28 >> 2] = 110;
             HEAP32[$7_1 + 24 >> 2] = ($13_1 | 0) / 3;
             HEAP32[$7_1 + 12 >> 2] = 0;
             HEAP32[$7_1 + 16 >> 2] = 1112539136;
             HEAPF32[$7_1 + 4 >> 2] = $5_1;
             $2_1 = ($4_1 | 0) == 3 | ($4_1 | 0) == 16;
             HEAPF32[$7_1 + 20 >> 2] = $2_1 ? Math_fround(88.0) : Math_fround(56.0);
             $5_1 = Math_fround($11_1 | 0);
             HEAPF32[$7_1 + 8 >> 2] = ($2_1 ? Math_fround(8.0) : Math_fround(7.0)) * $5_1;
             HEAPF32[$7_1 >> 2] = Math_fround($5_1 * Math_fround(44.0)) + $6_1;
             $17($0_1, 1051195, 10);
             break block13;
            }
            $7_1 = $12_1 & 65535;
            if (($7_1 | 0) == 6) {
             HEAPF32[$3_1 + 8 >> 2] = $5_1 * Math_fround(7.0)
            }
            $4_1 = 0;
            HEAP32[$10_1 + 92 >> 2] = 0;
            HEAP16[$10_1 + 88 >> 1] = 30;
            HEAP32[$10_1 + 84 >> 2] = 1441806;
            $11_1 = (Math_imul(HEAP32[$10_1 + 52 >> 2], 42) | 0) / 100 | 0;
            $2_1 = $10_1 + 84 | 0;
            while (1) {
             block124 : {
              if (($7_1 | 0) != HEAPU16[$2_1 >> 1]) {
               break block124
              }
              $9_1 = Math_fround($6_1 + Math_fround(Math_fround(Math_fround(Math_fround($4_1 >>> 0) * Math_fround(78.0)) + Math_fround(84.0)) * $5_1));
              if (!($9_1 >= Math_fround(24.0))) {
               break block124
              }
              if (!($9_1 <= Math_fround(1056.0))) {
               break block124
              }
              $26($0_1, $1_1, 8, $9_1, Math_fround(44.0), Math_fround(120.0), $11_1, 3);
              HEAP8[$0_1 + 438 | 0] = 9;
             }
             $2_1 = $2_1 + 2 | 0;
             $4_1 = $4_1 + 1 | 0;
             if (($4_1 | 0) != 3) {
              continue
             }
             break;
            };
            break block13;
           }
           HEAPF32[$3_1 + 8 >> 2] = $5_1 * Math_fround(9.5);
           break block13;
          }
          if (($12_1 & 65535) != 4) {
           break block13
          }
          HEAP32[$3_1 + 12 >> 2] = -1052770304;
          $17($0_1, 1050864, 12);
         }
         $28($10_1 + 76 | 0, $3_1);
         block125 : {
          $17_1 = HEAPU16[$10_1 + 76 >> 1];
          if (($17_1 | 0) == 65535) {
           break block125
          }
          $19_1 = HEAPU16[$10_1 + 82 >> 1];
          $20_1 = HEAPU16[$10_1 + 80 >> 1];
          $26_1 = HEAPU16[$10_1 + 78 >> 1];
          $2_1 = 13;
          block127 : {
           block128 : {
            block126 : {
             block129 : {
              $4_1 = HEAPU8[$3_1 + 97 | 0];
              switch ($4_1 - 19 | 0) {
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
             if (($4_1 | 0) == 9) {
              break block128
             }
             break block125;
            }
            $23_1 = 1;
           }
           $2_1 = ((Math_imul(HEAPU16[$3_1 + 56 >> 1], 5) & 65535) >>> 0) / 9 | 0;
          }
          if (($12_1 & 65535) != ($2_1 | 0)) {
           break block125
          }
          $11_1 = HEAP32[$0_1 + 8 >> 2];
          $4_1 = Math_imul($11_1, 40);
          $13_1 = HEAP32[$0_1 + 4 >> 2];
          $2_1 = $13_1;
          while (1) {
           if ($4_1) {
            $4_1 = $4_1 - 40 | 0;
            $7_1 = $2_1;
            $2_1 = $2_1 + 40 | 0;
            if (HEAPU8[$7_1 + 34 | 0] != ($1_1 | 0)) {
             continue
            }
            if ((HEAPU8[$7_1 + 35 | 0] - 35 & 255) >>> 0 >= 7) {
             continue
            }
            break block125;
           }
           break;
          };
          $5_1 = HEAPF32[$16_1 + Math_imul($1_1 ^ 1, 112) >> 2];
          $5_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
          $14_1 = $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1;
          $7_1 = $23_1 ? $19_1 : $26_1;
          $9_1 = HEAPF32[$3_1 + 4 >> 2];
          $6_1 = HEAPF32[$3_1 >> 2];
          $5_1 = Math_fround(HEAP8[$3_1 + 72 | 0]);
          block138 : {
           block130 : {
            switch ((($23_1 ? $20_1 : $17_1) & 65535) - 1 | 0) {
            case 3:
             if (!($7_1 & 65535)) {
              break block138
             }
             $6_1 = Math_fround(Math_fround(($7_1 - 1 & 65535) >>> 0) * Math_fround(.5));
             $2_1 = 0;
             while (1) {
              $5_1 = Math_fround($14_1 + Math_fround(Math_fround(Math_fround(($2_1 & 65535) >>> 0) - $6_1) * Math_fround(54.0)));
              block139 : {
               if (!($5_1 >= Math_fround(24.0))) {
                break block139
               }
               if (!($5_1 <= Math_fround(1056.0))) {
                break block139
               }
               $26($0_1, $1_1, 38, $5_1, Math_fround(42.0), Math_fround(96.0), 72, Math_imul($2_1, 6) + 13 | 0);
              }
              $2_1 = $2_1 + 1 | 0;
              if (($2_1 & 65535) >>> 0 < ($7_1 & 65535) >>> 0) {
               continue
              }
              break;
             };
             break block138;
            case 1:
             $19_1 = $7_1 & 65535;
             if (!$19_1) {
              break block138
             }
             $4_1 = Math_imul($11_1, 40);
             $14_1 = Math_fround($9_1 + Math_fround(-50.0));
             $15_1 = Math_fround($5_1 * Math_fround(9.199999809265137));
             $20_1 = 88 / ($19_1 >>> 0) | 0;
             $24_1 = Math_fround(Math_fround(($7_1 - 1 & 65535) >>> 0) * Math_fround(.5));
             $2_1 = 0;
             $7_1 = $11_1;
             while (1) {
              $9_1 = Math_fround(Math_fround(($2_1 & 65535) >>> 0) - $24_1);
              $25_1 = Math_fround($9_1 * Math_fround(.699999988079071));
              if (HEAP32[$0_1 >> 2] == ($7_1 | 0)) {
               $30($0_1);
               $13_1 = HEAP32[$0_1 + 4 >> 2];
              }
              $16_1 = $4_1 + $13_1 | 0;
              HEAPF32[$16_1 >> 2] = $6_1 + Math_fround(Math_fround(Math_fround(Math_fround(Math_abs($9_1)) * Math_fround(-8.0)) + Math_fround(30.0)) * $5_1);
              $7_1 = $7_1 + 1 | 0;
              HEAP32[$0_1 + 8 >> 2] = $7_1;
              HEAP8[$16_1 + 39 | 0] = $23_1;
              $17_1 = $16_1 + 35 | 0;
              HEAP8[$17_1 | 0] = 36;
              HEAP8[$17_1 + 1 | 0] = 1;
              HEAP8[$17_1 + 2 | 0] = 0;
              HEAP8[$17_1 + 3 | 0] = 0;
              HEAP8[$16_1 + 34 | 0] = $1_1;
              HEAP16[$16_1 + 32 >> 1] = 4;
              HEAP32[$16_1 + 28 >> 2] = 58;
              HEAP32[$16_1 + 24 >> 2] = $20_1;
              $17_1 = $16_1 + 16 | 0;
              HEAP32[$17_1 >> 2] = 1105199104;
              HEAP32[$17_1 + 4 >> 2] = 1101004800;
              HEAPF32[$16_1 + 12 >> 2] = $25_1;
              HEAPF32[$16_1 + 8 >> 2] = $15_1;
              HEAPF32[$16_1 + 4 >> 2] = $14_1 + Math_fround($9_1 * Math_fround(12.0));
              $4_1 = $4_1 + 40 | 0;
              $2_1 = $2_1 + 1 | 0;
              if ($19_1 >>> 0 > ($2_1 & 65535) >>> 0) {
               continue
              }
              break;
             };
             break block138;
            default:
             $26($0_1, $1_1, 35, $14_1, Math_fround(46.0), Math_fround(116.0), 80, 14);
             break block138;
            case 2:
             if (($11_1 | 0) == HEAP32[$0_1 >> 2]) {
              $30($0_1);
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
             HEAPF32[$2_1 + 8 >> 2] = $5_1 * Math_fround(6.0);
             HEAP32[$2_1 + 4 >> 2] = 1132527616;
             HEAPF32[$2_1 >> 2] = $6_1 + Math_fround($5_1 * Math_fround(40.0));
             break block138;
            case 4:
             $26($0_1, $1_1, 39, $6_1, Math_fround(128.0), Math_fround(108.0), 40, 3);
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
             $5_1 = Math_fround($6_1 + Math_fround($5_1 * Math_fround(78.0)));
             $5_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
             $26($0_1, $1_1, 40, $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1, Math_fround(48.0), Math_fround(26.0), 80, 16);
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
              $30($0_1);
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
             HEAPF32[$2_1 + 8 >> 2] = $5_1 * Math_fround(12.0);
             HEAPF32[$2_1 + 4 >> 2] = $9_1 + Math_fround(-46.0);
             HEAPF32[$2_1 >> 2] = $6_1 + Math_fround($5_1 * Math_fround(32.0));
             break block138;
            case 0:
             break block130;
            };
           }
           HEAP32[$10_1 + 84 >> 2] = -1082130432;
           HEAP32[$10_1 + 88 >> 2] = 1065353216;
           $7_1 = $10_1 + 84 | 0;
           $2_1 = 0;
           while (1) {
            $4_1 = $2_1;
            $5_1 = Math_fround($6_1 + Math_fround(HEAPF32[$7_1 + ($2_1 << 2) >> 2] * Math_fround(62.0)));
            block140 : {
             if (!($5_1 >= Math_fround(24.0))) {
              break block140
             }
             if (!($5_1 <= Math_fround(1056.0))) {
              break block140
             }
             $26($0_1, $1_1, 35, $5_1, Math_fround(48.0), Math_fround(104.0), 80, 6);
            }
            $2_1 = 1;
            if (!($4_1 & 1)) {
             continue
            }
            break;
           };
          }
          $2_1 = HEAP32[$0_1 + 8 >> 2];
          if ($2_1 >>> 0 >= $11_1 >>> 0) {
           if (($2_1 | 0) != ($11_1 | 0)) {
            $4_1 = Math_imul($2_1, 40);
            $2_1 = Math_imul($11_1, 40);
            $4_1 = $4_1 - $2_1 | 0;
            $2_1 = ($2_1 + HEAP32[$0_1 + 4 >> 2] | 0) + 39 | 0;
            while (1) {
             HEAP8[$2_1 | 0] = $23_1;
             $2_1 = $2_1 + 40 | 0;
             $4_1 = $4_1 - 40 | 0;
             if ($4_1) {
              continue
             }
             break;
            };
           }
           $17($0_1, 1051195, 10);
           break block125;
          }
          $124($11_1, $2_1, $2_1, 1052152);
          wasm2js_trap();
         }
         block141 : {
          if (($12_1 & 65535) >>> 0 < 8) {
           break block141
          }
          if (($22_1 | 0) != 4) {
           break block141
          }
          $5_1 = Math_fround(HEAPF32[$3_1 + 8 >> 2] * Math_fround(.800000011920929));
          HEAPF32[$3_1 + 8 >> 2] = $5_1;
          if (!(Math_fround($5_1 * Math_fround(HEAP8[$3_1 + 72 | 0])) > Math_fround(0.0))) {
           break block141
          }
          if ($39($0_1, $1_1, $18_1)) {
           break block86
          }
         }
         block151 : {
          block156 : {
           block155 : {
            block142 : {
             if (HEAPU8[$3_1 + 106 | 0] != 1) {
              break block142
             }
             $2_1 = HEAPF32[$3_1 + 4 >> 2] >= Math_fround(295.5) & HEAPF32[$3_1 + 12 >> 2] >= Math_fround(0.0);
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
                       if (HEAP32[$3_1 + 24 >> 2] < 100) {
                        break block150
                       }
                       if (HEAPU8[$3_1 + 88 | 0]) {
                        break block151
                       }
                       if (!HEAPU8[$3_1 + 86 | 0]) {
                        break block150
                       }
                       if (HEAPU8[$3_1 + 87 | 0]) {
                        break block151
                       }
                      }
                      $2_1 = $18_1 & 8;
                      if (HEAPU8[$3_1 + 101 | 0]) {
                       break block152
                      }
                      if (!HEAPU8[$3_1 + 86 | 0]) {
                       break block153
                      }
                      if (HEAPU16[$3_1 + 66 >> 1]) {
                       break block153
                      }
                      if (!$2_1) {
                       break block154
                      }
                      if (!$19($0_1, $1_1)) {
                       break block153
                      }
                      $20($0_1, $1_1);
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
                    if (HEAPU8[$3_1 + 107 | 0] != 1) {
                     break block142
                    }
                    if (HEAP32[$3_1 + 24 >> 2] < 100) {
                     break block142
                    }
                    if (HEAPU8[$3_1 + 88 | 0]) {
                     break block151
                    }
                    if (!HEAPU8[$3_1 + 86 | 0]) {
                     break block142
                    }
                    if (!HEAPU8[$3_1 + 87 | 0]) {
                     break block142
                    }
                    break block151;
                   }
                   if (!$16($0_1, $1_1)) {
                    break block153
                   }
                   $40($0_1, $1_1);
                   break block86;
                  }
                  $4_1 = ($2_1 | 0) != 0;
                  if ($41($0_1, $1_1, $4_1)) {
                   break block155
                  }
                 }
                 if (($22_1 | 0) == 8) {
                  break block142
                 }
                 if (HEAPU8[$3_1 + 85 | 0]) {
                  break block156
                 }
                 if (!HEAPU8[$3_1 + 84 | 0]) {
                  break block142
                 }
                 if (($12_1 & 65535) >>> 0 < 7) {
                  break block142
                 }
                 $4_1 = HEAPU8[$3_1 + 75 | 0];
                 if ($4_1 >>> 0 > 2) {
                  break block142
                 }
                 HEAP8[$3_1 + 75 | 0] = $4_1 + 1;
                 $42($0_1, $1_1, $2_1 ? 15 : 7);
                 break block86;
                }
                if (!HEAPU8[$3_1 + 85 | 0]) {
                 break block142
                }
                $42($0_1, $1_1, 18);
                break block86;
               }
               if (!$2_1) {
                break block142
               }
               if (HEAPU8[$3_1 + 107 | 0] != 1) {
                break block142
               }
               if (HEAP32[$3_1 + 24 >> 2] < 100) {
                break block142
               }
               if (HEAPU8[$3_1 + 88 | 0]) {
                break block151
               }
               if (!HEAPU8[$3_1 + 86 | 0]) {
                break block142
               }
               if (HEAPU8[$3_1 + 87 | 0]) {
                break block151
               }
               break block142;
              }
              if (!$2_1) {
               break block142
              }
              if (HEAPU8[$3_1 + 107 | 0] != 1) {
               break block142
              }
              if (HEAP32[$3_1 + 24 >> 2] < 100) {
               break block142
              }
              if (HEAPU8[$3_1 + 88 | 0]) {
               break block151
              }
              if (!HEAPU8[$3_1 + 86 | 0]) {
               break block142
              }
              if (HEAPU8[$3_1 + 87 | 0]) {
               break block151
              }
              break block142;
             }
             if (!$2_1) {
              break block142
             }
             if (HEAPU8[$3_1 + 107 | 0] != 1) {
              break block142
             }
             if (HEAP32[$3_1 + 24 >> 2] < 100) {
              break block142
             }
             if (HEAPU8[$3_1 + 88 | 0]) {
              break block151
             }
             if (!HEAPU8[$3_1 + 86 | 0]) {
              break block142
             }
             if (HEAPU8[$3_1 + 87 | 0]) {
              break block151
             }
            }
            if (HEAPU16[$3_1 + 54 >> 1] < HEAPU16[$3_1 + 56 >> 1]) {
             break block86
            }
            HEAP16[$3_1 + 106 >> 1] = 0;
            HEAP8[$3_1 + 74 | 0] = 0;
            HEAP16[$3_1 + 54 >> 1] = 0;
            HEAP16[$3_1 + 56 >> 1] = 0;
            HEAP8[$3_1 + 77 | 0] = 0;
            HEAP32[$3_1 + 36 >> 2] = HEAP32[$3_1 + 36 >> 2] + 1;
            HEAP8[$3_1 + 97 | 0] = HEAPF32[$3_1 + 4 >> 2] >= Math_fround(295.5) ? (HEAPF32[$3_1 + 12 >> 2] >= Math_fround(0.0) ? 0 : 3) : 3;
            break block86;
           }
           $43($0_1, $1_1, $4_1);
           break block86;
          }
          $42($0_1, $1_1, $2_1 ? 16 : 8);
          break block86;
         }
         $22($0_1, $1_1, $18_1);
        }
        global$0 = $10_1 + 128 | 0;
        break block9;
       case 8:
        $2_1 = HEAPU16[$8_1 + 54 >> 1] + 1 | 0;
        HEAP16[$8_1 + 54 >> 1] = $2_1 >>> 0 >= 65535 ? 65535 : $2_1;
        if (HEAPU8[$8_1 + 110 | 0] != 1) {
         break block9
        }
        $2_1 = HEAPU16[$8_1 + 58 >> 1];
        if (!$2_1) {
         HEAP8[$8_1 + 97 | 0] = 22;
         HEAP8[$8_1 + 110 | 0] = 0;
         HEAP16[$8_1 + 106 >> 1] = 0;
         HEAP8[$8_1 + 74 | 0] = 0;
         HEAP16[$8_1 + 54 >> 1] = 0;
         HEAP16[$8_1 + 56 >> 1] = 16;
         HEAP16[$8_1 + 76 >> 1] = 0;
         HEAP16[$8_1 + 60 >> 1] = 22;
         HEAP32[$8_1 + 36 >> 2] = HEAP32[$8_1 + 36 >> 2] + 1;
         break block9;
        }
        HEAP16[$8_1 + 58 >> 1] = $2_1 - 1;
        break block9;
       case 1:
       case 18:
        $3_1 = HEAPU16[$8_1 + 54 >> 1] + 1 | 0;
        HEAP16[$8_1 + 54 >> 1] = $3_1;
        if (HEAPU16[$8_1 + 56 >> 1] > ($3_1 & 65535) >>> 0) {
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
      $3_1 = HEAPU16[$8_1 + 54 >> 1] + 1 | 0;
      HEAP16[$8_1 + 54 >> 1] = $3_1 >>> 0 >= 65535 ? 65535 : $3_1;
      $3_1 = HEAPU16[$8_1 + 58 >> 1];
      if (!$3_1) {
       break block157
      }
      HEAP16[$8_1 + 58 >> 1] = $3_1 - 1;
      break block9;
     }
     HEAP16[$8_1 + 54 >> 1] = 0;
     HEAP16[$8_1 + 56 >> 1] = 0;
     HEAP8[$8_1 + 97 | 0] = 0;
     HEAP16[$8_1 + 106 >> 1] = 0;
     HEAP8[$8_1 + 74 | 0] = 0;
     HEAP8[$8_1 + 77 | 0] = 0;
     HEAP32[$8_1 + 36 >> 2] = HEAP32[$8_1 + 36 >> 2] + 1;
    }
    $3_1 = $8_1 + 84 | 0;
    block158 : {
     $7_1 = HEAPU8[$8_1 + 90 | 0];
     $13_1 = HEAPU8[$8_1 + 91 | 0];
     if (!($7_1 | $13_1)) {
      break block158
     }
     if (HEAP32[$8_1 + 28 >> 2] < 1e3) {
      break block158
     }
     $4_1 = HEAPU8[$8_1 + 73 | 0];
     if ($4_1 >>> 0 > 2) {
      break block158
     }
     if (!(HEAPF32[$8_1 + 4 >> 2] >= Math_fround(295.5))) {
      break block158
     }
     if (!(HEAPF32[$8_1 + 12 >> 2] >= Math_fround(0.0))) {
      break block158
     }
     $2_1 = HEAPU8[$8_1 + 105 | 0] ? 1 : $7_1 >>> 0 < $13_1 >>> 0;
     block161 : {
      block160 : {
       if (!(HEAP8[$8_1 + 103 | 0] & 1 ? $4_1 : 0)) {
        if (!$4_1) {
         break block160
        }
        $4_1 = HEAPU8[$8_1 + 101 | 0];
        $7_1 = $4_1 ^ $2_1;
        HEAP8[$8_1 + 104 | 0] = $7_1;
        $2_1 = $7_1 & 1 ? $4_1 : $2_1;
        break block161;
       }
       HEAP8[$8_1 + 104 | 0] = 1;
       $2_1 = HEAPU8[$8_1 + 101 | 0];
       break block161;
      }
      HEAP8[$8_1 + 104 | 0] = 0;
     }
     HEAP32[$3_1 >> 2] = 0;
     HEAP32[$3_1 + 4 >> 2] = 0;
     HEAP8[$3_1 + 8 | 0] = 0;
     HEAP8[$8_1 + 97 | 0] = 24;
     HEAP16[$8_1 + 106 >> 1] = 0;
     HEAP8[$8_1 + 74 | 0] = 0;
     HEAP16[$8_1 + 54 >> 1] = 0;
     HEAP16[$8_1 + 56 >> 1] = 42;
     HEAP8[$8_1 + 77 | 0] = 0;
     HEAP16[$8_1 + 60 >> 1] = 46;
     HEAP32[$8_1 + 8 >> 2] = 0;
     HEAP8[$8_1 + 102 | 0] = $2_1 & 1;
     HEAP32[$8_1 + 36 >> 2] = HEAP32[$8_1 + 36 >> 2] + 1;
     $17($0_1, 1052620, 8);
     break block9;
    }
    block162 : {
     if (!HEAPU8[$8_1 + 92 | 0]) {
      break block162
     }
     $6_1 = HEAPF32[$8_1 + 4 >> 2];
     if (!($6_1 >= Math_fround(295.5))) {
      break block162
     }
     if (!(HEAPF32[$8_1 + 12 >> 2] >= Math_fround(0.0))) {
      break block162
     }
     if (!$48($0_1, $1_1)) {
      break block162
     }
     HEAP32[$3_1 >> 2] = 0;
     HEAP32[$3_1 + 4 >> 2] = 0;
     HEAP8[$3_1 + 8 | 0] = 0;
     HEAP8[$8_1 + 97 | 0] = 31;
     HEAP32[$8_1 + 8 >> 2] = 0;
     HEAP16[$8_1 + 106 >> 1] = 0;
     HEAP8[$8_1 + 74 | 0] = 0;
     HEAP16[$8_1 + 54 >> 1] = 0;
     HEAP16[$8_1 + 56 >> 1] = 38;
     HEAP8[$8_1 + 77 | 0] = 0;
     HEAP16[$8_1 + 60 >> 1] = 38;
     HEAP32[$8_1 + 36 >> 2] = HEAP32[$8_1 + 36 >> 2] + 1;
     $2_1 = $1_1 ^ 1;
     HEAP32[$8_1 + 24 >> 2] = HEAP32[$8_1 + 24 >> 2] + ((HEAPU8[(Math_imul($2_1, 28) + $0_1 | 0) + 368 | 0] & 6) == 2 ? -25 : -50);
     $9_1 = HEAPF32[$11_1 + Math_imul($2_1, 112) >> 2];
     $5_1 = HEAPF32[$8_1 >> 2];
     $2_1 = HEAPU8[$8_1 + 100 | 0];
     HEAP32[$21_1 + 20 >> 2] = 230;
     HEAP32[$21_1 + 12 >> 2] = 250;
     HEAP32[$21_1 + 16 >> 2] = 190;
     $3_1 = HEAP32[$21_1 + 12 + (((HEAPU8[$2_1 + 1055072 | 0] | (HEAPU8[$2_1 + 1055054 | 0] << 8 | HEAPU8[$2_1 + 1055036 | 0] << 16)) & 16711680) >>> 14) >> 2];
     $2_1 = Math_imul($1_1, 28) + $0_1 | 0;
     HEAP8[$2_1 + 367 | 0] = 0;
     HEAP8[$2_1 + 368 | 0] = 1;
     HEAP8[$2_1 + 366 | 0] = $5_1 <= $9_1 ? 1 : -1;
     HEAP16[$2_1 + 364 >> 1] = 0;
     HEAPF32[$2_1 + 352 >> 2] = $5_1;
     HEAP32[$2_1 + 348 >> 2] = $3_1;
     HEAP32[$2_1 + 344 >> 2] = $3_1;
     HEAP32[$2_1 + 356 >> 2] = 2228224;
     HEAP32[$2_1 + 360 >> 2] = 600;
     HEAP8[$0_1 + 440 | 0] = $1_1;
     HEAP16[$0_1 + 438 >> 1] = 8712;
     $18($0_1, 5, $5_1, Math_fround($6_1 + Math_fround(-42.0)), 24);
     $17($0_1, 1051895, 10);
     break block9;
    }
    if ($39($0_1, $1_1, $2_1)) {
     break block9
    }
    block163 : {
     if (HEAPU16[$8_1 + 64 >> 1]) {
      break block163
     }
     $6_1 = HEAPF32[$8_1 + 4 >> 2];
     if (!($6_1 >= Math_fround(295.5))) {
      break block163
     }
     if (!(HEAPF32[$8_1 + 12 >> 2] >= Math_fround(0.0))) {
      break block163
     }
     block164 : {
      if (!HEAPU8[$8_1 + 96 | 0]) {
       if (!HEAPU8[$8_1 + 87 | 0]) {
        break block163
       }
       $2_1 = $2_1 & 1 ? -1 : $2_1 >>> 1 & 1;
       break block164;
      }
      $2_1 = HEAPU8[$8_1 + 95 | 0];
     }
     $12($21_1 + 12 | 0, HEAPU8[$8_1 + 98 | 0]);
     HEAP8[$8_1 + 96 | 0] = 0;
     HEAP8[$8_1 + 87 | 0] = 0;
     $3_1 = $2_1 & 255;
     if (!$3_1) {
      HEAP16[$8_1 + 106 >> 1] = 0;
      HEAP8[$8_1 + 74 | 0] = 0;
      HEAP16[$8_1 + 54 >> 1] = 0;
      HEAP16[$8_1 + 56 >> 1] = 20;
      HEAP8[$8_1 + 97 | 0] = 6;
      HEAP8[$8_1 + 77 | 0] = 0;
      HEAP16[$8_1 + 62 >> 1] = 10;
      HEAP16[$8_1 + 64 >> 1] = 24;
      HEAP32[$8_1 + 36 >> 2] = HEAP32[$8_1 + 36 >> 2] + 1;
      HEAPF32[$8_1 + 8 >> 2] = HEAPF32[$8_1 + 8 >> 2] * Math_fround(.30000001192092896);
      $17($0_1, 1051584, 12);
      break block9;
     }
     $9_1 = HEAPF32[$8_1 >> 2];
     HEAP8[$8_1 + 97 | 0] = 4;
     HEAP16[$8_1 + 106 >> 1] = 0;
     HEAP8[$8_1 + 74 | 0] = 0;
     HEAP16[$8_1 + 54 >> 1] = 0;
     HEAP8[$8_1 + 77 | 0] = 0;
     HEAP16[$8_1 + 64 >> 1] = 24;
     HEAP32[$8_1 + 36 >> 2] = HEAP32[$8_1 + 36 >> 2] + 1;
     $4_1 = $3_1;
     $3_1 = HEAPU8[$8_1 + 72 | 0];
     $4_1 = ($4_1 | 0) == ($3_1 | 0);
     HEAP16[$8_1 + 56 >> 1] = $4_1 ? 13 : 15;
     HEAP16[$8_1 + 60 >> 1] = $4_1 ? 5 : 9;
     $15_1 = ($3_1 | 0) == ($2_1 & 255) ? Math_fround(1.0) : Math_fround(.8199999928474426);
     $5_1 = Math_fround(1.0);
     block165 : {
      if (!HEAPU8[$8_1 + 73 | 0]) {
       break block165
      }
      $5_1 = Math_fround(1.0);
      if (HEAP8[$8_1 + 101 | 0] & 1) {
       break block165
      }
      $5_1 = HEAPU8[$8_1 + 99 | 0] == 15 ? Math_fround(1.850000023841858) : Math_fround(1.0);
     }
     (wasm2js_i32$0 = $8_1, wasm2js_f32$0 = Math_fround($15_1 * Math_fround($5_1 * Math_fround(Math_fround(HEAPF32[$21_1 + 24 >> 2] * Math_fround($2_1 << 24 >> 24)) * $49($8_1))))), HEAPF32[wasm2js_i32$0 + 8 >> 2] = wasm2js_f32$0;
     $18($0_1, 4, $9_1, Math_fround($6_1 + Math_fround(-6.0)), 12);
     $17($0_1, 1051596, 4);
     break block9;
    }
    $4_1 = global$0 - 80 | 0;
    global$0 = $4_1;
    $7_1 = Math_imul($1_1, 112) + $0_1 | 0;
    $12($4_1 + 4 | 0, HEAPU8[$7_1 + 218 | 0]);
    $5_1 = HEAPF32[$4_1 + 8 >> 2];
    $3_1 = $7_1 + 120 | 0;
    $6_1 = $49($3_1);
    HEAP16[$7_1 + 174 >> 1] = HEAPU16[$7_1 + 174 >> 1] + 1;
    $18_1 = $2_1 >>> 1 & 1;
    $10_1 = $2_1 & 1;
    $11_1 = $18_1 - $10_1 | 0;
    $5_1 = Math_fround($5_1 * $6_1);
    block171 : {
     block168 : {
      block167 : {
       block169 : {
        block170 : {
         block166 : {
          $15_1 = HEAPF32[$7_1 + 124 >> 2];
          $24_1 = HEAPF32[$7_1 + 132 >> 2];
          if (!($15_1 >= Math_fround(295.5) & $24_1 >= Math_fround(0.0))) {
           $6_1 = Math_fround($5_1 * Math_fround(1.149999976158142));
           $9_1 = Math_fround(-$6_1);
           if (!($6_1 >= Math_fround(0.0))) {
            break block166
           }
           $14_1 = Math_fround($11_1 | 0);
           $25_1 = Math_fround(Math_fround($14_1 * Math_fround(.18000000715255737)) + HEAPF32[$3_1 + 8 >> 2]);
           $9_1 = $9_1 > $25_1 ? $9_1 : $25_1;
           HEAPF32[$3_1 + 8 >> 2] = $6_1 < $9_1 ? $6_1 : $9_1;
           if (($10_1 | 0) == ($18_1 | 0)) {
            break block167
           }
           if (!($24_1 < Math_fround(HEAPF32[$4_1 + 12 >> 2] * Math_fround(.5)))) {
            break block167
           }
           HEAPF32[$3_1 + 8 >> 2] = Math_fround($5_1 * $14_1) * Math_fround(.949999988079071);
           break block167;
          }
          HEAP16[$3_1 + 108 >> 1] = 0;
          if (HEAPU8[$3_1 + 89 | 0]) {
           HEAP8[$3_1 + 97 | 0] = 3;
           HEAP8[$3_1 + 89 | 0] = 0;
           HEAP16[$3_1 + 106 >> 1] = 0;
           HEAP8[$3_1 + 74 | 0] = 0;
           HEAP16[$3_1 + 54 >> 1] = 0;
           HEAP16[$3_1 + 56 >> 1] = 0;
           HEAP8[$3_1 + 77 | 0] = 0;
           HEAPF32[$3_1 + 12 >> 2] = HEAPF32[$4_1 + 12 >> 2];
           HEAP32[$3_1 + 36 >> 2] = HEAP32[$3_1 + 36 >> 2] + 1;
           HEAPF32[$3_1 + 8 >> 2] = Math_fround($5_1 * Math_fround($11_1 | 0)) * Math_fround(.949999988079071);
           break block168;
          }
          if ($2_1 & 8) {
           HEAPF32[$3_1 + 8 >> 2] = HEAPF32[$3_1 + 8 >> 2] * Math_fround(.5);
           $2_1 = 2;
           break block169;
          }
          if (($10_1 | 0) == ($18_1 | 0)) {
           break block170
          }
          HEAPF32[$3_1 + 8 >> 2] = Math_fround($5_1 * Math_fround($11_1 | 0)) * (HEAPU8[$3_1 + 72 | 0] == ($11_1 & 255) ? Math_fround(1.0) : Math_fround(.800000011920929));
          $2_1 = 1;
          break block169;
         }
         HEAPF32[$4_1 + 56 >> 2] = $9_1;
         HEAPF32[$4_1 + 60 >> 2] = $6_1;
         HEAP32[$4_1 + 72 >> 2] = $4_1 + 60;
         HEAP32[$4_1 + 76 >> 2] = 1;
         HEAP32[$4_1 + 64 >> 2] = $4_1 + 56;
         HEAP32[$4_1 + 68 >> 2] = 1;
         $122(1048835, $4_1 - -64 | 0, 1050500);
         wasm2js_trap();
        }
        HEAPF32[$3_1 + 8 >> 2] = HEAPF32[$3_1 + 8 >> 2] * Math_fround(.550000011920929);
        $2_1 = 0;
       }
       if (($2_1 | 0) == HEAPU8[$3_1 + 97 | 0]) {
        break block171
       }
       HEAP16[$3_1 + 54 >> 1] = 0;
       HEAP8[$3_1 + 97 | 0] = $2_1;
       break block171;
      }
      HEAP8[$3_1 + 97 | 0] = 3;
      if (!HEAPU8[$3_1 + 89 | 0]) {
       break block171
      }
      if (HEAPU8[$3_1 + 109 | 0]) {
       break block171
      }
      block173 : {
       block172 : {
        if (!HEAPU8[$3_1 + 73 | 0]) {
         break block172
        }
        if (HEAP8[$3_1 + 101 | 0] & 1) {
         break block172
        }
        if (!HEAPU8[$3_1 + 99 | 0]) {
         break block173
        }
       }
       if (!$44($3_1, 2)) {
        break block171
       }
      }
      HEAP8[$3_1 + 109 | 0] = 1;
      HEAP8[$3_1 + 89 | 0] = 0;
      HEAPF32[$3_1 + 12 >> 2] = HEAPF32[$4_1 + 12 >> 2] * Math_fround(.8600000143051147);
      HEAPF32[$3_1 + 8 >> 2] = $5_1 * $14_1;
      $18($0_1, 5, HEAPF32[$3_1 >> 2], Math_fround($15_1 + Math_fround(-6.0)), 12);
     }
     $17($0_1, 1051600, 4);
    }
    global$0 = $4_1 + 80 | 0;
   }
   $2_1 = (Math_imul($1_1, 112) + $0_1 | 0) + 204 | 0;
   $0_1 = 0;
   while (1) {
    $3_1 = $0_1 + $2_1 | 0;
    $1_1 = HEAPU8[$3_1 | 0];
    HEAP8[$3_1 | 0] = $1_1 - (($1_1 | 0) != 0);
    $0_1 = $0_1 + 1 | 0;
    if (($0_1 | 0) != 9) {
     continue
    }
    break;
   };
   $0_1 = HEAPU8[$8_1 + 96 | 0];
   HEAP8[$8_1 + 96 | 0] = $0_1 - (($0_1 | 0) != 0);
  }
  global$0 = $21_1 - -64 | 0;
 }
 
 function $47($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = Math_fround(0), $6_1 = 0, $7_1 = Math_fround(0), $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = Math_fround(0), $16_1 = Math_fround(0), $17_1 = Math_fround(0);
  $9_1 = global$0 - 16 | 0;
  global$0 = $9_1;
  $11_1 = $0_1 + 344 | 0;
  $3_1 = $11_1 + Math_imul($1_1, 28) | 0;
  $4_1 = HEAPU8[$3_1 + 23 | 0];
  HEAP8[$3_1 + 23 | 0] = $4_1 - (($4_1 | 0) != 0);
  $4_1 = HEAPU8[$3_1 + 24 | 0];
  block : {
   if (!$4_1) {
    $0_1 = HEAPU16[$3_1 + 20 >> 1];
    HEAP16[$3_1 + 20 >> 1] = $0_1 - (($0_1 | 0) != 0);
    break block;
   }
   $8_1 = HEAPU16[$3_1 + 12 >> 1];
   $6_1 = $8_1 + 1 | 0;
   HEAP16[$3_1 + 12 >> 1] = $6_1;
   $10_1 = HEAPU16[$3_1 + 18 >> 1];
   HEAP16[$3_1 + 18 >> 1] = $10_1 - (($10_1 | 0) != 0);
   $12_1 = HEAPU16[$3_1 + 14 >> 1] - 1 | 0;
   block9 : {
    block13 : {
     block17 : {
      block8 : {
       block3 : {
        switch ($4_1 - 2 | 0) {
        case 2:
         $4_1 = $0_1 + 120 | 0;
         $2_1 = $4_1 + Math_imul($1_1, 112) | 0;
         $7_1 = HEAPF32[$2_1 >> 2];
         $2_1 = HEAPU8[$2_1 + 100 | 0];
         $5_1 = HEAPF32[$4_1 + Math_imul($1_1 ^ 1, 112) >> 2];
         $4_1 = HEAP8[$3_1 + 22 | 0];
         HEAP32[$9_1 + 8 >> 2] = 114;
         HEAP32[$9_1 >> 2] = 94;
         HEAP32[$9_1 + 4 >> 2] = 100;
         $5_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
         $5_1 = $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1;
         $10_1 = HEAPU8[$2_1 + 1055072 | 0] | (HEAPU8[$2_1 + 1055054 | 0] << 8 | HEAPU8[$2_1 + 1055036 | 0] << 16);
         $2_1 = (Math_imul(HEAP32[($10_1 >>> 14 & 12) + $9_1 >> 2], 190) | 0) / 100 | 0;
         block6 : {
          switch (($10_1 & 255) - 1 | 0) {
          default:
           if (($8_1 | 0) == 25) {
            break block8
           }
           if (($8_1 | 0) != 43) {
            break block9
           }
           HEAP8[$0_1 + 438 | 0] = 18;
           $17($0_1, 1051924, 10);
           break block9;
          case 0:
           if (($6_1 & 65535) >>> 0 <= 11) {
            break block9
           }
           $4_1 = $8_1 - 11 | 0;
           if (($4_1 & 65535) >>> 0 > 47) {
            break block9
           }
           if ($4_1 & 7) {
            break block9
           }
           HEAPF32[$3_1 + 8 >> 2] = $5_1;
           $8_1 = $1_1;
           $1_1 = ($4_1 & 65535) == 40;
           $26($0_1, $8_1, 47, $5_1, $1_1 ? Math_fround(96.0) : Math_fround(64.0), Math_fround(130.0), ($2_1 << 3) / 42 << $1_1, 15);
           HEAP8[$0_1 + 438 | 0] = 6;
           break block9;
          case 1:
           break block6;
          };
         }
         if (($6_1 & 65535) != 14) {
          if (($8_1 - 30 & 65535) >>> 0 >= 43) {
           break block9
          }
          $1_1 = $0_1;
          $0_1 = HEAPU8[$0_1 + 438 | 0];
          HEAP8[$1_1 + 438 | 0] = $0_1 >>> 0 <= 6 ? 6 : $0_1;
          break block9;
         }
         $5_1 = Math_fround($4_1 | 0);
         HEAPF32[$3_1 + 8 >> 2] = $7_1 + Math_fround($5_1 * Math_fround(330.0));
         $26($0_1, $1_1, 47, Math_fround($7_1 + Math_fround($5_1 * Math_fround(336.0))), Math_fround(610.0), Math_fround(84.0), ($2_1 << 3) / 30 | 0, 16);
         $1_1 = HEAP32[$0_1 + 8 >> 2];
         if (!$1_1) {
          break block9
         }
         $0_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($1_1, 40) | 0;
         if (($0_1 | 0) == 40) {
          break block9
         }
         HEAP8[$0_1 - 4 | 0] = 5;
         HEAP32[$0_1 - 36 >> 2] = 1131806720;
         HEAP16[$0_1 - 12 >> 1] = 64;
         break block9;
        default:
         $2_1 = $6_1 & 65535;
         block10 : {
          if (($2_1 | 0) != 12) {
           break block10
          }
          HEAP8[$0_1 + 438 | 0] = 16;
          HEAP8[$0_1 + 436 | 0] = 6;
          $6_1 = $0_1 + 120 | 0;
          $5_1 = HEAPF32[$6_1 + Math_imul($1_1, 112) >> 2];
          HEAP32[$9_1 + 8 >> 2] = -1082130432;
          HEAP32[$9_1 + 12 >> 2] = 1065353216;
          $8_1 = $9_1 + 8 | 0;
          $4_1 = 0;
          while (1) {
           $7_1 = HEAPF32[$4_1 + $8_1 >> 2];
           $18($0_1, 4, Math_fround($5_1 + Math_fround($7_1 * Math_fround(50.0))), Math_fround(292.0), 16);
           $18($0_1, 4, Math_fround($5_1 + Math_fround($7_1 * Math_fround(104.0))), Math_fround(292.0), 20);
           $4_1 = $4_1 + 4 | 0;
           if (($4_1 | 0) != 8) {
            continue
           }
           break;
          };
          $17($0_1, 1051924, 10);
          $0_1 = $6_1 + Math_imul($1_1 ^ 1, 112) | 0;
          $7_1 = HEAPF32[$0_1 >> 2];
          if (Math_fround(Math_abs(Math_fround($7_1 - $5_1))) > Math_fround(150.0)) {
           break block10
          }
          if (HEAPU16[$0_1 + 60 >> 1]) {
           break block10
          }
          $1_1 = HEAPU8[$0_1 + 97 | 0];
          block11 : {
           if ($1_1 >>> 0 > 31) {
            break block11
           }
           if (1 << $1_1 & -2141167616) {
            break block10
           }
           if (($1_1 | 0) != 12) {
            break block11
           }
           if (HEAPU8[$0_1 + 110 | 0]) {
            break block10
           }
           if (HEAPU8[$0_1 + 76 | 0] > 3) {
            break block10
           }
          }
          block12 : {
           if (!(HEAPF32[$0_1 + 4 >> 2] >= Math_fround(295.5))) {
            break block12
           }
           if (!(HEAPF32[$0_1 + 12 >> 2] >= Math_fround(0.0))) {
            break block12
           }
           HEAP16[$0_1 + 106 >> 1] = 0;
           HEAP8[$0_1 + 74 | 0] = 0;
           HEAP16[$0_1 + 54 >> 1] = 0;
           HEAP16[$0_1 + 56 >> 1] = 0;
           HEAP8[$0_1 + 97 | 0] = 11;
           HEAP8[$0_1 + 77 | 0] = 0;
           HEAP16[$0_1 + 68 >> 1] = 0;
           HEAP16[$0_1 + 58 >> 1] = 12;
           HEAP32[$0_1 + 36 >> 2] = HEAP32[$0_1 + 36 >> 2] + 1;
          }
          HEAP16[$0_1 + 62 >> 1] = 0;
          HEAPF32[$0_1 + 8 >> 2] = $5_1 <= $7_1 ? Math_fround(10.0) : Math_fround(-10.0);
         }
         if ($2_1 >>> 0 <= ($12_1 & 65535) >>> 0) {
          break block
         }
         HEAP32[$3_1 + 12 >> 2] = 0;
         HEAP8[$3_1 + 24 | 0] = 2;
         break block;
        case 0:
        case 1:
         block14 : {
          if (($12_1 & 65535) >>> 0 >= ($6_1 & 65535) >>> 0) {
           $6_1 = HEAPU16[$3_1 + 16 >> 1];
           HEAP16[$3_1 + 16 >> 1] = $6_1 - (($6_1 | 0) != 0);
           if ($6_1 >>> 0 < 2) {
            $6_1 = ($4_1 | 0) != 2;
            $4_1 = 3;
            if (!$6_1) {
             break block13
            }
           }
           $3_1 = Math_imul($1_1, 112) + $0_1 | 0;
           if (!HEAPU8[$3_1 + 212 | 0]) {
            break block
           }
           if (($4_1 | 0) != 2) {
            break block
           }
           break block14;
          }
          HEAP32[$3_1 + 12 >> 2] = 0;
          HEAP8[$3_1 + 24 | 0] = 2;
          $4_1 = HEAPU16[$3_1 + 16 >> 1];
          HEAP16[$3_1 + 16 >> 1] = $4_1 - (($4_1 | 0) != 0);
          if ($4_1 >>> 0 < 2) {
           break block13
          }
          $3_1 = Math_imul($1_1, 112) + $0_1 | 0;
          if (!HEAPU8[$3_1 + 212 | 0]) {
           break block
          }
         }
         $4_1 = $3_1 + 120 | 0;
         $6_1 = HEAPU8[$4_1 + 97 | 0];
         if ($6_1 - 11 >>> 0 < 2) {
          break block
         }
         $3_1 = $3_1 + 212 | 0;
         block15 : {
          switch ($6_1 - 21 | 0) {
          case 0:
          case 2:
           break block;
          default:
           break block15;
          };
         }
         if (HEAP32[$4_1 + 16 >> 2] <= 0) {
          break block
         }
         $6_1 = $2_1 & 8;
         if (!$6_1 & $10_1 >>> 0 > 1) {
          break block
         }
         HEAP8[$3_1 | 0] = 0;
         if ((HEAPU8[($11_1 + Math_imul($1_1 ^ 1, 28) | 0) + 24 | 0] & 6) == 2) {
          $3_1 = 0;
          while (1) {
           block16 : {
            $2_1 = $3_1;
            if (($3_1 | 0) == 224) {
             break block16
            }
            $4_1 = $0_1 + $3_1 | 0;
            if (!(HEAPF32[$4_1 + 124 >> 2] >= Math_fround(295.5))) {
             break block16
            }
            if (!(HEAPF32[$4_1 + 132 >> 2] >= Math_fround(0.0))) {
             break block16
            }
            if (HEAP32[$4_1 + 136 >> 2] <= 0) {
             break block16
            }
            $3_1 = $3_1 + 112 | 0;
            $4_1 = HEAPU8[$4_1 + 217 | 0];
            if ($4_1 >>> 0 > 30) {
             continue
            }
            if (!(1 << $4_1 & 1676680192)) {
             continue
            }
           }
           break;
          };
          if (($2_1 | 0) == 224) {
           break block17
          }
         }
         if (!$6_1) {
          $6_1 = global$0 - 16 | 0;
          global$0 = $6_1;
          $8_1 = 1;
          $2_1 = $0_1 + 120 | 0;
          $5_1 = HEAPF32[$2_1 + Math_imul($1_1 ^ 1, 112) >> 2];
          $3_1 = $2_1 + Math_imul($1_1, 112) | 0;
          $2_1 = HEAPU8[$3_1 + 100 | 0];
          $17_1 = HEAPF32[$3_1 >> 2];
          HEAP32[$6_1 + 12 >> 2] = 114;
          HEAP32[$6_1 + 4 >> 2] = 94;
          HEAP32[$6_1 + 8 >> 2] = 100;
          $7_1 = $5_1 >= $17_1 ? Math_fround(1.0) : Math_fround(-1.0);
          $5_1 = Math_fround(Math_abs(Math_fround($5_1 - $17_1)));
          $2_1 = HEAPU8[$2_1 + 1055072 | 0] | (HEAPU8[$2_1 + 1055054 | 0] << 8 | HEAPU8[$2_1 + 1055036 | 0] << 16);
          $11_1 = $2_1 >>> 16 | 0;
          $4_1 = (Math_imul(HEAP32[($6_1 + 4 | 0) + ($11_1 << 2) >> 2], 84) | 0) / 100 | 0;
          $12_1 = 8;
          $3_1 = 22;
          $13_1 = Math_fround(17.0);
          $15_1 = Math_fround(152.0);
          $14_1 = Math_fround(34.0);
          $16_1 = Math_fround(236.0);
          block23 : {
           block20 : {
            block18 : {
             block21 : {
              switch (($2_1 >>> 8 & 255) - 1 | 0) {
              default:
               $5_1 = $5_1 < Math_fround(46.0) ? Math_fround(46.0) : $5_1;
               $15_1 = $5_1 > Math_fround(262.0) ? Math_fround(262.0) : $5_1;
               $3_1 = 24;
               $13_1 = Math_fround(75.0);
               $14_1 = Math_fround(150.0);
               $16_1 = Math_fround(92.0);
               break block18;
              case 1:
               $3_1 = 21;
               $13_1 = Math_fround(88.0);
               $15_1 = Math_fround(150.0);
               $14_1 = Math_fround(60.0);
               $16_1 = Math_fround(226.0);
               break block18;
              case 0:
               break block18;
              case 2:
               break block20;
              case 3:
               break block21;
              };
             }
             $5_1 = $5_1 < Math_fround(46.0) ? Math_fround(46.0) : $5_1;
             $15_1 = $5_1 > Math_fround(330.0) ? Math_fround(330.0) : $5_1;
             $4_1 = ($4_1 << 2) / 5 | 0;
             $3_1 = 26;
             $13_1 = Math_fround(55.0);
             $14_1 = Math_fround(110.0);
             $16_1 = Math_fround(66.0);
            }
            $10_1 = $3_1 + 24 | 0;
            $5_1 = Math_fround($7_1 * $15_1);
            break block23;
           }
           $8_1 = 3;
           $4_1 = (Math_imul($4_1, 3) | 0) / 8 | 0;
           $10_1 = 63;
           $14_1 = Math_fround(84.0);
           $13_1 = Math_fround(44.0);
           $3_1 = 25;
           $12_1 = 34;
           $5_1 = Math_fround($7_1 * Math_fround(168.0));
          }
          $2_1 = Math_imul($1_1, 28) + $0_1 | 0;
          HEAP16[$2_1 + 358 >> 1] = $10_1;
          HEAP16[$2_1 + 356 >> 1] = 0;
          HEAP8[$2_1 + 368 | 0] = 3;
          HEAP16[$6_1 + 8 >> 1] = 136;
          HEAP16[$6_1 + 4 >> 1] = 128;
          HEAP16[$6_1 + 6 >> 1] = 88;
          $11_1 = HEAPU16[($6_1 + 4 | 0) + ($11_1 << 1) >> 1];
          HEAP8[$2_1 + 366 | 0] = $7_1 == $7_1 ? ($7_1 > Math_fround(127.0) ? 127 : $7_1 >= Math_fround(-128.0) ? (Math_fround(Math_abs($7_1)) < Math_fround(2147483648.0) ? ~~$7_1 : -2147483648) : -128) : 0;
          $5_1 = Math_fround($17_1 + $5_1);
          HEAPF32[$2_1 + 352 >> 2] = $5_1;
          HEAP16[$2_1 + 362 >> 1] = $11_1;
          $26($0_1, $1_1, 46, $5_1, $16_1, $14_1, $4_1, $3_1);
          $1_1 = HEAP32[$0_1 + 8 >> 2];
          block24 : {
           if (!$1_1) {
            break block24
           }
           $1_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($1_1, 40) | 0;
           if (($1_1 | 0) == 40) {
            break block24
           }
           HEAP8[$1_1 - 4 | 0] = $8_1;
           HEAPF32[$1_1 - 36 >> 2] = Math_fround(296.0) - $13_1;
           HEAP16[$1_1 - 12 >> 1] = $3_1 + $12_1;
          }
          $17($0_1, 1051884, 11);
          global$0 = $6_1 + 16 | 0;
          break block;
         }
         HEAP8[$0_1 + 440 | 0] = $1_1;
         HEAP16[$0_1 + 438 >> 1] = 7690;
         $2_1 = Math_imul($1_1, 28) + $0_1 | 0;
         HEAP8[$2_1 + 368 | 0] = 4;
         HEAP32[$2_1 + 356 >> 2] = 5505024;
         $3_1 = $0_1 + 120 | 0;
         $5_1 = HEAPF32[$3_1 + Math_imul($1_1 ^ 1, 112) >> 2];
         HEAPF32[$2_1 + 352 >> 2] = $5_1;
         HEAP8[$2_1 + 366 | 0] = $5_1 >= HEAPF32[$3_1 + Math_imul($1_1, 112) >> 2] ? 1 : -1;
         $17($0_1, 1051895, 10);
         break block;
        case 3:
        case 4:
         break block3;
        };
       }
       if (($12_1 & 65535) >>> 0 >= ($6_1 & 65535) >>> 0) {
        break block
       }
       HEAP32[$3_1 >> 2] = 0;
       HEAP32[$3_1 + 4 >> 2] = 0;
       HEAP32[$3_1 + 8 >> 2] = 0;
       HEAP32[$3_1 + 12 >> 2] = 0;
       HEAP32[$3_1 + 16 >> 2] = 0;
       HEAP8[$3_1 + 24 | 0] = 0;
       HEAP16[$3_1 + 22 >> 1] = 0;
       HEAP16[$3_1 + 20 >> 1] = HEAPU8[$0_1 + 429 | 0] == 3 ? 90 : 540;
       break block;
      }
      HEAPF32[$3_1 + 8 >> 2] = $5_1;
      $26($0_1, $1_1, 47, $5_1, Math_fround(168.0), Math_fround(170.0), $2_1, 18);
      break block9;
     }
     $3_1 = 0;
     HEAP16[$0_1 + 420 >> 1] = 1;
     HEAP32[$0_1 + 8 >> 2] = 0;
     $1_1 = HEAP32[$0_1 + 348 >> 2];
     $2_1 = (Math_imul(HEAP32[$0_1 + 344 >> 2], 100) | 0) / ((($1_1 | 0) <= 1 ? 1 : $1_1) | 0) | 0;
     $8_1 = Math_imul(HEAP32[$0_1 + 372 >> 2], 100);
     $1_1 = $0_1;
     $0_1 = HEAP32[$0_1 + 376 >> 2];
     HEAP32[$1_1 + 400 >> 2] = (Math_imul($2_1 - (($8_1 | 0) / ((($0_1 | 0) <= 1 ? 1 : $0_1) | 0) | 0) | 0, 18) | 0) / 100;
     $4_1 = $1_1 + 120 | 0;
     $8_1 = $1_1 + 344 | 0;
     $0_1 = 1;
     while (1) {
      $6_1 = $8_1 + Math_imul($3_1, 28) | 0;
      HEAP8[$6_1 + 24 | 0] = 2;
      HEAP32[$6_1 + 12 >> 2] = 0;
      $2_1 = $4_1 + Math_imul($3_1, 112) | 0;
      HEAP8[$2_1 + 97 | 0] = 31;
      HEAP16[$2_1 + 106 >> 1] = 0;
      HEAP8[$2_1 + 74 | 0] = 0;
      HEAP8[$2_1 + 77 | 0] = 0;
      HEAP16[$2_1 + 54 >> 1] = 19;
      HEAP16[$2_1 + 56 >> 1] = 38;
      HEAP8[$2_1 + 83 | 0] = 0;
      HEAP8[$2_1 + 84 | 0] = 0;
      HEAP8[$2_1 + 85 | 0] = 0;
      HEAP8[$2_1 + 86 | 0] = 0;
      HEAP8[$2_1 + 87 | 0] = 0;
      HEAP8[$2_1 + 88 | 0] = 0;
      HEAP8[$2_1 + 89 | 0] = 0;
      HEAP8[$2_1 + 90 | 0] = 0;
      HEAP32[$2_1 + 8 >> 2] = 0;
      HEAP8[$2_1 + 91 | 0] = 0;
      HEAP8[$2_1 + 92 | 0] = 0;
      HEAP32[$2_1 + 36 >> 2] = HEAP32[$2_1 + 36 >> 2] + 1;
      $3_1 = HEAPF32[$4_1 + Math_imul(!$3_1, 112) >> 2] >= HEAPF32[$2_1 >> 2] ? 1 : -1;
      HEAP8[$6_1 + 22 | 0] = $3_1;
      HEAP8[$2_1 + 72 | 0] = $3_1;
      $2_1 = $0_1;
      $0_1 = 0;
      $3_1 = 1;
      if ($2_1) {
       continue
      }
      break;
     };
     $17($1_1, 1051895, 10);
     break block;
    }
    HEAP32[$3_1 + 12 >> 2] = 1966080;
    HEAP8[$3_1 + 24 | 0] = 5;
    break block;
   }
   if (($12_1 & 65535) >>> 0 >= ($6_1 & 65535) >>> 0) {
    break block
   }
   if ((HEAPU8[$3_1 + 24 | 0] - 1 & 255) >>> 0 > 3) {
    break block
   }
   HEAP32[$3_1 + 12 >> 2] = 1966080;
   HEAP8[$3_1 + 24 | 0] = 5;
  }
  global$0 = $9_1 + 16 | 0;
 }
 
 function $48($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0;
  if ($1_1 >>> 0 <= 1) {
   $2_1 = Math_imul($1_1, 28) + $0_1 | 0;
   block : {
    if (HEAPU8[$2_1 + 368 | 0]) {
     break block
    }
    if (HEAPU16[($2_1 + 344 | 0) + 20 >> 1]) {
     break block
    }
    $3_1 = HEAP32[(Math_imul($1_1, 112) + $0_1 | 0) + 144 >> 2] >= (((HEAPU8[(Math_imul(1 - $1_1 | 0, 28) + $0_1 | 0) + 368 | 0] & 6) == 2 ? 25 : 50) | 0);
   }
   return $3_1;
  }
  $125($1_1, 2, 1051964);
  wasm2js_trap();
 }
 
 function $49($0_1) {
  var $1_1 = Math_fround(0), $2_1 = 0;
  $2_1 = HEAPU8[$0_1 + 73 | 0];
  block1 : {
   block : {
    if (!$2_1) {
     break block
    }
    if (HEAP8[$0_1 + 101 | 0] & 1) {
     break block
    }
    $1_1 = Math_fround(1.2200000286102295);
    if (HEAPU8[$0_1 + 99 | 0] == 11) {
     break block1
    }
   }
   $1_1 = $44($0_1, 9) ? Math_fround(1.159999966621399) : Math_fround(1.0);
  }
  $0_1 = $2_1 - 1 | 0;
  if ($0_1 >>> 0 <= 2) {
   $1_1 = Math_fround($1_1 * HEAPF32[Math_imul($0_1, 12) + 1051696 >> 2])
  }
  return $1_1;
 }
 
 function $50($0_1) {
  var $1_1 = Math_fround(0), $2_1 = Math_fround(0), $3_1 = Math_fround(0), $4_1 = Math_fround(0), $5_1 = Math_fround(0);
  $4_1 = HEAPF32[$0_1 + 232 >> 2];
  $5_1 = HEAPF32[$0_1 + 120 >> 2];
  $1_1 = Math_fround($4_1 - $5_1);
  $3_1 = Math_fround(Math_fround(Math_abs($1_1)) + Math_fround(-600.0));
  if (!($3_1 <= Math_fround(0.0))) {
   $1_1 = $1_1 != $1_1 ? Math_fround(NaN) : (wasm2js_scratch_store_i32(2, (wasm2js_scratch_store_f32($1_1), wasm2js_scratch_load_i32(2)) & -2147483648 | 1065353216), wasm2js_scratch_load_f32());
   $3_1 = Math_fround($1_1 * $3_1);
   $2_1 = Math_fround(HEAPF32[$0_1 + 128 >> 2] * Math_fround(-$1_1));
   $2_1 = $2_1 != $2_1 ? Math_fround(0.0) : $2_1;
   $2_1 = $2_1 > Math_fround(0.0) ? $2_1 : Math_fround(0.0);
   $1_1 = Math_fround($1_1 * HEAPF32[$0_1 + 240 >> 2]);
   $1_1 = $1_1 != $1_1 ? Math_fround(0.0) : $1_1;
   $1_1 = Math_fround($2_1 + ($1_1 > Math_fround(0.0) ? $1_1 : Math_fround(0.0)));
   $1_1 = $1_1 > Math_fround(0.0) ? Math_fround($2_1 / $1_1) : Math_fround(.5);
   HEAPF32[$0_1 + 120 >> 2] = $5_1 + Math_fround($3_1 * $1_1);
   HEAPF32[$0_1 + 232 >> 2] = $4_1 - Math_fround($3_1 * Math_fround(Math_fround(1.0) - $1_1));
  }
 }
 
 function $51($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = Math_fround(0), $7_1 = 0, $8_1 = Math_fround(0), $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = Math_fround(0), $16_1 = 0, $17_1 = Math_fround(0), $18_1 = 0, $19_1 = Math_fround(0);
  $3_1 = global$0 - 80 | 0;
  global$0 = $3_1;
  $4_1 = $1_1 + 120 | 0;
  $5_1 = $4_1 + Math_imul($2_1, 112) | 0;
  $9_1 = HEAPU8[$5_1 + 97 | 0];
  block : {
   if (!(1 << $9_1 & 2114946944 ? $9_1 >>> 0 <= 30 : 0)) {
    HEAP8[$0_1 + 40 | 0] = 2;
    break block;
   }
   $52($3_1 + 36 | 0, $5_1, HEAPU16[$5_1 + 54 >> 1]);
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
    $7_1 = HEAPU8[$5_1 + 73 | 0];
    block2 : {
     if (!$7_1) {
      break block2
     }
     if (HEAP8[$5_1 + 101 | 0] & 1) {
      break block2
     }
     $6_1 = HEAPU8[$5_1 + 99 | 0] == 3 ? Math_fround($6_1 * Math_fround(1.2999999523162842)) : $6_1;
    }
    $13_1 = HEAPF32[$3_1 + 52 >> 2];
    $14_1 = HEAPF32[$3_1 + 48 >> 2];
    $15_1 = HEAPF32[$3_1 + 44 >> 2];
    $11_1 = HEAP32[$3_1 + 36 >> 2];
    $12_1 = HEAPU8[$3_1 + 72 | 0];
    $16_1 = HEAPU8[$3_1 + 73 | 0];
    $18_1 = HEAPU16[$3_1 + 74 >> 1];
    $1_1 = $44($5_1, 8);
    block3 : {
     if (($9_1 | 0) != 29) {
      break block3
     }
     if ($7_1 >>> 0 < 2) {
      break block3
     }
     $11_1 = (Math_imul($11_1, 9) | 0) / 5 | 0;
    }
    $7_1 = HEAPU8[$5_1 + 74 | 0];
    if ($7_1 & $12_1) {
     break block1
    }
    $4_1 = Math_imul($2_1 ^ 1, 112) + $4_1 | 0;
    if (HEAPU16[$4_1 + 60 >> 1]) {
     break block1
    }
    $2_1 = HEAPU8[$4_1 + 97 | 0];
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
     if (HEAPU8[$4_1 + 110 | 0]) {
      break block1
     }
     if (HEAPU8[$4_1 + 76 | 0] > 3) {
      break block1
     }
    }
    if (($16_1 | 0) == 3) {
     if (!(HEAPF32[$4_1 + 4 >> 2] >= Math_fround(295.5))) {
      break block1
     }
     if (!(HEAPF32[$4_1 + 12 >> 2] >= Math_fround(0.0))) {
      break block1
     }
     if (($2_1 | 0) == 5) {
      break block1
     }
    }
    $17_1 = $1_1 ? ($10_1 & 1 ? $6_1 : Math_fround($6_1 * Math_fround(1.2200000286102295))) : $6_1;
    $8_1 = Math_fround(Math_fround(HEAPF32[$4_1 >> 2] - HEAPF32[$5_1 >> 2]) * Math_fround(HEAP8[$5_1 + 72 | 0]));
    if ($17_1 < Math_fround($8_1 + Math_fround(-20.0))) {
     break block1
    }
    if (Math_fround(-$15_1) > Math_fround($8_1 + Math_fround(20.0))) {
     break block1
    }
    $19_1 = $53($4_1);
    $6_1 = HEAPF32[$4_1 + 4 >> 2];
    $8_1 = HEAPF32[$5_1 + 4 >> 2];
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
    HEAP8[$5_1 + 74 | 0] = $7_1 | $12_1;
    break block;
   }
   HEAP8[$0_1 + 40 | 0] = 2;
  }
  global$0 = $3_1 + 80 | 0;
 }
 
 function $52($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = Math_fround(0), $11_1 = 0, $12_1 = 0, $13_1 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = Math_fround(0), $16_1 = 0, $17_1 = 0;
  $3_1 = global$0 - 96 | 0;
  global$0 = $3_1;
  block14 : {
   block15 : {
    $5_1 = HEAPU8[$1_1 + 97 | 0];
    if (($5_1 | 0) != 30) {
     $4_1 = $5_1 - 9 | 0;
     $11_1 = $45($1_1, $5_1) & 255;
     if ($11_1) {
      $7_1 = $2_1 & 65535;
      $6_1 = HEAPU8[($4_1 >>> 0 > 21 ? 98 : HEAP32[($4_1 << 2) + 1054660 >> 2]) + $1_1 | 0];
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
      $1_1 = $1_1 + $7_1 | 0;
      $66($3_1, $6_1, $5_1, ($1_1 | 0) > 0 ? $1_1 : 0);
      $4_1 = 2;
      block10 : {
       block7 : {
        block11 : {
         block9 : {
          block8 : {
           block6 : {
            block5 : {
             $1_1 = HEAPU8[$3_1 + 40 | 0];
             if (($1_1 | 0) != 2) {
              HEAP32[$3_1 + 44 >> 2] = HEAPU8[$3_1 + 39 | 0] | $1_1 << 8 | (HEAPU8[$3_1 + 41 | 0] << 16 | HEAPU8[$3_1 + 42 | 0] << 24);
              HEAP8[$3_1 + 48 | 0] = HEAPU8[$3_1 + 43 | 0];
              $7_1 = 327936 >>> $5_1 | 0;
              $4_1 = HEAPU8[$3_1 + 38 | 0];
              $12_1 = HEAPU8[$3_1 + 37 | 0];
              $16_1 = HEAPU8[$3_1 + 36 | 0];
              $2_1 = HEAPU16[$3_1 + 34 >> 1];
              $6_1 = HEAPU16[$3_1 + 32 >> 1];
              $17_1 = HEAP32[$3_1 + 28 >> 2];
              $14_1 = HEAPF32[$3_1 + 24 >> 2];
              $13_1 = HEAPF32[$3_1 + 20 >> 2];
              $8_1 = HEAPF32[$3_1 + 16 >> 2];
              $9_1 = HEAPF32[$3_1 + 12 >> 2];
              $15_1 = HEAPF32[$3_1 + 8 >> 2];
              $10_1 = HEAPF32[$3_1 + 4 >> 2];
              $1_1 = HEAP32[$3_1 >> 2];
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
              $4_1 = $21($6_1, $5_1);
              block13 : {
               while (1) {
                $1_1 = $4_1;
                if ($1_1 & 65535) {
                 $66($3_1 + 52 | 0, $6_1, $5_1, $1_1);
                 $4_1 = $1_1 - 1 | 0;
                 if (HEAPU8[$3_1 + 92 | 0] == 2) {
                  continue
                 }
                 break block13;
                }
                break;
               };
               $66($3_1 + 52 | 0, $6_1, $5_1, 0);
               $4_1 = 2;
               if (HEAPU8[$3_1 + 92 | 0] == 2) {
                break block12
               }
              }
              $4_1 = 2;
              $2_1 = $2_1 & 65535;
              if ($2_1 >>> 0 < ($1_1 + 2 & 65535) >>> 0) {
               break block12
              }
              if ($2_1 >>> 0 > ($1_1 + 5 & 65535) >>> 0) {
               break block12
              }
              $66($3_1 + 52 | 0, $6_1, $5_1, $1_1);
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
              $4_1 = $2_1;
             }
             HEAP8[$0_1 + 40 | 0] = $4_1;
             break block14;
            }
            $1_1 = (Math_imul($1_1, 66) | 0) / 100 | 0;
            break block15;
           }
           $8_1 = $8_1 != $8_1 ? Math_fround(0.0) : $8_1;
           $8_1 = $8_1 < Math_fround(0.0) ? $8_1 : Math_fround(0.0);
           $1_1 = (Math_imul($1_1, 97) | 0) / 100 | 0;
           $15_1 = Math_fround($10_1 * ($7_1 & 1 ? Math_fround(.9399999976158142) : Math_fround(.699999988079071)));
           break block15;
          }
          $1_1 = (Math_imul($1_1, 94) | 0) / 100 | 0;
          break block15;
         }
         $10_1 = Math_fround($10_1 * Math_fround(1.100000023841858));
         if (!($7_1 & 1)) {
          break block15
         }
         if ($4_1 & 1) {
          break block15
         }
         $6_1 = $6_1 - 6 | 0;
         $13_1 = Math_fround($13_1 * Math_fround(-.4000000059604645));
         $4_1 = 0;
         break block15;
        }
        $9_1 = Math_fround($9_1 + Math_fround(8.0));
        $10_1 = Math_fround($10_1 * Math_fround(1.2000000476837158));
        break block15;
       }
       if (!($7_1 & 1)) {
        $9_1 = Math_fround($9_1 + Math_fround(14.0));
        $6_1 = $6_1 + 2 | 0;
        break block15;
       }
       $13_1 = Math_fround($13_1 * Math_fround(.6000000238418579));
       $1_1 = (Math_imul($1_1, 90) | 0) / 100 | 0;
       $14_1 = Math_fround(-7.599999904632568);
       $4_1 = 1;
       break block15;
      }
      if (!($7_1 & 1)) {
       $2_1 = $2_1 + 3 | 0;
       $1_1 = (Math_imul($1_1, 106) | 0) / 100 | 0;
       break block15;
      }
      $12_1 = ($5_1 | 0) == 8 ? 2 : $12_1;
      $2_1 = $2_1 + 4 | 0;
      $1_1 = (Math_imul($1_1, 116) | 0) / 100 | 0;
      break block15;
     }
     $66($0_1, HEAPU8[($4_1 >>> 0 > 21 ? 98 : HEAP32[($4_1 << 2) + 1054660 >> 2]) + $1_1 | 0], $5_1, $2_1);
     break block14;
    }
    $28($3_1 + 52 | 0, $1_1);
    if (HEAPU16[$3_1 + 52 >> 1] != 65535) {
     if (!HEAPU8[$3_1 + 60 | 0]) {
      $4_1 = 2;
      $5_1 = $2_1 & 65535;
      block16 : {
       if ($5_1 >>> 0 < 14) {
        break block16
       }
       $1_1 = HEAPU16[$3_1 + 62 >> 1];
       $6_1 = $1_1 - 1 | 0;
       $7_1 = $6_1 & 65535;
       $2_1 = (($2_1 - 14 & 65535) >>> 0) / 18 | 0;
       $7_1 = $2_1 >>> 0 > $7_1 >>> 0 ? $7_1 : $2_1;
       $11_1 = Math_imul($7_1, 18);
       $12_1 = $11_1 + 19 | 0;
       if ($5_1 >>> 0 > ($12_1 & 65535) >>> 0) {
        break block16
       }
       $5_1 = $11_1 + 14 | 0;
       $4_1 = 1;
       $1_1 = (($1_1 >>> 0 < 5 ? 425 : 462) >>> 0) / ($1_1 + 1 >>> 0) | 0;
       $7_1 = 1 << ($7_1 & 7);
       $6_1 = $6_1 & 65535;
       block17 : {
        if ($6_1 >>> 0 > $2_1 >>> 0) {
         $10_1 = Math_fround(78.0);
         $9_1 = Math_fround(.6000000238418579);
         break block17;
        }
        $1_1 = $1_1 << 1;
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
       HEAP32[$0_1 >> 2] = $1_1;
       HEAP8[$0_1 + 38 | 0] = $2_1 >>> 0 >= $6_1 >>> 0;
      }
      HEAP8[$0_1 + 40 | 0] = $4_1;
      break block14;
     }
     HEAP8[$0_1 + 40 | 0] = 2;
     break block14;
    }
    HEAP8[$0_1 + 40 | 0] = 2;
    break block14;
   }
   HEAP8[$0_1 + 38 | 0] = $4_1;
   HEAP8[$0_1 + 37 | 0] = $12_1;
   HEAP8[$0_1 + 36 | 0] = $16_1;
   HEAP16[$0_1 + 34 >> 1] = $2_1;
   HEAP16[$0_1 + 32 >> 1] = $6_1;
   HEAP32[$0_1 + 28 >> 2] = $17_1;
   HEAPF32[$0_1 + 24 >> 2] = $14_1;
   HEAPF32[$0_1 + 20 >> 2] = $13_1;
   HEAPF32[$0_1 + 16 >> 2] = $8_1;
   HEAPF32[$0_1 + 12 >> 2] = $9_1;
   HEAPF32[$0_1 + 8 >> 2] = $15_1;
   HEAPF32[$0_1 + 4 >> 2] = $10_1;
   HEAP32[$0_1 >> 2] = $1_1;
   $1_1 = HEAP32[$3_1 + 44 >> 2];
   HEAP8[$0_1 + 39 | 0] = $1_1;
   HEAP8[$0_1 + 40 | 0] = $1_1 >>> 8;
   HEAP8[$0_1 + 41 | 0] = $1_1 >>> 16;
   HEAP8[$0_1 + 42 | 0] = $1_1 >>> 24;
   HEAP8[$0_1 + 43 | 0] = HEAPU8[$3_1 + 48 | 0];
  }
  global$0 = $3_1 + 96 | 0;
 }
 
 function $53($0_1) {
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
      $2_1 = HEAPU8[$0_1 + 97 | 0];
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
    if (HEAPU8[$0_1 + 111 | 0] != 1) {
     break block
    }
   }
   $1_1 = Math_fround(50.0);
  }
  return $1_1;
 }
 
 function $54($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = Math_fround(0), $6_1 = 0, $7_1 = Math_fround(0), $8_1 = Math_fround(0), $9_1 = 0, $10_1 = Math_fround(0), $11_1 = Math_fround(0), $12_1 = 0, $13_1 = 0, $14_1 = 0;
  $6_1 = global$0 - 16 | 0;
  global$0 = $6_1;
  block2 : {
   block4 : {
    if ($1_1 >>> 0 <= 1) {
     $3_1 = Math_imul($1_1, 112) + $0_1 | 0;
     $10_1 = HEAPF32[$3_1 + 124 >> 2];
     $8_1 = HEAPF32[$3_1 + 132 >> 2];
     $11_1 = Math_fround($10_1 + $8_1);
     HEAPF32[$3_1 + 124 >> 2] = $11_1;
     $5_1 = HEAPF32[$3_1 + 128 >> 2];
     $7_1 = Math_fround($5_1 + HEAPF32[$3_1 + 120 >> 2]);
     HEAPF32[$3_1 + 120 >> 2] = $7_1;
     $2_1 = $3_1 + 120 | 0;
     block : {
      block1 : {
       if (!($11_1 < Math_fround(296.0))) {
        $4_1 = $10_1 >= Math_fround(295.5) & $8_1 >= Math_fround(0.0);
        HEAP32[$2_1 + 12 >> 2] = 0;
        HEAP32[$2_1 + 4 >> 2] = 1133772800;
        $3_1 = HEAPU8[$2_1 + 97 | 0];
        switch ($3_1 - 1 | 0) {
        case 0:
        case 3:
         break block;
        default:
         break block1;
        };
       }
       HEAPF32[$2_1 + 12 >> 2] = $8_1 + Math_fround(.6800000071525574);
       break block2;
      }
      $5_1 = Math_fround($5_1 * Math_fround(.8399999737739563));
      HEAPF32[$2_1 + 8 >> 2] = $5_1;
     }
     if ($4_1) {
      break block2
     }
     HEAP8[$2_1 + 108 | 0] = 0;
     block7 : {
      block3 : {
       block5 : {
        block6 : {
         switch ($3_1 - 12 | 0) {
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
        if (($3_1 | 0) == 3) {
         break block5
        }
        if (($3_1 | 0) == 26) {
         break block7
        }
        break block4;
       }
       HEAP16[$2_1 + 106 >> 1] = 0;
       HEAP8[$2_1 + 74 | 0] = 0;
       HEAP16[$2_1 + 54 >> 1] = 0;
       HEAP16[$2_1 + 56 >> 1] = 0;
       HEAP8[$2_1 + 97 | 0] = 0;
       HEAP8[$2_1 + 77 | 0] = 0;
       HEAP32[$2_1 + 36 >> 2] = HEAP32[$2_1 + 36 >> 2] + 1;
       $3_1 = 0;
       break block4;
      }
      HEAP16[$2_1 + 58 >> 1] = 24;
      HEAP8[$2_1 + 110 | 0] = 1;
      HEAPF32[$2_1 + 8 >> 2] = $5_1 * Math_fround(.5);
      $3_1 = 12;
      break block4;
     }
     $9_1 = HEAPU8[$2_1 + 100 | 0];
     $33($6_1, $9_1);
     $3_1 = HEAPU16[$6_1 >> 1];
     HEAP8[$2_1 + 74 | 0] = 255;
     HEAPF32[$2_1 + 8 >> 2] = $5_1 * Math_fround(.20000000298023224);
     HEAP16[$2_1 + 54 >> 1] = ($3_1 | 0) == 1 ? 51 : 57;
     $33($6_1, $9_1);
     block8 : {
      if (HEAPU16[$6_1 >> 1] != 1) {
       break block8
      }
      if (HEAPU8[$0_1 + 430 | 0] != 1) {
       break block8
      }
      $3_1 = HEAPU8[$0_1 + 438 | 0];
      HEAP8[$0_1 + 438 | 0] = $3_1 >>> 0 <= 9 ? 9 : $3_1;
      $17($0_1, 1050888, 4);
      HEAP32[$6_1 + 8 >> 2] = -1082130432;
      HEAP32[$6_1 + 12 >> 2] = 1065353216;
      $12_1 = $6_1 + 8 | 0;
      $3_1 = 0;
      while (1) {
       $5_1 = HEAPF32[($13_1 << 2) + $12_1 >> 2];
       $18($0_1, 4, Math_fround($7_1 + Math_fround($5_1 * Math_fround(34.0))), Math_fround(292.0), 16);
       $14_1 = ($34($9_1) << 1 >>> 0) / 5 | 0;
       $4_1 = HEAP32[$0_1 + 8 >> 2];
       if (($4_1 | 0) == HEAP32[$0_1 >> 2]) {
        $30($0_1)
       }
       $13_1 = 1;
       HEAP32[$0_1 + 8 >> 2] = $4_1 + 1;
       $4_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($4_1, 40) | 0;
       HEAP8[$4_1 + 39 | 0] = 0;
       HEAP8[$4_1 + 35 | 0] = 18;
       HEAP8[$4_1 + 36 | 0] = 1;
       HEAP8[$4_1 + 37 | 0] = 0;
       HEAP8[$4_1 + 38 | 0] = 0;
       HEAP8[$4_1 + 34 | 0] = $1_1;
       HEAP16[$4_1 + 32 >> 1] = 0;
       HEAP32[$4_1 + 28 >> 2] = 22;
       HEAP32[$4_1 + 24 >> 2] = $14_1;
       HEAP32[$4_1 + 20 >> 2] = 1104150528;
       HEAP32[$4_1 + 12 >> 2] = 0;
       HEAP32[$4_1 + 16 >> 2] = 1106247680;
       HEAPF32[$4_1 + 8 >> 2] = $5_1 * Math_fround(7.400000095367432);
       HEAP32[$4_1 + 4 >> 2] = 1133346816;
       HEAPF32[$4_1 >> 2] = $7_1 + Math_fround($5_1 * Math_fround(30.0));
       $4_1 = $3_1;
       $3_1 = 1;
       if (!$4_1) {
        continue
       }
       break;
      };
     }
     $17($0_1, 1051676, 4);
     break block2;
    }
    $125($1_1, 2, 1051660);
    wasm2js_trap();
   }
   $1_1 = HEAPU8[$2_1 + 110 | 0];
   block10 : {
    block9 : {
     if (HEAPU8[$2_1 + 100 | 0] != 6) {
      $18($0_1, 4, $7_1, Math_fround(292.0), 12);
      if ($1_1 & 1) {
       break block9
      }
      break block10;
     }
     $18($0_1, 4, $7_1, Math_fround(292.0), 12);
     if (($3_1 | 0) == 19) {
      break block9
     }
     if (!($1_1 & 1)) {
      break block10
     }
    }
    $1_1 = HEAPU8[$0_1 + 438 | 0];
    HEAP8[$0_1 + 438 | 0] = $1_1 >>> 0 <= 5 ? 5 : $1_1;
    $17($0_1, 1050888, 4);
    break block2;
   }
   $17($0_1, 1051676, 4);
  }
  $5_1 = HEAPF32[$2_1 >> 2];
  $5_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
  HEAPF32[$2_1 >> 2] = $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1;
  global$0 = $6_1 + 16 | 0;
 }
 
 function $55($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
  var $6_1 = 0, $7_1 = 0, $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = Math_fround(0), $15_1 = Math_fround(0), $16_1 = Math_fround(0), $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = 0, $21_1 = Math_fround(0), $22_1 = 0, $23_1 = 0;
  $17_1 = global$0 - 16 | 0;
  global$0 = $17_1;
  block3 : {
   block4 : {
    block1 : {
     block2 : {
      block : {
       if ($1_1 >>> 0 <= 1) {
        $6_1 = $0_1 + 120 | 0;
        $7_1 = $6_1 + Math_imul($1_1, 112) | 0;
        $11_1 = $37($7_1, HEAP32[$3_1 >> 2]);
        $6_1 = $6_1 + Math_imul($2_1, 112) | 0;
        $8_1 = HEAPF32[$6_1 >> 2];
        $15_1 = HEAPF32[$7_1 >> 2];
        $13_1 = HEAPU8[$3_1 + 37 | 0];
        $19_1 = HEAP32[$5_1 + 4 >> 2];
        switch ($19_1 + 1 | 0) {
        case 0:
         break block;
        case 1:
         break block1;
        default:
         break block2;
        };
       }
       $125($1_1, 2, 1051604);
       wasm2js_trap();
      }
      $9_1 = Math_fround($8_1 - $15_1);
      $14_1 = Math_fround(Math_abs($9_1)) > Math_fround(8.0) ? ($9_1 != $9_1 ? Math_fround(NaN) : (wasm2js_scratch_store_i32(2, (wasm2js_scratch_store_f32($9_1), wasm2js_scratch_load_i32(2)) & -2147483648 | 1065353216), wasm2js_scratch_load_f32())) : Math_fround(HEAP8[$7_1 + 72 | 0]);
      $9_1 = Math_fround($8_1 + Math_fround($14_1 * Math_fround(-16.0)));
      break block3;
     }
     $9_1 = HEAPF32[$5_1 + 8 >> 2];
     $14_1 = $9_1 != $9_1 ? Math_fround(NaN) : (wasm2js_scratch_store_i32(2, HEAP32[$5_1 + 8 >> 2] & -2147483648 | 1065353216), wasm2js_scratch_load_f32());
     $15_1 = Math_fround($8_1 - $14_1);
     $9_1 = HEAPF32[$5_1 >> 2];
     break block4;
    }
    $9_1 = HEAPF32[$5_1 >> 2];
    $14_1 = $8_1 >= $9_1 ? Math_fround(1.0) : Math_fround(-1.0);
   }
   $9_1 = Math_fround(Math_fround($8_1 + $9_1) * Math_fround(.5));
  }
  $21_1 = HEAPF32[$6_1 + 4 >> 2];
  if (($13_1 | 0) == 1) {
   $16_1 = Math_fround($21_1 + Math_fround(-14.0))
  } else {
   $16_1 = Math_fround($21_1 + Math_fround($53($6_1) * Math_fround(-.6200000047683716)))
  }
  block8 : {
   block6 : {
    block7 : {
     block5 : {
      $22_1 = HEAPU16[$6_1 + 62 >> 1];
      if (!$22_1) {
       $5_1 = HEAPU8[$6_1 + 77 | 0];
       $18_1 = HEAPU8[$3_1 + 40 | 0];
       if ($18_1 & 1 ? 0 : $5_1) {
        break block5
       }
       if (($19_1 | 0) != -1) {
        break block6
       }
       HEAP8[$7_1 + 106 | 0] = 1;
       if (!HEAPU8[$6_1 + 73 | 0]) {
        break block6
       }
       if (HEAP8[$6_1 + 101 | 0] & 1) {
        break block6
       }
       if (HEAPU8[$6_1 + 99 | 0] != 17) {
        break block6
       }
       $5_1 = HEAPU8[$7_1 + 80 | 0];
       HEAP8[$7_1 + 80 | 0] = $5_1 >>> 0 <= 3 ? 3 : $5_1;
       $5_1 = ($11_1 | 0) / 7 | 0;
       $5_1 = HEAP32[$7_1 + 16 >> 2] - (($5_1 | 0) <= 4 ? 4 : $5_1) | 0;
       HEAP32[$7_1 + 16 >> 2] = ($5_1 | 0) <= 1 ? 1 : $5_1;
       break block6;
      }
      HEAP8[$6_1 + 97 | 0] = 0;
      HEAP32[$6_1 + 60 >> 2] = 14;
      HEAP16[$6_1 + 106 >> 1] = 0;
      HEAP8[$6_1 + 74 | 0] = 0;
      HEAP16[$6_1 + 54 >> 1] = 0;
      HEAP16[$6_1 + 56 >> 1] = 0;
      HEAP8[$6_1 + 77 | 0] = 0;
      HEAP16[$6_1 + 64 >> 1] = 0;
      HEAP32[$6_1 + 36 >> 2] = HEAP32[$6_1 + 36 >> 2] + 1;
      $1_1 = HEAP32[$6_1 + 24 >> 2] + 22 | 0;
      $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
      HEAP32[$6_1 + 24 >> 2] = ($1_1 | 0) >= 100 ? 100 : $1_1;
      $1_1 = HEAPU8[$6_1 + 73 | 0];
      if ($1_1 >>> 0 <= 2) {
       $1_1 = HEAP32[$6_1 + 28 >> 2] + Math_imul(HEAP32[($1_1 << 2) + 1051680 >> 2], 70) | 0;
       $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
       HEAP32[$6_1 + 28 >> 2] = ($1_1 | 0) >= 1e3 ? 1e3 : $1_1;
      }
      HEAP8[$6_1 + 81 | 0] = 2;
      HEAP8[$6_1 + 82 | 0] = 54;
      if (($19_1 | 0) != -1) {
       break block7
      }
      HEAP16[$7_1 + 106 >> 1] = 0;
      HEAP8[$7_1 + 74 | 0] = 0;
      HEAP16[$7_1 + 54 >> 1] = 0;
      HEAP16[$7_1 + 56 >> 1] = 0;
      HEAP8[$7_1 + 97 | 0] = 23;
      HEAP8[$7_1 + 77 | 0] = 0;
      HEAP16[$7_1 + 58 >> 1] = 26;
      HEAPF32[$7_1 + 8 >> 2] = $14_1 * Math_fround(-3.0);
      HEAP32[$7_1 + 36 >> 2] = HEAP32[$7_1 + 36 >> 2] + 1;
      break block7;
     }
     HEAP8[$6_1 + 82 | 0] = 54;
     HEAP16[$6_1 + 80 >> 1] = 1286;
     HEAP8[$0_1 + 436 | 0] = 5;
     HEAP8[$6_1 + 77 | 0] = $5_1 - 1;
     $1_1 = HEAP32[$6_1 + 16 >> 2] + (($11_1 | 0) / -2 | 0) | 0;
     HEAP32[$6_1 + 16 >> 2] = ($1_1 | 0) <= 1 ? 1 : $1_1;
     $18($0_1, 2, $9_1, $16_1, 14);
     $17($0_1, 1051620, 5);
     break block8;
    }
    HEAP8[$0_1 + 438 | 0] = 5;
    HEAP8[$0_1 + 436 | 0] = 11;
    $18($0_1, 3, $9_1, $16_1, 20);
    $17($0_1, 1051655, 5);
    break block8;
   }
   $5_1 = HEAPU8[$6_1 + 97 | 0];
   block11 : {
    block9 : {
     if (!($21_1 >= Math_fround(295.5))) {
      break block9
     }
     if (!(HEAPF32[$6_1 + 12 >> 2] >= Math_fround(0.0))) {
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
     block10 : {
      if (($13_1 | 0) == 3) {
       break block10
      }
      if ($2_1) {
       break block10
      }
      if (!HEAPU8[$0_1 + 432 | 0]) {
       break block11
      }
     }
     block12 : {
      switch ($13_1 - 1 | 0) {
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
    $13_1 = 0;
    block14 : {
     if ($5_1 >>> 0 > 30) {
      break block14
     }
     if (!(1 << $5_1 & 2114946944)) {
      break block14
     }
     $13_1 = HEAPU16[$6_1 + 54 >> 1] <= ($57($6_1) & 65535) >>> 0;
     $5_1 = HEAPU8[$6_1 + 97 | 0];
    }
    block16 : {
     block15 : {
      if ($5_1 >>> 0 > 30) {
       break block15
      }
      $23_1 = 1;
      if (!(1 << $5_1 & 2114946944)) {
       break block15
      }
      if (!$13_1) {
       break block16
      }
     }
     $23_1 = ($5_1 | 0) == 23;
    }
    $8_1 = HEAPF32[$6_1 + 4 >> 2];
    $15_1 = HEAPF32[$6_1 + 12 >> 2];
    $12_1 = $11_1;
    $10_1 = $18_1 & 1 ? 55 : 35;
    $11_1 = 1;
    block17 : {
     if ($5_1 >>> 0 > 21) {
      break block17
     }
     $11_1 = 1;
     if (!(1 << $5_1 & 2103296)) {
      break block17
     }
     $11_1 = HEAPU16[$6_1 + 68 >> 1] + 1 | 0;
    }
    $4_1 = Math_imul($11_1 & 65535, -11) + 111 | 0;
    $4_1 = (Math_imul($12_1, ($4_1 | 0) < ($10_1 | 0) ? $10_1 : $4_1) | 0) / 100 | 0;
    $5_1 = HEAPU8[$6_1 + 101 | 0];
    $10_1 = HEAPU8[$6_1 + 73 | 0];
    block18 : {
     if (!$10_1) {
      break block18
     }
     if (!($5_1 & 1)) {
      break block18
     }
     $4_1 = (Math_imul($4_1, 88) | 0) / 100 | 0;
    }
    $4_1 = (Math_imul($10_1 ? (HEAP8[$6_1 + 103 | 0] & 1 ? 94 : 100) : 100, $4_1) | 0) / 100 | 0;
    block21 : {
     block20 : {
      block19 : {
       if (!$10_1) {
        break block19
       }
       if ($5_1 & 1) {
        break block19
       }
       if (HEAPU8[$6_1 + 99 | 0] == 13) {
        break block20
       }
      }
      if ($44($6_1, 6)) {
       $4_1 = (Math_imul($4_1, 94) | 0) / 100 | 0
      }
      break block21;
     }
     $4_1 = (Math_imul($4_1, 82) | 0) / 100 | 0;
    }
    $5_1 = $4_1;
    if ($13_1) {
     $5_1 = (Math_imul($5_1, 120) | 0) / 100 | 0
    }
    $10_1 = Math_imul($2_1, 28) + $0_1 | 0;
    if ((HEAPU8[$10_1 + 368 | 0] & 6) == 2) {
     $4_1 = HEAPU8[(Math_imul($2_1, 112) + $0_1 | 0) + 220 | 0];
     HEAP32[$17_1 + 12 >> 2] = 44;
     HEAP32[$17_1 + 4 >> 2] = 52;
     HEAP32[$17_1 + 8 >> 2] = 38;
     $12_1 = HEAP32[$17_1 + 4 + (((HEAPU8[$4_1 + 1055072 | 0] | (HEAPU8[$4_1 + 1055054 | 0] << 8 | HEAPU8[$4_1 + 1055036 | 0] << 16)) & 16711680) >>> 14) >> 2];
     $4_1 = $10_1 + 344 | 0;
     HEAP8[$4_1 + 23 | 0] = 8;
     $10_1 = (Math_imul($5_1, $12_1) | 0) / 100 | 0;
     $12_1 = HEAP32[$4_1 >> 2] - $10_1 | 0;
     HEAP32[$4_1 >> 2] = $12_1;
     if (($12_1 | 0) <= 0) {
      HEAP32[$4_1 >> 2] = 0;
      $58($0_1, $2_1);
     }
     $5_1 = $5_1 - $10_1 | 0;
    }
    $4_1 = ($5_1 | 0) <= 6 ? 6 : $5_1;
    $10_1 = HEAP32[$6_1 + 16 >> 2] - $4_1 | 0;
    HEAP32[$6_1 + 16 >> 2] = ($10_1 | 0) > 0 ? $10_1 : 0;
    $5_1 = HEAPU8[$7_1 + 98 | 0];
    $20_1 = ($5_1 | 0) == HEAPU8[$7_1 + 99 | 0] & ($5_1 | 0) == HEAPU8[$7_1 + 100 | 0];
    $5_1 = $4_1;
    $5_1 = ($11_1 & 65535) >>> 0 > 1 ? HEAP32[$6_1 + 40 >> 2] + $5_1 | 0 : $5_1;
    $12_1 = !($8_1 >= Math_fround(295.5)) | !($15_1 >= Math_fround(0.0));
    HEAP16[$6_1 + 70 >> 1] = 60;
    HEAP16[$6_1 + 68 >> 1] = $11_1;
    HEAP32[$6_1 + 40 >> 2] = $5_1;
    HEAP8[$6_1 + 80 | 0] = 8;
    HEAP32[$6_1 + 44 >> 2] = $4_1;
    HEAP16[$6_1 + 62 >> 1] = 0;
    HEAPF32[$6_1 + 8 >> 2] = $14_1 * HEAPF32[$3_1 + 20 >> 2];
    block26 : {
     block23 : {
      block25 : {
       block22 : {
        if (($18_1 | $20_1) & 1) {
         $5_1 = HEAPU8[$3_1 + 38 | 0];
         if (($10_1 | 0) <= 0) {
          break block22
         }
         if (($5_1 | $12_1) & 1) {
          break block22
         }
         break block23;
        }
        $5_1 = HEAPU8[$3_1 + 38 | 0];
        $20_1 = ($11_1 & 65535) >>> 0 > 7;
        block24 : {
         if ($20_1) {
          break block24
         }
         if (($10_1 | 0) <= 0) {
          break block24
         }
         if (!(($5_1 | $12_1) & 1)) {
          break block23
         }
        }
        $12_1 = 5;
        if ($20_1) {
         break block25
        }
       }
       $12_1 = HEAPU8[$6_1 + 76 | 0] + 1 | 0;
      }
      HEAP16[$6_1 + 106 >> 1] = 0;
      HEAP8[$6_1 + 74 | 0] = 0;
      HEAP16[$6_1 + 54 >> 1] = 0;
      HEAP16[$6_1 + 56 >> 1] = 0;
      HEAP8[$6_1 + 97 | 0] = 12;
      HEAP8[$6_1 + 77 | 0] = 0;
      HEAP8[$6_1 + 110 | 0] = 0;
      HEAP8[$6_1 + 76 | 0] = $12_1;
      HEAP32[$6_1 + 36 >> 2] = HEAP32[$6_1 + 36 >> 2] + 1;
      $8_1 = HEAPF32[$3_1 + 24 >> 2];
      if (($10_1 | 0) > 0) {
       $8_1 = $5_1 & 1 ? $8_1 : Math_fround(-4.599999904632568)
      } else {
       $8_1 = $8_1 != $8_1 ? Math_fround(-6.400000095367432) : $8_1;
       $8_1 = $8_1 < Math_fround(-6.400000095367432) ? $8_1 : Math_fround(-6.400000095367432);
      }
      HEAPF32[$6_1 + 12 >> 2] = $8_1;
      break block26;
     }
     HEAP16[$6_1 + 106 >> 1] = 0;
     HEAP8[$6_1 + 74 | 0] = 0;
     HEAP16[$6_1 + 54 >> 1] = 0;
     HEAP16[$6_1 + 56 >> 1] = 0;
     HEAP8[$6_1 + 97 | 0] = 11;
     HEAP16[$6_1 + 76 >> 1] = 0;
     HEAP32[$6_1 + 36 >> 2] = HEAP32[$6_1 + 36 >> 2] + 1;
     HEAP16[$6_1 + 58 >> 1] = HEAPU16[$3_1 + 32 >> 1] + ($13_1 ? 5 : 0);
    }
    $3_1 = HEAPU8[$3_1 + 39 | 0];
    $5_1 = HEAP32[$6_1 + 24 >> 2] + ($3_1 ? 9 : 5) | 0;
    $5_1 = ($5_1 | 0) > 0 ? $5_1 : 0;
    HEAP32[$6_1 + 24 >> 2] = ($5_1 | 0) >= 100 ? 100 : $5_1;
    $5_1 = HEAP32[$7_1 + 24 >> 2] + ($18_1 & 1 ? 0 : $3_1 ? 13 : 8) | 0;
    $5_1 = ($5_1 | 0) > 0 ? $5_1 : 0;
    HEAP32[$7_1 + 24 >> 2] = ($5_1 | 0) >= 100 ? 100 : $5_1;
    $38($0_1, $1_1, $2_1, $4_1);
    HEAP8[$7_1 + 107 | 0] = 1;
    block27 : {
     if (($19_1 | 0) != -1) {
      break block27
     }
     $8_1 = HEAPF32[$6_1 >> 2];
     if (($14_1 > Math_fround(0.0) ? $8_1 >= Math_fround(1034.0) : $8_1 <= Math_fround(46.0)) ^ 1) {
      break block27
     }
     $2_1 = HEAPU8[$7_1 + 97 | 0];
     if (1 << $2_1 & 1644168192 ? $2_1 >>> 0 <= 30 : 0) {
      break block27
     }
     HEAPF32[$7_1 + 8 >> 2] = HEAPF32[$6_1 + 8 >> 2] * Math_fround(-.800000011920929);
    }
    if (!$1_1) {
     $1_1 = $11_1 & 65535;
     HEAP32[$0_1 + 412 >> 2] = HEAP32[$0_1 + 412 >> 2] + Math_imul($4_1, $1_1 >>> 0 >= 8 ? 8 : $1_1);
    }
    block29 : {
     block30 : {
      if (!(!HEAPU8[$0_1 + 428 | 0] & HEAPU8[$0_1 + 429 | 0] != 3)) {
       if (!($13_1 | $23_1)) {
        break block29
       }
       $1_1 = $13_1 ? 1 : 4;
       break block30;
      }
      HEAP8[$0_1 + 428 | 0] = 1;
      $1_1 = 6;
     }
     HEAP8[$7_1 + 82 | 0] = 54;
     HEAP8[$7_1 + 81 | 0] = $1_1;
    }
    $1_1 = $18_1 & 1;
    HEAP8[$0_1 + 438 | 0] = $1_1 ? 10 : $3_1 ? 7 : 2;
    HEAP8[$0_1 + 436 | 0] = ($1_1 ? 7 : $3_1 ? 8 : 5) + ($13_1 ? 3 : 0);
    block32 : {
     block31 : {
      if (!$13_1) {
       if ($1_1) {
        break block31
       }
       if (!$3_1) {
        $18($0_1, 0, $9_1, $16_1, 12);
        $1_1 = 1051625;
        break block32;
       }
       $18($0_1, 1, $9_1, $16_1, 16);
       $17($0_1, 1051319, 9);
       break block8;
      }
      $18($0_1, 6, $9_1, $16_1, 18);
      $17($0_1, $1_1 ? 1051634 : $3_1 ? 1051319 : 1051625, 9);
      $17($0_1, 1051643, 7);
      break block8;
     }
     $18($0_1, 5, $9_1, $16_1, 16);
     $1_1 = 1051634;
    }
    $17($0_1, $1_1, 9);
    break block8;
   }
   block33 : {
    if (!($18_1 & 1)) {
     $1_1 = 0;
     if (!HEAPU8[$3_1 + 39 | 0]) {
      break block33
     }
     block35 : {
      block34 : {
       if (!HEAPU8[$7_1 + 73 | 0]) {
        break block34
       }
       if (HEAP8[$7_1 + 101 | 0] & 1) {
        break block34
       }
       $1_1 = 2;
       if (HEAPU8[$7_1 + 99 | 0] == 1) {
        break block35
       }
      }
      $1_1 = $44($7_1, 7) ? 3 : 9;
     }
     $1_1 = ($11_1 | 0) / ($1_1 | 0) | 0;
     $1_1 = ($1_1 | 0) <= 3 ? 3 : $1_1;
     break block33;
    }
    $1_1 = ($11_1 | 0) / 5 | 0;
    $1_1 = ($1_1 | 0) <= 4 ? 4 : $1_1;
   }
   HEAP8[$6_1 + 97 | 0] = 5;
   HEAP16[$6_1 + 106 >> 1] = 0;
   HEAP8[$6_1 + 74 | 0] = 0;
   HEAP16[$6_1 + 54 >> 1] = 0;
   HEAP8[$6_1 + 77 | 0] = 0;
   HEAP16[$6_1 + 56 >> 1] = HEAPU16[$3_1 + 34 >> 1];
   HEAP32[$6_1 + 36 >> 2] = HEAP32[$6_1 + 36 >> 2] + 1;
   HEAP8[$6_1 + 111 | 0] = $4_1 >>> 3 & 1;
   $1_1 = HEAP32[$6_1 + 16 >> 2] - $1_1 | 0;
   HEAP32[$6_1 + 16 >> 2] = ($1_1 | 0) <= 1 ? 1 : $1_1;
   $15_1 = Math_fround($14_1 * Math_fround(Math_fround(HEAPF32[$3_1 + 20 >> 2] * Math_fround(.699999988079071)) + Math_fround(1.2000000476837158)));
   HEAPF32[$6_1 + 8 >> 2] = $15_1;
   $1_1 = HEAP32[$6_1 + 24 >> 2] + 4 | 0;
   $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
   HEAP32[$6_1 + 24 >> 2] = ($1_1 | 0) >= 100 ? 100 : $1_1;
   $1_1 = HEAPU8[$6_1 + 73 | 0];
   if ($1_1 >>> 0 <= 2) {
    $1_1 = HEAP32[$6_1 + 28 >> 2] + (HEAP32[($1_1 << 2) + 1051680 >> 2] << 4) | 0;
    $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
    HEAP32[$6_1 + 28 >> 2] = ($1_1 | 0) >= 1e3 ? 1e3 : $1_1;
   }
   $1_1 = HEAP32[$7_1 + 24 >> 2] + 4 | 0;
   $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
   HEAP32[$7_1 + 24 >> 2] = ($1_1 | 0) >= 100 ? 100 : $1_1;
   $1_1 = HEAPU8[$7_1 + 73 | 0];
   if ($1_1 >>> 0 <= 2) {
    $1_1 = HEAP32[$7_1 + 28 >> 2] + Math_imul(HEAP32[($1_1 << 2) + 1051680 >> 2], 10) | 0;
    $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
    HEAP32[$7_1 + 28 >> 2] = ($1_1 | 0) >= 1e3 ? 1e3 : $1_1;
   }
   block36 : {
    if (($19_1 | 0) != -1) {
     break block36
    }
    if (($14_1 > Math_fround(0.0) ? $8_1 >= Math_fround(1034.0) : $8_1 <= Math_fround(46.0)) ^ 1) {
     break block36
    }
    $1_1 = HEAPU8[$7_1 + 97 | 0];
    if (1 << $1_1 & 1644168192 ? $1_1 >>> 0 <= 30 : 0) {
     break block36
    }
    HEAPF32[$7_1 + 8 >> 2] = $15_1 * Math_fround(-.800000011920929);
   }
   HEAP8[$0_1 + 438 | 0] = 2;
   HEAP8[$0_1 + 436 | 0] = HEAPU8[$3_1 + 39 | 0] ? 6 : 4;
   $18($0_1, 2, $9_1, $16_1, 12);
   $17($0_1, 1051650, 5);
  }
  global$0 = $17_1 + 16 | 0;
  return ($22_1 | 0) != 0;
 }
 
 function $56($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $2_1 = global$0 - 48 | 0;
  global$0 = $2_1;
  $1_1 = HEAPU16[$0_1 + 54 >> 1];
  $3_1 = HEAPU16[$0_1 + 56 >> 1];
  block : {
   if ($1_1 >>> 0 > $3_1 >>> 0) {
    break block
   }
   while (1) {
    $52($2_1 + 4 | 0, $0_1, $1_1);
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
 
 function $57($0_1) {
  var $1_1 = 0, $2_1 = 0, $3_1 = 0;
  $1_1 = global$0 - 48 | 0;
  global$0 = $1_1;
  $3_1 = $25($0_1, HEAPU8[$0_1 + 97 | 0]);
  block : {
   while (1) {
    $2_1 = $3_1;
    if ($2_1 & 65535) {
     $52($1_1 + 4 | 0, $0_1, $2_1);
     $3_1 = $2_1 - 1 | 0;
     if (HEAPU8[$1_1 + 44 | 0] == 2) {
      continue
     }
     break block;
    }
    break;
   };
   $52($1_1 + 4 | 0, $0_1, 0);
   $2_1 = HEAPU8[$1_1 + 44 | 0] == 2 ? 14 : 0;
  }
  global$0 = $1_1 + 48 | 0;
  return $2_1;
 }
 
 function $58($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = Math_fround(0);
  if ($1_1 >>> 0 <= 1) {
   $2_1 = Math_imul($1_1, 28) + $0_1 | 0;
   HEAP32[$2_1 + 356 >> 2] = 2621440;
   HEAP8[$2_1 + 368 | 0] = 6;
   $2_1 = HEAP32[$0_1 + 8 >> 2];
   if ($2_1) {
    $3_1 = Math_imul($2_1, 40);
    $2_1 = HEAP32[$0_1 + 4 >> 2] + 28 | 0;
    while (1) {
     block : {
      if (HEAPU8[$2_1 + 6 | 0] != ($1_1 | 0)) {
       break block
      }
      if (HEAPU8[$2_1 + 7 | 0] != 46) {
       break block
      }
      if (!HEAPU16[$2_1 + 4 >> 1]) {
       break block
      }
      HEAP16[$2_1 >> 1] = 0;
     }
     $2_1 = $2_1 + 40 | 0;
     $3_1 = $3_1 - 40 | 0;
     if ($3_1) {
      continue
     }
     break;
    };
   }
   HEAP8[$0_1 + 438 | 0] = 16;
   $4_1 = HEAPF32[(Math_imul($1_1, 112) + $0_1 | 0) + 120 >> 2];
   $18($0_1, 5, $4_1, Math_fround(166.0), 22);
   $18($0_1, 2, Math_fround($4_1 + Math_fround(-40.0)), Math_fround(206.0), 18);
   $18($0_1, 2, Math_fround($4_1 + Math_fround(40.0)), Math_fround(126.0), 18);
   $17($0_1, 1051952, 11);
   return;
  }
  $125($1_1, 2, 1051936);
  wasm2js_trap();
 }
 
 function $59($0_1, $1_1, $2_1) {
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
   $149($3_1 + $5_1 | 0, $1_1, $2_1)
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
 
 function $60($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = Math_fround(0);
  $4_1 = global$0 - 32 | 0;
  global$0 = $4_1;
  $59($0_1, $1_1, $2_1);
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
  HEAP32[$4_1 + 28 >> 2] = 5;
  HEAP32[$4_1 + 20 >> 2] = 5;
  HEAP32[$4_1 + 24 >> 2] = $4_1 + 8;
  HEAP32[$4_1 + 16 >> 2] = $4_1;
  $123($0_1, 1053024, 1048584, $4_1 + 16 | 0);
  $1_1 = HEAP32[$0_1 + 8 >> 2];
  if (($1_1 | 0) == HEAP32[$0_1 >> 2]) {
   $7($0_1, $1_1, 1)
  }
  HEAP32[$0_1 + 8 >> 2] = $1_1 + 1;
  HEAP8[$1_1 + HEAP32[$0_1 + 4 >> 2] | 0] = 44;
  global$0 = $4_1 + 32 | 0;
 }
 
 function $61($0_1, $1_1, $2_1) {
  var $3_1 = 0;
  $3_1 = HEAP32[$0_1 + 8 >> 2];
  if (HEAP32[$0_1 >> 2] - $3_1 >>> 0 < $2_1 >>> 0) {
   $7($0_1, $3_1, $2_1);
   $3_1 = HEAP32[$0_1 + 8 >> 2];
  }
  if ($2_1) {
   $149(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1)
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
 }
 
 function $62($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0;
  $5_1 = global$0 - 16 | 0;
  global$0 = $5_1;
  HEAP32[$5_1 >> 2] = $3_1;
  HEAP32[$5_1 + 4 >> 2] = $4_1;
  $59($0_1, $1_1, $2_1);
  HEAP32[$5_1 + 12 >> 2] = 5;
  HEAP32[$5_1 + 8 >> 2] = $5_1;
  $123($0_1, 1053024, 1049077, $5_1 + 8 | 0);
  $1_1 = HEAP32[$0_1 + 8 >> 2];
  if (($1_1 | 0) == HEAP32[$0_1 >> 2]) {
   $7($0_1, $1_1, 1)
  }
  HEAP32[$0_1 + 8 >> 2] = $1_1 + 1;
  HEAP8[$1_1 + HEAP32[$0_1 + 4 >> 2] | 0] = 44;
  global$0 = $5_1 + 16 | 0;
 }
 
 function $63($0_1, $1_1, $2_1, $3_1, $4_1) {
  $59($0_1, $1_1, $2_1);
  $64($0_1, $3_1, $4_1);
  $1_1 = HEAP32[$0_1 + 8 >> 2];
  if (($1_1 | 0) == HEAP32[$0_1 >> 2]) {
   $7($0_1, $1_1, 1)
  }
  HEAP32[$0_1 + 8 >> 2] = $1_1 + 1;
  HEAP8[$1_1 + HEAP32[$0_1 + 4 >> 2] | 0] = 44;
 }
 
 function $64($0_1, $1_1, $2_1) {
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
 
 function $65($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0;
  $1_1 = $1_1 & 255;
  $3_1 = $1_1 << 2;
  $2_1 = HEAP32[$3_1 + 1055672 >> 2];
  HEAP16[$0_1 + 20 >> 1] = $2_1;
  HEAP16[$0_1 + 22 >> 1] = $2_1 >>> 16;
  $2_1 = $1_1 << 3;
  $1_1 = $2_1;
  $4_1 = HEAP32[$1_1 + 1055528 >> 2];
  $1_1 = HEAP32[$1_1 + 1055532 >> 2];
  HEAP16[$0_1 + 12 >> 1] = $4_1;
  HEAP16[$0_1 + 14 >> 1] = $4_1 >>> 16;
  HEAP16[$0_1 + 16 >> 1] = $1_1;
  HEAP16[$0_1 + 18 >> 1] = $1_1 >>> 16;
  $1_1 = HEAP32[$3_1 + 1055456 >> 2];
  HEAP16[$0_1 + 8 >> 1] = $1_1;
  HEAP16[$0_1 + 10 >> 1] = $1_1 >>> 16;
  $1_1 = HEAP32[$2_1 + 1055316 >> 2];
  $2_1 = HEAP32[$2_1 + 1055312 >> 2];
  HEAP16[$0_1 >> 1] = $2_1;
  HEAP16[$0_1 + 2 >> 1] = $2_1 >>> 16;
  HEAP16[$0_1 + 4 >> 1] = $1_1;
  HEAP16[$0_1 + 6 >> 1] = $1_1 >>> 16;
 }
 
 function $66($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = Math_fround(0), $11_1 = Math_fround(0), $12_1 = Math_fround(0), $13_1 = 0, $14_1 = Math_fround(0), $15_1 = Math_fround(0), $16_1 = Math_fround(0), $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = 0, $21_1 = 0;
  $6_1 = global$0 - 128 | 0;
  global$0 = $6_1;
  $12($6_1 + 12 | 0, $1_1);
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
                   $12($6_1 + 76 | 0, $1_1);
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
                   HEAP16[$2_1 + 4 >> 1] = HEAPU16[$5_1 + 1055162 >> 1];
                   HEAP16[$2_1 + 2 >> 1] = HEAPU16[$5_1 + 1055126 >> 1];
                   HEAP16[$2_1 >> 1] = HEAPU16[$5_1 + 1055090 >> 1];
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
                   $12($6_1 + 76 | 0, $1_1);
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
           $35($5_1 + 10 | 0, $1_1);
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
              HEAP8[$2_1 + 39 | 0] = HEAPU8[1052939];
              $9_1 = $8_1 - 1 & 65535;
              $13_1 = (($3_1 - 12 & 65535) >>> 0) / ($4_1 >>> 0) | 0;
              $7_1 = $9_1 >>> 0 <= $13_1 >>> 0;
              HEAP8[$2_1 + 38 | 0] = $7_1;
              HEAPF32[$2_1 + 24 >> 2] = $7_1 ? Math_fround(-9.0) : Math_fround(0.0);
              HEAPF32[$2_1 + 20 >> 2] = $7_1 ? Math_fround(10.0) : Math_fround(.800000011920929);
              HEAP32[$2_1 >> 2] = HEAPU32[(($1_1 & 255) << 2) + 1055236 >> 2] / ($8_1 + 1 >>> 0) << $7_1;
              $1_1 = $9_1 >>> 0 < $13_1 >>> 0 ? $9_1 : $13_1;
              HEAP8[$2_1 + 36 | 0] = 1 << ($1_1 & 7);
              $1_1 = Math_imul($1_1, $4_1) + 12 | 0;
              HEAP16[$2_1 + 28 >> 1] = $1_1;
              HEAP16[$2_1 + 30 >> 1] = ($1_1 + $4_1 | 0) - 2;
              $4_1 = 1;
              break block30;
             }
             $140(1052976);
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
          $9_1 = $34($1_1);
          $33($7_1 + 4 | 0, $1_1);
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
                            $32($21_1, $1_1);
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
                           $13($9_1 + 2 | 0, $1_1);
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
                     $140(1052992);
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
             $140(1053008);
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
        $140(1052944);
        wasm2js_trap();
       }
       $140(1052960);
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
 
 function $67($0_1, $1_1) {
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
 
 function $68($0_1, $1_1, $2_1) {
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
   $149(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1);
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
  return 0;
 }
 
 function $69($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  if (HEAPU8[1060172] != 1) {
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
      $3_1 = $86(4096, 1);
      if (!$3_1) {
       break block2
      }
      $5_1 = 4;
      $1_1 = 0;
     }
     block5 : {
      switch (HEAPU8[1060172] - 1 | 0) {
      case 1:
       $122(1050204, 125, 1050268);
       wasm2js_trap();
      case 0:
       HEAP8[1060172] = 2;
       $2_1 = HEAP32[265039];
       if ($2_1) {
        $0_1 = HEAP32[265038];
        while (1) {
         if (HEAP32[$0_1 >> 2] != -1) {
          $0($0_1)
         }
         $0_1 = $0_1 + 444 | 0;
         $2_1 = $2_1 - 1 | 0;
         if ($2_1) {
          continue
         }
         break;
        };
       }
       $4(1060148, 4, 444);
       $4(1060160, 1, 1);
       break;
      default:
       break block5;
      };
     }
     HEAP8[1060172] = 1;
     HEAP32[265042] = $6_1;
     HEAP32[265041] = $3_1;
     HEAP32[265040] = $4_1;
     HEAP32[265039] = $7_1;
     HEAP32[265038] = $5_1;
     HEAP32[265037] = $8_1;
     HEAP32[265036] = $1_1;
     break block6;
    }
    $110(1, 4096);
    wasm2js_trap();
   }
  }
  return 1060144;
 }
 
 function $70($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $123($0_1, 1053024, $1_1, $2_1) | 0;
 }
 
 function $71($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0;
  $10_1 = global$0 - 448 | 0;
  global$0 = $10_1;
  $2_1 = $10_1 + 4 | 0;
  $5_1 = HEAPU8[((($0_1 >>> 8 & 255) >>> 0) % 18 | 0) + 1051816 | 0];
  $9_1 = HEAPU8[((($0_1 >>> 16 & 255) >>> 0) % 18 | 0) + 1051816 | 0];
  $3_1 = $0_1 >>> 24 | 0;
  $8_1 = $3_1 >>> 0 >= 3 ? 3 : $3_1;
  $7_1 = $1_1 >>> 8 | 0;
  $17_1 = $1_1 >>> 16 | 0;
  $3_1 = global$0 - 144 | 0;
  global$0 = $3_1;
  $4_1 = $3_1 + 8 | 0;
  $6_1 = HEAPU8[((($0_1 & 255) >>> 0) % 18 | 0) + 1051816 | 0];
  $12($4_1, $6_1);
  $12_1 = HEAP32[$3_1 + 8 >> 2];
  $12($4_1, $5_1);
  $13_1 = HEAP32[$3_1 + 8 >> 2];
  HEAP8[$3_1 + 32 | 0] = 0;
  HEAP32[$3_1 + 24 >> 2] = 0;
  HEAP32[$3_1 + 28 >> 2] = 0;
  HEAP32[$3_1 + 16 >> 2] = 0;
  HEAP32[$3_1 + 20 >> 2] = 0;
  HEAP32[$3_1 + 8 >> 2] = 0;
  HEAP32[$3_1 + 12 >> 2] = 0;
  HEAP32[$3_1 + 36 >> 2] = 0;
  HEAP32[$3_1 + 40 >> 2] = 0;
  HEAP32[$3_1 + 44 >> 2] = 0;
  HEAP32[$3_1 + 48 >> 2] = 0;
  HEAP32[$3_1 + 52 >> 2] = 0;
  HEAP32[$3_1 + 56 >> 2] = 0;
  HEAP8[$3_1 + 60 | 0] = 0;
  block3 : {
   block2 : {
    block1 : {
     block : {
      $14_1 = $86(320, 4);
      if ($14_1) {
       $15_1 = $86(288, 4);
       if (!$15_1) {
        break block
       }
       $0_1 = 1;
       $11_1 = ($8_1 & 255) == 3;
       if (!$11_1) {
        $16_1 = 7;
        $0_1 = $86(7, 1);
        if (!$0_1) {
         break block1
        }
        $4_1 = HEAPU8[1051280] | HEAPU8[1051281] << 8 | (HEAPU8[1051282] << 16 | HEAPU8[1051283] << 24);
        HEAP8[$0_1 + 3 | 0] = $4_1;
        HEAP8[$0_1 + 4 | 0] = $4_1 >>> 8;
        HEAP8[$0_1 + 5 | 0] = $4_1 >>> 16;
        HEAP8[$0_1 + 6 | 0] = $4_1 >>> 24;
        $4_1 = HEAPU8[1051277] | HEAPU8[1051278] << 8 | (HEAPU8[1051279] << 16 | HEAPU8[1051280] << 24);
        HEAP8[$0_1 | 0] = $4_1;
        HEAP8[$0_1 + 1 | 0] = $4_1 >>> 8;
        HEAP8[$0_1 + 2 | 0] = $4_1 >>> 16;
        HEAP8[$0_1 + 3 | 0] = $4_1 >>> 24;
       }
       HEAP32[$3_1 + 112 >> 2] = 0;
       HEAP32[$3_1 + 116 >> 2] = 0;
       HEAP32[$3_1 + 120 >> 2] = 0;
       HEAP32[$3_1 + 124 >> 2] = 0;
       HEAP32[$3_1 + 128 >> 2] = 0;
       HEAP32[$3_1 + 132 >> 2] = 0;
       HEAP32[$3_1 + 136 >> 2] = 0;
       HEAP32[$3_1 + 104 >> 2] = 0;
       HEAP16[$3_1 + 108 >> 1] = 0;
       HEAP32[$3_1 + 72 >> 2] = 0;
       HEAP32[$3_1 + 76 >> 2] = 0;
       HEAP32[$3_1 + 80 >> 2] = 0;
       HEAP32[$3_1 + 84 >> 2] = 0;
       HEAP32[$3_1 + 88 >> 2] = 0;
       HEAP32[$3_1 + 92 >> 2] = 0;
       HEAP32[$3_1 + 96 >> 2] = 0;
       HEAP32[$3_1 + 64 >> 2] = 0;
       HEAP16[$3_1 + 68 >> 1] = 0;
       $4_1 = $86(128, 4);
       if (!$4_1) {
        break block2
       }
       $1_1 = $1_1 & 255;
       $1_1 = $1_1 >>> 0 >= 2 ? 2 : $1_1;
       $7_1 = $7_1 & 255;
       $7_1 = ($1_1 << 1) + (($7_1 >>> 0 >= 16 ? 16 : $7_1) >>> 1 | 0) | 0;
       HEAP8[$2_1 + 433 | 0] = $7_1 >>> 0 >= 8 ? 8 : $7_1;
       HEAP8[$2_1 + 432 | 0] = $1_1;
       HEAP8[$2_1 + 431 | 0] = $9_1;
       HEAP8[$2_1 + 429 | 0] = $8_1;
       HEAP8[$2_1 + 434 | 0] = 0;
       HEAP8[$2_1 + 424 | 0] = 0;
       HEAP8[$2_1 + 427 | 0] = 0;
       HEAP32[$2_1 + 140 >> 2] = $12_1;
       HEAP32[$2_1 + 136 >> 2] = $12_1;
       HEAP32[$2_1 + 128 >> 2] = 0;
       HEAP32[$2_1 + 132 >> 2] = 0;
       HEAP32[$2_1 + 120 >> 2] = 1137836032;
       HEAP32[$2_1 + 124 >> 2] = 1133772800;
       $150($2_1 + 144 | 0, 0, 48);
       HEAP8[$2_1 + 193 | 0] = 0;
       HEAP8[$2_1 + 194 | 0] = 0;
       HEAP8[$2_1 + 195 | 0] = 0;
       HEAP8[$2_1 + 196 | 0] = 0;
       HEAP8[$2_1 + 197 | 0] = 0;
       HEAP8[$2_1 + 198 | 0] = 0;
       HEAP8[$2_1 + 199 | 0] = 0;
       HEAP8[$2_1 + 200 | 0] = 0;
       HEAP8[$2_1 + 192 | 0] = 1;
       HEAP8[$2_1 + 201 | 0] = 0;
       HEAP8[$2_1 + 202 | 0] = 0;
       HEAP8[$2_1 + 203 | 0] = 0;
       HEAP8[$2_1 + 204 | 0] = 0;
       HEAP8[$2_1 + 205 | 0] = 0;
       HEAP8[$2_1 + 206 | 0] = 0;
       HEAP8[$2_1 + 207 | 0] = 0;
       HEAP8[$2_1 + 208 | 0] = 0;
       HEAP8[$2_1 + 209 | 0] = 0;
       HEAP8[$2_1 + 210 | 0] = 0;
       HEAP8[$2_1 + 211 | 0] = 0;
       HEAP8[$2_1 + 212 | 0] = 0;
       HEAP8[$2_1 + 213 | 0] = 0;
       HEAP8[$2_1 + 214 | 0] = 0;
       HEAP8[$2_1 + 215 | 0] = 0;
       HEAP8[$2_1 + 216 | 0] = 0;
       HEAP8[$2_1 + 217 | 0] = 0;
       HEAP8[$2_1 + 221 | 0] = 0;
       HEAP8[$2_1 + 222 | 0] = 0;
       HEAP8[$2_1 + 223 | 0] = 0;
       HEAP8[$2_1 + 224 | 0] = 0;
       HEAP8[$2_1 + 225 | 0] = 0;
       HEAP8[$2_1 + 226 | 0] = 0;
       HEAP8[$2_1 + 227 | 0] = 0;
       HEAP8[$2_1 + 228 | 0] = 0;
       HEAP8[$2_1 + 220 | 0] = $6_1;
       HEAP8[$2_1 + 219 | 0] = $6_1;
       HEAP8[$2_1 + 218 | 0] = $6_1;
       HEAP8[$2_1 + 228 | 0] = 0;
       HEAP8[$2_1 + 229 | 0] = 0;
       HEAP8[$2_1 + 230 | 0] = 0;
       HEAP8[$2_1 + 231 | 0] = 0;
       HEAP32[$2_1 + 252 >> 2] = $13_1;
       HEAP32[$2_1 + 248 >> 2] = $13_1;
       HEAP32[$2_1 + 240 >> 2] = 0;
       HEAP32[$2_1 + 244 >> 2] = 0;
       HEAP32[$2_1 + 232 >> 2] = 1143275520;
       HEAP32[$2_1 + 236 >> 2] = 1133772800;
       $150($2_1 + 256 | 0, 0, 48);
       HEAP8[$2_1 + 305 | 0] = 0;
       HEAP8[$2_1 + 306 | 0] = 0;
       HEAP8[$2_1 + 307 | 0] = 0;
       HEAP8[$2_1 + 308 | 0] = 0;
       HEAP8[$2_1 + 309 | 0] = 0;
       HEAP8[$2_1 + 310 | 0] = 0;
       HEAP8[$2_1 + 311 | 0] = 0;
       HEAP8[$2_1 + 312 | 0] = 0;
       HEAP8[$2_1 + 304 | 0] = 255;
       HEAP8[$2_1 + 313 | 0] = 0;
       HEAP8[$2_1 + 314 | 0] = 0;
       HEAP8[$2_1 + 315 | 0] = 0;
       HEAP8[$2_1 + 316 | 0] = 0;
       HEAP8[$2_1 + 317 | 0] = 0;
       HEAP8[$2_1 + 318 | 0] = 0;
       HEAP8[$2_1 + 319 | 0] = 0;
       HEAP8[$2_1 + 320 | 0] = 0;
       HEAP8[$2_1 + 321 | 0] = 0;
       HEAP8[$2_1 + 322 | 0] = 0;
       HEAP8[$2_1 + 323 | 0] = 0;
       HEAP8[$2_1 + 324 | 0] = 0;
       HEAP8[$2_1 + 325 | 0] = 0;
       HEAP8[$2_1 + 326 | 0] = 0;
       HEAP8[$2_1 + 327 | 0] = 0;
       HEAP8[$2_1 + 328 | 0] = 0;
       HEAP8[$2_1 + 329 | 0] = 0;
       HEAP8[$2_1 + 333 | 0] = 0;
       HEAP8[$2_1 + 334 | 0] = 0;
       HEAP8[$2_1 + 335 | 0] = 0;
       HEAP8[$2_1 + 336 | 0] = 0;
       HEAP8[$2_1 + 337 | 0] = 0;
       HEAP8[$2_1 + 338 | 0] = 0;
       HEAP8[$2_1 + 339 | 0] = 0;
       HEAP8[$2_1 + 340 | 0] = 0;
       HEAP8[$2_1 + 332 | 0] = $5_1;
       HEAP8[$2_1 + 331 | 0] = $5_1;
       HEAP8[$2_1 + 330 | 0] = $5_1;
       HEAP8[$2_1 + 340 | 0] = 0;
       HEAP8[$2_1 + 341 | 0] = 0;
       HEAP8[$2_1 + 342 | 0] = 0;
       HEAP8[$2_1 + 343 | 0] = 0;
       $149($2_1 + 344 | 0, $3_1 + 8 | 0, 56);
       HEAP32[$2_1 + 400 >> 2] = 0;
       HEAP16[$2_1 + 420 >> 1] = 0;
       HEAP8[$2_1 + 430 | 0] = $11_1;
       HEAP32[$2_1 + 20 >> 2] = 0;
       HEAP32[$2_1 + 16 >> 2] = $15_1;
       HEAP32[$2_1 + 8 >> 2] = 0;
       HEAP32[$2_1 + 12 >> 2] = 24;
       HEAP32[$2_1 + 4 >> 2] = $14_1;
       HEAP32[$2_1 >> 2] = 8;
       HEAP8[$2_1 + 435 | 0] = 1;
       HEAP16[$2_1 + 422 >> 1] = $11_1 ? 0 : 112;
       HEAP32[$2_1 + 436 >> 2] = 0;
       HEAP8[$2_1 + 428 | 0] = 0;
       HEAP32[$2_1 + 404 >> 2] = 5940;
       HEAP32[$2_1 + 408 >> 2] = 0;
       HEAP16[$2_1 + 440 >> 1] = 65280;
       HEAP32[$2_1 + 32 >> 2] = $16_1;
       HEAP32[$2_1 + 28 >> 2] = $0_1;
       HEAP32[$2_1 + 24 >> 2] = $16_1;
       HEAP32[$2_1 + 412 >> 2] = 0;
       $0_1 = Math_imul($17_1, -1640531535) ^ ($6_1 << 8 ^ $5_1 << 4 ^ $9_1) ^ -1046122495;
       HEAP32[$2_1 + 416 >> 2] = $0_1 >>> 0 <= 1 ? 1 : $0_1;
       HEAP16[$2_1 + 76 >> 1] = 20;
       HEAP32[$2_1 + 72 >> 2] = HEAP32[$3_1 + 136 >> 2];
       $0_1 = HEAP32[$3_1 + 132 >> 2];
       $1_1 = HEAP32[$3_1 + 128 >> 2];
       HEAP32[$2_1 + 64 >> 2] = $1_1;
       HEAP32[$2_1 + 68 >> 2] = $0_1;
       $0_1 = HEAP32[$3_1 + 124 >> 2];
       $1_1 = HEAP32[$3_1 + 120 >> 2];
       HEAP32[$2_1 + 56 >> 2] = $1_1;
       HEAP32[$2_1 + 60 >> 2] = $0_1;
       $0_1 = HEAP32[$3_1 + 116 >> 2];
       $1_1 = HEAP32[$3_1 + 112 >> 2];
       HEAP32[$2_1 + 48 >> 2] = $1_1;
       HEAP32[$2_1 + 52 >> 2] = $0_1;
       $0_1 = HEAP32[$3_1 + 104 >> 2];
       HEAP16[$2_1 + 78 >> 1] = $0_1;
       HEAP16[$2_1 + 80 >> 1] = $0_1 >>> 16;
       HEAP16[$2_1 + 82 >> 1] = HEAPU16[$3_1 + 108 >> 1];
       $0_1 = HEAP32[$3_1 + 76 >> 2];
       $1_1 = HEAP32[$3_1 + 72 >> 2];
       HEAP32[$2_1 + 84 >> 2] = $1_1;
       HEAP32[$2_1 + 88 >> 2] = $0_1;
       $0_1 = HEAP32[$3_1 + 84 >> 2];
       $1_1 = HEAP32[$3_1 + 80 >> 2];
       HEAP32[$2_1 + 92 >> 2] = $1_1;
       HEAP32[$2_1 + 96 >> 2] = $0_1;
       $0_1 = HEAP32[$3_1 + 92 >> 2];
       $1_1 = HEAP32[$3_1 + 88 >> 2];
       HEAP32[$2_1 + 100 >> 2] = $1_1;
       HEAP32[$2_1 + 104 >> 2] = $0_1;
       HEAP32[$2_1 + 108 >> 2] = HEAP32[$3_1 + 96 >> 2];
       HEAP16[$2_1 + 112 >> 1] = 20;
       HEAP32[$2_1 + 44 >> 2] = 0;
       HEAP32[$2_1 + 40 >> 2] = $4_1;
       HEAP32[$2_1 + 36 >> 2] = 16;
       $0_1 = HEAP32[$3_1 + 64 >> 2];
       HEAP16[$2_1 + 114 >> 1] = $0_1;
       HEAP16[$2_1 + 116 >> 1] = $0_1 >>> 16;
       HEAP16[$2_1 + 118 >> 1] = HEAPU16[$3_1 + 68 >> 1];
       if (($8_1 & 255) == 3) {
        HEAP32[$2_1 + 144 >> 2] = 100;
        HEAP32[$2_1 + 148 >> 2] = 1e3;
       }
       global$0 = $3_1 + 144 | 0;
       break block3;
      }
      $110(4, 320);
      wasm2js_trap();
     }
     $110(4, 288);
     wasm2js_trap();
    }
    $110(1, 7);
    wasm2js_trap();
   }
   $110(4, 128);
   wasm2js_trap();
  }
  $5_1 = 0;
  $0_1 = 0;
  block6 : {
   $3_1 = FUNCTION_TABLE[HEAP32[262624]](0) | 0;
   if ($3_1) {
    if (!HEAP32[$3_1 >> 2]) {
     HEAP32[$3_1 >> 2] = -1;
     $8_1 = $3_1 + 4 | 0;
     $6_1 = HEAP32[$3_1 + 12 >> 2];
     $4_1 = Math_imul($6_1, 444);
     $1_1 = HEAP32[$3_1 + 8 >> 2];
     block5 : {
      block4 : {
       while (1) {
        if (($5_1 | 0) == ($4_1 | 0)) {
         break block4
        }
        $9_1 = $1_1 + $5_1 | 0;
        $5_1 = $5_1 + 444 | 0;
        $0_1 = $0_1 + 1 | 0;
        if (HEAP32[$9_1 >> 2] != -1) {
         continue
        }
        break;
       };
       $149(($1_1 + $5_1 | 0) - 444 | 0, $2_1, 444);
       break block5;
      }
      $5_1 = HEAP32[$8_1 >> 2];
      if (($5_1 | 0) == ($6_1 | 0)) {
       $0_1 = global$0 - 16 | 0;
       global$0 = $0_1;
       $8($0_1 + 8 | 0, $8_1, $5_1, 1, 4, 444);
       $1_1 = HEAP32[$0_1 + 8 >> 2];
       if (($1_1 | 0) != -1) {
        $110($1_1, HEAP32[$0_1 + 12 >> 2]);
        wasm2js_trap();
       }
       global$0 = $0_1 + 16 | 0;
       $1_1 = HEAP32[$3_1 + 8 >> 2];
      }
      $149(Math_imul($6_1, 444) + $1_1 | 0, $2_1, 444);
      $0_1 = $6_1 + 1 | 0;
      HEAP32[$3_1 + 12 >> 2] = $0_1;
     }
     HEAP32[$3_1 >> 2] = HEAP32[$3_1 >> 2] + 1;
     break block6;
    }
    $134(1050416);
    wasm2js_trap();
   }
   $0($2_1);
   $93();
   wasm2js_trap();
  }
  global$0 = $10_1 + 448 | 0;
  return $0_1 | 0;
 }
 
 function $72($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 + 12 >> 2] = $0_1;
  if ($0_1) {
   block : {
    $1_1 = $2_1 + 12 | 0;
    $0_1 = FUNCTION_TABLE[HEAP32[262624]](0) | 0;
    if ($0_1) {
     if (!HEAP32[$0_1 >> 2]) {
      HEAP32[$0_1 >> 2] = -1;
      $1_1 = HEAP32[$1_1 >> 2] - 1 | 0;
      if ($1_1 >>> 0 < HEAPU32[$0_1 + 12 >> 2]) {
       $1_1 = HEAP32[$0_1 + 8 >> 2] + Math_imul($1_1, 444) | 0;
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
     $134(1050288);
     wasm2js_trap();
    }
    $93();
    wasm2js_trap();
   }
  }
  global$0 = $2_1 + 16 | 0;
 }
 
 function $73($0_1, $1_1) {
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
    $0_1 = FUNCTION_TABLE[HEAP32[262624]](0) | 0;
    if ($0_1) {
     if (!HEAP32[$0_1 >> 2]) {
      HEAP32[$0_1 >> 2] = -1;
      $2_1 = HEAP32[$2_1 >> 2] - 1 | 0;
      block : {
       if ($2_1 >>> 0 >= HEAPU32[$0_1 + 12 >> 2]) {
        break block
       }
       $2_1 = HEAP32[$0_1 + 8 >> 2] + Math_imul($2_1, 444) | 0;
       if (HEAP32[$2_1 >> 2] == -1) {
        break block
       }
       $1_1 = HEAP32[$4_1 >> 2];
       $2_1 = $2_1 + Math_imul($1_1 >>> 16 & 1, 112) | 0;
       HEAP8[$2_1 + 220 | 0] = HEAPU8[((($1_1 >>> 8 & 255) >>> 0) % 18 | 0) + 1051816 | 0];
       HEAP8[$2_1 + 219 | 0] = HEAPU8[((($1_1 & 255) >>> 0) % 18 | 0) + 1051816 | 0];
       $1_1 = HEAP32[$0_1 >> 2] + 1 | 0;
      }
      HEAP32[$0_1 >> 2] = $1_1;
      break block1;
     }
     $134(1050400);
     wasm2js_trap();
    }
    $93();
    wasm2js_trap();
   }
  }
  global$0 = $3_1 + 16 | 0;
 }
 
 function $74() {
  var $0_1 = 0;
  block : {
   $0_1 = FUNCTION_TABLE[HEAP32[262624]](0) | 0;
   if ($0_1) {
    if (HEAPU32[$0_1 >> 2] < 2147483647) {
     break block
    }
    $136(1050304);
    wasm2js_trap();
   }
   $93();
   wasm2js_trap();
  }
  return HEAP32[$0_1 + 20 >> 2];
 }
 
 function $75($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0, $3_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 + 12 >> 2] = $0_1;
  if ($0_1) {
   block1 : {
    $1_1 = $2_1 + 12 | 0;
    $0_1 = FUNCTION_TABLE[HEAP32[262624]](0) | 0;
    if ($0_1) {
     if (!HEAP32[$0_1 >> 2]) {
      HEAP32[$0_1 >> 2] = -1;
      $1_1 = HEAP32[$1_1 >> 2] - 1 | 0;
      block : {
       if ($1_1 >>> 0 >= HEAPU32[$0_1 + 12 >> 2]) {
        break block
       }
       $1_1 = HEAP32[$0_1 + 8 >> 2] + Math_imul($1_1, 444) | 0;
       if (HEAP32[$1_1 >> 2] == -1) {
        break block
       }
       HEAP8[$1_1 + 427 | 0] = 1;
       HEAP32[$1_1 + 148 >> 2] = 1e3;
       $3_1 = $1_1;
       $1_1 = HEAP32[$1_1 + 260 >> 2];
       HEAP32[$3_1 + 260 >> 2] = ($1_1 | 0) <= 500 ? 500 : $1_1;
       $3_1 = HEAP32[$0_1 >> 2] + 1 | 0;
      }
      HEAP32[$0_1 >> 2] = $3_1;
      break block1;
     }
     $134(1050320);
     wasm2js_trap();
    }
    $93();
    wasm2js_trap();
   }
  }
  global$0 = $2_1 + 16 | 0;
 }
 
 function $76($0_1, $1_1) {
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
    $0_1 = FUNCTION_TABLE[HEAP32[262624]](0) | 0;
    if ($0_1) {
     if (!HEAP32[$0_1 >> 2]) {
      HEAP32[$0_1 >> 2] = -1;
      $2_1 = HEAP32[$2_1 >> 2] - 1 | 0;
      block : {
       if ($2_1 >>> 0 >= HEAPU32[$0_1 + 12 >> 2]) {
        break block
       }
       $2_1 = HEAP32[$0_1 + 8 >> 2] + Math_imul($2_1, 444) | 0;
       if (HEAP32[$2_1 >> 2] == -1) {
        break block
       }
       $1_1 = HEAP32[$4_1 >> 2];
       HEAP8[$2_1 + 434 | 0] = $1_1 >>> 0 >= 4 ? 4 : $1_1;
       $1_1 = HEAP32[$0_1 >> 2] + 1 | 0;
      }
      HEAP32[$0_1 >> 2] = $1_1;
      break block1;
     }
     $134(1050368);
     wasm2js_trap();
    }
    $93();
    wasm2js_trap();
   }
  }
  global$0 = $3_1 + 16 | 0;
 }
 
 function $77($0_1, $1_1) {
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
    $3_1 = FUNCTION_TABLE[HEAP32[262624]](0) | 0;
    if ($3_1) {
     block1 : {
      if (!HEAP32[$3_1 >> 2]) {
       HEAP32[$3_1 >> 2] = -1;
       $0_1 = HEAP32[$0_1 >> 2] - 1 | 0;
       block : {
        if ($0_1 >>> 0 >= HEAPU32[$3_1 + 12 >> 2]) {
         break block
        }
        $0_1 = HEAP32[$3_1 + 8 >> 2] + Math_imul($0_1, 444) | 0;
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
      $134(1050432);
      wasm2js_trap();
     }
     HEAP32[$2_1 + 8 >> 2] = 1;
     HEAP32[$2_1 + 12 >> 2] = $5_1;
     HEAP32[$2_1 + 24 >> 2] = $2_1 + 12;
     HEAP32[$2_1 + 28 >> 2] = 2;
     HEAP32[$2_1 + 16 >> 2] = $2_1 + 8;
     HEAP32[$2_1 + 20 >> 2] = 2;
     $122(1048805, $2_1 + 16 | 0, 1050448);
     wasm2js_trap();
    }
    $93();
    wasm2js_trap();
   }
  }
  global$0 = $4_1 + 16 | 0;
 }
 
 function $78($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0, $3_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 + 12 >> 2] = $0_1;
  if ($0_1) {
   block1 : {
    $0_1 = $2_1 + 12 | 0;
    $1_1 = FUNCTION_TABLE[HEAP32[262624]](0) | 0;
    if ($1_1) {
     if (!HEAP32[$1_1 >> 2]) {
      HEAP32[$1_1 >> 2] = -1;
      $0_1 = HEAP32[$0_1 >> 2] - 1 | 0;
      block : {
       if ($0_1 >>> 0 >= HEAPU32[$1_1 + 12 >> 2]) {
        break block
       }
       $0_1 = HEAP32[$1_1 + 8 >> 2] + Math_imul($0_1, 444) | 0;
       if (HEAP32[$0_1 >> 2] == -1) {
        break block
       }
       HEAP8[$0_1 + 333 | 0] = 1;
       HEAP8[$0_1 + 334 | 0] = 1;
       HEAP8[$0_1 + 337 | 0] = 1;
       HEAP8[$0_1 + 305 | 0] = 1;
       HEAP16[$0_1 + 284 >> 1] = HEAPU8[$0_1 + 335 | 0] ? 900 : 720;
       if (HEAPU8[$0_1 + 427 | 0] == 1) {
        $3_1 = HEAP32[$0_1 + 260 >> 2];
        HEAP32[$0_1 + 260 >> 2] = ($3_1 | 0) <= 500 ? 500 : $3_1;
       }
       HEAP32[$0_1 + 148 >> 2] = 1e3;
       $3_1 = HEAP32[$1_1 >> 2] + 1 | 0;
      }
      HEAP32[$1_1 >> 2] = $3_1;
      break block1;
     }
     $134(1050336);
     wasm2js_trap();
    }
    $93();
    wasm2js_trap();
   }
  }
  global$0 = $2_1 + 16 | 0;
 }
 
 function $79($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 >> 2] = $0_1;
  block : {
   if (!$0_1) {
    $0_1 = $3(1050284, 2);
    break block;
   }
   $4_1 = $2_1 + 4 | 0;
   $3_1 = global$0 - 16 | 0;
   global$0 = $3_1;
   block4 : {
    $0_1 = FUNCTION_TABLE[HEAP32[262624]](0) | 0;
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
         $1_1 = HEAP32[$0_1 + 8 >> 2] + Math_imul($1_1, 444) | 0;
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
        $1_1 = $86(2, 1);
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
      $136(1050352);
      wasm2js_trap();
     }
     $110(1, 2);
     wasm2js_trap();
    }
    $93();
    wasm2js_trap();
   }
   $0_1 = $3(HEAP32[$2_1 + 8 >> 2], HEAP32[$2_1 + 12 >> 2]);
   $4($4_1, 1, 1);
  }
  global$0 = $2_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $80($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = Math_fround(0), $11_1 = 0.0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = Math_fround(0), $17_1 = 0, $18_1 = 0.0, $19_1 = 0, $20_1 = Math_fround(0), $21_1 = 0, $22_1 = Math_fround(0), $23_1 = 0, $24_1 = 0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28_1 = 0, $29_1 = Math_fround(0), $30_1 = 0.0, $31_1 = 0, $32_1 = 0, $33_1 = 0, $34_1 = 0, $35_1 = 0, $36_1 = 0, $37_1 = 0, $38_1 = 0, $39_1 = 0, $40_1 = Math_fround(0), $41_1 = 0, $42_1 = 0, $43_1 = 0, $44_1 = 0, $45_1 = 0, $46_1 = 0, $47_1 = 0, $48_1 = 0, $49_1 = 0, $50_1 = 0, $51_1 = 0, $52_1 = 0, $53_1 = 0, $54_1 = 0, $55_1 = 0, $56_1 = 0, $57_1 = 0, $58_1 = 0, $59_1 = 0, $60_1 = 0, $61_1 = 0, $62_1 = 0, $63_1 = 0, $64_1 = 0, $65_1 = 0, $66_1 = 0.0, $67_1 = 0, $68_1 = 0, $69_1 = Math_fround(0), wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $33_1 = global$0 - 48 | 0;
  global$0 = $33_1;
  HEAP32[$33_1 + 8 >> 2] = $1_1;
  HEAP32[$33_1 + 4 >> 2] = $0_1;
  HEAP32[$33_1 + 12 >> 2] = $2_1;
  block : {
   if (!$0_1) {
    $0_1 = $3(1050284, 2);
    break block;
   }
   HEAP32[$33_1 + 40 >> 2] = $33_1 + 12;
   HEAP32[$33_1 + 36 >> 2] = $33_1 + 8;
   HEAP32[$33_1 + 32 >> 2] = $33_1 + 47;
   HEAP32[$33_1 + 28 >> 2] = $33_1 + 4;
   $55_1 = $33_1 + 16 | 0;
   $0_1 = $33_1 + 28 | 0;
   $2_1 = 0;
   $44_1 = global$0 - 16 | 0;
   global$0 = $44_1;
   block293 : {
    block1 : {
     $43_1 = FUNCTION_TABLE[HEAP32[262624]](0) | 0;
     if (!$43_1) {
      break block1
     }
     block3 : {
      if (!HEAP32[$43_1 >> 2]) {
       HEAP32[$43_1 >> 2] = -1;
       block4 : {
        block2 : {
         $1_1 = HEAP32[HEAP32[$0_1 >> 2] >> 2] - 1 | 0;
         if ($1_1 >>> 0 < HEAPU32[$43_1 + 12 >> 2]) {
          $4_1 = HEAP32[$43_1 + 8 >> 2] + Math_imul($1_1, 444) | 0;
          if (HEAP32[$4_1 >> 2] != -1) {
           break block2
          }
         }
         $0_1 = 2;
         $1_1 = $86(2, 1);
         if (!$1_1) {
          break block3
         }
         HEAP8[$1_1 | 0] = 123;
         HEAP8[$1_1 + 1 | 0] = 125;
         HEAP32[$43_1 >> 2] = HEAP32[$43_1 >> 2] + 1;
         HEAP32[$44_1 + 12 >> 2] = 2;
         HEAP32[$44_1 + 8 >> 2] = $1_1;
         break block4;
        }
        $13_1 = HEAP32[HEAP32[$0_1 + 8 >> 2] >> 2];
        $12_1 = ($13_1 | 0) != -1;
        $28_1 = HEAP32[HEAP32[$0_1 + 12 >> 2] >> 2];
        $15_1 = ($28_1 | 0) != -1;
        $5_1 = global$0 - 496 | 0;
        global$0 = $5_1;
        HEAP32[$4_1 + 44 >> 2] = 0;
        HEAP32[$4_1 + 408 >> 2] = HEAP32[$4_1 + 408 >> 2] + 1;
        $0_1 = HEAPU8[$4_1 + 438 | 0];
        HEAP8[$4_1 + 438 | 0] = $0_1 - (($0_1 | 0) != 0);
        $0_1 = HEAP32[$4_1 + 20 >> 2];
        if ($0_1) {
         $14_1 = Math_imul($0_1, 12);
         $0_1 = HEAP32[$4_1 + 16 >> 2] + 9 | 0;
         while (1) {
          $1_1 = HEAPU8[$0_1 | 0];
          HEAP8[$0_1 | 0] = $1_1 - (($1_1 | 0) != 0);
          $0_1 = $0_1 + 12 | 0;
          $14_1 = $14_1 - 12 | 0;
          if ($14_1) {
           continue
          }
          break;
         };
        }
        $0_1 = 0;
        $9_1 = $4_1 + 12 | 0;
        $3_1 = HEAP32[$9_1 + 8 >> 2];
        if ($3_1) {
         block5 : {
          $14_1 = HEAP32[$9_1 + 4 >> 2];
          $1_1 = $14_1 + 21 | 0;
          while (1) {
           if (!HEAPU8[$1_1 - 12 | 0]) {
            if ($3_1 >>> 0 > $0_1 + 1 >>> 0) {
             $8_1 = $3_1 + ($0_1 ^ -1) | 0;
             while (1) {
              if (HEAPU8[$1_1 | 0]) {
               $6_1 = $14_1 + Math_imul($0_1, 12) | 0;
               $7_1 = $1_1 - 9 | 0;
               HEAP32[$6_1 + 8 >> 2] = HEAP32[$7_1 + 8 >> 2];
               $3_1 = HEAP32[$7_1 + 4 >> 2];
               HEAP32[$6_1 >> 2] = HEAP32[$7_1 >> 2];
               HEAP32[$6_1 + 4 >> 2] = $3_1;
               $0_1 = $0_1 + 1 | 0;
              }
              $1_1 = $1_1 + 12 | 0;
              $8_1 = $8_1 - 1 | 0;
              if ($8_1) {
               continue
              }
              break;
             };
            }
            HEAP32[$9_1 + 8 >> 2] = $0_1;
            break block5;
           }
           $1_1 = $1_1 + 12 | 0;
           $0_1 = $0_1 + 1 | 0;
           if (($3_1 | 0) != ($0_1 | 0)) {
            continue
           }
           break;
          };
         }
        }
        $1_1 = $5_1 + 8 | 0;
        $7_1 = $5_1 + 16 | 4;
        $0_1 = 202;
        while (1) {
         $9_1 = $0_1 + $4_1 | 0;
         $3_1 = HEAPU8[$9_1 | 0];
         HEAP8[$9_1 | 0] = $3_1 - (($3_1 | 0) != 0);
         $0_1 = $0_1 + 112 | 0;
         if (($0_1 | 0) != 426) {
          continue
         }
         break;
        };
        HEAP32[$5_1 + 12 >> 2] = $28_1;
        HEAP32[$5_1 + 8 >> 2] = $15_1;
        HEAP32[$5_1 + 4 >> 2] = $13_1;
        HEAP32[$5_1 >> 2] = $12_1;
        $9_1 = 0;
        $0_1 = $5_1;
        $14_1 = 1;
        while (1) {
         if (HEAP32[$0_1 >> 2] == 1) {
          $15($4_1, $9_1, HEAP32[$0_1 + 4 >> 2])
         }
         $9_1 = 1;
         $3_1 = $14_1 & 1;
         $14_1 = 0;
         $0_1 = $1_1;
         if ($3_1) {
          continue
         }
         break;
        };
        block10 : {
         block13 : {
          block9 : {
           block7 : {
            block8 : {
             block6 : {
              $0_1 = HEAPU8[$4_1 + 439 | 0];
              if (!$0_1) {
               $0_1 = HEAPU8[$4_1 + 436 | 0];
               if (!$0_1) {
                $32_1 = $4_1 + 120 | 0;
                $3_1 = HEAPU16[$4_1 + 420 >> 1];
                if (!$3_1) {
                 switch (HEAPU8[$4_1 + 430 | 0] - 1 | 0) {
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
                $0_1 = $5_1;
                $14_1 = $0_1 + 232 | 0;
                $2_1 = 1;
                while (1) {
                 HEAP8[$14_1 | 0] = HEAP32[$0_1 >> 2];
                 $0_1 = $0_1 + 8 | 0;
                 $1_1 = $2_1 & 1;
                 $14_1 = $5_1 + 120 | 0;
                 $2_1 = 0;
                 if ($1_1) {
                  continue
                 }
                 break;
                };
                $1_1 = HEAPU8[$5_1 + 120 | 0];
                $2_1 = HEAPU8[$5_1 + 232 | 0];
                $0_1 = $3_1 + 1 | 0;
                HEAP16[$4_1 + 420 >> 1] = $0_1;
                $22_1 = HEAPF32[$4_1 + 120 >> 2];
                $40_1 = HEAPF32[$4_1 + 232 >> 2];
                $10_1 = Math_fround(Math_fround(Math_abs(Math_fround($22_1 - $40_1))) * Math_fround(.5));
                $10_1 = $10_1 != $10_1 ? Math_fround(150.0) : $10_1;
                $16_1 = $10_1 > Math_fround(150.0) ? $10_1 : Math_fround(150.0);
                $10_1 = Math_fround($16_1 + Math_fround(44.0));
                $20_1 = Math_fround(Math_fround(1036.0) - $16_1);
                if ($10_1 <= $20_1) {
                 $3_1 = $22_1 <= $40_1;
                 $9_1 = $32_1 + Math_imul(!$3_1, 112) | 0;
                 $29_1 = HEAPF32[$9_1 >> 2];
                 $22_1 = Math_fround(Math_fround($22_1 + $40_1) * Math_fround(.5));
                 $10_1 = $10_1 > $22_1 ? $10_1 : $22_1;
                 $10_1 = $10_1 > $20_1 ? $20_1 : $10_1;
                 HEAPF32[$9_1 >> 2] = $29_1 + Math_fround(Math_fround(Math_fround($10_1 - $16_1) - $29_1) * Math_fround(.1599999964237213));
                 $3_1 = $32_1 + Math_imul($3_1, 112) | 0;
                 $20_1 = HEAPF32[$3_1 >> 2];
                 HEAPF32[$3_1 >> 2] = $20_1 + Math_fround(Math_fround(Math_fround($16_1 + $10_1) - $20_1) * Math_fround(.1599999964237213));
                 $0_1 = $0_1 & 65535;
                 if ($0_1 >>> 0 <= 29) {
                  $1_1 = $4_1 + 203 | 0;
                  $0_1 = 0;
                  while (1) {
                   HEAP8[$0_1 + $1_1 | 0] = 0;
                   $0_1 = $0_1 + 112 | 0;
                   if (($0_1 | 0) != 224) {
                    continue
                   }
                   break;
                  };
                  break block10;
                 }
                 if (($0_1 | 0) == 30) {
                  HEAP8[$4_1 + 438 | 0] = 18;
                  $18($4_1, 5, $10_1, Math_fround(146.0), 24);
                  $17($4_1, 1051924, 10);
                 }
                 $0_1 = HEAPU8[$4_1 + 438 | 0];
                 HEAP8[$4_1 + 438 | 0] = $0_1 >>> 0 <= 3 ? 3 : $0_1;
                 $0_1 = 1;
                 $14_1 = 0;
                 while (1) {
                  $3_1 = HEAPU8[($32_1 + Math_imul($14_1, 112) | 0) + 83 | 0];
                  block11 : {
                   if ($2_1 & 1) {
                    break block11
                   }
                   if (HEAPU8[$4_1 + 429 | 0] == 3) {
                    $3_1 = 0;
                    if (HEAPU8[$4_1 + 434 | 0] != 4) {
                     break block11
                    }
                   }
                   $2_1 = $10($4_1, $14_1);
                   $3_1 = HEAP32[$4_1 + 416 >> 2];
                   $3_1 = $3_1 << 13 ^ $3_1;
                   $3_1 = $3_1 >>> 17 ^ $3_1;
                   $3_1 = $3_1 << 5 ^ $3_1;
                   HEAP32[$4_1 + 416 >> 2] = $3_1;
                   $3_1 = $2_1 + 7 >>> 0 > ($3_1 >>> 8 >>> 0) % 100 >>> 0;
                  }
                  $2_1 = $3_1;
                  HEAP8[($32_1 + Math_imul($14_1, 112) | 0) + 83 | 0] = 0;
                  $2_1 = $2_1 & 255;
                  $3_1 = Math_imul($2_1, 5);
                  HEAP32[$4_1 + 400 >> 2] = HEAP32[$4_1 + 400 >> 2] + ($0_1 & 1 ? $3_1 : 0 - $3_1 | 0);
                  block12 : {
                   if (!$2_1) {
                    break block12
                   }
                   if (HEAPU8[$4_1 + 420 | 0] & 3) {
                    break block12
                   }
                   $17($4_1, 1051376, 5);
                  }
                  $14_1 = 1;
                  $3_1 = $0_1 & 1;
                  $0_1 = 0;
                  $2_1 = $1_1;
                  if ($3_1) {
                   continue
                  }
                  break;
                 };
                 break block13;
                }
                HEAPF32[$5_1 + 380 >> 2] = $10_1;
                HEAPF32[$5_1 + 120 >> 2] = $20_1;
                HEAP32[$5_1 + 240 >> 2] = $5_1 + 120;
                HEAP32[$5_1 + 244 >> 2] = 1;
                HEAP32[$5_1 + 232 >> 2] = $5_1 + 380;
                HEAP32[$5_1 + 236 >> 2] = 1;
                $122(1048835, $5_1 + 232 | 0, 1050500);
                wasm2js_trap();
               }
               HEAP8[$4_1 + 436 | 0] = $0_1 - 1;
               break block10;
              }
              HEAP8[$4_1 + 439 | 0] = $0_1 - 1;
              break block10;
             }
             HEAP32[$5_1 + 16 >> 2] = 0;
             HEAP32[$5_1 + 20 >> 2] = 0;
             $49_1 = $4_1 + 344 | 0;
             $56_1 = $4_1 + 48 | 0;
             $36_1 = $5_1 + 473 | 0;
             $38_1 = $5_1 + 489 | 0;
             $46_1 = $5_1 + 316 | 0;
             $47_1 = $5_1 + 204 | 0;
             $9_1 = $5_1 + 16 | 0;
             $0_1 = $5_1;
             $28_1 = 1;
             while (1) {
              block14 : {
               if (HEAP32[$0_1 >> 2] == 1) {
                $0_1 = HEAP32[$0_1 + 4 >> 2];
                break block14;
               }
               block55 : {
                block49 : {
                 block17 : {
                  block39 : {
                   block40 : {
                    block42 : {
                     block60 : {
                      block51 : {
                       block50 : {
                        block59 : {
                         block18 : {
                          block16 : {
                           block15 : {
                            if (HEAPU8[$4_1 + 429 | 0] == 3) {
                             $3_1 = HEAPU8[$4_1 + 434 | 0];
                             if (($3_1 | 0) != 4) {
                              break block15
                             }
                            }
                            $25_1 = $10($4_1, $2_1);
                            $50_1 = $2_1 ^ 1;
                            HEAP32[$5_1 + 116 >> 2] = $50_1;
                            $17_1 = $32_1 + Math_imul($2_1, 112) | 0;
                            $34_1 = HEAPU8[$17_1 + 83 | 0];
                            $35_1 = HEAP32[$17_1 + 48 >> 2];
                            $51_1 = HEAPU8[$17_1 + 111 | 0];
                            $48_1 = 0 | HEAP32[$17_1 + 40 >> 2];
                            $13_1 = HEAP32[$17_1 + 44 >> 2];
                            $52_1 = HEAP32[$17_1 + 68 >> 2];
                            $37_1 = HEAPU16[$17_1 + 66 >> 1];
                            $24_1 = HEAPU16[$17_1 + 62 >> 1] | HEAPU16[$17_1 + 64 >> 1] << 16;
                            $12_1 = HEAPU8[$17_1 + 75 | 0] | HEAPU8[$17_1 + 76 | 0] << 8 | (HEAPU8[$17_1 + 77 | 0] << 16 | HEAPU8[$17_1 + 78 | 0] << 24);
                            $0_1 = HEAPU8[$17_1 + 79 | 0] | HEAPU8[$17_1 + 80 | 0] << 8 | (HEAPU8[$17_1 + 81 | 0] << 16 | HEAPU8[$17_1 + 82 | 0] << 24);
                            $31_1 = HEAPU8[$17_1 + 109 | 0] | HEAPU8[$17_1 + 110 | 0] << 8;
                            $42_1 = HEAPU8[$17_1 + 108 | 0];
                            $39_1 = HEAPU8[$17_1 + 107 | 0];
                            $41_1 = HEAPU8[$17_1 + 106 | 0];
                            $45_1 = HEAPU8[$17_1 + 74 | 0];
                            $6_1 = HEAPU16[$17_1 + 54 >> 1] | HEAPU16[$17_1 + 56 >> 1] << 16;
                            $8_1 = HEAPU16[$17_1 + 58 >> 1] | HEAPU16[$17_1 + 60 >> 1] << 16;
                            $27_1 = HEAP32[$17_1 + 36 >> 2];
                            $23_1 = HEAPU8[$17_1 + 97 | 0];
                            $53_1 = HEAP32[$17_1 + 32 >> 2];
                            $57_1 = HEAPU16[$17_1 + 52 >> 1];
                            $58_1 = HEAPU8[$17_1 + 105 | 0];
                            $19_1 = HEAPU8[$17_1 + 101 | 0] | HEAPU8[$17_1 + 102 | 0] << 8 | (HEAPU8[$17_1 + 103 | 0] << 16 | HEAPU8[$17_1 + 104 | 0] << 24);
                            $59_1 = HEAP32[$17_1 + 16 >> 2];
                            $15_1 = HEAP32[$17_1 + 20 >> 2];
                            $60_1 = HEAP32[$17_1 + 24 >> 2];
                            $14_1 = HEAP32[$17_1 + 28 >> 2];
                            $61_1 = HEAPU16[$17_1 + 72 >> 1];
                            $62_1 = HEAP32[$17_1 >> 2];
                            $26_1 = HEAP32[$17_1 + 4 >> 2];
                            $63_1 = HEAP32[$17_1 + 8 >> 2];
                            $21_1 = HEAP32[$17_1 + 12 >> 2];
                            $64_1 = HEAPU16[$17_1 + 98 >> 1];
                            $65_1 = HEAPU8[$17_1 + 100 | 0];
                            HEAP8[$47_1 + 8 | 0] = HEAPU8[$17_1 + 92 | 0];
                            $3_1 = HEAP32[$17_1 + 88 >> 2];
                            HEAP32[$47_1 >> 2] = HEAP32[$17_1 + 84 >> 2];
                            HEAP32[$47_1 + 4 >> 2] = $3_1;
                            HEAP8[$5_1 + 220 | 0] = $65_1;
                            HEAP16[$5_1 + 218 >> 1] = $64_1;
                            HEAP32[$5_1 + 128 >> 2] = $63_1;
                            HEAP32[$5_1 + 132 >> 2] = $21_1;
                            HEAP32[$5_1 + 120 >> 2] = $62_1;
                            HEAP32[$5_1 + 124 >> 2] = $26_1;
                            HEAP16[$5_1 + 192 >> 1] = $61_1;
                            HEAP32[$5_1 + 144 >> 2] = $60_1;
                            HEAP32[$5_1 + 148 >> 2] = $14_1;
                            HEAP32[$5_1 + 136 >> 2] = $59_1;
                            HEAP32[$5_1 + 140 >> 2] = $15_1;
                            HEAP8[$5_1 + 221 | 0] = $19_1;
                            HEAP8[$5_1 + 222 | 0] = $19_1 >>> 8;
                            HEAP8[$5_1 + 223 | 0] = $19_1 >>> 16;
                            HEAP8[$5_1 + 224 | 0] = $19_1 >>> 24;
                            HEAP8[$5_1 + 225 | 0] = $58_1;
                            HEAP16[$5_1 + 172 >> 1] = $57_1;
                            HEAP32[$5_1 + 152 >> 2] = $53_1;
                            HEAP8[$5_1 + 217 | 0] = $23_1;
                            $15_1 = HEAPU8[$17_1 + 93 | 0] | HEAPU8[$17_1 + 94 | 0] << 8 | (HEAPU8[$17_1 + 95 | 0] << 16 | HEAPU8[$17_1 + 96 | 0] << 24);
                            HEAP32[$5_1 + 156 >> 2] = $27_1;
                            HEAP16[$5_1 + 174 >> 1] = $6_1;
                            HEAP16[$5_1 + 176 >> 1] = $6_1 >>> 16;
                            HEAP16[$5_1 + 178 >> 1] = $8_1;
                            HEAP16[$5_1 + 180 >> 1] = $8_1 >>> 16;
                            HEAP8[$5_1 + 194 | 0] = $45_1;
                            HEAP8[$5_1 + 226 | 0] = $41_1;
                            HEAP8[$5_1 + 227 | 0] = $39_1;
                            HEAP8[$5_1 + 228 | 0] = $42_1;
                            HEAP8[$5_1 + 229 | 0] = $31_1;
                            HEAP8[$5_1 + 230 | 0] = $31_1 >>> 8;
                            $3_1 = $12_1;
                            HEAP8[$5_1 + 195 | 0] = $3_1;
                            HEAP8[$5_1 + 196 | 0] = $3_1 >>> 8;
                            HEAP8[$5_1 + 197 | 0] = $3_1 >>> 16;
                            HEAP8[$5_1 + 198 | 0] = $3_1 >>> 24;
                            HEAP8[$5_1 + 199 | 0] = $0_1;
                            HEAP8[$5_1 + 200 | 0] = $0_1 >>> 8;
                            HEAP8[$5_1 + 201 | 0] = $0_1 >>> 16;
                            HEAP8[$5_1 + 202 | 0] = $0_1 >>> 24;
                            HEAP16[$5_1 + 182 >> 1] = $24_1;
                            HEAP16[$5_1 + 184 >> 1] = $24_1 >>> 16;
                            HEAP16[$5_1 + 186 >> 1] = $37_1;
                            HEAP32[$5_1 + 188 >> 2] = $52_1;
                            HEAP32[$5_1 + 160 >> 2] = $48_1;
                            HEAP32[$5_1 + 164 >> 2] = $13_1;
                            HEAP8[$5_1 + 231 | 0] = $51_1;
                            HEAP32[$5_1 + 168 >> 2] = $35_1;
                            HEAP8[$5_1 + 213 | 0] = $15_1;
                            HEAP8[$5_1 + 214 | 0] = $15_1 >>> 8;
                            HEAP8[$5_1 + 215 | 0] = $15_1 >>> 16;
                            HEAP8[$5_1 + 216 | 0] = $15_1 >>> 24;
                            HEAP8[$5_1 + 203 | 0] = $34_1;
                            $15_1 = $32_1 + Math_imul($50_1, 112) | 0;
                            $24_1 = HEAP32[$15_1 + 48 >> 2];
                            $35_1 = HEAPU8[$15_1 + 83 | 0];
                            $14_1 = HEAPU8[$15_1 + 79 | 0] | HEAPU8[$15_1 + 80 | 0] << 8 | (HEAPU8[$15_1 + 81 | 0] << 16 | HEAPU8[$15_1 + 82 | 0] << 24);
                            $45_1 = HEAP32[$15_1 + 40 >> 2];
                            $6_1 = HEAP32[$15_1 + 44 >> 2];
                            $53_1 = HEAPU16[$15_1 + 70 >> 1];
                            $8_1 = HEAPU16[$15_1 + 62 >> 1] | HEAPU16[$15_1 + 64 >> 1] << 16;
                            $0_1 = HEAPU16[$15_1 + 66 >> 1] | HEAPU16[$15_1 + 68 >> 1] << 16;
                            $57_1 = HEAPU8[$15_1 + 78 | 0];
                            $58_1 = HEAPU16[$15_1 + 60 >> 1];
                            $59_1 = HEAP32[$15_1 + 108 >> 2];
                            $51_1 = HEAPU16[$15_1 + 58 >> 1];
                            $21_1 = HEAPU16[$15_1 + 74 >> 1] | HEAPU16[$15_1 + 76 >> 1] << 16;
                            $60_1 = HEAPU8[$15_1 + 106 | 0];
                            $48_1 = HEAPU8[$15_1 + 107 | 0];
                            $34_1 = HEAP32[$15_1 + 36 >> 2];
                            $31_1 = HEAPU16[$15_1 + 54 >> 1];
                            $52_1 = HEAPU16[$15_1 + 56 >> 1];
                            $61_1 = HEAP32[$15_1 + 32 >> 2];
                            $19_1 = HEAPU8[$15_1 + 97 | 0];
                            $62_1 = HEAPU16[$15_1 + 52 >> 1];
                            $63_1 = HEAPU8[$15_1 + 105 | 0];
                            $26_1 = HEAPU8[$15_1 + 101 | 0] | HEAPU8[$15_1 + 102 | 0] << 8 | (HEAPU8[$15_1 + 103 | 0] << 16 | HEAPU8[$15_1 + 104 | 0] << 24);
                            $64_1 = HEAP32[$15_1 + 16 >> 2];
                            $13_1 = HEAP32[$15_1 + 20 >> 2];
                            $65_1 = HEAP32[$15_1 + 24 >> 2];
                            $12_1 = HEAP32[$15_1 + 28 >> 2];
                            $39_1 = HEAPU8[$15_1 + 73 | 0];
                            $10_1 = HEAPF32[$15_1 >> 2];
                            $20_1 = HEAPF32[$15_1 + 4 >> 2];
                            $22_1 = HEAPF32[$15_1 + 8 >> 2];
                            $16_1 = HEAPF32[$15_1 + 12 >> 2];
                            $67_1 = HEAPU8[$15_1 + 72 | 0];
                            $68_1 = HEAPU16[$15_1 + 98 >> 1];
                            $54_1 = HEAPU8[$15_1 + 100 | 0];
                            HEAP8[$46_1 + 8 | 0] = HEAPU8[$15_1 + 92 | 0];
                            $3_1 = HEAP32[$15_1 + 88 >> 2];
                            HEAP32[$46_1 >> 2] = HEAP32[$15_1 + 84 >> 2];
                            HEAP32[$46_1 + 4 >> 2] = $3_1;
                            HEAP8[$5_1 + 332 | 0] = $54_1;
                            HEAP16[$5_1 + 330 >> 1] = $68_1;
                            HEAP8[$5_1 + 304 | 0] = $67_1;
                            HEAPF32[$5_1 + 244 >> 2] = $16_1;
                            HEAPF32[$5_1 + 240 >> 2] = $22_1;
                            HEAPF32[$5_1 + 236 >> 2] = $20_1;
                            HEAPF32[$5_1 + 232 >> 2] = $10_1;
                            HEAP8[$5_1 + 305 | 0] = $39_1;
                            HEAP32[$5_1 + 256 >> 2] = $65_1;
                            HEAP32[$5_1 + 260 >> 2] = $12_1;
                            HEAP32[$5_1 + 248 >> 2] = $64_1;
                            HEAP32[$5_1 + 252 >> 2] = $13_1;
                            HEAP8[$5_1 + 333 | 0] = $26_1;
                            HEAP8[$5_1 + 334 | 0] = $26_1 >>> 8;
                            HEAP8[$5_1 + 335 | 0] = $26_1 >>> 16;
                            HEAP8[$5_1 + 336 | 0] = $26_1 >>> 24;
                            HEAP8[$5_1 + 337 | 0] = $63_1;
                            HEAP16[$5_1 + 284 >> 1] = $62_1;
                            $3_1 = HEAPU8[$15_1 + 93 | 0] | HEAPU8[$15_1 + 94 | 0] << 8 | (HEAPU8[$15_1 + 95 | 0] << 16 | HEAPU8[$15_1 + 96 | 0] << 24);
                            HEAP8[$5_1 + 329 | 0] = $19_1;
                            HEAP32[$5_1 + 264 >> 2] = $61_1;
                            HEAP16[$5_1 + 288 >> 1] = $52_1;
                            HEAP16[$5_1 + 286 >> 1] = $31_1;
                            HEAP32[$5_1 + 268 >> 2] = $34_1;
                            HEAP8[$5_1 + 339 | 0] = $48_1;
                            HEAP8[$5_1 + 338 | 0] = $60_1;
                            HEAP16[$5_1 + 306 >> 1] = $21_1;
                            HEAP16[$5_1 + 308 >> 1] = $21_1 >>> 16;
                            HEAP16[$5_1 + 290 >> 1] = $51_1;
                            HEAP32[$5_1 + 340 >> 2] = $59_1;
                            HEAP16[$5_1 + 292 >> 1] = $58_1;
                            HEAP8[$5_1 + 310 | 0] = $57_1;
                            HEAP16[$5_1 + 294 >> 1] = $8_1;
                            HEAP16[$5_1 + 296 >> 1] = $8_1 >>> 16;
                            HEAP16[$5_1 + 298 >> 1] = $0_1;
                            HEAP16[$5_1 + 300 >> 1] = $0_1 >>> 16;
                            HEAP16[$5_1 + 302 >> 1] = $53_1;
                            HEAP32[$5_1 + 272 >> 2] = $45_1;
                            HEAP32[$5_1 + 276 >> 2] = $6_1;
                            HEAP8[$5_1 + 311 | 0] = $14_1;
                            HEAP8[$5_1 + 312 | 0] = $14_1 >>> 8;
                            HEAP8[$5_1 + 313 | 0] = $14_1 >>> 16;
                            HEAP8[$5_1 + 314 | 0] = $14_1 >>> 24;
                            HEAP8[$5_1 + 315 | 0] = $35_1;
                            HEAP8[$5_1 + 325 | 0] = $3_1;
                            HEAP8[$5_1 + 326 | 0] = $3_1 >>> 8;
                            HEAP8[$5_1 + 327 | 0] = $3_1 >>> 16;
                            HEAP8[$5_1 + 328 | 0] = $3_1 >>> 24;
                            HEAP32[$5_1 + 280 >> 2] = $24_1;
                            $26_1 = $56_1 + Math_imul($2_1, 36) | 0;
                            $149($5_1 + 344 | 0, $26_1, 36);
                            $45_1 = HEAPU8[$5_1 + 218 | 0];
                            $12($5_1 + 380 | 0, $45_1);
                            $0_1 = HEAP32[$4_1 + 416 >> 2];
                            $0_1 = $0_1 << 13 ^ $0_1;
                            $0_1 = $0_1 >>> 17 ^ $0_1;
                            $0_1 = $0_1 << 5 ^ $0_1;
                            $3_1 = $0_1 << 13 ^ $0_1;
                            $3_1 = $3_1 >>> 17 ^ $3_1;
                            $3_1 = $3_1 << 5 ^ $3_1;
                            HEAP32[$4_1 + 416 >> 2] = $3_1;
                            $35_1 = HEAPU16[$5_1 + 372 >> 1];
                            HEAP16[$5_1 + 372 >> 1] = $35_1 - (($35_1 | 0) != 0);
                            $8_1 = HEAPU16[$5_1 + 376 >> 1];
                            $13_1 = $8_1 - (($8_1 | 0) != 0) | 0;
                            HEAP16[$5_1 + 376 >> 1] = $13_1;
                            $8_1 = HEAPU16[$5_1 + 374 >> 1];
                            $14_1 = $8_1 - (($8_1 | 0) != 0) | 0;
                            HEAP16[$5_1 + 374 >> 1] = $14_1;
                            $12_1 = ($3_1 >>> 8 >>> 0) % 100 | 0;
                            $24_1 = ($0_1 >>> 8 >>> 0) % 100 | 0;
                            if (($23_1 | 0) != 21) {
                             $10_1 = Math_fround($10_1 - HEAPF32[$5_1 + 120 >> 2]);
                             $3_1 = $10_1 >= Math_fround(0.0);
                             $6_1 = $3_1 ? 1 : 2;
                             $10_1 = Math_fround(Math_abs($10_1));
                             if ($23_1 >>> 0 >= 4) {
                              if (($23_1 | 0) == 5) {
                               break block16
                              }
                              $8_1 = 0;
                              if (!($41_1 & 1)) {
                               break block17
                              }
                              if (($27_1 | 0) == HEAP32[$5_1 + 368 >> 2]) {
                               break block17
                              }
                              HEAP32[$5_1 + 368 >> 2] = $27_1;
                              if ($25_1 >>> 0 > 8) {
                               break block18
                              }
                              if ($24_1 >>> 0 >= HEAPU32[($25_1 << 2) + 1050516 >> 2]) {
                               break block17
                              }
                              $3_1 = global$0 - 16 | 0;
                              global$0 = $3_1;
                              $0_1 = $5_1 + 120 | 0;
                              $6_1 = HEAPU8[$0_1 + 107 | 0];
                              block24 : {
                               block35 : {
                                block37 : {
                                 block29 : {
                                  block36 : {
                                   block30 : {
                                    block32 : {
                                     block25 : {
                                      block34 : {
                                       block23 : {
                                        block20 : {
                                         block19 : {
                                          if (HEAP32[$0_1 + 24 >> 2] <= 99) {
                                           $14_1 = HEAPU8[$0_1 + 97 | 0];
                                           break block19;
                                          }
                                          block31 : {
                                           block27 : {
                                            block26 : {
                                             block21 : {
                                              if (!($6_1 & 1)) {
                                               block22 : {
                                                $6_1 = HEAPU8[$0_1 + 97 | 0];
                                                switch ($6_1 - 7 | 0) {
                                                case 0:
                                                 break block20;
                                                case 1:
                                                 break block21;
                                                default:
                                                 break block22;
                                                };
                                               }
                                               switch ($6_1 - 15 | 0) {
                                               case 0:
                                                break block23;
                                               case 2:
                                                break block25;
                                               default:
                                                break block24;
                                               };
                                              }
                                              $14_1 = HEAPU8[$0_1 + 97 | 0];
                                              if ($12_1 >>> 0 >= ($25_1 << 3) + 25 >>> 0) {
                                               break block19
                                              }
                                              if (($14_1 | 0) == 15) {
                                               break block19
                                              }
                                              $8_1 = HEAPU8[$0_1 + 73 | 0];
                                              if (HEAP8[$0_1 + 103 | 0] & 1 ? $8_1 : 0) {
                                               break block26
                                              }
                                              if ($8_1 >>> 0 > 1) {
                                               break block27
                                              }
                                              $8_1 = 256;
                                              break block24;
                                             }
                                             $6_1 = HEAPU16[$0_1 + 66 >> 1];
                                             block28 : {
                                              if (!HEAPU8[$0_1 + 101 | 0]) {
                                               break block28
                                              }
                                              if ($6_1) {
                                               break block28
                                              }
                                              if ($12_1 >>> 0 < 40) {
                                               break block29
                                              }
                                             }
                                             if ($6_1) {
                                              break block24
                                             }
                                             if ($12_1 >>> 0 < 40) {
                                              break block30
                                             }
                                             break block24;
                                            }
                                            $0_1 = ($12_1 >>> 0) % 5 >>> 0 < 2;
                                            break block31;
                                           }
                                           $0_1 = HEAPU8[$0_1 + 101 | 0] ^ 1;
                                          }
                                          $8_1 = $0_1 & 1 ? 264 : 256;
                                          break block24;
                                         }
                                         block33 : {
                                          switch ($14_1 - 7 | 0) {
                                          case 0:
                                           break block20;
                                          case 1:
                                           break block32;
                                          default:
                                           break block33;
                                          };
                                         }
                                         switch ($14_1 - 15 | 0) {
                                         case 0:
                                          break block23;
                                         case 2:
                                          break block25;
                                         default:
                                          break block24;
                                         };
                                        }
                                        if ($12_1 >>> 0 > 44) {
                                         break block34
                                        }
                                        if (HEAPU8[$0_1 + 75 | 0] >= 2) {
                                         break block34
                                        }
                                        break block35;
                                       }
                                       if ($12_1 >>> 0 > 44) {
                                        break block34
                                       }
                                       if (HEAPU8[$0_1 + 75 | 0] < 2) {
                                        break block35
                                       }
                                      }
                                      $8_1 = $12_1 >>> 0 < 85 ? 32 : $25_1 >>> 0 < 2 ? 32 : 40;
                                      break block24;
                                     }
                                     $8_1 = 32;
                                     break block24;
                                    }
                                    $6_1 = $6_1 | $12_1 >>> 0 < 40;
                                    $13_1 = !HEAPU16[$0_1 + 66 >> 1];
                                    if ($13_1 & HEAPU8[$0_1 + 101 | 0] == 1) {
                                     break block36
                                    }
                                    if (!($6_1 & $13_1)) {
                                     break block24
                                    }
                                   }
                                   $0_1 = HEAPU8[$0_1 + 100 | 0];
                                   if ($0_1 >>> 0 > 13) {
                                    break block37
                                   }
                                   if (!(1 << $0_1 & 8591)) {
                                    break block37
                                   }
                                   if (($12_1 >>> 0) % 5 >>> 0 >= 2) {
                                    break block37
                                   }
                                   $8_1 = 72;
                                   break block24;
                                  }
                                  if (!($6_1 & 1)) {
                                   break block24
                                  }
                                 }
                                 $9($3_1 + 8 | 0, $0_1, $10_1, $12_1);
                                 $8_1 = HEAP32[$3_1 + 8 >> 2] & 1 ? HEAP32[$3_1 + 12 >> 2] : 0;
                                 break block24;
                                }
                                $8_1 = 64;
                                break block24;
                               }
                               $8_1 = ($12_1 >>> 0) % 3 | 0 ? 16 : 24;
                              }
                              global$0 = $3_1 + 16 | 0;
                              break block17;
                             }
                             block43 : {
                              block41 : {
                               block38 : {
                                if (($23_1 | 0) != 3) {
                                 if ($10_1 < Math_fround(150.0)) {
                                  break block38
                                 }
                                 if ($19_1 >>> 0 > 30) {
                                  break block39
                                 }
                                 $0_1 = 1 << $19_1;
                                 if ($0_1 & 1644167168) {
                                  break block40
                                 }
                                 if ($0_1 & 402653184) {
                                  break block41
                                 }
                                 if (($19_1 | 0) != 10) {
                                  break block39
                                 }
                                 if ($39_1) {
                                  break block40
                                 }
                                 if (!($10_1 < Math_fround(260.0))) {
                                  break block39
                                 }
                                 break block40;
                                }
                                $0_1 = HEAPU8[$5_1 + 379 | 0];
                                $16_1 = HEAPF32[$5_1 + 124 >> 2];
                                $20_1 = HEAPF32[$5_1 + 132 >> 2];
                                if ($37_1) {
                                 break block42
                                }
                                if (!($0_1 & 1)) {
                                 break block42
                                }
                                if ($42_1 & 1) {
                                 break block42
                                }
                                if (!($20_1 > Math_fround(-2.0))) {
                                 break block42
                                }
                                if ($16_1 < Math_fround(236.0)) {
                                 break block43
                                }
                                break block42;
                               }
                               if ($19_1 >>> 0 > 30) {
                                break block39
                               }
                               if (1 << $19_1 & 2114946944) {
                                break block40
                               }
                               break block39;
                              }
                              if ($10_1 < Math_fround(280.0)) {
                               break block40
                              }
                              break block39;
                             }
                             $33($5_1 + 480 | 0, HEAPU8[$5_1 + 220 | 0]);
                             block48 : {
                              block44 : {
                               switch (HEAPU16[$5_1 + 480 >> 1] - 1 | 0) {
                               default:
                                if (!($10_1 >= Math_fround(60.0))) {
                                 break block42
                                }
                                if (!($10_1 < Math_fround(210.0))) {
                                 break block42
                                }
                                break block48;
                               case 1:
                                if (!($10_1 < Math_fround(110.0))) {
                                 break block42
                                }
                                break block48;
                               case 2:
                                if (!($10_1 > Math_fround(90.0))) {
                                 break block42
                                }
                                break block48;
                               case 0:
                                break block44;
                               };
                              }
                              if (!($10_1 < Math_fround(120.0))) {
                               break block42
                              }
                             }
                             if ($24_1 >>> 0 >= ($25_1 >>> 1 | 0) + 3 >>> 0) {
                              break block42
                             }
                             HEAP8[$5_1 + 379 | 0] = 0;
                             $149($26_1, $5_1 + 344 | 0, 36);
                             $8_1 = 72;
                             break block49;
                            }
                            if (($31_1 | 0) == 6) {
                             break block50
                            }
                            break block51;
                           }
                           $0_1 = 0;
                           block54 : {
                            switch ($3_1 - 1 | 0) {
                            case 0:
                             $0_1 = 8;
                             break block55;
                            case 1:
                             $0_1 = HEAPU32[$4_1 + 408 >> 2] % 70 >>> 0 < 2 ? 4 : 0;
                             break block55;
                            case 2:
                             break block54;
                            default:
                             break block55;
                            };
                           }
                           $10_1 = HEAPF32[$32_1 + Math_imul($2_1, 112) >> 2];
                           $3_1 = $32_1 + Math_imul($2_1 ^ 1, 112) | 0;
                           $8_1 = 0;
                           $0_1 = HEAP32[$4_1 + 8 >> 2];
                           block56 : {
                            if (!$0_1) {
                             break block56
                            }
                            $14_1 = Math_imul($0_1, 40);
                            $0_1 = HEAP32[$4_1 + 4 >> 2];
                            while (1) {
                             block57 : {
                              if (HEAPU8[$0_1 + 34 | 0] == ($2_1 | 0)) {
                               break block57
                              }
                              if (!(Math_fround(Math_abs(Math_fround(HEAPF32[$0_1 >> 2] - $10_1))) < Math_fround(120.0))) {
                               break block57
                              }
                              $8_1 = 1;
                              break block56;
                             }
                             $0_1 = $0_1 + 40 | 0;
                             $14_1 = $14_1 - 40 | 0;
                             if ($14_1) {
                              continue
                             }
                             break;
                            };
                           }
                           $16_1 = HEAPF32[$3_1 >> 2];
                           $0_1 = HEAPU8[$3_1 + 97 | 0];
                           block58 : {
                            if (!(1 << $0_1 & 2114946944 ? $0_1 >>> 0 <= 30 : 0)) {
                             if ($8_1) {
                              break block58
                             }
                             break block59;
                            }
                            if (!$8_1 & (Math_fround(Math_abs(Math_fround($16_1 - $10_1))) < Math_fround(170.0) ^ -1)) {
                             break block59
                            }
                           }
                           $0_1 = (($56($3_1) & 255) != 2 ? 8 : 0) | ($10_1 <= $16_1 ? 1 : 2);
                           break block55;
                          }
                          $0_1 = $13_1 & 65535;
                          HEAP16[$5_1 + 376 >> 1] = $0_1 >>> 0 <= 8 ? 8 : $0_1;
                          $8_1 = $6_1 | HEAPU8[$5_1 + 378 | 0] << 3 & 8;
                          break block17;
                         }
                         $125($25_1, 9, 1050552);
                         wasm2js_trap();
                        }
                        $0_1 = 0;
                        break block55;
                       }
                       if ($25_1 >>> 0 <= 8) {
                        $8_1 = 32;
                        if ($24_1 >>> 0 >= HEAP32[($25_1 << 2) + 1050604 >> 2] >>> 1 >>> 0) {
                         break block51
                        }
                        break block60;
                       }
                       $125($25_1, 9, 1050796);
                       wasm2js_trap();
                      }
                      $8_1 = 0;
                     }
                     $149($26_1, $5_1 + 344 | 0, 36);
                     break block49;
                    }
                    $8_1 = 0;
                    block61 : {
                     if (!($0_1 & 1)) {
                      break block61
                     }
                     if (HEAP8[$5_1 + 228 | 0] & 1) {
                      break block61
                     }
                     if (!($20_1 > Math_fround(1.0))) {
                      break block61
                     }
                     if (!($10_1 < Math_fround(HEAPF32[$5_1 + 408 >> 2] + Math_fround(24.0)))) {
                      break block61
                     }
                     if (!($16_1 > Math_fround(204.0))) {
                      break block61
                     }
                     HEAP8[$5_1 + 379 | 0] = 0;
                     $8_1 = $24_1 >>> 0 < 65 ? 32 : 16;
                    }
                    $149($26_1, $5_1 + 344 | 0, 36);
                    break block49;
                   }
                   if (($34_1 | 0) == HEAP32[$5_1 + 352 >> 2]) {
                    break block39
                   }
                   block63 : {
                    block62 : {
                     if ($25_1 >>> 0 <= 8) {
                      if ($31_1 >>> 0 < HEAPU16[($25_1 << 1) + 1050568 >> 1] >>> 1 >>> 0) {
                       break block39
                      }
                      HEAP32[$5_1 + 352 >> 2] = $34_1;
                      $8_1 = $5_1 + 232 | 0;
                      $0_1 = $57($8_1) & 65535;
                      if (($56($8_1) & 255) != 3) {
                       if ($0_1 >>> 0 <= $31_1 >>> 0) {
                        break block39
                       }
                       $8_1 = $0_1 - $31_1 | 0;
                       $0_1 = $0_1 >>> 0 >= $8_1 >>> 0 ? $8_1 : 0;
                       $8_1 = $25_1 << 2;
                       $21_1 = HEAP32[$8_1 + 1050604 >> 2];
                       if ($21_1 >>> 0 > $24_1 >>> 0) {
                        break block62
                       }
                       if (($0_1 & 65535) >>> 0 >= 12) {
                        break block39
                       }
                       if ($24_1 >>> 0 >= $21_1 + HEAP32[$8_1 + 1050640 >> 2] >>> 0) {
                        break block39
                       }
                       if (HEAPU16[$5_1 + 184 >> 1]) {
                        break block39
                       }
                       $149($26_1, $5_1 + 344 | 0, 36);
                       $8_1 = 128;
                       break block49;
                      }
                      if ($0_1 >>> 0 <= $31_1 >>> 0) {
                       break block63
                      }
                      if ($24_1 >>> 0 >= HEAPU32[($25_1 << 2) + 1050604 >> 2]) {
                       break block63
                      }
                      $149($26_1, $5_1 + 344 | 0, 36);
                      $8_1 = $12_1 >>> 0 >= 50 ? 4 : $6_1 | 4;
                      break block49;
                     }
                     $125($25_1, 9, 1050588);
                     wasm2js_trap();
                    }
                    $13_1 = $0_1 + 6 | 0;
                    HEAP16[$5_1 + 376 >> 1] = $13_1;
                    (wasm2js_i32$0 = $5_1, wasm2js_i32$1 = ($56($5_1 + 232 | 0) & 255) != 2 ^ $12_1 >>> 0 >= Math_imul($25_1, 6) + 45 >>> 0), HEAP8[wasm2js_i32$0 + 378 | 0] = wasm2js_i32$1;
                    break block39;
                   }
                   $149($26_1, $5_1 + 344 | 0, 36);
                   $8_1 = 0;
                   break block49;
                  }
                  $0_1 = $3_1 ? 2 : 1;
                  $3_1 = HEAP32[$4_1 + 4 >> 2];
                  HEAP32[$5_1 + 448 >> 2] = $3_1;
                  HEAP32[$5_1 + 452 >> 2] = $3_1 + Math_imul(HEAP32[$4_1 + 8 >> 2], 40);
                  HEAP32[$5_1 + 460 >> 2] = $5_1 + 120;
                  HEAP32[$5_1 + 456 >> 2] = $5_1 + 116;
                  $8_1 = $5_1 + 480 | 0;
                  block66 : {
                   block65 : {
                    $27_1 = $5_1 + 448 | 0;
                    $21_1 = HEAP32[$27_1 >> 2];
                    $37_1 = HEAP32[$27_1 + 4 >> 2];
                    if (($21_1 | 0) != ($37_1 | 0)) {
                     $42_1 = HEAP32[$27_1 + 12 >> 2];
                     $41_1 = HEAP32[HEAP32[$27_1 + 8 >> 2] >> 2];
                     while (1) {
                      block64 : {
                       if (($41_1 | 0) != HEAPU8[$21_1 + 34 | 0]) {
                        break block64
                       }
                       if (!HEAPU8[$21_1 + 36 | 0]) {
                        break block64
                       }
                       $22_1 = Math_fround(Math_fround(Math_abs(Math_fround(HEAPF32[$21_1 >> 2] - HEAPF32[$42_1 >> 2]))) - ((HEAPU8[$21_1 + 35 | 0] & 254) == 46 ? Math_fround(Math_fround(HEAPF32[$21_1 + 16 >> 2] * Math_fround(.5)) + Math_fround(-20.0)) : Math_fround(0.0)));
                       $40_1 = Math_fround(Math_abs(HEAPF32[$21_1 + 8 >> 2]));
                       $29_1 = Math_fround(Math_fround($40_1 * Math_fround(15.0)) + Math_fround(20.0));
                       $23_1 = HEAPU8[$21_1 + 35 | 0];
                       $39_1 = $23_1 >>> 0 > 47;
                       $3_1 = $23_1 & 31;
                       if (($23_1 & 63) >>> 0 >= 32) {
                        $3_1 = 2609 >>> $3_1 | 0
                       } else {
                        $3_1 = ((1 << $3_1) - 1 & 2609) << 32 - $3_1 | 726552735 >>> $3_1
                       }
                       $3_1 = ($39_1 | $3_1) & 1;
                       if ($22_1 < ($3_1 ? $29_1 : Math_fround(46.0))) {
                        break block65
                       }
                      }
                      $21_1 = $21_1 + 40 | 0;
                      if (($37_1 | 0) != ($21_1 | 0)) {
                       continue
                      }
                      break;
                     };
                     HEAP32[$27_1 >> 2] = $21_1;
                    }
                    HEAP8[$8_1 + 8 | 0] = 2;
                    break block66;
                   }
                   HEAPF32[$8_1 + 12 >> 2] = $40_1;
                   HEAP8[$8_1 + 8 | 0] = $3_1;
                   HEAP32[$27_1 >> 2] = $21_1 + 40;
                   $3_1 = $21_1 + 30 | 0;
                   $3_1 = HEAPU16[$3_1 >> 1] | HEAPU16[$3_1 + 2 >> 1] << 16;
                   HEAPF32[$8_1 >> 2] = $22_1;
                   HEAP32[$8_1 + 4 >> 2] = $3_1;
                  }
                  block72 : {
                   block71 : {
                    block67 : {
                     $8_1 = HEAPU8[$5_1 + 488 | 0];
                     if (($8_1 | 0) == 2) {
                      break block67
                     }
                     $3_1 = HEAPU8[$38_1 | 0] | HEAPU8[$38_1 + 1 | 0] << 8 | (HEAPU8[$38_1 + 2 | 0] << 16 | HEAPU8[$38_1 + 3 | 0] << 24);
                     HEAP8[$36_1 | 0] = $3_1;
                     HEAP8[$36_1 + 1 | 0] = $3_1 >>> 8;
                     HEAP8[$36_1 + 2 | 0] = $3_1 >>> 16;
                     HEAP8[$36_1 + 3 | 0] = $3_1 >>> 24;
                     $3_1 = HEAPU8[$38_1 + 3 | 0] | HEAPU8[$38_1 + 4 | 0] << 8 | (HEAPU8[$38_1 + 5 | 0] << 16 | HEAPU8[$38_1 + 6 | 0] << 24);
                     HEAP8[$36_1 + 3 | 0] = $3_1;
                     HEAP8[$36_1 + 4 | 0] = $3_1 >>> 8;
                     HEAP8[$36_1 + 5 | 0] = $3_1 >>> 16;
                     HEAP8[$36_1 + 6 | 0] = $3_1 >>> 24;
                     HEAP8[$5_1 + 472 | 0] = $8_1;
                     $3_1 = HEAP32[$5_1 + 484 >> 2];
                     HEAP32[$5_1 + 464 >> 2] = HEAP32[$5_1 + 480 >> 2];
                     HEAP32[$5_1 + 468 >> 2] = $3_1;
                     $21_1 = $5_1 + 464 | 0;
                     $8_1 = global$0 - 32 | 0;
                     global$0 = $8_1;
                     $23_1 = HEAP32[$27_1 >> 2];
                     $3_1 = HEAP32[$27_1 + 4 >> 2];
                     if (($23_1 | 0) != ($3_1 | 0)) {
                      $37_1 = ($3_1 - $23_1 >>> 0) / 40 | 0;
                      $42_1 = $8_1 + 16 | 0;
                      $40_1 = HEAPF32[HEAP32[$27_1 + 12 >> 2] >> 2];
                      $41_1 = HEAP32[HEAP32[$27_1 + 8 >> 2] >> 2];
                      while (1) {
                       block68 : {
                        if (($41_1 | 0) != HEAPU8[$23_1 + 34 | 0]) {
                         break block68
                        }
                        if (!HEAPU8[$23_1 + 36 | 0]) {
                         break block68
                        }
                        $22_1 = Math_fround(Math_fround(Math_abs(Math_fround(HEAPF32[$23_1 >> 2] - $40_1))) - ((HEAPU8[$23_1 + 35 | 0] & 254) == 46 ? Math_fround(Math_fround(HEAPF32[$23_1 + 16 >> 2] * Math_fround(.5)) + Math_fround(-20.0)) : Math_fround(0.0)));
                        $29_1 = Math_fround(Math_abs(HEAPF32[$23_1 + 8 >> 2]));
                        $69_1 = Math_fround(Math_fround($29_1 * Math_fround(15.0)) + Math_fround(20.0));
                        $27_1 = HEAPU8[$23_1 + 35 | 0];
                        $39_1 = $27_1 >>> 0 > 47;
                        $3_1 = $27_1 & 31;
                        if (($27_1 & 63) >>> 0 >= 32) {
                         $3_1 = 2609 >>> $3_1 | 0
                        } else {
                         $3_1 = ((1 << $3_1) - 1 & 2609) << 32 - $3_1 | 726552735 >>> $3_1
                        }
                        $39_1 = ($39_1 | $3_1) & 1;
                        if (!($22_1 < ($39_1 ? $69_1 : Math_fround(46.0)))) {
                         break block68
                        }
                        $3_1 = $23_1 + 30 | 0;
                        HEAP32[$8_1 + 20 >> 2] = HEAPU16[$3_1 >> 1] | HEAPU16[$3_1 + 2 >> 1] << 16;
                        $3_1 = HEAP32[$21_1 + 12 >> 2];
                        $54_1 = 0;
                        HEAP32[$8_1 + 8 >> 2] = $54_1 | HEAP32[$21_1 + 8 >> 2];
                        HEAP32[$8_1 + 12 >> 2] = $3_1;
                        $3_1 = HEAP32[$21_1 + 4 >> 2];
                        $27_1 = HEAP32[$21_1 >> 2];
                        HEAP32[$8_1 >> 2] = $27_1;
                        HEAP32[$8_1 + 4 >> 2] = $3_1;
                        HEAPF32[$8_1 + 16 >> 2] = $22_1;
                        $3_1 = (wasm2js_scratch_store_f32($22_1), wasm2js_scratch_load_i32(2));
                        $27_1 = ($27_1 ^ $27_1 >> 31 >>> 1) > ($3_1 >> 31 >>> 1 ^ $3_1) ? $42_1 : $8_1;
                        $3_1 = $27_1;
                        $53_1 = HEAP32[$3_1 >> 2];
                        $3_1 = HEAP32[$3_1 + 4 >> 2];
                        HEAP32[$21_1 >> 2] = $53_1;
                        HEAP32[$21_1 + 4 >> 2] = $3_1;
                        HEAPF32[$8_1 + 28 >> 2] = $29_1;
                        HEAP8[$8_1 + 24 | 0] = $39_1;
                        $3_1 = HEAP32[$27_1 + 12 >> 2];
                        HEAP32[$21_1 + 8 >> 2] = HEAP32[$27_1 + 8 >> 2];
                        HEAP32[$21_1 + 12 >> 2] = $3_1;
                       }
                       $23_1 = $23_1 + 40 | 0;
                       $37_1 = $37_1 - 1 | 0;
                       if ($37_1) {
                        continue
                       }
                       break;
                      };
                     }
                     $3_1 = HEAP32[$21_1 + 12 >> 2];
                     $23_1 = $5_1 + 432 | 0;
                     $54_1 = 0;
                     HEAP32[$23_1 + 8 >> 2] = $54_1 | HEAP32[$21_1 + 8 >> 2];
                     HEAP32[$23_1 + 12 >> 2] = $3_1;
                     $3_1 = HEAP32[$21_1 + 4 >> 2];
                     HEAP32[$23_1 >> 2] = HEAP32[$21_1 >> 2];
                     HEAP32[$23_1 + 4 >> 2] = $3_1;
                     global$0 = $8_1 + 32 | 0;
                     $3_1 = HEAPU8[$5_1 + 440 | 0];
                     if (($3_1 | 0) == 2) {
                      break block67
                     }
                     $8_1 = HEAP32[$4_1 + 408 >> 2] - HEAPU16[$5_1 + 436 >> 1] | 0;
                     if (($8_1 | 0) == HEAP32[$5_1 + 364 >> 2]) {
                      break block67
                     }
                     $21_1 = HEAPU16[$5_1 + 438 >> 1];
                     HEAP32[$5_1 + 364 >> 2] = $8_1;
                     block70 : {
                      if ($25_1 >>> 0 <= 8) {
                       block69 : {
                        $8_1 = $25_1 << 2;
                        $23_1 = HEAP32[$8_1 + 1050604 >> 2];
                        if ($23_1 >>> 0 > $24_1 >>> 0) {
                         if ($3_1 & 1) {
                          break block69
                         }
                         if ($21_1 >>> 0 <= 6) {
                          break block70
                         }
                         $14_1 = 14;
                         HEAP16[$5_1 + 374 >> 1] = 14;
                         HEAP32[$5_1 + 348 >> 2] = $12_1 >>> 0 < 50 ? $6_1 : $0_1;
                         break block67;
                        }
                        if ($24_1 >>> 0 >= $23_1 + HEAP32[$8_1 + 1050640 >> 2] >>> 0) {
                         break block67
                        }
                        if (HEAPU16[$5_1 + 184 >> 1]) {
                         break block67
                        }
                        $149($26_1, $5_1 + 344 | 0, 36);
                        $8_1 = 128;
                        break block49;
                       }
                       if (!($10_1 > Math_fround(190.0))) {
                        break block70
                       }
                       $11($5_1 + 480 | 0, $45_1);
                       if ($12_1 >>> 0 >= HEAP32[$5_1 + 488 >> 2] + 30 >>> 0) {
                        break block70
                       }
                       $149($26_1, $5_1 + 344 | 0, 36);
                       $8_1 = $0_1 | 4;
                       break block49;
                      }
                      $125($25_1, 9, 1050676);
                      wasm2js_trap();
                     }
                     HEAP16[$5_1 + 376 >> 1] = 18;
                     $13_1 = ($12_1 ^ -1) & 1;
                     HEAP8[$5_1 + 378 | 0] = $13_1;
                     break block71;
                    }
                    if (!($13_1 & 65535)) {
                     break block72
                    }
                    $13_1 = HEAPU8[$5_1 + 378 | 0];
                   }
                   $149($26_1, $5_1 + 344 | 0, 36);
                   $8_1 = $6_1 | $13_1 << 3 & 248;
                   break block49;
                  }
                  block129 : {
                   block128 : {
                    block82 : {
                     block83 : {
                      block74 : {
                       block81 : {
                        block79 : {
                         block80 : {
                          block76 : {
                           block73 : {
                            if ($20_1 >= Math_fround(295.5) & $16_1 >= Math_fround(0.0)) {
                             break block73
                            }
                            if (!($16_1 > Math_fround(-3.0))) {
                             break block73
                            }
                            if (!($10_1 < Math_fround(120.0))) {
                             break block73
                            }
                            if (($34_1 | 0) == HEAP32[$5_1 + 356 >> 2]) {
                             break block73
                            }
                            if ($19_1 - 11 >>> 0 < 2) {
                             break block74
                            }
                            block75 : {
                             switch ($19_1 - 21 | 0) {
                             case 0:
                              break block74;
                             case 2:
                              break block76;
                             default:
                              break block75;
                             };
                            }
                            HEAP32[$5_1 + 356 >> 2] = $34_1;
                            if ($25_1 >>> 0 <= 8) {
                             if ($24_1 >>> 0 >= HEAPU32[($25_1 << 2) + 1050692 >> 2]) {
                              break block73
                             }
                             block77 : {
                              if (HEAPU8[$5_1 + 221 | 0]) {
                               break block77
                              }
                              block78 : {
                               switch (HEAPU8[$5_1 + 220 | 0]) {
                               case 0:
                               case 3:
                                break block78;
                               default:
                                break block77;
                               };
                              }
                              if (HEAPU16[$5_1 + 186 >> 1]) {
                               break block77
                              }
                              $149($26_1, $5_1 + 344 | 0, 36);
                              $8_1 = 72;
                              break block49;
                             }
                             if ($12_1 >>> 0 >= 35) {
                              HEAP8[$5_1 + 378 | 0] = 0;
                              HEAP16[$5_1 + 376 >> 1] = 20;
                              break block73;
                             }
                             $149($26_1, $5_1 + 344 | 0, 36);
                             $8_1 = 32;
                             break block49;
                            }
                            $125($25_1, 9, 1050728);
                            wasm2js_trap();
                           }
                           if ($19_1 >>> 0 > 30) {
                            break block74
                           }
                           if (1 << $19_1 & 2114946944) {
                            break block79
                           }
                           if (($19_1 | 0) == 20) {
                            break block80
                           }
                           if (($19_1 | 0) != 23) {
                            break block74
                           }
                          }
                          if ($51_1 >>> 0 <= 6) {
                           break block74
                          }
                          break block81;
                         }
                         if ($31_1 >>> 0 < 7) {
                          break block74
                         }
                         if (!($48_1 & 1)) {
                          break block81
                         }
                         break block74;
                        }
                        $3_1 = $57($5_1 + 232 | 0);
                        if ($52_1 >>> 0 <= ($31_1 + 8 & 65535) >>> 0) {
                         break block74
                        }
                        if ($31_1 >>> 0 <= ($3_1 & 65535) >>> 0) {
                         break block74
                        }
                       }
                       if (!($10_1 < Math_fround(HEAPF32[$5_1 + 408 >> 2] + Math_fround(26.0)))) {
                        break block74
                       }
                       if (($34_1 | 0) == HEAP32[$5_1 + 360 >> 2]) {
                        break block74
                       }
                       HEAP32[$5_1 + 360 >> 2] = $34_1;
                       if ($25_1 >>> 0 > 8) {
                        break block82
                       }
                       if ($24_1 >>> 0 >= HEAPU32[($25_1 << 2) + 1050744 >> 2]) {
                        break block74
                       }
                       $149($26_1, $5_1 + 344 | 0, 36);
                       if (HEAP32[$5_1 + 144 >> 2] > 99) {
                        if ($12_1 >>> 0 < Math_imul($25_1, 6) + 40 >>> 0) {
                         break block83
                        }
                       }
                       $8_1 = $12_1 >>> 0 < 60 ? 32 : 16;
                       break block49;
                      }
                      block86 : {
                       block85 : {
                        block84 : {
                         if ($35_1 >>> 0 > 1) {
                          break block84
                         }
                         if (!($10_1 > Math_fround(70.0))) {
                          break block84
                         }
                         if ($14_1 & 65535) {
                          break block85
                         }
                        }
                        if ($35_1 >>> 0 >= 2) {
                         break block86
                        }
                        $13_1 = $5_1 + 344 | 0;
                        $19_1 = $5_1 + 232 | 0;
                        $12_1 = global$0 - 128 | 0;
                        global$0 = $12_1;
                        $3_1 = $5_1 + 120 | 0;
                        $8_1 = HEAPU8[$3_1 + 98 | 0];
                        $11($12_1 + 8 | 0, $8_1);
                        $31_1 = HEAP32[$12_1 + 16 >> 2];
                        $14_1 = $12_1 + 24 | 0;
                        $11($14_1, $8_1);
                        $37_1 = HEAP32[$12_1 + 36 >> 2];
                        $21_1 = HEAPU8[$3_1 + 100 | 0];
                        $11($12_1 + 76 | 0, $21_1);
                        $42_1 = HEAP32[$12_1 + 80 >> 2];
                        $27_1 = HEAP32[$12_1 + 76 >> 2];
                        $12($14_1, $8_1);
                        block90 : {
                         block87 : {
                          if ($25_1 >>> 0 < 9) {
                           HEAP32[$13_1 + 4 >> 2] = 0;
                           $8_1 = HEAP32[$4_1 + 416 >> 2];
                           $8_1 = $8_1 << 13 ^ $8_1;
                           $8_1 = $8_1 >>> 17 ^ $8_1;
                           $8_1 = $8_1 << 5 ^ $8_1;
                           $14_1 = $8_1 << 13 ^ $8_1;
                           $14_1 = $14_1 >>> 17 ^ $14_1;
                           $23_1 = $14_1 << 5 ^ $14_1;
                           HEAP32[$4_1 + 416 >> 2] = $23_1;
                           $14_1 = ($23_1 >>> 8 >>> 0) % 100 | 0;
                           $24_1 = HEAP32[($25_1 << 2) + 1050812 >> 2];
                           HEAP16[$13_1 + 28 >> 1] = ($14_1 >>> 0) % (($24_1 >>> 0 <= 1 ? 1 : $24_1) >>> 0) + ($24_1 >>> 1);
                           $8_1 = ($8_1 >>> 8 >>> 0) % 100 | 0;
                           $34_1 = $25_1 << 3;
                           $24_1 = HEAPU8[$3_1 + 73 | 0];
                           $35_1 = HEAPU16[$3_1 + 66 >> 1];
                           if (HEAP32[$3_1 + 28 >> 2] < 1e3) {
                            break block87
                           }
                           if ($24_1 >>> 0 >= 3) {
                            break block87
                           }
                           if (!($10_1 > Math_fround(160.0))) {
                            block88 : {
                             block89 : {
                              $41_1 = HEAPU8[$19_1 + 97 | 0];
                              switch ($41_1 - 21 | 0) {
                              case 1:
                               break block87;
                              case 0:
                              case 2:
                               break block88;
                              default:
                               break block89;
                              };
                             }
                             if ($41_1 - 11 >>> 0 >= 2) {
                              break block87
                             }
                            }
                           }
                           if ($14_1 >>> 0 >= $34_1 + 16 >>> 0) {
                            break block87
                           }
                           $0_1 = $23_1 ^ $23_1 << 13;
                           $0_1 = $0_1 >>> 17 ^ $0_1;
                           $0_1 = $0_1 << 5 ^ $0_1;
                           HEAP32[$4_1 + 416 >> 2] = $0_1;
                           $0_1 = (HEAPU8[$3_1 + 101 | 0] ^ ($0_1 >>> 8 >>> 0) % 100 >>> 0 < ($24_1 ? ($25_1 << 2) + 50 | 0 : 50) >>> 0) & 1 ? 1024 : 512;
                           break block90;
                          }
                          $125($25_1, 9, 1050848);
                          wasm2js_trap();
                         }
                         block91 : {
                          if (HEAP32[$3_1 + 24 >> 2] <= 99) {
                           break block91
                          }
                          block92 : {
                           block93 : {
                            $23_1 = HEAPU8[$19_1 + 97 | 0];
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
                          if ($8_1 >>> 0 >= Math_imul($25_1, 3) + 10 >>> 0) {
                           break block91
                          }
                          block97 : {
                           block96 : {
                            if (!(HEAP8[$3_1 + 103 | 0] & 1 ? $24_1 : 0)) {
                             $23_1 = HEAPU8[$3_1 + 101 | 0];
                             block95 : {
                              if (!$23_1) {
                               $12($12_1 + 76 | 0, HEAPU8[$3_1 + 99 | 0]);
                               if ($10_1 < Math_fround(150.0)) {
                                break block95
                               }
                               if (HEAP8[$12_1 + 125 | 0] & 1) {
                                break block95
                               }
                               if ($24_1 >>> 0 <= 1) {
                                break block91
                               }
                               break block96;
                              }
                              $13($12_1 + 76 | 0, HEAPU8[$3_1 + 99 | 0]);
                              if (HEAPU16[$12_1 + 76 >> 1] != 1) {
                               break block95
                              }
                              if (!($10_1 >= Math_fround(60.0))) {
                               break block91
                              }
                              if (!($10_1 < Math_fround(330.0))) {
                               break block91
                              }
                             }
                             if ($24_1 >>> 0 > 1) {
                              break block96
                             }
                             $0_1 = 256;
                             break block90;
                            }
                            $0_1 = ($14_1 >>> 0) % 5 >>> 0 < 2;
                            break block97;
                           }
                           $0_1 = $23_1 ^ 1;
                          }
                          $0_1 = $0_1 ? 264 : 256;
                          break block90;
                         }
                         $24_1 = $34_1 + 30 | 0;
                         block100 : {
                          block99 : {
                           block98 : {
                            $23_1 = HEAPU8[$3_1 + 101 | 0];
                            if (!$23_1) {
                             if (!$35_1) {
                              break block98
                             }
                             break block99;
                            }
                            if ($35_1) {
                             break block99
                            }
                            if ($14_1 >>> 0 >= Math_imul($24_1, 3) >>> 2 >>> 0) {
                             break block98
                            }
                            $9($12_1, $3_1, $10_1, $8_1);
                            if (HEAP32[$12_1 >> 2] != 1) {
                             break block98
                            }
                            $0_1 = HEAP32[$12_1 + 4 >> 2];
                            break block90;
                           }
                           $3_1 = $23_1 ^ 1;
                           break block100;
                          }
                          $3_1 = 0;
                         }
                         block127 : {
                          block104 : {
                           block101 : {
                            block105 : {
                             block103 : {
                              block112 : {
                               block108 : {
                                block110 : {
                                 block111 : {
                                  block113 : {
                                   block114 : {
                                    block115 : {
                                     block116 : {
                                      block117 : {
                                       block118 : {
                                        block119 : {
                                         block120 : {
                                          block122 : {
                                           block123 : {
                                            block124 : {
                                             block125 : {
                                              block121 : {
                                               block109 : {
                                                block107 : {
                                                 block106 : {
                                                  block102 : {
                                                   if (!($10_1 > Math_fround(250.0))) {
                                                    if (!($10_1 > Math_fround(HEAPF32[$12_1 + 52 >> 2] + Math_fround(14.0)))) {
                                                     $21_1 = 1;
                                                     if (HEAPU8[$19_1 + 48 | 0] & 8) {
                                                      $21_1 = !(HEAPF32[$19_1 + 4 >> 2] >= Math_fround(295.5)) | !(HEAPF32[$19_1 + 12 >> 2] >= Math_fround(0.0))
                                                     }
                                                     if (!($10_1 < Math_fround(62.0))) {
                                                      break block101
                                                     }
                                                     if ($8_1 >>> 0 >= $37_1 + (HEAPU8[$19_1 + 97 | 0] == 2 ? 12 : 0) >>> 0) {
                                                      break block101
                                                     }
                                                     $0_1 = ($14_1 >>> 0 < 65 ? $0_1 : $6_1) | 32;
                                                     break block90;
                                                    }
                                                    if ($8_1 >>> 0 >= $27_1 >>> 0) {
                                                     if ($8_1 >>> 0 < $27_1 + $31_1 >>> 0) {
                                                      break block102
                                                     }
                                                     if (!$3_1) {
                                                      break block103
                                                     }
                                                     $12($12_1 + 76 | 0, $21_1);
                                                     if (HEAPU8[$12_1 + 124 | 0] != 1) {
                                                      break block103
                                                     }
                                                     if ($14_1 >>> 0 < 60) {
                                                      break block104
                                                     }
                                                     break block105;
                                                    }
                                                    if ($3_1 & $14_1 >>> 0 < (($24_1 & 255) >>> 0) / 3 >>> 0) {
                                                     break block106
                                                    }
                                                    if ($14_1 >>> 0 <= 82) {
                                                     HEAP32[$13_1 + 4 >> 2] = $0_1;
                                                     HEAP16[$13_1 + 28 >> 1] = 0;
                                                     HEAP16[$13_1 + 30 >> 1] = (($14_1 >>> 0) % 14 | 0) + 8;
                                                     break block90;
                                                    }
                                                    $0_1 = $0_1 | 128;
                                                    break block90;
                                                   }
                                                   if ($3_1 & $8_1 >>> 0 < $42_1 >>> 0) {
                                                    break block107
                                                   }
                                                   if ($3_1 & $8_1 >>> 0 < 26 & ($21_1 & 30) == 10) {
                                                    break block108
                                                   }
                                                   if ($14_1 >>> 0 < 18) {
                                                    break block109
                                                   }
                                                   if ($14_1 >>> 0 >= ($31_1 >>> 1 | 0) + 18 >>> 0) {
                                                    HEAP32[$13_1 + 4 >> 2] = $0_1;
                                                    HEAP16[$13_1 + 28 >> 1] = 0;
                                                    HEAP16[$13_1 + 30 >> 1] = (($8_1 >>> 0) % 20 | 0) + 14;
                                                    break block90;
                                                   }
                                                   HEAP8[$13_1 + 35 | 0] = 1;
                                                   $0_1 = $0_1 | 4;
                                                   break block90;
                                                  }
                                                  HEAP8[$13_1 + 35 | 0] = 1;
                                                  $0_1 = $0_1 | 4;
                                                  break block90;
                                                 }
                                                 switch ($21_1 - 1 | 0) {
                                                 case 0:
                                                  break block110;
                                                 case 1:
                                                  break block111;
                                                 case 4:
                                                  break block113;
                                                 case 5:
                                                  break block114;
                                                 case 6:
                                                  break block115;
                                                 case 7:
                                                  break block116;
                                                 case 8:
                                                  break block117;
                                                 case 9:
                                                  break block118;
                                                 case 10:
                                                  break block119;
                                                 case 11:
                                                  break block120;
                                                 case 12:
                                                  break block121;
                                                 case 13:
                                                  break block122;
                                                 case 14:
                                                  break block123;
                                                 case 15:
                                                  break block124;
                                                 case 16:
                                                  break block125;
                                                 default:
                                                  break block112;
                                                 };
                                                }
                                                $0_1 = ($21_1 | 0) != 4 ? 64 : $14_1 >>> 0 < 40 ? 72 : 64;
                                                break block90;
                                               }
                                               $0_1 = $0_1 | 128;
                                               break block90;
                                              }
                                              if (!($10_1 < Math_fround(125.0))) {
                                               break block90
                                              }
                                              $0_1 = $8_1 & 1 ? 72 : 64;
                                              break block90;
                                             }
                                             if (!($8_1 & 1)) {
                                              break block108
                                             }
                                             break block112;
                                            }
                                            if (!($8_1 & 1)) {
                                             break block108
                                            }
                                            break block112;
                                           }
                                           if (!($8_1 & 1)) {
                                            break block108
                                           }
                                           break block112;
                                          }
                                          if (!($8_1 & 1)) {
                                           break block108
                                          }
                                          break block112;
                                         }
                                         if (!($8_1 & 1)) {
                                          break block108
                                         }
                                         break block112;
                                        }
                                        if (!($8_1 & 1)) {
                                         break block108
                                        }
                                        break block112;
                                       }
                                       if (!($8_1 & 1)) {
                                        break block108
                                       }
                                       break block112;
                                      }
                                      if (!($8_1 & 1)) {
                                       break block108
                                      }
                                      break block112;
                                     }
                                     if ($10_1 < Math_fround(112.0)) {
                                      break block108
                                     }
                                     break block112;
                                    }
                                    if (!($8_1 & 1)) {
                                     break block108
                                    }
                                    break block112;
                                   }
                                   if (!($10_1 < Math_fround(150.0))) {
                                    break block112
                                   }
                                   if (!(($8_1 >>> 0) % 3 | 0)) {
                                    break block108
                                   }
                                   break block112;
                                  }
                                  if (!($8_1 & 1)) {
                                   break block108
                                  }
                                  break block112;
                                 }
                                 if (!($8_1 & 1)) {
                                  break block108
                                 }
                                 break block112;
                                }
                                if ($8_1 & 1) {
                                 break block112
                                }
                               }
                               $0_1 = 72;
                               break block90;
                              }
                              $12($12_1 + 76 | 0, $21_1);
                              $0_1 = $10_1 > Math_fround(175.0) ? (HEAPU8[$12_1 + 124 | 0] ? 64 : $0_1) : 64;
                              break block90;
                             }
                             if ($14_1 >>> 0 >= 30) {
                              break block105
                             }
                             HEAP32[$13_1 + 4 >> 2] = $6_1;
                             HEAP16[$13_1 + 28 >> 1] = 0;
                             HEAP16[$13_1 + 30 >> 1] = (($8_1 >>> 0) % 12 | 0) + 8;
                             $0_1 = $6_1;
                             break block90;
                            }
                            HEAP32[$13_1 + 28 >> 2] = 655360;
                            $0_1 = $6_1 | 8;
                            HEAP32[$13_1 + 4 >> 2] = $0_1;
                            break block90;
                           }
                           if ($14_1 >>> 0 < 34) {
                            $0_1 = 16;
                            break block90;
                           }
                           if ($14_1 >>> 0 < 46) {
                            $0_1 = 24;
                            break block90;
                           }
                           if ($14_1 >>> 0 < 61) {
                            $0_1 = 32;
                            break block90;
                           }
                           block126 : {
                            if ($14_1 >>> 0 > 68) {
                             break block126
                            }
                            if (!($25_1 >>> 0 < 3 | $21_1)) {
                             break block126
                            }
                            $0_1 = 40;
                            break block90;
                           }
                           if ($14_1 >>> 0 <= 75) {
                            HEAP8[$13_1 + 35 | 0] = 1;
                            $0_1 = $0_1 | 4;
                            break block90;
                           }
                           if (!($3_1 & $14_1 >>> 0 < 82)) {
                            break block127
                           }
                          }
                          $0_1 = 64;
                          break block90;
                         }
                         if ($14_1 >>> 0 <= 86) {
                          $0_1 = $6_1 | 128;
                          break block90;
                         }
                         HEAP16[$13_1 + 28 >> 1] = 0;
                         HEAP16[$13_1 + 30 >> 1] = (($8_1 >>> 0) % 12 | 0) + 10;
                         $0_1 = $8_1 >>> 0 < 50 ? $6_1 : $6_1 | 8;
                         HEAP32[$13_1 + 4 >> 2] = $0_1;
                        }
                        global$0 = $12_1 + 128 | 0;
                        $8_1 = $0_1;
                        $149($26_1, $13_1, 36);
                        break block49;
                       }
                       $8_1 = HEAP32[$5_1 + 348 >> 2];
                       $149($26_1, $5_1 + 344 | 0, 36);
                       break block49;
                      }
                      $3_1 = HEAP32[$5_1 + 348 >> 2];
                      $149($26_1, $5_1 + 344 | 0, 36);
                      $8_1 = $10_1 > Math_fround(300.0) ? $0_1 : $3_1 & 11;
                      break block49;
                     }
                     $0_1 = HEAPU8[$5_1 + 193 | 0];
                     if (HEAP8[$5_1 + 223 | 0] & 1 ? $0_1 : 0) {
                      break block128
                     }
                     $8_1 = 256;
                     if ($0_1 >>> 0 <= 1) {
                      break block49
                     }
                     $0_1 = HEAPU8[$5_1 + 221 | 0] ^ 1;
                     break block129;
                    }
                    $125($25_1, 9, 1050780);
                    wasm2js_trap();
                   }
                   $0_1 = ($24_1 >>> 0) % 5 >>> 0 < 2;
                  }
                  $8_1 = $0_1 & 1 ? 264 : 256;
                  break block49;
                 }
                 $149($26_1, $5_1 + 344 | 0, 36);
                }
                $3_1 = $10($4_1, $2_1);
                $10_1 = Math_fround(Math_abs(Math_fround(HEAPF32[$15_1 >> 2] - HEAPF32[$17_1 >> 2])));
                block130 : {
                 block134 : {
                  block136 : {
                   block135 : {
                    block133 : {
                     block132 : {
                      block131 : {
                       $0_1 = $49_1 + Math_imul($2_1, 28) | 0;
                       if (HEAPU8[$0_1 + 24 | 0] != 2) {
                        $13_1 = 0;
                        if (!$48($4_1, $2_1)) {
                         break block130
                        }
                        if (HEAPU8[$17_1 + 97 | 0] > 3) {
                         break block130
                        }
                        if (!(HEAPF32[$17_1 + 4 >> 2] >= Math_fround(295.5))) {
                         break block130
                        }
                        if (!(HEAPF32[$17_1 + 12 >> 2] >= Math_fround(0.0))) {
                         break block130
                        }
                        $0_1 = HEAPU8[$15_1 + 97 | 0];
                        if (1 << $0_1 & 2114946944 ? $0_1 >>> 0 <= 30 : 0) {
                         break block131
                        }
                        if (!($10_1 < Math_fround(90.0))) {
                         break block132
                        }
                        break block130;
                       }
                       $6_1 = HEAPU16[$0_1 + 18 >> 1];
                       if (HEAPU16[$0_1 + 16 >> 1] > 129) {
                        break block133
                       }
                       $12_1 = !$6_1;
                       $0_1 = 1;
                       break block134;
                      }
                      if ($10_1 < Math_fround(160.0)) {
                       break block130
                      }
                     }
                     if ((HEAPU8[($49_1 + Math_imul($50_1, 28) | 0) + 24 | 0] & 6) == 2) {
                      break block135
                     }
                     $0_1 = 1;
                     if (HEAP32[$17_1 + 24 >> 2] > 80) {
                      break block136
                     }
                     $0_1 = (($3_1 >>> 0) / 3 | 0) + 1 | 0;
                     break block136;
                    }
                    $6_1 = !$6_1;
                    $12_1 = $6_1;
                    $0_1 = (Math_imul(HEAP32[$0_1 >> 2], 100) | 0) < (Math_imul(HEAP32[$0_1 + 4 >> 2], 30) | 0);
                    if ($0_1) {
                     break block134
                    }
                    if ($6_1) {
                     break block134
                    }
                    $13_1 = 0;
                    break block130;
                   }
                   $0_1 = $3_1 + 5 | 0;
                  }
                  $3_1 = HEAP32[$4_1 + 416 >> 2];
                  $3_1 = $3_1 << 13 ^ $3_1;
                  $3_1 = $3_1 >>> 17 ^ $3_1;
                  $3_1 = $3_1 << 5 ^ $3_1;
                  HEAP32[$4_1 + 416 >> 2] = $3_1;
                  $13_1 = $0_1 >>> 0 > ($3_1 >>> 8 >>> 0) % 100 >>> 0 ? 2048 : 0;
                  break block130;
                 }
                 $13_1 = 0;
                 if (HEAPU16[$15_1 + 60 >> 1]) {
                  break block130
                 }
                 $6_1 = HEAPU8[$15_1 + 97 | 0];
                 block137 : {
                  if ($6_1 >>> 0 > 22) {
                   break block137
                  }
                  if (1 << $6_1 & 6316032) {
                   break block130
                  }
                  if (($6_1 | 0) != 12) {
                   break block137
                  }
                  if (HEAPU8[$15_1 + 110 | 0]) {
                   break block130
                  }
                  if (HEAPU8[$15_1 + 76 | 0] > 3) {
                   break block130
                  }
                 }
                 $14_1 = HEAPU8[$17_1 + 97 | 0];
                 if ($14_1 - 11 >>> 0 < 2) {
                  break block130
                 }
                 block138 : {
                  switch ($14_1 - 21 | 0) {
                  case 0:
                  case 2:
                   break block130;
                  default:
                   break block138;
                  };
                 }
                 block144 : {
                  block146 : {
                   block145 : {
                    block147 : {
                     block139 : {
                      block142 : {
                       block141 : {
                        block140 : {
                         block143 : {
                          $13_1 = HEAPU8[$17_1 + 100 | 0];
                          switch ((((HEAPU8[$13_1 + 1055054 | 0] << 8 | HEAPU8[$13_1 + 1055036 | 0] << 16 | HEAPU8[$13_1 + 1055072 | 0]) & 16580352) >>> 8 | 0) - 1 | 0) {
                          case 0:
                           break block139;
                          case 1:
                           break block140;
                          case 2:
                           break block141;
                          case 3:
                           break block142;
                          default:
                           break block143;
                          };
                         }
                         $14_1 = $10_1 < Math_fround(300.0);
                         break block144;
                        }
                        $14_1 = 0;
                        if (!($10_1 < Math_fround(260.0))) {
                         break block144
                        }
                        switch ($6_1 - 2 | 0) {
                        case 0:
                         break block144;
                        case 1:
                        case 2:
                         break block145;
                        case 3:
                         break block146;
                        default:
                         break block147;
                        };
                       }
                       $14_1 = $10_1 < Math_fround(285.0);
                       break block144;
                      }
                      $14_1 = $10_1 < Math_fround(370.0) & $10_1 >= Math_fround(90.0);
                      break block144;
                     }
                     $14_1 = 0;
                     if (!($10_1 < Math_fround(270.0))) {
                      break block144
                     }
                     $14_1 = HEAPF32[$15_1 + 4 >> 2] >= Math_fround(295.5) & HEAPF32[$15_1 + 12 >> 2] >= Math_fround(0.0);
                     break block144;
                    }
                    if ($6_1 - 15 >>> 0 < 2) {
                     break block144
                    }
                   }
                   $14_1 = 1;
                   break block144;
                  }
                  $14_1 = HEAPU8[$15_1 + 111 | 0] ^ 1;
                 }
                 $6_1 = HEAP32[$4_1 + 416 >> 2];
                 $6_1 = $6_1 << 13 ^ $6_1;
                 $6_1 = $6_1 >>> 17 ^ $6_1;
                 $6_1 = $6_1 << 5 ^ $6_1;
                 HEAP32[$4_1 + 416 >> 2] = $6_1;
                 $13_1 = $0_1;
                 $0_1 = ($6_1 >>> 8 >>> 0) % 100 | 0;
                 if ($13_1 & $0_1 >>> 0 < $3_1 + 4 >>> 0) {
                  $13_1 = 2056;
                  break block130;
                 }
                 $13_1 = $12_1 ? ($14_1 & 1 ? ($0_1 >>> 0 < $3_1 + 2 >>> 0 ? 2048 : 0) : 0) : 0;
                }
                $0_1 = ($8_1 | $13_1) & (HEAP32[$26_1 >> 2] ^ -1 | -4081);
                HEAP32[$26_1 >> 2] = $0_1;
               }
               $15($4_1, $2_1, $0_1);
              }
              HEAP32[$9_1 >> 2] = $0_1;
              $2_1 = 1;
              $3_1 = $28_1;
              $28_1 = 0;
              $0_1 = $1_1;
              $9_1 = $7_1;
              if ($3_1) {
               continue
              }
              break;
             };
             $9_1 = HEAP32[$5_1 + 16 >> 2];
             $46($4_1, 0, $9_1);
             $6_1 = HEAP32[$5_1 + 20 >> 2];
             $46($4_1, 1, $6_1);
             $8_1 = 0;
             $2_1 = $4_1 + 120 | 0;
             $0_1 = 1;
             while (1) {
              $1_1 = $2_1 + Math_imul($8_1, 112) | 0;
              block148 : {
               if (HEAPU8[$1_1 + 97 | 0] != 21) {
                break block148
               }
               if (HEAPU8[($2_1 + Math_imul(!$8_1, 112) | 0) + 97 | 0] == 20) {
                break block148
               }
               HEAP16[$1_1 + 106 >> 1] = 0;
               HEAP8[$1_1 + 74 | 0] = 0;
               HEAP16[$1_1 + 54 >> 1] = 0;
               HEAP16[$1_1 + 56 >> 1] = 0;
               HEAP8[$1_1 + 97 | 0] = 0;
               HEAP8[$1_1 + 77 | 0] = 0;
               HEAP32[$1_1 + 36 >> 2] = HEAP32[$1_1 + 36 >> 2] + 1;
              }
              $8_1 = 1;
              $1_1 = $0_1;
              $0_1 = 0;
              if ($1_1) {
               continue
              }
              break;
             };
             $2_1 = global$0 - 32 | 0;
             global$0 = $2_1;
             $10_1 = Math_fround(HEAPF32[$4_1 + 232 >> 2] - HEAPF32[$4_1 + 120 >> 2]);
             if (!(Math_fround(Math_abs($10_1)) <= Math_fround(4.0))) {
              $3_1 = $4_1 + 120 | 0;
              HEAP32[$2_1 + 16 >> 2] = 0;
              HEAP32[$2_1 + 24 >> 2] = 1;
              $1_1 = $10_1 >= Math_fround(0.0);
              HEAP8[$2_1 + 28 | 0] = $1_1 ? -1 : 1;
              HEAP8[$2_1 + 20 | 0] = $1_1 ? 1 : -1;
              $8_1 = $2_1 + 16 | 0;
              while (1) {
               block149 : {
                $1_1 = $0_1;
                $7_1 = $8_1 + ($0_1 << 3) | 0;
                $0_1 = HEAP32[$7_1 >> 2];
                if ($0_1 >>> 0 < 2) {
                 $0_1 = $3_1 + Math_imul($0_1, 112) | 0;
                 if (!(HEAPF32[$0_1 + 4 >> 2] >= Math_fround(295.5))) {
                  break block149
                 }
                 if (!(HEAPF32[$0_1 + 12 >> 2] >= Math_fround(0.0))) {
                  break block149
                 }
                 $13_1 = HEAPU8[$0_1 + 97 | 0];
                 if ($13_1 >>> 0 > 22) {
                  break block149
                 }
                 if (!(1 << $13_1 & 4194351)) {
                  break block149
                 }
                 HEAP8[$0_1 + 72 | 0] = HEAPU8[$7_1 + 4 | 0];
                 break block149;
                }
                $125($0_1, 2, 1051400);
                wasm2js_trap();
               }
               $0_1 = 1;
               if (!($1_1 & 1)) {
                continue
               }
               break;
              };
             }
             global$0 = $2_1 + 32 | 0;
             $54($4_1, 0);
             $54($4_1, 1);
             $50($4_1);
             $0_1 = HEAPU8[$4_1 + 217 | 0];
             block150 : {
              if (($0_1 | 0) == 21) {
               break block150
              }
              $2_1 = $4_1 + 120 | 0;
              if ($31($2_1)) {
               break block150
              }
              if ($29($2_1)) {
               break block150
              }
              if (HEAP8[$4_1 + 230 | 0] & 1 & ($0_1 | 0) == 12) {
               break block150
              }
              $1_1 = HEAPU8[$4_1 + 329 | 0];
              if (($1_1 | 0) == 21) {
               break block150
              }
              $0_1 = $4_1 + 232 | 0;
              if ($31($0_1)) {
               break block150
              }
              if ($29($0_1)) {
               break block150
              }
              if (HEAP8[$4_1 + 342 | 0] & 1 & ($1_1 | 0) == 12) {
               break block150
              }
              if (Math_fround(Math_abs(Math_fround(HEAPF32[$4_1 + 124 >> 2] - HEAPF32[$4_1 + 236 >> 2]))) >= Math_fround(54.0)) {
               break block150
              }
              $10_1 = HEAPF32[$0_1 >> 2];
              $20_1 = HEAPF32[$2_1 >> 2];
              $16_1 = Math_fround($10_1 - $20_1);
              $22_1 = Math_fround(Math_abs($16_1));
              if ($22_1 >= Math_fround(44.0)) {
               break block150
              }
              $29_1 = $10_1;
              $22_1 = Math_fround(Math_fround(Math_fround(44.0) - $22_1) * Math_fround(.5));
              if ($16_1 > Math_fround(0.0)) {
               $10_1 = Math_fround(1.0)
              } else {
               $10_1 = $16_1 == Math_fround(0.0) ? (HEAP8[$4_1 + 192 | 0] > 0 ? Math_fround(1.0) : Math_fround(-1.0)) : Math_fround(-1.0)
              }
              $10_1 = Math_fround($22_1 * $10_1);
              HEAPF32[$0_1 >> 2] = $29_1 + $10_1;
              HEAPF32[$2_1 >> 2] = $20_1 - $10_1;
              $3_1 = 0;
              $0_1 = 1;
              while (1) {
               $1_1 = $2_1 + Math_imul($3_1, 112) | 0;
               $10_1 = HEAPF32[$1_1 >> 2];
               $16_1 = $10_1 < Math_fround(44.0) ? Math_fround(44.0) : $10_1;
               $16_1 = $16_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $16_1;
               if ($10_1 != $16_1) {
                HEAPF32[$1_1 >> 2] = $16_1;
                $1_1 = $2_1 + Math_imul(!$3_1, 112) | 0;
                $10_1 = Math_fround(Math_fround($16_1 + HEAPF32[$1_1 >> 2]) - $10_1);
                $10_1 = $10_1 < Math_fround(44.0) ? Math_fround(44.0) : $10_1;
                HEAPF32[$1_1 >> 2] = $10_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $10_1;
               }
               $3_1 = 1;
               $1_1 = $0_1;
               $0_1 = 0;
               if ($1_1) {
                continue
               }
               break;
              };
             }
             $0_1 = $5_1 + 28 | 0;
             $51($0_1, $4_1, 0);
             $51($5_1 + 72 | 0, $4_1, 1);
             if (HEAPU8[$5_1 + 68 | 0] != 2) {
              HEAP32[$5_1 + 236 >> 2] = -1;
              $55($4_1, 0, 1, $0_1, $6_1, $5_1 + 232 | 0);
             }
             if (HEAPU8[$5_1 + 112 | 0] != 2) {
              HEAP32[$5_1 + 236 >> 2] = -1;
              $55($4_1, 1, 0, $5_1 + 72 | 0, $9_1, $5_1 + 232 | 0);
             }
             $0_1 = 0;
             $1_1 = 0;
             $19_1 = global$0 - 96 | 0;
             global$0 = $19_1;
             block177 : {
              block166 : {
               block168 : {
                block171 : {
                 $14_1 = HEAP32[$4_1 + 8 >> 2];
                 block151 : {
                  if (!$14_1) {
                   break block151
                  }
                  $15_1 = $4_1 + 120 | 0;
                  while (1) {
                   $8_1 = $0_1;
                   $3_1 = $1_1;
                   $1_1 = $1_1 + 1 | 0;
                   $2_1 = $1_1;
                   $26_1 = HEAP32[$4_1 + 8 >> 2];
                   if ($26_1 >>> 0 > $1_1 >>> 0) {
                    while (1) {
                     block153 : {
                      block165 : {
                       block158 : {
                        block162 : {
                         block157 : {
                          block164 : {
                           block163 : {
                            block160 : {
                             block155 : {
                              block152 : {
                               $9_1 = HEAP32[$4_1 + 8 >> 2];
                               if ($9_1 >>> 0 > $3_1 >>> 0) {
                                if ($2_1 >>> 0 >= $9_1 >>> 0) {
                                 break block152
                                }
                                $6_1 = HEAP32[$4_1 + 4 >> 2];
                                $9_1 = $6_1 + Math_imul($3_1, 40) | 0;
                                $13_1 = HEAPU8[$9_1 + 34 | 0];
                                $6_1 = $6_1 + $8_1 | 0;
                                $12_1 = HEAPU8[$6_1 + 74 | 0];
                                if (($13_1 | 0) == ($12_1 | 0)) {
                                 break block153
                                }
                                $28_1 = HEAPU8[$9_1 + 35 | 0];
                                $17_1 = $28_1 >>> 0 > 47;
                                $7_1 = $28_1 & 31;
                                if (($28_1 & 63) >>> 0 >= 32) {
                                 $7_1 = 2609 >>> $7_1 | 0
                                } else {
                                 $7_1 = ((1 << $7_1) - 1 & 2609) << 32 - $7_1 | 726552735 >>> $7_1
                                }
                                if (!(($17_1 | $7_1) & 1)) {
                                 break block153
                                }
                                $21_1 = $6_1 + 40 | 0;
                                $28_1 = HEAPU8[$21_1 + 35 | 0];
                                $17_1 = $28_1 >>> 0 > 47;
                                $7_1 = $28_1 & 31;
                                if (($28_1 & 63) >>> 0 >= 32) {
                                 $7_1 = 2609 >>> $7_1 | 0
                                } else {
                                 $7_1 = ((1 << $7_1) - 1 & 2609) << 32 - $7_1 | 726552735 >>> $7_1
                                }
                                if (!(($17_1 | $7_1) & 1)) {
                                 break block153
                                }
                                if (!HEAPU16[$9_1 + 28 >> 1]) {
                                 break block153
                                }
                                if (!HEAPU16[$6_1 + 68 >> 1]) {
                                 break block153
                                }
                                $10_1 = HEAPF32[$9_1 >> 2];
                                $16_1 = HEAPF32[$21_1 >> 2];
                                if (!(Math_fround(Math_abs(Math_fround($10_1 - $16_1))) < Math_fround(Math_fround(HEAPF32[$9_1 + 16 >> 2] + HEAPF32[$6_1 + 56 >> 2]) * Math_fround(.5)))) {
                                 break block153
                                }
                                $20_1 = HEAPF32[$9_1 + 4 >> 2];
                                $22_1 = HEAPF32[$6_1 + 44 >> 2];
                                if (!(Math_fround(Math_abs(Math_fround($20_1 - $22_1))) < Math_fround(Math_fround(HEAPF32[$9_1 + 20 >> 2] + HEAPF32[$6_1 + 60 >> 2]) * Math_fround(.5)))) {
                                 break block153
                                }
                                block156 : {
                                 if (!HEAPU8[$9_1 + 38 | 0]) {
                                  $28_1 = 0;
                                  block154 : {
                                   if (HEAPU8[$9_1 + 35 | 0] != 12) {
                                    break block154
                                   }
                                   if ($13_1 >>> 0 > 1) {
                                    break block155
                                   }
                                   $7_1 = $15_1 + Math_imul($13_1, 112) | 0;
                                   if (!HEAPU8[$7_1 + 73 | 0]) {
                                    break block154
                                   }
                                   if (HEAP8[$7_1 + 101 | 0] & 1) {
                                    break block154
                                   }
                                   $28_1 = HEAPU8[$7_1 + 100 | 0] == 8;
                                  }
                                  if (!HEAPU8[$6_1 + 78 | 0]) {
                                   break block156
                                  }
                                  $20_1 = Math_fround(Math_fround($20_1 + $22_1) * Math_fround(.5));
                                  $10_1 = Math_fround(Math_fround($10_1 + $16_1) * Math_fround(.5));
                                  if ($28_1) {
                                   break block157
                                  }
                                  HEAP16[$9_1 + 28 >> 1] = 0;
                                  break block158;
                                 }
                                 $28_1 = 1;
                                 if (HEAPU8[$6_1 + 78 | 0] != 1) {
                                  break block156
                                 }
                                 $20_1 = Math_fround(Math_fround($20_1 + $22_1) * Math_fround(.5));
                                 $10_1 = Math_fround(Math_fround($10_1 + $16_1) * Math_fround(.5));
                                 break block157;
                                }
                                block161 : {
                                 block159 : {
                                  if (HEAPU8[$6_1 + 75 | 0] != 12) {
                                   break block159
                                  }
                                  if ($12_1 >>> 0 > 1) {
                                   break block160
                                  }
                                  $6_1 = $15_1 + Math_imul($12_1, 112) | 0;
                                  if (!HEAPU8[$6_1 + 73 | 0]) {
                                   break block159
                                  }
                                  if (!(HEAP8[$6_1 + 101 | 0] & 1)) {
                                   break block161
                                  }
                                 }
                                 $20_1 = Math_fround(Math_fround($20_1 + $22_1) * Math_fround(.5));
                                 $10_1 = Math_fround(Math_fround($10_1 + $16_1) * Math_fround(.5));
                                 if ($28_1) {
                                  break block162
                                 }
                                 break block157;
                                }
                                $20_1 = Math_fround(Math_fround($20_1 + $22_1) * Math_fround(.5));
                                $10_1 = Math_fround(Math_fround($10_1 + $16_1) * Math_fround(.5));
                                $6_1 = HEAPU8[$6_1 + 100 | 0] == 8;
                                if (($6_1 | 0) == ($28_1 | 0)) {
                                 break block157
                                }
                                if ($6_1) {
                                 break block163
                                }
                                break block164;
                               }
                               $125($3_1, $9_1, 1051488);
                               wasm2js_trap();
                              }
                              $125($2_1, $9_1, 1051504);
                              wasm2js_trap();
                             }
                             $125($13_1, 2, 1050480);
                             wasm2js_trap();
                            }
                            $125($12_1, 2, 1050480);
                            wasm2js_trap();
                           }
                           HEAP16[$9_1 + 28 >> 1] = 0;
                          }
                          if ($28_1) {
                           break block162
                          }
                          break block158;
                         }
                         HEAP16[$9_1 + 28 >> 1] = 0;
                        }
                        $9_1 = HEAP32[$4_1 + 8 >> 2];
                        if ($9_1 >>> 0 <= $2_1 >>> 0) {
                         break block165
                        }
                        HEAP16[(HEAP32[$4_1 + 4 >> 2] + $8_1 | 0) + 68 >> 1] = 0;
                       }
                       $18($4_1, 2, $10_1, $20_1, 14);
                       $17($4_1, 1051376, 5);
                       break block153;
                      }
                      $125($2_1, $9_1, 1051520);
                      wasm2js_trap();
                     }
                     $8_1 = $8_1 + 40 | 0;
                     $2_1 = $2_1 + 1 | 0;
                     if (($26_1 | 0) != ($2_1 | 0)) {
                      continue
                     }
                     break;
                    }
                   }
                   $0_1 = $0_1 + 40 | 0;
                   if (($1_1 | 0) != ($14_1 | 0)) {
                    continue
                   }
                   break;
                  };
                  $12_1 = HEAP32[$4_1 + 8 >> 2];
                  if (!$12_1) {
                   break block151
                  }
                  $1_1 = 0;
                  while (1) {
                   $7_1 = HEAP32[$4_1 + 8 >> 2];
                   if ($7_1 >>> 0 <= $1_1 >>> 0) {
                    break block166
                   }
                   $28_1 = Math_imul($1_1, 40);
                   $0_1 = $28_1 + HEAP32[$4_1 + 4 >> 2] | 0;
                   block167 : {
                    if (HEAPU8[$0_1 + 35 | 0] != 15) {
                     break block167
                    }
                    if (HEAPU16[$0_1 + 32 >> 1]) {
                     break block167
                    }
                    if (!HEAPU16[$0_1 + 28 >> 1]) {
                     break block167
                    }
                    $10_1 = HEAPF32[$0_1 + 16 >> 2];
                    $16_1 = HEAPF32[$0_1 >> 2];
                    $8_1 = 0;
                    $13_1 = HEAPU8[$0_1 + 34 | 0];
                    $2_1 = 0;
                    while (1) {
                     $9_1 = HEAP32[$4_1 + 8 >> 2];
                     if ($9_1 >>> 0 <= $2_1 >>> 0) {
                      break block168
                     }
                     $15_1 = HEAP32[$4_1 + 4 >> 2];
                     $0_1 = $15_1 + $8_1 | 0;
                     $14_1 = $0_1 + 34 | 0;
                     block169 : {
                      if (($13_1 | 0) == HEAPU8[$14_1 | 0]) {
                       break block169
                      }
                      $6_1 = HEAPU8[$0_1 + 35 | 0];
                      $17_1 = $6_1 >>> 0 > 47;
                      $3_1 = $6_1 & 31;
                      if (($6_1 & 63) >>> 0 >= 32) {
                       $3_1 = 2609 >>> $3_1 | 0
                      } else {
                       $3_1 = ((1 << $3_1) - 1 & 2609) << 32 - $3_1 | 726552735 >>> $3_1
                      }
                      if (!(($17_1 | $3_1) & 1)) {
                       break block169
                      }
                      $6_1 = $0_1 + 28 | 0;
                      $3_1 = HEAPU16[$6_1 >> 1];
                      if (!$3_1) {
                       break block169
                      }
                      $20_1 = HEAPF32[$0_1 >> 2];
                      if (Math_fround(Math_abs(Math_fround($20_1 - $16_1))) > Math_fround(Math_fround(Math_fround($10_1 + HEAPF32[$0_1 + 16 >> 2]) * Math_fround(.5)) + Math_fround(4.0))) {
                       break block169
                      }
                      $22_1 = HEAPF32[$0_1 + 4 >> 2];
                      block170 : {
                       if (!HEAPU8[$0_1 + 38 | 0]) {
                        HEAP8[$14_1 | 0] = $13_1;
                        HEAP16[$0_1 + 36 >> 1] = 1;
                        HEAP16[$6_1 >> 1] = $3_1 >>> 0 <= 60 ? 60 : $3_1;
                        $0_1 = $0_1 + 8 | 0;
                        HEAPF32[$0_1 >> 2] = -HEAPF32[$0_1 >> 2];
                        break block170;
                       }
                       if ($1_1 >>> 0 >= $9_1 >>> 0) {
                        break block171
                       }
                       HEAP16[($15_1 + $28_1 | 0) + 28 >> 1] = 0;
                      }
                      $18($4_1, 3, $20_1, $22_1, 14);
                      $17($4_1, 1051376, 5);
                     }
                     $8_1 = $8_1 + 40 | 0;
                     $2_1 = $2_1 + 1 | 0;
                     if (($7_1 | 0) != ($2_1 | 0)) {
                      continue
                     }
                     break;
                    };
                   }
                   $1_1 = $1_1 + 1 | 0;
                   if (($12_1 | 0) != ($1_1 | 0)) {
                    continue
                   }
                   break;
                  };
                 }
                 $23_1 = $4_1 + 120 | 0;
                 $1_1 = 1;
                 $3_1 = 0;
                 while (1) {
                  $2_1 = $23_1 + Math_imul($3_1, 112) | 0;
                  $9_1 = HEAPU8[$2_1 + 97 | 0];
                  $13_1 = $9_1 - 27 & 255;
                  $0_1 = 0;
                  block172 : {
                   if ($13_1 >>> 0 > 1) {
                    break block172
                   }
                   $8_1 = $19_1 + 40 | 0;
                   $32($8_1, HEAPU8[$2_1 + 100 | 0]);
                   $0_1 = 0;
                   if (HEAPU8[$8_1 + (($9_1 | 0) == 28 ? 4 : 0) | 0] != 3) {
                    break block172
                   }
                   $0_1 = (HEAPU16[$2_1 + 54 >> 1] - 11 & 65535) >>> 0 < 10;
                  }
                  $12_1 = HEAP32[$4_1 + 8 >> 2];
                  if ($12_1) {
                   $16_1 = Math_fround(HEAPF32[$2_1 + 4 >> 2] + Math_fround(-46.0));
                   $9_1 = $23_1 + Math_imul($3_1 ^ 1, 112) | 0;
                   $20_1 = Math_fround(HEAPF32[$9_1 + 4 >> 2] + Math_fround(-44.0));
                   $22_1 = HEAPF32[$9_1 >> 2];
                   $40_1 = HEAPF32[$2_1 >> 2];
                   $8_1 = 0;
                   $2_1 = 0;
                   while (1) {
                    block175 : {
                     $9_1 = HEAP32[$4_1 + 8 >> 2];
                     if ($9_1 >>> 0 > $2_1 >>> 0) {
                      block176 : {
                       block174 : {
                        block173 : {
                         $9_1 = HEAP32[$4_1 + 4 >> 2] + $8_1 | 0;
                         if (HEAPU8[$9_1 + 34 | 0] == ($3_1 | 0)) {
                          switch (HEAPU8[$9_1 + 35 | 0] - 31 | 0) {
                          case 0:
                          case 2:
                           break block173;
                          case 1:
                           break block174;
                          default:
                           break block175;
                          }
                         }
                         if ($0_1) {
                          break block176
                         }
                         break block175;
                        }
                        if ($13_1 >>> 0 < 3) {
                         break block175
                        }
                        $9_1 = $9_1 + 28 | 0;
                        HEAP16[$9_1 >> 1] = HEAPU16[$9_1 >> 1] != 0;
                        break block175;
                       }
                       $6_1 = $9_1 + 12 | 0;
                       $10_1 = HEAPF32[$6_1 >> 2];
                       if (!(Math_fround(Math_abs($10_1)) < Math_fround(3.0))) {
                        break block175
                       }
                       if (HEAPU16[$9_1 + 30 >> 1] < 7) {
                        break block175
                       }
                       $7_1 = $9_1 + 8 | 0;
                       $29_1 = HEAPF32[$7_1 >> 2];
                       if (!(Math_fround(Math_fround($22_1 - HEAPF32[$9_1 >> 2]) * $29_1) > Math_fround(0.0))) {
                        break block175
                       }
                       $29_1 = Math_fround($29_1 * Math_fround(1.0119999647140503));
                       $29_1 = $29_1 < Math_fround(-8.0) ? Math_fround(-8.0) : $29_1;
                       HEAPF32[$7_1 >> 2] = $29_1 > Math_fround(8.0) ? Math_fround(8.0) : $29_1;
                       $29_1 = $10_1;
                       $10_1 = Math_fround($20_1 - HEAPF32[$9_1 + 4 >> 2]);
                       $10_1 = Math_fround($29_1 + ($10_1 != $10_1 ? Math_fround(NaN) : Math_fround((wasm2js_scratch_store_i32(2, (wasm2js_scratch_store_f32($10_1), wasm2js_scratch_load_i32(2)) & -2147483648 | 1065353216), wasm2js_scratch_load_f32()) * Math_fround(.1599999964237213))));
                       $10_1 = $10_1 < Math_fround(-1.7999999523162842) ? Math_fround(-1.7999999523162842) : $10_1;
                       HEAPF32[$6_1 >> 2] = $10_1 > Math_fround(1.7999999523162842) ? Math_fround(1.7999999523162842) : $10_1;
                       break block175;
                      }
                      $7_1 = HEAPU8[$9_1 + 35 | 0];
                      $14_1 = $7_1 >>> 0 > 47;
                      $6_1 = $7_1 & 31;
                      if (($7_1 & 63) >>> 0 >= 32) {
                       $6_1 = 2609 >>> $6_1 | 0
                      } else {
                       $6_1 = ((1 << $6_1) - 1 & 2609) << 32 - $6_1 | 726552735 >>> $6_1
                      }
                      if (!(($14_1 | $6_1) & 1)) {
                       break block175
                      }
                      if (HEAPU8[$9_1 + 38 | 0]) {
                       break block175
                      }
                      $6_1 = $9_1 + 28 | 0;
                      if (!HEAPU16[$6_1 >> 1]) {
                       break block175
                      }
                      $10_1 = HEAPF32[$9_1 >> 2];
                      if (!(Math_fround(Math_abs(Math_fround($10_1 - $40_1))) < Math_fround(124.0))) {
                       break block175
                      }
                      $29_1 = HEAPF32[$9_1 + 4 >> 2];
                      if (!(Math_fround(Math_abs(Math_fround($29_1 - $16_1))) < Math_fround(90.0))) {
                       break block175
                      }
                      HEAP16[$6_1 >> 1] = 0;
                      $18($4_1, 2, $10_1, $29_1, 14);
                      $17($4_1, 1051376, 5);
                      break block175;
                     }
                     $125($2_1, $9_1, 1052868);
                     wasm2js_trap();
                    }
                    $8_1 = $8_1 + 40 | 0;
                    $2_1 = $2_1 + 1 | 0;
                    if (($12_1 | 0) != ($2_1 | 0)) {
                     continue
                    }
                    break;
                   };
                  }
                  $3_1 = 1;
                  $0_1 = $1_1 & 1;
                  $1_1 = 0;
                  if ($0_1) {
                   continue
                  }
                  break;
                 };
                 $3_1 = HEAP32[$4_1 + 8 >> 2];
                 if (!$3_1) {
                  break block177
                 }
                 $2_1 = HEAP32[$4_1 + 4 >> 2];
                 while (1) {
                  block181 : {
                   $0_1 = HEAPU8[$2_1 + 34 | 0];
                   if ($0_1 >>> 0 < 2) {
                    $9_1 = $23_1 + Math_imul($0_1, 112) | 0;
                    $1_1 = $23_1 + Math_imul(1 - $0_1 | 0, 112) | 0;
                    $20_1 = HEAPF32[$1_1 + 4 >> 2];
                    $0_1 = 0;
                    block178 : {
                     if (HEAPU16[$1_1 + 60 >> 1]) {
                      break block178
                     }
                     $8_1 = HEAPU8[$1_1 + 97 | 0];
                     block179 : {
                      if ($8_1 >>> 0 > 22) {
                       break block179
                      }
                      if (1 << $8_1 & 6316032) {
                       break block178
                      }
                      if (($8_1 | 0) != 12) {
                       break block179
                      }
                      if (HEAPU8[$1_1 + 110 | 0]) {
                       break block178
                      }
                      if (HEAPU8[$1_1 + 76 | 0] > 3) {
                       break block178
                      }
                     }
                     $0_1 = $20_1 >= Math_fround(295.5) & HEAPF32[$1_1 + 12 >> 2] >= Math_fround(0.0);
                    }
                    $8_1 = HEAPU8[$9_1 + 97 | 0];
                    $16_1 = HEAPF32[$9_1 >> 2];
                    $10_1 = HEAPF32[$1_1 >> 2];
                    block183 : {
                     switch (HEAPU8[$2_1 + 35 | 0] - 39 | 0) {
                     case 5:
                      $22_1 = $10_1;
                      $10_1 = Math_fround(Math_fround(HEAPU16[$2_1 + 30 >> 1]) / Math_fround(30.0));
                      $10_1 = $10_1 != $10_1 ? Math_fround(1.0) : $10_1;
                      HEAPF32[$2_1 >> 2] = $22_1 - Math_fround(HEAPF32[$2_1 + 8 >> 2] * Math_fround(Math_fround(Math_fround(Math_fround(1.0) - ($10_1 < Math_fround(1.0) ? $10_1 : Math_fround(1.0))) * Math_fround(226.0)) + Math_fround(24.0)));
                      break block181;
                     case 0:
                      $10_1 = HEAPF32[$9_1 + 4 >> 2];
                      HEAPF32[$2_1 >> 2] = $16_1;
                      HEAPF32[$2_1 + 4 >> 2] = $10_1 + Math_fround(-44.0);
                      if (!(10491904 >>> $8_1 & 1)) {
                       break block181
                      }
                      $0_1 = $2_1 + 28 | 0;
                      HEAP16[$0_1 >> 1] = HEAPU16[$0_1 >> 1] != 0;
                      break block181;
                     case 3:
                      HEAPF32[$2_1 >> 2] = $16_1;
                      if (($8_1 | 0) != 30) {
                       $9_1 = $2_1 + 28 | 0;
                       HEAP16[$9_1 >> 1] = HEAPU16[$9_1 >> 1] != 0;
                      }
                      if (!$0_1) {
                       break block181
                      }
                      $16_1 = Math_fround($16_1 - $10_1);
                      $20_1 = Math_fround(Math_abs($16_1));
                      if (!($20_1 > Math_fround(58.0))) {
                       break block181
                      }
                      $22_1 = $10_1;
                      $10_1 = Math_fround($20_1 * Math_fround(.11999999731779099));
                      $10_1 = $10_1 < Math_fround(3.0) ? Math_fround(3.0) : $10_1;
                      $10_1 = Math_fround($22_1 + Math_fround((wasm2js_scratch_store_i32(2, (wasm2js_scratch_store_f32($16_1), wasm2js_scratch_load_i32(2)) & -2147483648 | 1065353216), wasm2js_scratch_load_f32()) * ($10_1 > Math_fround(26.0) ? Math_fround(26.0) : $10_1)));
                      $10_1 = $10_1 < Math_fround(44.0) ? Math_fround(44.0) : $10_1;
                      HEAPF32[$1_1 >> 2] = $10_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $10_1;
                      break block181;
                     case 4:
                      break block183;
                     default:
                      break block181;
                     };
                    }
                    if (HEAPU16[$2_1 + 30 >> 1] <= 7) {
                     break block181
                    }
                    $0_1 = $2_1 + 8 | 0;
                    $16_1 = HEAPF32[$0_1 >> 2];
                    $10_1 = Math_fround($10_1 - HEAPF32[$2_1 >> 2]);
                    $20_1 = Math_fround(Math_fround($20_1 + Math_fround(-44.0)) - HEAPF32[$2_1 + 4 >> 2]);
                    $22_1 = Math_fround(Math_sqrt(Math_fround(Math_fround($10_1 * $10_1) + Math_fround($20_1 * $20_1))));
                    $22_1 = $22_1 != $22_1 ? Math_fround(1.0) : $22_1;
                    $22_1 = $22_1 > Math_fround(1.0) ? $22_1 : Math_fround(1.0);
                    HEAPF32[$0_1 >> 2] = $16_1 + Math_fround(Math_fround(Math_fround(Math_fround($10_1 / $22_1) * Math_fround(13.0)) - $16_1) * Math_fround(.30000001192092896));
                    $0_1 = $2_1 + 12 | 0;
                    $10_1 = HEAPF32[$0_1 >> 2];
                    HEAPF32[$0_1 >> 2] = $10_1 + Math_fround(Math_fround(Math_fround(Math_fround($20_1 / $22_1) * Math_fround(13.0)) - $10_1) * Math_fround(.30000001192092896));
                    break block181;
                   }
                   $125($0_1, 2, 1052136);
                   wasm2js_trap();
                  }
                  $2_1 = $2_1 + 40 | 0;
                  $3_1 = $3_1 - 1 | 0;
                  if ($3_1) {
                   continue
                  }
                  break;
                 };
                 break block177;
                }
                $125($1_1, $9_1, 1051360);
                wasm2js_trap();
               }
               $125($2_1, $9_1, 1051344);
               wasm2js_trap();
              }
              $125($1_1, $7_1, 1051328);
              wasm2js_trap();
             }
             $0_1 = 1;
             $3_1 = 0;
             while (1) {
              $1_1 = $23_1 + Math_imul($3_1, 112) | 0;
              block185 : {
               if (HEAPU8[$1_1 + 100 | 0] != 3) {
                break block185
               }
               if (HEAPU8[$1_1 + 97 | 0] != 19) {
                break block185
               }
               if ((HEAPU16[$1_1 + 54 >> 1] - 4 & 65535) >>> 0 > 18) {
                break block185
               }
               $7_1 = HEAP32[$4_1 + 8 >> 2];
               if (!$7_1) {
                break block185
               }
               $10_1 = Math_fround(HEAPF32[$1_1 + 4 >> 2] + Math_fround(-46.0));
               $16_1 = HEAPF32[$1_1 >> 2];
               $8_1 = 0;
               $2_1 = 0;
               while (1) {
                block186 : {
                 $1_1 = HEAP32[$4_1 + 8 >> 2];
                 if ($1_1 >>> 0 > $2_1 >>> 0) {
                  $1_1 = HEAP32[$4_1 + 4 >> 2] + $8_1 | 0;
                  if (HEAPU8[$1_1 + 34 | 0] == ($3_1 | 0)) {
                   break block186
                  }
                  $6_1 = HEAPU8[$1_1 + 35 | 0];
                  $12_1 = $6_1 >>> 0 > 47;
                  $9_1 = $6_1 & 31;
                  if (($6_1 & 63) >>> 0 >= 32) {
                   $9_1 = 2609 >>> $9_1 | 0
                  } else {
                   $9_1 = ((1 << $9_1) - 1 & 2609) << 32 - $9_1 | 726552735 >>> $9_1
                  }
                  if (!(($12_1 | $9_1) & 1)) {
                   break block186
                  }
                  if (HEAPU8[$1_1 + 38 | 0]) {
                   break block186
                  }
                  $9_1 = $1_1 + 28 | 0;
                  if (!HEAPU16[$9_1 >> 1]) {
                   break block186
                  }
                  $20_1 = HEAPF32[$1_1 >> 2];
                  if (!(Math_fround(Math_abs(Math_fround($20_1 - $16_1))) < Math_fround(78.0))) {
                   break block186
                  }
                  $22_1 = HEAPF32[$1_1 + 4 >> 2];
                  if (!(Math_fround(Math_abs(Math_fround($22_1 - $10_1))) < Math_fround(60.0))) {
                   break block186
                  }
                  HEAP16[$9_1 >> 1] = 0;
                  $18($4_1, 2, $20_1, $22_1, 14);
                  $17($4_1, 1051376, 5);
                  break block186;
                 }
                 $125($2_1, $1_1, 1051472);
                 wasm2js_trap();
                }
                $8_1 = $8_1 + 40 | 0;
                $2_1 = $2_1 + 1 | 0;
                if (($7_1 | 0) != ($2_1 | 0)) {
                 continue
                }
                break;
               };
              }
              $3_1 = 1;
              $1_1 = $0_1;
              $0_1 = 0;
              if ($1_1) {
               continue
              }
              break;
             };
             $41_1 = HEAP32[$4_1 + 8 >> 2];
             if ($41_1) {
              $51_1 = $5_1 + 16 | 0;
              $27_1 = $19_1 + 44 | 0;
              $28_1 = 0;
              $8_1 = 0;
              while (1) {
               block187 : {
                block192 : {
                 block194 : {
                  block193 : {
                   block188 : {
                    $0_1 = HEAP32[$4_1 + 8 >> 2];
                    if ($0_1 >>> 0 > $8_1 >>> 0) {
                     $1_1 = HEAP32[$4_1 + 4 >> 2] + $28_1 | 0;
                     $38_1 = $1_1 + 28 | 0;
                     $3_1 = HEAPU16[$38_1 >> 1];
                     if (!$3_1) {
                      break block187
                     }
                     $2_1 = HEAPU8[$1_1 + 34 | 0];
                     if ($2_1 >>> 0 > 1) {
                      break block188
                     }
                     $9_1 = $23_1 + Math_imul($2_1, 112) | 0;
                     $0_1 = 0;
                     $32_1 = $23_1 + Math_imul(1 - $2_1 | 0, 112) | 0;
                     block189 : {
                      if (HEAPU16[$32_1 + 60 >> 1]) {
                       break block189
                      }
                      $2_1 = HEAPU8[$32_1 + 97 | 0];
                      block190 : {
                       if ($2_1 >>> 0 > 22) {
                        break block190
                       }
                       if (1 << $2_1 & 6316032) {
                        break block189
                       }
                       if (($2_1 | 0) != 12) {
                        break block190
                       }
                       if (HEAPU8[$32_1 + 110 | 0]) {
                        break block189
                       }
                       if (HEAPU8[$32_1 + 76 | 0] >= 4) {
                        break block189
                       }
                      }
                      $0_1 = HEAPF32[$32_1 + 4 >> 2] >= Math_fround(295.5) & HEAPF32[$32_1 + 12 >> 2] >= Math_fround(0.0);
                     }
                     $10_1 = HEAPF32[$9_1 >> 2];
                     $40_1 = HEAPF32[$32_1 >> 2];
                     HEAP16[$38_1 >> 1] = $3_1 - 1;
                     $2_1 = $1_1 + 30 | 0;
                     $9_1 = HEAPU16[$2_1 >> 1] + 1 | 0;
                     HEAP16[$2_1 >> 1] = $9_1;
                     $3_1 = $1_1 + 37 | 0;
                     $2_1 = HEAPU8[$3_1 | 0];
                     HEAP8[$3_1 | 0] = $2_1 - (($2_1 | 0) != 0);
                     $7_1 = $1_1 + 32 | 0;
                     $6_1 = HEAPU16[$7_1 >> 1];
                     HEAP16[$7_1 >> 1] = $6_1 - (($6_1 | 0) != 0);
                     $36_1 = HEAPU8[$1_1 + 35 | 0];
                     block191 : {
                      if (($36_1 | 0) != 41 & ($36_1 | 0) != 7) {
                       break block191
                      }
                      $7_1 = $9_1 & 65535;
                      if ($7_1 >>> 0 >= 35) {
                       $3_1 = $1_1 + 8 | 0;
                       $20_1 = HEAPF32[$1_1 >> 2];
                       $16_1 = Math_fround(HEAPF32[$3_1 >> 2] + ($20_1 <= $10_1 ? Math_fround(.699999988079071) : Math_fround(-.699999988079071)));
                       $16_1 = $16_1 < Math_fround(-10.0) ? Math_fround(-10.0) : $16_1;
                       HEAPF32[$3_1 >> 2] = $16_1 > Math_fround(10.0) ? Math_fround(10.0) : $16_1;
                       if (!(Math_fround(Math_abs(Math_fround($20_1 - $10_1))) < Math_fround(16.0))) {
                        break block191
                       }
                       break block192;
                      }
                      $6_1 = $1_1 + 8 | 0;
                      HEAPF32[$6_1 >> 2] = HEAPF32[$6_1 >> 2] * Math_fround(.9549999833106995);
                      if (($7_1 | 0) == 34) {
                       break block193
                      }
                     }
                     $10_1 = HEAPF32[$1_1 + 8 >> 2];
                     block195 : {
                      if (!HEAPU8[$1_1 + 38 | 0]) {
                       if ($2_1 >>> 0 < 2) {
                        break block194
                       }
                       if (($36_1 | 0) == 1) {
                        break block195
                       }
                       break block194;
                      }
                      if ($2_1 >>> 0 < 2) {
                       break block194
                      }
                     }
                     $10_1 = Math_fround($10_1 * Math_fround(.30000001192092896));
                     break block194;
                    }
                    $125($8_1, $0_1, 1051416);
                    wasm2js_trap();
                   }
                   $125($2_1, 2, 1051432);
                   wasm2js_trap();
                  }
                  HEAP8[$3_1 | 0] = 0;
                  HEAP8[$1_1 + 36 | 0] = 1;
                  $10_1 = HEAPF32[$6_1 >> 2];
                 }
                 $20_1 = Math_fround($10_1 + HEAPF32[$1_1 >> 2]);
                 HEAPF32[$1_1 >> 2] = $20_1;
                 $22_1 = HEAPF32[$1_1 + 12 >> 2];
                 $48_1 = $1_1 + 4 | 0;
                 $10_1 = Math_fround($22_1 + HEAPF32[$48_1 >> 2]);
                 block196 : {
                  if ($22_1 != Math_fround(0.0)) {
                   break block196
                  }
                  if (($36_1 | 0) != 19) {
                   break block196
                  }
                  $3_1 = 0;
                  $24_1 = global$0 - 16 | 0;
                  global$0 = $24_1;
                  $16_1 = Math_fround(Math_fround(($9_1 & 65535) >>> 0) * Math_fround(.23999999463558197));
                  $11_1 = +$16_1;
                  block230 : {
                   block232 : {
                    block231 : {
                     $31_1 = (wasm2js_scratch_store_f32($16_1), wasm2js_scratch_load_i32(2));
                     $1_1 = $31_1 & 2147483647;
                     if ($1_1 >>> 0 >= 1061752795) {
                      if ($1_1 >>> 0 >= 1081824210) {
                       if ($1_1 >>> 0 >= 1088565718) {
                        block227 : {
                         block226 : {
                          block229 : {
                           block228 : {
                            if ($1_1 >>> 0 <= 2139095039) {
                             HEAP32[$24_1 + 8 >> 2] = 0;
                             HEAP32[$24_1 + 12 >> 2] = 0;
                             block197 : {
                              if ($1_1 >>> 0 <= 1305022426) {
                               $18_1 = $11_1 * .6366197723675814 + 6755399441055744.0 + -6755399441055744.0;
                               $11_1 = $11_1 + $18_1 * -1.5707963109016418 + $18_1 * -1.5893254773528196e-08;
                               $1_1 = Math_abs($18_1) < 2147483647.0 ? ~~$18_1 : -2147483648;
                               break block197;
                              }
                              $2_1 = $1_1;
                              $1_1 = ($1_1 >>> 23 | 0) - 150 | 0;
                              HEAPF64[$24_1 >> 3] = (wasm2js_scratch_store_i32(2, $2_1 - ($1_1 << 23) | 0), wasm2js_scratch_load_f32());
                              $7_1 = global$0 - 560 | 0;
                              global$0 = $7_1;
                              HEAP32[$7_1 + 152 >> 2] = 0;
                              HEAP32[$7_1 + 156 >> 2] = 0;
                              HEAP32[$7_1 + 144 >> 2] = 0;
                              HEAP32[$7_1 + 148 >> 2] = 0;
                              HEAP32[$7_1 + 136 >> 2] = 0;
                              HEAP32[$7_1 + 140 >> 2] = 0;
                              HEAP32[$7_1 + 128 >> 2] = 0;
                              HEAP32[$7_1 + 132 >> 2] = 0;
                              HEAP32[$7_1 + 120 >> 2] = 0;
                              HEAP32[$7_1 + 124 >> 2] = 0;
                              HEAP32[$7_1 + 112 >> 2] = 0;
                              HEAP32[$7_1 + 116 >> 2] = 0;
                              HEAP32[$7_1 + 104 >> 2] = 0;
                              HEAP32[$7_1 + 108 >> 2] = 0;
                              HEAP32[$7_1 + 96 >> 2] = 0;
                              HEAP32[$7_1 + 100 >> 2] = 0;
                              HEAP32[$7_1 + 88 >> 2] = 0;
                              HEAP32[$7_1 + 92 >> 2] = 0;
                              HEAP32[$7_1 + 80 >> 2] = 0;
                              HEAP32[$7_1 + 84 >> 2] = 0;
                              HEAP32[$7_1 + 72 >> 2] = 0;
                              HEAP32[$7_1 + 76 >> 2] = 0;
                              HEAP32[$7_1 + 64 >> 2] = 0;
                              HEAP32[$7_1 + 68 >> 2] = 0;
                              HEAP32[$7_1 + 56 >> 2] = 0;
                              HEAP32[$7_1 + 60 >> 2] = 0;
                              HEAP32[$7_1 + 48 >> 2] = 0;
                              HEAP32[$7_1 + 52 >> 2] = 0;
                              HEAP32[$7_1 + 40 >> 2] = 0;
                              HEAP32[$7_1 + 44 >> 2] = 0;
                              HEAP32[$7_1 + 32 >> 2] = 0;
                              HEAP32[$7_1 + 36 >> 2] = 0;
                              HEAP32[$7_1 + 24 >> 2] = 0;
                              HEAP32[$7_1 + 28 >> 2] = 0;
                              HEAP32[$7_1 + 16 >> 2] = 0;
                              HEAP32[$7_1 + 20 >> 2] = 0;
                              HEAP32[$7_1 + 8 >> 2] = 0;
                              HEAP32[$7_1 + 12 >> 2] = 0;
                              HEAP32[$7_1 >> 2] = 0;
                              HEAP32[$7_1 + 4 >> 2] = 0;
                              HEAP32[$7_1 + 312 >> 2] = 0;
                              HEAP32[$7_1 + 316 >> 2] = 0;
                              HEAP32[$7_1 + 304 >> 2] = 0;
                              HEAP32[$7_1 + 308 >> 2] = 0;
                              HEAP32[$7_1 + 296 >> 2] = 0;
                              HEAP32[$7_1 + 300 >> 2] = 0;
                              HEAP32[$7_1 + 288 >> 2] = 0;
                              HEAP32[$7_1 + 292 >> 2] = 0;
                              HEAP32[$7_1 + 280 >> 2] = 0;
                              HEAP32[$7_1 + 284 >> 2] = 0;
                              HEAP32[$7_1 + 272 >> 2] = 0;
                              HEAP32[$7_1 + 276 >> 2] = 0;
                              HEAP32[$7_1 + 264 >> 2] = 0;
                              HEAP32[$7_1 + 268 >> 2] = 0;
                              HEAP32[$7_1 + 256 >> 2] = 0;
                              HEAP32[$7_1 + 260 >> 2] = 0;
                              HEAP32[$7_1 + 248 >> 2] = 0;
                              HEAP32[$7_1 + 252 >> 2] = 0;
                              HEAP32[$7_1 + 240 >> 2] = 0;
                              HEAP32[$7_1 + 244 >> 2] = 0;
                              HEAP32[$7_1 + 232 >> 2] = 0;
                              HEAP32[$7_1 + 236 >> 2] = 0;
                              HEAP32[$7_1 + 224 >> 2] = 0;
                              HEAP32[$7_1 + 228 >> 2] = 0;
                              HEAP32[$7_1 + 216 >> 2] = 0;
                              HEAP32[$7_1 + 220 >> 2] = 0;
                              HEAP32[$7_1 + 208 >> 2] = 0;
                              HEAP32[$7_1 + 212 >> 2] = 0;
                              HEAP32[$7_1 + 200 >> 2] = 0;
                              HEAP32[$7_1 + 204 >> 2] = 0;
                              HEAP32[$7_1 + 192 >> 2] = 0;
                              HEAP32[$7_1 + 196 >> 2] = 0;
                              HEAP32[$7_1 + 184 >> 2] = 0;
                              HEAP32[$7_1 + 188 >> 2] = 0;
                              HEAP32[$7_1 + 176 >> 2] = 0;
                              HEAP32[$7_1 + 180 >> 2] = 0;
                              HEAP32[$7_1 + 168 >> 2] = 0;
                              HEAP32[$7_1 + 172 >> 2] = 0;
                              HEAP32[$7_1 + 160 >> 2] = 0;
                              HEAP32[$7_1 + 164 >> 2] = 0;
                              HEAP32[$7_1 + 472 >> 2] = 0;
                              HEAP32[$7_1 + 476 >> 2] = 0;
                              HEAP32[$7_1 + 464 >> 2] = 0;
                              HEAP32[$7_1 + 468 >> 2] = 0;
                              HEAP32[$7_1 + 456 >> 2] = 0;
                              HEAP32[$7_1 + 460 >> 2] = 0;
                              HEAP32[$7_1 + 448 >> 2] = 0;
                              HEAP32[$7_1 + 452 >> 2] = 0;
                              HEAP32[$7_1 + 440 >> 2] = 0;
                              HEAP32[$7_1 + 444 >> 2] = 0;
                              HEAP32[$7_1 + 432 >> 2] = 0;
                              HEAP32[$7_1 + 436 >> 2] = 0;
                              HEAP32[$7_1 + 424 >> 2] = 0;
                              HEAP32[$7_1 + 428 >> 2] = 0;
                              HEAP32[$7_1 + 416 >> 2] = 0;
                              HEAP32[$7_1 + 420 >> 2] = 0;
                              HEAP32[$7_1 + 408 >> 2] = 0;
                              HEAP32[$7_1 + 412 >> 2] = 0;
                              HEAP32[$7_1 + 400 >> 2] = 0;
                              HEAP32[$7_1 + 404 >> 2] = 0;
                              HEAP32[$7_1 + 392 >> 2] = 0;
                              HEAP32[$7_1 + 396 >> 2] = 0;
                              HEAP32[$7_1 + 384 >> 2] = 0;
                              HEAP32[$7_1 + 388 >> 2] = 0;
                              HEAP32[$7_1 + 376 >> 2] = 0;
                              HEAP32[$7_1 + 380 >> 2] = 0;
                              HEAP32[$7_1 + 368 >> 2] = 0;
                              HEAP32[$7_1 + 372 >> 2] = 0;
                              HEAP32[$7_1 + 360 >> 2] = 0;
                              HEAP32[$7_1 + 364 >> 2] = 0;
                              HEAP32[$7_1 + 352 >> 2] = 0;
                              HEAP32[$7_1 + 356 >> 2] = 0;
                              HEAP32[$7_1 + 344 >> 2] = 0;
                              HEAP32[$7_1 + 348 >> 2] = 0;
                              HEAP32[$7_1 + 336 >> 2] = 0;
                              HEAP32[$7_1 + 340 >> 2] = 0;
                              HEAP32[$7_1 + 328 >> 2] = 0;
                              HEAP32[$7_1 + 332 >> 2] = 0;
                              HEAP32[$7_1 + 320 >> 2] = 0;
                              HEAP32[$7_1 + 324 >> 2] = 0;
                              $150($7_1 + 480 | 0, 0, 80);
                              $15_1 = HEAP32[264949];
                              $9_1 = $15_1;
                              $2_1 = ($1_1 - 3 | 0) / 24 | 0;
                              $34_1 = ($2_1 | 0) > 0 ? $2_1 : 0;
                              $2_1 = $34_1;
                              $13_1 = ($2_1 << 2) + 1059812 | 0;
                              while (1) {
                               HEAPF64[$7_1 + ($3_1 << 3) >> 3] = ($2_1 | 0) < 0 ? 0.0 : +HEAP32[$13_1 >> 2];
                               $6_1 = $3_1 >>> 0 < $9_1 >>> 0;
                               if ($6_1) {
                                $13_1 = $13_1 + 4 | 0;
                                $2_1 = $2_1 + 1 | 0;
                                $3_1 = $3_1 + $6_1 | 0;
                                if ($9_1 >>> 0 >= $3_1 >>> 0) {
                                 continue
                                }
                               }
                               break;
                              };
                              $2_1 = 0;
                              while (1) {
                               $3_1 = $2_1 << 3;
                               HEAPF64[$3_1 + ($7_1 + 320 | 0) >> 3] = HEAPF64[$24_1 >> 3] * HEAPF64[$3_1 + $7_1 >> 3] + 0.0;
                               $3_1 = $2_1 >>> 0 < $15_1 >>> 0;
                               if ($3_1) {
                                $2_1 = $2_1 + $3_1 | 0;
                                if ($15_1 >>> 0 >= $2_1 >>> 0) {
                                 continue
                                }
                               }
                               break;
                              };
                              $14_1 = $1_1 + Math_imul($34_1, -24) | 0;
                              $9_1 = $14_1 - 24 | 0;
                              $46_1 = $9_1 >>> 0 > 2046;
                              $47_1 = $9_1 >>> 0 < 4294965305;
                              $35_1 = ($9_1 | 0) < -1022;
                              $49_1 = ($9_1 | 0) > 1023;
                              wasm2js_scratch_store_i32(0, 0);
                              $21_1 = $46_1 ? ($9_1 >>> 0 >= 3069 ? 3069 : $9_1) - 2046 | 0 : $14_1 - 1047 | 0;
                              $17_1 = $47_1 ? ($9_1 >>> 0 <= 4294964336 ? -2960 : $9_1) + 1938 | 0 : $14_1 + 945 | 0;
                              wasm2js_scratch_store_i32(1, ($49_1 ? $21_1 : $35_1 ? $17_1 : $9_1) + 1023 << 20);
                              $18_1 = ($49_1 ? ($46_1 ? Infinity : 8988465674311579538646525.0e283) : $35_1 ? ($47_1 ? 0.0 : 2.004168360008973e-292) : 1.0) * +wasm2js_scratch_load_f64();
                              $25_1 = ($7_1 + ($15_1 << 2) | 0) + 476 | 0;
                              $52_1 = 47 - $14_1 & 31;
                              $50_1 = 48 - $14_1 & 31;
                              $37_1 = ($9_1 | 0) > 0;
                              $39_1 = $9_1 - 1 | 0;
                              $2_1 = $15_1;
                              block216 : {
                               label31 : while (1) {
                                $1_1 = $2_1;
                                $11_1 = HEAPF64[($7_1 + 320 | 0) + ($1_1 << 3) >> 3];
                                block198 : {
                                 if (!$1_1) {
                                  break block198
                                 }
                                 $12_1 = $7_1 + 480 | 0;
                                 $3_1 = $1_1;
                                 while (1) {
                                  $66_1 = $11_1;
                                  $30_1 = $11_1 * 5.9604644775390625e-08;
                                  if (Math_abs($30_1) < 2147483647.0) {
                                   $2_1 = ~~$30_1
                                  } else {
                                   $2_1 = -2147483648
                                  }
                                  $11_1 = +($2_1 | 0);
                                  $30_1 = $66_1 + $11_1 * -16777216.0;
                                  if (Math_abs($30_1) < 2147483647.0) {
                                   $2_1 = ~~$30_1
                                  } else {
                                   $2_1 = -2147483648
                                  }
                                  HEAP32[$12_1 >> 2] = $2_1;
                                  $11_1 = HEAPF64[($7_1 + ($3_1 << 3) | 0) + 312 >> 3] + $11_1;
                                  $2_1 = ($3_1 | 0) == 1;
                                  if ($2_1) {
                                   break block198
                                  }
                                  $12_1 = $12_1 + 4 | 0;
                                  $3_1 = $2_1 ? 1 : $3_1 - 1 | 0;
                                  if ($3_1) {
                                   continue
                                  }
                                  break;
                                 };
                                }
                                block200 : {
                                 block199 : {
                                  if (!$49_1) {
                                   if ($35_1) {
                                    break block199
                                   }
                                   $2_1 = $9_1;
                                   break block200;
                                  }
                                  $11_1 = $11_1 * 8988465674311579538646525.0e283;
                                  $11_1 = $46_1 ? $11_1 * 8988465674311579538646525.0e283 : $11_1;
                                  $2_1 = $21_1;
                                  break block200;
                                 }
                                 $11_1 = $11_1 * 2.004168360008973e-292;
                                 $11_1 = $47_1 ? $11_1 * 2.004168360008973e-292 : $11_1;
                                 $2_1 = $17_1;
                                }
                                wasm2js_scratch_store_i32(0, 0);
                                wasm2js_scratch_store_i32(1, $2_1 + 1023 << 20);
                                $11_1 = $11_1 * +wasm2js_scratch_load_f64();
                                $11_1 = $11_1 + Math_floor($11_1 * .125) * -8.0;
                                if (Math_abs($11_1) < 2147483647.0) {
                                 $26_1 = ~~$11_1
                                } else {
                                 $26_1 = -2147483648
                                }
                                $11_1 = $11_1 - +($26_1 | 0);
                                block202 : {
                                 block213 : {
                                  block204 : {
                                   block203 : {
                                    block201 : {
                                     if (!$37_1) {
                                      $6_1 = HEAP32[($7_1 + ($1_1 << 2) | 0) + 476 >> 2] >> 23;
                                      if (!$9_1) {
                                       break block201
                                      }
                                      $6_1 = 2;
                                      $2_1 = 0;
                                      if (!($11_1 >= .5)) {
                                       break block202
                                      }
                                      break block203;
                                     }
                                     $3_1 = ($7_1 + ($1_1 << 2) | 0) + 476 | 0;
                                     $6_1 = HEAP32[$3_1 >> 2];
                                     $2_1 = $6_1 >> $50_1;
                                     $12_1 = $3_1;
                                     $3_1 = $6_1 - ($2_1 << $50_1) | 0;
                                     HEAP32[$12_1 >> 2] = $3_1;
                                     $26_1 = $2_1 + $26_1 | 0;
                                     $6_1 = $3_1 >> $52_1;
                                    }
                                    if (($6_1 | 0) <= 0) {
                                     break block204
                                    }
                                   }
                                   $12_1 = 1;
                                   block205 : {
                                    if (!$1_1) {
                                     break block205
                                    }
                                    $2_1 = 0;
                                    $13_1 = 0;
                                    if (($1_1 | 0) != 1) {
                                     $56_1 = $1_1 & 1;
                                     $45_1 = $1_1 & 30;
                                     $3_1 = $7_1 + 480 | 0;
                                     while (1) {
                                      $12_1 = HEAP32[$3_1 >> 2];
                                      block207 : {
                                       block206 : {
                                        if ($13_1) {
                                         $13_1 = 16777215
                                        } else {
                                         if (!$12_1) {
                                          break block206
                                         }
                                         $13_1 = 16777216;
                                        }
                                        HEAP32[$3_1 >> 2] = $13_1 - $12_1;
                                        $12_1 = 0;
                                        break block207;
                                       }
                                       $12_1 = 1;
                                      }
                                      $13_1 = $3_1 + 4 | 0;
                                      $42_1 = HEAP32[$13_1 >> 2];
                                      block209 : {
                                       block208 : {
                                        if ($12_1) {
                                         if (!$42_1) {
                                          break block208
                                         }
                                         $12_1 = 16777216;
                                        } else {
                                         $12_1 = 16777215
                                        }
                                        HEAP32[$13_1 >> 2] = $12_1 - $42_1;
                                        $12_1 = 0;
                                        $13_1 = 1;
                                        break block209;
                                       }
                                       $12_1 = 1;
                                       $13_1 = 0;
                                      }
                                      $3_1 = $3_1 + 8 | 0;
                                      $2_1 = $2_1 + 2 | 0;
                                      if (($45_1 | 0) != ($2_1 | 0)) {
                                       continue
                                      }
                                      break;
                                     };
                                     if (!$56_1) {
                                      break block205
                                     }
                                    }
                                    $2_1 = ($7_1 + 480 | 0) + ($2_1 << 2) | 0;
                                    $3_1 = HEAP32[$2_1 >> 2];
                                    if ($13_1) {
                                     $12_1 = 16777215
                                    } else {
                                     $12_1 = 1;
                                     if (!$3_1) {
                                      break block205
                                     }
                                     $12_1 = 16777216;
                                    }
                                    HEAP32[$2_1 >> 2] = $12_1 - $3_1;
                                    $12_1 = 0;
                                   }
                                   block210 : {
                                    if (!$37_1) {
                                     break block210
                                    }
                                    $3_1 = 8388607;
                                    block211 : {
                                     switch ($39_1 | 0) {
                                     case 1:
                                      $3_1 = 4194303;
                                      break;
                                     case 0:
                                      break block211;
                                     default:
                                      break block210;
                                     };
                                    }
                                    $2_1 = ($7_1 + ($1_1 << 2) | 0) + 476 | 0;
                                    HEAP32[$2_1 >> 2] = HEAP32[$2_1 >> 2] & $3_1;
                                   }
                                   $26_1 = $26_1 + 1 | 0;
                                   if (($6_1 | 0) == 2) {
                                    break block213
                                   }
                                  }
                                  $2_1 = $6_1;
                                  break block202;
                                 }
                                 $11_1 = 1.0 - $11_1;
                                 $11_1 = $12_1 ? $11_1 : $11_1 - $18_1;
                                 $2_1 = 2;
                                }
                                $6_1 = $2_1;
                                if ($11_1 == 0.0) {
                                 $3_1 = $25_1;
                                 $2_1 = $1_1;
                                 block214 : {
                                  $12_1 = $1_1 - 1 | 0;
                                  if ($15_1 >>> 0 > $12_1 >>> 0) {
                                   break block214
                                  }
                                  $13_1 = 0;
                                  while (1) {
                                   block215 : {
                                    $13_1 = HEAP32[($7_1 + 480 | 0) + ($12_1 << 2) >> 2] | $13_1;
                                    if ($15_1 >>> 0 >= $12_1 >>> 0) {
                                     break block215
                                    }
                                    $12_1 = $12_1 - ($15_1 >>> 0 < $12_1 >>> 0) | 0;
                                    if ($15_1 >>> 0 <= $12_1 >>> 0) {
                                     continue
                                    }
                                   }
                                   break;
                                  };
                                  $2_1 = $1_1;
                                  if (!$13_1) {
                                   break block214
                                  }
                                  $3_1 = ($7_1 + ($1_1 << 2) | 0) + 476 | 0;
                                  while (1) {
                                   $1_1 = $1_1 - 1 | 0;
                                   $9_1 = $9_1 - 24 | 0;
                                   $2_1 = HEAP32[$3_1 >> 2];
                                   $3_1 = $3_1 - 4 | 0;
                                   if (!$2_1) {
                                    continue
                                   }
                                   break;
                                  };
                                  break block216;
                                 }
                                 while (1) {
                                  $2_1 = $2_1 + 1 | 0;
                                  $6_1 = HEAP32[$3_1 >> 2];
                                  $3_1 = $3_1 - 4 | 0;
                                  if (!$6_1) {
                                   continue
                                  }
                                  break;
                                 };
                                 if ($1_1 >>> 0 >= $2_1 >>> 0) {
                                  continue
                                 }
                                 $13_1 = $1_1 + 1 | 0;
                                 while (1) {
                                  $1_1 = $13_1 << 3;
                                  $3_1 = $1_1 + $7_1 | 0;
                                  HEAPF64[$3_1 >> 3] = HEAP32[($13_1 + $34_1 << 2) + 1059812 >> 2];
                                  HEAPF64[$1_1 + ($7_1 + 320 | 0) >> 3] = HEAPF64[$24_1 >> 3] * HEAPF64[$3_1 >> 3] + 0.0;
                                  if ($2_1 >>> 0 <= $13_1 >>> 0) {
                                   continue label31
                                  }
                                  $1_1 = ($2_1 >>> 0 > $13_1 >>> 0) + $13_1 | 0;
                                  $13_1 = $1_1;
                                  if ($1_1 >>> 0 <= $2_1 >>> 0) {
                                   continue
                                  }
                                  break;
                                 };
                                 continue;
                                }
                                break;
                               };
                               block217 : {
                                block219 : {
                                 block218 : {
                                  $3_1 = 0 - $9_1 | 0;
                                  if (($3_1 | 0) <= 1023) {
                                   if (($3_1 | 0) >= -1022) {
                                    break block217
                                   }
                                   $11_1 = $11_1 * 2.004168360008973e-292;
                                   if ($3_1 >>> 0 <= 4294965304) {
                                    break block218
                                   }
                                   $3_1 = 969 - $9_1 | 0;
                                   break block217;
                                  }
                                  $11_1 = $11_1 * 8988465674311579538646525.0e283;
                                  if ($3_1 >>> 0 > 2046) {
                                   break block219
                                  }
                                  $3_1 = -1023 - $9_1 | 0;
                                  break block217;
                                 }
                                 $11_1 = $11_1 * 2.004168360008973e-292;
                                 $3_1 = ($3_1 >>> 0 <= 4294964336 ? -2960 : $3_1) + 1938 | 0;
                                 break block217;
                                }
                                $11_1 = $11_1 * 8988465674311579538646525.0e283;
                                $3_1 = ($3_1 >>> 0 >= 3069 ? 3069 : $3_1) - 2046 | 0;
                               }
                               wasm2js_scratch_store_i32(0, 0);
                               wasm2js_scratch_store_i32(1, $3_1 + 1023 << 20);
                               $11_1 = $11_1 * +wasm2js_scratch_load_f64();
                               if ($11_1 >= 16777216.0) {
                                $3_1 = ($7_1 + 480 | 0) + ($1_1 << 2) | 0;
                                $66_1 = $11_1;
                                $18_1 = $11_1 * 5.9604644775390625e-08;
                                if (Math_abs($18_1) < 2147483647.0) {
                                 $2_1 = ~~$18_1
                                } else {
                                 $2_1 = -2147483648
                                }
                                $11_1 = +($2_1 | 0);
                                $18_1 = $66_1 + $11_1 * -16777216.0;
                                if (Math_abs($18_1) < 2147483647.0) {
                                 $2_1 = ~~$18_1
                                } else {
                                 $2_1 = -2147483648
                                }
                                HEAP32[$3_1 >> 2] = $2_1;
                                $9_1 = $14_1;
                                $1_1 = $1_1 + 1 | 0;
                               }
                               HEAP32[($7_1 + 480 | 0) + ($1_1 << 2) >> 2] = Math_abs($11_1) < 2147483647.0 ? ~~$11_1 : -2147483648;
                              }
                              block221 : {
                               block222 : {
                                block220 : {
                                 if (($9_1 | 0) <= 1023) {
                                  if (($9_1 | 0) < -1022) {
                                   break block220
                                  }
                                  $11_1 = 1.0;
                                  break block221;
                                 }
                                 if ($9_1 >>> 0 > 2046) {
                                  break block222
                                 }
                                 $9_1 = $9_1 - 1023 | 0;
                                 $11_1 = 8988465674311579538646525.0e283;
                                 break block221;
                                }
                                if ($9_1 >>> 0 > 4294965304) {
                                 $9_1 = $9_1 + 969 | 0;
                                 $11_1 = 2.004168360008973e-292;
                                 break block221;
                                }
                                $9_1 = ($9_1 >>> 0 <= 4294964336 ? -2960 : $9_1) + 1938 | 0;
                                $11_1 = 0.0;
                                break block221;
                               }
                               $9_1 = ($9_1 >>> 0 >= 3069 ? 3069 : $9_1) - 2046 | 0;
                               $11_1 = Infinity;
                              }
                              wasm2js_scratch_store_i32(0, 0);
                              wasm2js_scratch_store_i32(1, $9_1 + 1023 << 20);
                              $11_1 = $11_1 * +wasm2js_scratch_load_f64();
                              if ($1_1 & 1) {
                               $9_1 = $1_1
                              } else {
                               HEAPF64[($7_1 + 320 | 0) + ($1_1 << 3) >> 3] = $11_1 * +HEAP32[($7_1 + 480 | 0) + ($1_1 << 2) >> 2];
                               $11_1 = $11_1 * 5.9604644775390625e-08;
                               $9_1 = $1_1 - 1 | 0;
                              }
                              if ($1_1) {
                               $3_1 = ($7_1 + ($9_1 << 3) | 0) + 312 | 0;
                               $2_1 = ($7_1 + ($9_1 << 2) | 0) + 476 | 0;
                               while (1) {
                                $18_1 = $11_1 * 5.9604644775390625e-08;
                                HEAPF64[$3_1 >> 3] = $18_1 * +HEAP32[$2_1 >> 2];
                                HEAPF64[$3_1 + 8 >> 3] = $11_1 * +HEAP32[$2_1 + 4 >> 2];
                                $3_1 = $3_1 - 16 | 0;
                                $2_1 = $2_1 - 8 | 0;
                                $11_1 = $18_1 * 5.9604644775390625e-08;
                                $13_1 = ($9_1 | 0) != 1;
                                $9_1 = $9_1 - 2 | 0;
                                if ($13_1) {
                                 continue
                                }
                                break;
                               };
                              }
                              $14_1 = $1_1 + 1 | 0;
                              $12_1 = ($7_1 + 320 | 0) + ($1_1 << 3) | 0;
                              $3_1 = $1_1;
                              while (1) {
                               $9_1 = $3_1;
                               $13_1 = $1_1 - $3_1 | 0;
                               $2_1 = $15_1 >>> 0 < $13_1 >>> 0 ? $15_1 : $13_1;
                               block224 : {
                                block223 : {
                                 if (!$2_1) {
                                  $11_1 = 0.0;
                                  $2_1 = 0;
                                  break block223;
                                 }
                                 $2_1 = $2_1 + 1 | 0;
                                 $21_1 = $2_1 & 1;
                                 $17_1 = $2_1 & -2;
                                 $11_1 = 0.0;
                                 $3_1 = 0;
                                 $2_1 = 0;
                                 while (1) {
                                  $25_1 = $3_1 + $12_1 | 0;
                                  $11_1 = $11_1 + HEAPF64[$3_1 + 1060080 >> 3] * HEAPF64[$25_1 >> 3] + HEAPF64[$3_1 + 1060088 >> 3] * HEAPF64[$25_1 + 8 >> 3];
                                  $3_1 = $3_1 + 16 | 0;
                                  $2_1 = $2_1 + 2 | 0;
                                  if (($17_1 | 0) != ($2_1 | 0)) {
                                   continue
                                  }
                                  break;
                                 };
                                 if (!$21_1) {
                                  break block224
                                 }
                                }
                                $11_1 = $11_1 + HEAPF64[($2_1 << 3) + 1060080 >> 3] * HEAPF64[($7_1 + 320 | 0) + ($2_1 + $9_1 << 3) >> 3];
                               }
                               HEAPF64[($7_1 + 160 | 0) + ($13_1 << 3) >> 3] = $11_1;
                               $12_1 = $12_1 - 8 | 0;
                               $3_1 = $9_1 - 1 | 0;
                               if ($9_1) {
                                continue
                               }
                               break;
                              };
                              $9_1 = $14_1 & 3;
                              block225 : {
                               if (!$9_1) {
                                $11_1 = 0.0;
                                $2_1 = $1_1;
                                break block225;
                               }
                               $3_1 = ($7_1 + 160 | 0) + ($1_1 << 3) | 0;
                               $11_1 = 0.0;
                               $2_1 = $1_1;
                               while (1) {
                                $2_1 = $2_1 - 1 | 0;
                                $11_1 = $11_1 + HEAPF64[$3_1 >> 3];
                                $3_1 = $3_1 - 8 | 0;
                                $9_1 = $9_1 - 1 | 0;
                                if ($9_1) {
                                 continue
                                }
                                break;
                               };
                              }
                              if ($1_1 >>> 0 >= 3) {
                               $3_1 = ($7_1 + ($2_1 << 3) | 0) + 136 | 0;
                               while (1) {
                                $11_1 = $11_1 + HEAPF64[$3_1 + 24 >> 3] + HEAPF64[$3_1 + 16 >> 3] + HEAPF64[$3_1 + 8 >> 3] + HEAPF64[$3_1 >> 3];
                                $3_1 = $3_1 - 32 | 0;
                                $1_1 = ($2_1 | 0) != 3;
                                $2_1 = $2_1 - 4 | 0;
                                if ($1_1) {
                                 continue
                                }
                                break;
                               };
                              }
                              HEAPF64[$24_1 + 8 >> 3] = $6_1 ? -$11_1 : $11_1;
                              global$0 = $7_1 + 560 | 0;
                              $1_1 = $26_1 & 7;
                              if (($31_1 | 0) >= 0) {
                               $11_1 = HEAPF64[$24_1 + 8 >> 3];
                               break block197;
                              }
                              $1_1 = 0 - $1_1 | 0;
                              $11_1 = -HEAPF64[$24_1 + 8 >> 3];
                             }
                             switch (($1_1 & 3) - 1 | 0) {
                             case 0:
                              break block226;
                             case 1:
                              break block227;
                             case 2:
                              break block228;
                             default:
                              break block229;
                             };
                            }
                            $16_1 = Math_fround($16_1 - $16_1);
                            break block230;
                           }
                           $18_1 = $11_1 * $11_1;
                           $30_1 = $11_1 * $18_1;
                           $16_1 = Math_fround($30_1 * ($18_1 * $18_1) * ($18_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($11_1 + $30_1 * ($18_1 * .008333329385889463 + -.16666666641626524)));
                           break block230;
                          }
                          $11_1 = $11_1 * $11_1;
                          $18_1 = $11_1 * $11_1;
                          $16_1 = Math_fround($11_1 * -.499999997251031 + 1.0 + $18_1 * .04166662332373906 + $11_1 * $18_1 * ($11_1 * 2.439044879627741e-05 + -.001388676377460993));
                          break block230;
                         }
                         $18_1 = $11_1 * $11_1;
                         $30_1 = $18_1 * -$11_1;
                         $16_1 = Math_fround($30_1 * ($18_1 * $18_1) * ($18_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($30_1 * ($18_1 * .008333329385889463 + -.16666666641626524) - $11_1));
                         break block230;
                        }
                        $11_1 = $11_1 * $11_1;
                        $18_1 = $11_1 * $11_1;
                        $16_1 = Math_fround(-Math_fround($11_1 * -.499999997251031 + 1.0 + $18_1 * .04166662332373906 + $11_1 * $18_1 * ($11_1 * 2.439044879627741e-05 + -.001388676377460993)));
                        break block230;
                       }
                       if ($1_1 >>> 0 > 1085271519) {
                        break block231
                       }
                       if (($31_1 | 0) >= 0) {
                        $18_1 = $11_1 + -4.71238898038469;
                        $11_1 = $18_1 * $18_1;
                        $30_1 = $18_1 * $11_1;
                        $16_1 = Math_fround($30_1 * ($11_1 * $11_1) * ($11_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($18_1 + $30_1 * ($11_1 * .008333329385889463 + -.16666666641626524)));
                        break block230;
                       }
                       $18_1 = -4.71238898038469 - $11_1;
                       $11_1 = $18_1 * $18_1;
                       $30_1 = $18_1 * $11_1;
                       $16_1 = Math_fround($30_1 * ($11_1 * $11_1) * ($11_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($18_1 + $30_1 * ($11_1 * .008333329385889463 + -.16666666641626524)));
                       break block230;
                      }
                      if ($1_1 >>> 0 > 1075235811) {
                       break block232
                      }
                      if (($31_1 | 0) >= 0) {
                       $18_1 = 1.5707963267948966 - $11_1;
                       $11_1 = $18_1 * $18_1;
                       $30_1 = $18_1 * $11_1;
                       $16_1 = Math_fround($30_1 * ($11_1 * $11_1) * ($11_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($18_1 + $30_1 * ($11_1 * .008333329385889463 + -.16666666641626524)));
                       break block230;
                      }
                      $18_1 = $11_1 + 1.5707963267948966;
                      $11_1 = $18_1 * $18_1;
                      $30_1 = $18_1 * $11_1;
                      $16_1 = Math_fround($30_1 * ($11_1 * $11_1) * ($11_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($18_1 + $30_1 * ($11_1 * .008333329385889463 + -.16666666641626524)));
                      break block230;
                     }
                     if ($1_1 >>> 0 >= 964689920) {
                      $11_1 = $11_1 * $11_1;
                      $18_1 = $11_1 * $11_1;
                      $16_1 = Math_fround($11_1 * -.499999997251031 + 1.0 + $18_1 * .04166662332373906 + $11_1 * $18_1 * ($11_1 * 2.439044879627741e-05 + -.001388676377460993));
                      break block230;
                     }
                     HEAPF32[$24_1 + 8 >> 2] = $16_1 + Math_fround(1329227995784915872903807.0e12);
                     $16_1 = Math_fround(1.0);
                     break block230;
                    }
                    $11_1 = (($31_1 | 0) >= 0 ? -6.283185307179586 : 6.283185307179586) + $11_1;
                    $11_1 = $11_1 * $11_1;
                    $18_1 = $11_1 * $11_1;
                    $16_1 = Math_fround($11_1 * -.499999997251031 + 1.0 + $18_1 * .04166662332373906 + $11_1 * $18_1 * ($11_1 * 2.439044879627741e-05 + -.001388676377460993));
                    break block230;
                   }
                   $11_1 = (($31_1 | 0) >= 0 ? -3.141592653589793 : 3.141592653589793) + $11_1;
                   $11_1 = $11_1 * $11_1;
                   $18_1 = $11_1 * $11_1;
                   $16_1 = Math_fround(-Math_fround($11_1 * -.499999997251031 + 1.0 + $18_1 * .04166662332373906 + $11_1 * $18_1 * ($11_1 * 2.439044879627741e-05 + -.001388676377460993)));
                  }
                  global$0 = $24_1 + 16 | 0;
                  $10_1 = Math_fround($10_1 + Math_fround($16_1 + $16_1));
                 }
                 HEAPF32[$48_1 >> 2] = $10_1;
                 block235 : {
                  block233 : {
                   if (!($22_1 > Math_fround(0.0) & $10_1 > Math_fround(288.0))) {
                    $1_1 = $36_1 - 33 | 0;
                    if (!(1 << $1_1 & 26625 ? $1_1 >>> 0 <= 14 : 0)) {
                     if ($20_1 < Math_fround(-16.0)) {
                      break block192
                     }
                     if ($20_1 > Math_fround(1096.0)) {
                      break block192
                     }
                    }
                    $3_1 = HEAP32[$4_1 + 8 >> 2];
                    if ($8_1 >>> 0 >= $3_1 >>> 0) {
                     break block233
                    }
                    block237 : {
                     block234 : {
                      block236 : {
                       $1_1 = HEAP32[$4_1 + 4 >> 2] + $28_1 | 0;
                       switch (HEAPU8[$1_1 + 35 | 0] - 6 | 0) {
                       case 0:
                        break block234;
                       case 4:
                        break block236;
                       default:
                        break block235;
                       };
                      }
                      if ($0_1) {
                       break block237
                      }
                      break block235;
                     }
                     if (!(HEAPU16[$1_1 + 32 >> 1] != 0 & $0_1)) {
                      break block235
                     }
                    }
                    $10_1 = Math_fround(HEAPF32[$1_1 >> 2] - $40_1);
                    $16_1 = Math_fround(Math_abs($10_1));
                    if (!($16_1 < Math_fround(170.0))) {
                     break block235
                    }
                    if (!($16_1 > Math_fround(6.0))) {
                     break block235
                    }
                    $10_1 = Math_fround(Math_fround((wasm2js_scratch_store_i32(2, (wasm2js_scratch_store_f32($10_1), wasm2js_scratch_load_i32(2)) & -2147483648 | 1065353216), wasm2js_scratch_load_f32()) * Math_fround(1.899999976158142)) + HEAPF32[$32_1 >> 2]);
                    $10_1 = $10_1 < Math_fround(44.0) ? Math_fround(44.0) : $10_1;
                    HEAPF32[$32_1 >> 2] = $10_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $10_1;
                    break block235;
                   }
                   HEAP16[$38_1 >> 1] = 0;
                   $18($4_1, 4, $20_1, Math_fround(292.0), 12);
                   break block187;
                  }
                  $125($8_1, $3_1, 1051448);
                  wasm2js_trap();
                 }
                 if (HEAPU16[$1_1 + 32 >> 1] == 1) {
                  $17($4_1, 1051464, 5);
                  $0_1 = HEAPU8[$4_1 + 438 | 0];
                  HEAP8[$4_1 + 438 | 0] = $0_1 >>> 0 <= 4 ? 4 : $0_1;
                  $3_1 = HEAP32[$4_1 + 8 >> 2];
                 }
                 block240 : {
                  block238 : {
                   if ($3_1 >>> 0 > $8_1 >>> 0) {
                    $6_1 = HEAP32[$4_1 + 4 >> 2] + $28_1 | 0;
                    $149($19_1, $6_1, 40);
                    $7_1 = HEAPU8[$19_1 + 34 | 0];
                    $12_1 = 1 - $7_1 | 0;
                    if ($12_1 >>> 0 > 1) {
                     break block238
                    }
                    if (HEAPU16[$19_1 + 32 >> 1]) {
                     break block187
                    }
                    if (HEAPU8[$19_1 + 37 | 0]) {
                     break block187
                    }
                    $15_1 = HEAPU8[$19_1 + 36 | 0];
                    if (!$15_1) {
                     break block187
                    }
                    $0_1 = $23_1 + Math_imul($12_1, 112) | 0;
                    if (HEAPU16[$0_1 + 60 >> 1]) {
                     break block187
                    }
                    $1_1 = HEAPU8[$0_1 + 97 | 0];
                    block239 : {
                     if ($1_1 >>> 0 > 22) {
                      break block239
                     }
                     if (1 << $1_1 & 6316032) {
                      break block187
                     }
                     if (($1_1 | 0) != 12) {
                      break block239
                     }
                     if (HEAPU8[$0_1 + 110 | 0]) {
                      break block187
                     }
                     if (HEAPU8[$0_1 + 76 | 0] > 3) {
                      break block187
                     }
                    }
                    $20_1 = HEAPF32[$19_1 >> 2];
                    $10_1 = HEAPF32[$19_1 + 16 >> 2];
                    if (Math_fround(Math_abs(Math_fround($20_1 - HEAPF32[$0_1 >> 2]))) > Math_fround(Math_fround($10_1 * Math_fround(.5)) + Math_fround(20.0))) {
                     break block187
                    }
                    $16_1 = HEAPF32[$19_1 + 4 >> 2];
                    $29_1 = HEAPF32[$0_1 + 4 >> 2];
                    $22_1 = $53($0_1);
                    if (Math_fround(Math_abs(Math_fround($16_1 - Math_fround($29_1 - Math_fround($22_1 * Math_fround(.5)))))) > Math_fround(Math_fround($22_1 + HEAPF32[$19_1 + 20 >> 2]) * Math_fround(.5))) {
                     break block187
                    }
                    $2_1 = HEAPU8[$19_1 + 38 | 0];
                    $3_1 = HEAPU8[$19_1 + 35 | 0];
                    $9_1 = $3_1 >>> 0 > 47;
                    $1_1 = $3_1 & 31;
                    if (($3_1 & 63) >>> 0 >= 32) {
                     $1_1 = 2609 >>> $1_1 | 0
                    } else {
                     $1_1 = ((1 << $1_1) - 1 & 2609) << 32 - $1_1 | 726552735 >>> $1_1
                    }
                    $9_1 = ($9_1 | $1_1) & 1;
                    if (!$9_1) {
                     break block240
                    }
                    if ($2_1 & 1) {
                     break block240
                    }
                    if (!HEAPU8[$0_1 + 73 | 0]) {
                     break block240
                    }
                    if (HEAP8[$0_1 + 101 | 0] & 1) {
                     break block240
                    }
                    if (HEAPU8[$0_1 + 99 | 0] != 16) {
                     break block240
                    }
                    $0_1 = HEAP32[$4_1 + 416 >> 2];
                    $0_1 = $0_1 << 13 ^ $0_1;
                    $0_1 = $0_1 >>> 17 ^ $0_1;
                    $0_1 = $0_1 << 5 ^ $0_1;
                    HEAP32[$4_1 + 416 >> 2] = $0_1;
                    if (($0_1 >>> 8 >>> 0) % 100 >>> 0 > 49) {
                     break block240
                    }
                    HEAP16[$6_1 + 28 >> 1] = 0;
                    $18($4_1, 4, $20_1, $16_1, 16);
                    $17($4_1, 1051284, 4);
                    break block187;
                   }
                   $125($8_1, $3_1, 1051536);
                   wasm2js_trap();
                  }
                  $125($12_1, 2, 1051552);
                  wasm2js_trap();
                 }
                 block255 : {
                  block250 : {
                   block252 : {
                    block253 : {
                     block247 : {
                      block249 : {
                       block254 : {
                        block248 : {
                         block251 : {
                          block241 : {
                           block244 : {
                            block245 : {
                             block243 : {
                              block242 : {
                               block246 : {
                                $3_1 = HEAPU8[$19_1 + 35 | 0];
                                switch ($3_1 - 31 | 0) {
                                case 0:
                                case 2:
                                case 8:
                                case 11:
                                case 15:
                                 break block241;
                                case 1:
                                case 4:
                                case 5:
                                case 6:
                                case 7:
                                case 9:
                                case 10:
                                 break block242;
                                case 3:
                                case 12:
                                case 14:
                                 break block243;
                                case 13:
                                 break block244;
                                case 16:
                                 break block245;
                                default:
                                 break block246;
                                };
                               }
                               switch ($3_1 - 9 | 0) {
                               case 1:
                                break block241;
                               case 0:
                                break block243;
                               default:
                                break block242;
                               };
                              }
                              $13_1 = HEAP32[$19_1 + 24 >> 2];
                              if (($15_1 | 0) != 1) {
                               break block247
                              }
                              if (!$9_1) {
                               break block248
                              }
                              $0_1 = 1;
                              if ($2_1 & 1) {
                               break block249
                              }
                              break block250;
                             }
                             $0_1 = $10_1 < Math_fround(92.0);
                             break block251;
                            }
                            if (!($10_1 < Math_fround(92.0))) {
                             break block241
                            }
                           }
                           $1_1 = 1;
                           $10_1 = Math_fround(0.0);
                           $13_1 = HEAP32[$19_1 + 24 >> 2];
                           $0_1 = 0;
                           break block252;
                          }
                          $0_1 = ($15_1 | 0) != 1;
                         }
                         $13_1 = HEAP32[$19_1 + 24 >> 2];
                         if (($15_1 | 0) != 1) {
                          if (!$0_1) {
                           break block247
                          }
                          break block253;
                         }
                         if ($0_1) {
                          break block253
                         }
                         if ($9_1) {
                          break block254
                         }
                        }
                        $1_1 = 0;
                        $10_1 = Math_fround(1.7999999523162842);
                        $0_1 = $2_1;
                        break block252;
                       }
                       $0_1 = 1;
                       if (!($2_1 & 1)) {
                        break block250
                       }
                      }
                      $10_1 = Math_fround(8.600000381469727);
                      $16_1 = Math_fround(-7.0);
                      $14_1 = 30;
                      break block255;
                     }
                     $10_1 = $9_1 ? ($2_1 & 1 ? Math_fround(2.5999999046325684) : Math_fround(4.599999904632568)) : Math_fround(1.7999999523162842);
                     $1_1 = 0;
                     $0_1 = 0;
                     break block252;
                    }
                    $1_1 = 1;
                    $10_1 = Math_fround(0.0);
                    $0_1 = 0;
                   }
                   $0_1 = $0_1 | !($1_1 | $9_1);
                   $16_1 = $9_1 ? Math_fround(-7.0) : Math_fround(-8.399999618530273);
                   $14_1 = $2_1 & 1 ? 30 : 21;
                   break block255;
                  }
                  $0_1 = 0;
                  $10_1 = Math_fround(4.599999904632568);
                  $16_1 = Math_fround(-7.0);
                  $14_1 = 21;
                 }
                 HEAP32[$27_1 >> 2] = 0;
                 HEAP32[$27_1 + 4 >> 2] = 0;
                 HEAP32[$27_1 + 8 >> 2] = 0;
                 HEAP32[$27_1 + 12 >> 2] = 0;
                 HEAP8[$6_1 + 37 | 0] = 9;
                 $1_1 = $6_1 + 36 | 0;
                 $15_1 = HEAPU8[$1_1 | 0] - 1 | 0;
                 HEAP8[$1_1 | 0] = $15_1;
                 HEAP32[$19_1 + 68 >> 2] = 0;
                 HEAP32[$19_1 + 40 >> 2] = $13_1;
                 HEAP8[$19_1 + 80 | 0] = $2_1;
                 HEAP16[$19_1 + 74 >> 1] = 15;
                 HEAP16[$19_1 + 76 >> 1] = 0;
                 HEAP16[$19_1 + 72 >> 1] = $14_1;
                 HEAPF32[$19_1 + 64 >> 2] = $16_1;
                 HEAPF32[$19_1 + 60 >> 2] = $10_1;
                 HEAP8[$19_1 + 79 | 0] = 1;
                 HEAP8[$19_1 + 78 | 0] = $0_1 & 1;
                 block259 : {
                  block258 : {
                   block257 : {
                    block256 : {
                     if ($15_1 & 255) {
                      break block256
                     }
                     if (($3_1 | 0) == 7) {
                      break block257
                     }
                     if (($3_1 | 0) == 41) {
                      break block257
                     }
                     if (!$9_1) {
                      break block256
                     }
                     HEAP16[$6_1 + 28 >> 1] = 0;
                    }
                    if ($3_1 >>> 0 <= 39) {
                     if (($3_1 | 0) == 7) {
                      break block257
                     }
                     if (($3_1 | 0) == 15) {
                      break block258
                     }
                     if (($3_1 | 0) == 20) {
                      break block258
                     }
                     break block259;
                    }
                    switch ($3_1 - 40 | 0) {
                    case 1:
                     break block257;
                    case 0:
                     break block258;
                    default:
                     break block259;
                    };
                   }
                   HEAP8[$1_1 | 0] = 0;
                   $0_1 = $3_1 - 15 | 0;
                   if ($0_1 >>> 0 > 25) {
                    break block259
                   }
                   if (!(1 << $0_1 & 33554465)) {
                    break block259
                   }
                  }
                  HEAP16[$6_1 + 28 >> 1] = 8;
                 }
                 $0_1 = HEAP32[$51_1 + ($12_1 << 2) >> 2];
                 HEAPF32[$19_1 + 92 >> 2] = HEAPF32[$19_1 + 8 >> 2];
                 HEAP32[$19_1 + 88 >> 2] = $9_1;
                 HEAPF32[$19_1 + 84 >> 2] = $20_1;
                 if (!$55($4_1, $7_1, $12_1, $19_1 + 40 | 0, $0_1, $19_1 + 84 | 0)) {
                  if (($3_1 | 0) != 46) {
                   break block187
                  }
                  block260 : {
                   if ($7_1 >>> 0 <= 1) {
                    $1_1 = $4_1 + 120 | 0;
                    $2_1 = $1_1 + Math_imul($7_1, 112) | 0;
                    $0_1 = HEAPU8[$2_1 + 100 | 0];
                    if ((((HEAPU8[$0_1 + 1055054 | 0] << 8 | HEAPU8[$0_1 + 1055036 | 0] << 16 | HEAPU8[$0_1 + 1055072 | 0]) & 16580352) >>> 8 | 0) != 4) {
                     break block260
                    }
                    $0_1 = $1_1 + Math_imul(1 - $7_1 | 0, 112) | 0;
                    if (HEAPU8[$0_1 + 97 | 0] != 12) {
                     break block260
                    }
                    $10_1 = Math_fround(HEAPF32[$2_1 >> 2] - HEAPF32[$0_1 >> 2]);
                    $16_1 = Math_fround(Math_fround(Math_fround(Math_abs($10_1)) + Math_fround(-50.0)) / Math_fround(26.0));
                    $16_1 = $16_1 < Math_fround(0.0) ? Math_fround(0.0) : $16_1;
                    HEAPF32[$0_1 + 8 >> 2] = ($10_1 != $10_1 ? Math_fround(NaN) : (wasm2js_scratch_store_i32(2, (wasm2js_scratch_store_f32($10_1), wasm2js_scratch_load_i32(2)) & -2147483648 | 1065353216), wasm2js_scratch_load_f32())) * ($16_1 > Math_fround(10.0) ? Math_fround(10.0) : $16_1);
                    break block260;
                   }
                   $125($7_1, 2, 1051908);
                   wasm2js_trap();
                  }
                  break block187;
                 }
                 $0_1 = HEAP32[$4_1 + 8 >> 2];
                 if ($0_1 >>> 0 > $8_1 >>> 0) {
                  HEAP16[(HEAP32[$4_1 + 4 >> 2] + $28_1 | 0) + 28 >> 1] = 0;
                  break block187;
                 }
                 $125($8_1, $0_1, 1051568);
                 wasm2js_trap();
                }
                HEAP16[$38_1 >> 1] = 0;
               }
               $28_1 = $28_1 + 40 | 0;
               $8_1 = $8_1 + 1 | 0;
               if (($41_1 | 0) != ($8_1 | 0)) {
                continue
               }
               break;
              };
             }
             $1_1 = 0;
             $0_1 = HEAP32[$4_1 + 8 >> 2];
             if ($0_1) {
              block261 : {
               $2_1 = HEAP32[$4_1 + 4 >> 2];
               $8_1 = $2_1 + 68 | 0;
               while (1) {
                if (!HEAPU16[$8_1 - 40 >> 1]) {
                 if ($0_1 >>> 0 > $1_1 + 1 >>> 0) {
                  $0_1 = $0_1 + ($1_1 ^ -1) | 0;
                  while (1) {
                   if (HEAPU16[$8_1 >> 1]) {
                    $149($2_1 + Math_imul($1_1, 40) | 0, $8_1 - 28 | 0, 40);
                    $1_1 = $1_1 + 1 | 0;
                   }
                   $8_1 = $8_1 + 40 | 0;
                   $0_1 = $0_1 - 1 | 0;
                   if ($0_1) {
                    continue
                   }
                   break;
                  };
                 }
                 HEAP32[$4_1 + 8 >> 2] = $1_1;
                 break block261;
                }
                $8_1 = $8_1 + 40 | 0;
                $1_1 = $1_1 + 1 | 0;
                if (($0_1 | 0) != ($1_1 | 0)) {
                 continue
                }
                break;
               };
              }
             }
             global$0 = $19_1 + 96 | 0;
             if (HEAPU8[$4_1 + 429 | 0] != 3) {
              $0_1 = HEAP32[$4_1 + 404 >> 2];
              HEAP32[$4_1 + 404 >> 2] = $0_1 - (($0_1 | 0) != 0);
              $1_1 = HEAP32[$4_1 + 248 >> 2];
              $2_1 = HEAP32[$4_1 + 136 >> 2];
              block262 : {
               if ($0_1 >>> 0 < 2) {
                break block262
               }
               if (($2_1 | 0) <= 0) {
                break block262
               }
               if (($1_1 | 0) > 0) {
                break block10
               }
              }
              $8_1 = ($2_1 | 0) <= 0;
              $9_1 = ($1_1 | 0) <= 0;
              $3_1 = 0;
              $2_1 = global$0 - 16 | 0;
              global$0 = $2_1;
              HEAP16[$4_1 + 422 >> 1] = 130;
              HEAP8[$4_1 + 430 | 0] = 2;
              HEAP32[$4_1 + 8 >> 2] = 0;
              $6_1 = $4_1 + 344 | 0;
              $0_1 = 1;
              while (1) {
               HEAP16[(Math_imul($3_1, 112) + $4_1 | 0) + 180 >> 1] = 0;
               $1_1 = $6_1 + Math_imul($3_1, 28) | 0;
               if ((HEAPU8[$1_1 + 24 | 0] - 1 & 255) >>> 0 <= 3) {
                HEAP32[$1_1 + 12 >> 2] = 1966080;
                HEAP8[$1_1 + 24 | 0] = 5;
               }
               $3_1 = 1;
               $1_1 = $0_1;
               $0_1 = 0;
               if ($1_1) {
                continue
               }
               break;
              };
              block274 : {
               block273 : {
                block270 : {
                 block272 : {
                  block265 : {
                   if ($8_1 | $9_1) {
                    HEAP8[$4_1 + 438 | 0] = 16;
                    HEAP16[$4_1 + 436 >> 1] = 12302;
                    $17($4_1, 1051245, 2);
                    HEAP16[$2_1 + 8 >> 1] = $8_1 | ($9_1 ? 256 : 0);
                    $6_1 = $4_1 + 120 | 0;
                    $7_1 = $2_1 + 8 | 0;
                    $3_1 = 0;
                    while (1) {
                     if (HEAPU8[$3_1 + $7_1 | 0]) {
                      $1_1 = $6_1 + Math_imul($3_1, 112) | 0;
                      HEAP16[$1_1 + 106 >> 1] = 0;
                      HEAP8[$1_1 + 74 | 0] = 0;
                      HEAP16[$1_1 + 54 >> 1] = 0;
                      HEAP16[$1_1 + 56 >> 1] = 0;
                      HEAP8[$1_1 + 97 | 0] = 14;
                      HEAP8[$1_1 + 77 | 0] = 0;
                      HEAP32[$1_1 + 36 >> 2] = HEAP32[$1_1 + 36 >> 2] + 1;
                     }
                     $3_1 = 1;
                     $1_1 = $0_1;
                     $0_1 = 1;
                     if (!$1_1) {
                      continue
                     }
                     break;
                    };
                    block268 : {
                     block264 : {
                      block267 : {
                       block266 : {
                        block263 : {
                         if (!$8_1) {
                          if (!$9_1) {
                           break block263
                          }
                          HEAP8[$4_1 + 199 | 0] = HEAPU8[$4_1 + 199 | 0] + 1;
                          $1_1 = HEAP32[$4_1 + 136 >> 2] == HEAP32[$4_1 + 140 >> 2];
                          $0_1 = $1_1 ? 13 : 5;
                          $14($2_1, $0_1);
                          $3_1 = HEAP32[$2_1 + 4 >> 2];
                          if (HEAP32[$2_1 >> 2] == 1) {
                           break block264
                          }
                          $9_1 = HEAP32[$2_1 + 8 >> 2];
                          if ($0_1) {
                           $149($9_1, $1_1 ? 1051252 : 1051247, $0_1)
                          }
                          $4($4_1 + 24 | 0, 1, 1);
                          HEAP32[$4_1 + 32 >> 2] = $0_1;
                          HEAP32[$4_1 + 28 >> 2] = $9_1;
                          HEAP32[$4_1 + 24 >> 2] = $3_1;
                          HEAP32[$4_1 + 412 >> 2] = (HEAP32[$4_1 + 412 >> 2] + (HEAP32[$4_1 + 136 >> 2] + ($1_1 ? 2500 : 1e3) | 0) | 0) + Math_imul(HEAPU32[$4_1 + 404 >> 2] / 60 | 0, 10);
                          break block265;
                         }
                         if ($9_1) {
                          break block266
                         }
                        }
                        HEAP8[$4_1 + 311 | 0] = HEAPU8[$4_1 + 311 | 0] + 1;
                        $0_1 = $86(5, 1);
                        if (!$0_1) {
                         break block267
                        }
                        HEAP8[$0_1 + 4 | 0] = HEAPU8[1051251];
                        $1_1 = HEAPU8[1051247] | HEAPU8[1051248] << 8 | (HEAPU8[1051249] << 16 | HEAPU8[1051250] << 24);
                        HEAP8[$0_1 | 0] = $1_1;
                        HEAP8[$0_1 + 1 | 0] = $1_1 >>> 8;
                        HEAP8[$0_1 + 2 | 0] = $1_1 >>> 16;
                        HEAP8[$0_1 + 3 | 0] = $1_1 >>> 24;
                        $4($4_1 + 24 | 0, 1, 1);
                        HEAP32[$4_1 + 32 >> 2] = 5;
                        HEAP32[$4_1 + 28 >> 2] = $0_1;
                        HEAP32[$4_1 + 24 >> 2] = 5;
                        break block265;
                       }
                       $0_1 = $86(12, 1);
                       if (!$0_1) {
                        break block268
                       }
                       $1_1 = HEAPU8[1051273] | HEAPU8[1051274] << 8 | (HEAPU8[1051275] << 16 | HEAPU8[1051276] << 24);
                       HEAP8[$0_1 + 8 | 0] = $1_1;
                       HEAP8[$0_1 + 9 | 0] = $1_1 >>> 8;
                       HEAP8[$0_1 + 10 | 0] = $1_1 >>> 16;
                       HEAP8[$0_1 + 11 | 0] = $1_1 >>> 24;
                       $3_1 = HEAPU8[1051269] | HEAPU8[1051270] << 8 | (HEAPU8[1051271] << 16 | HEAPU8[1051272] << 24);
                       $1_1 = HEAPU8[1051265] | HEAPU8[1051266] << 8 | (HEAPU8[1051267] << 16 | HEAPU8[1051268] << 24);
                       HEAP8[$0_1 | 0] = $1_1;
                       HEAP8[$0_1 + 1 | 0] = $1_1 >>> 8;
                       HEAP8[$0_1 + 2 | 0] = $1_1 >>> 16;
                       HEAP8[$0_1 + 3 | 0] = $1_1 >>> 24;
                       HEAP8[$0_1 + 4 | 0] = $3_1;
                       HEAP8[$0_1 + 5 | 0] = $3_1 >>> 8;
                       HEAP8[$0_1 + 6 | 0] = $3_1 >>> 16;
                       HEAP8[$0_1 + 7 | 0] = $3_1 >>> 24;
                       $4($4_1 + 24 | 0, 1, 1);
                       HEAP32[$4_1 + 32 >> 2] = 12;
                       HEAP32[$4_1 + 28 >> 2] = $0_1;
                       HEAP32[$4_1 + 24 >> 2] = 12;
                       break block265;
                      }
                      $110(1, 5);
                      wasm2js_trap();
                     }
                     $110($3_1, HEAP32[$2_1 + 8 >> 2]);
                     wasm2js_trap();
                    }
                    $110(1, 12);
                    wasm2js_trap();
                   }
                   block271 : {
                    block269 : {
                     $0_1 = HEAP32[$4_1 + 140 >> 2];
                     $0_1 = (Math_imul(HEAP32[$4_1 + 136 >> 2], 1e3) | 0) / ((($0_1 | 0) <= 1 ? 1 : $0_1) | 0) | 0;
                     $1_1 = HEAP32[$4_1 + 252 >> 2];
                     $1_1 = (Math_imul(HEAP32[$4_1 + 248 >> 2], 1e3) | 0) / ((($1_1 | 0) <= 1 ? 1 : $1_1) | 0) | 0;
                     if (($0_1 | 0) <= ($1_1 | 0)) {
                      if (($0_1 | 0) < ($1_1 | 0)) {
                       break block269
                      }
                      $0_1 = $86(4, 1);
                      if (!$0_1) {
                       break block270
                      }
                      HEAP8[$0_1 | 0] = 68;
                      HEAP8[$0_1 + 1 | 0] = 82;
                      HEAP8[$0_1 + 2 | 0] = 65;
                      HEAP8[$0_1 + 3 | 0] = 87;
                      $4($4_1 + 24 | 0, 1, 1);
                      HEAP32[$4_1 + 32 >> 2] = 4;
                      HEAP32[$4_1 + 28 >> 2] = $0_1;
                      HEAP32[$4_1 + 24 >> 2] = 4;
                      break block271;
                     }
                     HEAP8[$4_1 + 329 | 0] = 14;
                     HEAP16[$4_1 + 338 >> 1] = 0;
                     HEAP8[$4_1 + 306 | 0] = 0;
                     HEAP16[$4_1 + 286 >> 1] = 0;
                     HEAP16[$4_1 + 288 >> 1] = 0;
                     HEAP8[$4_1 + 309 | 0] = 0;
                     HEAP8[$4_1 + 199 | 0] = HEAPU8[$4_1 + 199 | 0] + 1;
                     HEAP32[$4_1 + 268 >> 2] = HEAP32[$4_1 + 268 >> 2] + 1;
                     $0_1 = $86(14, 1);
                     if (!$0_1) {
                      break block272
                     }
                     $3_1 = HEAPU8[1051241] | HEAPU8[1051242] << 8 | (HEAPU8[1051243] << 16 | HEAPU8[1051244] << 24);
                     $9_1 = 0;
                     $1_1 = $9_1 | (HEAPU8[1051237] | HEAPU8[1051238] << 8 | (HEAPU8[1051239] << 16 | HEAPU8[1051240] << 24));
                     HEAP8[$0_1 + 6 | 0] = $1_1;
                     HEAP8[$0_1 + 7 | 0] = $1_1 >>> 8;
                     HEAP8[$0_1 + 8 | 0] = $1_1 >>> 16;
                     HEAP8[$0_1 + 9 | 0] = $1_1 >>> 24;
                     HEAP8[$0_1 + 10 | 0] = $3_1;
                     HEAP8[$0_1 + 11 | 0] = $3_1 >>> 8;
                     HEAP8[$0_1 + 12 | 0] = $3_1 >>> 16;
                     HEAP8[$0_1 + 13 | 0] = $3_1 >>> 24;
                     $3_1 = HEAPU8[1051235] | HEAPU8[1051236] << 8 | (HEAPU8[1051237] << 16 | HEAPU8[1051238] << 24);
                     $1_1 = HEAPU8[1051231] | HEAPU8[1051232] << 8 | (HEAPU8[1051233] << 16 | HEAPU8[1051234] << 24);
                     HEAP8[$0_1 | 0] = $1_1;
                     HEAP8[$0_1 + 1 | 0] = $1_1 >>> 8;
                     HEAP8[$0_1 + 2 | 0] = $1_1 >>> 16;
                     HEAP8[$0_1 + 3 | 0] = $1_1 >>> 24;
                     HEAP8[$0_1 + 4 | 0] = $3_1;
                     HEAP8[$0_1 + 5 | 0] = $3_1 >>> 8;
                     HEAP8[$0_1 + 6 | 0] = $3_1 >>> 16;
                     HEAP8[$0_1 + 7 | 0] = $3_1 >>> 24;
                     $4($4_1 + 24 | 0, 1, 1);
                     HEAP32[$4_1 + 32 >> 2] = 14;
                     HEAP32[$4_1 + 28 >> 2] = $0_1;
                     HEAP32[$4_1 + 24 >> 2] = 14;
                     HEAP32[$4_1 + 412 >> 2] = HEAP32[$4_1 + 412 >> 2] + 800;
                     break block271;
                    }
                    HEAP8[$4_1 + 217 | 0] = 14;
                    HEAP16[$4_1 + 226 >> 1] = 0;
                    HEAP8[$4_1 + 194 | 0] = 0;
                    HEAP16[$4_1 + 174 >> 1] = 0;
                    HEAP16[$4_1 + 176 >> 1] = 0;
                    HEAP8[$4_1 + 197 | 0] = 0;
                    HEAP8[$4_1 + 311 | 0] = HEAPU8[$4_1 + 311 | 0] + 1;
                    HEAP32[$4_1 + 156 >> 2] = HEAP32[$4_1 + 156 >> 2] + 1;
                    $0_1 = $86(15, 1);
                    if (!$0_1) {
                     break block273
                    }
                    $3_1 = HEAPU8[1051227] | HEAPU8[1051228] << 8 | (HEAPU8[1051229] << 16 | HEAPU8[1051230] << 24);
                    $9_1 = 0;
                    $1_1 = $9_1 | (HEAPU8[1051223] | HEAPU8[1051224] << 8 | (HEAPU8[1051225] << 16 | HEAPU8[1051226] << 24));
                    HEAP8[$0_1 + 7 | 0] = $1_1;
                    HEAP8[$0_1 + 8 | 0] = $1_1 >>> 8;
                    HEAP8[$0_1 + 9 | 0] = $1_1 >>> 16;
                    HEAP8[$0_1 + 10 | 0] = $1_1 >>> 24;
                    HEAP8[$0_1 + 11 | 0] = $3_1;
                    HEAP8[$0_1 + 12 | 0] = $3_1 >>> 8;
                    HEAP8[$0_1 + 13 | 0] = $3_1 >>> 16;
                    HEAP8[$0_1 + 14 | 0] = $3_1 >>> 24;
                    $3_1 = HEAPU8[1051220] | HEAPU8[1051221] << 8 | (HEAPU8[1051222] << 16 | HEAPU8[1051223] << 24);
                    $1_1 = HEAPU8[1051216] | HEAPU8[1051217] << 8 | (HEAPU8[1051218] << 16 | HEAPU8[1051219] << 24);
                    HEAP8[$0_1 | 0] = $1_1;
                    HEAP8[$0_1 + 1 | 0] = $1_1 >>> 8;
                    HEAP8[$0_1 + 2 | 0] = $1_1 >>> 16;
                    HEAP8[$0_1 + 3 | 0] = $1_1 >>> 24;
                    HEAP8[$0_1 + 4 | 0] = $3_1;
                    HEAP8[$0_1 + 5 | 0] = $3_1 >>> 8;
                    HEAP8[$0_1 + 6 | 0] = $3_1 >>> 16;
                    HEAP8[$0_1 + 7 | 0] = $3_1 >>> 24;
                    $4($4_1 + 24 | 0, 1, 1);
                    HEAP32[$4_1 + 32 >> 2] = 15;
                    HEAP32[$4_1 + 28 >> 2] = $0_1;
                    HEAP32[$4_1 + 24 >> 2] = 15;
                   }
                   $17($4_1, 1051136, 10);
                  }
                  global$0 = $2_1 + 16 | 0;
                  break block274;
                 }
                 $110(1, 14);
                 wasm2js_trap();
                }
                $110(1, 4);
                wasm2js_trap();
               }
               $110(1, 15);
               wasm2js_trap();
              }
              break block10;
             }
             $8_1 = 0;
             $3_1 = $4_1 + 120 | 0;
             $0_1 = 1;
             while (1) {
              $1_1 = $3_1 + Math_imul($8_1, 112) | 0;
              block275 : {
               if (HEAPU16[$1_1 + 70 >> 1]) {
                break block275
               }
               $2_1 = HEAPU8[$1_1 + 97 | 0];
               if ($2_1 - 11 >>> 0 < 2) {
                break block275
               }
               block276 : {
                switch ($2_1 - 21 | 0) {
                case 0:
                case 2:
                 break block275;
                default:
                 break block276;
                };
               }
               $9_1 = HEAP32[$1_1 + 16 >> 2];
               $2_1 = HEAP32[$1_1 + 20 >> 2];
               if (($9_1 | 0) >= ($2_1 | 0)) {
                break block275
               }
               $9_1 = $9_1 + 12 | 0;
               HEAP32[$1_1 + 16 >> 2] = ($2_1 | 0) < ($9_1 | 0) ? $2_1 : $9_1;
              }
              if (HEAP32[$1_1 + 16 >> 2] <= 0) {
               HEAP32[$1_1 + 16 >> 2] = 1
              }
              $8_1 = 1;
              $1_1 = $0_1;
              $0_1 = 0;
              if ($1_1) {
               continue
              }
              break;
             };
             block277 : {
              if (HEAPU32[$4_1 + 408 >> 2] % 6 | 0) {
               break block277
              }
              $0_1 = HEAP32[$4_1 + 144 >> 2] + 1 | 0;
              $0_1 = ($0_1 | 0) > 0 ? $0_1 : 0;
              HEAP32[$4_1 + 144 >> 2] = ($0_1 | 0) >= 100 ? 100 : $0_1;
              $0_1 = HEAPU8[$4_1 + 193 | 0];
              if ($0_1 >>> 0 > 2) {
               break block277
              }
              $0_1 = HEAP32[$4_1 + 148 >> 2] + Math_imul(HEAP32[($0_1 << 2) + 1051680 >> 2], 20) | 0;
              $0_1 = ($0_1 | 0) > 0 ? $0_1 : 0;
              HEAP32[$4_1 + 148 >> 2] = ($0_1 | 0) >= 1e3 ? 1e3 : $0_1;
             }
             break block10;
            }
            $54($4_1, 0);
            $54($4_1, 1);
            $50($4_1);
            break block10;
           }
           $3_1 = 0;
           $8_1 = 0;
           $6_1 = global$0 - 144 | 0;
           global$0 = $6_1;
           $0_1 = HEAPU8[$4_1 + 437 | 0];
           block278 : {
            if ($0_1) {
             $0_1 = $0_1 - 1 | 0;
             HEAP8[$4_1 + 437 | 0] = $0_1;
             if ((($0_1 & 255) >>> 0) % 3 | 0) {
              break block278
             }
            }
            $54($4_1, 0);
            $54($4_1, 1);
            $50($4_1);
           }
           if (HEAPU16[$4_1 + 422 >> 1] == 62) {
            $1_1 = $4_1 + 120 | 0;
            $3_1 = 1;
            while (1) {
             $0_1 = $1_1 + Math_imul($8_1, 112) | 0;
             block279 : {
              if (HEAP32[$0_1 + 16 >> 2] <= 0) {
               break block279
              }
              if (HEAPU8[$0_1 + 97 | 0] == 14) {
               break block279
              }
              $2_1 = HEAPU8[$4_1 + 329 | 0] != 14;
              if (((HEAPU8[$4_1 + 217 | 0] == 14 ? ($2_1 ? 1 : -1) : $2_1 ? -1 : 0) & 255) != ($8_1 & 255)) {
               break block279
              }
              HEAP16[$0_1 + 106 >> 1] = 0;
              HEAP8[$0_1 + 74 | 0] = 0;
              HEAP16[$0_1 + 54 >> 1] = 0;
              HEAP16[$0_1 + 56 >> 1] = 0;
              HEAP8[$0_1 + 97 | 0] = 13;
              HEAP8[$0_1 + 77 | 0] = 0;
              HEAP32[$0_1 + 36 >> 2] = HEAP32[$0_1 + 36 >> 2] + 1;
             }
             $8_1 = 1;
             $0_1 = $3_1 & 1;
             $3_1 = 0;
             if ($0_1) {
              continue
             }
             break;
            };
           }
           $0_1 = HEAPU16[$4_1 + 174 >> 1] + 1 | 0;
           HEAP16[$4_1 + 174 >> 1] = $0_1 >>> 0 >= 65535 ? 65535 : $0_1;
           $47($4_1, 0, 0);
           $0_1 = HEAPU16[$4_1 + 286 >> 1] + 1 | 0;
           HEAP16[$4_1 + 286 >> 1] = $0_1 >>> 0 >= 65535 ? 65535 : $0_1;
           $47($4_1, 1, 0);
           $0_1 = HEAPU16[$4_1 + 422 >> 1];
           HEAP16[$4_1 + 422 >> 1] = $0_1 - (($0_1 | 0) != 0);
           block287 : {
            block286 : {
             block280 : {
              if ($0_1 >>> 0 >= 2) {
               break block280
              }
              $0_1 = HEAPU8[$4_1 + 429 | 0] == 2 ? 1 : 2;
              if ($0_1 >>> 0 > HEAPU8[$4_1 + 199 | 0]) {
               block282 : {
                if ($0_1 >>> 0 > HEAPU8[$4_1 + 311 | 0]) {
                 $0_1 = HEAPU8[$4_1 + 435 | 0] + 1 | 0;
                 $7_1 = $0_1 >>> 0 >= 255 ? 255 : $0_1;
                 HEAP8[$4_1 + 435 | 0] = $7_1;
                 $13_1 = $4_1 + 48 | 0;
                 $12_1 = $4_1 + 120 | 0;
                 $28_1 = $4_1 + 435 | 0;
                 $8_1 = 1;
                 while (1) {
                  $0_1 = $12_1 + Math_imul($3_1, 112) | 0;
                  $15_1 = HEAPU8[$0_1 + 103 | 0];
                  $14_1 = HEAPU8[$0_1 + 101 | 0];
                  $2_1 = HEAPU8[$0_1 + 98 | 0];
                  $1_1 = $0_1;
                  $1_1 = $0_1;
                  block281 : {
                   if ($8_1 & 1) {
                    $12($6_1 + 80 | 0, $2_1);
                    HEAP32[$6_1 + 16 >> 2] = 0;
                    HEAP32[$6_1 + 20 >> 2] = 0;
                    HEAP8[$6_1 + 24 | 0] = 0;
                    HEAP32[$6_1 + 64 >> 2] = 0;
                    HEAP32[$6_1 + 68 >> 2] = 0;
                    HEAP32[$6_1 + 72 >> 2] = 0;
                    HEAP32[$6_1 + 76 >> 2] = 0;
                    HEAP32[$6_1 + 40 >> 2] = 0;
                    HEAP32[$6_1 + 44 >> 2] = 0;
                    HEAP32[$6_1 + 48 >> 2] = 0;
                    HEAP32[$6_1 + 52 >> 2] = 0;
                    HEAP16[$6_1 + 56 >> 1] = 0;
                    HEAP32[$6_1 + 32 >> 2] = 0;
                    HEAP8[$6_1 + 36 | 0] = 0;
                    HEAP32[$6_1 >> 2] = 0;
                    HEAP16[$6_1 + 4 >> 1] = 0;
                    HEAP32[$6_1 + 8 >> 2] = 0;
                    HEAP8[$6_1 + 12 | 0] = 0;
                    $10_1 = Math_fround(420.0);
                    $2_1 = 1;
                    $0_1 = HEAP32[$6_1 + 80 >> 2];
                    break block281;
                   }
                   $12($6_1 + 80 | 0, $2_1);
                   HEAP32[$6_1 + 16 >> 2] = 0;
                   HEAP32[$6_1 + 20 >> 2] = 0;
                   HEAP8[$6_1 + 24 | 0] = 0;
                   HEAP32[$6_1 + 64 >> 2] = 0;
                   HEAP32[$6_1 + 68 >> 2] = 0;
                   HEAP32[$6_1 + 72 >> 2] = 0;
                   HEAP32[$6_1 + 76 >> 2] = 0;
                   HEAP32[$6_1 + 40 >> 2] = 0;
                   HEAP32[$6_1 + 44 >> 2] = 0;
                   HEAP32[$6_1 + 48 >> 2] = 0;
                   HEAP32[$6_1 + 52 >> 2] = 0;
                   HEAP16[$6_1 + 56 >> 1] = 0;
                   HEAP32[$6_1 + 32 >> 2] = 0;
                   HEAP8[$6_1 + 36 | 0] = 0;
                   HEAP32[$6_1 >> 2] = 0;
                   HEAP16[$6_1 + 4 >> 1] = 0;
                   HEAP32[$6_1 + 8 >> 2] = 0;
                   HEAP8[$6_1 + 12 | 0] = 0;
                   $10_1 = Math_fround(660.0);
                   $2_1 = 255;
                   $0_1 = HEAP32[$6_1 + 80 >> 2];
                  }
                  HEAP32[$1_1 + 20 >> 2] = $0_1;
                  HEAP32[$1_1 + 16 >> 2] = $0_1;
                  HEAP32[$1_1 + 12 >> 2] = 0;
                  HEAP32[$1_1 + 4 >> 2] = 1133772800;
                  HEAP32[$1_1 + 8 >> 2] = 0;
                  HEAPF32[$1_1 >> 2] = $10_1;
                  $0_1 = HEAP32[$6_1 + 68 >> 2];
                  $9_1 = HEAP32[$6_1 + 64 >> 2];
                  HEAP32[$1_1 + 32 >> 2] = $9_1;
                  HEAP32[$1_1 + 36 >> 2] = $0_1;
                  $0_1 = HEAP32[$6_1 + 76 >> 2];
                  $9_1 = HEAP32[$6_1 + 72 >> 2];
                  HEAP32[$1_1 + 40 >> 2] = $9_1;
                  HEAP32[$1_1 + 44 >> 2] = $0_1;
                  $9_1 = HEAP32[$6_1 + 44 >> 2];
                  $0_1 = HEAP32[$6_1 + 40 >> 2];
                  HEAP16[$1_1 + 54 >> 1] = $0_1;
                  HEAP16[$1_1 + 56 >> 1] = $0_1 >>> 16;
                  HEAP16[$1_1 + 58 >> 1] = $9_1;
                  HEAP16[$1_1 + 60 >> 1] = $9_1 >>> 16;
                  $9_1 = HEAP32[$6_1 + 52 >> 2];
                  $0_1 = HEAP32[$6_1 + 48 >> 2];
                  HEAP16[$1_1 + 62 >> 1] = $0_1;
                  HEAP16[$1_1 + 64 >> 1] = $0_1 >>> 16;
                  HEAP16[$1_1 + 66 >> 1] = $9_1;
                  HEAP16[$1_1 + 68 >> 1] = $9_1 >>> 16;
                  HEAP16[$1_1 + 70 >> 1] = HEAPU16[$6_1 + 56 >> 1];
                  HEAP8[$1_1 + 72 | 0] = $2_1;
                  HEAP8[$1_1 + 78 | 0] = HEAPU8[$6_1 + 36 | 0];
                  $0_1 = HEAP32[$6_1 + 32 >> 2];
                  HEAP16[$1_1 + 74 >> 1] = $0_1;
                  HEAP16[$1_1 + 76 >> 1] = $0_1 >>> 16;
                  HEAP32[$1_1 + 80 >> 2] = 0;
                  HEAP8[$1_1 + 104 | 0] = $15_1;
                  HEAP8[$1_1 + 102 | 0] = $14_1;
                  $0_1 = HEAP32[$6_1 + 20 >> 2];
                  $2_1 = HEAP32[$6_1 + 16 >> 2];
                  HEAP32[$1_1 + 84 >> 2] = $2_1;
                  HEAP32[$1_1 + 88 >> 2] = $0_1;
                  HEAP8[$1_1 + 92 | 0] = HEAPU8[$6_1 + 24 | 0];
                  $0_1 = HEAP32[$6_1 + 8 >> 2];
                  HEAP8[$1_1 + 93 | 0] = $0_1;
                  HEAP8[$1_1 + 94 | 0] = $0_1 >>> 8;
                  HEAP8[$1_1 + 95 | 0] = $0_1 >>> 16;
                  HEAP8[$1_1 + 96 | 0] = $0_1 >>> 24;
                  HEAP8[$1_1 + 97 | 0] = HEAPU8[$6_1 + 12 | 0];
                  $0_1 = HEAP32[$6_1 >> 2];
                  HEAP16[$1_1 + 106 >> 1] = $0_1;
                  HEAP16[$1_1 + 108 >> 1] = $0_1 >>> 16;
                  HEAP16[$1_1 + 110 >> 1] = HEAPU16[$6_1 + 4 >> 1];
                  $0_1 = $13_1 + Math_imul($3_1, 36) | 0;
                  HEAP32[$0_1 >> 2] = 0;
                  HEAP32[$0_1 + 4 >> 2] = 0;
                  HEAP32[$0_1 + 8 >> 2] = 0;
                  HEAP32[$0_1 + 12 >> 2] = 0;
                  HEAP32[$0_1 + 16 >> 2] = 0;
                  HEAP32[$0_1 + 20 >> 2] = 0;
                  HEAP32[$0_1 + 24 >> 2] = 0;
                  HEAP16[$0_1 + 34 >> 1] = 0;
                  HEAP16[$0_1 + 28 >> 1] = 14;
                  HEAP16[$0_1 + 30 >> 1] = 0;
                  HEAP16[$0_1 + 32 >> 1] = 0;
                  $3_1 = 1;
                  $0_1 = $8_1 & 1;
                  $8_1 = 0;
                  if ($0_1) {
                   continue
                  }
                  break;
                 };
                 break block282;
                }
                HEAP8[$4_1 + 441 | 0] = 1;
                HEAP8[$4_1 + 430 | 0] = 3;
                $0_1 = $86(6, 1);
                if ($0_1) {
                 $1_1 = HEAPU8[1051385] | HEAPU8[1051386] << 8;
                 HEAP8[$0_1 + 4 | 0] = $1_1;
                 HEAP8[$0_1 + 5 | 0] = $1_1 >>> 8;
                 $1_1 = HEAPU8[1051381] | HEAPU8[1051382] << 8 | (HEAPU8[1051383] << 16 | HEAPU8[1051384] << 24);
                 HEAP8[$0_1 | 0] = $1_1;
                 HEAP8[$0_1 + 1 | 0] = $1_1 >>> 8;
                 HEAP8[$0_1 + 2 | 0] = $1_1 >>> 16;
                 HEAP8[$0_1 + 3 | 0] = $1_1 >>> 24;
                 $4($4_1 + 24 | 0, 1, 1);
                 HEAP32[$4_1 + 32 >> 2] = 6;
                 HEAP32[$4_1 + 28 >> 2] = $0_1;
                 HEAP32[$4_1 + 24 >> 2] = 6;
                 $17($4_1, 1051387, 6);
                 break block280;
                }
                $110(1, 6);
                wasm2js_trap();
               }
               block284 : {
                block283 : {
                 if (!HEAPU8[$4_1 + 427 | 0]) {
                  if (HEAPU8[$4_1 + 337 | 0]) {
                   break block283
                  }
                  break block284;
                 }
                 $0_1 = HEAP32[$4_1 + 260 >> 2];
                 HEAP32[$4_1 + 260 >> 2] = ($0_1 | 0) <= 500 ? 500 : $0_1;
                }
                HEAP32[$4_1 + 148 >> 2] = 1e3;
               }
               HEAP8[$6_1 + 104 | 0] = 0;
               HEAP32[$6_1 + 96 >> 2] = 0;
               HEAP32[$6_1 + 100 >> 2] = 0;
               HEAP32[$6_1 + 88 >> 2] = 0;
               HEAP32[$6_1 + 92 >> 2] = 0;
               HEAP32[$6_1 + 80 >> 2] = 0;
               HEAP32[$6_1 + 84 >> 2] = 0;
               HEAP32[$6_1 + 108 >> 2] = 0;
               HEAP32[$6_1 + 112 >> 2] = 0;
               HEAP32[$6_1 + 116 >> 2] = 0;
               HEAP32[$6_1 + 120 >> 2] = 0;
               HEAP32[$6_1 + 124 >> 2] = 0;
               HEAP32[$6_1 + 128 >> 2] = 0;
               HEAP8[$6_1 + 132 | 0] = 0;
               $0_1 = $6_1 + 80 | 0;
               $149($4_1 + 344 | 0, $0_1, 56);
               HEAP8[$4_1 + 428 | 0] = 0;
               HEAP32[$4_1 + 20 >> 2] = 0;
               HEAP32[$4_1 + 8 >> 2] = 0;
               HEAP8[$4_1 + 430 | 0] = 0;
               HEAP32[$4_1 + 404 >> 2] = 5940;
               HEAP32[$4_1 + 420 >> 2] = 6291456;
               block285 : {
                if (($7_1 & 255) >>> 0 <= 2) {
                 HEAP32[$6_1 + 140 >> 2] = 4;
                 HEAP32[$6_1 + 136 >> 2] = $28_1;
                 $112($0_1, 1048796, $6_1 + 136 | 0);
                 $8_1 = HEAP32[$6_1 + 80 >> 2];
                 $1_1 = HEAP32[$6_1 + 84 >> 2];
                 $3_1 = HEAP32[$6_1 + 88 >> 2];
                 break block285;
                }
                $8_1 = 11;
                $1_1 = $86(11, 1);
                if ($1_1) {
                 $0_1 = HEAPU8[1051191] | HEAPU8[1051192] << 8 | (HEAPU8[1051193] << 16 | HEAPU8[1051194] << 24);
                 HEAP8[$1_1 + 7 | 0] = $0_1;
                 HEAP8[$1_1 + 8 | 0] = $0_1 >>> 8;
                 HEAP8[$1_1 + 9 | 0] = $0_1 >>> 16;
                 HEAP8[$1_1 + 10 | 0] = $0_1 >>> 24;
                 $3_1 = HEAPU8[1051188] | HEAPU8[1051189] << 8 | (HEAPU8[1051190] << 16 | HEAPU8[1051191] << 24);
                 $0_1 = HEAPU8[1051184] | HEAPU8[1051185] << 8 | (HEAPU8[1051186] << 16 | HEAPU8[1051187] << 24);
                 HEAP8[$1_1 | 0] = $0_1;
                 HEAP8[$1_1 + 1 | 0] = $0_1 >>> 8;
                 HEAP8[$1_1 + 2 | 0] = $0_1 >>> 16;
                 HEAP8[$1_1 + 3 | 0] = $0_1 >>> 24;
                 HEAP8[$1_1 + 4 | 0] = $3_1;
                 HEAP8[$1_1 + 5 | 0] = $3_1 >>> 8;
                 HEAP8[$1_1 + 6 | 0] = $3_1 >>> 16;
                 HEAP8[$1_1 + 7 | 0] = $3_1 >>> 24;
                 $3_1 = 11;
                 break block285;
                }
                $110(1, 11);
                wasm2js_trap();
               }
               $4($4_1 + 24 | 0, 1, 1);
               HEAP32[$4_1 + 32 >> 2] = $3_1;
               HEAP32[$4_1 + 28 >> 2] = $1_1;
               HEAP32[$4_1 + 24 >> 2] = $8_1;
               $17($4_1, 1051136, 10);
               break block280;
              }
              HEAP8[$4_1 + 441 | 0] = 0;
              HEAP8[$4_1 + 430 | 0] = 3;
              $0_1 = $86(8, 1);
              if (!$0_1) {
               break block286
              }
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
              $17($4_1, 1051393, 7);
             }
             global$0 = $6_1 + 144 | 0;
             break block287;
            }
            $110(1, 8);
            wasm2js_trap();
           }
           break block10;
          }
          $0_1 = HEAPU16[$4_1 + 422 >> 1];
          $1_1 = HEAPU8[$4_1 + 435 | 0];
          block288 : {
           if (($1_1 | 0) != 1) {
            break block288
           }
           if (((($1_1 | 0) == 1 ? 111 : 95) | 0) != ($0_1 | 0)) {
            break block288
           }
           $17($4_1, 1051136, 10);
           $0_1 = HEAPU16[$4_1 + 422 >> 1];
          }
          block290 : {
           block289 : {
            if (($0_1 | 0) == 36) {
             $0_1 = $86(6, 1);
             if (!$0_1) {
              break block289
             }
             $1_1 = HEAPU8[1051150] | HEAPU8[1051151] << 8;
             HEAP8[$0_1 + 4 | 0] = $1_1;
             HEAP8[$0_1 + 5 | 0] = $1_1 >>> 8;
             $1_1 = HEAPU8[1051146] | HEAPU8[1051147] << 8 | (HEAPU8[1051148] << 16 | HEAPU8[1051149] << 24);
             HEAP8[$0_1 | 0] = $1_1;
             HEAP8[$0_1 + 1 | 0] = $1_1 >>> 8;
             HEAP8[$0_1 + 2 | 0] = $1_1 >>> 16;
             HEAP8[$0_1 + 3 | 0] = $1_1 >>> 24;
             $4($4_1 + 24 | 0, 1, 1);
             HEAP32[$4_1 + 32 >> 2] = 6;
             HEAP32[$4_1 + 28 >> 2] = $0_1;
             HEAP32[$4_1 + 24 >> 2] = 6;
             $17($4_1, 1051152, 11);
             $0_1 = HEAPU16[$4_1 + 422 >> 1];
            }
            HEAP16[$4_1 + 422 >> 1] = $0_1 - (($0_1 | 0) != 0);
            if ($0_1 >>> 0 <= 1) {
             HEAP32[$4_1 + 32 >> 2] = 0;
             HEAP8[$4_1 + 430 | 0] = 1;
            }
            break block290;
           }
           $110(1, 6);
           wasm2js_trap();
          }
          break block10;
         }
         $1_1 = HEAP32[$4_1 + 400 >> 2];
         $1_1 = ($1_1 | 0) <= -100 ? -100 : $1_1;
         $1_1 = ($1_1 | 0) >= 100 ? 100 : $1_1;
         HEAP32[$4_1 + 400 >> 2] = $1_1;
         if (HEAPU16[$4_1 + 420 >> 1] <= 149) {
          $2_1 = $1_1;
          $1_1 = $1_1 >> 31;
          if (($2_1 ^ $1_1) - $1_1 >>> 0 < 100) {
           break block10
          }
         }
         HEAP16[$4_1 + 420 >> 1] = 0;
         $18($4_1, 5, $10_1, Math_fround(146.0), 24);
         $17($4_1, 1051634, 9);
         $2_1 = HEAP32[$4_1 + 400 >> 2];
         $1_1 = $2_1 >> 31;
         $2_1 = ($1_1 ^ $2_1) - $1_1 | 0;
         $1_1 = ($2_1 | 0) > 4 ? 120 : 40;
         $3_1 = $4_1 + 344 | 0;
         while (1) {
          block292 : {
           block291 : {
            if (($2_1 | 0) < 5) {
             break block291
            }
            $9_1 = HEAP32[$4_1 + 400 >> 2];
            if (!($14_1 & 1 ? ($9_1 | 0) > 0 : ($9_1 | 0) < 0)) {
             break block291
            }
            $0_1 = $3_1 + Math_imul($0_1, 28) | 0;
            HEAP16[$0_1 + 18 >> 1] = 36;
            $6_1 = $0_1;
            $9_1 = HEAP32[$0_1 + 4 >> 2] / 2 | 0;
            $0_1 = HEAP32[$0_1 >> 2];
            HEAP32[$6_1 >> 2] = ($0_1 | 0) < ($9_1 | 0) ? $9_1 : $0_1;
            break block292;
           }
           $58($4_1, $0_1);
           $0_1 = $32_1 + Math_imul($0_1, 112) | 0;
           HEAP32[$0_1 + 44 >> 2] = $1_1;
           HEAP8[$0_1 + 97 | 0] = 12;
           HEAP8[$0_1 + 80 | 0] = 10;
           HEAP32[$0_1 + 68 >> 2] = 2621441;
           HEAP32[$0_1 + 40 >> 2] = $1_1;
           HEAP16[$0_1 + 106 >> 1] = 0;
           HEAP8[$0_1 + 74 | 0] = 0;
           HEAP16[$0_1 + 54 >> 1] = 0;
           HEAP16[$0_1 + 56 >> 1] = 0;
           HEAP8[$0_1 + 110 | 0] = 0;
           HEAP16[$0_1 + 76 >> 1] = 4;
           HEAP32[$0_1 + 12 >> 2] = -1056964608;
           HEAP32[$0_1 + 36 >> 2] = HEAP32[$0_1 + 36 >> 2] + 1;
           HEAPF32[$0_1 + 8 >> 2] = $10_1 <= HEAPF32[$0_1 >> 2] ? Math_fround(8.0) : Math_fround(-8.0);
           $9_1 = $0_1;
           $0_1 = HEAP32[$0_1 + 16 >> 2] - $1_1 | 0;
           HEAP32[$9_1 + 16 >> 2] = ($0_1 | 0) <= 1 ? 1 : $0_1;
          }
          $0_1 = 1;
          $9_1 = $14_1 & 1;
          $14_1 = 0;
          if ($9_1) {
           continue
          }
          break;
         };
         HEAP8[$4_1 + 438 | 0] = 20;
         HEAP32[$4_1 + 400 >> 2] = 0;
         HEAP8[$4_1 + 436 | 0] = 14;
        }
        global$0 = $5_1 + 496 | 0;
        $1($44_1 + 4 | 0, $4_1);
        HEAP32[$43_1 >> 2] = HEAP32[$43_1 >> 2] + 1;
        $0_1 = HEAP32[$44_1 + 4 >> 2];
        if (($0_1 | 0) == -1) {
         break block1
        }
       }
       $3_1 = HEAP32[$44_1 + 12 >> 2];
       HEAP32[$55_1 + 4 >> 2] = HEAP32[$44_1 + 8 >> 2];
       HEAP32[$55_1 + 8 >> 2] = $3_1;
       HEAP32[$55_1 >> 2] = $0_1;
       global$0 = $44_1 + 16 | 0;
       break block293;
      }
      $134(1050384);
      wasm2js_trap();
     }
     $110(1, 2);
     wasm2js_trap();
    }
    $93();
    wasm2js_trap();
   }
   $0_1 = $3(HEAP32[$33_1 + 20 >> 2], HEAP32[$33_1 + 24 >> 2]);
   $4($55_1, 1, 1);
  }
  global$0 = $33_1 + 48 | 0;
  return $0_1 | 0;
 }
 
 function $81() {
  return $3(1053048, 21) | 0;
 }
 
 function $82($0_1, $1_1, $2_1, $3_1) {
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
             $2_1 = $87($2_1, $3_1);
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
              if (($5_1 | 0) == HEAP32[265158]) {
               break block5
              }
              if (($5_1 | 0) != HEAP32[265157]) {
               $8_1 = HEAP32[$5_1 + 4 >> 2];
               if ($8_1 & 2) {
                break block4
               }
               $8_1 = $8_1 & -8;
               $4_1 = $8_1 + $4_1 | 0;
               if ($4_1 >>> 0 < $1_1 >>> 0) {
                break block4
               }
               $90($5_1, $8_1);
               $5_1 = $4_1 - $1_1 | 0;
               if ($5_1 >>> 0 >= 16) {
                HEAP32[$6_1 >> 2] = $1_1 | HEAP32[$6_1 >> 2] & 1 | 2;
                $1_1 = $1_1 + $7_1 | 0;
                HEAP32[$1_1 + 4 >> 2] = $5_1 | 3;
                $4_1 = $4_1 + $7_1 | 0;
                HEAP32[$4_1 + 4 >> 2] = HEAP32[$4_1 + 4 >> 2] | 1;
                $91($1_1, $5_1);
                break block6;
               }
               HEAP32[$6_1 >> 2] = $4_1 | HEAP32[$6_1 >> 2] & 1 | 2;
               $1_1 = $4_1 + $7_1 | 0;
               HEAP32[$1_1 + 4 >> 2] = HEAP32[$1_1 + 4 >> 2] | 1;
               break block6;
              }
              $4_1 = $4_1 + HEAP32[265155] | 0;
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
              HEAP32[265157] = $1_1;
              HEAP32[265155] = $5_1;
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
             $91($1_1, $4_1);
             break block6;
            }
            $4_1 = $4_1 + HEAP32[265156] | 0;
            if ($4_1 >>> 0 > $1_1 >>> 0) {
             break block8
            }
            break block4;
           }
           $3_1 = $1_1 >>> 0 > $3_1 >>> 0 ? $3_1 : $1_1;
           if ($3_1) {
            $149($2_1, $0_1, $3_1)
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
           $117(1056084, 46, 1056132);
           wasm2js_trap();
          }
          $117(1056020, 46, 1056068);
          wasm2js_trap();
         }
         $117(1056084, 46, 1056132);
         wasm2js_trap();
        }
        $117(1056020, 46, 1056068);
        wasm2js_trap();
       }
       HEAP32[$6_1 >> 2] = $1_1 | $8_1 & 1 | 2;
       $5_1 = $1_1 + $7_1 | 0;
       $1_1 = $4_1 - $1_1 | 0;
       HEAP32[$5_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[265156] = $1_1;
       HEAP32[265158] = $5_1;
      }
      if (!$7_1) {
       break block4
      }
      break block2;
     }
     $1_1 = $88($3_1);
     if (!$1_1) {
      break block3
     }
     $2_1 = HEAP32[$6_1 >> 2];
     $2_1 = ($2_1 & 3 ? -4 : -8) + ($2_1 & -8) | 0;
     $2_1 = $2_1 >>> 0 > $3_1 >>> 0 ? $3_1 : $2_1;
     if ($2_1) {
      $149($1_1, $0_1, $2_1)
     }
     $2_1 = $1_1;
    }
    $89($0_1);
   }
   $0_1 = $2_1;
  }
  return $0_1;
 }
 
 function $83($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $4_1 = $2_1;
  $2_1 = $1_1 + $2_1 | 0;
  if ($4_1 >>> 0 > $2_1 >>> 0) {
   $110(0, 0);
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
       $1_1 = $82($8_1, $6_1, 1, $2_1);
       break block1;
      }
      if (!$2_1) {
       $1_1 = 1;
       break block2;
      }
      $1_1 = $86($2_1, 1);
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
   $110(HEAP32[$3_1 + 8 >> 2], HEAP32[$3_1 + 12 >> 2]);
   wasm2js_trap();
  }
  $1_1 = HEAP32[$3_1 + 8 >> 2];
  HEAP32[$0_1 >> 2] = $4_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $3_1 + 16 | 0;
 }
 
 function $84($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $5_1 = global$0 - 32 | 0;
  global$0 = $5_1;
  $7_1 = HEAP32[265050];
  HEAP32[265050] = $7_1 + 1;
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
          if (HEAPU8[1060180]) {
           break block
          }
          HEAP8[1060180] = 1;
          HEAP32[265044] = HEAP32[265044] + 1;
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
        $6_1 = HEAP32[265047];
        if (($6_1 | 0) < 0) {
         break block1
        }
        $7_1 = $6_1 + 1 | 0;
        if (($6_1 | 0) > ($7_1 | 0)) {
         break block4
        }
        HEAP32[265047] = $7_1;
        if (!HEAP32[265048]) {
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
        FUNCTION_TABLE[HEAP32[HEAP32[265049] + 20 >> 2]](HEAP32[265048], $5_1 + 16 | 0);
        break block5;
       }
       FUNCTION_TABLE[HEAP32[$1_1 + 24 >> 2]]($5_1, $0_1);
       wasm2js_trap();
      }
      $0_1 = HEAP32[265047];
      HEAP32[265047] = $0_1 - 1;
      if (($0_1 | 0) <= 0) {
       break block6
      }
      HEAP8[1060180] = 0;
      if ($3_1) {
       break block7
      }
     }
     wasm2js_trap();
    }
    $0_1 = global$0 - 16 | 0;
    global$0 = $0_1;
    HEAP32[$0_1 + 4 >> 2] = 28;
    HEAP32[$0_1 >> 2] = 1056148;
    HEAP32[$0_1 + 8 >> 2] = $0_1;
    HEAP32[$0_1 + 12 >> 2] = 35;
    $122(1049077, $0_1 + 8 | 0, 1056176);
    wasm2js_trap();
   }
   $122(1056236, 77, 1056276);
   wasm2js_trap();
  }
  wasm2js_trap();
 }
 
 function $85($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP8[1060656] = 1;
 }
 
 function $86($0_1, $1_1) {
  if ($1_1 >>> 0 >= 9) {
   return $87($1_1, $0_1)
  }
  return $88($0_1);
 }
 
 function $87($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $0_1 = $0_1 >>> 0 <= 16 ? 16 : $0_1;
  block : {
   if (-65587 - $0_1 >>> 0 <= $1_1 >>> 0) {
    break block
   }
   $4_1 = $1_1 >>> 0 < 11 ? 16 : $1_1 + 11 & -8;
   $2_1 = $88(($4_1 + $0_1 | 0) + 12 | 0);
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
     $91($1_1, $2_1);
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
    $91($1_1, $4_1);
   }
   $3_1 = $0_1 + 8 | 0;
  }
  return $3_1;
 }
 
 function $88($0_1) {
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
      $8_1 = HEAP32[265154];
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
          $4_1 = HEAP32[265153];
          $5_1 = $0_1 >>> 0 < 11 ? 16 : $0_1 + 11 & 504;
          $0_1 = $5_1 >>> 3 | 0;
          $1_1 = $4_1 >>> $0_1 | 0;
          if ($1_1 & 3) {
           $6_1 = $0_1 + (($1_1 ^ -1) & 1) | 0;
           $1_1 = $6_1 << 3;
           $0_1 = $1_1 + 1060348 | 0;
           $2_1 = HEAP32[$1_1 + 1060356 >> 2];
           $3_1 = HEAP32[$2_1 + 8 >> 2];
           if (($0_1 | 0) == ($3_1 | 0)) {
            break block3
           }
           HEAP32[$3_1 + 12 >> 2] = $0_1;
           HEAP32[$0_1 + 8 >> 2] = $3_1;
           break block4;
          }
          if (HEAPU32[265155] >= $5_1 >>> 0) {
           break block1
          }
          if ($1_1) {
           break block5
          }
          $0_1 = HEAP32[265154];
          if (!$0_1) {
           break block1
          }
          if ($0_1) {
           $0_1 = 31 - Math_clz32($0_1 - 1 ^ $0_1) | 0
          } else {
           $0_1 = 32
          }
          $1_1 = HEAP32[($0_1 << 2) + 1060204 >> 2];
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
            $1_1 = (HEAP32[$2_1 + 28 >> 2] << 2) + 1060204 | 0;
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
         (wasm2js_i32$0 = 1060612, wasm2js_i32$1 = __wasm_rotl_i32($6_1) & $4_1), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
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
       $2_1 = $1_1 + 1060348 | 0;
       $0_1 = HEAP32[$1_1 + 1060356 >> 2];
       $3_1 = HEAP32[$0_1 + 8 >> 2];
       block12 : {
        if (($2_1 | 0) != ($3_1 | 0)) {
         HEAP32[$3_1 + 12 >> 2] = $2_1;
         HEAP32[$2_1 + 8 >> 2] = $3_1;
         break block12;
        }
        (wasm2js_i32$0 = 1060612, wasm2js_i32$1 = __wasm_rotl_i32($6_1) & $4_1), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
       }
       HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
       $7_1 = $0_1 + $5_1 | 0;
       $6_1 = $1_1 - $5_1 | 0;
       HEAP32[$7_1 + 4 >> 2] = $6_1 | 1;
       HEAP32[$0_1 + $1_1 >> 2] = $6_1;
       $2_1 = HEAP32[265155];
       if ($2_1) {
        $1_1 = HEAP32[265157];
        $4_1 = HEAP32[265153];
        $3_1 = 1 << ($2_1 >>> 3);
        block13 : {
         if (!($4_1 & $3_1)) {
          HEAP32[265153] = $3_1 | $4_1;
          $3_1 = ($2_1 & -8) + 1060348 | 0;
          $4_1 = $3_1;
          break block13;
         }
         $2_1 = $2_1 & -8;
         $4_1 = $2_1 + 1060348 | 0;
         $3_1 = HEAP32[$2_1 + 1060356 >> 2];
        }
        HEAP32[$4_1 + 8 >> 2] = $1_1;
        HEAP32[$3_1 + 12 >> 2] = $1_1;
        HEAP32[$1_1 + 12 >> 2] = $4_1;
        HEAP32[$1_1 + 8 >> 2] = $3_1;
       }
       $0_1 = $0_1 + 8 | 0;
       HEAP32[265157] = $7_1;
       HEAP32[265155] = $6_1;
       break block;
      }
      (wasm2js_i32$0 = 1060616, wasm2js_i32$1 = HEAP32[265154] & __wasm_rotl_i32(HEAP32[$2_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
     }
     block16 : {
      block14 : {
       if ($3_1 >>> 0 >= 16) {
        HEAP32[$2_1 + 4 >> 2] = $5_1 | 3;
        $6_1 = $2_1 + $5_1 | 0;
        HEAP32[$6_1 + 4 >> 2] = $3_1 | 1;
        HEAP32[$3_1 + $6_1 >> 2] = $3_1;
        $1_1 = HEAP32[265155];
        if (!$1_1) {
         break block14
        }
        $0_1 = HEAP32[265157];
        $4_1 = HEAP32[265153];
        $7_1 = 1 << ($1_1 >>> 3);
        block15 : {
         if (!($4_1 & $7_1)) {
          HEAP32[265153] = $4_1 | $7_1;
          $4_1 = ($1_1 & -8) + 1060348 | 0;
          $1_1 = $4_1;
          break block15;
         }
         $4_1 = $1_1 & -8;
         $1_1 = $4_1 + 1060348 | 0;
         $4_1 = HEAP32[$4_1 + 1060356 >> 2];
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
      HEAP32[265157] = $6_1;
      HEAP32[265155] = $3_1;
     }
     $0_1 = $2_1 + 8 | 0;
     if (!$0_1) {
      break block1
     }
     break block;
    }
    $3_1 = 0 - $5_1 | 0;
    $2_1 = HEAP32[($7_1 << 2) + 1060204 >> 2];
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
       $0_1 = HEAP32[($0_1 << 2) + 1060204 >> 2];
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
    $0_1 = HEAP32[265155];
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
      $2_1 = (HEAP32[$1_1 + 28 >> 2] << 2) + 1060204 | 0;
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
     (wasm2js_i32$0 = 1060616, wasm2js_i32$1 = HEAP32[265154] & __wasm_rotl_i32(HEAP32[$1_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
    }
    block26 : {
     if ($3_1 >>> 0 >= 16) {
      HEAP32[$1_1 + 4 >> 2] = $5_1 | 3;
      $0_1 = $1_1 + $5_1 | 0;
      HEAP32[$0_1 + 4 >> 2] = $3_1 | 1;
      HEAP32[$0_1 + $3_1 >> 2] = $3_1;
      if ($3_1 >>> 0 >= 256) {
       $92($0_1, $3_1);
       break block26;
      }
      $2_1 = HEAP32[265153];
      $4_1 = 1 << ($3_1 >>> 3);
      block27 : {
       if (!($2_1 & $4_1)) {
        HEAP32[265153] = $2_1 | $4_1;
        $3_1 = ($3_1 & 248) + 1060348 | 0;
        $2_1 = $3_1;
        break block27;
       }
       $4_1 = $3_1 & 248;
       $2_1 = $4_1 + 1060348 | 0;
       $3_1 = HEAP32[$4_1 + 1060356 >> 2];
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
        $1_1 = HEAP32[265155];
        if ($1_1 >>> 0 < $5_1 >>> 0) {
         $0_1 = HEAP32[265156];
         if ($0_1 >>> 0 <= $5_1 >>> 0) {
          $0_1 = $9_1 + 4 | 0;
          block29 : {
           block28 : {
            $1_1 = $5_1 + 65583 & -65536;
            if (!$1_1) {
             break block28
            }
            $4_1 = HEAPU8[1060657];
            HEAP8[1060657] = 1;
            $2_1 = 1060672;
            if ($1_1 >>> 0 > 53440) {
             break block28
            }
            if ($4_1) {
             break block28
            }
            $3_1 = 53440;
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
          $0_1 = $4_1 + HEAP32[265159] | 0;
          HEAP32[265159] = $0_1;
          $2_1 = HEAP32[265160];
          HEAP32[265160] = $0_1 >>> 0 > $2_1 >>> 0 ? $0_1 : $2_1;
          block31 : {
           block30 : {
            $2_1 = HEAP32[265158];
            if ($2_1) {
             $0_1 = 1060332;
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
            $0_1 = HEAP32[265162];
            if (!($0_1 >>> 0 <= $1_1 >>> 0 ? $0_1 : 0)) {
             HEAP32[265162] = $1_1
            }
            HEAP32[265163] = 4095;
            HEAP32[265086] = $6_1;
            HEAP32[265084] = $4_1;
            HEAP32[265083] = $1_1;
            HEAP32[265090] = 1060348;
            HEAP32[265092] = 1060356;
            HEAP32[265089] = 1060348;
            HEAP32[265094] = 1060364;
            HEAP32[265091] = 1060356;
            HEAP32[265096] = 1060372;
            HEAP32[265093] = 1060364;
            HEAP32[265098] = 1060380;
            HEAP32[265095] = 1060372;
            HEAP32[265100] = 1060388;
            HEAP32[265097] = 1060380;
            HEAP32[265102] = 1060396;
            HEAP32[265099] = 1060388;
            HEAP32[265104] = 1060404;
            HEAP32[265101] = 1060396;
            HEAP32[265106] = 1060412;
            HEAP32[265103] = 1060404;
            HEAP32[265105] = 1060412;
            HEAP32[265108] = 1060420;
            HEAP32[265107] = 1060420;
            HEAP32[265110] = 1060428;
            HEAP32[265109] = 1060428;
            HEAP32[265112] = 1060436;
            HEAP32[265111] = 1060436;
            HEAP32[265114] = 1060444;
            HEAP32[265113] = 1060444;
            HEAP32[265116] = 1060452;
            HEAP32[265115] = 1060452;
            HEAP32[265118] = 1060460;
            HEAP32[265117] = 1060460;
            HEAP32[265120] = 1060468;
            HEAP32[265119] = 1060468;
            HEAP32[265122] = 1060476;
            HEAP32[265124] = 1060484;
            HEAP32[265121] = 1060476;
            HEAP32[265126] = 1060492;
            HEAP32[265123] = 1060484;
            HEAP32[265128] = 1060500;
            HEAP32[265125] = 1060492;
            HEAP32[265130] = 1060508;
            HEAP32[265127] = 1060500;
            HEAP32[265132] = 1060516;
            HEAP32[265129] = 1060508;
            HEAP32[265134] = 1060524;
            HEAP32[265131] = 1060516;
            HEAP32[265136] = 1060532;
            HEAP32[265133] = 1060524;
            HEAP32[265138] = 1060540;
            HEAP32[265135] = 1060532;
            HEAP32[265140] = 1060548;
            HEAP32[265137] = 1060540;
            HEAP32[265142] = 1060556;
            HEAP32[265139] = 1060548;
            HEAP32[265144] = 1060564;
            HEAP32[265141] = 1060556;
            HEAP32[265146] = 1060572;
            HEAP32[265143] = 1060564;
            HEAP32[265148] = 1060580;
            HEAP32[265145] = 1060572;
            HEAP32[265150] = 1060588;
            HEAP32[265147] = 1060580;
            HEAP32[265152] = 1060596;
            HEAP32[265149] = 1060588;
            $0_1 = $1_1 + 15 & -8;
            $2_1 = $0_1 - 8 | 0;
            HEAP32[265158] = $2_1;
            HEAP32[265151] = 1060596;
            $4_1 = $4_1 - 40 | 0;
            $0_1 = ($4_1 + ($1_1 - $0_1 | 0) | 0) + 8 | 0;
            HEAP32[265156] = $0_1;
            HEAP32[$2_1 + 4 >> 2] = $0_1 | 1;
            HEAP32[($1_1 + $4_1 | 0) + 4 >> 2] = 40;
            HEAP32[265161] = 2097152;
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
          $0_1 = HEAP32[265162];
          HEAP32[265162] = $0_1 >>> 0 < $1_1 >>> 0 ? $0_1 : $1_1;
          $3_1 = $1_1 + $4_1 | 0;
          $0_1 = 1060332;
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
           $0_1 = 1060332;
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
           HEAP32[265158] = $3_1;
           $8_1 = $4_1 - 40 | 0;
           $0_1 = ($8_1 + ($1_1 - $0_1 | 0) | 0) + 8 | 0;
           HEAP32[265156] = $0_1;
           HEAP32[$3_1 + 4 >> 2] = $0_1 | 1;
           HEAP32[($1_1 + $8_1 | 0) + 4 >> 2] = 40;
           HEAP32[265161] = 2097152;
           $0_1 = ($7_1 - 32 & -8) - 8 | 0;
           $3_1 = $0_1 >>> 0 < $2_1 + 16 >>> 0 ? $2_1 : $0_1;
           HEAP32[$3_1 + 4 >> 2] = 27;
           $8_1 = HEAP32[265084];
           $11_1 = HEAP32[265083];
           $0_1 = HEAP32[265086];
           $10_1 = $3_1 + 16 | 0;
           HEAP32[$10_1 >> 2] = HEAP32[265085];
           HEAP32[$10_1 + 4 >> 2] = $0_1;
           $0_1 = $3_1 + 8 | 0;
           HEAP32[$0_1 >> 2] = $11_1;
           HEAP32[$0_1 + 4 >> 2] = $8_1;
           HEAP32[265086] = $6_1;
           HEAP32[265084] = $4_1;
           HEAP32[265083] = $1_1;
           HEAP32[265085] = $0_1;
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
            $92($2_1, $0_1);
            break block32;
           }
           $1_1 = HEAP32[265153];
           $4_1 = 1 << ($0_1 >>> 3);
           block37 : {
            if (!($1_1 & $4_1)) {
             HEAP32[265153] = $1_1 | $4_1;
             $0_1 = ($0_1 & 248) + 1060348 | 0;
             $1_1 = $0_1;
             break block37;
            }
            $0_1 = $0_1 & 248;
            $1_1 = $0_1 + 1060348 | 0;
            $0_1 = HEAP32[$0_1 + 1060356 >> 2];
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
          if (HEAP32[265158] == ($3_1 | 0)) {
           break block38
          }
          if (HEAP32[265157] == ($3_1 | 0)) {
           break block39
          }
          $2_1 = HEAP32[$3_1 + 4 >> 2];
          if (($2_1 & 3) == 1) {
           $1_1 = $2_1 & -8;
           $90($3_1, $1_1);
           $5_1 = $1_1 + $5_1 | 0;
           $3_1 = $1_1 + $3_1 | 0;
           $2_1 = HEAP32[$3_1 + 4 >> 2];
          }
          HEAP32[$3_1 + 4 >> 2] = $2_1 & -2;
          HEAP32[$0_1 + 4 >> 2] = $5_1 | 1;
          HEAP32[$0_1 + $5_1 >> 2] = $5_1;
          if ($5_1 >>> 0 >= 256) {
           $92($0_1, $5_1);
           break block40;
          }
          $1_1 = HEAP32[265153];
          $2_1 = 1 << ($5_1 >>> 3);
          block41 : {
           if (!($1_1 & $2_1)) {
            HEAP32[265153] = $1_1 | $2_1;
            $5_1 = ($5_1 & 248) + 1060348 | 0;
            $3_1 = $5_1;
            break block41;
           }
           $1_1 = $5_1 & 248;
           $3_1 = $1_1 + 1060348 | 0;
           $5_1 = HEAP32[$1_1 + 1060356 >> 2];
          }
          HEAP32[$3_1 + 8 >> 2] = $0_1;
          HEAP32[$5_1 + 12 >> 2] = $0_1;
          HEAP32[$0_1 + 12 >> 2] = $3_1;
          HEAP32[$0_1 + 8 >> 2] = $5_1;
          break block40;
         }
         $1_1 = $0_1 - $5_1 | 0;
         HEAP32[265156] = $1_1;
         $0_1 = HEAP32[265158];
         $2_1 = $0_1 + $5_1 | 0;
         HEAP32[265158] = $2_1;
         HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
         HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
         $0_1 = $0_1 + 8 | 0;
         break block;
        }
        $0_1 = HEAP32[265157];
        $2_1 = $1_1 - $5_1 | 0;
        block42 : {
         if ($2_1 >>> 0 <= 15) {
          HEAP32[265157] = 0;
          HEAP32[265155] = 0;
          HEAP32[$0_1 + 4 >> 2] = $1_1 | 3;
          $1_1 = $0_1 + $1_1 | 0;
          HEAP32[$1_1 + 4 >> 2] = HEAP32[$1_1 + 4 >> 2] | 1;
          break block42;
         }
         HEAP32[265155] = $2_1;
         $4_1 = $0_1 + $5_1 | 0;
         HEAP32[265157] = $4_1;
         HEAP32[$4_1 + 4 >> 2] = $2_1 | 1;
         HEAP32[$0_1 + $1_1 >> 2] = $2_1;
         HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
        }
        $0_1 = $0_1 + 8 | 0;
        break block;
       }
       HEAP32[$0_1 + 4 >> 2] = $4_1 + $7_1;
       $0_1 = HEAP32[265158];
       $1_1 = $0_1 + 15 & -8;
       $2_1 = $1_1 - 8 | 0;
       HEAP32[265158] = $2_1;
       $4_1 = $4_1 + HEAP32[265156] | 0;
       $1_1 = ($4_1 + ($0_1 - $1_1 | 0) | 0) + 8 | 0;
       HEAP32[265156] = $1_1;
       HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[($0_1 + $4_1 | 0) + 4 >> 2] = 40;
       HEAP32[265161] = 2097152;
       break block32;
      }
      HEAP32[265158] = $0_1;
      $1_1 = HEAP32[265156] + $5_1 | 0;
      HEAP32[265156] = $1_1;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      break block40;
     }
     HEAP32[265157] = $0_1;
     $1_1 = HEAP32[265155] + $5_1 | 0;
     HEAP32[265155] = $1_1;
     HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
     HEAP32[$0_1 + $1_1 >> 2] = $1_1;
    }
    $0_1 = $4_1 + 8 | 0;
    break block;
   }
   $0_1 = 0;
   $1_1 = HEAP32[265156];
   if ($1_1 >>> 0 <= $5_1 >>> 0) {
    break block
   }
   $1_1 = $1_1 - $5_1 | 0;
   HEAP32[265156] = $1_1;
   $0_1 = HEAP32[265158];
   $2_1 = $0_1 + $5_1 | 0;
   HEAP32[265158] = $2_1;
   HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
   HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
   $0_1 = $0_1 + 8 | 0;
  }
  global$0 = $9_1 + 16 | 0;
  return $0_1;
 }
 
 function $89($0_1) {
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
    if (($1_1 | 0) == HEAP32[265157]) {
     if ((HEAP32[$2_1 + 4 >> 2] & 3) != 3) {
      break block
     }
     HEAP32[265155] = $0_1;
     HEAP32[$2_1 + 4 >> 2] = HEAP32[$2_1 + 4 >> 2] & -2;
     HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
     HEAP32[$2_1 >> 2] = $0_1;
     return;
    }
    $90($1_1, $3_1);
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
           if (($2_1 | 0) == HEAP32[265158]) {
            break block2
           }
           if (($2_1 | 0) == HEAP32[265157]) {
            break block3
           }
           $4_1 = $2_1;
           $2_1 = $3_1 & -8;
           $90($4_1, $2_1);
           $0_1 = $0_1 + $2_1 | 0;
           HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
           HEAP32[$0_1 + $1_1 >> 2] = $0_1;
           if (HEAP32[265157] != ($1_1 | 0)) {
            break block4
           }
           HEAP32[265155] = $0_1;
           return;
          }
          HEAP32[$2_1 + 4 >> 2] = $3_1 & -2;
          HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
          HEAP32[$0_1 + $1_1 >> 2] = $0_1;
         }
         if ($0_1 >>> 0 < 256) {
          break block5
         }
         $92($1_1, $0_1);
         $0_1 = HEAP32[265163] - 1 | 0;
         HEAP32[265163] = $0_1;
         if ($0_1) {
          break block1
         }
         $0_1 = HEAP32[265085];
         if ($0_1) {
          break block6
         }
         $0_1 = 4095;
         break block7;
        }
        HEAP32[265158] = $1_1;
        $0_1 = HEAP32[265156] + $0_1 | 0;
        HEAP32[265156] = $0_1;
        HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
        if (HEAP32[265157] == ($1_1 | 0)) {
         HEAP32[265155] = 0;
         HEAP32[265157] = 0;
        }
        $2_1 = HEAP32[265161];
        if ($2_1 >>> 0 >= $0_1 >>> 0) {
         break block1
        }
        $0_1 = HEAP32[265158];
        if (!$0_1) {
         break block1
        }
        $3_1 = HEAP32[265156];
        if ($3_1 >>> 0 < 41) {
         break block8
        }
        $1_1 = 1060332;
        while (1) {
         $4_1 = HEAP32[$1_1 >> 2];
         if ($0_1 >>> 0 >= $4_1 >>> 0 & $0_1 >>> 0 < HEAP32[$1_1 + 4 >> 2] + $4_1 >>> 0) {
          break block8
         }
         $1_1 = HEAP32[$1_1 + 8 >> 2];
         continue;
        };
       }
       HEAP32[265157] = $1_1;
       $0_1 = HEAP32[265155] + $0_1 | 0;
       HEAP32[265155] = $0_1;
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
     HEAP32[265163] = $0_1;
     return;
    }
    $2_1 = HEAP32[265153];
    $3_1 = 1 << ($0_1 >>> 3);
    block9 : {
     if (!($2_1 & $3_1)) {
      HEAP32[265153] = $2_1 | $3_1;
      $0_1 = ($0_1 & 248) + 1060348 | 0;
      $2_1 = $0_1;
      break block9;
     }
     $0_1 = $0_1 & 248;
     $2_1 = $0_1 + 1060348 | 0;
     $0_1 = HEAP32[$0_1 + 1060356 >> 2];
    }
    HEAP32[$2_1 + 8 >> 2] = $1_1;
    HEAP32[$0_1 + 12 >> 2] = $1_1;
    HEAP32[$1_1 + 12 >> 2] = $2_1;
    HEAP32[$1_1 + 8 >> 2] = $0_1;
    return;
   }
   $0_1 = HEAP32[265085];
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
   HEAP32[265163] = $0_1;
   if ($2_1 >>> 0 >= $3_1 >>> 0) {
    break block1
   }
   HEAP32[265161] = -1;
  }
 }
 
 function $90($0_1, $1_1) {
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
       $1_1 = (HEAP32[$0_1 + 28 >> 2] << 2) + 1060204 | 0;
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
     (wasm2js_i32$0 = 1060612, wasm2js_i32$1 = HEAP32[265153] & __wasm_rotl_i32($1_1 >>> 3 | 0)), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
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
  (wasm2js_i32$0 = 1060616, wasm2js_i32$1 = HEAP32[265154] & __wasm_rotl_i32(HEAP32[$0_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
 }
 
 function $91($0_1, $1_1) {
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
     if (($0_1 | 0) == HEAP32[265157]) {
      if ((HEAP32[$2_1 + 4 >> 2] & 3) != 3) {
       break block
      }
      HEAP32[265155] = $1_1;
      HEAP32[$2_1 + 4 >> 2] = HEAP32[$2_1 + 4 >> 2] & -2;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      HEAP32[$2_1 >> 2] = $1_1;
      return;
     }
     $90($0_1, $3_1);
    }
    block2 : {
     $3_1 = HEAP32[$2_1 + 4 >> 2];
     block4 : {
      if (!($3_1 & 2)) {
       if (($2_1 | 0) == HEAP32[265158]) {
        break block2
       }
       if (($2_1 | 0) == HEAP32[265157]) {
        break block3
       }
       $4_1 = $2_1;
       $2_1 = $3_1 & -8;
       $90($4_1, $2_1);
       $1_1 = $1_1 + $2_1 | 0;
       HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[$0_1 + $1_1 >> 2] = $1_1;
       if (HEAP32[265157] != ($0_1 | 0)) {
        break block4
       }
       HEAP32[265155] = $1_1;
       return;
      }
      HEAP32[$2_1 + 4 >> 2] = $3_1 & -2;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      HEAP32[$0_1 + $1_1 >> 2] = $1_1;
     }
     if ($1_1 >>> 0 >= 256) {
      $92($0_1, $1_1);
      return;
     }
     $2_1 = HEAP32[265153];
     $3_1 = 1 << ($1_1 >>> 3);
     block5 : {
      if (!($2_1 & $3_1)) {
       HEAP32[265153] = $2_1 | $3_1;
       $1_1 = ($1_1 & 248) + 1060348 | 0;
       $2_1 = $1_1;
       break block5;
      }
      $1_1 = $1_1 & 248;
      $2_1 = $1_1 + 1060348 | 0;
      $1_1 = HEAP32[$1_1 + 1060356 >> 2];
     }
     HEAP32[$2_1 + 8 >> 2] = $0_1;
     HEAP32[$1_1 + 12 >> 2] = $0_1;
     HEAP32[$0_1 + 12 >> 2] = $2_1;
     HEAP32[$0_1 + 8 >> 2] = $1_1;
     return;
    }
    HEAP32[265158] = $0_1;
    $1_1 = HEAP32[265156] + $1_1 | 0;
    HEAP32[265156] = $1_1;
    HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
    if (HEAP32[265157] != ($0_1 | 0)) {
     break block1
    }
    HEAP32[265155] = 0;
    HEAP32[265157] = 0;
   }
   return;
  }
  HEAP32[265157] = $0_1;
  $1_1 = HEAP32[265155] + $1_1 | 0;
  HEAP32[265155] = $1_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
  HEAP32[$0_1 + $1_1 >> 2] = $1_1;
 }
 
 function $92($0_1, $1_1) {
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
  $3_1 = ($0_1 << 2) + 1060204 | 0;
  $4_1 = 1 << $0_1;
  if (!($4_1 & HEAP32[265154])) {
   HEAP32[$3_1 >> 2] = $2_1;
   HEAP32[$2_1 + 24 >> 2] = $3_1;
   HEAP32[$2_1 + 12 >> 2] = $2_1;
   HEAP32[$2_1 + 8 >> 2] = $2_1;
   HEAP32[265154] = $4_1 | HEAP32[265154];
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
 
 function $93() {
  var $0_1 = 0;
  $0_1 = global$0 - 16 | 0;
  global$0 = $0_1;
  HEAP32[$0_1 >> 2] = $0_1 + 15;
  HEAP32[$0_1 + 4 >> 2] = 12;
  $122(1048998, $0_1, 1050188);
  wasm2js_trap();
 }
 
 function $94($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0;
  $0_1 = global$0 - 16 | 0;
  global$0 = $0_1;
  $3_1 = FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1056208, 11) | 0;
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
     $3_1 = FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1056737, 2) | 0;
     break block;
    }
    $3_1 = FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1056664, 1) | 0;
   }
   $1_1 = $3_1;
   HEAP8[$2_1 + 4 | 0] = $1_1;
  }
  global$0 = $0_1 + 16 | 0;
  return $1_1 & 1;
 }
 
 function $95($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $1_1 = HEAP32[264004];
  HEAP32[$0_1 + 8 >> 2] = 0 | HEAP32[264003];
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $1_1 = HEAP32[264002];
  HEAP32[$0_1 >> 2] = HEAP32[264001];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
 }
 
 function $96($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $1_1 = HEAP32[264e3];
  HEAP32[$0_1 + 8 >> 2] = 0 | HEAP32[263999];
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $1_1 = HEAP32[263998];
  HEAP32[$0_1 >> 2] = HEAP32[263997];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
 }
 
 function $97($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  if (HEAP32[$0_1 >> 2] != -1) {
   return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], HEAP32[$0_1 + 4 >> 2], HEAP32[$0_1 + 8 >> 2]) | 0
  }
  $0_1 = HEAP32[HEAP32[$0_1 + 12 >> 2] >> 2];
  return $123(HEAP32[$1_1 >> 2], HEAP32[$1_1 + 4 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $98($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP32[$0_1 + 4 >> 2] = 1056192;
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $99($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0;
  $2_1 = $0_1;
  $0_1 = HEAP32[$1_1 + 4 >> 2];
  HEAP32[$2_1 >> 2] = HEAP32[$1_1 >> 2];
  HEAP32[$2_1 + 4 >> 2] = $0_1;
 }
 
 function $100($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0;
  $2_1 = HEAP32[$1_1 + 4 >> 2];
  $3_1 = HEAP32[$1_1 >> 2];
  $1_1 = $86(8, 4);
  if (!$1_1) {
   $111(4, 8);
   wasm2js_trap();
  }
  HEAP32[$1_1 + 4 >> 2] = $2_1;
  HEAP32[$1_1 >> 2] = $3_1;
  HEAP32[$0_1 + 4 >> 2] = 1056192;
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $101($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $102($0_1, $1_1) {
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
   $83($0_1, $5_1, $3_1)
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
 
 function $103($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0;
  $3_1 = HEAP32[$0_1 + 8 >> 2];
  block1 : {
   block : {
    if (HEAP32[$0_1 >> 2] - $3_1 >>> 0 < $2_1 >>> 0) {
     $83($0_1, $3_1, $2_1);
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
   $149(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1);
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
  return 0;
 }
 
 function $104($0_1, $1_1) {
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
   $123($2_1 + 20 | 0, 1055908, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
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
  HEAP32[$0_1 + 4 >> 2] = 1056220;
  HEAP32[$0_1 >> 2] = $1_1;
  global$0 = $2_1 + 32 | 0;
 }
 
 function $105($0_1, $1_1) {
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
   $123($2_1 + 16 | 0, 1055908, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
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
  $1_1 = $86(12, 4);
  if (!$1_1) {
   $111(4, 12);
   wasm2js_trap();
  }
  HEAP32[$1_1 + 8 >> 2] = HEAP32[$2_1 + 24 >> 2];
  $4_1 = HEAP32[$2_1 + 20 >> 2];
  HEAP32[$1_1 >> 2] = HEAP32[$2_1 + 16 >> 2];
  HEAP32[$1_1 + 4 >> 2] = $4_1;
  HEAP32[$0_1 + 4 >> 2] = 1056220;
  HEAP32[$0_1 >> 2] = $1_1;
  global$0 = $2_1 + 32 | 0;
 }
 
 function $106($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP32[$0_1 >> 2] = 0;
 }
 
 function $107($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $123($0_1, 1055908, $1_1, $2_1) | 0;
 }
 
 function $108($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return $132($1_1, HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $109($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $1_1 = $1_1 + $2_1 | 0;
  if ($1_1 >>> 0 < $2_1 >>> 0) {
   $110(0, 0);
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
       $2_1 = $82($5_1, $2_1, 1, $1_1);
       break block1;
      }
      if (!$1_1) {
       $2_1 = 1;
       break block2;
      }
      $2_1 = $86($1_1, 1);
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
   $110(HEAP32[$3_1 + 8 >> 2], HEAP32[$3_1 + 12 >> 2]);
   wasm2js_trap();
  }
  $1_1 = HEAP32[$3_1 + 8 >> 2];
  HEAP32[$0_1 >> 2] = $4_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $3_1 + 16 | 0;
 }
 
 function $110($0_1, $1_1) {
  if ($0_1) {
   $111($0_1, $1_1);
   wasm2js_trap();
  }
  $122(1056292, 35, 1056312);
  wasm2js_trap();
 }
 
 function $111($0_1, $1_1) {
  var $2_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 + 12 >> 2] = $1_1;
  HEAP32[$2_1 + 8 >> 2] = $0_1;
  $0_1 = $2_1 + 8 | 0;
  $1_1 = HEAP32[$0_1 >> 2];
  $2_1 = HEAP32[$0_1 + 4 >> 2];
  $0_1 = HEAP32[265046];
  FUNCTION_TABLE[($0_1 ? $0_1 : 11) | 0]($1_1, $2_1);
  wasm2js_trap();
 }
 
 function $112($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  $5_1 = global$0 - 16 | 0;
  global$0 = $5_1;
  block6 : {
   block3 : {
    block5 : {
     block4 : {
      block1 : {
       block : {
        if ($2_1 & 1) {
         $3_1 = $2_1 >>> 1 | 0;
         break block;
        }
        $3_1 = HEAPU8[$1_1 | 0];
        if (!$3_1) {
         break block1
        }
        $4_1 = $1_1;
        while (1) {
         $4_1 = $4_1 + 1 | 0;
         block2 : {
          if ($3_1 << 24 >> 24 < 0) {
           if (($3_1 & 255) == 128) {
            $3_1 = HEAPU8[$4_1 | 0] | HEAPU8[$4_1 + 1 | 0] << 8;
            $6_1 = $3_1 + $6_1 | 0;
            $4_1 = ($3_1 + $4_1 | 0) + 2 | 0;
            break block2;
           }
           $8_1 = ($3_1 & 3) << 24;
           $4_1 = (($4_1 + (($8_1 << 5 & 1073741824 | $8_1 << 7) >>> 29 | 0) | 0) + ($3_1 >>> 1 & 2) | 0) + ($3_1 >>> 2 & 2) | 0;
           $7_1 = !$6_1 | $7_1;
           break block2;
          }
          $3_1 = $3_1 & 255;
          $4_1 = $3_1 + $4_1 | 0;
          $6_1 = $3_1 + $6_1 | 0;
         }
         $3_1 = HEAPU8[$4_1 | 0];
         if ($3_1) {
          continue
         }
         break;
        };
        $3_1 = 0;
        if ($6_1 >>> 0 < 16 & $7_1) {
         break block
        }
        $7_1 = 0;
        $3_1 = $6_1 << 1;
        if (($3_1 | 0) < 0) {
         break block3
        }
       }
       if ($3_1) {
        break block4
       }
      }
      $4_1 = 1;
      $3_1 = 0;
      break block5;
     }
     $7_1 = 1;
     $4_1 = $86($3_1, 1);
     if (!$4_1) {
      break block3
     }
    }
    HEAP32[$5_1 + 8 >> 2] = 0;
    HEAP32[$5_1 + 4 >> 2] = $4_1;
    HEAP32[$5_1 >> 2] = $3_1;
    if (!$123($5_1, 1056328, $1_1, $2_1)) {
     break block6
    }
    $0_1 = global$0 - 32 | 0;
    global$0 = $0_1;
    HEAP32[$0_1 + 4 >> 2] = 86;
    HEAP32[$0_1 >> 2] = 1056368;
    HEAP32[$0_1 + 12 >> 2] = 1056352;
    HEAP32[$0_1 + 8 >> 2] = $5_1 + 15;
    HEAP32[$0_1 + 24 >> 2] = $0_1 + 8;
    HEAP32[$0_1 + 28 >> 2] = 33;
    HEAP32[$0_1 + 16 >> 2] = $0_1;
    HEAP32[$0_1 + 20 >> 2] = 35;
    $122(1049073, $0_1 + 16 | 0, 1056456);
    wasm2js_trap();
   }
   $110($7_1, $3_1);
   wasm2js_trap();
  }
  HEAP32[$0_1 + 8 >> 2] = HEAP32[$5_1 + 8 >> 2];
  $1_1 = HEAP32[$5_1 + 4 >> 2];
  HEAP32[$0_1 >> 2] = HEAP32[$5_1 >> 2];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $5_1 + 16 | 0;
 }
 
 function $113($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1056472, 5) | 0;
 }
 
 function $114($0_1, $1_1) {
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
   $109($0_1, $5_1, $3_1)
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
 
 function $115($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0;
  $3_1 = HEAP32[$0_1 + 8 >> 2];
  block1 : {
   block : {
    if (HEAP32[$0_1 >> 2] - $3_1 >>> 0 < $2_1 >>> 0) {
     $109($0_1, $3_1, $2_1);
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
   $149(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1);
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
  return 0;
 }
 
 function $116($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $123($0_1, 1056328, $1_1, $2_1) | 0;
 }
 
 function $117($0_1, $1_1, $2_1) {
  $122($0_1, $1_1 << 1 | 1, $2_1);
  wasm2js_trap();
 }
 
 function $118($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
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
        HEAP32[$5_1 + 4 >> 2] = 1056600;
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
       HEAP32[$5_1 + 28 >> 2] = 1057060;
       HEAP16[$5_1 + 24 >> 1] = 2;
       break block4;
      }
      HEAP16[$5_1 + 24 >> 1] = 2;
      HEAP32[$5_1 + 20 >> 2] = 1;
      HEAP32[$5_1 + 16 >> 2] = 1057060;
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
   $117(1057143, 33, 1057176);
   wasm2js_trap();
  }
  $117(1057192, 31, 1057224);
  wasm2js_trap();
 }
 
 function $119($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $4_1 = HEAPU16[$0_1 + 12 >> 1];
  block : {
   if (!$4_1) {
    $1_1 = $131(HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2], $1_1);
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
     $1_1 = $131(HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2], $3_1);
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
    if ($131($7_1, $6_1, $3_1)) {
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
 
 function $120($0_1, $1_1, $2_1) {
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
            $1_1 = HEAP32[$5_1 + 1057296 >> 2];
            $5_1 = HEAP32[$5_1 + 1057300 >> 2];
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
            $148($11_1, $1_1, $8_1, $4_1, $3_1);
            $148($15_1 + 16 | 0, $1_1, $8_1, $14_1, $7_1);
            $148($15_1, $1_1, $8_1, $17_1, $9_1);
            $1_1 = 0 - ($26_1 + HEAPU16[$13_1 + 1057304 >> 1] | 0) | 0;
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
            $5_1 = HEAPU16[$13_1 + 1057306 >> 1];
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
           $117(1058592, 28, 1058768);
           wasm2js_trap();
          }
          $117(1058784, 29, 1058816);
          wasm2js_trap();
         }
         $117(1058832, 28, 1058860);
         wasm2js_trap();
        }
        $117(1059076, 54, 1059132);
        wasm2js_trap();
       }
       $117(1059004, 55, 1059060);
       wasm2js_trap();
      }
      $117(1058892, 45, 1058940);
      wasm2js_trap();
     }
     $1_1 = $8_1 >>> 0 < 1e5;
     $22_1 = $1_1 ? 4 : 5;
     $18_1 = $1_1 ? 1e4 : 1e5;
     break block8;
    }
    $125($1_1, 81, 1058704);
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
             $140(1058956);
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
          $125(17, 17, 1058972);
          wasm2js_trap();
         }
         $125($1_1, 17, 1058988);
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
  HEAP32[$0_1 + 4 >> 2] = 1056496;
  HEAP32[$0_1 >> 2] = $1_1 + 8;
  HEAP32[$0_1 + 12 >> 2] = 1056496;
  HEAP32[$0_1 + 8 >> 2] = $1_1 + 12;
  HEAP32[$0_1 + 20 >> 2] = HEAP32[264946];
  HEAP32[$0_1 + 16 >> 2] = HEAP32[264943];
  HEAP32[$0_1 + 48 >> 2] = $0_1 + 8;
  HEAP32[$0_1 + 52 >> 2] = 33;
  HEAP32[$0_1 + 40 >> 2] = $0_1;
  HEAP32[$0_1 + 44 >> 2] = 33;
  HEAP32[$0_1 + 32 >> 2] = $0_1 + 16;
  HEAP32[$0_1 + 36 >> 2] = 35;
  $122(1048884, $0_1 + 32 | 0, 1056668);
  wasm2js_trap();
 }
 
 function $121($0_1, $1_1, $2_1) {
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
               $150($8_1 + 8 | 0, 0, 152);
               HEAP32[$8_1 + 164 >> 2] = $7_1;
               $1_1 = $13_1;
               HEAP32[$8_1 + 168 >> 2] = $1_1;
               HEAP32[$8_1 + 324 >> 2] = $1_1 ? 2 : 1;
               $150($8_1 + 172 | 0, 0, 152);
               HEAP32[$8_1 + 328 >> 2] = $12_1;
               $1_1 = $4_1;
               HEAP32[$8_1 + 332 >> 2] = $1_1;
               HEAP32[$8_1 + 488 >> 2] = $1_1 ? 2 : 1;
               $150($8_1 + 336 | 0, 0, 152);
               $150($8_1 + 496 | 0, 0, 156);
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
                 $127($8_1, $11_1);
                 $127($8_1 + 164 | 0, $11_1);
                 $127($8_1 + 328 | 0, $11_1);
                 break block4;
                }
                $127($8_1 + 492 | 0, 0 - $11_1 << 16 >> 16);
               }
               block5 : {
                if (($15_1 | 0) < 0) {
                 $1_1 = 0 - $15_1 & 65535;
                 $143($8_1, $1_1);
                 $143($8_1 + 164 | 0, $1_1);
                 $143($8_1 + 328 | 0, $1_1);
                 break block5;
                }
                $143($8_1 + 492 | 0, $3_1 & 32767);
               }
               $149($8_1 + 1148 | 0, $8_1, 164);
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
                     $124(0, $5_1, 40, 1056740);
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
               $149($3_1, $1_1, 164);
               $21_1 = $127($3_1, 1);
               $3_1 = $8_1 + 820 | 0;
               $149($3_1, $1_1, 164);
               $22_1 = $127($3_1, 2);
               $3_1 = $8_1 + 984 | 0;
               $149($3_1, $1_1, 164);
               block54 : {
                block44 : {
                 block43 : {
                  $23_1 = $127($3_1, 3);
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
                    $149($8_1 + 1148 | 0, $8_1, 164);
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
                 $127($8_1, 1);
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
                 $150($1_1 + 2 | 0, 48, $9_1);
                 break block54;
                }
                HEAP8[$2_1 | 0] = 49;
                if ($6_1) {
                 $150($2_1 + 1 | 0, 48, $6_1)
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
               $124(0, $12_1, 17, 1059404);
               wasm2js_trap();
              }
              $117(1058592, 28, 1059308);
              wasm2js_trap();
             }
             $117(1058784, 29, 1059324);
             wasm2js_trap();
            }
            $117(1058832, 28, 1059340);
            wasm2js_trap();
           }
           $117(1059076, 54, 1059436);
           wasm2js_trap();
          }
          $117(1059004, 55, 1059420);
          wasm2js_trap();
         }
         $125(17, 17, 1059372);
         wasm2js_trap();
        }
        $125($12_1, 17, 1059388);
        wasm2js_trap();
       }
       HEAP16[$0_1 + 8 >> 1] = $15_1;
       HEAP32[$0_1 + 4 >> 2] = $12_1;
       HEAP32[$0_1 >> 2] = $2_1;
       global$0 = $8_1 + 1312 | 0;
       return;
      }
      $124(0, $4_1, 40, 1056740);
      wasm2js_trap();
     }
     $125(40, 40, 1056740);
     wasm2js_trap();
    }
    $124(0, $1_1, 40, 1056740);
    wasm2js_trap();
   }
   $117(1056711, 26, 1056740);
   wasm2js_trap();
  }
  $124(0, $3_1, 40, 1056740);
  wasm2js_trap();
 }
 
 function $122($0_1, $1_1, $2_1) {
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
   $84($2_1, 1055932, HEAP32[$1_1 + 4 >> 2], HEAPU8[$0_1 + 8 | 0], HEAPU8[$0_1 + 9 | 0]);
   wasm2js_trap();
  }
  HEAP32[$0_1 >> 2] = -1;
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $2_1 = $0_1;
  $0_1 = HEAP32[$1_1 + 8 >> 2];
  $84($2_1, 1055960, HEAP32[$1_1 + 4 >> 2], HEAPU8[$0_1 + 8 | 0], HEAPU8[$0_1 + 9 | 0]);
  wasm2js_trap();
 }
 
 function $123($0_1, $1_1, $2_1, $3_1) {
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
 
 function $124($0_1, $1_1, $2_1, $3_1) {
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
    HEAP32[$4_1 + 28 >> 2] = 36;
    HEAP32[$4_1 + 16 >> 2] = $4_1 + 8;
    HEAP32[$4_1 + 20 >> 2] = 36;
    $122(1048589, $4_1 + 16 | 0, $3_1);
    wasm2js_trap();
   }
   HEAP32[$4_1 + 8 >> 2] = $0_1;
   HEAP32[$4_1 + 12 >> 2] = $2_1;
   HEAP32[$4_1 + 24 >> 2] = $4_1 + 12;
   HEAP32[$4_1 + 28 >> 2] = 36;
   HEAP32[$4_1 + 16 >> 2] = $4_1 + 8;
   HEAP32[$4_1 + 20 >> 2] = 36;
   $122(1048684, $4_1 + 16 | 0, $3_1);
   wasm2js_trap();
  }
  HEAP32[$4_1 + 8 >> 2] = $1_1;
  HEAP32[$4_1 + 12 >> 2] = $2_1;
  HEAP32[$4_1 + 24 >> 2] = $4_1 + 12;
  HEAP32[$4_1 + 28 >> 2] = 36;
  HEAP32[$4_1 + 16 >> 2] = $4_1 + 8;
  HEAP32[$4_1 + 20 >> 2] = 36;
  $122(1048741, $4_1 + 16 | 0, $3_1);
  wasm2js_trap();
 }
 
 function $125($0_1, $1_1, $2_1) {
  var $3_1 = 0;
  $3_1 = global$0 - 32 | 0;
  global$0 = $3_1;
  HEAP32[$3_1 + 12 >> 2] = $1_1;
  HEAP32[$3_1 + 8 >> 2] = $0_1;
  HEAP32[$3_1 + 24 >> 2] = $3_1 + 8;
  HEAP32[$3_1 + 28 >> 2] = 36;
  HEAP32[$3_1 + 16 >> 2] = $3_1 + 12;
  HEAP32[$3_1 + 20 >> 2] = 36;
  $122(1048629, $3_1 + 16 | 0, $2_1);
  wasm2js_trap();
 }
 
 function $126($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0;
  $9_1 = global$0 - 160 | 0;
  global$0 = $9_1;
  $150($9_1, 0, 160);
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
      $125($1_1, 40, 1056740);
      wasm2js_trap();
     }
     $125($1_1, 40, 1056740);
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
     $125($3_1, 40, 1056740);
     wasm2js_trap();
    }
    $125($3_1, 40, 1056740);
    wasm2js_trap();
   }
   $149($0_1, $9_1, 160);
   HEAP32[$0_1 + 160 >> 2] = $8_1;
   global$0 = $9_1 + 160 | 0;
   return;
  }
  $124(0, $5_1, 40, 1056740);
  wasm2js_trap();
 }
 
 function $127($0_1, $1_1) {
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
        $150($0_1, 0, $1_1);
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
       $125($1_1, 40, 1056740);
       wasm2js_trap();
      }
      $125($3_1, 40, 1056740);
      wasm2js_trap();
     }
     $125($6_1, 40, 1056740);
     wasm2js_trap();
    }
    $117(1056756, 29, 1056740);
    wasm2js_trap();
   }
   $125($2_1, 40, 1056740);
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
 
 function $128($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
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
     $6_1 = $129($2_1, $3_1);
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
      if ($130($12_1, $13_1, $11_1, $2_1, $3_1)) {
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
     if ($130($0_1, $8_1, $11_1, $2_1, $3_1)) {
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
   if ($130($1_1, $0_1, $11_1, $2_1, $3_1)) {
    break block6
   }
   $7_1 = FUNCTION_TABLE[HEAP32[$0_1 + 12 >> 2]]($1_1, $4_1, $5_1) | 0;
  }
  return $7_1;
 }
 
 function $129($0_1, $1_1) {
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
 
 function $130($0_1, $1_1, $2_1, $3_1, $4_1) {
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
 
 function $131($0_1, $1_1, $2_1) {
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
             if (FUNCTION_TABLE[$3_1 | 0]($0_1, 1056785, 64) | 0) {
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
      if (FUNCTION_TABLE[HEAP32[$1_1 + 12 >> 2]]($0_1, 1056785, $2_1) | 0) {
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
 
 function $132($0_1, $1_1, $2_1) {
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
         $4_1 = $129($1_1, $2_1);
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
 
 function $133($0_1, $1_1) {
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
    $7_1 = HEAPU8[$7_1 + 1056860 | 0] | HEAPU8[$7_1 + 1056861 | 0] << 8;
    HEAP8[$4_1 | 0] = $7_1;
    HEAP8[$4_1 + 1 | 0] = $7_1 >>> 8;
    $2_1 = $2_1 - 2 | 0;
    $4_1 = ($9_1 - Math_imul($10_1, 100) & 65535) << 1;
    $4_1 = HEAPU8[$4_1 + 1056860 | 0] | HEAPU8[$4_1 + 1056861 | 0] << 8;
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
   $2_1 = HEAPU8[$2_1 + 1056860 | 0] | HEAPU8[$2_1 + 1056861 | 0] << 8;
   HEAP8[$6_1 | 0] = $2_1;
   HEAP8[$6_1 + 1 | 0] = $2_1 >>> 8;
  }
  if (!($0_1 ? 0 : $8_1)) {
   $3_1 = $3_1 - 1 | 0;
   HEAP8[$3_1 + ($5_1 + 6 | 0) | 0] = HEAPU8[($0_1 << 1) + 1056861 | 0];
  }
  $0_1 = $128($1_1, 1, 1, 0, ($5_1 + 6 | 0) + $3_1 | 0, 10 - $3_1 | 0);
  global$0 = $5_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $134($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  HEAP32[$1_1 >> 2] = $1_1 + 15;
  HEAP32[$1_1 + 4 >> 2] = 37;
  $122(1049077, $1_1, $0_1);
  wasm2js_trap();
 }
 
 function $135($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return $132($1_1, 1059746, 24) | 0;
 }
 
 function $136($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  HEAP32[$1_1 >> 2] = $1_1 + 15;
  HEAP32[$1_1 + 4 >> 2] = 38;
  $122(1049077, $1_1, $0_1);
  wasm2js_trap();
 }
 
 function $137($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return $132($1_1, 1059714, 32) | 0;
 }
 
 function $138($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$0_1 + 4 >> 2] + 12 >> 2]](HEAP32[$0_1 >> 2], $1_1) | 0;
 }
 
 function $139($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return $123(HEAP32[$1_1 >> 2], HEAP32[$1_1 + 4 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $140($0_1) {
  $122(1057061, 51, $0_1);
  wasm2js_trap();
 }
 
 function $141($0_1) {
  $122(1057086, 115, $0_1);
  wasm2js_trap();
 }
 
 function $142($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1, $9_1, $10_1, $11_1) {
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
          $150($7_1 + 1 | 0, 48, $5_1);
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
         $150($1_1 + 1 | 0, 48, $6_1);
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
       $124(0, $3_1, $2_1, 1059648);
       wasm2js_trap();
      }
      if ($2_1 >>> 0 >= $3_1 >>> 0) {
       break block7
      }
      $124(0, $3_1, $2_1, 1059680);
      wasm2js_trap();
     }
     HEAP32[$0_1 >> 2] = 0;
     return;
    }
    $124(0, $3_1, $2_1, 1059664);
    wasm2js_trap();
   }
   HEAP16[$0_1 + 8 >> 1] = $4_1;
   HEAP32[$0_1 + 4 >> 2] = $3_1;
   HEAP32[$0_1 >> 2] = $1_1;
   return;
  }
  HEAP32[$0_1 >> 2] = 0;
 }
 
 function $143($0_1, $1_1) {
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
      $9_1 = HEAP32[($2_1 << 2) + 1059452 >> 2] >>> $2_1 | 0;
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
     $1_1 = HEAP32[($1_1 << 2) + 1059452 >> 2];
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
      $126($0_1, 1059492, 2)
     }
     if ($1_1 & 32) {
      $126($0_1, 1059500, 3)
     }
     if ($1_1 & 64) {
      $126($0_1, 1059512, 5)
     }
     if ($1_1 & 128) {
      $126($0_1, 1059532, 10)
     }
     if ($1_1 & 256) {
      $126($0_1, 1059572, 19)
     }
     $127($0_1, $1_1);
     return;
    }
    break block3;
   }
   $124(0, $7_1, 40, 1056740);
   wasm2js_trap();
  }
  $125(40, 40, 1056740);
  wasm2js_trap();
 }
 
 function $144($0_1, $1_1) {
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
   $2_1 = HEAPU8[$2_1 + 1056860 | 0] | HEAPU8[$2_1 + 1056861 | 0] << 8;
   HEAP8[$3_1 + 14 | 0] = $2_1;
   HEAP8[$3_1 + 15 | 0] = $2_1 >>> 8;
   $2_1 = 1;
  }
  if (!($4_1 ? 0 : $0_1)) {
   $2_1 = $2_1 - 1 | 0;
   HEAP8[$2_1 + ($3_1 + 13 | 0) | 0] = HEAPU8[($4_1 << 1) + 1056861 | 0];
  }
  $0_1 = $128($1_1, 1, 1, 0, ($3_1 + 13 | 0) + $2_1 | 0, 3 - $2_1 | 0);
  global$0 = $3_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $145($0_1, $1_1) {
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
    $3_1 = HEAPU8[$3_1 + 1056860 | 0] | HEAPU8[$3_1 + 1056861 | 0] << 8;
    HEAP8[$8_1 | 0] = $3_1;
    HEAP8[$8_1 + 1 | 0] = $3_1 >>> 8;
    $8_1 = $11_1 - 2 | 0;
    $3_1 = ($12_1 - Math_imul($13_1, 100) & 65535) << 1;
    $3_1 = HEAPU8[$3_1 + 1056860 | 0] | HEAPU8[$3_1 + 1056861 | 0] << 8;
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
   $2_1 = HEAPU8[$2_1 + 1056860 | 0] | HEAPU8[$2_1 + 1056861 | 0] << 8;
   HEAP8[$6_1 | 0] = $2_1;
   HEAP8[$6_1 + 1 | 0] = $2_1 >>> 8;
   $5_1 = 0;
  }
  if (!(!($0_1 | $5_1) & ($9_1 | $10_1) != 0)) {
   $4_1 = $4_1 - 1 | 0;
   HEAP8[$4_1 + ($7_1 + 12 | 0) | 0] = HEAPU8[($0_1 << 1) + 1056861 | 0];
  }
  $0_1 = $9_1;
  if (($0_1 | 0) > 0) {
   $0_1 = 1
  } else {
   $0_1 = ($0_1 | 0) >= 0
  }
  $0_1 = $128($1_1, $0_1, 1, 0, ($7_1 + 12 | 0) + $4_1 | 0, 20 - $4_1 | 0);
  global$0 = $7_1 + 32 | 0;
  return $0_1 | 0;
 }
 
 function $146($0_1, $1_1) {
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
       $4_1 = HEAPU8[$4_1 + 1056860 | 0] | HEAPU8[$4_1 + 1056861 | 0] << 8;
       HEAP8[$8_1 | 0] = $4_1;
       HEAP8[$8_1 + 1 | 0] = $4_1 >>> 8;
       $8_1 = $10_1 - 2 | 0;
       $4_1 = ($12_1 - Math_imul($13_1, 100) & 65535) << 1;
       $4_1 = HEAPU8[$4_1 + 1056860 | 0] | HEAPU8[$4_1 + 1056861 | 0] << 8;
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
      $2_1 = HEAPU8[$2_1 + 1056860 | 0] | HEAPU8[$2_1 + 1056861 | 0] << 8;
      HEAP8[$5_1 | 0] = $2_1;
      HEAP8[$5_1 + 1 | 0] = $2_1 >>> 8;
      $2_1 = 0;
     }
     if (!(!($2_1 | $3_1) & ($9_1 | $14_1) != 0)) {
      $0_1 = $0_1 - 1 | 0;
      HEAP8[$0_1 + ($7_1 + 12 | 0) | 0] = HEAPU8[($3_1 << 1) + 1056861 | 0];
     }
     $0_1 = $128($1_1, 1, 1, 0, ($7_1 + 12 | 0) + $0_1 | 0, 20 - $0_1 | 0);
     global$0 = $7_1 + 32 | 0;
     break block1;
    }
    $3_1 = HEAP32[$2_1 >> 2];
    $2_1 = HEAP32[$2_1 + 4 >> 2];
    $0_1 = 0;
    while (1) {
     HEAP8[($0_1 + $6_1 | 0) + 15 | 0] = HEAPU8[($3_1 & 15) + 1056477 | 0];
     $0_1 = $0_1 - 1 | 0;
     $5_1 = $2_1;
     $2_1 = $2_1 >>> 4 | 0;
     $3_1 = ($5_1 & 15) << 28 | $3_1 >>> 4;
     if ($2_1 | $3_1) {
      continue
     }
     break;
    };
    $0_1 = $128($1_1, 1, 1059696, 2, ($0_1 + $6_1 | 0) + 16 | 0, 0 - $0_1 | 0);
    break block1;
   }
   $3_1 = HEAP32[$2_1 >> 2];
   $2_1 = HEAP32[$2_1 + 4 >> 2];
   $0_1 = 0;
   while (1) {
    HEAP8[($0_1 + $6_1 | 0) + 15 | 0] = HEAPU8[($3_1 & 15) + 1059698 | 0];
    $0_1 = $0_1 - 1 | 0;
    $5_1 = $2_1;
    $2_1 = $2_1 >>> 4 | 0;
    $3_1 = ($5_1 & 15) << 28 | $3_1 >>> 4;
    if ($2_1 | $3_1) {
     continue
    }
    break;
   };
   $0_1 = $128($1_1, 1, 1059696, 2, ($0_1 + $6_1 | 0) + 16 | 0, 0 - $0_1 | 0);
  }
  global$0 = $6_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $147($0_1, $1_1) {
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
           $120($0_1 + 32 | 0, $0_1 + 96 | 0, $0_1 + 15 | 0);
           $3_1 = ($2_1 | 0) < 0;
           $11_1 = $3_1 ? 1056591 : 1;
           $3_1 = $3_1 ? 1056591 : 1056592;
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
          $7_1 = $4_1 ? ($5_1 ? 1056591 : 1056592) : $5_1 ? 1056591 : 1;
          $4_1 = $4_1 | $2_1 >>> 31;
          if (($3_1 | 0) != 2) {
           break block9
          }
          HEAP16[$0_1 + 32 >> 1] = 2;
          break block10;
         }
         $121($0_1 + 80 | 0, $0_1 + 96 | 0, $0_1 + 15 | 0);
        }
        $7_1 = $4_1 ? $3_1 : $11_1;
        $4_1 = $2_1 | $4_1;
        $118($0_1, HEAP32[$0_1 + 80 >> 2], HEAP32[$0_1 + 84 >> 2], HEAPU16[$0_1 + 88 >> 1], 1, $0_1 + 32 | 0);
        $9_1 = HEAP32[$0_1 + 4 >> 2];
        $3_1 = HEAP32[$0_1 >> 2];
        break block11;
       }
       HEAP32[$0_1 + 40 >> 2] = 3;
       HEAP32[$0_1 + 36 >> 2] = 1056593;
       HEAP16[$0_1 + 32 >> 1] = 2;
       $7_1 = 1;
       $4_1 = 0;
       $9_1 = 1;
       $3_1 = $0_1 + 32 | 0;
       break block11;
      }
      HEAP32[$0_1 + 40 >> 2] = 3;
      HEAP32[$0_1 + 36 >> 2] = 1056596;
      HEAP16[$0_1 + 32 >> 1] = 2;
      $3_1 = $0_1 + 32 | 0;
      break block11;
     }
     HEAP32[$0_1 + 48 >> 2] = 1;
     HEAP16[$0_1 + 44 >> 1] = 0;
     $9_1 = 2;
     HEAP32[$0_1 + 40 >> 2] = 2;
     HEAP32[$0_1 + 36 >> 2] = 1056600;
     $3_1 = $0_1 + 32 | 0;
    }
    HEAP32[$0_1 + 92 >> 2] = $9_1;
    HEAP32[$0_1 + 88 >> 2] = $3_1;
    HEAP32[$0_1 + 84 >> 2] = $4_1;
    HEAP32[$0_1 + 80 >> 2] = $7_1;
    $1_1 = $119($1_1, $0_1 + 80 | 0);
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
            $120($0_1 + 96 | 0, $0_1 + 112 | 0, $0_1 + 7 | 0);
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
           $3_1 = $6_1 ? ($3_1 ? 1056591 : 1056592) : $3_1 ? 1056591 : 1;
           $4_1 = $6_1 | $2_1 >>> 31;
           if (($5_1 | 0) == 2) {
            break block20
           }
           HEAP32[$0_1 + 32 >> 2] = 3;
           HEAP32[$0_1 + 28 >> 2] = 1056596;
           HEAP16[$0_1 + 24 >> 1] = 2;
           break block21;
          }
          $121($0_1 + 144 | 0, $0_1 + 112 | 0, $0_1 + 7 | 0);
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
         $4_1 = $11_1 ? 1056591 : 1;
         $11_1 = $11_1 ? 1056591 : 1056592;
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
         HEAP32[$0_1 + 40 >> 2] = 1057060;
         HEAP16[$0_1 + 36 >> 1] = 2;
         HEAP32[$0_1 + 44 >> 2] = 1;
         HEAP32[$0_1 + 52 >> 2] = $3_1 + 1;
         $9_1 = 5;
         break block24;
        }
        HEAP32[$0_1 + 32 >> 2] = 3;
        HEAP32[$0_1 + 28 >> 2] = 1056593;
        HEAP16[$0_1 + 24 >> 1] = 2;
        $3_1 = 1;
        $4_1 = 0;
        $9_1 = 1;
        break block21;
       }
       HEAP32[$0_1 + 32 >> 2] = 3;
       HEAP16[$0_1 + 24 >> 1] = 2;
       HEAP32[$0_1 + 28 >> 2] = 1056602;
       break block21;
      }
      $117(1057143, 33, 1057256);
      wasm2js_trap();
     }
     $117(1057192, 31, 1057272);
     wasm2js_trap();
    }
    $3_1 = $6_1 ? $11_1 : $4_1;
    $4_1 = $6_1 | $10_1;
    HEAP16[$7_1 + 12 >> 1] = 1;
    HEAP16[$7_1 >> 1] = 2;
    $5_1 = ($2_1 | 0) <= 0;
    HEAP32[$7_1 + 8 >> 2] = $5_1 ? 2 : 1;
    HEAP32[$7_1 + 4 >> 2] = $5_1 ? 1057290 : 1057288;
    $5_1 = $2_1 - 1 | 0;
    $2_1 = $5_1 >> 31;
    HEAP16[$7_1 + 14 >> 1] = ($2_1 ^ $5_1) - $2_1;
   }
   HEAP32[$0_1 + 108 >> 2] = $9_1;
   HEAP32[$0_1 + 100 >> 2] = $4_1;
   HEAP32[$0_1 + 96 >> 2] = $3_1;
   HEAP32[$0_1 + 104 >> 2] = $0_1 + 24;
   $1_1 = $119($1_1, $0_1 + 96 | 0);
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
     $117(1056608, 37, 1056648);
     wasm2js_trap();
    }
    block32 : {
     block31 : {
      $3_1 = $0_1 - 2 & 255;
      if ($3_1) {
       $0_1 = 1;
       $1_1 = ($2_1 | 0) < 0;
       $1_1 = $26_1 ? ($1_1 ? 1056591 : 1056592) : $1_1 ? 1056591 : 1;
       $9_1 = $2_1 >>> 31 | $26_1;
       if (($3_1 | 0) != 2) {
        break block31
       }
       HEAP16[$10_1 + 1040 >> 1] = 2;
       if ($24_1) {
        break block32
       }
       HEAP32[$10_1 + 1048 >> 2] = 1;
       HEAP32[$10_1 + 1044 >> 2] = 1056599;
       $3_1 = $10_1 + 1040 | 0;
       break block33;
      }
      HEAP32[$10_1 + 1048 >> 2] = 3;
      HEAP32[$10_1 + 1044 >> 2] = 1056593;
      HEAP16[$10_1 + 1040 >> 1] = 2;
      $1_1 = 1;
      $9_1 = 0;
      $0_1 = 1;
      $3_1 = $10_1 + 1040 | 0;
      break block33;
     }
     HEAP32[$10_1 + 1048 >> 2] = 3;
     HEAP32[$10_1 + 1044 >> 2] = 1056596;
     HEAP16[$10_1 + 1040 >> 1] = 2;
     $3_1 = $10_1 + 1040 | 0;
     break block33;
    }
    HEAP32[$10_1 + 1056 >> 2] = $24_1;
    HEAP16[$10_1 + 1052 >> 1] = 0;
    $0_1 = 2;
    HEAP32[$10_1 + 1048 >> 2] = 2;
    HEAP32[$10_1 + 1044 >> 2] = 1056600;
    $3_1 = $10_1 + 1040 | 0;
    break block33;
   }
   $1_1 = ($2_1 | 0) < 0;
   $35_1 = $1_1 ? 1056591 : 1;
   $36_1 = $1_1 ? 1056591 : 1056592;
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
           $6_1 = HEAP32[$3_1 + 1057296 >> 2];
           $9_1 = HEAP32[$3_1 + 1057300 >> 2];
           $11_1 = $0_1;
           $3_1 = $2_1 & 31;
           if (($2_1 & 63) >>> 0 >= 32) {
            $1_1 = $0_1 << $3_1;
            $0_1 = 0;
           } else {
            $1_1 = (1 << $3_1) - 1 & $11_1 >>> 32 - $3_1 | $1_1 << $3_1;
            $0_1 = $11_1 << $3_1;
           }
           $148($21_1, $6_1, $9_1, $0_1, $1_1);
           $2_1 = HEAP32[$21_1 + 4 >> 2] >>> 31 | 0;
           $3_1 = $2_1 + HEAP32[$21_1 + 8 >> 2] | 0;
           $1_1 = HEAP32[$21_1 + 12 >> 2];
           $1_1 = $2_1 >>> 0 > $3_1 >>> 0 ? $1_1 + 1 | 0 : $1_1;
           $11_1 = $1_1;
           $6_1 = $3_1;
           $15_1 = -64 - ($4_1 + HEAPU16[$5_1 + 1057304 >> 1] | 0) | 0;
           $0_1 = $15_1 & 31;
           if (($15_1 & 63) >>> 0 >= 32) {
            $0_1 = $1_1 >>> $0_1 | 0
           } else {
            $0_1 = ((1 << $0_1) - 1 & $1_1) << 32 - $0_1 | $3_1 >>> $0_1
           }
           $18_1 = HEAPU16[$5_1 + 1057306 >> 1];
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
            if (HEAPU32[($12_1 << 2) + 1059448 >> 2] > $0_1 >>> 0) {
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
          $117(1058592, 28, 1058620);
          wasm2js_trap();
         }
         $117(1058636, 36, 1058672);
         wasm2js_trap();
        }
        $117(1057143, 33, 1058688);
        wasm2js_trap();
       }
       $125($3_1, 81, 1058704);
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
          $140(1058720);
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
         $142($8_1, $17_1, $12_1, 0, $18_1, $14_1, $3_1, $5_1, $0_1, $1_1, $19_1, $9_1);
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
        $142($8_1, $17_1, $12_1, $15_1, $18_1, $14_1, $3_1, $5_1, $19_1, $9_1, $11_1, $0_1);
        break block43;
       }
       $125($12_1, $12_1, 1058736);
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
      $142($8_1, $17_1, $12_1, $15_1, $18_1, $14_1, $11_1, $1_1, $0_1, $6_1, $19_1, $9_1);
      break block43;
     }
     $125($1_1, $12_1, 1058752);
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
                    $150($8_1 + 20 | 0, 0, 152);
                    $150($8_1 + 180 | 0, 0, 156);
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
                      $127($8_1 + 12 | 0, $2_1);
                      break block50;
                     }
                     $127($8_1 + 176 | 0, 0 - $2_1 << 16 >> 16);
                    }
                    block51 : {
                     if (($17_1 | 0) < 0) {
                      $143($8_1 + 12 | 0, 0 - $17_1 & 65535);
                      break block51;
                     }
                     $143($8_1 + 176 | 0, $1_1 & 32767);
                    }
                    $149($8_1 + 668 | 0, $8_1 + 176 | 0, 164);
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
                    $3_1 = HEAP32[($7_1 << 2) + 1059452 >> 2] << 1;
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
                    $149($1_1, $0_1, 164);
                    $25_1 = $127($1_1, 1);
                    $1_1 = $8_1 + 504 | 0;
                    $149($1_1, $0_1, 164);
                    $20_1 = $127($1_1, 2);
                    $1_1 = $8_1 + 668 | 0;
                    $149($1_1, $0_1, 164);
                    $38_1 = $8_1 + 172 | 0;
                    $39_1 = $8_1 + 336 | 0;
                    $40_1 = $8_1 + 500 | 0;
                    $41_1 = $8_1 + 664 | 0;
                    $30_1 = $127($1_1, 3);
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
                     $125($12_1, $12_1, 1059244);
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
                     $150($3_1 + $15_1 | 0, 48, $0_1);
                    }
                    HEAP16[$19_1 + 8 >> 1] = $17_1;
                    HEAP32[$19_1 + 4 >> 2] = $16_1;
                    break block92;
                   }
                   $117(1058592, 28, 1059148);
                   wasm2js_trap();
                  }
                  $117(1058784, 29, 1059164);
                  wasm2js_trap();
                 }
                 $117(1058832, 28, 1059180);
                 wasm2js_trap();
                }
                $117(1059076, 54, 1059292);
                wasm2js_trap();
               }
               $117(1059004, 55, 1059276);
               wasm2js_trap();
              }
              $117(1056684, 27, 1056740);
              wasm2js_trap();
             }
             $124($3_1, $16_1, $12_1, 1059260);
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
                  $150($1_1 + 1 | 0, 48, $3_1);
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
                  $150($15_1 + 1 | 0, 48, $1_1);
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
                $125($1_1, $12_1, 1059196);
                wasm2js_trap();
               }
               $124(0, $0_1, $12_1, 1059212);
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
            $124(0, $0_1, $12_1, 1059228);
            wasm2js_trap();
           }
           HEAP32[$19_1 >> 2] = $15_1;
           global$0 = $8_1 + 832 | 0;
           break block105;
          }
          $124(0, $2_1, 40, 1056740);
          wasm2js_trap();
         }
         $124(0, $0_1, 40, 1056740);
         wasm2js_trap();
        }
        $125(40, 40, 1056740);
        wasm2js_trap();
       }
       $124(0, $9_1, 40, 1056740);
       wasm2js_trap();
      }
      $124(0, $1_1, 40, 1056740);
      wasm2js_trap();
     }
     $117(1056711, 26, 1056740);
     wasm2js_trap();
    }
   }
   $1_1 = $26_1 ? $36_1 : $35_1;
   $9_1 = $26_1 | $37_1;
   $0_1 = HEAP16[$10_1 + 1096 >> 1];
   if (($0_1 | 0) > ($18_1 | 0)) {
    $118($10_1 + 8 | 0, HEAP32[$10_1 + 1088 >> 2], HEAP32[$10_1 + 1092 >> 2], $0_1, $24_1, $10_1 + 1040 | 0);
    $0_1 = HEAP32[$10_1 + 12 >> 2];
    $3_1 = HEAP32[$10_1 + 8 >> 2];
    break block33;
   }
   $0_1 = 2;
   HEAP16[$10_1 + 1040 >> 1] = 2;
   if (!$24_1) {
    $0_1 = 1;
    HEAP32[$10_1 + 1048 >> 2] = 1;
    HEAP32[$10_1 + 1044 >> 2] = 1056599;
    $3_1 = $10_1 + 1040 | 0;
    break block33;
   }
   HEAP32[$10_1 + 1056 >> 2] = $24_1;
   HEAP16[$10_1 + 1052 >> 1] = 0;
   HEAP32[$10_1 + 1048 >> 2] = 2;
   HEAP32[$10_1 + 1044 >> 2] = 1056600;
   $3_1 = $10_1 + 1040 | 0;
  }
  HEAP32[$10_1 + 1100 >> 2] = $0_1;
  HEAP32[$10_1 + 1096 >> 2] = $3_1;
  HEAP32[$10_1 + 1092 >> 2] = $9_1;
  HEAP32[$10_1 + 1088 >> 2] = $1_1;
  $0_1 = $119($34_1, $10_1 + 1088 | 0);
  global$0 = $10_1 + 1136 | 0;
  return $0_1 | 0;
 }
 
 function $148($0_1, $1_1, $2_1, $3_1, $4_1) {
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
 
 function $149($0_1, $1_1, $2_1) {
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
 
 function $150($0_1, $1_1, $2_1) {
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
  __inlined_func$_ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E$10 : {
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
            break __inlined_func$_ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E$10;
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
         break __inlined_func$_ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E$10;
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
       break __inlined_func$_ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E$10;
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
     break __inlined_func$_ZN17compiler_builtins3int4udiv10divmod_u6417h6026910b5ed08e40E$10;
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
 var FUNCTION_TABLE = [null, $147, $2, $108, $144, $145, $69, $6, $68, $67, $70, $85, $94, $6, $103, $102, $107, $101, $100, $98, $99, $6, $97, $105, $104, $106, $96, $95, $6, $115, $114, $116, $113, $138, $139, $108, $133, $135, $137, $146];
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
  "ce_create": $71, 
  "ce_destroy": $72, 
  "ce_forge": $73, 
  "ce_out_ptr": $74, 
  "ce_set_boss": $75, 
  "ce_set_dummy": $76, 
  "ce_set_hp": $77, 
  "ce_set_wild": $78, 
  "ce_snapshot": $79, 
  "ce_step": $80, 
  "ce_version": $81
 };
}

var retasmFunc = asmFunc({
});
export var memory = retasmFunc.memory;
export var ce_create = retasmFunc.ce_create;
export var ce_destroy = retasmFunc.ce_destroy;
export var ce_forge = retasmFunc.ce_forge;
export var ce_out_ptr = retasmFunc.ce_out_ptr;
export var ce_set_boss = retasmFunc.ce_set_boss;
export var ce_set_dummy = retasmFunc.ce_set_dummy;
export var ce_set_hp = retasmFunc.ce_set_hp;
export var ce_set_wild = retasmFunc.ce_set_wild;
export var ce_snapshot = retasmFunc.ce_snapshot;
export var ce_step = retasmFunc.ce_step;
export var ce_version = retasmFunc.ce_version;
