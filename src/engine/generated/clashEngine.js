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
  base64DecodeToExistingUint8Array(bufferView, 1048576, "wAEuwAAWc2xpY2UgaW5kZXggc3RhcnRzIGF0IMANIGJ1dCBlbmRzIGF0IMAAIGluZGV4IG91dCBvZiBib3VuZHM6IHRoZSBsZW4gaXMgwBIgYnV0IHRoZSBpbmRleCBpcyDAABJyYW5nZSBzdGFydCBpbmRleCDAIiBvdXQgb2YgcmFuZ2UgZm9yIHNsaWNlIG9mIGxlbmd0aCDAABByYW5nZSBlbmQgaW5kZXggwCIgb3V0IG9mIHJhbmdlIGZvciBzbGljZSBvZiBsZW5ndGggwAAGUk9VTkQgwAARbWluID4gbWF4LiBtaW4gPSDACCwgbWF4ID0gwAAkbWluID4gbWF4LCBvciBlaXRoZXIgd2FzIE5hTi4gbWluID0gwAgsIG1heCA9IMAAEGFzc2VydGlvbiBgbGVmdCDAFyByaWdodGAgZmFpbGVkCiAgbGVmdDogwAkKIHJpZ2h0OiDAABBhc3NlcnRpb24gYGxlZnQgwBAgcmlnaHRgIGZhaWxlZDogwAkKICBsZWZ0OiDACQogcmlnaHQ6IMAASGNhbm5vdCBhY2Nlc3MgYSBUaHJlYWQgTG9jYWwgU3RvcmFnZSB2YWx1ZSBkdXJpbmcgb3IgYWZ0ZXIgZGVzdHJ1Y3Rpb246IMAAwAI6IMAAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9jb3JlL3NyYy9udW0vaW1wL2ZsdDJkZWMvc3RyYXRlZ3kvZ3Jpc3UucnMAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9hbGxvYy9zcmMvZm10LnJzAC9ydXN0Yy8yZDgxNDRiNzg4MDU5N2I2ZTZkM2RmZDYzYTlhOWVmYWUzZjUzM2QzL2xpYnJhcnkvY29yZS9zcmMvbnVtL2ltcC9kaXlfZmxvYXQucnMAc3JjL21vdmVzLnJzAC9ydXN0Yy8yZDgxNDRiNzg4MDU5N2I2ZTZkM2RmZDYzYTlhOWVmYWUzZjUzM2QzL2xpYnJhcnkvc3RkL3NyYy9zeXMvdGhyZWFkX2xvY2FsL25vX3RocmVhZHMucnMAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9zdGQvc3JjL3N5cy9zeW5jL3J3bG9jay9ub190aHJlYWRzLnJzAHNyYy9haXIucnMAL3J1c3RjLzJkODE0NGI3ODgwNTk3YjZlNmQzZGZkNjNhOWE5ZWZhZTNmNTMzZDMvbGlicmFyeS9jb3JlL3NyYy9udW0vaW1wL2ZsdDJkZWMvc3RyYXRlZ3kvZHJhZ29uLnJzAC9ydXN0Yy8yZDgxNDRiNzg4MDU5N2I2ZTZkM2RmZDYzYTlhOWVmYWUzZjUzM2QzL2xpYnJhcnkvY29yZS9zcmMvbnVtL2ltcC9iaWdudW0ucnMAc3JjL3NpbS5ycwAvcnVzdGMvMmQ4MTQ0Yjc4ODA1OTdiNmU2ZDNkZmQ2M2E5YTllZmFlM2Y1MzNkMy9saWJyYXJ5L3N0ZC9zcmMvdGhyZWFkL2xvY2FsLnJzAHNyYy9haS5ycwAvcnVzdGMvMmQ4MTQ0Yjc4ODA1OTdiNmU2ZDNkZmQ2M2E5YTllZmFlM2Y1MzNkMy9saWJyYXJ5L2FsbG9jL3NyYy9yYXdfdmVjL21vZC5ycwAvcnVzdGMvMmQ4MTQ0Yjc4ODA1OTdiNmU2ZDNkZmQ2M2E5YTllZmFlM2Y1MzNkMy9saWJyYXJ5L2NvcmUvc3JjL251bS9pbXAvZmx0MmRlYy9tb2QucnMAL3J1c3QvZGVwcy9kbG1hbGxvYy0wLjIuMTMvc3JjL2RsbWFsbG9jLnJzAHNyYy9saWIucnMAc3JjL3VsdHJhLnJzAC9ydXN0Yy8yZDgxNDRiNzg4MDU5N2I2ZTZkM2RmZDYzYTlhOWVmYWUzZjUzM2QzL2xpYnJhcnkvY29yZS9zcmMvbnVtL2YzMi5ycwAAAIgEEABPAAAArAEAABkAAABBdHRlbXB0ZWQgdG8gaW5pdGlhbGl6ZSB0aHJlYWQtbG9jYWwgd2hpbGUgaXQgaXMgYmVpbmcgZHJvcHBlZAAA/gIQAF4AAABrAAAADQAAAHt9AAC2BRAACgAAAFkAAAAZAAAAtgUQAAoAAAAxAAAAGAAAALYFEAAKAAAAqQAAABkAAAC2BRAACgAAAGYAAAAVAAAAtgUQAAoAAACaAAAAGQAAALYFEAAKAAAAeQAAABkAAAC2BRAACgAAAEcAAAAZAAAAtgUQAAoAAACLAAAAGQAAALYFEAAKAAAAjQAAAC8AAAC2BRAACgAAACgAAAAZAAAAfQQQAAoAAABFBQAAQAAAAAUAAADOBRAASwAAAB0GAAAJAAAACgAAABoAAAAsAAAAOgAAAEYAAABOAAAAVQAAAFoAAABeAAAA2AQQAAkAAABtAAAAGAAAABYAEwAQAA4ADAAKAAkACAAHAAAA2AQQAAkAAACRAAAAXwAAABYAAAAgAAAALAAAADYAAAA+AAAARgAAAEwAAABSAAAAVgAAAAAAAAABAAAAAgAAAAMAAAAFAAAABwAAAAkAAAALAAAADQAAANgEEAAJAAAAsgAAABgAAAAFAAAADgAAABoAAAAmAAAAMgAAADwAAABEAAAATAAAAFIAAADYBBAACQAAAMwAAAAUAAAADAAAABgAAAAoAAAANgAAAEIAAABMAAAAVAAAAFoAAABeAAAA2AQQAAkAAADlAAAAFAAAANgEEAAJAAAAYAAAADgAAAAiAAAAGgAAABMAAAAPAAAADAAAAAkAAAAHAAAABgAAAAUAAADYBBAACQAAACsBAAAVAAAAd2hvb3NoX2hlYXZ5d2hvb3NoX2xpZ2h0dGh1ZHNwZWNpYWxfY2FzdH0EEAAKAAAAmQEAABEAAAByb3VuZF9iZWxsRklHSFQhZmlnaHRfc3RhcnR0ZWNoAH0EEAAKAAAAsQQAABsAAABGSU5BTCBST1VORHByb2plY3RpbGVzdXBlcl9mbGFzaFRJTUUgT1ZFUiAtIENQVVRJTUUgT1ZFUiAtIFAxa29LLk8uIVBFUkZFQ1QgSy5PLiFET1VCTEUgSy5PLiFST1VORCAxd2FycGRyaWxsAAAAAACAPwAAgD8AAIC/DAAWACAAdGhyb3doaXRfaGVhdnl9BBAACgAAALUFAAArAAAAfQQQAAoAAAC7BQAALgAAAH0EEAAKAAAAwQUAACUAAABjbGFzaERFRkVBVGRlZmVhdHZpY3Rvcnl9BBAACgAAAA8GAAAaAAAAfQQQAAoAAABsBQAAIAAAAH0EEAAKAAAAcAUAABsAAAB9BBAACgAAAJwFAAAvAAAAYnVyc3QAAAB9BBAACgAAAF8FAAAuAAAAfQQQAAoAAAA+BQAAMAAAAH0EEAAKAAAAPgUAAEYAAAB9BBAACgAAAE0FAAApAAAAfQQQAAoAAADQBQAAIQAAAH0EEAAKAAAA0gUAABQAAAB9BBAACgAAAAIGAAAdAAAAcGFycnlfc3RhbmNlZGFzaGp1bXB9BBAACgAAALUGAAAfAAAAYXJtb3JoaXRfbGlnaHRoaXRfc3VwZXJjb3VudGVyYmxvY2twYXJyeX0EEAAKAAAAHgYAABYAAABsYW5kAQAAAAIAAAADAAAAfQAAAIXrkT/QAgAAjAAAAPYonD/QAgAAmAAAAArXoz9YAgAAa2Fpcm9icmFtdmVzcGVyY29yYXNvbGlzdW1icmFydW1ib25pdmF0YW1ib29yaWVsbmFkaXJ6YXJla21pcmVsYWJvbGRvYWxiYQABAgMEBQYHCAkKCwwNDsEFEAAMAAAAigAAAEIAAADBBRAADAAAAJsAAAAjAAAAwQUQAAwAAACnAAAATwAAAGlkbGV3YWxrY3JvdWNobGlnaHRoZWF2eXNwZWNpYWxzdXBlcmhpdHN0dW5rbm9ja2Rvd25sb3dzd2VlcGFpcl9saWdodGFpcl9oZWF2eXNraWxsdGhyb3duZ2V0dXBzdGFnZ2VycG93ZXJ1bHRyYWFpcl9wb3dlcmludHJvZmlnaHRyb3VuZF9lbmRtYXRjaF9lbmR7ZnJhbWVtb2Rlc3RhZ2VwaGFzZXBoYXNlVGltZXJyb3VuZHRpbWVyU2VjaGl0c3RvcHNsb3dtb3NoYWtlc3VwZXJGcmVlemVzdXBlck93bmVyYmFubmVyd2lubmVyc2NvcmVmaWdodGVyc1tdLHByb2plY3RpbGVzc3BhcmtzZXZlbnRzXX0sa2luZHh5bGlmZW1heExpZmV9b3duZXJ2eHZ5d2hhZ2VkZWxheWZhY2luZ2hwbWF4SHBtZXRlcnNwaXJpdHBvd2VyVGltZXJwb3dlclRvdGFsYWN0aW9uYWN0aW9uRnJhbWVhY3Rpb25Ub3RhbGNvbWJvSGl0c2NvbWJvRG1nY29tYm9UaW1lcmxhc3RIaXREbWd3aW5zZmxhc2hpbnZ1bG5kb3duc3R1bnRocm93RGlybm90ZW5vdGVUaW1lcnBvd2VyX2Rvd25wb3dlcl91cHNreV9wYWdvZGFtb2x0ZW5fYW52aWxjeWJlcl9yb29mdG9wY29yYWxfaGFyYm9yYW1iZXJfb2JzZXJ2YXRvcnljbG9ja3dvcmtfc2FuY3R1bXJvb3RfdmlsbGFnZWZyb3plbl9jYXJpbGxvbnN0b3JtX2Zlc3RpdmFsbWlycm9yX3BhbGFjZWVkZ2Vfb2ZfbmlnaHRtb29ubGl0X3NhdmFubmFwYXBlcl9nYXJkZW5lbGRlcl9mb3Jlc3Rjcm93bl9vZl9ub29uuwMQAAoAAAA7AAAAHg==");
  base64DecodeToExistingUint8Array(bufferView, 1052286, "wEAAAJRCAADQQTMzs0AAAAAACAANABcADwABAAABAAAAAPECEAAMAAAAjAEAAA0AAADxAhAADAAAAI4BAAARAAAAwQUQAAwAAABSAAAADQAAAAYAAAAMAAAABAAAAAcAAAAIAAAACQAAAG9wZW4tY2xhc2gtcnVzdCA0LjAuMAAAAAE=");
  base64DecodeToExistingUint8Array(bufferView, 1052432, "AQAAAAE=");
  base64DecodeToExistingUint8Array(bufferView, 1052452, "AQAAAEwEAABCBAAAJAQAAAsEAADeAwAAEAQAABAEAABgBAAA6AMAAPwDAAD8AwAATAQAAAYEAAAaBAAAOAQAAJqZmUDNzGxAZmamQM3MjECamYlAMzOTQGZmlkAAAKBAAACAQM3MjEAAAIBAZmaWQDMzk0DNzGxAAACQQJqZWcFmZkbBMzNjwTMzU8EAAFDBmplZwQAAYMHNzFzBmplJwWZmVsHNzEzBZmZWwc3MXMFmZkbBmplZwc3MHEGamflAAAAwQTMzE0HNzAxBMzMjQQAAIEGamSlBZmYGQZqZGUHNzAxBzcwcQc3MHEEAAABBAAAgQTwAAAA7AAAAOAAAADYAAAAyAAAAOgAAADIAAAA6AAAAOAAAADYAAAA5AAAAOgAAADYAAAA5AAAAOAAAAAAAeEIAAGBCAABkQgAAhEIAAFhCAAB4QgAAWEIAAIBCAABoQgAAgEIAAHRCAAB8QgAAfEIAAHhCAAB8QngAAAB2AAAAcwAAAHAAAABoAAAAdgAAAGoAAAB2AAAAdAAAAG4AAABxAAAAeAAAAG4AAAB0AAAAcgAAAAAAmEIAAI5CAACOQgAArEIAAIhCAACSQgAAjEIAAKRCAACUQgAAnEIAAJhCAACeQgAApEIAAJxCAACeQowAAACRAAAAXgAAAH0AAABaAAAAbgAAAEgAAACKAAAAXAAAAFoAAACGAAAAjAAAAFgAAACYAAAAWAAAAAAApEIAAKhCAABIQgAApEIAAEhCAABwQgAASEIAAKBCAABIQgAASEIAAKhCAACgQgAASEIAAHhCAABIQgAAAQABAQEAAQEAAAEAAQCamdlAZmamQAAAAADNzOxAAAAAAAAAYEAAAAAAMzPzQA==");
  base64DecodeToExistingUint8Array(bufferView, 1053114, "wEAAAOBAAAAAAM3MrEAAAAAA5gAAAA4BAADhAAAA8AAAAPUAAAAEAQAA6wAAAPUAAAD/AAAA+gAAAAkBAAD6AAAA8AAAAAkBAAD/AAAAAAAAAQEAAAAAAQAAAAABAAoAAAAMAAAADQAAAAwAAAARAAAAEQAAAAwAAAAPAAAADgAAAA0AAAANAAAADwAAAAwAAAAMAAAADQAAAJwNEACmDRAAsg0QAL8NEADLDRAA3A0QAO0NEAD5DRAACA4QABYOEAAjDhAAMA4QAD8OEABLDhAAVw4QAAUAAAAEAAAABgAAAAQAAAAFAAAABQAAAAUAAAAEAAAABQAAAAUAAAAFAAAABQAAAAYAAAAFAAAABAAAACgLEAAtCxAAMQsQADcLEAA7CxAAQAsQAEULEABKCxAATgsQAFMLEABYCxAAXQsQAGILEABoCxAAbQsQAAQAAAAEAAAABgAAAAQAAAAEAAAABQAAAAUAAAAFAAAABQAAAAcAAAAFAAAABwAAAAkAAAAHAAAABgAAAAMAAAAFAAAACQAAAAkAAAAFAAAABQAAAAYAAAAFAAAABwAAAAUAAAAFAAAACQAAALALEAC0CxAAuAsQAKgKEACkChAA2goQAN8KEAC+CxAAwwsQAMgLEADPCxAA1AsQANsLEADZCRAA0wkQAOQLEADnCxAA7AsQAPULEAD+CxAAigkQAAMMEAAJDBAADgwQABUMEAAaDBAAHwwQAAUAAAAFAAAACQAAAAkAAAAoDBAALQwQADIMEAA7DBAAPgAAADoAAAAsAAAAMAAAABoAAAAuAAAAMAAAADoAAAAwAAAAJgAAADYAAAA8AAAALAAAADoAAAAq");
  base64DecodeToExistingUint8Array(bufferView, 1053764, "IgAAAAAAAAA0AAAAJAAAACIAAAAAAAAAIgAAACo=");
  base64DecodeToExistingUint8Array(bufferView, 1053804, "JgAAAAAAAAAoAAAAFgAAAAoAAAASAAAADgAAAAoAAAAOAAAAFAAAABQAAAAKAAAADgAAAAoAAAASAAAADgAAAAkAAAAQAAAADgAAABoAAAAKAAAACgAAAAgAAAAQAAAADAAAAAoAAAAUAAAACgAAABQAAAAQAAAACAAAABgAAAAKAAAABQADAAQAAwADAAMABQAFAAMAAwAEAAUABQAKAAoACQAKAAoACgAIAAkACgAKAAoACQAJAAYACQAHAAkACQAJAAYABgAJAAkACAAGAAYAJgAoACQAJgAiACIALgAmACoAIAAmACwAIgAoACYA6gEAAKkBAADMAQAAvQEAAMwBAACfAQAAzAEAAMwBAACfAQAAvQEAAMwBAADMAQAAvQEAAKkBAAAMAAAADAAAAAQAAAANAAAADgAAAA8AAAAAAAAACAAAAAQAAAAQAAAAEQAAABIAAAATAAAAFAAAABAAAAAEAAAAFQAAABYAAAAXAAAAGAAAAFz26V/cAva58cFwbPJhwSRK/gw0cU/3X9845Hkl/hx0YXNzZXJ0aW9uIGZhaWxlZDogcHNpemUgPj0gc2l6ZSArIG1pbl9vdmVyaGVhZAAAiwUQACoAAACxBAAACQAAAGFzc2VydGlvbiBmYWlsZWQ6IHBzaXplIDw9IHNpemUgKyBtYXhfb3ZlcmhlYWQAAIsFEAAqAAAAtwQAAA0AAAByd2xvY2sgb3ZlcmZsb3dlZCByZWFkIGxvY2tzXQMQAF0AAAAVAAAALAAAAAAAAAAIAAAABAAAABkAAABBY2Nlc3NFcnJvcgAMAAAADAAAAAQAAAAaAAAAcndsb2NrIGhhcyBub3QgYmVlbiBsb2NrZWQgZm9yIHJlYWRpbmcAAF0DEABdAAAAPgAAAAkAAABjYXBhY2l0eSBvdmVyZmxvdwAAAOIEEABQAAAAHAAAAAUAAAAbAAAADAAAAAQAAAAcAAAAHQAAAB4=");
  base64DecodeToExistingUint8Array(bufferView, 1054552, "AQAAAB8AAABhIGZvcm1hdHRpbmcgdHJhaXQgaW1wbGVtZW50YXRpb24gcmV0dXJuZWQgYW4gZXJyb3Igd2hlbiB0aGUgdW5kZXJseWluZyBzdHJlYW0gZGlkIG5vdAAAUgIQAEgAAACPAgAADgAAAEVycm9yMDEyMzQ1Njc4OWFiY2RlZgAAAAAAAAAEAAAABAAAACYAAABhc3NlcnRpb24gZmFpbGVkOiBwYXJ0cy5sZW4oKSA+PSA0YXNzZXJ0aW9uIGZhaWxlZDogYnVmLmxlbigpID49IE1BWF9TSUdfRElHSVRTLStOYU5pbmYwMC4wZTAwRTBhc3NlcnRpb24gZmFpbGVkOiBidWYubGVuKCkgPj0gbWF4bGVuAAAAMwUQAFcAAACLAgAADQAAAH0AAACbAhAAVQAAAC4AAAAJAAAAYXNzZXJ0aW9uIGZhaWxlZDogb3RoZXIgPiAwYXNzZXJ0aW9uIGZhaWxlZDogbm9ib3Jyb3cgfQAqBBAAUgAAAIQBAAABAAAAYXNzZXJ0aW9uIGZhaWxlZDogZGlnaXRzIDwgNDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwPT0hPW1hdGNoZXMwMDAxMDIwMzA0MDUwNjA3MDgwOTEwMTExMjEzMTQxNTE2MTcxODE5MjAyMTIyMjMyNDI1MjYyNzI4MjkzMDMxMzIzMzM0MzUzNjM3MzgzOTQwNDE0MjQzNDQ0NTQ2NDc0ODQ5NTA1MTUyNTM1NDU1NTY1NzU4NTk2MDYxNjI2MzY0NjU2NjY3Njg2OTcwNzE3MjczNzQ3NTc2Nzc3ODc5ODA4MTgyODM4NDg1ODY4Nzg4ODk5MDkxOTI5Mzk0OTU5Njk3OTg5OS5hdHRlbXB0IHRvIGRpdmlkZSBieSB6ZXJvYXR0ZW1wdCB0byBjYWxjdWxhdGUgdGhlIHJlbWFpbmRlciB3aXRoIGEgZGl2aXNvciBvZiB6ZXJvYXNzZXJ0aW9uIGZhaWxlZDogIWJ1Zi5pc19lbXB0eSgpMwUQAFcAAAC3AAAABQAAAGFzc2VydGlvbiBmYWlsZWQ6IGJ1ZlswXSA+IGInMCcAMwUQAFcAAAC4AAAABQAAADMFEABXAAAAuQAAAAUAAAAzBRAAVwAAAAkBAAAFAAAAMwUQAFcAAAAKAQAABQAAAGVFZS1FLQAA30UaPQPPGubB+8z+AAAAAMrGmscX/nCr3PvU/gAAAABP3Ly+/LF3//b73P4AAAAADNZrQe+RVr4R/OT+AAAAADz8f5CtH9CNLPzs/gAAAACDmlUxKFxR00b89P4AAAAAtcmmrY+scZ1h/Pz+AAAAAMuL7iN3Ipzqe/wE/wAAAABtU3hAkUnMrpb8DP8AAAAAV862XXkSPIKx/BT/AAAAADdW+002lBDCy/wc/wAAAABPmEg4b+qWkOb8JP8AAAAAxzqCJcuFdNcA/Sz/AAAAAPSXv5fNz4agG/00/wAAAADlrCoXmAo07zX9PP8AAAAAjrI1KvtnOLJQ/UT/AAAAADs/xtLf1MiEa/1M/wAAAAC6zdMaJ0TdxYX9VP8AAAAAlsklu86fa5Og/Vz/AAAAAISlYn0kbKzbuv1k/wAAAAD22l8NWGaro9X9bP8AAAAAJvHD3pP44vPv/XT/AAAAALiA/6qorbW1Cv58/wAAAACLSnxsBV9ihyX+hP8AAAAAUzDBNGD/vMk//oz/AAAAAFUmupGMhU6WWv6U/wAAAAC9filwJHf533T+nP8AAAAAj7jluJ+936aP/qT/AAAAAJR9dIjPX6n4qf6s/wAAAADPm6iPk3BEucT+tP8AAAAAaxUPv/jwCIrf/rz/AAAAALYxMWVVJbDN+f7E/wAAAACsf3vQxuI/mRT/zP8AAAAABjsrKsQQXOQu/9T/AAAAANOSc2mZJCSqSf/c/wAAAAAOygCD8rWH/WP/5P8AAAAA6xoRkmQI5bx+/+z/AAAAAMyIUG8JzLyMmf/0/wAAAAAsZRniWBe30bP//P8=");
  base64DecodeToExistingUint8Array(bufferView, 1056118, "QJzO/wQ=");
  base64DecodeToExistingUint8Array(bufferView, 1056132, "EKXU6Oj/DAAAAAAAAABirMXreK0DABQAAAAAAIQJlPh4OT+BHgAcAAAAAACzFQfJe86XwDgAJAAAAAAAcFzqe84yfo9TACwAAAAAAGiA6aukONLVbQA0AAAAAABFIpoXJidPn4gAPAAAAAAAJ/vE1DGiY+2iAEQAAAAAAKityIw4Zd6wvQBMAAAAAADbZasajgjHg9gAVAAAAAAAmh1xQvkdXcTyAFwAAAAAAFjnG6YsaU2SDQFkAAAAAADqjXAaZO4B2icBbAAAAAAASnfvmpmjbaJCAXQAAAAAAIVrfbR7eAnyXAF8AAAAAAB3GN15oeRUtHcBhAAAAAAAwsWbW5KGW4aSAYwAAAAAAD1dlsjFUzXIrAGUAAAAAACzoJf6XLQqlccBnAAAAAAA41+gmb2fRt7hAaQAAAAAACWMOds0wpul/AGsAAAAAABcn5ijcprG9hYCtAAAAAAAzr7pVFO/3LcxArwAAAAAAOJBIvIX8/yITALEAAAAAACleFzTm84gzGYCzAAAAAAA31Mhe/NaFpiBAtQAAAAAADowH5fctaDimwLcAAAAAACWs+NcU9HZqLYC5AAAAAAAPESnpNl8m/vQAuwAAAAAABBEpKdMTHa76wL0AAAAAAAanEC2746riwYD/AAAAAAALIRXphDvH9AgAwQBAAAAACkxkenlpBCbOwMMAQAAAACdDJyh+5sQ51UDFAEAAAAAKfQ7YtkgKKxwAxwBAAAAAIXPp3peS0SAiwMkAQAAAAAt3awDQOQhv6UDLAEAAAAAj/9EXi+cZ47AAzQBAAAAAEG4jJydFzPU2gM8AQAAAACpG+O0ktsZnvUDRAEAAAAA2Xffum6/lusPBEwBAAAAAGFzc2VydGlvbiBmYWlsZWQ6IGQubWFudCA+IDDvARAAYgAAAN4BAAAFAAAAYXNzZXJ0aW9uIGZhaWxlZDogZC5tYW50IDwgKDEgPDwgNjEp7wEQAGIAAADfAQAABQAAAO8BEABiAAAA4AEAAAUAAADvARAAYgAAAH8AAAAVAAAA7wEQAGIAAAA1AgAAEQAAAO8BEABiAAAAOAIAAAkAAADvARAAYgAAAG4CAAAJAAAA7wEQAGIAAACrAAAABQAAAGFzc2VydGlvbiBmYWlsZWQ6IGQubWludXMgPiAwAAAA7wEQAGIAAACsAAAABQAAAGFzc2VydGlvbiBmYWlsZWQ6IGQucGx1cyA+IDDvARAAYgAAAK0AAAAFAAAA7wEQAGIAAACwAAAABQAAAGFzc2VydGlvbiBmYWlsZWQ6IGQubWFudCArIGQucGx1cyA8ICgxIDw8IDYxKQAAAO8BEABiAAAAsQAAAAUAAADvARAAYgAAAAwBAAARAAAA7wEQAGIAAAAPAQAACQAAAO8BEABiAAAAQgEAAAkAAABhc3NlcnRpb24gZmFpbGVkOiBkLm1hbnQuY2hlY2tlZF9zdWIoZC5taW51cykuaXNfc29tZSgpAO8BEABiAAAArwAAAAUAAABhc3NlcnRpb24gZmFpbGVkOiBkLm1hbnQuY2hlY2tlZF9hZGQoZC5wbHVzKS5pc19zb21lKCkAAO8BEABiAAAArgAAAAUAAADGAxAAYwAAAA0BAAAFAAAAxgMQAGMAAAAOAQAABQAAAMYDEABjAAAADwEAAAUAAADGAxAAYwAAAHQBAAAkAAAAxgMQAGMAAAB5AQAALwAAAMYDEABjAAAAhgEAABIAAADGAxAAYwAAAGgBAAANAAAAxgMQAGMAAABOAQAAIgAAAMYDEABjAAAAEQEAAAUAAADGAxAAYwAAABABAAAFAAAAxgMQAGMAAAB4AAAABQAAAMYDEABjAAAAeQAAAAUAAADGAxAAYwAAAHoAAAAFAAAAxgMQAGMAAAB9AAAABQAAAMYDEABjAAAAxAAAAAkAAADGAxAAYwAAAP0AAAANAAAAxgMQAGMAAAAEAQAAEgAAAMYDEABjAAAAfAAAAAUAAADGAxAAYwAAAHsAAAAFAAAAAQAAAAoAAABkAAAA6AMAABAnAACghgEAQEIPAICWmAAA4fUFAMqaO8Fv8oYjAAAAge+shVtBbS3uBAAAAR9qv2TtOG7tl6fa9Pk/6QNPGAABPpUuCZnfA/04FQ8v5HQj7PXP0wjcBMTasM28GX8zpgMmH+lOAgAAAXwumFuH075yn9nYhy8VEsZQ3mtwbkrPD9iV1W5xsiawZsatJDYVHVrTQjwOVP9jwHNVzBfv+WXyKLxV98fcgNztbvTO79xf91MFAO8BEABiAAAA8QIAACYAAADvARAAYgAAAOUCAAAmAAAA7wEQAGIAAADOAgAAJgAAADB4MDEyMzQ1Njc4OUFCQ0RFRlJlZkNlbGwgYWxyZWFkeSBtdXRhYmx5IGJvcnJvd2VkUmVmQ2VsbCBhbHJlYWR5IGJvcnJvd2VkAABBGRAAQxkQAEUZEAACAAAAAgAAAAcAAAADAAAABAAAAAQAAAAGAAAAg/miAERObgD8KRUA0VcnAN009QBi28AAPJmVAEGQQwBjUf4Au96rALdhxQA6biQA0k1CAEkG4AAJ6i4AHJLRAOsd/gApsRwA6D6nAPU1ggBEuy4AnOmEALQmcABBfl8A1pE5AFODOQCc9DkAi1+EACj5vQD4HzsA3v+XAA+YBQARL+8AClqLAG0fbQDPfjYACcsnAEZPtwCeZj8ALepfALondQDl68cAPXvxAPc5BwCSUooA+2vqAB+xXwAIXY0AMANWAHv8RgDwq2sAILzPADb0mgDjqR0AXmGRAAgb5gCFmWUAoBRfAI1AaACA2P8AJ3NNAAYGMQDKVhUAyahzAHviYABrjMAAAAAAAAAAAED7Ifk/AAAAAC1EdD4AAACAmEb4PAAAAGBRzHg7AAAAgIMb8DkAAABAICV6OAAAAIAiguM2AAAAAB3zaTU=");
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
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  $4_1 = global$0 - 16 | 0;
  global$0 = $4_1;
  block5 : {
   $2_1 = $62(1536, 1);
   if ($2_1) {
    HEAP32[$4_1 + 12 >> 2] = 0;
    HEAP32[$4_1 + 8 >> 2] = $2_1;
    HEAP32[$4_1 + 4 >> 2] = 1536;
    $2_1 = $4_1 + 4 | 0;
    $40($2_1, 1051716, 1);
    $6_1 = $1_1;
    $41($2_1, 1051717, 5, HEAP32[$1_1 + 324 >> 2], 0);
    $41($2_1, 1051722, 4, HEAPU8[$1_1 + 343 | 0], 0);
    $1_1 = HEAPU8[$1_1 + 345 | 0] << 2;
    $42($2_1, 1051726, 5, HEAP32[$1_1 + 1053268 >> 2], HEAP32[$1_1 + 1053208 >> 2]);
    $1_1 = HEAPU8[$6_1 + 344 | 0] << 2;
    $42($2_1, 1051731, 5, HEAP32[$1_1 + 1053680 >> 2], HEAP32[$1_1 + 1053664 >> 2]);
    $41($2_1, 1051736, 10, HEAPU16[$6_1 + 336 >> 1], 0);
    $41($2_1, 1051746, 5, HEAPU8[$6_1 + 349 | 0], 0);
    $41($2_1, 1051751, 8, (HEAP32[$6_1 + 320 >> 2] + 59 >>> 0) / 60 | 0, 0);
    $41($2_1, 1051759, 7, HEAPU8[$6_1 + 350 | 0], 0);
    $41($2_1, 1051766, 6, HEAPU8[$6_1 + 351 | 0], 0);
    $41($2_1, 1051772, 5, HEAPU8[$6_1 + 352 | 0], 0);
    $41($2_1, 1051777, 11, HEAPU8[$6_1 + 353 | 0], 0);
    $41($2_1, 1051788, 10, HEAPU8[$6_1 + 354 | 0], 0);
    $42($2_1, 1051798, 6, HEAP32[$6_1 + 28 >> 2], HEAP32[$6_1 + 32 >> 2]);
    $1_1 = HEAP8[$6_1 + 355 | 0];
    $41($2_1, 1051804, 6, $1_1, $1_1 >> 31);
    $41($2_1, 1051810, 5, HEAP32[$6_1 + 328 >> 2], 0);
    $38($2_1, 1051815, 8);
    $40($2_1, 1051823, 1);
    $7_1 = -200;
    while (1) {
     if (($7_1 | 0) != -200) {
      $40($4_1 + 4 | 0, 1051851, 1)
     }
     $2_1 = $4_1 + 4 | 0;
     $40($2_1, 1051716, 1);
     $3_1 = $6_1 + $7_1 | 0;
     $1_1 = HEAPU8[$3_1 + 411 | 0] << 2;
     $42($2_1, 1051852, 4, HEAP32[$1_1 + 1053388 >> 2], HEAP32[$1_1 + 1053328 >> 2]);
     $39($2_1, 1051856, 1, HEAPF32[$3_1 + 320 >> 2]);
     $39($2_1, 1051857, 1, HEAPF32[$3_1 + 324 >> 2]);
     $39($2_1, 1051875, 2, HEAPF32[$3_1 + 328 >> 2]);
     $39($2_1, 1051877, 2, HEAPF32[$3_1 + 332 >> 2]);
     $1_1 = HEAP8[$3_1 + 388 | 0];
     $41($2_1, 1051889, 6, $1_1, $1_1 >> 31);
     $1_1 = HEAP32[$3_1 + 336 >> 2];
     $41($2_1, 1051895, 2, $1_1, $1_1 >> 31);
     $1_1 = HEAP32[$3_1 + 340 >> 2];
     $41($2_1, 1051897, 5, $1_1, $1_1 >> 31);
     $1_1 = HEAP32[$3_1 + 344 >> 2];
     $41($2_1, 1051902, 5, $1_1, $1_1 >> 31);
     $1_1 = HEAP32[$3_1 + 348 >> 2] / 10 | 0;
     $41($2_1, 1051907, 6, $1_1, $1_1 >> 31);
     $5_1 = HEAPU8[$3_1 + 389 | 0];
     $41($2_1, 1051669, 5, $5_1, 0);
     $41($2_1, 1051913, 10, HEAPU16[$3_1 + 368 >> 1], 0);
     $1_1 = $5_1 - 1 | 0;
     if ($1_1 >>> 0 <= 2) {
      $1_1 = HEAPU16[Math_imul($1_1, 12) + 1051404 >> 1]
     } else {
      $1_1 = 0
     }
     $41($2_1, 1051923, 10, $1_1, 0);
     $5_1 = HEAPU8[$3_1 + 410 | 0];
     $1_1 = $5_1 << 2;
     $42($2_1, 1051933, 6, HEAP32[$1_1 + 1053556 >> 2], HEAP32[$1_1 + 1053448 >> 2]);
     $41($2_1, 1051939, 11, HEAPU16[$3_1 + 370 >> 1], 0);
     $41($2_1, 1051950, 11, HEAPU16[$3_1 + 372 >> 1], 0);
     $41($2_1, 1051961, 9, HEAPU16[$3_1 + 384 >> 1], 0);
     $1_1 = HEAP32[$3_1 + 356 >> 2];
     $41($2_1, 1051970, 8, $1_1, $1_1 >> 31);
     $41($2_1, 1051978, 10, HEAPU16[$3_1 + 386 >> 1], 0);
     $1_1 = HEAP32[$3_1 + 360 >> 2];
     $41($2_1, 1051988, 10, $1_1, $1_1 >> 31);
     $41($2_1, 1051998, 4, HEAPU8[$3_1 + 395 | 0], 0);
     $41($2_1, 1052002, 5, HEAPU8[$3_1 + 396 | 0], 0);
     $41($2_1, 1052007, 6, HEAPU16[$3_1 + 376 >> 1], 0);
     $41($2_1, 1051324, 5, HEAPU8[$3_1 + 393 | 0], 0);
     $1_1 = 1;
     block : {
      block2 : {
       switch ($5_1 - 2 | 0) {
       default:
        if ($5_1 - 15 >>> 0 < 2) {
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
      $1_1 = HEAPU8[$3_1 + 417 | 0];
     }
     $5_1 = $4_1 + 4 | 0;
     $41($5_1, 1051620, 3, $1_1, 0);
     $41($5_1, 1052013, 4, HEAPU8[$3_1 + 416 | 0], 0);
     $41($5_1, 1052017, 4, HEAPU16[$3_1 + 374 >> 1], 0);
     $1_1 = HEAP8[$3_1 + 394 | 0];
     $41($5_1, 1052021, 8, $1_1, $1_1 >> 31);
     $2_1 = HEAPU8[$3_1 + 398 | 0];
     $41($5_1, 1052029, 4, $2_1 ? HEAPU8[$3_1 + 397 | 0] : 0, 0);
     $41($5_1, 1052033, 9, $2_1, 0);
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
     $40($4_1 + 4 | 0, 1051869, 1);
     $7_1 = $7_1 + 100 | 0;
     if ($7_1) {
      continue
     }
     break;
    };
    break block5;
   }
   $85(1, 1536);
   wasm2js_trap();
  }
  $1_1 = $4_1 + 4 | 0;
  $40($1_1, 1051824, 2);
  $38($1_1, 1051826, 11);
  $40($1_1, 1051823, 1);
  $1_1 = HEAP32[$6_1 + 8 >> 2];
  if ($1_1) {
   $5_1 = Math_imul($1_1, 40);
   $2_1 = HEAP32[$6_1 + 4 >> 2];
   $7_1 = 0;
   $3_1 = 0;
   while (1) {
    if ($3_1) {
     $40($4_1 + 4 | 0, 1051851, 1)
    }
    $1_1 = $4_1 + 4 | 0;
    $40($1_1, 1051716, 1);
    $8_1 = $2_1 + $7_1 | 0;
    $41($1_1, 1051870, 5, HEAPU8[$8_1 + 34 | 0], 0);
    $41($1_1, 1051852, 4, HEAPU8[$8_1 + 35 | 0], 0);
    $39($1_1, 1051856, 1, HEAPF32[$8_1 >> 2]);
    $39($1_1, 1051857, 1, HEAPF32[$8_1 + 4 >> 2]);
    $39($1_1, 1051875, 2, HEAPF32[$8_1 + 8 >> 2]);
    $39($1_1, 1051877, 2, HEAPF32[$8_1 + 12 >> 2]);
    $39($1_1, 1051879, 1, HEAPF32[$8_1 + 16 >> 2]);
    $39($1_1, 1051880, 1, HEAPF32[$8_1 + 20 >> 2]);
    $41($1_1, 1051881, 3, HEAPU16[$8_1 + 30 >> 1], 0);
    $41($1_1, 1051884, 5, HEAPU16[$8_1 + 32 >> 1], 0);
    $41($1_1, 1051858, 4, HEAPU16[$8_1 + 28 >> 1], 0);
    $41($1_1, 1051599, 5, HEAPU8[$8_1 + 38 | 0], 0);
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
    $40($4_1 + 4 | 0, 1051869, 1);
    $3_1 = $3_1 - 1 | 0;
    $7_1 = $7_1 + 40 | 0;
    if (($5_1 | 0) != ($7_1 | 0)) {
     continue
    }
    break;
   };
  }
  $1_1 = $4_1 + 4 | 0;
  $40($1_1, 1051824, 2);
  $38($1_1, 1051837, 6);
  $40($1_1, 1051823, 1);
  $1_1 = HEAP32[$6_1 + 20 >> 2];
  if ($1_1) {
   $3_1 = Math_imul($1_1, 12);
   $5_1 = HEAP32[$6_1 + 16 >> 2];
   $7_1 = 0;
   while (1) {
    if ($7_1) {
     $40($4_1 + 4 | 0, 1051851, 1)
    }
    $2_1 = $4_1 + 4 | 0;
    $40($2_1, 1051716, 1);
    $41($2_1, 1051852, 4, HEAPU8[$5_1 + 8 | 0], 0);
    $39($2_1, 1051856, 1, HEAPF32[$5_1 >> 2]);
    $39($2_1, 1051857, 1, HEAPF32[$5_1 + 4 >> 2]);
    $41($2_1, 1051858, 4, HEAPU8[$5_1 + 9 | 0], 0);
    $41($2_1, 1051862, 7, HEAPU8[$5_1 + 10 | 0], 0);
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
    $5_1 = $5_1 + 12 | 0;
    $40($4_1 + 4 | 0, 1051869, 1);
    $7_1 = $7_1 - 1 | 0;
    $3_1 = $3_1 - 12 | 0;
    if ($3_1) {
     continue
    }
    break;
   };
  }
  $1_1 = $4_1 + 4 | 0;
  $40($1_1, 1051824, 2);
  $38($1_1, 1051843, 6);
  $40($1_1, 1051823, 1);
  $1_1 = HEAP32[$6_1 + 44 >> 2];
  if ($1_1) {
   $5_1 = HEAP32[$6_1 + 40 >> 2];
   $1_1 = $5_1 + ($1_1 << 3) | 0;
   $7_1 = 0;
   while (1) {
    if ($7_1) {
     $40($4_1 + 4 | 0, 1051851, 1)
    }
    $43($4_1 + 4 | 0, HEAP32[$5_1 >> 2], HEAP32[$5_1 + 4 >> 2]);
    $7_1 = $7_1 - 1 | 0;
    $5_1 = $5_1 + 8 | 0;
    if (($1_1 | 0) != ($5_1 | 0)) {
     continue
    }
    break;
   };
  }
  $40($4_1 + 4 | 0, 1051849, 2);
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
      $7_1 = HEAPU8[$7_1 + 1055052 | 0] | HEAPU8[$7_1 + 1055053 | 0] << 8;
      HEAP8[$5_1 | 0] = $7_1;
      HEAP8[$5_1 + 1 | 0] = $7_1 >>> 8;
      $4_1 = $4_1 - 2 | 0;
      $5_1 = ($9_1 - Math_imul($10_1, 100) & 65535) << 1;
      $5_1 = HEAPU8[$5_1 + 1055052 | 0] | HEAPU8[$5_1 + 1055053 | 0] << 8;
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
     $4_1 = HEAPU8[$4_1 + 1055052 | 0] | HEAPU8[$4_1 + 1055053 | 0] << 8;
     HEAP8[$3_1 | 0] = $4_1;
     HEAP8[$3_1 + 1 | 0] = $4_1 >>> 8;
    }
    if (!($0_1 ? 0 : $8_1)) {
     $2_1 = $2_1 - 1 | 0;
     HEAP8[$2_1 + ($6_1 + 6 | 0) | 0] = HEAPU8[($0_1 << 1) + 1055053 | 0];
    }
    $0_1 = $103($1_1, ($8_1 ^ -1) >>> 31 | 0, 1, 0, ($6_1 + 6 | 0) + $2_1 | 0, 10 - $2_1 | 0);
    global$0 = $6_1 + 16 | 0;
    return $0_1 | 0;
   }
   $3_1 = global$0 - 16 | 0;
   global$0 = $3_1;
   $2_1 = HEAP32[$0_1 >> 2];
   $0_1 = 0;
   while (1) {
    HEAP8[($0_1 + $3_1 | 0) + 15 | 0] = HEAPU8[($2_1 & 15) + 1057890 | 0];
    $0_1 = $0_1 - 1 | 0;
    $2_1 = $2_1 >>> 4 | 0;
    if ($2_1) {
     continue
    }
    break;
   };
   $0_1 = $103($1_1, 1, 1057888, 2, ($0_1 + $3_1 | 0) + 16 | 0, 0 - $0_1 | 0);
   global$0 = $3_1 + 16 | 0;
   return $0_1 | 0;
  }
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $2_1 = HEAP32[$0_1 >> 2];
  $0_1 = 0;
  while (1) {
   HEAP8[($0_1 + $3_1 | 0) + 15 | 0] = HEAPU8[($2_1 & 15) + 1054669 | 0];
   $0_1 = $0_1 - 1 | 0;
   $2_1 = $2_1 >>> 4 | 0;
   if ($2_1) {
    continue
   }
   break;
  };
  $0_1 = $103($1_1, 1, 1057888, 2, ($0_1 + $3_1 | 0) + 16 | 0, 0 - $0_1 | 0);
  global$0 = $3_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $3($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  block : {
   $2_1 = FUNCTION_TABLE[HEAP32[262604]](0) | 0;
   if ($2_1) {
    if (!HEAP32[$2_1 >> 2]) {
     break block
    }
    $109(1050384);
    wasm2js_trap();
   }
   $69();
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
   $124(HEAP32[$3_1 + 4 >> 2] + $4_1 | 0, $0_1, $1_1);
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
      $65($2_1);
      break block3;
     }
     $91(1054212, 46, 1054260);
     wasm2js_trap();
    }
    $91(1054276, 46, 1054324);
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
   $85($0_1, HEAP32[$3_1 + 12 >> 2]);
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
          $5_1 = $58($5_1, $6_1, $4_1, $3_1);
          break block4;
         }
         if ($3_1) {
          break block3
         }
         $5_1 = $4_1;
         break block5;
        }
        $5_1 = $62($3_1, $4_1);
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
 
 function $8($0_1, $1_1) {
  $1_1 = ($1_1 & 255) << 2;
  HEAP32[$0_1 + 12 >> 2] = HEAP32[$1_1 + 1053876 >> 2];
  HEAP32[$0_1 + 8 >> 2] = HEAP32[$1_1 + 1053816 >> 2];
  HEAP32[$0_1 + 4 >> 2] = HEAP32[$1_1 + 1053756 >> 2];
  HEAP32[$0_1 >> 2] = HEAP32[$1_1 + 1053696 >> 2];
 }
 
 function $9($0_1, $1_1) {
  $1_1 = $1_1 & 255;
  HEAP8[$0_1 + 48 | 0] = HEAPU8[$1_1 + 1053056 | 0];
  HEAP8[$0_1 + 49 | 0] = HEAPU8[$1_1 + 1053192 | 0];
  $1_1 = $1_1 << 2;
  HEAPF32[$0_1 + 36 >> 2] = HEAPF32[$1_1 + 1052996 >> 2];
  HEAP32[$0_1 + 32 >> 2] = HEAP32[$1_1 + 1052936 >> 2];
  HEAPF32[$0_1 + 28 >> 2] = HEAPF32[$1_1 + 1052876 >> 2];
  HEAP32[$0_1 + 24 >> 2] = HEAP32[$1_1 + 1052816 >> 2];
  HEAPF32[$0_1 + 20 >> 2] = HEAPF32[$1_1 + 1052756 >> 2];
  HEAP32[$0_1 + 16 >> 2] = HEAP32[$1_1 + 1052696 >> 2];
  HEAPF32[$0_1 + 12 >> 2] = HEAPF32[$1_1 + 1052636 >> 2];
  HEAPF32[$0_1 + 8 >> 2] = HEAPF32[$1_1 + 1052576 >> 2];
  HEAPF32[$0_1 + 4 >> 2] = HEAPF32[$1_1 + 1052516 >> 2];
  HEAP32[$0_1 >> 2] = HEAP32[$1_1 + 1052456 >> 2];
  HEAP32[$0_1 + 44 >> 2] = HEAP32[$1_1 + 1053132 >> 2];
  HEAPF32[$0_1 + 40 >> 2] = HEAPF32[$1_1 + 1053072 >> 2];
 }
 
 function $10($0_1, $1_1, $2_1) {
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
  $100($4_1, 7, 1050824);
  wasm2js_trap();
 }
 
 function $11($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $4_1 = global$0 + -64 | 0;
  global$0 = $4_1;
  $2_1 = Math_imul($1_1, 100) + $0_1 | 0;
  $5_1 = HEAPU8[$2_1 + 189 | 0];
  $3_1 = HEAPU8[$2_1 + 211 | 0];
  $9($4_1 + 12 | 0, $3_1);
  global$0 = $4_1 - -64 | 0;
  if (HEAPU8[$4_1 + 60 | 0] == 1) {
   $4_1 = $5_1 ? (($3_1 | 0) == 6 ? 2 : 1) : 1;
   $3_1 = HEAP32[$0_1 + 8 >> 2];
   block : {
    if (!$3_1) {
     $2_1 = 0;
     break block;
    }
    $0_1 = HEAP32[$0_1 + 4 >> 2] + 38 | 0;
    $2_1 = 0;
    while (1) {
     $6_1 = 0;
     block1 : {
      if (HEAPU8[$0_1 - 4 | 0] != ($1_1 | 0)) {
       break block1
      }
      $5_1 = HEAPU8[$0_1 - 3 | 0] - 5 & 255;
      if ($5_1 >>> 0 < 19) {
       $6_1 = 0;
       if (363899 >>> $5_1 & 1) {
        break block1
       }
      }
      $6_1 = HEAPU8[$0_1 | 0] ^ 1;
     }
     $5_1 = $6_1;
     $0_1 = $0_1 + 40 | 0;
     $2_1 = $2_1 + $5_1 | 0;
     $3_1 = $3_1 - 1 | 0;
     if ($3_1) {
      continue
     }
     break;
    };
   }
   $0_1 = $2_1 >>> 0 < $4_1 >>> 0;
  } else {
   $0_1 = 1
  }
  return $0_1;
 }
 
 function $12($0_1, $1_1, $2_1, $3_1, $4_1) {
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
     $85($5_1, HEAP32[$6_1 + 12 >> 2]);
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
 
 function $13($0_1, $1_1, $2_1) {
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
     $85($4_1, HEAP32[$3_1 + 12 >> 2]);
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
 
 function $14($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = Math_fround(0), wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $1_1 = Math_imul($1_1, 100) + $0_1 | 0;
  $3_1 = HEAPU8[$1_1 + 211 | 0];
  HEAP16[$1_1 + 212 >> 1] = 0;
  HEAP8[$1_1 + 190 | 0] = 0;
  (wasm2js_i32$0 = $1_1, wasm2js_i32$1 = $15($3_1, 19)), HEAP16[wasm2js_i32$0 + 172 >> 1] = wasm2js_i32$1;
  HEAP16[$1_1 + 170 >> 1] = 0;
  HEAP8[$1_1 + 210 | 0] = 19;
  HEAP8[$1_1 + 193 | 0] = 0;
  HEAP8[$1_1 + 201 | 0] = 0;
  HEAP16[$1_1 + 182 >> 1] = 34;
  HEAP32[$1_1 + 128 >> 2] = 0;
  HEAP32[$1_1 + 152 >> 2] = HEAP32[$1_1 + 152 >> 2] + 1;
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
  $13($0_1, 1050812, 12);
 }
 
 function $15($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0;
  $3_1 = global$0 + -64 | 0;
  global$0 = $3_1;
  block4 : {
   block13 : {
    block12 : {
     block8 : {
      switch (($1_1 & 255) - 7 | 0) {
      case 0:
      case 8:
       $2_1 = 15;
       break block4;
      case 1:
       $2_1 = $0_1 & 13 ? 27 : 24;
       break block4;
      case 2:
       if (($0_1 & 255) != 13) {
        break block12
       }
       $2_1 = 42;
       break block4;
      case 3:
       $9($3_1 + 12 | 0, $0_1);
       if (!HEAPU8[$3_1 + 61 | 0]) {
        break block13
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
       $2_1 = $17($0_1);
       break block4;
      case 19:
       $2_1 = 72;
       break block4;
      case 12:
       break block8;
      default:
       break block4;
      };
     }
     $2_1 = HEAPU16[(($0_1 & 255) << 1) + 1054014 >> 1];
     break block4;
    }
    $9($3_1 + 12 | 0, $0_1);
    $2_1 = HEAPU8[$3_1 + 60 | 0] ? 32 : 34;
    break block4;
   }
   block14 : {
    $1_1 = $0_1 & 255;
    if ($1_1 >>> 0 > 13) {
     break block14
    }
    if (!(1 << $1_1 & 8450)) {
     break block14
    }
    $2_1 = 52;
    break block4;
   }
   $44($3_1 + 12 | 0, $0_1);
   $2_1 = (HEAPU16[$3_1 + 14 >> 1] + Math_imul(HEAPU16[$3_1 + 16 >> 1], HEAPU16[$3_1 + 12 >> 1]) | 0) + 16 | 0;
  }
  global$0 = $3_1 - -64 | 0;
  return $2_1;
 }
 
 function $16($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $5_1 = Math_imul($1_1, 100) + $0_1 | 0;
  $4_1 = $5_1 + 199 | 0;
  $7_1 = 8;
  $6_1 = HEAPU8[$5_1 + 211 | 0];
  $3_1 = $5_1 + 120 | 0;
  block1 : {
   block : {
    if (!($2_1 & 8)) {
     break block
    }
    if (HEAPU8[$5_1 + 189 | 0] < 2) {
     break block
    }
    HEAP16[$3_1 + 92 >> 1] = 0;
    HEAP8[$3_1 + 70 | 0] = 0;
    (wasm2js_i32$0 = $3_1, wasm2js_i32$1 = $17($6_1)), HEAP16[wasm2js_i32$0 + 52 >> 1] = wasm2js_i32$1;
    HEAP16[$3_1 + 50 >> 1] = 0;
    HEAP8[$3_1 + 90 | 0] = 25;
    HEAP8[$3_1 + 73 | 0] = 0;
    HEAP32[$3_1 + 24 >> 2] = 0;
    HEAP8[$4_1 | 0] = 0;
    HEAP8[$4_1 + 1 | 0] = 0;
    HEAP8[$4_1 + 2 | 0] = 0;
    HEAP8[$4_1 + 3 | 0] = 0;
    HEAP8[$4_1 + 3 | 0] = 0;
    HEAP8[$4_1 + 4 | 0] = 0;
    HEAP8[$4_1 + 5 | 0] = 0;
    HEAP8[$4_1 + 6 | 0] = 0;
    HEAP32[$3_1 + 8 >> 2] = 0;
    HEAP32[$3_1 + 32 >> 2] = HEAP32[$3_1 + 32 >> 2] + 1;
    $7_1 = 14;
    $2_1 = 24;
    break block1;
   }
   HEAP16[$3_1 + 92 >> 1] = 0;
   HEAP8[$3_1 + 70 | 0] = 0;
   (wasm2js_i32$0 = $3_1, wasm2js_i32$1 = $15($6_1, 10)), HEAP16[wasm2js_i32$0 + 52 >> 1] = wasm2js_i32$1;
   HEAP16[$3_1 + 50 >> 1] = 0;
   HEAP8[$3_1 + 90 | 0] = 10;
   HEAP8[$3_1 + 73 | 0] = 0;
   HEAP32[$3_1 + 24 >> 2] = 0;
   HEAP8[$4_1 | 0] = 0;
   HEAP8[$4_1 + 1 | 0] = 0;
   HEAP8[$4_1 + 2 | 0] = 0;
   HEAP8[$4_1 + 3 | 0] = 0;
   HEAP8[$4_1 + 3 | 0] = 0;
   HEAP8[$4_1 + 4 | 0] = 0;
   HEAP8[$4_1 + 5 | 0] = 0;
   HEAP8[$4_1 + 6 | 0] = 0;
   HEAP32[$3_1 + 8 >> 2] = 0;
   HEAP32[$3_1 + 32 >> 2] = HEAP32[$3_1 + 32 >> 2] + 1;
   $2_1 = ($6_1 | 0) == 6 ? 38 : 16;
  }
  HEAP16[$3_1 + 56 >> 1] = $2_1;
  HEAP8[$0_1 + 354 | 0] = $1_1;
  HEAP8[$0_1 + 353 | 0] = 34;
  HEAP8[$0_1 + 352 | 0] = $7_1;
  $12($0_1, 5, HEAPF32[$3_1 >> 2], Math_fround(HEAPF32[$3_1 + 4 >> 2] + Math_fround(-42.0)), 24);
  $13($0_1, 1050909, 11);
 }
 
 function $17($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $28($1_1 + 10 | 0, $0_1);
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
 
 function $18($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = Math_fround(0), $10_1 = 0;
  $5_1 = global$0 + -64 | 0;
  global$0 = $5_1;
  $7_1 = $2_1 & 8;
  $4_1 = Math_imul($1_1, 100) + $0_1 | 0;
  $3_1 = $4_1 + 120 | 0;
  $6_1 = HEAPU8[$4_1 + 211 | 0];
  block1 : {
   block10 : {
    block8 : {
     block9 : {
      block6 : {
       block7 : {
        block5 : {
         block4 : {
          block3 : {
           $9_1 = HEAPF32[$4_1 + 124 >> 2];
           if (!($9_1 >= Math_fround(295.5) & HEAPF32[$4_1 + 132 >> 2] >= Math_fround(0.0))) {
            $4_1 = 0;
            if (HEAPU8[$3_1 + 94 | 0]) {
             break block1
            }
            $2_1 = HEAPU8[$3_1 + 81 | 0];
            block2 : {
             if (!$2_1) {
              break block2
             }
             if (!($9_1 < Math_fround(270.0))) {
              break block2
             }
             if (HEAPU16[$3_1 + 62 >> 1]) {
              break block2
             }
             if (!$7_1) {
              $9($5_1 + 12 | 0, $6_1);
              if (HEAPU8[$5_1 + 60 | 0]) {
               break block2
              }
             }
             $19($5_1 + 12 | 0, $6_1);
             if (HEAPU16[$5_1 + 12 >> 1] != 3) {
              break block3
             }
             if ($11($0_1, $1_1)) {
              break block3
             }
            }
            if (HEAPU8[$3_1 + 80 | 0]) {
             break block4
            }
            if (HEAPU8[$3_1 + 79 | 0]) {
             break block5
            }
            if ($7_1) {
             break block1
            }
            if (!$2_1) {
             break block1
            }
            if (HEAPU16[$3_1 + 62 >> 1]) {
             break block1
            }
            $9($5_1 + 12 | 0, $6_1);
            if (HEAPU8[$5_1 + 60 | 0] != 1) {
             break block1
            }
            if (!$11($0_1, $1_1)) {
             break block1
            }
            $4_1 = 1;
            HEAP8[$3_1 + 94 | 0] = 1;
            $20($0_1, $1_1);
            break block1;
           }
           if (HEAP32[$3_1 + 24 >> 2] < 100) {
            break block6
           }
           if (HEAPU8[$3_1 + 83 | 0]) {
            break block7
           }
           if (!HEAPU8[$3_1 + 81 | 0]) {
            $6_1 = $3_1 + 79 | 0;
            break block8;
           }
           if (HEAPU8[$3_1 + 82 | 0]) {
            break block7
           }
           $6_1 = $3_1 + 79 | 0;
           break block9;
          }
          HEAP16[$3_1 + 92 >> 1] = 0;
          HEAP8[$3_1 + 70 | 0] = 0;
          HEAP16[$3_1 + 50 >> 1] = 0;
          HEAP16[$3_1 + 52 >> 1] = 72;
          HEAP8[$3_1 + 90 | 0] = 26;
          HEAP8[$3_1 + 73 | 0] = 0;
          $4_1 = 1;
          HEAP8[$3_1 + 94 | 0] = 1;
          HEAP8[$3_1 + 81 | 0] = 0;
          HEAP16[$3_1 + 62 >> 1] = 40;
          HEAP32[$3_1 + 12 >> 2] = -1069547520;
          HEAP32[$3_1 + 32 >> 2] = HEAP32[$3_1 + 32 >> 2] + 1;
          HEAPF32[$3_1 + 8 >> 2] = HEAPF32[$3_1 + 8 >> 2] * Math_fround(.30000001192092896);
          $1_1 = HEAP32[$3_1 + 24 >> 2] + 3 | 0;
          $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
          HEAP32[$3_1 + 24 >> 2] = ($1_1 | 0) >= 100 ? 100 : $1_1;
          $13($0_1, 1050812, 12);
          break block1;
         }
         $21($0_1, $1_1, 18);
         break block10;
        }
        $21($0_1, $1_1, 17);
        break block10;
       }
       $16($0_1, $1_1, $2_1);
       break block10;
      }
      $6_1 = $3_1 + 79 | 0;
      if (!HEAPU8[$3_1 + 81 | 0]) {
       break block8
      }
     }
     if (HEAPU16[$3_1 + 62 >> 1]) {
      break block8
     }
     if (!$7_1) {
      if (!$11($0_1, $1_1)) {
       break block8
      }
      $20($0_1, $1_1);
      break block10;
     }
     $4_1 = HEAP32[$0_1 + 8 >> 2];
     if ($4_1) {
      $8_1 = Math_imul($4_1, 40);
      $4_1 = HEAP32[$0_1 + 4 >> 2] + 35 | 0;
      while (1) {
       block11 : {
        if (HEAPU8[$4_1 - 1 | 0] != ($1_1 | 0)) {
         break block11
        }
        $10_1 = HEAPU8[$4_1 | 0];
        if ($10_1 >>> 0 > 23) {
         break block11
        }
        if (1 << $10_1 & 11644768) {
         break block8
        }
       }
       $4_1 = $4_1 + 40 | 0;
       $8_1 = $8_1 - 40 | 0;
       if ($8_1) {
        continue
       }
       break;
      };
     }
     $14($0_1, $1_1);
     break block10;
    }
    if (!HEAPU8[$3_1 + 80 | 0]) {
     if (!HEAPU8[$6_1 | 0]) {
      $4_1 = 0;
      break block1;
     }
     $4_1 = 1;
     HEAP8[$3_1 + 71 | 0] = 1;
     $21($0_1, $1_1, $7_1 ? 15 : 7);
     break block1;
    }
    block14 : {
     block12 : {
      block13 : {
       if ($2_1 & 3) {
        if ($7_1) {
         break block12
        }
        if (!$22($0_1, $1_1)) {
         break block13
        }
        HEAP8[$3_1 + 90 | 0] = 20;
        HEAP8[$3_1 + 80 | 0] = 0;
        HEAP16[$3_1 + 92 >> 1] = 0;
        HEAP8[$3_1 + 70 | 0] = 0;
        HEAP16[$3_1 + 50 >> 1] = 0;
        HEAP16[$3_1 + 52 >> 1] = 30;
        HEAP8[$3_1 + 73 | 0] = 0;
        HEAP32[$3_1 + 8 >> 2] = 0;
        $4_1 = 1;
        HEAP32[$3_1 + 32 >> 2] = HEAP32[$3_1 + 32 >> 2] + 1;
        HEAP8[$3_1 + 74 | 0] = $2_1 & 2 ? 1 : -1;
        $13($0_1, 1050796, 12);
        break block1;
       }
       if ($7_1) {
        break block12
       }
      }
      $2_1 = 8;
      break block14;
     }
     $2_1 = 16;
    }
    $21($0_1, $1_1, $2_1);
   }
   $4_1 = 1;
  }
  global$0 = $5_1 - -64 | 0;
  return $4_1;
 }
 
 function $19($0_1, $1_1) {
  var $2_1 = 0;
  $2_1 = 1;
  block : {
   block8 : {
    block6 : {
     switch (($1_1 & 255) - 1 | 0) {
     default:
      HEAP32[$0_1 + 4 >> 2] = 1091148186;
      HEAP32[$0_1 + 8 >> 2] = 1089260749;
      break block8;
     case 1:
     case 8:
     case 11:
     case 13:
      HEAP16[$0_1 + 2 >> 1] = 2;
      $2_1 = 3;
      break block;
     case 2:
      HEAP32[$0_1 + 4 >> 2] = 1087163597;
      HEAP32[$0_1 + 8 >> 2] = 1092196762;
      break block8;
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
      HEAP16[$0_1 + 2 >> 1] = 4;
      $2_1 = 2;
      break block;
     case 0:
     case 7:
     case 9:
     case 12:
      break block;
     case 10:
      break block6;
     };
    }
    HEAP32[$0_1 + 4 >> 2] = 1089680179;
    HEAP32[$0_1 + 8 >> 2] = 1090938470;
   }
   $2_1 = 0;
  }
  HEAP16[$0_1 >> 1] = $2_1;
 }
 
 function $20($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = Math_fround(0);
  $3_1 = global$0 - 112 | 0;
  global$0 = $3_1;
  $1_1 = Math_imul($1_1, 100) + $0_1 | 0;
  $4_1 = HEAPU8[$1_1 + 211 | 0];
  $9($3_1 + 8 | 0, $4_1);
  $2_1 = 42;
  if (($4_1 | 0) != 13) {
   $9($3_1 + 60 | 0, $4_1);
   $2_1 = HEAPU8[$3_1 + 108 | 0] ? 32 : 34;
  }
  $1_1 = $1_1 + 120 | 0;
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
   HEAPF32[$1_1 + 8 >> 2] = $5_1 * Math_fround(HEAP8[$1_1 + 68 | 0]);
   if ($4_1) {
    break block1
   }
   HEAP32[$1_1 + 12 >> 2] = -1063256064;
  }
  $13($0_1, 1050812, 12);
  global$0 = $3_1 + 112 | 0;
 }
 
 function $21($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $1_1 = Math_imul($1_1, 100) + $0_1 | 0;
  $3_1 = HEAPU8[$1_1 + 211 | 0];
  HEAP16[$1_1 + 212 >> 1] = 0;
  HEAP8[$1_1 + 190 | 0] = 0;
  (wasm2js_i32$0 = $1_1, wasm2js_i32$1 = $15($3_1, $2_1)), HEAP16[wasm2js_i32$0 + 172 >> 1] = wasm2js_i32$1;
  HEAP16[$1_1 + 170 >> 1] = 0;
  HEAP8[$1_1 + 210 | 0] = $2_1;
  HEAP8[$1_1 + 193 | 0] = 0;
  HEAP32[$1_1 + 152 >> 2] = HEAP32[$1_1 + 152 >> 2] + 1;
  $1_1 = $1_1 + 120 | 0;
  $4_1 = 1050796;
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
   $4_1 = 1050784;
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
  $13($0_1, $4_1, 12);
 }
 
 function $22($0_1, $1_1) {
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
 
 function $23($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = Math_fround(0), $6_1 = 0, $7_1 = 0, $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0, $20_1 = Math_fround(0), $21_1 = Math_fround(0);
  $10_1 = global$0 - 128 | 0;
  global$0 = $10_1;
  $11_1 = $0_1 + 120 | 0;
  $3_1 = $11_1 + Math_imul($1_1, 100) | 0;
  $6_1 = HEAPU8[$3_1 + 69 | 0];
  block : {
   if (!$6_1) {
    break block
   }
   $4_1 = HEAPU16[$3_1 + 48 >> 1];
   $7_1 = $4_1 - (($4_1 | 0) != 0) | 0;
   HEAP16[$3_1 + 48 >> 1] = $7_1;
   $12_1 = ($7_1 >>> 0) % 6 | 0;
   block1 : {
    if (($6_1 | 0) != 3) {
     break block1
    }
    if ($12_1) {
     break block1
    }
    $6_1 = HEAP32[$3_1 + 24 >> 2] + 1 | 0;
    $6_1 = ($6_1 | 0) > 0 ? $6_1 : 0;
    HEAP32[$3_1 + 24 >> 2] = ($6_1 | 0) >= 100 ? 100 : $6_1;
   }
   block2 : {
    if (HEAPU8[$3_1 + 91 | 0] != 14) {
     break block2
    }
    $6_1 = HEAP32[$3_1 + 16 >> 2];
    if (($6_1 | 0) <= 0) {
     break block2
    }
    if ($7_1 & 7) {
     break block
    }
    $7_1 = HEAP32[$3_1 + 20 >> 2];
    $6_1 = $6_1 + 1 | 0;
    HEAP32[$3_1 + 16 >> 2] = ($6_1 | 0) > ($7_1 | 0) ? $7_1 : $6_1;
   }
   if ($4_1 >>> 0 >= 2) {
    break block
   }
   HEAP8[$3_1 + 69 | 0] = 0;
   $13($0_1, 1052042, 10);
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
  block7 : {
   block8 : {
    block26 : {
     block19 : {
      block11 : {
       block24 : {
        block23 : {
         block22 : {
          block21 : {
           block9 : {
            block10 : {
             block12 : {
              block13 : {
               block14 : {
                block20 : {
                 block18 : {
                  block6 : {
                   block4 : {
                    block5 : {
                     block3 : {
                      $16_1 = HEAPU8[$3_1 + 90 | 0];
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
                       break block3;
                      case 1:
                      case 18:
                       break block4;
                      case 7:
                      case 19:
                       break block5;
                      case 8:
                       break block6;
                      case 9:
                      case 10:
                      case 17:
                       break block7;
                      default:
                       break block8;
                      };
                     }
                     $4_1 = HEAPU16[$3_1 + 50 >> 1];
                     $12_1 = $4_1 + 1 | 0;
                     HEAP16[$3_1 + 50 >> 1] = $12_1;
                     block15 : {
                      switch ($16_1 - 19 | 0) {
                      case 1:
                       break block10;
                      case 2:
                      case 3:
                      case 4:
                       break block11;
                      case 5:
                       break block12;
                      case 6:
                       break block13;
                      case 7:
                       break block14;
                      case 0:
                       break block9;
                      default:
                       break block15;
                      };
                     }
                     block17 : {
                      switch ($16_1 - 9 | 0) {
                      case 0:
                       if (($4_1 | 0) == 17) {
                        break block18
                       }
                       if (($4_1 | 0) != 10) {
                        break block19
                       }
                       $4_1 = HEAPU8[$3_1 + 91 | 0];
                       break block20;
                      case 1:
                       break block17;
                      default:
                       break block11;
                      };
                     }
                     $7_1 = HEAPU8[$3_1 + 91 | 0];
                     $9($10_1, $7_1);
                     if (HEAPU8[$10_1 + 49 | 0] == 1) {
                      if (($12_1 & 65535) != 14) {
                       break block11
                      }
                      if (($7_1 | 0) != 3) {
                       break block21
                      }
                      $9_1 = Math_fround(252.0);
                      $5_1 = Math_fround(88.0);
                      $8_1 = Math_fround(8.0);
                      $4_1 = $7_1;
                      break block22;
                     }
                     $8_1 = HEAPF32[$3_1 >> 2];
                     $5_1 = Math_fround(HEAP8[$3_1 + 68 | 0]);
                     if (($7_1 | 0) == 1) {
                      break block23
                     }
                     if (($7_1 | 0) != 13) {
                      $9_1 = HEAPF32[$11_1 + Math_imul($1_1 ^ 1, 100) >> 2];
                      if (($7_1 | 0) == 8) {
                       $4_1 = -6;
                       $7_1 = $12_1 & 65535;
                       while (1) {
                        if (!$4_1) {
                         break block11
                        }
                        $6_1 = $4_1 + 1051018 | 0;
                        $4_1 = $4_1 + 2 | 0;
                        if (($7_1 | 0) != HEAPU16[$6_1 >> 1]) {
                         continue
                        }
                        break;
                       };
                       $5_1 = $9_1 < Math_fround(44.0) ? Math_fround(44.0) : $9_1;
                       $24($0_1, $1_1, 13, $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1, Math_fround(58.0), Math_fround(170.0), HEAP32[$10_1 + 44 >> 2] / 3 | 0, 11);
                       HEAP8[$0_1 + 352 | 0] = 9;
                       break block11;
                      }
                      $7_1 = $25($7_1, 10);
                      if (HEAPU8[$3_1 + 69 | 0]) {
                       if (($4_1 + 6 & 65535) >>> 0 >= ($7_1 & 65535) >>> 0) {
                        break block11
                       }
                       $5_1 = $8_1 <= $9_1 ? Math_fround(1.0) : Math_fround(-1.0);
                       if (Math_fround(Math_abs($5_1)) < Math_fround(2147483648.0)) {
                        $4_1 = ~~$5_1
                       } else {
                        $4_1 = -2147483648
                       }
                       HEAP8[$3_1 + 68 | 0] = $5_1 == $5_1 ? ($5_1 > Math_fround(127.0) ? 127 : $5_1 >= Math_fround(-128.0) ? $4_1 : -128) : 0;
                       $9_1 = Math_fround(Math_fround(Math_fround(Math_abs(Math_fround($9_1 - $8_1))) + Math_fround(-46.0)) * Math_fround(.30000001192092896));
                       $4_1 = global$0 - 32 | 0;
                       global$0 = $4_1;
                       $8_1 = ($12_1 & 65535) >>> 0 < 8 ? Math_fround(26.0) : Math_fround(14.0);
                       if (!($8_1 >= Math_fround(0.0))) {
                        HEAPF32[$4_1 + 8 >> 2] = 0;
                        HEAPF32[$4_1 + 12 >> 2] = $8_1;
                        HEAP32[$4_1 + 24 >> 2] = $4_1 + 12;
                        HEAP32[$4_1 + 28 >> 2] = 3;
                        HEAP32[$4_1 + 16 >> 2] = $4_1 + 8;
                        HEAP32[$4_1 + 20 >> 2] = 3;
                        $96(1048827, $4_1 + 16 | 0, 1050420);
                        wasm2js_trap();
                       }
                       global$0 = $4_1 + 32 | 0;
                       $13_1 = $5_1;
                       $5_1 = $9_1 < Math_fround(0.0) ? Math_fround(0.0) : $9_1;
                       HEAPF32[$3_1 + 8 >> 2] = $13_1 * ($5_1 > $8_1 ? $8_1 : $5_1);
                       break block11;
                      }
                      $6_1 = $12_1 & 65535;
                      if (($6_1 | 0) == 3) {
                       break block24
                      }
                      if ($6_1 >>> 0 < 8) {
                       break block11
                      }
                      if (($4_1 + 6 & 65535) >>> 0 >= ($7_1 & 65535) >>> 0) {
                       break block11
                      }
                      $8_1 = Math_fround(Math_abs(HEAPF32[$3_1 + 8 >> 2]));
                      $8_1 = $8_1 != $8_1 ? Math_fround(3.5999999046325684) : $8_1;
                      HEAPF32[$3_1 + 8 >> 2] = ($8_1 > Math_fround(3.5999999046325684) ? $8_1 : Math_fround(3.5999999046325684)) * $5_1;
                      break block11;
                     }
                     $6_1 = 0;
                     HEAP32[$10_1 + 88 >> 2] = 0;
                     HEAP16[$10_1 + 84 >> 1] = 30;
                     HEAP32[$10_1 + 80 >> 2] = 1376268;
                     $11_1 = (Math_imul(HEAP32[$10_1 + 44 >> 2], 38) | 0) / 100 | 0;
                     $15_1 = $10_1 - -64 | 0;
                     $17_1 = $10_1 + 80 | 0;
                     $18_1 = $12_1 & 65535;
                     while (1) {
                      if (($18_1 | 0) == HEAPU16[$17_1 + ($6_1 << 1) >> 1]) {
                       HEAP32[$10_1 + 64 >> 2] = -1082130432;
                       HEAP32[$10_1 + 68 >> 2] = 1065353216;
                       $19_1 = $6_1 ? 1 : 2;
                       $9_1 = Math_fround(Math_fround(Math_fround($6_1 >>> 0) * Math_fround(74.0)) + Math_fround(62.0));
                       $4_1 = 0;
                       while (1) {
                        $7_1 = $4_1;
                        $5_1 = Math_fround($8_1 + Math_fround($9_1 * HEAPF32[$15_1 + ($4_1 << 2) >> 2]));
                        block25 : {
                         if (!($5_1 >= Math_fround(24.0))) {
                          break block25
                         }
                         if (!($5_1 <= Math_fround(1056.0))) {
                          break block25
                         }
                         $24($0_1, $1_1, 21, $5_1, Math_fround(58.0), Math_fround(126.0), $11_1, 4);
                         $4_1 = HEAP32[$0_1 + 8 >> 2];
                         if (!$4_1) {
                          break block25
                         }
                         $4_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($4_1, 40) | 0;
                         if (($4_1 | 0) == 40) {
                          break block25
                         }
                         HEAP8[$4_1 - 4 | 0] = $19_1;
                         HEAP8[$4_1 - 2 | 0] = 1;
                        }
                        $4_1 = 1;
                        if (!($7_1 & 1)) {
                         continue
                        }
                        break;
                       };
                       HEAP8[$0_1 + 352 | 0] = 9;
                      }
                      $6_1 = $6_1 + 1 | 0;
                      if (($6_1 | 0) != 3) {
                       continue
                      }
                      break;
                     };
                     break block11;
                    }
                    $4_1 = HEAPU16[$3_1 + 50 >> 1] + 1 | 0;
                    HEAP16[$3_1 + 50 >> 1] = $4_1 >>> 0 >= 65535 ? 65535 : $4_1;
                    $4_1 = HEAPU16[$3_1 + 54 >> 1];
                    if (!$4_1) {
                     break block26
                    }
                    HEAP16[$3_1 + 54 >> 1] = $4_1 - 1;
                    break block7;
                   }
                   $4_1 = HEAPU16[$3_1 + 50 >> 1] + 1 | 0;
                   HEAP16[$3_1 + 50 >> 1] = $4_1;
                   if (HEAPU16[$3_1 + 52 >> 1] > ($4_1 & 65535) >>> 0) {
                    break block7
                   }
                   break block26;
                  }
                  $2_1 = HEAPU16[$3_1 + 50 >> 1] + 1 | 0;
                  HEAP16[$3_1 + 50 >> 1] = $2_1 >>> 0 >= 65535 ? 65535 : $2_1;
                  if (HEAPU8[$3_1 + 96 | 0] != 1) {
                   break block7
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
                   break block7;
                  }
                  HEAP16[$3_1 + 54 >> 1] = $2_1 - 1;
                  break block7;
                 }
                 if (!HEAPU8[$3_1 + 69 | 0]) {
                  break block19
                 }
                 $4_1 = 2;
                 if (HEAPU8[$3_1 + 91 | 0] != 2) {
                  break block19
                 }
                }
                $9($10_1 + 72 | 0, $4_1);
                if (HEAPU8[$10_1 + 120 | 0] != 1) {
                 break block19
                }
                $26($0_1, $1_1);
                break block19;
               }
               block29 : {
                block28 : {
                 block27 : {
                  block30 : {
                   $5_1 = HEAPF32[$3_1 + 12 >> 2];
                   if (!(HEAPF32[$3_1 + 4 >> 2] >= Math_fround(295.5) & $5_1 >= Math_fround(0.0))) {
                    $7_1 = HEAP8[$3_1 + 68 | 0];
                    $19($10_1 + 72 | 0, HEAPU8[$3_1 + 91 | 0]);
                    $8_1 = Math_fround($7_1 | 0);
                    switch (HEAPU16[$10_1 + 72 >> 1] - 1 | 0) {
                    case 0:
                     break block27;
                    case 1:
                     break block28;
                    case 2:
                     break block29;
                    default:
                     break block30;
                    };
                   }
                   HEAP32[$3_1 + 8 >> 2] = 0;
                   break block19;
                  }
                  if (($12_1 & 65535) != 8) {
                   break block19
                  }
                  HEAPF32[$3_1 + 12 >> 2] = HEAPF32[$10_1 + 80 >> 2];
                  HEAPF32[$3_1 + 8 >> 2] = HEAPF32[$10_1 + 76 >> 2] * $8_1;
                  $13($0_1, 1050784, 12);
                  break block19;
                 }
                 if (($12_1 & 65535) != 8) {
                  break block19
                 }
                 HEAP32[$3_1 + 12 >> 2] = 1095761920;
                 HEAPF32[$3_1 + 8 >> 2] = $8_1 * Math_fround(1.399999976158142);
                 $13($0_1, 1050784, 12);
                 break block19;
                }
                $7_1 = $12_1 & 65535;
                if ($7_1 >>> 0 <= 7) {
                 break block19
                }
                if ($7_1 >>> 0 >= (Math_imul(HEAPU16[$10_1 + 74 >> 1], 6) + 8 & 65534) >>> 0) {
                 break block19
                }
                HEAP32[$3_1 + 12 >> 2] = 1050253722;
                HEAPF32[$3_1 + 8 >> 2] = $8_1 * Math_fround(3.5999999046325684);
                if ((($4_1 - 7 & 65535) >>> 0) % 6 | 0) {
                 break block19
                }
                $13($0_1, 1050796, 12);
                break block19;
               }
               $6_1 = $12_1 & 65535;
               $7_1 = HEAPU16[$10_1 + 74 >> 1];
               if ($6_1 >>> 0 < (($7_1 << 3) + 8 & 65528) >>> 0) {
                $5_1 = $5_1 != $5_1 ? Math_fround(.20000000298023224) : $5_1;
                HEAPF32[$3_1 + 12 >> 2] = $5_1 < Math_fround(.20000000298023224) ? $5_1 : Math_fround(.20000000298023224);
               }
               if ($6_1 >>> 0 < 8) {
                break block19
               }
               if ($12_1 & 7) {
                break block19
               }
               $6_1 = $4_1 - 7 | 0;
               if ($7_1 >>> 0 <= ($6_1 & 65528) >>> 3 >>> 0) {
                break block19
               }
               $26($0_1, $1_1);
               $5_1 = HEAPF32[$3_1 + 4 >> 2];
               $7_1 = HEAP8[$3_1 + 68 | 0];
               $11_1 = $27(HEAPU8[$3_1 + 91 | 0]);
               $4_1 = HEAP32[$0_1 + 8 >> 2];
               if (!$4_1) {
                break block19
               }
               $4_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($4_1, 40) | 0;
               if (($4_1 | 0) == 40) {
                break block19
               }
               HEAP32[$4_1 - 28 >> 2] = 1087163597;
               HEAP32[$4_1 - 16 >> 2] = $11_1;
               HEAPF32[$4_1 - 36 >> 2] = $5_1 + Math_fround(-30.0);
               HEAPF32[$4_1 - 32 >> 2] = ($6_1 & 65535 ? Math_fround(8.399999618530273) : Math_fround(6.0)) * Math_fround($7_1 | 0);
               break block19;
              }
              $8_1 = HEAPF32[$11_1 + Math_imul($1_1 ^ 1, 100) >> 2];
              $7_1 = HEAPU8[$3_1 + 91 | 0];
              $28($10_1 + 72 | 0, $7_1);
              block34 : {
               block39 : {
                block38 : {
                 block35 : {
                  block32 : {
                   switch (HEAPU8[$10_1 + 72 | 0] - 1 | 0) {
                   default:
                    $6_1 = $12_1 & 65535;
                    if ($6_1 >>> 0 < 4) {
                     break block19
                    }
                    $11_1 = HEAPU16[$10_1 + 76 >> 1];
                    if ($6_1 >>> 0 >= (Math_imul($11_1, HEAPU16[$10_1 + 74 >> 1]) + 12 & 65535) >>> 0) {
                     break block19
                    }
                    $9_1 = HEAPF32[$3_1 >> 2];
                    $5_1 = $9_1 <= $8_1 ? Math_fround(1.0) : Math_fround(-1.0);
                    $15_1 = $6_1 >>> 0 < 12;
                    if ($15_1) {
                     break block34
                    }
                    if (($7_1 | 0) != 2) {
                     break block34
                    }
                    if (!$11_1) {
                     break block35
                    }
                    if ((($4_1 - 11 & 65535) >>> 0) % ($11_1 >>> 0) | 0) {
                     break block34
                    }
                    $9_1 = Math_fround($5_1 * Math_fround(46.0));
                    block36 : {
                     block37 : {
                      if (($6_1 | 0) == 12) {
                       $8_1 = Math_fround($8_1 - $9_1);
                       if (!($8_1 >= Math_fround(44.0))) {
                        break block36
                       }
                       if (!($8_1 <= Math_fround(1036.0))) {
                        break block36
                       }
                       HEAPF32[$3_1 >> 2] = $8_1;
                       break block37;
                      }
                      $8_1 = Math_fround($8_1 + $9_1);
                      if (!($8_1 >= Math_fround(44.0))) {
                       break block36
                      }
                      if (!($8_1 <= Math_fround(1036.0))) {
                       break block36
                      }
                      HEAPF32[$3_1 >> 2] = $8_1;
                      $5_1 = Math_fround(-$5_1);
                     }
                     HEAP8[$3_1 + 68 | 0] = $5_1 == $5_1 ? ($5_1 > Math_fround(127.0) ? 127 : $5_1 >= Math_fround(-128.0) ? (Math_fround(Math_abs($5_1)) < Math_fround(2147483648.0) ? ~~$5_1 : -2147483648) : -128) : 0;
                    }
                    HEAP32[$3_1 + 8 >> 2] = 0;
                    $13($0_1, 1050988, 4);
                    break block19;
                   case 0:
                    if (($12_1 & 65535) >>> 0 <= 11) {
                     break block19
                    }
                    $6_1 = HEAPU16[$10_1 + 76 >> 1];
                    if (!$6_1) {
                     break block38
                    }
                    $11_1 = $4_1 - 11 | 0;
                    $4_1 = (($11_1 & 65535) >>> 0) / ($6_1 >>> 0) | 0;
                    if ($11_1 - Math_imul($4_1, $6_1) & 65535) {
                     break block19
                    }
                    $6_1 = HEAPU16[$10_1 + 74 >> 1];
                    if ($6_1 >>> 0 <= $4_1 >>> 0) {
                     break block19
                    }
                    $5_1 = $8_1 < Math_fround(44.0) ? Math_fround(44.0) : $8_1;
                    $11_1 = ($4_1 | 0) == ($6_1 - 1 & 65535);
                    $24($0_1, $1_1, 9, $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1, $11_1 ? Math_fround(92.0) : Math_fround(62.0), Math_fround(130.0), (($7_1 >>> 0 > 13 ? 460 : HEAP32[($7_1 << 2) + 1054044 >> 2]) >>> 0) / ($6_1 + 1 >>> 0) << $11_1, 15);
                    HEAP8[$0_1 + 352 | 0] = 8;
                    break block19;
                   case 1:
                    break block32;
                   };
                  }
                  if (($12_1 & 65535) != 12) {
                   break block19
                  }
                  $4_1 = HEAPU8[$10_1 + 73 | 0];
                  if (!$4_1) {
                   break block39
                  }
                  $5_1 = $8_1 < Math_fround(44.0) ? Math_fround(44.0) : $8_1;
                  $24($0_1, $1_1, 10, $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1, Math_fround(128.0), Math_fround(150.0), ((($7_1 >>> 0 > 13 ? 460 : HEAP32[($7_1 << 2) + 1054044 >> 2]) & 65535) >>> 0) / ($4_1 >>> 0) | 0, 17);
                  $7_1 = HEAP32[$0_1 + 8 >> 2];
                  if (!$7_1) {
                   break block19
                  }
                  $7_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($7_1, 40) | 0;
                  if (($7_1 | 0) == 40) {
                   break block19
                  }
                  HEAP8[$7_1 - 4 | 0] = $4_1;
                  HEAP16[$7_1 - 12 >> 1] = Math_imul($4_1, 10) + 25;
                  break block19;
                 }
                 $116(1051520);
                 wasm2js_trap();
                }
                $116(1051536);
                wasm2js_trap();
               }
               $115(1051552);
               wasm2js_trap();
              }
              HEAP8[$3_1 + 68 | 0] = $5_1 == $5_1 ? ($5_1 > Math_fround(127.0) ? 127 : $5_1 >= Math_fround(-128.0) ? (Math_fround(Math_abs($5_1)) < Math_fround(2147483648.0) ? ~~$5_1 : -2147483648) : -128) : 0;
              $13_1 = $5_1;
              $5_1 = $15_1 ? Math_fround(26.0) : Math_fround(14.0);
              $8_1 = Math_fround(Math_fround(Math_fround(Math_abs(Math_fround($8_1 - $9_1))) + Math_fround(-46.0)) * Math_fround(.30000001192092896));
              $8_1 = $8_1 < Math_fround(0.0) ? Math_fround(0.0) : $8_1;
              HEAPF32[$3_1 + 8 >> 2] = $13_1 * ($5_1 < $8_1 ? $5_1 : $8_1);
              break block19;
             }
             if (($12_1 & 65535) != 20) {
              break block19
             }
             HEAP32[$3_1 + 28 >> 2] = 0;
             $4_1 = HEAPU8[$3_1 + 69 | 0] + 1 | 0;
             HEAP8[$3_1 + 69 | 0] = $4_1;
             $7_1 = $4_1 & 255;
             $4_1 = $7_1 - 1 | 0;
             if ($4_1 >>> 0 <= 2) {
              $4_1 = HEAPU16[Math_imul($4_1, 12) + 1051404 >> 1]
             } else {
              $4_1 = 0
             }
             HEAP16[$3_1 + 48 >> 1] = $4_1;
             if ($7_1 >>> 0 >= 2) {
              HEAP32[$3_1 + 24 >> 2] = 100
             }
             $5_1 = HEAPF32[$3_1 >> 2];
             $8_1 = HEAPF32[$3_1 + 4 >> 2];
             $12($0_1, 5, $5_1, Math_fround($8_1 + Math_fround(-42.0)), 24);
             $12($0_1, 4, $5_1, Math_fround($8_1 + Math_fround(-6.0)), 14);
             HEAP8[$0_1 + 352 | 0] = 13;
             HEAP8[$0_1 + 350 | 0] = 9;
             $4_1 = $11_1 + Math_imul($1_1 ^ 1, 100) | 0;
             $8_1 = HEAPF32[$4_1 >> 2];
             if (Math_fround(Math_abs(Math_fround($8_1 - $5_1))) > Math_fround(150.0)) {
              break block19
             }
             if (HEAPU16[$4_1 + 56 >> 1]) {
              break block19
             }
             $7_1 = HEAPU8[$4_1 + 90 | 0];
             block40 : {
              if ($7_1 >>> 0 > 22) {
               break block40
              }
              if (1 << $7_1 & 6316032) {
               break block19
              }
              if (($7_1 | 0) != 12) {
               break block40
              }
              if (HEAPU8[$4_1 + 96 | 0]) {
               break block19
              }
              if (HEAPU8[$4_1 + 72 | 0] > 3) {
               break block19
              }
             }
             $5_1 = $5_1 <= $8_1 ? Math_fround(10.0) : Math_fround(-10.0);
             block41 : {
              if (!(HEAPF32[$4_1 + 4 >> 2] >= Math_fround(295.5))) {
               break block41
              }
              if (!(HEAPF32[$4_1 + 12 >> 2] >= Math_fround(0.0))) {
               break block41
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
             break block19;
            }
            $7_1 = $1_1 ^ 1;
            block43 : {
             block45 : {
              block44 : {
               block42 : {
                if (($12_1 & 65535) == 4) {
                 $6_1 = $11_1 + Math_imul($7_1, 100) | 0;
                 if (HEAPU8[$6_1 + 90 | 0] == 20) {
                  break block42
                 }
                 if (!$22($0_1, $1_1)) {
                  break block43
                 }
                 if (HEAPU8[$6_1 + 80 | 0]) {
                  break block42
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
                 $13($0_1, 1051018, 5);
                }
                if (HEAPU8[$3_1 + 93 | 0] != 1) {
                 break block43
                }
                if (($4_1 - 4 & 65535) >>> 0 > 6) {
                 break block44
                }
                if (HEAPU8[($11_1 + Math_imul($7_1, 100) | 0) + 80 | 0]) {
                 break block42
                }
                $8_1 = HEAPF32[$3_1 >> 2];
                $5_1 = Math_fround(HEAP8[$3_1 + 74 | 0]);
                break block45;
               }
               $4_1 = 0;
               $11_1 = global$0 - 16 | 0;
               global$0 = $11_1;
               HEAP32[$11_1 + 8 >> 2] = $1_1;
               HEAP32[$11_1 + 12 >> 2] = $7_1;
               $15_1 = $0_1 + 120 | 0;
               $18_1 = $11_1 + 8 | 0;
               block47 : {
                block46 : {
                 while (1) {
                  $17_1 = HEAP32[$18_1 + ($19_1 << 2) >> 2];
                  if ($17_1 >>> 0 >= 2) {
                   break block46
                  }
                  $6_1 = $15_1 + Math_imul($17_1, 100) | 0;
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
                  $19_1 = 1;
                  HEAP32[$6_1 + 32 >> 2] = HEAP32[$6_1 + 32 >> 2] + 1;
                  HEAPF32[$6_1 + 8 >> 2] = HEAPF32[$6_1 >> 2] >= HEAPF32[$15_1 + Math_imul(1 - $17_1 | 0, 100) >> 2] ? Math_fround(7.0) : Math_fround(-7.0);
                  $6_1 = $4_1;
                  $4_1 = 1;
                  if (!$6_1) {
                   continue
                  }
                  break;
                 };
                 HEAP8[$0_1 + 350 | 0] = 6;
                 $12($0_1, 2, Math_fround(Math_fround(HEAPF32[$15_1 + Math_imul($1_1, 100) >> 2] + HEAPF32[$15_1 + Math_imul($7_1, 100) >> 2]) * Math_fround(.5)), Math_fround(250.0), 14);
                 $13($0_1, 1050867, 4);
                 global$0 = $11_1 + 16 | 0;
                 break block47;
                }
                $100($17_1, 2, 1050872);
                wasm2js_trap();
               }
               break block43;
              }
              $8_1 = HEAPF32[$3_1 >> 2];
              $5_1 = Math_fround(HEAP8[$3_1 + 74 | 0]);
              $4_1 = $12_1 & 65535;
              if ($4_1 >>> 0 < 18) {
               break block45
              }
              if (($4_1 | 0) != 18) {
               break block43
              }
              $9($10_1 + 72 | 0, HEAPU8[$3_1 + 91 | 0]);
              $15_1 = (HEAP32[$10_1 + 96 >> 2] / 2 | 0) + 70 | 0;
              $4_1 = 100;
              $6_1 = HEAPU8[$3_1 + 69 | 0] - 1 | 0;
              if ($6_1 >>> 0 <= 2) {
               $4_1 = HEAP32[Math_imul($6_1, 12) + 1051396 >> 2]
              }
              $6_1 = $11_1 + Math_imul($7_1, 100) | 0;
              HEAP16[$6_1 + 64 >> 1] = 1;
              HEAP8[$6_1 + 90 | 0] = 12;
              HEAP8[$6_1 + 76 | 0] = 8;
              $4_1 = (Math_imul($4_1, $15_1) | 0) / 100 | 0;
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
              $5_1 = Math_fround($8_1 + Math_fround($5_1 * Math_fround(44.0)));
              $5_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
              $5_1 = $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1;
              HEAPF32[$6_1 >> 2] = $5_1;
              $11_1 = HEAP32[$6_1 + 16 >> 2] - $4_1 | 0;
              HEAP32[$6_1 + 16 >> 2] = ($11_1 | 0) > 0 ? $11_1 : 0;
              $11_1 = HEAP32[$6_1 + 24 >> 2] + 8 | 0;
              $11_1 = ($11_1 | 0) > 0 ? $11_1 : 0;
              HEAP32[$6_1 + 24 >> 2] = ($11_1 | 0) >= 100 ? 100 : $11_1;
              $8_1 = HEAPF32[$6_1 + 4 >> 2];
              $6_1 = HEAP32[$3_1 + 24 >> 2] + 10 | 0;
              $6_1 = ($6_1 | 0) > 0 ? $6_1 : 0;
              HEAP32[$3_1 + 24 >> 2] = ($6_1 | 0) >= 100 ? 100 : $6_1;
              $29($0_1, $1_1, $7_1, $4_1);
              if (!$1_1) {
               HEAP32[$0_1 + 328 >> 2] = $4_1 + HEAP32[$0_1 + 328 >> 2]
              }
              HEAP8[$0_1 + 352 | 0] = 9;
              HEAP8[$0_1 + 350 | 0] = 7;
              $12($0_1, 1, $5_1, Math_fround($8_1 + Math_fround(-40.0)), 16);
              $13($0_1, 1051023, 9);
              break block43;
             }
             $4_1 = $11_1 + Math_imul($7_1, 100) | 0;
             $9_1 = Math_fround(HEAP8[$3_1 + 68 | 0]);
             if (Math_fround(Math_abs($9_1)) < Math_fround(2147483648.0)) {
              $7_1 = ~~$9_1
             } else {
              $7_1 = -2147483648
             }
             HEAP8[$4_1 + 68 | 0] = 0 - ($9_1 == $9_1 ? ($9_1 > Math_fround(127.0) ? 127 : $9_1 >= Math_fround(-128.0) ? $7_1 : -128) : 0);
             $14_1 = HEAPF32[$4_1 >> 2];
             $5_1 = Math_fround($8_1 + Math_fround((($12_1 & 65535) >>> 0 < 12 ? $9_1 : $5_1) * Math_fround(30.0)));
             $5_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
             HEAPF32[$4_1 >> 2] = $14_1 + Math_fround(Math_fround(($5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1) - $14_1) * Math_fround(.3499999940395355));
            }
            if (HEAPU8[$3_1 + 90 | 0] == 20) {
             break block19
            }
            break block7;
           }
           $8_1 = HEAPF32[$11_1 + Math_imul($1_1 ^ 1, 100) >> 2];
           $14_1 = HEAPF32[$3_1 + 4 >> 2];
           $5_1 = HEAPF32[$3_1 >> 2];
           $9_1 = Math_fround(HEAP8[$3_1 + 68 | 0]);
           block66 : {
            block67 : {
             block69 : {
              block59 : {
               block58 : {
                block57 : {
                 block56 : {
                  block65 : {
                   block54 : {
                    block64 : {
                     block52 : {
                      block51 : {
                       block50 : {
                        block63 : {
                         block48 : {
                          switch (HEAPU8[$3_1 + 91 | 0] - 1 | 0) {
                          case 1:
                           if (($4_1 | 0) == 6) {
                            break block63
                           }
                           if (($4_1 | 0) != 12) {
                            break block19
                           }
                           $13_1 = $5_1 <= $8_1 ? Math_fround(50.0) : Math_fround(-50.0);
                           $9_1 = Math_fround($8_1 + $13_1);
                           $13_1 = Math_fround($8_1 - $13_1);
                           $9_1 = $9_1 >= Math_fround(44.0) ? ($9_1 <= Math_fround(1036.0) ? $9_1 : $13_1) : $13_1;
                           HEAPF32[$3_1 >> 2] = $9_1;
                           HEAP8[$3_1 + 68 | 0] = $8_1 >= $9_1 ? 1 : -1;
                           $13_1 = $5_1;
                           $5_1 = Math_fround($14_1 + Math_fround(-42.0));
                           $12($0_1, 5, $13_1, $5_1, 14);
                           $12($0_1, 5, $9_1, $5_1, 14);
                           $13($0_1, 1050988, 4);
                           break block19;
                          case 5:
                           if (!$4_1) {
                            break block64
                           }
                           if (($4_1 | 0) != 14) {
                            break block19
                           }
                           HEAP32[$3_1 + 12 >> 2] = 1091567616;
                           HEAPF32[$3_1 + 8 >> 2] = $9_1 * Math_fround(5.400000095367432);
                           $13($0_1, 1050992, 5);
                           break block19;
                          case 7:
                           if (($4_1 | 0) == 3) {
                            break block65
                           }
                           if (($4_1 | 0) != 17) {
                            break block19
                           }
                           $4_1 = HEAPU8[$0_1 + 352 | 0];
                           HEAP8[$0_1 + 352 | 0] = $4_1 >>> 0 <= 8 ? 8 : $4_1;
                           HEAP32[$10_1 + 80 >> 2] = -1082130432;
                           HEAP32[$10_1 + 84 >> 2] = 1065353216;
                           $7_1 = $10_1 + 80 | 0;
                           $4_1 = 0;
                           while (1) {
                            $8_1 = HEAPF32[$4_1 + $7_1 >> 2];
                            $12($0_1, 4, Math_fround($5_1 + Math_fround($8_1 * Math_fround(40.0))), Math_fround(292.0), 14);
                            $12($0_1, 4, Math_fround($5_1 + Math_fround($8_1 * Math_fround(84.0))), Math_fround(292.0), 18);
                            $4_1 = $4_1 + 4 | 0;
                            if (($4_1 | 0) != 8) {
                             continue
                            }
                            break;
                           };
                           $13($0_1, 1050808, 4);
                           break block19;
                          case 12:
                           if (($4_1 | 0) == 2) {
                            break block66
                           }
                           if (($4_1 | 0) == 9) {
                            break block67
                           }
                           if (($4_1 | 0) != 15) {
                            break block19
                           }
                           HEAP8[$3_1 + 73 | 0] = 0;
                           break block19;
                          case 13:
                           if (($12_1 & 65535) != 9) {
                            break block19
                           }
                           $7_1 = 0;
                           while (1) {
                            $4_1 = $7_1;
                            $8_1 = Math_fround($5_1 + Math_fround($9_1 * Math_fround((Math_imul($4_1, 72) + 70 & 65534) >>> 0)));
                            block68 : {
                             if (!($8_1 >= Math_fround(24.0))) {
                              break block68
                             }
                             if (!($8_1 <= Math_fround(1056.0))) {
                              break block68
                             }
                             $24($0_1, $1_1, 23, $8_1, Math_fround(36.0), Math_fround(104.0), 76, Math_imul($4_1, 9) + 8 | 0);
                            }
                            $7_1 = $4_1 + 1 | 0;
                            if (($4_1 & 65535) >>> 0 < 2) {
                             continue
                            }
                            break;
                           };
                           break block11;
                          default:
                           if (($12_1 & 65535) != 4) {
                            break block19
                           }
                           HEAP32[$3_1 + 12 >> 2] = -1052770304;
                           $13($0_1, 1050784, 12);
                           break block19;
                          case 0:
                           break block48;
                          case 2:
                           break block50;
                          case 3:
                           break block51;
                          case 4:
                           break block52;
                          case 6:
                           break block54;
                          case 8:
                           break block56;
                          case 9:
                           break block57;
                          case 10:
                           break block58;
                          case 11:
                           break block59;
                          };
                         }
                         $4_1 = $12_1 & 65535;
                         if (($4_1 | 0) == 3) {
                          break block69
                         }
                         if ($4_1 >>> 0 < 4) {
                          break block19
                         }
                         if ($4_1 >>> 0 <= 20) {
                          HEAPF32[$3_1 + 8 >> 2] = $9_1 * Math_fround(7.599999904632568);
                          if ((($12_1 & 255) >>> 0) % 6 | 0) {
                           break block19
                          }
                          $12($0_1, 4, Math_fround($5_1 + Math_fround($9_1 * Math_fround(-18.0))), Math_fround($14_1 + Math_fround(-4.0)), 12);
                          break block19;
                         }
                         if (($4_1 | 0) != 21) {
                          break block19
                         }
                         HEAP8[$3_1 + 73 | 0] = 0;
                         break block19;
                        }
                        HEAP16[$3_1 + 56 >> 1] = 9;
                        break block19;
                       }
                       if (($12_1 & 65535) != 5) {
                        break block19
                       }
                       $13($0_1, 1050784, 12);
                       break block19;
                      }
                      if (($12_1 & 65535) != 8) {
                       break block19
                      }
                      $5_1 = $8_1 < Math_fround(44.0) ? Math_fround(44.0) : $8_1;
                      $24($0_1, $1_1, 5, $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1, Math_fround(40.0), Math_fround(112.0), 96, 20);
                      break block19;
                     }
                     if (($12_1 & 65535) != 10) {
                      break block19
                     }
                     $5_1 = Math_fround($5_1 + Math_fround($9_1 * Math_fround(150.0)));
                     $5_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
                     $24($0_1, $1_1, 6, $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1, Math_fround(46.0), Math_fround(70.0), 74, 34);
                     break block19;
                    }
                    HEAP32[$3_1 + 12 >> 2] = -1054238310;
                    HEAPF32[$3_1 + 8 >> 2] = $9_1 * Math_fround(3.200000047683716);
                    break block19;
                   }
                   if (($12_1 & 65535) != 9) {
                    break block19
                   }
                   $7_1 = HEAPU8[$3_1 + 69 | 0] ? 5 : 3;
                   $4_1 = 0;
                   while (1) {
                    $8_1 = Math_fround($5_1 + Math_fround(Math_fround(Math_fround(Math_fround(($4_1 & 65535) >>> 0) * Math_fround(46.0)) + Math_fround(62.0)) * $9_1));
                    block70 : {
                     if (!($8_1 >= Math_fround(24.0))) {
                      break block70
                     }
                     if (!($8_1 <= Math_fround(1056.0))) {
                      break block70
                     }
                     $24($0_1, $1_1, 11, $8_1, Math_fround(34.0), Math_fround(76.0), 72, Math_imul($4_1, 6) + 4 | 0);
                    }
                    $4_1 = $4_1 + 1 | 0;
                    if ($7_1 >>> 0 > ($4_1 & 65535) >>> 0) {
                     continue
                    }
                    break;
                   };
                   break block11;
                  }
                  HEAP32[$3_1 + 12 >> 2] = -1063465779;
                  break block19;
                 }
                 if (($12_1 & 65535) != 9) {
                  break block19
                 }
                 $4_1 = HEAPU8[$3_1 + 69 | 0];
                 $7_1 = $4_1 ? 8 : 4;
                 $4_1 = $4_1 ? 1051004 : 1051e3;
                 while (1) {
                  $8_1 = Math_fround($5_1 + Math_fround(Math_fround(HEAPF32[$4_1 >> 2] * $9_1) * Math_fround(66.0)));
                  $8_1 = $8_1 < Math_fround(44.0) ? Math_fround(44.0) : $8_1;
                  $24($0_1, $1_1, 15, $8_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $8_1, Math_fround(26.0), Math_fround(104.0), 70, 10);
                  $6_1 = HEAP32[$0_1 + 8 >> 2];
                  block71 : {
                   if (!$6_1) {
                    break block71
                   }
                   $6_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($6_1, 40) | 0;
                   if (($6_1 | 0) == 40) {
                    break block71
                   }
                   HEAP16[$6_1 - 12 >> 1] = 120;
                  }
                  $4_1 = $4_1 + 4 | 0;
                  $7_1 = $7_1 - 4 | 0;
                  if ($7_1) {
                   continue
                  }
                  break;
                 };
                 break block11;
                }
                if (($12_1 & 65535) != 10) {
                 break block19
                }
                HEAP16[$10_1 + 92 >> 1] = 30;
                HEAP32[$10_1 + 88 >> 2] = 1119354880;
                HEAP16[$10_1 + 84 >> 1] = 20;
                $4_1 = 0;
                HEAP32[$10_1 + 80 >> 2] = 0;
                $6_1 = $10_1 + 80 | 0;
                while (1) {
                 $7_1 = $4_1;
                 $4_1 = $6_1 + ($4_1 << 3) | 0;
                 $5_1 = Math_fround($8_1 + Math_fround(HEAPF32[$4_1 >> 2] * $9_1));
                 block72 : {
                  if (!($5_1 >= Math_fround(44.0))) {
                   break block72
                  }
                  if (!($5_1 <= Math_fround(1036.0))) {
                   break block72
                  }
                  $24($0_1, $1_1, 16, $5_1, Math_fround(46.0), Math_fround(120.0), 72, HEAPU16[$4_1 + 4 >> 1]);
                 }
                 $4_1 = 1;
                 if (!($7_1 & 1)) {
                  continue
                 }
                 break;
                };
                break block11;
               }
               if (($12_1 & 65535) != 9) {
                break block19
               }
               HEAP32[$3_1 + 12 >> 2] = -1056545178;
               $9_1 = $5_1 <= $8_1 ? Math_fround(1.0) : Math_fround(-1.0);
               if (Math_fround(Math_abs($9_1)) < Math_fround(2147483648.0)) {
                $4_1 = ~~$9_1
               } else {
                $4_1 = -2147483648
               }
               HEAP8[$3_1 + 68 | 0] = $9_1 == $9_1 ? ($9_1 > Math_fround(127.0) ? 127 : $9_1 >= Math_fround(-128.0) ? $4_1 : -128) : 0;
               $5_1 = Math_fround(Math_fround(Math_fround(Math_abs(Math_fround($8_1 - $5_1))) + Math_fround(-30.0)) / Math_fround(25.0));
               $5_1 = $5_1 < Math_fround(1.0) ? Math_fround(1.0) : $5_1;
               HEAPF32[$3_1 + 8 >> 2] = $9_1 * ($5_1 > Math_fround(9.5) ? Math_fround(9.5) : $5_1);
               $13($0_1, 1050784, 12);
               break block19;
              }
              if (($12_1 & 65535) != 10) {
               break block19
              }
              $8_1 = Math_fround(104.0);
              $4_1 = 1;
              $6_1 = HEAPU8[$3_1 + 69 | 0];
              while (1) {
               $7_1 = $4_1;
               $8_1 = Math_fround($5_1 + Math_fround($8_1 * $9_1));
               block73 : {
                if (!($8_1 >= Math_fround(44.0))) {
                 break block73
                }
                if (!($8_1 <= Math_fround(1036.0))) {
                 break block73
                }
                $24($0_1, $1_1, 20, $8_1, Math_fround(56.0), Math_fround(20.0), 84, 16);
                $4_1 = HEAP32[$0_1 + 8 >> 2];
                if (!$4_1) {
                 break block73
                }
                $4_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($4_1, 40) | 0;
                if (($4_1 | 0) == 40) {
                 break block73
                }
                HEAP16[$4_1 - 12 >> 1] = 116;
               }
               $4_1 = 0;
               $8_1 = Math_fround(200.0);
               if (($6_1 | 0) != 0 & $7_1) {
                continue
               }
               break;
              };
              break block11;
             }
             HEAP8[$3_1 + 73 | 0] = 1;
             break block19;
            }
            HEAP16[$10_1 + 92 >> 1] = 12;
            HEAP32[$10_1 + 88 >> 2] = 1120665600;
            HEAP16[$10_1 + 84 >> 1] = 4;
            HEAP32[$10_1 + 80 >> 2] = 1113587712;
            $6_1 = $10_1 + 80 | 0;
            $4_1 = 0;
            while (1) {
             $7_1 = $4_1;
             $4_1 = $6_1 + ($4_1 << 3) | 0;
             $8_1 = Math_fround($5_1 + Math_fround(HEAPF32[$4_1 >> 2] * $9_1));
             block74 : {
              if (!($8_1 >= Math_fround(24.0))) {
               break block74
              }
              if (!($8_1 <= Math_fround(1056.0))) {
               break block74
              }
              $24($0_1, $1_1, 21, $8_1, Math_fround(40.0), Math_fround(84.0), 80, HEAPU16[$4_1 + 4 >> 1]);
             }
             $4_1 = 1;
             if (!($7_1 & 1)) {
              continue
             }
             break;
            };
            break block11;
           }
           HEAP8[$3_1 + 73 | 0] = 1;
           break block19;
          }
          $9_1 = Math_fround(HEAPF32[$3_1 + 4 >> 2] + Math_fround(-46.0));
          $5_1 = Math_fround(56.0);
          $8_1 = Math_fround(7.0);
          $4_1 = 17;
          block75 : {
           if (($7_1 | 0) == 9) {
            break block75
           }
           $4_1 = 24;
           if (($7_1 | 0) == 14) {
            break block75
           }
           $4_1 = 4;
          }
         }
         $6_1 = HEAP8[$3_1 + 68 | 0];
         $14_1 = HEAPF32[$3_1 >> 2];
         $9($10_1 + 72 | 0, $7_1);
         $11_1 = HEAP32[$10_1 + 116 >> 2];
         $7_1 = HEAP32[$0_1 + 8 >> 2];
         if (($7_1 | 0) == HEAP32[$0_1 >> 2]) {
          $30($0_1)
         }
         HEAP8[$0_1 + 352 | 0] = 9;
         HEAP32[$0_1 + 8 >> 2] = $7_1 + 1;
         $7_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($7_1, 40) | 0;
         HEAP8[$7_1 + 38 | 0] = 1;
         HEAP16[$7_1 + 36 >> 1] = 3;
         HEAP8[$7_1 + 35 | 0] = $4_1;
         HEAP8[$7_1 + 34 | 0] = $1_1;
         HEAP16[$7_1 + 32 >> 1] = 0;
         HEAP32[$7_1 + 28 >> 2] = 110;
         HEAP32[$7_1 + 24 >> 2] = ($11_1 | 0) / 3;
         HEAPF32[$7_1 + 20 >> 2] = $5_1;
         HEAP32[$7_1 + 12 >> 2] = 0;
         HEAP32[$7_1 + 16 >> 2] = 1112539136;
         HEAPF32[$7_1 + 4 >> 2] = $9_1;
         $5_1 = Math_fround($6_1 | 0);
         HEAPF32[$7_1 + 8 >> 2] = $8_1 * $5_1;
         HEAPF32[$7_1 >> 2] = Math_fround($5_1 * Math_fround(44.0)) + $14_1;
         $13($0_1, 1050899, 10);
         break block11;
        }
        $6_1 = $12_1 & 65535;
        if (($6_1 | 0) == 6) {
         HEAPF32[$3_1 + 8 >> 2] = $5_1 * Math_fround(7.0)
        }
        $7_1 = 0;
        HEAP32[$10_1 + 88 >> 2] = 0;
        HEAP16[$10_1 + 84 >> 1] = 30;
        HEAP32[$10_1 + 80 >> 2] = 1441806;
        $11_1 = (Math_imul(HEAP32[$10_1 + 44 >> 2], 42) | 0) / 100 | 0;
        $4_1 = $10_1 + 80 | 0;
        while (1) {
         block76 : {
          if (($6_1 | 0) != HEAPU16[$4_1 >> 1]) {
           break block76
          }
          $9_1 = Math_fround($8_1 + Math_fround(Math_fround(Math_fround(Math_fround($7_1 >>> 0) * Math_fround(78.0)) + Math_fround(84.0)) * $5_1));
          if (!($9_1 >= Math_fround(24.0))) {
           break block76
          }
          if (!($9_1 <= Math_fround(1056.0))) {
           break block76
          }
          $24($0_1, $1_1, 8, $9_1, Math_fround(44.0), Math_fround(120.0), $11_1, 3);
          HEAP8[$0_1 + 352 | 0] = 9;
         }
         $4_1 = $4_1 + 2 | 0;
         $7_1 = $7_1 + 1 | 0;
         if (($7_1 | 0) != 3) {
          continue
         }
         break;
        };
        break block11;
       }
       HEAPF32[$3_1 + 8 >> 2] = $5_1 * Math_fround(9.5);
      }
      if (($16_1 | 0) != 4) {
       break block19
      }
      if (($12_1 & 65535) >>> 0 <= 7) {
       break block19
      }
      $5_1 = Math_fround(HEAPF32[$3_1 + 8 >> 2] * Math_fround(.800000011920929));
      HEAPF32[$3_1 + 8 >> 2] = $5_1;
      if (!(Math_fround($5_1 * Math_fround(HEAP8[$3_1 + 68 | 0])) > Math_fround(0.0))) {
       break block19
      }
      if ($18($0_1, $1_1, $2_1)) {
       break block7
      }
     }
     block83 : {
      block87 : {
       block77 : {
        if (HEAPU8[$3_1 + 92 | 0] != 1) {
         break block77
        }
        $4_1 = HEAPF32[$3_1 + 4 >> 2] >= Math_fround(295.5) & HEAPF32[$3_1 + 12 >> 2] >= Math_fround(0.0);
        block84 : {
         block81 : {
          block80 : {
           block85 : {
            block82 : {
             block79 : {
              switch ($16_1 - 7 | 0) {
              case 0:
              case 1:
              case 8:
               if (!$4_1) {
                break block77
               }
               $6_1 = $2_1 & 8;
               if (HEAP32[$3_1 + 24 >> 2] < 100) {
                break block82
               }
               if (HEAPU8[$3_1 + 83 | 0]) {
                break block83
               }
               if (!HEAPU8[$3_1 + 81 | 0]) {
                $4_1 = $3_1 + 79 | 0;
                break block84;
               }
               if (HEAPU8[$3_1 + 82 | 0]) {
                break block83
               }
               $4_1 = $3_1 + 79 | 0;
               break block85;
              case 2:
               break block79;
              case 10:
               break block80;
              case 12:
               break block81;
              default:
               break block77;
              };
             }
             if (!$4_1) {
              break block77
             }
             if (HEAPU8[$3_1 + 93 | 0] != 1) {
              break block77
             }
             if (HEAP32[$3_1 + 24 >> 2] < 100) {
              break block77
             }
             if (HEAPU8[$3_1 + 83 | 0]) {
              break block83
             }
             if (!HEAPU8[$3_1 + 81 | 0]) {
              break block77
             }
             if (!HEAPU8[$3_1 + 82 | 0]) {
              break block77
             }
             break block83;
            }
            $4_1 = $3_1 + 79 | 0;
            if (!HEAPU8[$3_1 + 81 | 0]) {
             break block84
            }
           }
           if (HEAPU16[$3_1 + 62 >> 1]) {
            break block84
           }
           if ($6_1) {
            $2_1 = HEAP32[$0_1 + 8 >> 2];
            if ($2_1) {
             $2_1 = Math_imul($2_1, 40);
             $7_1 = HEAP32[$0_1 + 4 >> 2] + 35 | 0;
             while (1) {
              block86 : {
               if (HEAPU8[$7_1 - 1 | 0] != ($1_1 | 0)) {
                break block86
               }
               $11_1 = HEAPU8[$7_1 | 0];
               if ($11_1 >>> 0 > 23) {
                break block86
               }
               if (1 << $11_1 & 11644768) {
                break block84
               }
              }
              $7_1 = $7_1 + 40 | 0;
              $2_1 = $2_1 - 40 | 0;
              if ($2_1) {
               continue
              }
              break;
             };
            }
            $14($0_1, $1_1);
            break block7;
           }
           if (!$11($0_1, $1_1)) {
            break block84
           }
           $20($0_1, $1_1);
           break block7;
          }
          if (!HEAPU8[$3_1 + 80 | 0]) {
           break block77
          }
          $21($0_1, $1_1, 18);
          break block7;
         }
         if (!$4_1) {
          break block77
         }
         if (HEAPU8[$3_1 + 93 | 0] != 1) {
          break block77
         }
         if (HEAP32[$3_1 + 24 >> 2] < 100) {
          break block77
         }
         if (HEAPU8[$3_1 + 83 | 0]) {
          break block83
         }
         if (!HEAPU8[$3_1 + 81 | 0]) {
          break block77
         }
         if (HEAPU8[$3_1 + 82 | 0]) {
          break block83
         }
         break block77;
        }
        if (($16_1 | 0) == 8) {
         break block77
        }
        if (HEAPU8[$3_1 + 80 | 0]) {
         break block87
        }
        if (!HEAPU8[$4_1 | 0]) {
         break block77
        }
        if (($12_1 & 65535) >>> 0 < 7) {
         break block77
        }
        $2_1 = HEAPU8[$3_1 + 71 | 0];
        if ($2_1 >>> 0 > 2) {
         break block77
        }
        HEAP8[$3_1 + 71 | 0] = $2_1 + 1;
        $21($0_1, $1_1, $6_1 ? 15 : 7);
        break block7;
       }
       if (HEAPU16[$3_1 + 50 >> 1] < HEAPU16[$3_1 + 52 >> 1]) {
        break block7
       }
       HEAP16[$3_1 + 92 >> 1] = 0;
       HEAP8[$3_1 + 70 | 0] = 0;
       HEAP16[$3_1 + 50 >> 1] = 0;
       HEAP16[$3_1 + 52 >> 1] = 0;
       HEAP8[$3_1 + 73 | 0] = 0;
       HEAP32[$3_1 + 32 >> 2] = HEAP32[$3_1 + 32 >> 2] + 1;
       HEAP8[$3_1 + 90 | 0] = HEAPF32[$3_1 + 4 >> 2] >= Math_fround(295.5) ? (HEAPF32[$3_1 + 12 >> 2] >= Math_fround(0.0) ? 0 : 3) : 3;
       break block7;
      }
      $21($0_1, $1_1, $6_1 ? 16 : 8);
      break block7;
     }
     $16($0_1, $1_1, $2_1);
     break block7;
    }
    HEAP16[$3_1 + 50 >> 1] = 0;
    HEAP16[$3_1 + 52 >> 1] = 0;
    HEAP8[$3_1 + 90 | 0] = 0;
    HEAP16[$3_1 + 92 >> 1] = 0;
    HEAP8[$3_1 + 70 | 0] = 0;
    HEAP8[$3_1 + 73 | 0] = 0;
    HEAP32[$3_1 + 32 >> 2] = HEAP32[$3_1 + 32 >> 2] + 1;
   }
   block88 : {
    if (!HEAPU8[$3_1 + 85 | 0]) {
     break block88
    }
    if (HEAP32[$3_1 + 28 >> 2] < 1e3) {
     break block88
    }
    if (HEAPU8[$3_1 + 69 | 0] > 2) {
     break block88
    }
    if (!(HEAPF32[$3_1 + 4 >> 2] >= Math_fround(295.5))) {
     break block88
    }
    if (!(HEAPF32[$3_1 + 12 >> 2] >= Math_fround(0.0))) {
     break block88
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
    $13($0_1, 1052052, 8);
    break block7;
   }
   if ($18($0_1, $1_1, $2_1)) {
    break block7
   }
   block89 : {
    if (HEAPU16[$3_1 + 60 >> 1]) {
     break block89
    }
    $9_1 = HEAPF32[$3_1 + 4 >> 2];
    if (!($9_1 >= Math_fround(295.5))) {
     break block89
    }
    if (!(HEAPF32[$3_1 + 12 >> 2] >= Math_fround(0.0))) {
     break block89
    }
    block90 : {
     if (!HEAPU8[$3_1 + 89 | 0]) {
      if (!HEAPU8[$3_1 + 82 | 0]) {
       break block89
      }
      $2_1 = $2_1 & 1 ? -1 : $2_1 >>> 1 & 1;
      break block90;
     }
     $2_1 = HEAPU8[$3_1 + 88 | 0];
    }
    $4_1 = HEAPU8[$3_1 + 91 | 0];
    $9($10_1 + 72 | 0, $4_1);
    HEAP8[$3_1 + 89 | 0] = 0;
    HEAP8[$3_1 + 82 | 0] = 0;
    $7_1 = $2_1 & 255;
    if (!$7_1) {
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
     $13($0_1, 1051288, 12);
     break block7;
    }
    $14_1 = HEAPF32[$3_1 >> 2];
    HEAP8[$3_1 + 90 | 0] = 4;
    HEAP16[$3_1 + 92 >> 1] = 0;
    HEAP8[$3_1 + 70 | 0] = 0;
    HEAP16[$3_1 + 50 >> 1] = 0;
    HEAP8[$3_1 + 73 | 0] = 0;
    HEAP32[$3_1 + 32 >> 2] = HEAP32[$3_1 + 32 >> 2] + 1;
    $6_1 = HEAPU8[$3_1 + 68 | 0];
    HEAP16[$3_1 + 52 >> 1] = ($6_1 | 0) == ($7_1 | 0) ? 13 : 15;
    $5_1 = Math_fround($2_1 << 24 >> 24);
    block91 : {
     if (($6_1 | 0) == ($7_1 | 0)) {
      HEAP16[$3_1 + 60 >> 1] = 24;
      HEAP16[$3_1 + 56 >> 1] = 5;
      $5_1 = Math_fround(HEAPF32[$10_1 + 84 >> 2] * $5_1);
      $8_1 = Math_fround(1.0);
      $2_1 = HEAPU8[$3_1 + 69 | 0];
      $7_1 = $2_1 - 1 | 0;
      if ($7_1 >>> 0 <= 2) {
       $8_1 = HEAPF32[Math_imul($7_1, 12) + 1051400 >> 2]
      }
      $5_1 = Math_fround($5_1 * Math_fround((($4_1 | 0) == 11 ? ($2_1 ? Math_fround(1.2200000286102295) : Math_fround(1.0)) : Math_fround(1.0)) * $8_1));
      break block91;
     }
     HEAP16[$3_1 + 60 >> 1] = 24;
     HEAP16[$3_1 + 56 >> 1] = 9;
     $5_1 = Math_fround(HEAPF32[$10_1 + 84 >> 2] * $5_1);
     $8_1 = Math_fround(1.0);
     $2_1 = HEAPU8[$3_1 + 69 | 0];
     $7_1 = $2_1 - 1 | 0;
     if ($7_1 >>> 0 <= 2) {
      $8_1 = HEAPF32[Math_imul($7_1, 12) + 1051400 >> 2]
     }
     $5_1 = Math_fround(Math_fround($5_1 * Math_fround((($4_1 | 0) == 11 ? ($2_1 ? Math_fround(1.2200000286102295) : Math_fround(1.0)) : Math_fround(1.0)) * $8_1)) * Math_fround(.8199999928474426));
    }
    HEAPF32[$3_1 + 8 >> 2] = $5_1;
    $12($0_1, 4, $14_1, Math_fround($9_1 + Math_fround(-6.0)), 12);
    $13($0_1, 1051300, 4);
    break block7;
   }
   $7_1 = HEAPU8[$3_1 + 91 | 0];
   $9($10_1 + 72 | 0, $7_1);
   $5_1 = HEAPF32[$10_1 + 76 >> 2];
   $9_1 = Math_fround(1.0);
   $6_1 = HEAPU8[$3_1 + 69 | 0];
   $4_1 = $6_1 - 1 | 0;
   if ($4_1 >>> 0 <= 2) {
    $9_1 = HEAPF32[Math_imul($4_1, 12) + 1051400 >> 2]
   }
   $12_1 = $2_1 >>> 1 & 1;
   $11_1 = $2_1 & 1;
   $4_1 = $12_1 - $11_1 | 0;
   HEAP16[$3_1 + 50 >> 1] = HEAPU16[$3_1 + 50 >> 1] + 1;
   $5_1 = Math_fround($5_1 * Math_fround((($7_1 | 0) == 11 ? ($6_1 ? Math_fround(1.2200000286102295) : Math_fround(1.0)) : Math_fround(1.0)) * $9_1));
   block94 : {
    block93 : {
     block95 : {
      block96 : {
       block92 : {
        $13_1 = HEAPF32[$3_1 + 4 >> 2];
        $20_1 = HEAPF32[$3_1 + 12 >> 2];
        if (!($13_1 >= Math_fround(295.5) & $20_1 >= Math_fround(0.0))) {
         $8_1 = Math_fround($5_1 * Math_fround(1.149999976158142));
         $9_1 = Math_fround(-$8_1);
         if (!($8_1 >= Math_fround(0.0))) {
          break block92
         }
         $14_1 = Math_fround($4_1 | 0);
         $21_1 = Math_fround(Math_fround($14_1 * Math_fround(.18000000715255737)) + HEAPF32[$3_1 + 8 >> 2]);
         $9_1 = $9_1 > $21_1 ? $9_1 : $21_1;
         HEAPF32[$3_1 + 8 >> 2] = $8_1 < $9_1 ? $8_1 : $9_1;
         if (($11_1 | 0) == ($12_1 | 0)) {
          break block93
         }
         if (!(Math_fround(HEAPF32[$10_1 + 80 >> 2] * Math_fround(.5)) > $20_1)) {
          break block93
         }
         HEAPF32[$3_1 + 8 >> 2] = Math_fround($5_1 * $14_1) * Math_fround(.949999988079071);
         break block93;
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
         HEAPF32[$3_1 + 12 >> 2] = HEAPF32[$10_1 + 80 >> 2];
         HEAP32[$3_1 + 32 >> 2] = HEAP32[$3_1 + 32 >> 2] + 1;
         HEAPF32[$3_1 + 8 >> 2] = Math_fround($5_1 * Math_fround($4_1 | 0)) * Math_fround(.949999988079071);
         break block94;
        }
        if ($2_1 & 8) {
         HEAPF32[$3_1 + 8 >> 2] = HEAPF32[$3_1 + 8 >> 2] * Math_fround(.5);
         $2_1 = 2;
         break block95;
        }
        if (($11_1 | 0) == ($12_1 | 0)) {
         break block96
        }
        HEAPF32[$3_1 + 8 >> 2] = Math_fround($5_1 * Math_fround($4_1 | 0)) * (HEAPU8[$3_1 + 68 | 0] == ($4_1 & 255) ? Math_fround(1.0) : Math_fround(.800000011920929));
        $2_1 = 1;
        break block95;
       }
       HEAPF32[$10_1 + 124 >> 2] = $9_1;
       HEAPF32[$10_1 + 56 >> 2] = $8_1;
       HEAP32[$10_1 + 8 >> 2] = $10_1 + 56;
       HEAP32[$10_1 + 12 >> 2] = 3;
       HEAP32[$10_1 >> 2] = $10_1 + 124;
       HEAP32[$10_1 + 4 >> 2] = 3;
       $96(1048827, $10_1, 1050420);
       wasm2js_trap();
      }
      HEAPF32[$3_1 + 8 >> 2] = HEAPF32[$3_1 + 8 >> 2] * Math_fround(.550000011920929);
      $2_1 = 0;
     }
     if (($2_1 | 0) == HEAPU8[$3_1 + 90 | 0]) {
      break block7
     }
     HEAP16[$3_1 + 50 >> 1] = 0;
     HEAP8[$3_1 + 90 | 0] = $2_1;
     break block7;
    }
    HEAP8[$3_1 + 90 | 0] = 3;
    if (!HEAPU8[$3_1 + 84 | 0]) {
     break block7
    }
    if (!$6_1) {
     break block7
    }
    if ($7_1) {
     break block7
    }
    if (HEAP8[$3_1 + 95 | 0] & 1) {
     break block7
    }
    HEAP8[$3_1 + 95 | 0] = 1;
    HEAP8[$3_1 + 84 | 0] = 0;
    HEAPF32[$3_1 + 12 >> 2] = HEAPF32[$10_1 + 80 >> 2] * Math_fround(.8600000143051147);
    HEAPF32[$3_1 + 8 >> 2] = $5_1 * $14_1;
    $12($0_1, 5, HEAPF32[$3_1 >> 2], Math_fround($13_1 + Math_fround(-6.0)), 12);
   }
   $13($0_1, 1051304, 4);
  }
  $1_1 = (Math_imul($1_1, 100) + $0_1 | 0) + 199 | 0;
  $4_1 = 0;
  while (1) {
   $2_1 = $1_1 + $4_1 | 0;
   $0_1 = HEAPU8[$2_1 | 0];
   HEAP8[$2_1 | 0] = $0_1 - (($0_1 | 0) != 0);
   $4_1 = $4_1 + 1 | 0;
   if (($4_1 | 0) != 7) {
    continue
   }
   break;
  };
  $0_1 = HEAPU8[$3_1 + 89 | 0];
  HEAP8[$3_1 + 89 | 0] = $0_1 - (($0_1 | 0) != 0);
  global$0 = $10_1 + 128 | 0;
 }
 
 function $24($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1) {
  var $8_1 = 0;
  $8_1 = HEAP32[$0_1 + 8 >> 2];
  if (($8_1 | 0) == HEAP32[$0_1 >> 2]) {
   $30($0_1)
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
  HEAP8[$8_1 + 38 | 0] = 9984 >>> $2_1 & 1;
  $13($0_1, 1050899, 10);
 }
 
 function $25($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $3_1 = global$0 - 48 | 0;
  global$0 = $3_1;
  $7_1 = $15($0_1, $1_1);
  while (1) {
   block : {
    $33($3_1 + 4 | 0, $0_1, $1_1, $2_1);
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
 
 function $26($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = Math_fround(0), $7_1 = 0, $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = 0, $11_1 = Math_fround(0), $12_1 = 0, $13_1 = Math_fround(0);
  $4_1 = global$0 + -64 | 0;
  global$0 = $4_1;
  $5_1 = 120;
  $3_1 = Math_imul($1_1, 100) + $0_1 | 0;
  $2_1 = $3_1 + 120 | 0;
  $12_1 = HEAP8[$3_1 + 188 | 0];
  $7_1 = 7;
  $8_1 = Math_fround(12.0);
  $9_1 = Math_fround(24.0);
  $6_1 = Math_fround(16.0);
  $10_1 = 2;
  block11 : {
   block8 : {
    block9 : {
     block4 : {
      block3 : {
       block10 : {
        block5 : {
         block1 : {
          block7 : {
           block6 : {
            block2 : {
             block : {
              $3_1 = HEAPU8[$3_1 + 211 | 0];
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
              default:
               break block1;
              };
             }
             $9($4_1 + 12 | 0, 2);
             $3_1 = HEAP32[$4_1 + 44 >> 2];
             $10_1 = 1;
             $5_1 = 62;
             $6_1 = Math_fround(14.0);
             $8_1 = Math_fround(10.5);
             $7_1 = 0;
             if (!HEAPU8[$2_1 + 69 | 0]) {
              break block8
             }
             $3_1 = (Math_imul($3_1, 3) | 0) / 4 | 0;
             break block8;
            }
            $9($4_1 + 12 | 0, 4);
            $3_1 = HEAP32[$4_1 + 44 >> 2];
            $8_1 = Math_fround(6.400000095367432);
            $7_1 = 1;
            if (HEAPU8[$2_1 + 69 | 0]) {
             break block9
            }
            $6_1 = Math_fround(24.0);
            $5_1 = 100;
            $10_1 = 1;
            break block8;
           }
           $7_1 = 19;
           $8_1 = Math_fround(8.399999618530273);
           $9_1 = Math_fround(30.0);
           $6_1 = Math_fround(22.0);
           $5_1 = 84;
           break block10;
          }
          $7_1 = 22;
          $8_1 = Math_fround(12.399999618530273);
          $9_1 = Math_fround(44.0);
          $6_1 = Math_fround(10.0);
          $5_1 = 58;
          break block10;
         }
         $9($4_1 + 12 | 0, $3_1);
         $3_1 = HEAP32[$4_1 + 44 >> 2];
         $10_1 = 1;
         $5_1 = 76;
         $6_1 = Math_fround(24.0);
         $9_1 = Math_fround(26.0);
         $8_1 = Math_fround(8.0);
         $7_1 = 2;
         break block8;
        }
        $7_1 = 14;
        $8_1 = Math_fround(9.399999618530273);
        $9_1 = Math_fround(28.0);
        $6_1 = Math_fround(14.0);
        $5_1 = 70;
       }
       $10_1 = 1;
      }
      $9($4_1 + 12 | 0, $3_1);
      $3_1 = HEAP32[$4_1 + 44 >> 2];
      break block8;
     }
     $9($4_1 + 12 | 0, $3_1);
     $3_1 = HEAP32[$4_1 + 44 >> 2];
     $10_1 = 1;
     $5_1 = 84;
     $6_1 = Math_fround(34.0);
     $9_1 = Math_fround(30.0);
     $8_1 = Math_fround(7.599999904632568);
     $7_1 = 12;
     $11_1 = Math_fround(278.0);
     break block11;
    }
    $3_1 = (Math_imul($3_1, 7) | 0) / 10 | 0;
    $9_1 = Math_fround(42.0);
    $6_1 = Math_fround(42.0);
    $5_1 = 100;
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
  HEAP8[$2_1 + 37 | 0] = 0;
  HEAP8[$2_1 + 38 | 0] = 0;
  HEAP8[$2_1 + 36 | 0] = $10_1;
  HEAP8[$2_1 + 35 | 0] = $7_1;
  HEAP8[$2_1 + 34 | 0] = $1_1;
  HEAP16[$2_1 + 30 >> 1] = 0;
  HEAP16[$2_1 + 32 >> 1] = 0;
  HEAP16[$2_1 + 28 >> 1] = $5_1;
  HEAP32[$2_1 + 24 >> 2] = $3_1;
  HEAPF32[$2_1 + 20 >> 2] = $6_1;
  HEAPF32[$2_1 + 16 >> 2] = $9_1;
  HEAP32[$2_1 + 12 >> 2] = 0;
  HEAPF32[$2_1 + 4 >> 2] = $11_1;
  $11_1 = Math_fround($12_1 | 0);
  HEAPF32[$2_1 + 8 >> 2] = $8_1 * $11_1;
  HEAPF32[$2_1 >> 2] = Math_fround($11_1 * Math_fround(32.0)) + $13_1;
  $13($0_1, 1050899, 10);
  global$0 = $4_1 - -64 | 0;
 }
 
 function $27($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $19($1_1 + 4 | 0, $0_1);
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
   $115(1052260);
   wasm2js_trap();
  }
  global$0 = $1_1 + 16 | 0;
  return $0_1;
 }
 
 function $28($0_1, $1_1) {
  block15 : {
   block16 : {
    block13 : {
     switch (($1_1 & 255) - 1 | 0) {
     default:
      HEAP16[$0_1 + 2 >> 1] = 8;
      HEAP16[$0_1 + 4 >> 1] = 6;
      $1_1 = 0;
      break block15;
     case 0:
      HEAP16[$0_1 + 2 >> 1] = 5;
      HEAP16[$0_1 + 4 >> 1] = 9;
      break block16;
     case 1:
      HEAP16[$0_1 + 2 >> 1] = 7;
      HEAP16[$0_1 + 4 >> 1] = 7;
      $1_1 = 0;
      break block15;
     case 2:
      HEAP8[$0_1 + 1 | 0] = 6;
      $1_1 = 2;
      break block15;
     case 3:
      HEAP16[$0_1 + 2 >> 1] = 6;
      HEAP16[$0_1 + 4 >> 1] = 7;
      break block16;
     case 4:
      HEAP8[$0_1 + 1 | 0] = 5;
      $1_1 = 2;
      break block15;
     case 5:
      HEAP16[$0_1 + 2 >> 1] = 7;
      HEAP16[$0_1 + 4 >> 1] = 6;
      $1_1 = 0;
      break block15;
     case 6:
      HEAP16[$0_1 + 2 >> 1] = 6;
      HEAP16[$0_1 + 4 >> 1] = 7;
      break block16;
     case 7:
      HEAP8[$0_1 + 1 | 0] = 5;
      $1_1 = 2;
      break block15;
     case 8:
      HEAP8[$0_1 + 1 | 0] = 6;
      $1_1 = 2;
      break block15;
     case 9:
      HEAP16[$0_1 + 2 >> 1] = 6;
      HEAP16[$0_1 + 4 >> 1] = 8;
      $1_1 = 0;
      break block15;
     case 10:
      HEAP16[$0_1 + 2 >> 1] = 7;
      HEAP16[$0_1 + 4 >> 1] = 7;
      $1_1 = 0;
      break block15;
     case 11:
      HEAP8[$0_1 + 1 | 0] = 6;
      $1_1 = 2;
      break block15;
     case 12:
      HEAP16[$0_1 + 2 >> 1] = 5;
      HEAP16[$0_1 + 4 >> 1] = 9;
      break block16;
     case 13:
      break block13;
     };
    }
    HEAP16[$0_1 + 2 >> 1] = 7;
    HEAP16[$0_1 + 4 >> 1] = 6;
   }
   $1_1 = 1;
  }
  HEAP8[$0_1 | 0] = $1_1;
 }
 
 function $29($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0;
  $5_1 = $0_1 + 120 | 0;
  $0_1 = $5_1 + Math_imul($1_1, 100) | 0;
  $1_1 = HEAPU8[$0_1 + 69 | 0];
  if ($1_1 >>> 0 <= 2) {
   $4_1 = HEAP32[$0_1 + 28 >> 2] + Math_imul(HEAP32[($1_1 << 2) + 1051384 >> 2], ($3_1 << 3) / 10 | 0) | 0;
   $4_1 = ($4_1 | 0) > 0 ? $4_1 : 0;
   HEAP32[$0_1 + 28 >> 2] = ($4_1 | 0) >= 1e3 ? 1e3 : $4_1;
  }
  $2_1 = $5_1 + Math_imul($2_1, 100) | 0;
  $5_1 = HEAPU8[$2_1 + 69 | 0];
  if ($5_1 >>> 0 <= 2) {
   $4_1 = $2_1;
   $2_1 = HEAP32[$2_1 + 28 >> 2] + Math_imul(HEAP32[($5_1 << 2) + 1051384 >> 2], (Math_imul($3_1, 12) | 0) / 10 | 0) | 0;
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
 
 function $30($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  $7($1_1 + 8 | 0, $0_1, HEAP32[$0_1 >> 2], 1, 4, 40);
  $0_1 = HEAP32[$1_1 + 8 >> 2];
  if (($0_1 | 0) != -1) {
   $85($0_1, HEAP32[$1_1 + 12 >> 2]);
   wasm2js_trap();
  }
  global$0 = $1_1 + 16 | 0;
 }
 
 function $31($0_1) {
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
 
 function $32($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = Math_fround(0), $7_1 = Math_fround(0), $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = Math_fround(0), $16_1 = 0, $17_1 = Math_fround(0), $18_1 = 0, $19_1 = Math_fround(0);
  $3_1 = global$0 - 80 | 0;
  global$0 = $3_1;
  $8_1 = $1_1 + 120 | 0;
  $4_1 = $8_1 + Math_imul($2_1, 100) | 0;
  $1_1 = HEAPU8[$4_1 + 90 | 0];
  block : {
   if (!(1 << $1_1 & 101681024 ? $1_1 >>> 0 <= 26 : 0)) {
    HEAP8[$0_1 + 40 | 0] = 2;
    break block;
   }
   $10_1 = HEAPU8[$4_1 + 91 | 0];
   $33($3_1 + 36 | 0, $10_1, $1_1, HEAPU16[$4_1 + 50 >> 1]);
   block1 : {
    $11_1 = HEAPU8[$3_1 + 76 | 0];
    if (($11_1 | 0) == 2) {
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
    $9_1 = HEAPU8[$3_1 + 72 | 0];
    $12_1 = HEAPU8[$4_1 + 70 | 0];
    if ($9_1 & $12_1) {
     break block1
    }
    $5_1 = $8_1 + Math_imul($2_1 ^ 1, 100) | 0;
    if (HEAPU16[$5_1 + 56 >> 1]) {
     break block1
    }
    $6_1 = HEAPF32[$3_1 + 40 >> 2];
    $13_1 = HEAPF32[$3_1 + 52 >> 2];
    $14_1 = HEAPF32[$3_1 + 48 >> 2];
    $15_1 = HEAPF32[$3_1 + 44 >> 2];
    $18_1 = HEAP32[$3_1 + 36 >> 2];
    $16_1 = HEAPU8[$3_1 + 73 | 0];
    $8_1 = HEAPU16[$3_1 + 74 >> 1];
    $1_1 = HEAPU8[$4_1 + 69 | 0];
    $2_1 = HEAPU8[$5_1 + 90 | 0];
    block2 : {
     if ($2_1 >>> 0 > 22) {
      break block2
     }
     if (1 << $2_1 & 6316032) {
      break block1
     }
     if (($2_1 | 0) != 12) {
      break block2
     }
     if (HEAPU8[$5_1 + 96 | 0]) {
      break block1
     }
     if (HEAPU8[$5_1 + 72 | 0] > 3) {
      break block1
     }
    }
    if (($16_1 | 0) == 3) {
     if (!(HEAPF32[$5_1 + 4 >> 2] >= Math_fround(295.5))) {
      break block1
     }
     if (!(HEAPF32[$5_1 + 12 >> 2] >= Math_fround(0.0))) {
      break block1
     }
     if (($2_1 | 0) == 5) {
      break block1
     }
    }
    $17_1 = ($10_1 | 0) == 3 ? ($1_1 ? Math_fround($6_1 * Math_fround(1.2999999523162842)) : $6_1) : $6_1;
    $7_1 = Math_fround(Math_fround(HEAPF32[$5_1 >> 2] - HEAPF32[$4_1 >> 2]) * Math_fround(HEAP8[$4_1 + 68 | 0]));
    if ($17_1 < Math_fround($7_1 + Math_fround(-20.0))) {
     break block1
    }
    if (Math_fround(-$15_1) > Math_fround($7_1 + Math_fround(20.0))) {
     break block1
    }
    $19_1 = $34($5_1);
    $6_1 = HEAPF32[$5_1 + 4 >> 2];
    $7_1 = HEAPF32[$4_1 + 4 >> 2];
    if ($6_1 < Math_fround($7_1 - $14_1)) {
     break block1
    }
    if (Math_fround($7_1 - $13_1) < Math_fround($6_1 - $19_1)) {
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
    HEAP8[$0_1 + 40 | 0] = $11_1;
    HEAP16[$0_1 + 38 >> 1] = $8_1;
    HEAP8[$0_1 + 37 | 0] = $16_1;
    HEAP8[$0_1 + 36 | 0] = $9_1;
    HEAPF32[$0_1 + 16 >> 2] = $13_1;
    HEAPF32[$0_1 + 12 >> 2] = $14_1;
    HEAPF32[$0_1 + 8 >> 2] = $15_1;
    HEAPF32[$0_1 + 4 >> 2] = $17_1;
    HEAP32[$0_1 >> 2] = $18_1;
    HEAP8[$4_1 + 70 | 0] = $9_1 | $12_1;
    break block;
   }
   HEAP8[$0_1 + 40 | 0] = 2;
  }
  global$0 = $3_1 + 80 | 0;
 }
 
 function $33($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = Math_fround(0), $10_1 = Math_fround(0), $11_1 = Math_fround(0), $12_1 = 0, $13_1 = Math_fround(0), $14_1 = 0, $15_1 = 0, $16_1 = Math_fround(0), $17_1 = Math_fround(0), $18_1 = 0, $19_1 = 0;
  $4_1 = global$0 - 128 | 0;
  global$0 = $4_1;
  $9($4_1 + 12 | 0, $1_1);
  $19_1 = 2;
  block4 : {
   block17 : {
    block27 : {
     block30 : {
      block28 : {
       block15 : {
        block14 : {
         block11 : {
          block10 : {
           block26 : {
            block19 : {
             block16 : {
              block13 : {
               block12 : {
                block2 : {
                 switch (($2_1 & 255) - 7 | 0) {
                 case 1:
                  $13_1 = Math_fround(HEAPF32[$4_1 + 40 >> 2] * Math_fround(1.0499999523162842));
                  $10_1 = Math_fround(6.0);
                  $11_1 = Math_fround(74.0);
                  $17_1 = Math_fround(26.0);
                  $9_1 = Math_fround(5.599999904632568);
                  $5_1 = 13;
                  $8_1 = 23;
                  $12_1 = 15;
                  $18_1 = 1;
                  $7_1 = HEAP32[$4_1 + 36 >> 2];
                  $2_1 = 8;
                  break block12;
                 case 3:
                  $9($4_1 + 76 | 0, $1_1);
                  if (HEAPU8[$4_1 + 125 | 0]) {
                   break block4
                  }
                  $6_1 = 1;
                  $12_1 = $1_1 & 255;
                  $2_1 = $12_1;
                  if (($2_1 | 0) == 1) {
                   break block13
                  }
                  if (($2_1 | 0) == 8) {
                   break block4
                  }
                  if (($2_1 | 0) == 13) {
                   break block4
                  }
                  $44($4_1 + 70 | 0, $1_1);
                  $2_1 = HEAPU16[$4_1 + 72 >> 1];
                  if ($2_1 >>> 0 > ($3_1 & 65535) >>> 0) {
                   break block4
                  }
                  $1_1 = HEAPU16[$4_1 + 74 >> 1];
                  if (!$1_1) {
                   break block14
                  }
                  $5_1 = HEAPU16[$4_1 + 70 >> 1];
                  if (!$5_1) {
                   break block15
                  }
                  $7_1 = HEAP32[$4_1 + 120 >> 2];
                  $15_1 = ($7_1 | 0) / ($5_1 | 0) | 0;
                  $14_1 = $5_1 - 1 | 0;
                  $5_1 = $14_1 & 65535;
                  $8_1 = (($3_1 - $2_1 & 65535) >>> 0) / ($1_1 >>> 0) | 0;
                  $6_1 = $5_1 >>> 0 <= $8_1 >>> 0;
                  $7_1 = $6_1 ? $7_1 - Math_imul($14_1, $15_1) | 0 : $15_1;
                  $5_1 = $5_1 >>> 0 < $8_1 >>> 0 ? $5_1 : $8_1;
                  $14_1 = 1 << ($5_1 & 7);
                  $16_1 = $6_1 ? Math_fround(-8.199999809265137) : Math_fround(0.0);
                  $9_1 = $6_1 ? Math_fround(9.600000381469727) : Math_fround(2.4000000953674316);
                  $10_1 = $12_1 ? Math_fround(20.0) : Math_fround(70.0);
                  $11_1 = Math_fround(92.0);
                  $8_1 = 26;
                  $12_1 = 16;
                  $2_1 = $2_1 + Math_imul($1_1, $5_1) | 0;
                  $5_1 = ($1_1 + $2_1 | 0) - 2 | 0;
                  break block16;
                 case 8:
                  $13_1 = Math_fround(HEAPF32[$4_1 + 32 >> 2] * Math_fround(1.0800000429153442));
                  $12_1 = 10;
                  $7_1 = (HEAP32[$4_1 + 28 >> 2] << 3) / 10 | 0;
                  $10_1 = Math_fround(6.0);
                  $11_1 = Math_fround(24.0);
                  $9_1 = Math_fround(2.799999952316284);
                  $2_1 = 5;
                  $5_1 = 8;
                  $8_1 = 15;
                  $1_1 = 1;
                  $14_1 = 1;
                  break block17;
                 case 9:
                  $13_1 = Math_fround(HEAPF32[$4_1 + 40 >> 2] * Math_fround(1.0499999523162842));
                  $7_1 = (Math_imul(HEAP32[$4_1 + 36 >> 2], 85) | 0) / 100 | 0;
                  $10_1 = Math_fround(6.0);
                  $11_1 = Math_fround(22.0);
                  $9_1 = Math_fround(3.4000000953674316);
                  $16_1 = Math_fround(-5.0);
                  $2_1 = 9;
                  $5_1 = 13;
                  $8_1 = 23;
                  $12_1 = 15;
                  $18_1 = 1;
                  $6_1 = 1;
                  $1_1 = 1;
                  $14_1 = 1;
                  break block17;
                 case 10:
                  $13_1 = Math_fround(HEAPF32[$4_1 + 32 >> 2] * Math_fround(.949999988079071));
                  $12_1 = 10;
                  $7_1 = (Math_imul(HEAP32[$4_1 + 28 >> 2], 9) | 0) / 10 | 0;
                  $10_1 = Math_fround(6.0);
                  $11_1 = Math_fround(48.0);
                  $17_1 = Math_fround(-12.0);
                  $9_1 = Math_fround(2.799999952316284);
                  $2_1 = 4;
                  $5_1 = 18;
                  $8_1 = 17;
                  $14_1 = 1;
                  $1_1 = 2;
                  break block17;
                 case 11:
                  $13_1 = Math_fround(HEAPF32[$4_1 + 40 >> 2] * Math_fround(.9200000166893005));
                  $7_1 = (Math_imul(HEAP32[$4_1 + 36 >> 2], 85) | 0) / 100 | 0;
                  $10_1 = Math_fround(6.0);
                  $11_1 = Math_fround(48.0);
                  $17_1 = Math_fround(-18.0);
                  $9_1 = Math_fround(4.599999904632568);
                  $2_1 = 7;
                  $5_1 = 18;
                  $8_1 = 23;
                  $12_1 = 15;
                  $1_1 = 2;
                  $18_1 = 1;
                  $14_1 = 1;
                  break block17;
                 case 12:
                  $9($4_1 + 76 | 0, $1_1);
                  $7_1 = 122;
                  $13_1 = Math_fround(54.0);
                  $10_1 = Math_fround(16.0);
                  $11_1 = Math_fround(100.0);
                  $17_1 = Math_fround(14.0);
                  $9_1 = Math_fround(3.200000047683716);
                  $16_1 = Math_fround(-9.199999809265137);
                  $2_1 = 4;
                  $8_1 = 23;
                  $12_1 = 15;
                  $18_1 = 1;
                  $6_1 = 1;
                  $14_1 = 1;
                  $5_1 = 15;
                  block25 : {
                   block24 : {
                    block23 : {
                     switch (($1_1 & 255) - 1 | 0) {
                     case 0:
                      $7_1 = 128;
                      $13_1 = Math_fround(56.0);
                      $10_1 = Math_fround(6.0);
                      $11_1 = Math_fround(74.0);
                      $17_1 = Math_fround(26.0);
                      $9_1 = Math_fround(8.0);
                      $16_1 = Math_fround(-5.599999904632568);
                      $2_1 = 11;
                      $5_1 = 20;
                      $12_1 = 16;
                      $1_1 = 0;
                      break block24;
                     case 2:
                      $13_1 = Math_fround(66.0);
                      $10_1 = Math_fround(58.0);
                      $11_1 = Math_fround(92.0);
                      $8_1 = 18;
                      $1_1 = 0;
                      $2_1 = $3_1 & 65535;
                      if ($2_1 >>> 0 >= 10) {
                       break block25
                      }
                      $7_1 = 32;
                      $9_1 = Math_fround(1.2000000476837158);
                      $16_1 = Math_fround(0.0);
                      $2_1 = 5;
                      $5_1 = 8;
                      $6_1 = 0;
                      break block26;
                     case 5:
                      $7_1 = 108;
                      $13_1 = Math_fround(38.0);
                      $10_1 = Math_fround(24.0);
                      $11_1 = Math_fround(40.0);
                      $17_1 = Math_fround(-14.0);
                      $9_1 = Math_fround(4.400000095367432);
                      $16_1 = Math_fround(-5.400000095367432);
                      $5_1 = 40;
                      $1_1 = 2;
                      $2_1 = 15;
                      break block17;
                     case 7:
                      $7_1 = 116;
                      $10_1 = Math_fround(98.0);
                      $11_1 = Math_fround(24.0);
                      $17_1 = Math_fround(0.0);
                      $9_1 = Math_fround(3.0);
                      $16_1 = Math_fround(-8.0);
                      $2_1 = 18;
                      $5_1 = 22;
                      $1_1 = 1;
                      $13_1 = Math_fround(98.0);
                      break block17;
                     case 1:
                      break block19;
                     case 10:
                      break block23;
                     case 3:
                     case 4:
                     case 6:
                     case 8:
                     case 9:
                     case 11:
                     case 12:
                     case 13:
                      break block4;
                     default:
                      break block17;
                     };
                    }
                    $7_1 = 112;
                    $13_1 = Math_fround(46.0);
                    $10_1 = Math_fround(18.0);
                    $11_1 = Math_fround(56.0);
                    $17_1 = Math_fround(-12.0);
                    $9_1 = Math_fround(4.599999904632568);
                    $16_1 = Math_fround(-6.0);
                    $2_1 = 16;
                    $5_1 = 33;
                    $1_1 = 2;
                   }
                   $6_1 = 1;
                   break block26;
                  }
                  $6_1 = $2_1 >>> 0 > 15;
                  $7_1 = $6_1 ? 48 : 32;
                  $9_1 = $6_1 ? Math_fround(6.400000095367432) : Math_fround(1.2000000476837158);
                  $16_1 = $6_1 ? Math_fround(-6.800000190734863) : Math_fround(0.0);
                  $2_1 = $6_1 ? 17 : 11;
                  $5_1 = $6_1 ? 21 : 14;
                  $14_1 = $6_1 ? 4 : 2;
                  break block17;
                 case 0:
                  $13_1 = Math_fround(HEAPF32[$4_1 + 32 >> 2] * Math_fround(1.0499999523162842));
                  $10_1 = Math_fround(6.0);
                  $11_1 = Math_fround(66.0);
                  $17_1 = Math_fround(34.0);
                  $9_1 = Math_fround(2.799999952316284);
                  $2_1 = 4;
                  $5_1 = 8;
                  $8_1 = 15;
                  $12_1 = 10;
                  $14_1 = 1;
                  $7_1 = HEAP32[$4_1 + 28 >> 2];
                  break block27;
                 case 18:
                  break block10;
                 case 19:
                  break block11;
                 case 2:
                  break block2;
                 default:
                  break block4;
                 };
                }
                if (($1_1 & 255) == 13) {
                 break block28
                }
                if (HEAPU8[$4_1 + 60 | 0]) {
                 break block4
                }
                $12_1 = 15;
                $1_1 = HEAP32[$4_1 + 44 >> 2];
                if (($3_1 & 65535) >>> 0 >= 15) {
                 $13_1 = Math_fround(Math_fround(HEAPF32[$4_1 + 48 >> 2] * Math_fround(1.0499999523162842)) + Math_fround(8.0));
                 $18_1 = 1;
                 $14_1 = 2;
                 $7_1 = ($1_1 + 1 | 0) / 2 | 0;
                 $10_1 = Math_fround(6.0);
                 $11_1 = Math_fround(74.0);
                 $17_1 = Math_fround(26.0);
                 $9_1 = Math_fround(7.0);
                 $16_1 = Math_fround(-6.0);
                 $2_1 = 16;
                 $5_1 = 21;
                 $8_1 = 23;
                 $6_1 = 1;
                 break block27;
                }
                $13_1 = Math_fround(HEAPF32[$4_1 + 48 >> 2] * Math_fround(1.0499999523162842));
                $7_1 = ($1_1 | 0) / 2 | 0;
                $10_1 = Math_fround(6.0);
                $11_1 = Math_fround(74.0);
                $17_1 = Math_fround(26.0);
                $9_1 = Math_fround(3.5999999046325684);
                $5_1 = 13;
                $8_1 = 20;
                $18_1 = 1;
                $2_1 = 9;
               }
               $1_1 = 0;
               $14_1 = 1;
               break block17;
              }
              $7_1 = HEAP32[$4_1 + 120 >> 2] / 2 | 0;
              $10_1 = Math_fround(6.0);
              $11_1 = Math_fround(86.0);
              $9_1 = Math_fround(6.599999904632568);
              $16_1 = Math_fround(-8.399999618530273);
              $2_1 = 12;
              $8_1 = 23;
              $12_1 = 18;
              $14_1 = 1;
              $5_1 = 16;
             }
             $13_1 = Math_fround(92.0);
             $1_1 = 0;
             $15_1 = 1;
             $18_1 = 1;
             break block17;
            }
            $7_1 = 78;
            $10_1 = Math_fround(6.0);
            $11_1 = Math_fround(74.0);
            $17_1 = Math_fround(26.0);
            $9_1 = Math_fround(4.0);
            $16_1 = Math_fround(0.0);
            $2_1 = 18;
            $5_1 = 22;
            $8_1 = 24;
            $13_1 = HEAPF32[$4_1 + 104 >> 2];
            $1_1 = 0;
            $6_1 = 0;
           }
           break block17;
          }
          $15_1 = global$0 - 16 | 0;
          global$0 = $15_1;
          $28($15_1 + 10 | 0, $1_1);
          $2_1 = $4_1 + 76 | 0;
          block29 : {
           if (!HEAPU8[$15_1 + 10 | 0]) {
            $5_1 = 2;
            if (($3_1 & 65535) >>> 0 < 12) {
             break block29
            }
            $5_1 = HEAPU16[$15_1 + 14 >> 1];
            if ($5_1) {
             $7_1 = HEAPU16[$15_1 + 12 >> 1];
             HEAP8[$2_1 + 37 | 0] = 0;
             HEAP32[$2_1 + 32 >> 2] = 1048604;
             HEAP32[$2_1 + 12 >> 2] = 1123024896;
             HEAP32[$2_1 + 16 >> 2] = -1054867456;
             HEAP32[$2_1 + 4 >> 2] = 1120403456;
             HEAP32[$2_1 + 8 >> 2] = 1114636288;
             HEAP8[$2_1 + 39 | 0] = HEAPU8[1052315];
             $8_1 = $7_1 - 1 & 65535;
             $12_1 = (($3_1 - 12 & 65535) >>> 0) / ($5_1 >>> 0) | 0;
             $6_1 = $8_1 >>> 0 <= $12_1 >>> 0;
             HEAP8[$2_1 + 38 | 0] = $6_1;
             HEAPF32[$2_1 + 24 >> 2] = $6_1 ? Math_fround(-9.0) : Math_fround(0.0);
             HEAPF32[$2_1 + 20 >> 2] = $6_1 ? Math_fround(10.0) : Math_fround(.800000011920929);
             $14_1 = $2_1;
             $1_1 = $1_1 & 255;
             if ($1_1 >>> 0 <= 13) {
              $1_1 = HEAP32[($1_1 << 2) + 1054044 >> 2]
             } else {
              $1_1 = 460
             }
             HEAP32[$14_1 >> 2] = ($1_1 >>> 0) / ($7_1 + 1 >>> 0) << $6_1;
             $1_1 = $8_1 >>> 0 < $12_1 >>> 0 ? $8_1 : $12_1;
             HEAP8[$2_1 + 36 | 0] = 1 << ($1_1 & 7);
             $1_1 = Math_imul($1_1, $5_1) + 12 | 0;
             HEAP16[$2_1 + 28 >> 1] = $1_1;
             HEAP16[$2_1 + 30 >> 1] = ($1_1 + $5_1 | 0) - 2;
             $5_1 = 1;
             break block29;
            }
            $115(1052352);
            wasm2js_trap();
           }
           $5_1 = 2;
          }
          HEAP8[$2_1 + 40 | 0] = $5_1;
          break block30;
         }
         $2_1 = $4_1 + 76 | 0;
         $15_1 = global$0 - 16 | 0;
         global$0 = $15_1;
         $7_1 = $27($1_1);
         $19($15_1 + 4 | 0, $1_1);
         $5_1 = 2;
         $12_1 = 23;
         $14_1 = 52;
         $6_1 = 9;
         $9_1 = Math_fround(-6.400000095367432);
         $10_1 = Math_fround(4.0);
         $11_1 = Math_fround(-16.0);
         $13_1 = Math_fround(46.0);
         $16_1 = Math_fround(30.0);
         $17_1 = Math_fround(34.0);
         $18_1 = 1;
         $8_1 = 1;
         block33 : {
          block31 : {
           block34 : {
            switch (HEAPU16[$15_1 + 4 >> 1] - 1 | 0) {
            case 1:
             if (($3_1 & 65535) >>> 0 < 8) {
              break block33
             }
             $1_1 = (($3_1 - 8 & 65535) >>> 0) / 6 | 0;
             $6_1 = HEAPU16[$15_1 + 6 >> 1];
             if ($1_1 >>> 0 >= $6_1 >>> 0) {
              break block33
             }
             $8_1 = ($1_1 | 0) == ($6_1 - 1 & 65535);
             $9_1 = $8_1 ? Math_fround(-6.0) : Math_fround(0.0);
             $10_1 = $8_1 ? Math_fround(5.400000095367432) : Math_fround(1.0);
             $7_1 = ($7_1 >>> 0) / ($6_1 >>> 0) | 0;
             $18_1 = 1 << ($1_1 & 7);
             $1_1 = Math_imul($1_1, 6);
             $14_1 = $1_1 + 12 | 0;
             $6_1 = $1_1 + 8 | 0;
             $5_1 = 0;
             $12_1 = 18;
             $11_1 = Math_fround(-34.0);
             $13_1 = Math_fround(72.0);
             $16_1 = Math_fround(50.0);
             $17_1 = Math_fround(58.0);
             break block31;
            case 0:
             break block31;
            case 2:
             break block33;
            default:
             break block34;
            };
           }
           $17_1 = ($1_1 & 255) == 3 ? Math_fround(54.0) : Math_fround(44.0);
           $6_1 = 8;
           $9_1 = Math_fround(-5.400000095367432);
           $10_1 = Math_fround(5.0);
           $11_1 = Math_fround(-14.0);
           $13_1 = Math_fround(52.0);
           $16_1 = Math_fround(14.0);
          }
          HEAP8[$2_1 + 39 | 0] = 1;
          HEAP8[$2_1 + 38 | 0] = $8_1;
          HEAP8[$2_1 + 37 | 0] = $5_1;
          HEAP8[$2_1 + 36 | 0] = $18_1;
          HEAP16[$2_1 + 34 >> 1] = 15;
          HEAP16[$2_1 + 32 >> 1] = $12_1;
          HEAP16[$2_1 + 30 >> 1] = $14_1;
          HEAP16[$2_1 + 28 >> 1] = $6_1;
          HEAPF32[$2_1 + 24 >> 2] = $9_1;
          HEAPF32[$2_1 + 20 >> 2] = $10_1;
          HEAPF32[$2_1 + 16 >> 2] = $11_1;
          HEAPF32[$2_1 + 12 >> 2] = $13_1;
          HEAPF32[$2_1 + 8 >> 2] = $16_1;
          HEAPF32[$2_1 + 4 >> 2] = $17_1;
          HEAP32[$2_1 >> 2] = $7_1;
          $5_1 = 0;
         }
         HEAP8[$2_1 + 40 | 0] = $5_1;
         break block30;
        }
        $115(1052320);
        wasm2js_trap();
       }
       $115(1052336);
       wasm2js_trap();
      }
      $11_1 = Math_fround(74.0);
      $9_1 = Math_fround(6.0);
      $16_1 = Math_fround(-8.600000381469727);
      $2_1 = 14;
      $5_1 = 18;
      $8_1 = 23;
      $12_1 = 15;
      $1_1 = 3;
      $18_1 = 1;
      $13_1 = HEAPF32[$4_1 + 48 >> 2];
      $7_1 = HEAP32[$4_1 + 44 >> 2];
      $6_1 = 1;
      $14_1 = 1;
      $10_1 = Math_fround(6.0);
      break block17;
     }
     global$0 = $15_1 + 16 | 0;
     $15_1 = HEAPU8[$4_1 + 116 | 0];
     if (($15_1 | 0) == 2) {
      break block4
     }
     HEAP16[$4_1 + 66 >> 1] = HEAPU8[$4_1 + 117 | 0] | HEAPU8[$4_1 + 118 | 0] << 8;
     HEAP8[$4_1 + 68 | 0] = HEAPU8[$4_1 + 119 | 0];
     $18_1 = HEAPU8[$4_1 + 115 | 0];
     $6_1 = HEAPU8[$4_1 + 114 | 0];
     $1_1 = HEAPU8[$4_1 + 113 | 0];
     $14_1 = HEAPU8[$4_1 + 112 | 0];
     $12_1 = HEAPU16[$4_1 + 110 >> 1];
     $8_1 = HEAPU16[$4_1 + 108 >> 1];
     $5_1 = HEAPU16[$4_1 + 106 >> 1];
     $2_1 = HEAPU16[$4_1 + 104 >> 1];
     $16_1 = HEAPF32[$4_1 + 100 >> 2];
     $9_1 = HEAPF32[$4_1 + 96 >> 2];
     $17_1 = HEAPF32[$4_1 + 92 >> 2];
     $11_1 = HEAPF32[$4_1 + 88 >> 2];
     $10_1 = HEAPF32[$4_1 + 84 >> 2];
     $13_1 = HEAPF32[$4_1 + 80 >> 2];
     $7_1 = HEAP32[$4_1 + 76 >> 2];
     break block17;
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
   HEAP8[$0_1 + 38 | 0] = $6_1;
   HEAP8[$0_1 + 37 | 0] = $1_1;
   HEAP8[$0_1 + 36 | 0] = $14_1;
   HEAP16[$0_1 + 34 >> 1] = $12_1;
   HEAP16[$0_1 + 32 >> 1] = $8_1;
   HEAP16[$0_1 + 30 >> 1] = $5_1;
   HEAP16[$0_1 + 28 >> 1] = $2_1;
   HEAPF32[$0_1 + 24 >> 2] = $16_1;
   HEAPF32[$0_1 + 20 >> 2] = $9_1;
   HEAPF32[$0_1 + 16 >> 2] = $17_1;
   HEAPF32[$0_1 + 12 >> 2] = $11_1;
   HEAPF32[$0_1 + 8 >> 2] = $10_1;
   HEAPF32[$0_1 + 4 >> 2] = $13_1;
   HEAP32[$0_1 >> 2] = $7_1;
   $1_1 = HEAPU16[$4_1 + 66 >> 1];
   HEAP8[$0_1 + 41 | 0] = $1_1;
   HEAP8[$0_1 + 42 | 0] = $1_1 >>> 8;
   HEAP8[$0_1 + 43 | 0] = HEAPU8[$4_1 + 68 | 0];
   $19_1 = $15_1;
  }
  HEAP8[$0_1 + 40 | 0] = $19_1;
  global$0 = $4_1 + 128 | 0;
 }
 
 function $34($0_1) {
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
 
 function $35($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = Math_fround(0), $6_1 = 0, $7_1 = Math_fround(0), $8_1 = Math_fround(0), $9_1 = 0, $10_1 = Math_fround(0), $11_1 = Math_fround(0), $12_1 = 0, $13_1 = 0, $14_1 = 0;
  $6_1 = global$0 - 16 | 0;
  global$0 = $6_1;
  block2 : {
   block4 : {
    if ($1_1 >>> 0 <= 1) {
     $3_1 = Math_imul($1_1, 100) + $0_1 | 0;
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
        $3_1 = HEAPU8[$2_1 + 90 | 0];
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
     HEAP8[$2_1 + 94 | 0] = 0;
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
       HEAP16[$2_1 + 92 >> 1] = 0;
       HEAP8[$2_1 + 70 | 0] = 0;
       HEAP16[$2_1 + 50 >> 1] = 0;
       HEAP16[$2_1 + 52 >> 1] = 0;
       HEAP8[$2_1 + 90 | 0] = 0;
       HEAP8[$2_1 + 73 | 0] = 0;
       HEAP32[$2_1 + 32 >> 2] = HEAP32[$2_1 + 32 >> 2] + 1;
       $3_1 = 0;
       break block4;
      }
      HEAP16[$2_1 + 54 >> 1] = 24;
      HEAP8[$2_1 + 96 | 0] = 1;
      HEAPF32[$2_1 + 8 >> 2] = $5_1 * Math_fround(.5);
      $3_1 = 12;
      break block4;
     }
     $9_1 = HEAPU8[$2_1 + 91 | 0];
     $19($6_1, $9_1);
     $3_1 = HEAPU16[$6_1 >> 1];
     HEAP8[$2_1 + 70 | 0] = 255;
     HEAPF32[$2_1 + 8 >> 2] = $5_1 * Math_fround(.20000000298023224);
     HEAP16[$2_1 + 50 >> 1] = ($3_1 | 0) == 1 ? 51 : 57;
     $19($6_1, $9_1);
     block8 : {
      if (HEAPU16[$6_1 >> 1] != 1) {
       break block8
      }
      if (HEAPU8[$0_1 + 344 | 0] != 1) {
       break block8
      }
      $3_1 = HEAPU8[$0_1 + 352 | 0];
      HEAP8[$0_1 + 352 | 0] = $3_1 >>> 0 <= 9 ? 9 : $3_1;
      $13($0_1, 1050808, 4);
      HEAP32[$6_1 + 8 >> 2] = -1082130432;
      HEAP32[$6_1 + 12 >> 2] = 1065353216;
      $12_1 = $6_1 + 8 | 0;
      $3_1 = 0;
      while (1) {
       $5_1 = HEAPF32[($13_1 << 2) + $12_1 >> 2];
       $12($0_1, 4, Math_fround($7_1 + Math_fround($5_1 * Math_fround(34.0))), Math_fround(292.0), 16);
       $14_1 = ($27($9_1) << 1 >>> 0) / 5 | 0;
       $4_1 = HEAP32[$0_1 + 8 >> 2];
       if (($4_1 | 0) == HEAP32[$0_1 >> 2]) {
        $30($0_1)
       }
       $13_1 = 1;
       HEAP32[$0_1 + 8 >> 2] = $4_1 + 1;
       $4_1 = HEAP32[$0_1 + 4 >> 2] + Math_imul($4_1, 40) | 0;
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
     $13($0_1, 1051380, 4);
     break block2;
    }
    $100($1_1, 2, 1051364);
    wasm2js_trap();
   }
   $1_1 = HEAPU8[$2_1 + 96 | 0];
   block10 : {
    block9 : {
     if (HEAPU8[$2_1 + 91 | 0] != 6) {
      $12($0_1, 4, $7_1, Math_fround(292.0), 12);
      if ($1_1 & 1) {
       break block9
      }
      break block10;
     }
     $12($0_1, 4, $7_1, Math_fround(292.0), 12);
     if (($3_1 | 0) == 19) {
      break block9
     }
     if (!($1_1 & 1)) {
      break block10
     }
    }
    $1_1 = HEAPU8[$0_1 + 352 | 0];
    HEAP8[$0_1 + 352 | 0] = $1_1 >>> 0 <= 5 ? 5 : $1_1;
    $13($0_1, 1050808, 4);
    break block2;
   }
   $13($0_1, 1051380, 4);
  }
  $5_1 = HEAPF32[$2_1 >> 2];
  $5_1 = $5_1 < Math_fround(44.0) ? Math_fround(44.0) : $5_1;
  HEAPF32[$2_1 >> 2] = $5_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $5_1;
  global$0 = $6_1 + 16 | 0;
 }
 
 function $36($0_1) {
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
    $33($2_1 + 4 | 0, $0_1, $5_1, $1_1);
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
 
 function $37($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
  var $6_1 = 0, $7_1 = 0, $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = Math_fround(0), $14_1 = 0, $15_1 = Math_fround(0), $16_1 = Math_fround(0), $17_1 = 0, $18_1 = Math_fround(0), $19_1 = 0, $20_1 = 0, $21_1 = 0;
  block3 : {
   block4 : {
    block1 : {
     block2 : {
      block : {
       if ($1_1 >>> 0 <= 1) {
        $11_1 = HEAP32[$3_1 >> 2];
        $14_1 = $0_1 + 120 | 0;
        $7_1 = $14_1 + Math_imul($1_1, 100) | 0;
        $12_1 = HEAPU8[$7_1 + 69 | 0];
        $6_1 = $12_1 - 1 | 0;
        if ($6_1 >>> 0 <= 2) {
         $10_1 = HEAP32[Math_imul($6_1, 12) + 1051396 >> 2]
        } else {
         $10_1 = 100
        }
        $10_1 = Math_imul($10_1, $11_1);
        $19_1 = ($10_1 | 0) / 100 | 0;
        $6_1 = $14_1 + Math_imul($2_1, 100) | 0;
        $8_1 = HEAPF32[$6_1 >> 2];
        $15_1 = HEAPF32[$7_1 >> 2];
        $11_1 = HEAPU8[$3_1 + 37 | 0];
        $14_1 = HEAP32[$5_1 + 4 >> 2];
        switch ($14_1 + 1 | 0) {
        case 0:
         break block;
        case 1:
         break block1;
        default:
         break block2;
        };
       }
       $100($1_1, 2, 1051308);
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
  $18_1 = HEAPF32[$6_1 + 4 >> 2];
  if (($11_1 | 0) == 1) {
   $16_1 = Math_fround($18_1 + Math_fround(-14.0))
  } else {
   $16_1 = Math_fround($18_1 + Math_fround($34($6_1) * Math_fround(-.6200000047683716)))
  }
  block8 : {
   block6 : {
    block7 : {
     block5 : {
      $20_1 = HEAPU16[$6_1 + 58 >> 1];
      if (!$20_1) {
       $5_1 = HEAPU8[$6_1 + 73 | 0];
       $17_1 = HEAPU8[$3_1 + 40 | 0];
       if ($17_1 & 1 ? 0 : $5_1) {
        break block5
       }
       if (($14_1 | 0) != -1) {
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
      if ($1_1 >>> 0 <= 2) {
       $1_1 = HEAP32[$6_1 + 28 >> 2] + Math_imul(HEAP32[($1_1 << 2) + 1051384 >> 2], 70) | 0;
       $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
       HEAP32[$6_1 + 28 >> 2] = ($1_1 | 0) >= 1e3 ? 1e3 : $1_1;
      }
      HEAP8[$6_1 + 77 | 0] = 2;
      HEAP8[$6_1 + 78 | 0] = 54;
      if (($14_1 | 0) != -1) {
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
     $1_1 = HEAP32[$6_1 + 16 >> 2] + (($10_1 | 0) / -200 | 0) | 0;
     HEAP32[$6_1 + 16 >> 2] = ($1_1 | 0) <= 1 ? 1 : $1_1;
     $12($0_1, 2, $9_1, $16_1, 14);
     $13($0_1, 1051324, 5);
     break block8;
    }
    HEAP8[$0_1 + 352 | 0] = 5;
    HEAP8[$0_1 + 350 | 0] = 11;
    $12($0_1, 3, $9_1, $16_1, 20);
    $13($0_1, 1051359, 5);
    break block8;
   }
   $5_1 = HEAPU8[$6_1 + 90 | 0];
   block11 : {
    block9 : {
     if (!($18_1 >= Math_fround(295.5))) {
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
      if (($11_1 | 0) == 3) {
       break block10
      }
      if ($2_1) {
       break block10
      }
      if (!HEAPU8[$0_1 + 346 | 0]) {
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
     if ($5_1 >>> 0 > 26) {
      break block14
     }
     if (!(1 << $5_1 & 101681024)) {
      break block14
     }
     $11_1 = HEAPU16[$6_1 + 50 >> 1] <= ($25(HEAPU8[$6_1 + 91 | 0], $5_1) & 65535) >>> 0;
     $5_1 = HEAPU8[$6_1 + 90 | 0];
    }
    block16 : {
     block15 : {
      if ($5_1 >>> 0 > 26) {
       break block15
      }
      $21_1 = 1;
      if (!(1 << $5_1 & 101681024)) {
       break block15
      }
      if (!$11_1) {
       break block16
      }
     }
     $21_1 = ($5_1 | 0) == 23;
    }
    $8_1 = HEAPF32[$6_1 + 4 >> 2];
    $15_1 = HEAPF32[$6_1 + 12 >> 2];
    $10_1 = $17_1 & 1 ? 55 : 35;
    $12_1 = 1;
    block17 : {
     if ($5_1 >>> 0 > 21) {
      break block17
     }
     $12_1 = 1;
     if (!(1 << $5_1 & 2103296)) {
      break block17
     }
     $12_1 = HEAPU16[$6_1 + 64 >> 1] + 1 | 0;
    }
    $4_1 = Math_imul($12_1 & 65535, -11) + 111 | 0;
    $4_1 = (Math_imul(($4_1 | 0) < ($10_1 | 0) ? $10_1 : $4_1, $19_1) | 0) / 100 | 0;
    block18 : {
     if (!HEAPU8[$6_1 + 69 | 0]) {
      break block18
     }
     if (HEAPU8[$6_1 + 91 | 0] != 13) {
      break block18
     }
     $4_1 = (Math_imul($4_1, 82) | 0) / 100 | 0;
    }
    if ($11_1) {
     $4_1 = (Math_imul($4_1, 120) | 0) / 100 | 0
    }
    $5_1 = ($4_1 | 0) <= 6 ? 6 : $4_1;
    $10_1 = HEAP32[$6_1 + 16 >> 2] - $5_1 | 0;
    HEAP32[$6_1 + 16 >> 2] = ($10_1 | 0) > 0 ? $10_1 : 0;
    $4_1 = ($12_1 & 65535) >>> 0 > 1 ? $5_1 + HEAP32[$6_1 + 36 >> 2] | 0 : $5_1;
    HEAP16[$6_1 + 66 >> 1] = 60;
    HEAP16[$6_1 + 64 >> 1] = $12_1;
    HEAP32[$6_1 + 36 >> 2] = $4_1;
    HEAP8[$6_1 + 76 | 0] = 8;
    HEAP32[$6_1 + 40 >> 2] = $5_1;
    HEAP16[$6_1 + 58 >> 1] = 0;
    HEAPF32[$6_1 + 8 >> 2] = $13_1 * HEAPF32[$3_1 + 20 >> 2];
    block21 : {
     block23 : {
      block22 : {
       block20 : {
        block19 : {
         if (!HEAPU8[$3_1 + 38 | 0]) {
          if (!($8_1 >= Math_fround(295.5) & $15_1 >= Math_fround(0.0))) {
           break block19
          }
          if (($10_1 | 0) <= 0) {
           break block20
          }
          HEAP16[$6_1 + 92 >> 1] = 0;
          HEAP8[$6_1 + 70 | 0] = 0;
          HEAP16[$6_1 + 50 >> 1] = 0;
          HEAP16[$6_1 + 52 >> 1] = 0;
          HEAP8[$6_1 + 90 | 0] = 11;
          HEAP16[$6_1 + 72 >> 1] = 0;
          HEAP32[$6_1 + 32 >> 2] = HEAP32[$6_1 + 32 >> 2] + 1;
          HEAP16[$6_1 + 54 >> 1] = HEAPU16[$3_1 + 32 >> 1] + ($11_1 ? 5 : 0);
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
         if (($10_1 | 0) <= 0) {
          break block22
         }
         $8_1 = HEAPF32[$3_1 + 24 >> 2];
         break block23;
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
        if (($10_1 | 0) <= 0) {
         break block22
        }
        break block23;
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
    $4_1 = HEAP32[$7_1 + 24 >> 2] + ($17_1 & 1 ? 0 : $3_1 ? 13 : 8) | 0;
    $4_1 = ($4_1 | 0) > 0 ? $4_1 : 0;
    HEAP32[$7_1 + 24 >> 2] = ($4_1 | 0) >= 100 ? 100 : $4_1;
    $29($0_1, $1_1, $2_1, $5_1);
    HEAP8[$7_1 + 93 | 0] = 1;
    block24 : {
     if (($14_1 | 0) != -1) {
      break block24
     }
     $8_1 = HEAPF32[$6_1 >> 2];
     if (($13_1 > Math_fround(0.0) ? $8_1 >= Math_fround(1034.0) : $8_1 <= Math_fround(46.0)) ^ 1) {
      break block24
     }
     $2_1 = HEAPU8[$7_1 + 90 | 0];
     if (($2_1 | 0) == 10) {
      break block24
     }
     if (($2_1 | 0) == 25) {
      break block24
     }
     HEAPF32[$7_1 + 8 >> 2] = HEAPF32[$6_1 + 8 >> 2] * Math_fround(-.800000011920929);
    }
    if (!$1_1) {
     $1_1 = $12_1 & 65535;
     HEAP32[$0_1 + 328 >> 2] = HEAP32[$0_1 + 328 >> 2] + Math_imul($5_1, $1_1 >>> 0 >= 8 ? 8 : $1_1);
    }
    block26 : {
     block27 : {
      if (!(!HEAPU8[$0_1 + 342 | 0] & HEAPU8[$0_1 + 343 | 0] != 3)) {
       if (!($11_1 | $21_1)) {
        break block26
       }
       $1_1 = $11_1 ? 1 : 4;
       break block27;
      }
      HEAP8[$0_1 + 342 | 0] = 1;
      $1_1 = 6;
     }
     HEAP8[$7_1 + 78 | 0] = 54;
     HEAP8[$7_1 + 77 | 0] = $1_1;
    }
    $1_1 = $17_1 & 1;
    HEAP8[$0_1 + 352 | 0] = $1_1 ? 10 : $3_1 ? 7 : 2;
    HEAP8[$0_1 + 350 | 0] = ($1_1 ? 7 : $3_1 ? 8 : 5) + ($11_1 ? 3 : 0);
    block29 : {
     block28 : {
      if (!$11_1) {
       if ($1_1) {
        break block28
       }
       if (!$3_1) {
        $12($0_1, 0, $9_1, $16_1, 12);
        $1_1 = 1051329;
        break block29;
       }
       $12($0_1, 1, $9_1, $16_1, 16);
       $13($0_1, 1051023, 9);
       break block8;
      }
      $12($0_1, 6, $9_1, $16_1, 18);
      $13($0_1, $1_1 ? 1051338 : $3_1 ? 1051023 : 1051329, 9);
      $13($0_1, 1051347, 7);
      break block8;
     }
     $12($0_1, 5, $9_1, $16_1, 16);
     $1_1 = 1051338;
    }
    $13($0_1, $1_1, 9);
    break block8;
   }
   block30 : {
    if (!($17_1 & 1)) {
     $1_1 = 0;
     if (!HEAPU8[$3_1 + 39 | 0]) {
      break block30
     }
     $1_1 = ($19_1 | 0) / (($12_1 ? (HEAPU8[$7_1 + 91 | 0] == 1 ? 2 : 9) : 9) | 0) | 0;
     $1_1 = ($1_1 | 0) <= 3 ? 3 : $1_1;
     break block30;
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
   $1_1 = HEAPU8[$6_1 + 69 | 0];
   if ($1_1 >>> 0 <= 2) {
    $1_1 = HEAP32[$6_1 + 28 >> 2] + (HEAP32[($1_1 << 2) + 1051384 >> 2] << 4) | 0;
    $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
    HEAP32[$6_1 + 28 >> 2] = ($1_1 | 0) >= 1e3 ? 1e3 : $1_1;
   }
   $1_1 = HEAP32[$7_1 + 24 >> 2] + 4 | 0;
   $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
   HEAP32[$7_1 + 24 >> 2] = ($1_1 | 0) >= 100 ? 100 : $1_1;
   if ($12_1 >>> 0 <= 2) {
    $1_1 = HEAP32[$7_1 + 28 >> 2] + Math_imul(HEAP32[($12_1 << 2) + 1051384 >> 2], 10) | 0;
    $1_1 = ($1_1 | 0) > 0 ? $1_1 : 0;
    HEAP32[$7_1 + 28 >> 2] = ($1_1 | 0) >= 1e3 ? 1e3 : $1_1;
   }
   block31 : {
    if (($14_1 | 0) != -1) {
     break block31
    }
    if (($13_1 > Math_fround(0.0) ? $8_1 >= Math_fround(1034.0) : $8_1 <= Math_fround(46.0)) ^ 1) {
     break block31
    }
    $1_1 = HEAPU8[$7_1 + 90 | 0];
    if (($1_1 | 0) == 10) {
     break block31
    }
    if (($1_1 | 0) == 25) {
     break block31
    }
    HEAPF32[$7_1 + 8 >> 2] = $15_1 * Math_fround(-.800000011920929);
   }
   HEAP8[$0_1 + 352 | 0] = 2;
   HEAP8[$0_1 + 350 | 0] = HEAPU8[$3_1 + 39 | 0] ? 6 : 4;
   $12($0_1, 2, $9_1, $16_1, 12);
   $13($0_1, 1051354, 5);
  }
  return ($20_1 | 0) != 0;
 }
 
 function $38($0_1, $1_1, $2_1) {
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
   $124($3_1 + $5_1 | 0, $1_1, $2_1)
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
 
 function $39($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = Math_fround(0);
  $4_1 = global$0 - 32 | 0;
  global$0 = $4_1;
  $38($0_1, $1_1, $2_1);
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
  $98($0_1, 1052368, 1048576, $4_1 + 16 | 0);
  $1_1 = HEAP32[$0_1 + 8 >> 2];
  if (($1_1 | 0) == HEAP32[$0_1 >> 2]) {
   $6($0_1, $1_1, 1)
  }
  HEAP32[$0_1 + 8 >> 2] = $1_1 + 1;
  HEAP8[$1_1 + HEAP32[$0_1 + 4 >> 2] | 0] = 44;
  global$0 = $4_1 + 32 | 0;
 }
 
 function $40($0_1, $1_1, $2_1) {
  var $3_1 = 0;
  $3_1 = HEAP32[$0_1 + 8 >> 2];
  if (HEAP32[$0_1 >> 2] - $3_1 >>> 0 < $2_1 >>> 0) {
   $6($0_1, $3_1, $2_1);
   $3_1 = HEAP32[$0_1 + 8 >> 2];
  }
  if ($2_1) {
   $124(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1)
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
 }
 
 function $41($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0;
  $5_1 = global$0 - 16 | 0;
  global$0 = $5_1;
  HEAP32[$5_1 >> 2] = $3_1;
  HEAP32[$5_1 + 4 >> 2] = $4_1;
  $38($0_1, $1_1, $2_1);
  HEAP32[$5_1 + 12 >> 2] = 4;
  HEAP32[$5_1 + 8 >> 2] = $5_1;
  $98($0_1, 1052368, 1049069, $5_1 + 8 | 0);
  $1_1 = HEAP32[$0_1 + 8 >> 2];
  if (($1_1 | 0) == HEAP32[$0_1 >> 2]) {
   $6($0_1, $1_1, 1)
  }
  HEAP32[$0_1 + 8 >> 2] = $1_1 + 1;
  HEAP8[$1_1 + HEAP32[$0_1 + 4 >> 2] | 0] = 44;
  global$0 = $5_1 + 16 | 0;
 }
 
 function $42($0_1, $1_1, $2_1, $3_1, $4_1) {
  $38($0_1, $1_1, $2_1);
  $43($0_1, $3_1, $4_1);
  $1_1 = HEAP32[$0_1 + 8 >> 2];
  if (($1_1 | 0) == HEAP32[$0_1 >> 2]) {
   $6($0_1, $1_1, 1)
  }
  HEAP32[$0_1 + 8 >> 2] = $1_1 + 1;
  HEAP8[$1_1 + HEAP32[$0_1 + 4 >> 2] | 0] = 44;
 }
 
 function $43($0_1, $1_1, $2_1) {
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
 
 function $44($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0;
  block : {
   if (($1_1 & 255) >>> 0 > 12) {
    $1_1 = 9;
    $3_1 = 10;
    $2_1 = 3;
    break block;
   }
   $2_1 = $1_1 << 1 & 510;
   $1_1 = HEAPU16[$2_1 + 1053988 >> 1];
   $3_1 = HEAPU16[$2_1 + 1053962 >> 1];
   $2_1 = HEAPU16[$2_1 + 1053936 >> 1];
  }
  HEAP16[$0_1 + 4 >> 1] = $1_1;
  HEAP16[$0_1 + 2 >> 1] = $3_1;
  HEAP16[$0_1 >> 1] = $2_1;
 }
 
 function $45($0_1, $1_1) {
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
 
 function $46($0_1, $1_1, $2_1) {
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
   $124(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1);
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
  return 0;
 }
 
 function $47($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  if (HEAPU8[1058364] != 1) {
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
      $3_1 = $62(4096, 1);
      if (!$3_1) {
       break block2
      }
      $5_1 = 4;
      $1_1 = 0;
     }
     block5 : {
      switch (HEAPU8[1058364] - 1 | 0) {
      case 1:
       $96(1050156, 125, 1050220);
       wasm2js_trap();
      case 0:
       HEAP8[1058364] = 2;
       $2_1 = HEAP32[264587];
       if ($2_1) {
        $0_1 = HEAP32[264586];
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
       $4(1058340, 4, 356);
       $4(1058352, 1, 1);
       break;
      default:
       break block5;
      };
     }
     HEAP8[1058364] = 1;
     HEAP32[264590] = $6_1;
     HEAP32[264589] = $3_1;
     HEAP32[264588] = $4_1;
     HEAP32[264587] = $7_1;
     HEAP32[264586] = $5_1;
     HEAP32[264585] = $8_1;
     HEAP32[264584] = $1_1;
     break block6;
    }
    $85(1, 4096);
    wasm2js_trap();
   }
  }
  return 1058336;
 }
 
 function $48($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $98($0_1, 1052368, $1_1, $2_1) | 0;
 }
 
 function $49($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0;
  $10_1 = global$0 - 368 | 0;
  global$0 = $10_1;
  $2_1 = $10_1 + 12 | 0;
  $5_1 = HEAPU8[((($0_1 >>> 8 & 255) >>> 0) % 15 | 0) + 1051505 | 0];
  $9_1 = HEAPU8[((($0_1 >>> 16 & 255) >>> 0) % 15 | 0) + 1051505 | 0];
  $3_1 = $0_1 >>> 24 | 0;
  $6_1 = $3_1 >>> 0 >= 3 ? 3 : $3_1;
  $7_1 = $1_1 >>> 8 | 0;
  $17_1 = $1_1 >>> 16 | 0;
  $3_1 = global$0 - 112 | 0;
  global$0 = $3_1;
  $4_1 = $3_1 + 56 | 0;
  $8_1 = HEAPU8[((($0_1 & 255) >>> 0) % 15 | 0) + 1051505 | 0];
  $9($4_1, $8_1);
  $12_1 = HEAP32[$3_1 + 56 >> 2];
  $9($4_1, $5_1);
  $13_1 = HEAP32[$3_1 + 56 >> 2];
  block3 : {
   block2 : {
    block1 : {
     block : {
      $14_1 = $62(320, 4);
      if ($14_1) {
       $15_1 = $62(288, 4);
       if (!$15_1) {
        break block
       }
       $0_1 = 1;
       $11_1 = ($6_1 & 255) == 3;
       if (!$11_1) {
        $16_1 = 7;
        $0_1 = $62(7, 1);
        if (!$0_1) {
         break block1
        }
        $4_1 = HEAPU8[1050984] | HEAPU8[1050985] << 8 | (HEAPU8[1050986] << 16 | HEAPU8[1050987] << 24);
        HEAP8[$0_1 + 3 | 0] = $4_1;
        HEAP8[$0_1 + 4 | 0] = $4_1 >>> 8;
        HEAP8[$0_1 + 5 | 0] = $4_1 >>> 16;
        HEAP8[$0_1 + 6 | 0] = $4_1 >>> 24;
        $4_1 = HEAPU8[1050981] | HEAPU8[1050982] << 8 | (HEAPU8[1050983] << 16 | HEAPU8[1050984] << 24);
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
       $4_1 = $62(128, 4);
       if (!$4_1) {
        break block2
       }
       $1_1 = $1_1 & 255;
       $1_1 = $1_1 >>> 0 >= 2 ? 2 : $1_1;
       $7_1 = $7_1 & 255;
       $7_1 = ($1_1 << 1) + (($7_1 >>> 0 >= 16 ? 16 : $7_1) >>> 1 | 0) | 0;
       HEAP8[$2_1 + 347 | 0] = $7_1 >>> 0 >= 8 ? 8 : $7_1;
       HEAP8[$2_1 + 346 | 0] = $1_1;
       HEAP8[$2_1 + 345 | 0] = $9_1;
       HEAP8[$2_1 + 343 | 0] = $6_1;
       HEAP8[$2_1 + 348 | 0] = 0;
       HEAP8[$2_1 + 338 | 0] = 0;
       HEAP8[$2_1 + 341 | 0] = 0;
       HEAP32[$2_1 + 140 >> 2] = $12_1;
       HEAP32[$2_1 + 136 >> 2] = $12_1;
       HEAP32[$2_1 + 128 >> 2] = 0;
       HEAP32[$2_1 + 132 >> 2] = 0;
       HEAP32[$2_1 + 120 >> 2] = 1137836032;
       HEAP32[$2_1 + 124 >> 2] = 1133772800;
       $125($2_1 + 144 | 0, 0, 44);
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
       HEAP8[$2_1 + 211 | 0] = $8_1;
       HEAP16[$2_1 + 216 >> 1] = 0;
       HEAP32[$2_1 + 240 >> 2] = $13_1;
       HEAP32[$2_1 + 236 >> 2] = $13_1;
       HEAP32[$2_1 + 228 >> 2] = 0;
       HEAP32[$2_1 + 232 >> 2] = 0;
       HEAP32[$2_1 + 220 >> 2] = 1143275520;
       HEAP32[$2_1 + 224 >> 2] = 1133772800;
       $125($2_1 + 244 | 0, 0, 44);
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
       HEAP8[$2_1 + 311 | 0] = $5_1;
       HEAP16[$2_1 + 316 >> 1] = 0;
       HEAP8[$2_1 + 344 | 0] = $11_1;
       HEAP32[$2_1 + 20 >> 2] = 0;
       HEAP32[$2_1 + 16 >> 2] = $15_1;
       HEAP32[$2_1 + 8 >> 2] = 0;
       HEAP32[$2_1 + 12 >> 2] = 24;
       HEAP32[$2_1 + 4 >> 2] = $14_1;
       HEAP32[$2_1 >> 2] = 8;
       HEAP8[$2_1 + 349 | 0] = 1;
       HEAP16[$2_1 + 336 >> 1] = $11_1 ? 0 : 112;
       HEAP8[$2_1 + 342 | 0] = 0;
       HEAP32[$2_1 + 320 >> 2] = 5940;
       HEAP32[$2_1 + 324 >> 2] = 0;
       HEAP16[$2_1 + 350 >> 1] = 0;
       HEAP16[$2_1 + 352 >> 1] = 0;
       HEAP8[$2_1 + 354 | 0] = 0;
       HEAP8[$2_1 + 355 | 0] = 255;
       HEAP32[$2_1 + 32 >> 2] = $16_1;
       HEAP32[$2_1 + 28 >> 2] = $0_1;
       HEAP32[$2_1 + 24 >> 2] = $16_1;
       HEAP32[$2_1 + 328 >> 2] = 0;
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
       $0_1 = Math_imul($17_1, -1640531535) ^ (($5_1 << 4 & 240 | ($8_1 & 143) << 8 | -1046122495) ^ $9_1);
       HEAP32[$2_1 + 332 >> 2] = $0_1 >>> 0 <= 1 ? 1 : $0_1;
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
        HEAP32[$2_1 + 144 >> 2] = 100;
        HEAP32[$2_1 + 148 >> 2] = 1e3;
       }
       global$0 = $3_1 + 112 | 0;
       break block3;
      }
      $85(4, 320);
      wasm2js_trap();
     }
     $85(4, 288);
     wasm2js_trap();
    }
    $85(1, 7);
    wasm2js_trap();
   }
   $85(4, 128);
   wasm2js_trap();
  }
  $5_1 = 0;
  $0_1 = 0;
  block6 : {
   $3_1 = FUNCTION_TABLE[HEAP32[262604]](0) | 0;
   if ($3_1) {
    if (!HEAP32[$3_1 >> 2]) {
     HEAP32[$3_1 >> 2] = -1;
     $4_1 = $3_1 + 4 | 0;
     $6_1 = HEAP32[$3_1 + 12 >> 2];
     $9_1 = Math_imul($6_1, 356);
     $1_1 = HEAP32[$3_1 + 8 >> 2];
     block5 : {
      block4 : {
       while (1) {
        if (($5_1 | 0) == ($9_1 | 0)) {
         break block4
        }
        $8_1 = $1_1 + $5_1 | 0;
        $5_1 = $5_1 + 356 | 0;
        $0_1 = $0_1 + 1 | 0;
        if (HEAP32[$8_1 >> 2] != -1) {
         continue
        }
        break;
       };
       $124(($1_1 + $5_1 | 0) - 356 | 0, $2_1, 356);
       break block5;
      }
      $5_1 = HEAP32[$4_1 >> 2];
      if (($5_1 | 0) == ($6_1 | 0)) {
       $0_1 = global$0 - 16 | 0;
       global$0 = $0_1;
       $7($0_1 + 8 | 0, $4_1, $5_1, 1, 4, 356);
       $1_1 = HEAP32[$0_1 + 8 >> 2];
       if (($1_1 | 0) != -1) {
        $85($1_1, HEAP32[$0_1 + 12 >> 2]);
        wasm2js_trap();
       }
       global$0 = $0_1 + 16 | 0;
       $1_1 = HEAP32[$3_1 + 8 >> 2];
      }
      $124(Math_imul($6_1, 356) + $1_1 | 0, $2_1, 356);
      $0_1 = $6_1 + 1 | 0;
      HEAP32[$3_1 + 12 >> 2] = $0_1;
     }
     HEAP32[$3_1 >> 2] = HEAP32[$3_1 >> 2] + 1;
     break block6;
    }
    $109(1050336);
    wasm2js_trap();
   }
   $0($2_1);
   $69();
   wasm2js_trap();
  }
  global$0 = $10_1 + 368 | 0;
  return $0_1 | 0;
 }
 
 function $50($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 + 12 >> 2] = $0_1;
  if ($0_1) {
   block : {
    $1_1 = $2_1 + 12 | 0;
    $0_1 = FUNCTION_TABLE[HEAP32[262604]](0) | 0;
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
     $109(1050240);
     wasm2js_trap();
    }
    $69();
    wasm2js_trap();
   }
  }
  global$0 = $2_1 + 16 | 0;
 }
 
 function $51() {
  var $0_1 = 0;
  block : {
   $0_1 = FUNCTION_TABLE[HEAP32[262604]](0) | 0;
   if ($0_1) {
    if (HEAPU32[$0_1 >> 2] < 2147483647) {
     break block
    }
    $111(1050256);
    wasm2js_trap();
   }
   $69();
   wasm2js_trap();
  }
  return HEAP32[$0_1 + 20 >> 2];
 }
 
 function $52($0_1) {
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
    $4_1 = FUNCTION_TABLE[HEAP32[262604]](0) | 0;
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
     $109(1050272);
     wasm2js_trap();
    }
    $69();
    wasm2js_trap();
   }
  }
  global$0 = $6_1 + 16 | 0;
 }
 
 function $53($0_1, $1_1) {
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
    $0_1 = FUNCTION_TABLE[HEAP32[262604]](0) | 0;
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
     $109(1050304);
     wasm2js_trap();
    }
    $69();
    wasm2js_trap();
   }
  }
  global$0 = $3_1 + 16 | 0;
 }
 
 function $54($0_1, $1_1) {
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
    $3_1 = FUNCTION_TABLE[HEAP32[262604]](0) | 0;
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
      $109(1050352);
      wasm2js_trap();
     }
     HEAP32[$2_1 + 8 >> 2] = 1;
     HEAP32[$2_1 + 12 >> 2] = $5_1;
     HEAP32[$2_1 + 24 >> 2] = $2_1 + 12;
     HEAP32[$2_1 + 28 >> 2] = 2;
     HEAP32[$2_1 + 16 >> 2] = $2_1 + 8;
     HEAP32[$2_1 + 20 >> 2] = 2;
     $96(1048797, $2_1 + 16 | 0, 1050368);
     wasm2js_trap();
    }
    $69();
    wasm2js_trap();
   }
  }
  global$0 = $4_1 + 16 | 0;
 }
 
 function $55($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 >> 2] = $0_1;
  block : {
   if (!$0_1) {
    $0_1 = $3(1050236, 2);
    break block;
   }
   $4_1 = $2_1 + 4 | 0;
   $3_1 = global$0 - 16 | 0;
   global$0 = $3_1;
   block4 : {
    $0_1 = FUNCTION_TABLE[HEAP32[262604]](0) | 0;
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
        $1_1 = $62(2, 1);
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
      $111(1050288);
      wasm2js_trap();
     }
     $85(1, 2);
     wasm2js_trap();
    }
    $69();
    wasm2js_trap();
   }
   $0_1 = $3(HEAP32[$2_1 + 8 >> 2], HEAP32[$2_1 + 12 >> 2]);
   $4($4_1, 1, 1);
  }
  global$0 = $2_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $56($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = Math_fround(0), $10_1 = 0, $11_1 = 0, $12_1 = 0.0, $13_1 = 0.0, $14_1 = 0, $15_1 = 0.0, $16_1 = 0, $17_1 = 0, $18_1 = Math_fround(0), $19_1 = 0, $20_1 = 0, $21_1 = 0, $22_1 = 0, $23_1 = Math_fround(0), $24_1 = 0, $25_1 = 0, $26_1 = 0, $27_1 = 0, $28_1 = 0, $29_1 = 0, $30_1 = 0, $31_1 = Math_fround(0), $32_1 = 0, $33_1 = 0, $34_1 = Math_fround(0), $35_1 = 0.0, $36_1 = 0, $37_1 = 0, $38_1 = 0, $39_1 = 0, $40_1 = 0, $41_1 = 0, $42_1 = 0, $43_1 = 0, $44_1 = 0, $45_1 = 0, $46_1 = 0, $47_1 = 0, $48_1 = 0, $49_1 = 0, $50_1 = 0, $51_1 = 0, $52_1 = 0, $53_1 = 0, $54_1 = 0, $55_1 = 0, $56_1 = 0, $57_1 = 0, $58_1 = 0, $59_1 = 0, $60_1 = Math_fround(0), $61_1 = Math_fround(0), $62_1 = 0, $63_1 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $38_1 = global$0 - 48 | 0;
  global$0 = $38_1;
  HEAP32[$38_1 + 8 >> 2] = $1_1;
  HEAP32[$38_1 + 4 >> 2] = $0_1;
  HEAP32[$38_1 + 12 >> 2] = $2_1;
  block : {
   if (!$0_1) {
    $0_1 = $3(1050236, 2);
    break block;
   }
   HEAP32[$38_1 + 40 >> 2] = $38_1 + 12;
   HEAP32[$38_1 + 36 >> 2] = $38_1 + 8;
   HEAP32[$38_1 + 32 >> 2] = $38_1 + 47;
   HEAP32[$38_1 + 28 >> 2] = $38_1 + 4;
   $62_1 = $38_1 + 16 | 0;
   $1_1 = $38_1 + 28 | 0;
   $50_1 = global$0 - 16 | 0;
   global$0 = $50_1;
   block250 : {
    block1 : {
     $46_1 = FUNCTION_TABLE[HEAP32[262604]](0) | 0;
     if (!$46_1) {
      break block1
     }
     block3 : {
      if (!HEAP32[$46_1 >> 2]) {
       HEAP32[$46_1 >> 2] = -1;
       block4 : {
        block2 : {
         $0_1 = HEAP32[HEAP32[$1_1 >> 2] >> 2] - 1 | 0;
         if ($0_1 >>> 0 < HEAPU32[$46_1 + 12 >> 2]) {
          $4_1 = HEAP32[$46_1 + 8 >> 2] + Math_imul($0_1, 356) | 0;
          if (HEAP32[$4_1 >> 2] != -1) {
           break block2
          }
         }
         $0_1 = 2;
         $1_1 = $62(2, 1);
         if (!$1_1) {
          break block3
         }
         HEAP8[$1_1 | 0] = 123;
         HEAP8[$1_1 + 1 | 0] = 125;
         HEAP32[$46_1 >> 2] = HEAP32[$46_1 >> 2] + 1;
         HEAP32[$50_1 + 12 >> 2] = 2;
         HEAP32[$50_1 + 8 >> 2] = $1_1;
         break block4;
        }
        $21_1 = HEAP32[HEAP32[$1_1 + 8 >> 2] >> 2];
        $22_1 = ($21_1 | 0) != -1;
        $8_1 = HEAP32[HEAP32[$1_1 + 12 >> 2] >> 2];
        $7_1 = ($8_1 | 0) != -1;
        $3_1 = global$0 - 480 | 0;
        global$0 = $3_1;
        HEAP32[$4_1 + 44 >> 2] = 0;
        HEAP32[$4_1 + 324 >> 2] = HEAP32[$4_1 + 324 >> 2] + 1;
        $0_1 = HEAPU8[$4_1 + 352 | 0];
        HEAP8[$4_1 + 352 | 0] = $0_1 - (($0_1 | 0) != 0);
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
        $16_1 = $4_1 + 12 | 0;
        $2_1 = HEAP32[$16_1 + 8 >> 2];
        if ($2_1) {
         block5 : {
          $5_1 = HEAP32[$16_1 + 4 >> 2];
          $1_1 = $5_1 + 21 | 0;
          while (1) {
           if (!HEAPU8[$1_1 - 12 | 0]) {
            if ($2_1 >>> 0 > $0_1 + 1 >>> 0) {
             $10_1 = $2_1 + ($0_1 ^ -1) | 0;
             while (1) {
              if (HEAPU8[$1_1 | 0]) {
               $14_1 = $5_1 + Math_imul($0_1, 12) | 0;
               $17_1 = $1_1 - 9 | 0;
               HEAP32[$14_1 + 8 >> 2] = HEAP32[$17_1 + 8 >> 2];
               $2_1 = HEAP32[$17_1 + 4 >> 2];
               HEAP32[$14_1 >> 2] = HEAP32[$17_1 >> 2];
               HEAP32[$14_1 + 4 >> 2] = $2_1;
               $0_1 = $0_1 + 1 | 0;
              }
              $1_1 = $1_1 + 12 | 0;
              $10_1 = $10_1 - 1 | 0;
              if ($10_1) {
               continue
              }
              break;
             };
            }
            HEAP32[$16_1 + 8 >> 2] = $0_1;
            break block5;
           }
           $1_1 = $1_1 + 12 | 0;
           $0_1 = $0_1 + 1 | 0;
           if (($2_1 | 0) != ($0_1 | 0)) {
            continue
           }
           break;
          };
         }
        }
        $2_1 = $3_1 + 8 | 0;
        $17_1 = $3_1 + 16 | 4;
        $0_1 = 198;
        while (1) {
         $1_1 = $0_1 + $4_1 | 0;
         $5_1 = HEAPU8[$1_1 | 0];
         HEAP8[$1_1 | 0] = $5_1 - (($5_1 | 0) != 0);
         $0_1 = $0_1 + 100 | 0;
         if (($0_1 | 0) != 398) {
          continue
         }
         break;
        };
        HEAP32[$3_1 + 12 >> 2] = $8_1;
        HEAP32[$3_1 + 8 >> 2] = $7_1;
        HEAP32[$3_1 + 4 >> 2] = $21_1;
        HEAP32[$3_1 >> 2] = $22_1;
        $5_1 = 0;
        $0_1 = $3_1;
        $14_1 = 1;
        while (1) {
         if (HEAP32[$0_1 >> 2] == 1) {
          $10($4_1, $5_1, HEAP32[$0_1 + 4 >> 2])
         }
         $5_1 = 1;
         $1_1 = $14_1 & 1;
         $14_1 = 0;
         $0_1 = $2_1;
         if ($1_1) {
          continue
         }
         break;
        };
        block249 : {
         block248 : {
          block10 : {
           block11 : {
            block14 : {
             block8 : {
              block6 : {
               $0_1 = HEAPU8[$4_1 + 353 | 0];
               if (!$0_1) {
                block12 : {
                 block7 : {
                  block9 : {
                   $0_1 = HEAPU8[$4_1 + 350 | 0];
                   if (!$0_1) {
                    $39_1 = $4_1 + 120 | 0;
                    switch (HEAPU8[$4_1 + 344 | 0] - 1 | 0) {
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
                   HEAP8[$4_1 + 350 | 0] = $0_1 - 1;
                   break block10;
                  }
                  $0_1 = HEAPU16[$4_1 + 336 >> 1];
                  $1_1 = HEAPU8[$4_1 + 349 | 0];
                  if (($1_1 | 0) != 1) {
                   break block11
                  }
                  if (($0_1 & 65535) == ((($1_1 | 0) == 1 ? 111 : 95) | 0)) {
                   break block12
                  }
                  break block11;
                 }
                 $0_1 = HEAPU8[$4_1 + 351 | 0];
                 block13 : {
                  if ($0_1) {
                   $0_1 = $0_1 - 1 | 0;
                   HEAP8[$4_1 + 351 | 0] = $0_1;
                   if ((($0_1 & 255) >>> 0) % 3 | 0) {
                    break block13
                   }
                  }
                  $35($4_1, 0);
                  $35($4_1, 1);
                  $31($4_1);
                 }
                 if (HEAPU16[$4_1 + 336 >> 1] != 62) {
                  break block14
                 }
                 $20_1 = 1;
                 while (1) {
                  $1_1 = Math_imul($14_1, 100) + $39_1 | 0;
                  block15 : {
                   if (HEAP32[$1_1 + 16 >> 2] <= 0) {
                    break block15
                   }
                   if (HEAPU8[$1_1 + 90 | 0] == 14) {
                    break block15
                   }
                   $0_1 = HEAPU8[$4_1 + 310 | 0] != 14;
                   if (((HEAPU8[$4_1 + 210 | 0] == 14 ? ($0_1 ? 1 : -1) : $0_1 ? -1 : 0) & 255) != ($14_1 & 255)) {
                    break block15
                   }
                   HEAP16[$1_1 + 92 >> 1] = 0;
                   HEAP8[$1_1 + 70 | 0] = 0;
                   HEAP16[$1_1 + 50 >> 1] = 0;
                   HEAP16[$1_1 + 52 >> 1] = 0;
                   HEAP8[$1_1 + 90 | 0] = 13;
                   HEAP8[$1_1 + 73 | 0] = 0;
                   HEAP32[$1_1 + 32 >> 2] = HEAP32[$1_1 + 32 >> 2] + 1;
                  }
                  $14_1 = 1;
                  $0_1 = $20_1 & 1;
                  $20_1 = 0;
                  if ($0_1) {
                   continue
                  }
                  break;
                 };
                 break block14;
                }
                $13($4_1, 1050840, 10);
                $0_1 = HEAPU16[$4_1 + 336 >> 1];
                break block11;
               }
               HEAP8[$4_1 + 353 | 0] = $0_1 - 1;
               break block10;
              }
              HEAP32[$3_1 + 16 >> 2] = 0;
              HEAP32[$3_1 + 20 >> 2] = 0;
              $63_1 = $4_1 + 48 | 0;
              $51_1 = $3_1 + 457 | 0;
              $52_1 = $3_1 + 473 | 0;
              $53_1 = $3_1 + 303 | 0;
              $54_1 = $3_1 + 199 | 0;
              $1_1 = $3_1 + 224 | 0;
              $20_1 = $3_1 + 16 | 0;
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
                   block42 : {
                    block40 : {
                     block45 : {
                      block62 : {
                       block53 : {
                        block52 : {
                         block61 : {
                          block22 : {
                           block20 : {
                            block17 : {
                             $0_1 = HEAPU8[$4_1 + 343 | 0];
                             if (($0_1 | 0) == 3) {
                              $7_1 = HEAPU8[$4_1 + 348 | 0];
                              if (($7_1 | 0) != 4) {
                               break block17
                              }
                             }
                             block18 : {
                              if (HEAPU8[$4_1 + 338 | 0] == 1) {
                               HEAP8[$3_1 + 224 | 0] = HEAPU8[$4_1 + 339 | 0];
                               HEAP8[$3_1 + 120 | 0] = HEAPU8[$4_1 + 340 | 0];
                               $28_1 = HEAPU8[$1_1 | 0];
                               break block18;
                              }
                              $10_1 = 0;
                              block19 : {
                               if ($0_1) {
                                break block19
                               }
                               if (HEAP8[$4_1 + 341 | 0] & 1) {
                                break block19
                               }
                               $0_1 = HEAPU8[(Math_imul($14_1, 100) + $4_1 | 0) + 211 | 0] - 5 & 255;
                               if ($0_1 >>> 0 > 9) {
                                break block19
                               }
                               $10_1 = HEAP32[($0_1 << 2) + 1052416 >> 2];
                              }
                              $0_1 = HEAPU8[$4_1 + 347 | 0] + $10_1 | 0;
                              $28_1 = $0_1 >>> 0 >= 8 ? 8 : $0_1;
                             }
                             $36_1 = $14_1 ^ 1;
                             HEAP32[$3_1 + 116 >> 2] = $36_1;
                             $19_1 = Math_imul($14_1, 100) + $39_1 | 0;
                             $37_1 = HEAP32[$19_1 + 44 >> 2];
                             $25_1 = HEAPU8[$19_1 + 97 | 0];
                             $29_1 = HEAP32[$19_1 + 36 >> 2];
                             $30_1 = HEAP32[$19_1 + 40 >> 2];
                             $26_1 = HEAP32[$19_1 + 64 >> 2];
                             $58_1 = HEAPU16[$19_1 + 62 >> 1];
                             $33_1 = HEAPU16[$19_1 + 54 >> 1] | HEAPU16[$19_1 + 56 >> 1] << 16;
                             $47_1 = HEAPU16[$19_1 + 58 >> 1] | HEAPU16[$19_1 + 60 >> 1] << 16;
                             $55_1 = HEAPU8[$19_1 + 95 | 0] | HEAPU8[$19_1 + 96 | 0] << 8;
                             $44_1 = HEAPU8[$19_1 + 75 | 0] | HEAPU8[$19_1 + 76 | 0] << 8 | (HEAPU8[$19_1 + 77 | 0] << 16 | HEAPU8[$19_1 + 78 | 0] << 24);
                             $0_1 = HEAPU8[$19_1 + 71 | 0] | HEAPU8[$19_1 + 72 | 0] << 8 | (HEAPU8[$19_1 + 73 | 0] << 16 | HEAPU8[$19_1 + 74 | 0] << 24);
                             $59_1 = HEAPU8[$19_1 + 94 | 0];
                             $32_1 = HEAPU8[$19_1 + 93 | 0];
                             $48_1 = HEAPU8[$19_1 + 92 | 0];
                             $16_1 = HEAPU8[$19_1 + 70 | 0];
                             $42_1 = HEAP32[$19_1 + 32 >> 2];
                             $56_1 = HEAPU16[$19_1 + 50 >> 1] | HEAPU16[$19_1 + 52 >> 1] << 16;
                             $21_1 = HEAPU16[$19_1 + 48 >> 1];
                             $24_1 = HEAPU8[$19_1 + 90 | 0];
                             $22_1 = HEAP32[$19_1 + 16 >> 2];
                             $10_1 = HEAP32[$19_1 + 20 >> 2];
                             $8_1 = HEAP32[$19_1 + 24 >> 2];
                             $7_1 = HEAP32[$19_1 + 28 >> 2];
                             $1_1 = HEAPU16[$19_1 + 68 >> 1];
                             $18_1 = HEAPF32[$19_1 >> 2];
                             $60_1 = HEAPF32[$19_1 + 4 >> 2];
                             $9_1 = HEAPF32[$19_1 + 8 >> 2];
                             $34_1 = HEAPF32[$19_1 + 12 >> 2];
                             $6_1 = HEAPU8[$19_1 + 91 | 0];
                             $27_1 = HEAPU8[$19_1 + 82 | 0] | HEAPU8[$19_1 + 83 | 0] << 8 | (HEAPU8[$19_1 + 84 | 0] << 16 | HEAPU8[$19_1 + 85 | 0] << 24);
                             HEAP8[$54_1 + 3 | 0] = $27_1;
                             HEAP8[$54_1 + 4 | 0] = $27_1 >>> 8;
                             HEAP8[$54_1 + 5 | 0] = $27_1 >>> 16;
                             HEAP8[$54_1 + 6 | 0] = $27_1 >>> 24;
                             $27_1 = HEAPU8[$19_1 + 79 | 0] | HEAPU8[$19_1 + 80 | 0] << 8 | (HEAPU8[$19_1 + 81 | 0] << 16 | HEAPU8[$19_1 + 82 | 0] << 24);
                             HEAP8[$54_1 | 0] = $27_1;
                             HEAP8[$54_1 + 1 | 0] = $27_1 >>> 8;
                             HEAP8[$54_1 + 2 | 0] = $27_1 >>> 16;
                             HEAP8[$54_1 + 3 | 0] = $27_1 >>> 24;
                             HEAP8[$3_1 + 211 | 0] = $6_1;
                             HEAPF32[$3_1 + 132 >> 2] = $34_1;
                             HEAPF32[$3_1 + 128 >> 2] = $9_1;
                             HEAPF32[$3_1 + 124 >> 2] = $60_1;
                             HEAPF32[$3_1 + 120 >> 2] = $18_1;
                             HEAP16[$3_1 + 188 >> 1] = $1_1;
                             HEAP32[$3_1 + 144 >> 2] = $8_1;
                             HEAP32[$3_1 + 148 >> 2] = $7_1;
                             HEAP32[$3_1 + 136 >> 2] = $22_1;
                             HEAP32[$3_1 + 140 >> 2] = $10_1;
                             HEAP8[$3_1 + 210 | 0] = $24_1;
                             HEAP16[$3_1 + 168 >> 1] = $21_1;
                             HEAP16[$3_1 + 170 >> 1] = $56_1;
                             HEAP16[$3_1 + 172 >> 1] = $56_1 >>> 16;
                             HEAP32[$3_1 + 152 >> 2] = $42_1;
                             HEAP8[$3_1 + 190 | 0] = $16_1;
                             HEAP8[$3_1 + 212 | 0] = $48_1;
                             HEAP8[$3_1 + 213 | 0] = $32_1;
                             $1_1 = HEAPU16[$19_1 + 86 >> 1] | HEAPU16[$19_1 + 88 >> 1] << 16;
                             HEAP8[$3_1 + 214 | 0] = $59_1;
                             HEAP8[$3_1 + 191 | 0] = $0_1;
                             HEAP8[$3_1 + 192 | 0] = $0_1 >>> 8;
                             HEAP8[$3_1 + 193 | 0] = $0_1 >>> 16;
                             HEAP8[$3_1 + 194 | 0] = $0_1 >>> 24;
                             HEAP8[$3_1 + 195 | 0] = $44_1;
                             HEAP8[$3_1 + 196 | 0] = $44_1 >>> 8;
                             HEAP8[$3_1 + 197 | 0] = $44_1 >>> 16;
                             HEAP8[$3_1 + 198 | 0] = $44_1 >>> 24;
                             HEAP8[$3_1 + 215 | 0] = $55_1;
                             HEAP8[$3_1 + 216 | 0] = $55_1 >>> 8;
                             HEAP16[$3_1 + 174 >> 1] = $33_1;
                             HEAP16[$3_1 + 176 >> 1] = $33_1 >>> 16;
                             HEAP16[$3_1 + 178 >> 1] = $47_1;
                             HEAP16[$3_1 + 180 >> 1] = $47_1 >>> 16;
                             HEAP16[$3_1 + 182 >> 1] = $58_1;
                             HEAP32[$3_1 + 184 >> 2] = $26_1;
                             HEAP32[$3_1 + 156 >> 2] = $29_1;
                             HEAP32[$3_1 + 160 >> 2] = $30_1;
                             HEAP8[$3_1 + 217 | 0] = $25_1;
                             HEAP32[$3_1 + 164 >> 2] = $37_1;
                             HEAP16[$3_1 + 206 >> 1] = $1_1;
                             HEAP16[$3_1 + 208 >> 1] = $1_1 >>> 16;
                             $11_1 = Math_imul($36_1, 100) + $39_1 | 0;
                             $37_1 = HEAP32[$11_1 + 40 >> 2];
                             $25_1 = HEAP32[$11_1 + 44 >> 2];
                             $40_1 = HEAPU8[$11_1 + 75 | 0] | HEAPU8[$11_1 + 76 | 0] << 8 | (HEAPU8[$11_1 + 77 | 0] << 16 | HEAPU8[$11_1 + 78 | 0] << 24);
                             $29_1 = HEAPU16[$11_1 + 66 >> 1];
                             $30_1 = HEAP32[$11_1 + 36 >> 2];
                             $19_1 = HEAPU16[$11_1 + 58 >> 1] | HEAPU16[$11_1 + 60 >> 1] << 16;
                             $44_1 = HEAPU16[$11_1 + 62 >> 1] | HEAPU16[$11_1 + 64 >> 1] << 16;
                             $26_1 = HEAPU16[$11_1 + 56 >> 1];
                             $27_1 = HEAPU8[$11_1 + 73 | 0] | HEAPU8[$11_1 + 74 | 0] << 8;
                             $32_1 = HEAPU8[$11_1 + 72 | 0];
                             $33_1 = HEAPU16[$11_1 + 94 >> 1] | HEAPU16[$11_1 + 96 >> 1] << 16;
                             $47_1 = HEAPU16[$11_1 + 54 >> 1];
                             $57_1 = HEAP32[$11_1 + 32 >> 2];
                             $16_1 = HEAPU16[$11_1 + 70 >> 1];
                             $21_1 = HEAPU8[$11_1 + 92 | 0];
                             $55_1 = HEAPU8[$11_1 + 93 | 0];
                             $56_1 = HEAPU16[$11_1 + 52 >> 1];
                             $49_1 = HEAPU16[$11_1 + 50 >> 1];
                             $22_1 = HEAPU16[$11_1 + 48 >> 1];
                             $43_1 = HEAPU8[$11_1 + 90 | 0];
                             $10_1 = HEAP32[$11_1 + 20 >> 2];
                             $8_1 = HEAP32[$11_1 + 16 >> 2];
                             $7_1 = HEAP32[$11_1 + 28 >> 2];
                             $1_1 = HEAP32[$11_1 + 24 >> 2];
                             $36_1 = HEAPU8[$11_1 + 69 | 0];
                             $23_1 = HEAPF32[$11_1 >> 2];
                             $31_1 = HEAPF32[$11_1 + 4 >> 2];
                             $9_1 = HEAPF32[$11_1 + 8 >> 2];
                             $61_1 = HEAPF32[$11_1 + 12 >> 2];
                             $0_1 = HEAPU8[$11_1 + 68 | 0];
                             $45_1 = HEAPU8[$11_1 + 91 | 0];
                             $41_1 = HEAPU8[$11_1 + 82 | 0] | HEAPU8[$11_1 + 83 | 0] << 8 | (HEAPU8[$11_1 + 84 | 0] << 16 | HEAPU8[$11_1 + 85 | 0] << 24);
                             HEAP8[$53_1 + 3 | 0] = $41_1;
                             HEAP8[$53_1 + 4 | 0] = $41_1 >>> 8;
                             HEAP8[$53_1 + 5 | 0] = $41_1 >>> 16;
                             HEAP8[$53_1 + 6 | 0] = $41_1 >>> 24;
                             $41_1 = HEAPU8[$11_1 + 79 | 0] | HEAPU8[$11_1 + 80 | 0] << 8 | (HEAPU8[$11_1 + 81 | 0] << 16 | HEAPU8[$11_1 + 82 | 0] << 24);
                             HEAP8[$53_1 | 0] = $41_1;
                             HEAP8[$53_1 + 1 | 0] = $41_1 >>> 8;
                             HEAP8[$53_1 + 2 | 0] = $41_1 >>> 16;
                             HEAP8[$53_1 + 3 | 0] = $41_1 >>> 24;
                             HEAP8[$3_1 + 315 | 0] = $45_1;
                             HEAP8[$3_1 + 292 | 0] = $0_1;
                             HEAPF32[$3_1 + 236 >> 2] = $61_1;
                             HEAPF32[$3_1 + 232 >> 2] = $9_1;
                             HEAPF32[$3_1 + 228 >> 2] = $31_1;
                             HEAPF32[$3_1 + 224 >> 2] = $23_1;
                             HEAP8[$3_1 + 293 | 0] = $36_1;
                             HEAP32[$3_1 + 248 >> 2] = $1_1;
                             HEAP32[$3_1 + 252 >> 2] = $7_1;
                             HEAP32[$3_1 + 240 >> 2] = $8_1;
                             HEAP32[$3_1 + 244 >> 2] = $10_1;
                             HEAP8[$3_1 + 314 | 0] = $43_1;
                             HEAP16[$3_1 + 272 >> 1] = $22_1;
                             HEAP16[$3_1 + 274 >> 1] = $49_1;
                             HEAP16[$3_1 + 276 >> 1] = $56_1;
                             $0_1 = HEAPU16[$11_1 + 86 >> 1] | HEAPU16[$11_1 + 88 >> 1] << 16;
                             HEAP8[$3_1 + 317 | 0] = $55_1;
                             HEAP8[$3_1 + 316 | 0] = $21_1;
                             HEAP16[$3_1 + 294 >> 1] = $16_1;
                             HEAP32[$3_1 + 256 >> 2] = $57_1;
                             HEAP16[$3_1 + 278 >> 1] = $47_1;
                             HEAP16[$3_1 + 318 >> 1] = $33_1;
                             HEAP16[$3_1 + 320 >> 1] = $33_1 >>> 16;
                             HEAP8[$3_1 + 296 | 0] = $32_1;
                             HEAP8[$3_1 + 297 | 0] = $27_1;
                             HEAP8[$3_1 + 298 | 0] = $27_1 >>> 8;
                             HEAP16[$3_1 + 280 >> 1] = $26_1;
                             HEAP16[$3_1 + 282 >> 1] = $19_1;
                             HEAP16[$3_1 + 284 >> 1] = $19_1 >>> 16;
                             HEAP16[$3_1 + 286 >> 1] = $44_1;
                             HEAP16[$3_1 + 288 >> 1] = $44_1 >>> 16;
                             HEAP32[$3_1 + 260 >> 2] = $30_1;
                             HEAP16[$3_1 + 290 >> 1] = $29_1;
                             HEAP8[$3_1 + 299 | 0] = $40_1;
                             HEAP8[$3_1 + 300 | 0] = $40_1 >>> 8;
                             HEAP8[$3_1 + 301 | 0] = $40_1 >>> 16;
                             HEAP8[$3_1 + 302 | 0] = $40_1 >>> 24;
                             HEAP32[$3_1 + 264 >> 2] = $37_1;
                             HEAP32[$3_1 + 268 >> 2] = $25_1;
                             HEAP16[$3_1 + 310 >> 1] = $0_1;
                             HEAP16[$3_1 + 312 >> 1] = $0_1 >>> 16;
                             $27_1 = $63_1 + Math_imul($14_1, 36) | 0;
                             $124($3_1 + 324 | 0, $27_1, 36);
                             $9($3_1 + 360 | 0, $6_1);
                             $0_1 = HEAP32[$4_1 + 332 >> 2];
                             $0_1 = $0_1 << 13 ^ $0_1;
                             $0_1 = $0_1 >>> 17 ^ $0_1;
                             $7_1 = $0_1 << 5 ^ $0_1;
                             $0_1 = $7_1 << 13 ^ $7_1;
                             $0_1 = $0_1 >>> 17 ^ $0_1;
                             $1_1 = $0_1 << 5 ^ $0_1;
                             HEAP32[$4_1 + 332 >> 2] = $1_1;
                             $29_1 = HEAPU16[$3_1 + 352 >> 1];
                             HEAP16[$3_1 + 352 >> 1] = $29_1 - (($29_1 | 0) != 0);
                             $0_1 = HEAPU16[$3_1 + 356 >> 1];
                             $30_1 = $0_1 - (($0_1 | 0) != 0) | 0;
                             HEAP16[$3_1 + 356 >> 1] = $30_1;
                             $0_1 = HEAPU16[$3_1 + 354 >> 1];
                             $26_1 = $0_1 - (($0_1 | 0) != 0) | 0;
                             HEAP16[$3_1 + 354 >> 1] = $26_1;
                             $33_1 = ($1_1 >>> 8 >>> 0) % 100 | 0;
                             $37_1 = ($7_1 >>> 8 >>> 0) % 100 | 0;
                             if (($24_1 | 0) != 21) {
                              $9_1 = Math_fround($23_1 - $18_1);
                              $8_1 = $9_1 >= Math_fround(0.0);
                              $1_1 = $8_1 ? 1 : 2;
                              if ($24_1 >>> 0 >= 4) {
                               if (($24_1 | 0) == 5) {
                                break block20
                               }
                               $0_1 = 0;
                               if (!($48_1 & 1)) {
                                break block21
                               }
                               if (($42_1 | 0) == HEAP32[$3_1 + 348 >> 2]) {
                                break block21
                               }
                               HEAP32[$3_1 + 348 >> 2] = $42_1;
                               if ($28_1 >>> 0 > 8) {
                                break block22
                               }
                               if ($37_1 >>> 0 >= HEAPU32[($28_1 << 2) + 1050436 >> 2]) {
                                break block21
                               }
                               $8_1 = $3_1 + 120 | 0;
                               $7_1 = HEAPU8[$8_1 + 93 | 0];
                               block35 : {
                                block36 : {
                                 block37 : {
                                  block23 : {
                                   block29 : {
                                    block26 : {
                                     block28 : {
                                      if (HEAP32[$8_1 + 24 >> 2] <= 99) {
                                       block24 : {
                                        block25 : {
                                         $1_1 = HEAPU8[$8_1 + 90 | 0];
                                         switch ($1_1 - 7 | 0) {
                                         case 0:
                                          break block23;
                                         case 1:
                                          break block24;
                                         default:
                                          break block25;
                                         };
                                        }
                                        switch ($1_1 - 15 | 0) {
                                        case 0:
                                         break block26;
                                        case 2:
                                         break block28;
                                        default:
                                         break block35;
                                        };
                                       }
                                       if (HEAPU16[$8_1 + 62 >> 1]) {
                                        break block35
                                       }
                                       if (!(($7_1 | $33_1 >>> 0 < 40) & 1)) {
                                        break block35
                                       }
                                       break block29;
                                      }
                                      block33 : {
                                       block32 : {
                                        block34 : {
                                         block30 : {
                                          if (!($7_1 & 1)) {
                                           block31 : {
                                            $1_1 = HEAPU8[$8_1 + 90 | 0];
                                            switch ($1_1 - 7 | 0) {
                                            case 0:
                                             break block23;
                                            case 1:
                                             break block30;
                                            default:
                                             break block31;
                                            };
                                           }
                                           switch ($1_1 - 15 | 0) {
                                           case 0:
                                            break block26;
                                           case 2:
                                            break block28;
                                           default:
                                            break block35;
                                           };
                                          }
                                          $1_1 = HEAPU8[$8_1 + 90 | 0];
                                          if (($1_1 | 0) != 15 & $33_1 >>> 0 < ($28_1 << 3) + 25 >>> 0) {
                                           break block32
                                          }
                                          switch ($1_1 - 7 | 0) {
                                          case 0:
                                           break block23;
                                          case 1:
                                           break block33;
                                          default:
                                           break block34;
                                          };
                                         }
                                         if (HEAPU16[$8_1 + 62 >> 1]) {
                                          break block35
                                         }
                                         if ($33_1 >>> 0 < 40) {
                                          break block29
                                         }
                                         break block35;
                                        }
                                        switch ($1_1 - 15 | 0) {
                                        case 0:
                                         break block26;
                                        case 2:
                                         break block28;
                                        default:
                                         break block35;
                                        };
                                       }
                                       $0_1 = HEAPU8[$8_1 + 69 | 0] > 1 ? 264 : 256;
                                       break block35;
                                      }
                                      if (!HEAPU16[$8_1 + 62 >> 1]) {
                                       break block29
                                      }
                                      break block35;
                                     }
                                     $0_1 = 32;
                                     break block35;
                                    }
                                    if ($33_1 >>> 0 > 44) {
                                     break block36
                                    }
                                    if (HEAPU8[$8_1 + 71 | 0] < 2) {
                                     break block37
                                    }
                                    break block36;
                                   }
                                   $0_1 = HEAPU8[$8_1 + 91 | 0];
                                   block38 : {
                                    if ($0_1 >>> 0 > 13) {
                                     break block38
                                    }
                                    if (!(1 << $0_1 & 8591)) {
                                     break block38
                                    }
                                    $0_1 = 72;
                                    if (($33_1 >>> 0) % 5 >>> 0 < 2) {
                                     break block35
                                    }
                                   }
                                   $0_1 = 64;
                                   break block35;
                                  }
                                  if ($33_1 >>> 0 > 44) {
                                   break block36
                                  }
                                  if (HEAPU8[$8_1 + 71 | 0] >= 2) {
                                   break block36
                                  }
                                 }
                                 $0_1 = ($33_1 >>> 0) % 3 | 0 ? 16 : 24;
                                 break block35;
                                }
                                $0_1 = $33_1 >>> 0 < 85 ? 32 : $28_1 >>> 0 < 2 ? 32 : 40;
                               }
                               break block21;
                              }
                              $18_1 = Math_fround(Math_abs($9_1));
                              block43 : {
                               block44 : {
                                block41 : {
                                 block39 : {
                                  if (($24_1 | 0) != 3) {
                                   if (!($18_1 < Math_fround(150.0))) {
                                    break block39
                                   }
                                   if ($43_1 >>> 0 > 26) {
                                    break block40
                                   }
                                   if (1 << $43_1 & 101681024) {
                                    break block41
                                   }
                                   break block40;
                                  }
                                  $1_1 = HEAPU8[$3_1 + 359 | 0];
                                  if (!($60_1 < Math_fround(236.0))) {
                                   break block42
                                  }
                                  if (!($34_1 > Math_fround(-2.0))) {
                                   break block42
                                  }
                                  if ($58_1) {
                                   break block42
                                  }
                                  if (!($1_1 & 1)) {
                                   break block42
                                  }
                                  if (!($59_1 & 1)) {
                                   break block43
                                  }
                                  break block42;
                                 }
                                 if (($43_1 | 0) == 10) {
                                  break block44
                                 }
                                 if (($43_1 | 0) != 25) {
                                  break block40
                                 }
                                }
                                if (($57_1 | 0) == HEAP32[$3_1 + 332 >> 2]) {
                                 break block40
                                }
                                break block45;
                               }
                               if (!$36_1 & ($18_1 < Math_fround(260.0) ^ -1)) {
                                break block40
                               }
                               if (($57_1 | 0) != HEAP32[$3_1 + 332 >> 2]) {
                                break block45
                               }
                               break block40;
                              }
                              $19($3_1 + 464 | 0, $6_1);
                              block50 : {
                               block46 : {
                                switch (HEAPU16[$3_1 + 464 >> 1] - 1 | 0) {
                                default:
                                 if (!($18_1 >= Math_fround(60.0))) {
                                  break block42
                                 }
                                 if (!($18_1 < Math_fround(210.0))) {
                                  break block42
                                 }
                                 break block50;
                                case 1:
                                 if (!($18_1 < Math_fround(110.0))) {
                                  break block42
                                 }
                                 break block50;
                                case 2:
                                 if (!($18_1 > Math_fround(90.0))) {
                                  break block42
                                 }
                                 break block50;
                                case 0:
                                 break block46;
                                };
                               }
                               if (!($18_1 < Math_fround(120.0))) {
                                break block42
                               }
                              }
                              if ($37_1 >>> 0 >= ($28_1 >>> 1 | 0) + 3 >>> 0) {
                               break block42
                              }
                              HEAP8[$3_1 + 359 | 0] = 0;
                              $124($27_1, $3_1 + 324 | 0, 36);
                              $0_1 = 72;
                              break block51;
                             }
                             if (($49_1 | 0) == 6) {
                              break block52
                             }
                             break block53;
                            }
                            $0_1 = 0;
                            block56 : {
                             switch ($7_1 - 1 | 0) {
                             case 0:
                              $0_1 = 8;
                              break block57;
                             case 1:
                              $0_1 = HEAPU32[$4_1 + 324 >> 2] % 70 >>> 0 < 2 ? 4 : 0;
                              break block57;
                             case 2:
                              break block56;
                             default:
                              break block57;
                             };
                            }
                            $23_1 = HEAPF32[Math_imul($14_1, 100) + $39_1 >> 2];
                            $7_1 = Math_imul($14_1 ^ 1, 100) + $39_1 | 0;
                            $1_1 = 0;
                            $0_1 = HEAP32[$4_1 + 8 >> 2];
                            block58 : {
                             if (!$0_1) {
                              break block58
                             }
                             $10_1 = Math_imul($0_1, 40);
                             $0_1 = HEAP32[$4_1 + 4 >> 2];
                             while (1) {
                              block59 : {
                               if (HEAPU8[$0_1 + 34 | 0] == ($14_1 | 0)) {
                                break block59
                               }
                               if (!(Math_fround(Math_abs(Math_fround(HEAPF32[$0_1 >> 2] - $23_1))) < Math_fround(120.0))) {
                                break block59
                               }
                               $1_1 = 1;
                               break block58;
                              }
                              $0_1 = $0_1 + 40 | 0;
                              $10_1 = $10_1 - 40 | 0;
                              if ($10_1) {
                               continue
                              }
                              break;
                             };
                            }
                            $9_1 = HEAPF32[$7_1 >> 2];
                            $0_1 = HEAPU8[$7_1 + 90 | 0];
                            block60 : {
                             if (!(1 << $0_1 & 101681024 ? $0_1 >>> 0 <= 26 : 0)) {
                              if ($1_1) {
                               break block60
                              }
                              break block61;
                             }
                             if (!$1_1 & (Math_fround(Math_abs(Math_fround($9_1 - $23_1))) < Math_fround(170.0) ^ -1)) {
                              break block61
                             }
                            }
                            $0_1 = (($36($7_1) & 255) != 2 ? 8 : 0) | ($9_1 >= $23_1 ? 1 : 2);
                            break block57;
                           }
                           $0_1 = $30_1 & 65535;
                           HEAP16[$3_1 + 356 >> 1] = $0_1 >>> 0 <= 8 ? 8 : $0_1;
                           $0_1 = $1_1 | HEAPU8[$3_1 + 358 | 0] << 3 & 8;
                           break block21;
                          }
                          $100($28_1, 9, 1050472);
                          wasm2js_trap();
                         }
                         $0_1 = 0;
                         break block57;
                        }
                        if ($28_1 >>> 0 <= 8) {
                         $0_1 = 32;
                         if ($37_1 >>> 0 >= HEAP32[($28_1 << 2) + 1050524 >> 2] >>> 1 >>> 0) {
                          break block53
                         }
                         break block62;
                        }
                        $100($28_1, 9, 1050716);
                        wasm2js_trap();
                       }
                       $0_1 = 0;
                      }
                      $124($27_1, $3_1 + 324 | 0, 36);
                      break block51;
                     }
                     block64 : {
                      block63 : {
                       if ($28_1 >>> 0 <= 8) {
                        if ($49_1 >>> 0 < HEAPU16[($28_1 << 1) + 1050488 >> 1] >>> 1 >>> 0) {
                         break block40
                        }
                        HEAP32[$3_1 + 332 >> 2] = $57_1;
                        $7_1 = $25($45_1, $43_1) & 65535;
                        if (($36($3_1 + 224 | 0) & 255) != 3) {
                         if ($7_1 >>> 0 <= $49_1 >>> 0) {
                          break block40
                         }
                         $0_1 = $7_1 - $49_1 | 0;
                         $10_1 = $0_1 >>> 0 <= $7_1 >>> 0 ? $0_1 : 0;
                         $7_1 = $28_1 << 2;
                         $0_1 = HEAP32[$7_1 + 1050524 >> 2];
                         if ($0_1 >>> 0 > $37_1 >>> 0) {
                          break block63
                         }
                         if (($10_1 & 65535) >>> 0 >= 12) {
                          break block40
                         }
                         if ($37_1 >>> 0 >= $0_1 + HEAP32[$7_1 + 1050560 >> 2] >>> 0) {
                          break block40
                         }
                         if (HEAPU16[$3_1 + 180 >> 1]) {
                          break block40
                         }
                         $124($27_1, $3_1 + 324 | 0, 36);
                         $0_1 = 128;
                         break block51;
                        }
                        if ($7_1 >>> 0 <= $49_1 >>> 0) {
                         break block64
                        }
                        if ($37_1 >>> 0 >= HEAPU32[($28_1 << 2) + 1050524 >> 2]) {
                         break block64
                        }
                        $124($27_1, $3_1 + 324 | 0, 36);
                        $0_1 = $33_1 >>> 0 >= 50 ? 4 : $1_1 | 4;
                        break block51;
                       }
                       $100($28_1, 9, 1050508);
                       wasm2js_trap();
                      }
                      $30_1 = $10_1 + 6 | 0;
                      HEAP16[$3_1 + 356 >> 1] = $30_1;
                      (wasm2js_i32$0 = $3_1, wasm2js_i32$1 = ($36($3_1 + 224 | 0) & 255) != 2 ^ $33_1 >>> 0 >= Math_imul($28_1, 6) + 45 >>> 0), HEAP8[wasm2js_i32$0 + 358 | 0] = wasm2js_i32$1;
                      break block40;
                     }
                     $124($27_1, $3_1 + 324 | 0, 36);
                     $0_1 = 0;
                     break block51;
                    }
                    $0_1 = $8_1 ? 2 : 1;
                    $7_1 = HEAP32[$4_1 + 4 >> 2];
                    HEAP32[$3_1 + 432 >> 2] = $7_1;
                    HEAP32[$3_1 + 436 >> 2] = $7_1 + Math_imul(HEAP32[$4_1 + 8 >> 2], 40);
                    HEAP32[$3_1 + 444 >> 2] = $3_1 + 120;
                    HEAP32[$3_1 + 440 >> 2] = $3_1 + 116;
                    $21_1 = $3_1 + 464 | 0;
                    block67 : {
                     block66 : {
                      $16_1 = $3_1 + 432 | 0;
                      $24_1 = HEAP32[$16_1 >> 2];
                      $22_1 = HEAP32[$16_1 + 4 >> 2];
                      if (($24_1 | 0) != ($22_1 | 0)) {
                       $10_1 = HEAP32[$16_1 + 12 >> 2];
                       $8_1 = HEAP32[HEAP32[$16_1 + 8 >> 2] >> 2];
                       while (1) {
                        block65 : {
                         if (($8_1 | 0) != HEAPU8[$24_1 + 34 | 0]) {
                          break block65
                         }
                         if (!HEAPU8[$24_1 + 36 | 0]) {
                          break block65
                         }
                         $23_1 = Math_fround(Math_abs(Math_fround(HEAPF32[$24_1 >> 2] - HEAPF32[$10_1 >> 2])));
                         $9_1 = Math_fround(Math_abs(HEAPF32[$24_1 + 8 >> 2]));
                         $7_1 = HEAPU8[$24_1 + 35 | 0];
                         $7_1 = $7_1 >>> 0 > 23 | 5132447 >>> $7_1;
                         if ($23_1 < ($7_1 & 1 ? Math_fround(Math_fround($9_1 * Math_fround(15.0)) + Math_fround(20.0)) : Math_fround(46.0))) {
                          break block66
                         }
                        }
                        $24_1 = $24_1 + 40 | 0;
                        if (($22_1 | 0) != ($24_1 | 0)) {
                         continue
                        }
                        break;
                       };
                       HEAP32[$16_1 >> 2] = $24_1;
                      }
                      HEAP8[$21_1 + 8 | 0] = 2;
                      break block67;
                     }
                     HEAPF32[$21_1 + 12 >> 2] = $9_1;
                     HEAP32[$16_1 >> 2] = $24_1 + 40;
                     HEAP8[$21_1 + 8 | 0] = $7_1 & 1;
                     $7_1 = $24_1 + 30 | 0;
                     $7_1 = HEAPU16[$7_1 >> 1] | HEAPU16[$7_1 + 2 >> 1] << 16;
                     HEAPF32[$21_1 >> 2] = $23_1;
                     HEAP32[$21_1 + 4 >> 2] = $7_1;
                    }
                    block73 : {
                     block72 : {
                      block68 : {
                       $7_1 = HEAPU8[$3_1 + 472 | 0];
                       if (($7_1 | 0) == 2) {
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
                       HEAP8[$3_1 + 456 | 0] = $7_1;
                       $7_1 = HEAP32[$3_1 + 468 >> 2];
                       HEAP32[$3_1 + 448 >> 2] = HEAP32[$3_1 + 464 >> 2];
                       HEAP32[$3_1 + 452 >> 2] = $7_1;
                       $36_1 = $3_1 + 448 | 0;
                       $11_1 = HEAP32[$16_1 >> 2];
                       $7_1 = HEAP32[$16_1 + 4 >> 2];
                       if (($11_1 | 0) != ($7_1 | 0)) {
                        $32_1 = ($7_1 - $11_1 >>> 0) / 40 | 0;
                        $25_1 = global$0 - 32 | 0;
                        $21_1 = $25_1 + 16 | 0;
                        $23_1 = HEAPF32[HEAP32[$16_1 + 12 >> 2] >> 2];
                        $22_1 = HEAP32[HEAP32[$16_1 + 8 >> 2] >> 2];
                        while (1) {
                         block69 : {
                          if (($22_1 | 0) != HEAPU8[$11_1 + 34 | 0]) {
                           break block69
                          }
                          if (!HEAPU8[$11_1 + 36 | 0]) {
                           break block69
                          }
                          $34_1 = Math_fround(Math_abs(Math_fround(HEAPF32[$11_1 >> 2] - $23_1)));
                          $9_1 = Math_fround(Math_abs(HEAPF32[$11_1 + 8 >> 2]));
                          $7_1 = HEAPU8[$11_1 + 35 | 0];
                          $10_1 = ($7_1 >>> 0 > 23 | 5132447 >>> $7_1) & 1;
                          if (!($34_1 < ($10_1 ? Math_fround(Math_fround($9_1 * Math_fround(15.0)) + Math_fround(20.0)) : Math_fround(46.0)))) {
                           break block69
                          }
                          $7_1 = $11_1 + 30 | 0;
                          HEAP32[$25_1 + 20 >> 2] = HEAPU16[$7_1 >> 1] | HEAPU16[$7_1 + 2 >> 1] << 16;
                          $7_1 = HEAP32[$36_1 + 12 >> 2];
                          HEAP32[$25_1 + 8 >> 2] = HEAP32[$36_1 + 8 >> 2];
                          HEAP32[$25_1 + 12 >> 2] = $7_1;
                          $7_1 = HEAP32[$36_1 + 4 >> 2];
                          $8_1 = HEAP32[$36_1 >> 2];
                          HEAP32[$25_1 >> 2] = $8_1;
                          HEAP32[$25_1 + 4 >> 2] = $7_1;
                          HEAPF32[$25_1 + 16 >> 2] = $34_1;
                          $16_1 = ((wasm2js_scratch_store_f32($34_1), wasm2js_scratch_load_i32(2)) | 0) < ($8_1 ^ $8_1 >> 31 >>> 1) ? $21_1 : $25_1;
                          $7_1 = $16_1;
                          $8_1 = HEAP32[$7_1 >> 2];
                          $7_1 = HEAP32[$7_1 + 4 >> 2];
                          HEAP32[$36_1 >> 2] = $8_1;
                          HEAP32[$36_1 + 4 >> 2] = $7_1;
                          HEAPF32[$25_1 + 28 >> 2] = $9_1;
                          HEAP8[$25_1 + 24 | 0] = $10_1;
                          $7_1 = HEAP32[$16_1 + 12 >> 2];
                          HEAP32[$36_1 + 8 >> 2] = HEAP32[$16_1 + 8 >> 2];
                          HEAP32[$36_1 + 12 >> 2] = $7_1;
                         }
                         $11_1 = $11_1 + 40 | 0;
                         $32_1 = $32_1 - 1 | 0;
                         if ($32_1) {
                          continue
                         }
                         break;
                        };
                       }
                       $7_1 = HEAP32[$36_1 + 12 >> 2];
                       $8_1 = $3_1 + 416 | 0;
                       HEAP32[$8_1 + 8 >> 2] = HEAP32[$36_1 + 8 >> 2];
                       HEAP32[$8_1 + 12 >> 2] = $7_1;
                       $7_1 = HEAP32[$36_1 + 4 >> 2];
                       HEAP32[$8_1 >> 2] = HEAP32[$36_1 >> 2];
                       HEAP32[$8_1 + 4 >> 2] = $7_1;
                       $22_1 = HEAPU8[$3_1 + 424 | 0];
                       if (($22_1 | 0) == 2) {
                        break block68
                       }
                       $7_1 = HEAP32[$4_1 + 324 >> 2] - HEAPU16[$3_1 + 420 >> 1] | 0;
                       if (($7_1 | 0) == HEAP32[$3_1 + 344 >> 2]) {
                        break block68
                       }
                       $10_1 = HEAPU16[$3_1 + 422 >> 1];
                       HEAP32[$3_1 + 344 >> 2] = $7_1;
                       block71 : {
                        if ($28_1 >>> 0 <= 8) {
                         block70 : {
                          $8_1 = $28_1 << 2;
                          $7_1 = HEAP32[$8_1 + 1050524 >> 2];
                          if ($7_1 >>> 0 > $37_1 >>> 0) {
                           if ($22_1 & 1) {
                            break block70
                           }
                           if ($10_1 >>> 0 <= 6) {
                            break block71
                           }
                           $26_1 = 14;
                           HEAP16[$3_1 + 354 >> 1] = 14;
                           HEAP32[$3_1 + 328 >> 2] = $33_1 >>> 0 < 50 ? $1_1 : $0_1;
                           break block68;
                          }
                          if ($37_1 >>> 0 >= $7_1 + HEAP32[$8_1 + 1050560 >> 2] >>> 0) {
                           break block68
                          }
                          if (HEAPU16[$3_1 + 180 >> 1]) {
                           break block68
                          }
                          $124($27_1, $3_1 + 324 | 0, 36);
                          $0_1 = 128;
                          break block51;
                         }
                         if (!($18_1 > Math_fround(190.0))) {
                          break block71
                         }
                         $8($3_1 + 464 | 0, $6_1);
                         if ($33_1 >>> 0 >= HEAP32[$3_1 + 472 >> 2] + 30 >>> 0) {
                          break block71
                         }
                         $124($27_1, $3_1 + 324 | 0, 36);
                         $0_1 = $0_1 | 4;
                         break block51;
                        }
                        $100($28_1, 9, 1050596);
                        wasm2js_trap();
                       }
                       HEAP16[$3_1 + 356 >> 1] = 18;
                       $10_1 = ($33_1 ^ -1) & 1;
                       HEAP8[$3_1 + 358 | 0] = $10_1;
                       break block72;
                      }
                      if (!($30_1 & 65535)) {
                       break block73
                      }
                      $10_1 = HEAPU8[$3_1 + 358 | 0];
                     }
                     $124($27_1, $3_1 + 324 | 0, 36);
                     $0_1 = $1_1 | $10_1 << 3 & 248;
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
                            if ($31_1 >= Math_fround(295.5) & $61_1 >= Math_fround(0.0)) {
                             break block74
                            }
                            if (!($18_1 < Math_fround(120.0))) {
                             break block74
                            }
                            if (!($61_1 > Math_fround(-3.0))) {
                             break block74
                            }
                            if (($57_1 | 0) == HEAP32[$3_1 + 336 >> 2]) {
                             break block74
                            }
                            if ($43_1 - 11 >>> 0 < 2) {
                             break block75
                            }
                            block76 : {
                             switch ($43_1 - 21 | 0) {
                             case 0:
                              break block75;
                             case 2:
                              break block77;
                             default:
                              break block76;
                             };
                            }
                            HEAP32[$3_1 + 336 >> 2] = $57_1;
                            if ($28_1 >>> 0 <= 8) {
                             if ($37_1 >>> 0 >= HEAPU32[($28_1 << 2) + 1050612 >> 2]) {
                              break block74
                             }
                             block79 : {
                              block78 : {
                               switch ($6_1 | 0) {
                               case 0:
                               case 3:
                                break block78;
                               default:
                                break block79;
                               };
                              }
                              if (HEAPU16[$3_1 + 182 >> 1]) {
                               break block79
                              }
                              $124($27_1, $3_1 + 324 | 0, 36);
                              $0_1 = 72;
                              break block51;
                             }
                             if ($33_1 >>> 0 >= 35) {
                              HEAP8[$3_1 + 358 | 0] = 0;
                              HEAP16[$3_1 + 356 >> 1] = 20;
                              break block74;
                             }
                             $124($27_1, $3_1 + 324 | 0, 36);
                             $0_1 = 32;
                             break block51;
                            }
                            $100($28_1, 9, 1050648);
                            wasm2js_trap();
                           }
                           if ($43_1 >>> 0 > 26) {
                            break block75
                           }
                           if (1 << $43_1 & 101681024) {
                            break block80
                           }
                           if (($43_1 | 0) == 20) {
                            break block81
                           }
                           if (($43_1 | 0) != 23) {
                            break block75
                           }
                          }
                          if ($47_1 >>> 0 <= 6) {
                           break block75
                          }
                          break block82;
                         }
                         if ($49_1 >>> 0 < 7) {
                          break block75
                         }
                         if (!($55_1 & 1)) {
                          break block82
                         }
                         break block75;
                        }
                        $7_1 = $25($45_1, $43_1);
                        if ($56_1 >>> 0 <= ($49_1 + 8 & 65535) >>> 0) {
                         break block75
                        }
                        if ($49_1 >>> 0 <= ($7_1 & 65535) >>> 0) {
                         break block75
                        }
                       }
                       if (!($18_1 < Math_fround(HEAPF32[$3_1 + 388 >> 2] + Math_fround(26.0)))) {
                        break block75
                       }
                       if (($57_1 | 0) == HEAP32[$3_1 + 340 >> 2]) {
                        break block75
                       }
                       HEAP32[$3_1 + 340 >> 2] = $57_1;
                       if ($28_1 >>> 0 > 8) {
                        break block83
                       }
                       if ($37_1 >>> 0 >= HEAPU32[($28_1 << 2) + 1050664 >> 2]) {
                        break block75
                       }
                       $124($27_1, $3_1 + 324 | 0, 36);
                       if (HEAP32[$3_1 + 144 >> 2] > 99) {
                        if ($33_1 >>> 0 < Math_imul($28_1, 6) + 40 >>> 0) {
                         break block84
                        }
                       }
                       $0_1 = $33_1 >>> 0 < 60 ? 32 : 16;
                       break block51;
                      }
                      block87 : {
                       block86 : {
                        block85 : {
                         if ($29_1 >>> 0 > 1) {
                          break block85
                         }
                         if (!($18_1 > Math_fround(70.0))) {
                          break block85
                         }
                         if ($26_1 & 65535) {
                          break block86
                         }
                        }
                        if ($29_1 >>> 0 >= 2) {
                         break block87
                        }
                        $29_1 = $3_1 + 324 | 0;
                        $32_1 = $3_1 + 224 | 0;
                        $26_1 = global$0 - 80 | 0;
                        global$0 = $26_1;
                        $21_1 = $3_1 + 120 | 0;
                        $22_1 = HEAPU8[$21_1 + 91 | 0];
                        $8($26_1 + 12 | 0, $22_1);
                        $9($26_1 + 28 | 0, $22_1);
                        block91 : {
                         block88 : {
                          block89 : {
                           if ($28_1 >>> 0 < 9) {
                            HEAP32[$29_1 + 4 >> 2] = 0;
                            $7_1 = HEAP32[$4_1 + 332 >> 2];
                            $7_1 = $7_1 << 13 ^ $7_1;
                            $7_1 = $7_1 >>> 17 ^ $7_1;
                            $8_1 = $7_1 << 5 ^ $7_1;
                            $7_1 = $8_1 << 13 ^ $8_1;
                            $7_1 = $7_1 >>> 17 ^ $7_1;
                            $7_1 = $7_1 << 5 ^ $7_1;
                            HEAP32[$4_1 + 332 >> 2] = $7_1;
                            $30_1 = ($7_1 >>> 8 >>> 0) % 100 | 0;
                            $7_1 = HEAP32[($28_1 << 2) + 1050732 >> 2];
                            HEAP16[$29_1 + 28 >> 1] = ($30_1 >>> 0) % (($7_1 >>> 0 <= 1 ? 1 : $7_1) >>> 0) + ($7_1 >>> 1);
                            $25_1 = ($8_1 >>> 8 >>> 0) % 100 | 0;
                            $8_1 = $28_1 << 3;
                            $10_1 = HEAPU8[$21_1 + 69 | 0];
                            $16_1 = HEAPU16[$21_1 + 62 >> 1];
                            if (HEAP32[$21_1 + 28 >> 2] < 1e3) {
                             break block88
                            }
                            if ($10_1 >>> 0 >= 3) {
                             break block88
                            }
                            if (!($18_1 > Math_fround(160.0))) {
                             block90 : {
                              $7_1 = HEAPU8[$32_1 + 90 | 0];
                              switch ($7_1 - 21 | 0) {
                              case 1:
                               break block88;
                              case 0:
                              case 2:
                               break block89;
                              default:
                               break block90;
                              };
                             }
                             if ($7_1 - 11 >>> 0 >= 2) {
                              break block88
                             }
                             break block89;
                            }
                            break block89;
                           }
                           $100($28_1, 9, 1050768);
                           wasm2js_trap();
                          }
                          if ($30_1 >>> 0 >= $8_1 + 16 >>> 0) {
                           break block88
                          }
                          $0_1 = 512;
                          break block91;
                         }
                         block92 : {
                          if (HEAP32[$21_1 + 24 >> 2] <= 99) {
                           break block92
                          }
                          block93 : {
                           block94 : {
                            $7_1 = HEAPU8[$32_1 + 90 | 0];
                            switch ($7_1 - 21 | 0) {
                            case 0:
                            case 2:
                             break block92;
                            case 1:
                             break block93;
                            default:
                             break block94;
                            };
                           }
                           if ($7_1 - 11 >>> 0 < 2) {
                            break block92
                           }
                          }
                          if ($25_1 >>> 0 >= Math_imul($28_1, 3) + 10 >>> 0) {
                           break block92
                          }
                          block95 : {
                           if ($18_1 < Math_fround(150.0)) {
                            break block95
                           }
                           if (HEAP8[$26_1 + 77 | 0] & 1) {
                            break block95
                           }
                           if ($10_1 >>> 0 < 2) {
                            break block92
                           }
                          }
                          $0_1 = $10_1 >>> 0 > 1 ? 264 : 256;
                          break block91;
                         }
                         block121 : {
                          block99 : {
                           block96 : {
                            block116 : {
                             if (!($18_1 > Math_fround(250.0))) {
                              if (!($18_1 > Math_fround(HEAPF32[$26_1 + 56 >> 2] + Math_fround(14.0)))) {
                               $11_1 = 1;
                               if (HEAPU8[$32_1 + 44 | 0] & 8) {
                                $11_1 = !(HEAPF32[$32_1 + 4 >> 2] >= Math_fround(295.5)) | !(HEAPF32[$32_1 + 12 >> 2] >= Math_fround(0.0))
                               }
                               if (!($18_1 < Math_fround(62.0))) {
                                break block96
                               }
                               if ($25_1 >>> 0 >= HEAP32[$26_1 + 24 >> 2] + (HEAPU8[$32_1 + 90 | 0] == 2 ? 12 : 0) >>> 0) {
                                break block96
                               }
                               $0_1 = ($30_1 >>> 0 < 65 ? $0_1 : $1_1) | 32;
                               break block91;
                              }
                              block114 : {
                               block105 : {
                                block115 : {
                                 block113 : {
                                  block112 : {
                                   block111 : {
                                    block110 : {
                                     block109 : {
                                      block108 : {
                                       block107 : {
                                        block106 : {
                                         block104 : {
                                          block103 : {
                                           block102 : {
                                            block101 : {
                                             block100 : {
                                              block97 : {
                                               $7_1 = HEAP32[$26_1 + 12 >> 2];
                                               if ($7_1 >>> 0 <= $25_1 >>> 0) {
                                                if ($25_1 >>> 0 < $7_1 + HEAP32[$26_1 + 20 >> 2] >>> 0) {
                                                 break block97
                                                }
                                                block98 : {
                                                 if ($30_1 >>> 0 > 59) {
                                                  break block98
                                                 }
                                                 if ($16_1) {
                                                  break block98
                                                 }
                                                 if (HEAP8[$26_1 + 76 | 0] & 1) {
                                                  break block99
                                                 }
                                                }
                                                if ($30_1 >>> 0 < 30) {
                                                 break block100
                                                }
                                                HEAP32[$29_1 + 28 >> 2] = 655360;
                                                $0_1 = $1_1 | 8;
                                                HEAP32[$29_1 + 4 >> 2] = $0_1;
                                                break block91;
                                               }
                                               if (!$16_1) {
                                                if ($30_1 >>> 0 < (($8_1 + 30 & 255) >>> 0) / 3 >>> 0) {
                                                 break block101
                                                }
                                               }
                                               if ($30_1 >>> 0 > 82) {
                                                break block102
                                               }
                                               HEAP32[$29_1 + 4 >> 2] = $0_1;
                                               HEAP16[$29_1 + 28 >> 1] = 0;
                                               HEAP16[$29_1 + 30 >> 1] = (($30_1 >>> 0) % 14 | 0) + 8;
                                               break block91;
                                              }
                                              HEAP8[$29_1 + 35 | 0] = 1;
                                              $0_1 = $0_1 | 4;
                                              break block91;
                                             }
                                             HEAP32[$29_1 + 4 >> 2] = $1_1;
                                             HEAP16[$29_1 + 28 >> 1] = 0;
                                             HEAP16[$29_1 + 30 >> 1] = (($25_1 >>> 0) % 12 | 0) + 8;
                                             $0_1 = $1_1;
                                             break block91;
                                            }
                                            switch ($22_1 - 1 | 0) {
                                            case 0:
                                             break block103;
                                            case 1:
                                             break block104;
                                            case 4:
                                             break block106;
                                            case 5:
                                             break block107;
                                            case 6:
                                             break block108;
                                            case 7:
                                             break block109;
                                            case 8:
                                             break block110;
                                            case 9:
                                             break block111;
                                            case 10:
                                             break block112;
                                            case 11:
                                             break block113;
                                            case 12:
                                             break block114;
                                            case 13:
                                             break block115;
                                            default:
                                             break block105;
                                            };
                                           }
                                           $0_1 = $0_1 | 128;
                                           break block91;
                                          }
                                          if ($25_1 & 1) {
                                           break block105
                                          }
                                          break block116;
                                         }
                                         if (!($25_1 & 1)) {
                                          break block116
                                         }
                                         break block105;
                                        }
                                        if (!($25_1 & 1)) {
                                         break block116
                                        }
                                        break block105;
                                       }
                                       if (!($18_1 < Math_fround(150.0))) {
                                        break block105
                                       }
                                       if (!(($25_1 >>> 0) % 3 | 0)) {
                                        break block116
                                       }
                                       break block105;
                                      }
                                      if (!($25_1 & 1)) {
                                       break block116
                                      }
                                      break block105;
                                     }
                                     if ($18_1 < Math_fround(112.0)) {
                                      break block116
                                     }
                                     break block105;
                                    }
                                    if (!($25_1 & 1)) {
                                     break block116
                                    }
                                    break block105;
                                   }
                                   if (!($25_1 & 1)) {
                                    break block116
                                   }
                                   break block105;
                                  }
                                  if (!($25_1 & 1)) {
                                   break block116
                                  }
                                  break block105;
                                 }
                                 if (!($25_1 & 1)) {
                                  break block116
                                 }
                                 break block105;
                                }
                                if (!($25_1 & 1)) {
                                 break block116
                                }
                               }
                               $0_1 = $18_1 > Math_fround(175.0) ? (HEAPU8[$26_1 + 76 | 0] ? 64 : $0_1) : 64;
                               break block91;
                              }
                              if (!($18_1 < Math_fround(125.0))) {
                               break block91
                              }
                              $0_1 = $25_1 & 1 ? 72 : 64;
                              break block91;
                             }
                             block119 : {
                              block118 : {
                               block117 : {
                                if ($25_1 >>> 0 >= HEAPU32[$26_1 + 16 >> 2]) {
                                 if (($22_1 & 14) != 10) {
                                  break block117
                                 }
                                 if ($16_1) {
                                  break block117
                                 }
                                 if ($25_1 >>> 0 < 26) {
                                  break block116
                                 }
                                 break block117;
                                }
                                if (!$16_1) {
                                 break block118
                                }
                               }
                               if ($30_1 >>> 0 < 18) {
                                break block119
                               }
                               if ($30_1 >>> 0 >= (HEAP32[$26_1 + 20 >> 2] >>> 1 | 0) + 18 >>> 0) {
                                HEAP32[$29_1 + 4 >> 2] = $0_1;
                                HEAP16[$29_1 + 28 >> 1] = 0;
                                HEAP16[$29_1 + 30 >> 1] = (($25_1 >>> 0) % 20 | 0) + 14;
                                break block91;
                               }
                               HEAP8[$29_1 + 35 | 0] = 1;
                               $0_1 = $0_1 | 4;
                               break block91;
                              }
                              $0_1 = ($22_1 | 0) != 4 ? 64 : $30_1 >>> 0 < 40 ? 72 : 64;
                              break block91;
                             }
                             $0_1 = $0_1 | 128;
                             break block91;
                            }
                            $0_1 = 72;
                            break block91;
                           }
                           if ($30_1 >>> 0 < 34) {
                            $0_1 = 16;
                            break block91;
                           }
                           if ($30_1 >>> 0 < 46) {
                            $0_1 = 24;
                            break block91;
                           }
                           if ($30_1 >>> 0 < 61) {
                            $0_1 = 32;
                            break block91;
                           }
                           block120 : {
                            if ($30_1 >>> 0 > 68) {
                             break block120
                            }
                            if (!($28_1 >>> 0 < 3 | $11_1)) {
                             break block120
                            }
                            $0_1 = 40;
                            break block91;
                           }
                           if ($30_1 >>> 0 <= 75) {
                            HEAP8[$29_1 + 35 | 0] = 1;
                            $0_1 = $0_1 | 4;
                            break block91;
                           }
                           if ($16_1) {
                            break block121
                           }
                           if ($30_1 >>> 0 >= 82) {
                            break block121
                           }
                          }
                          $0_1 = 64;
                          break block91;
                         }
                         if ($30_1 >>> 0 <= 86) {
                          $0_1 = $1_1 | 128;
                          break block91;
                         }
                         HEAP16[$29_1 + 28 >> 1] = 0;
                         HEAP16[$29_1 + 30 >> 1] = (($25_1 >>> 0) % 12 | 0) + 10;
                         $0_1 = $25_1 >>> 0 < 50 ? $1_1 : $1_1 | 8;
                         HEAP32[$29_1 + 4 >> 2] = $0_1;
                        }
                        global$0 = $26_1 + 80 | 0;
                        $124($27_1, $29_1, 36);
                        break block51;
                       }
                       $0_1 = HEAP32[$3_1 + 328 >> 2];
                       $124($27_1, $3_1 + 324 | 0, 36);
                       break block51;
                      }
                      $1_1 = HEAP32[$3_1 + 328 >> 2];
                      $124($27_1, $3_1 + 324 | 0, 36);
                      $0_1 = $18_1 > Math_fround(300.0) ? $0_1 : $1_1 & 11;
                      break block51;
                     }
                     $0_1 = HEAPU8[$3_1 + 189 | 0] > 1 ? 264 : 256;
                     break block51;
                    }
                    $100($28_1, 9, 1050700);
                    wasm2js_trap();
                   }
                   $0_1 = 0;
                   block122 : {
                    if (!($1_1 & 1)) {
                     break block122
                    }
                    if (HEAP8[$3_1 + 214 | 0] & 1) {
                     break block122
                    }
                    if (!(HEAPF32[$3_1 + 132 >> 2] > Math_fround(1.0))) {
                     break block122
                    }
                    if (!($18_1 < Math_fround(HEAPF32[$3_1 + 388 >> 2] + Math_fround(24.0)))) {
                     break block122
                    }
                    if (!(HEAPF32[$3_1 + 124 >> 2] > Math_fround(204.0))) {
                     break block122
                    }
                    HEAP8[$3_1 + 359 | 0] = 0;
                    $0_1 = $37_1 >>> 0 < 65 ? 32 : 16;
                   }
                   $124($27_1, $3_1 + 324 | 0, 36);
                   break block51;
                  }
                  $124($27_1, $3_1 + 324 | 0, 36);
                 }
                 $0_1 = (HEAP32[$27_1 >> 2] ^ -1 | -1009) & $0_1;
                 HEAP32[$27_1 >> 2] = $0_1;
                }
                $10($4_1, $14_1, $0_1);
               }
               HEAP32[$20_1 >> 2] = $0_1;
               $14_1 = 1;
               $7_1 = $5_1 & 1;
               $1_1 = $3_1 + 120 | 0;
               $5_1 = 0;
               $0_1 = $2_1;
               $20_1 = $17_1;
               if ($7_1) {
                continue
               }
               break;
              };
              $7_1 = HEAP32[$3_1 + 16 >> 2];
              $23($4_1, 0, $7_1);
              $17_1 = HEAP32[$3_1 + 20 >> 2];
              $23($4_1, 1, $17_1);
              $20_1 = 1;
              $14_1 = 0;
              while (1) {
               $0_1 = Math_imul($14_1, 100) + $39_1 | 0;
               block123 : {
                if (HEAPU8[$0_1 + 90 | 0] != 21) {
                 break block123
                }
                if (HEAPU8[(Math_imul($14_1 ^ 1, 100) + $39_1 | 0) + 90 | 0] == 20) {
                 break block123
                }
                HEAP16[$0_1 + 92 >> 1] = 0;
                HEAP8[$0_1 + 70 | 0] = 0;
                HEAP16[$0_1 + 50 >> 1] = 0;
                HEAP16[$0_1 + 52 >> 1] = 0;
                HEAP8[$0_1 + 90 | 0] = 0;
                HEAP8[$0_1 + 73 | 0] = 0;
                HEAP32[$0_1 + 32 >> 2] = HEAP32[$0_1 + 32 >> 2] + 1;
               }
               $14_1 = 1;
               $0_1 = $20_1 & 1;
               $20_1 = 0;
               if ($0_1) {
                continue
               }
               break;
              };
              $9_1 = Math_fround(HEAPF32[$4_1 + 220 >> 2] - HEAPF32[$4_1 + 120 >> 2]);
              if (!(Math_fround(Math_abs($9_1)) <= Math_fround(4.0))) {
               $0_1 = 0;
               HEAP32[$3_1 + 232 >> 2] = 0;
               HEAP32[$3_1 + 240 >> 2] = 1;
               $1_1 = $9_1 >= Math_fround(0.0);
               HEAP8[$3_1 + 244 | 0] = $1_1 ? -1 : 1;
               HEAP8[$3_1 + 236 | 0] = $1_1 ? 1 : -1;
               $5_1 = $3_1 + 232 | 0;
               while (1) {
                block124 : {
                 block125 : {
                  $1_1 = $0_1;
                  $2_1 = $5_1 + ($0_1 << 3) | 0;
                  $0_1 = HEAP32[$2_1 >> 2];
                  if ($0_1 >>> 0 < 2) {
                   $8_1 = Math_imul($0_1, 100) + $39_1 | 0;
                   if (!(HEAPF32[$8_1 + 4 >> 2] >= Math_fround(295.5))) {
                    break block124
                   }
                   if (!(HEAPF32[$8_1 + 12 >> 2] >= Math_fround(0.0))) {
                    break block124
                   }
                   $0_1 = HEAPU8[$8_1 + 90 | 0];
                   if ($0_1 >>> 0 > 22) {
                    break block124
                   }
                   if (1 << $0_1 & 4194351) {
                    break block125
                   }
                   break block124;
                  }
                  $100($0_1, 2, 1051104);
                  wasm2js_trap();
                 }
                 HEAP8[$8_1 + 68 | 0] = HEAPU8[$2_1 + 4 | 0];
                }
                $0_1 = 1;
                if (!($1_1 & 1)) {
                 continue
                }
                break;
               };
              }
              $35($4_1, 0);
              $35($4_1, 1);
              $31($4_1);
              $0_1 = HEAPU8[$4_1 + 210 | 0];
              block126 : {
               if (($0_1 | 0) == 21) {
                break block126
               }
               if (HEAPU8[$4_1 + 216 | 0] ? ($0_1 | 0) == 12 : 0) {
                break block126
               }
               $0_1 = HEAPU8[$4_1 + 310 | 0];
               if (($0_1 | 0) == 21) {
                break block126
               }
               if (HEAPU8[$4_1 + 316 | 0] ? ($0_1 | 0) == 12 : 0) {
                break block126
               }
               if (Math_fround(Math_abs(Math_fround(HEAPF32[$4_1 + 124 >> 2] - HEAPF32[$4_1 + 224 >> 2]))) >= Math_fround(54.0)) {
                break block126
               }
               $34_1 = HEAPF32[$4_1 + 220 >> 2];
               $23_1 = HEAPF32[$4_1 + 120 >> 2];
               $31_1 = Math_fround($34_1 - $23_1);
               $9_1 = Math_fround(Math_abs($31_1));
               if ($9_1 >= Math_fround(44.0)) {
                break block126
               }
               $9_1 = Math_fround(Math_fround(Math_fround(44.0) - $9_1) * Math_fround(.5));
               if ($31_1 > Math_fround(0.0)) {
                $18_1 = Math_fround(1.0)
               } else {
                $18_1 = $31_1 == Math_fround(0.0) ? (HEAP8[$4_1 + 188 | 0] > 0 ? Math_fround(1.0) : Math_fround(-1.0)) : Math_fround(-1.0)
               }
               $9_1 = Math_fround($9_1 * $18_1);
               HEAPF32[$4_1 + 220 >> 2] = $34_1 + $9_1;
               HEAPF32[$4_1 + 120 >> 2] = $23_1 - $9_1;
               $0_1 = 0;
               while (1) {
                $1_1 = Math_imul($0_1, 100) + $39_1 | 0;
                $23_1 = HEAPF32[$1_1 >> 2];
                $9_1 = $23_1 < Math_fround(44.0) ? Math_fround(44.0) : $23_1;
                $9_1 = $9_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $9_1;
                if ($9_1 != $23_1) {
                 HEAPF32[$1_1 >> 2] = $9_1;
                 $0_1 = Math_imul($0_1 ^ 1, 100) + $39_1 | 0;
                 $9_1 = Math_fround(Math_fround($9_1 + HEAPF32[$0_1 >> 2]) - $23_1);
                 $9_1 = $9_1 < Math_fround(44.0) ? Math_fround(44.0) : $9_1;
                 HEAPF32[$0_1 >> 2] = $9_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $9_1;
                }
                $0_1 = 1;
                $1_1 = $14_1 & 1;
                $14_1 = 0;
                if ($1_1) {
                 continue
                }
                break;
               };
              }
              $0_1 = $3_1 + 28 | 0;
              $32($0_1, $4_1, 0);
              $32($3_1 + 72 | 0, $4_1, 1);
              if (HEAPU8[$3_1 + 68 | 0] != 2) {
               HEAP32[$3_1 + 228 >> 2] = -1;
               $37($4_1, 0, 1, $0_1, $17_1, $3_1 + 224 | 0);
              }
              if (HEAPU8[$3_1 + 112 | 0] != 2) {
               HEAP32[$3_1 + 228 >> 2] = -1;
               $37($4_1, 1, 0, $3_1 + 72 | 0, $7_1, $3_1 + 224 | 0);
              }
              $8_1 = HEAP32[$4_1 + 8 >> 2];
              block127 : {
               if (!$8_1) {
                break block127
               }
               $10_1 = 0;
               $1_1 = 0;
               while (1) {
                $14_1 = $10_1;
                $2_1 = $1_1;
                $1_1 = $1_1 + 1 | 0;
                $0_1 = $1_1;
                $7_1 = HEAP32[$4_1 + 8 >> 2];
                if ($0_1 >>> 0 < $7_1 >>> 0) {
                 while (1) {
                  block129 : {
                   block137 : {
                    block139 : {
                     block144 : {
                      block142 : {
                       block131 : {
                        block128 : {
                         $5_1 = HEAP32[$4_1 + 8 >> 2];
                         if ($5_1 >>> 0 > $2_1 >>> 0) {
                          if ($0_1 >>> 0 >= $5_1 >>> 0) {
                           break block128
                          }
                          $5_1 = HEAP32[$4_1 + 4 >> 2];
                          $16_1 = $5_1 + Math_imul($2_1, 40) | 0;
                          $20_1 = HEAPU8[$16_1 + 34 | 0];
                          $21_1 = $5_1 + $14_1 | 0;
                          $17_1 = HEAPU8[$21_1 + 74 | 0];
                          if (($20_1 | 0) == ($17_1 | 0)) {
                           break block129
                          }
                          $5_1 = HEAPU8[$16_1 + 35 | 0];
                          if (1 << $5_1 & 11644768 ? $5_1 >>> 0 <= 23 : 0) {
                           break block129
                          }
                          $22_1 = HEAPU8[$21_1 + 75 | 0];
                          if (1 << $22_1 & 11644768 ? $22_1 >>> 0 <= 23 : 0) {
                           break block129
                          }
                          if (!HEAPU16[$16_1 + 28 >> 1]) {
                           break block129
                          }
                          if (!HEAPU16[$21_1 + 68 >> 1]) {
                           break block129
                          }
                          $31_1 = HEAPF32[$16_1 >> 2];
                          $34_1 = HEAPF32[$21_1 + 40 >> 2];
                          if (!(Math_fround(Math_abs(Math_fround($31_1 - $34_1))) < Math_fround(Math_fround(HEAPF32[$16_1 + 16 >> 2] + HEAPF32[$21_1 + 56 >> 2]) * Math_fround(.5)))) {
                           break block129
                          }
                          $23_1 = HEAPF32[$16_1 + 4 >> 2];
                          $9_1 = HEAPF32[$21_1 + 44 >> 2];
                          if (!(Math_fround(Math_abs(Math_fround($23_1 - $9_1))) < Math_fround(Math_fround(HEAPF32[$16_1 + 20 >> 2] + HEAPF32[$21_1 + 60 >> 2]) * Math_fround(.5)))) {
                           break block129
                          }
                          block140 : {
                           block143 : {
                            block134 : {
                             block141 : {
                              block138 : {
                               block136 : {
                                block135 : {
                                 block132 : {
                                  block133 : {
                                   block130 : {
                                    if (!HEAPU8[$16_1 + 38 | 0]) {
                                     if (($5_1 | 0) != 12) {
                                      break block130
                                     }
                                     if ($20_1 >>> 0 >= 2) {
                                      break block131
                                     }
                                     $5_1 = Math_imul($20_1, 100) + $39_1 | 0;
                                     $5_1 = HEAPU8[$5_1 + 69 | 0] != 0 & HEAPU8[$5_1 + 91 | 0] == 8;
                                     if (!HEAPU8[$21_1 + 78 | 0]) {
                                      break block132
                                     }
                                     $9_1 = Math_fround(Math_fround($23_1 + $9_1) * Math_fround(.5));
                                     $18_1 = Math_fround(Math_fround($31_1 + $34_1) * Math_fround(.5));
                                     if (!$5_1) {
                                      break block133
                                     }
                                     break block134;
                                    }
                                    if (HEAPU8[$21_1 + 78 | 0] != 1) {
                                     break block135
                                    }
                                    $9_1 = Math_fround(Math_fround($23_1 + $9_1) * Math_fround(.5));
                                    $18_1 = Math_fround(Math_fround($31_1 + $34_1) * Math_fround(.5));
                                    break block134;
                                   }
                                   if (HEAPU8[$21_1 + 78 | 0] != 1) {
                                    break block136
                                   }
                                   $9_1 = Math_fround(Math_fround($23_1 + $9_1) * Math_fround(.5));
                                   $18_1 = Math_fround(Math_fround($31_1 + $34_1) * Math_fround(.5));
                                  }
                                  HEAP16[$16_1 + 28 >> 1] = 0;
                                  break block137;
                                 }
                                 if (($22_1 | 0) == 12) {
                                  break block138
                                 }
                                 $9_1 = Math_fround(Math_fround($23_1 + $9_1) * Math_fround(.5));
                                 $18_1 = Math_fround(Math_fround($31_1 + $34_1) * Math_fround(.5));
                                 if (!$5_1) {
                                  break block134
                                 }
                                 break block139;
                                }
                                if (($22_1 | 0) != 12) {
                                 break block140
                                }
                                $5_1 = 1;
                                break block138;
                               }
                               if (($22_1 | 0) != 12) {
                                break block141
                               }
                               $5_1 = 0;
                              }
                              if ($17_1 >>> 0 >= 2) {
                               break block142
                              }
                              $9_1 = Math_fround(Math_fround($23_1 + $9_1) * Math_fround(.5));
                              $18_1 = Math_fround(Math_fround($31_1 + $34_1) * Math_fround(.5));
                              $17_1 = Math_imul($17_1, 100) + $39_1 | 0;
                              $17_1 = HEAPU8[$17_1 + 69 | 0] != 0 & HEAPU8[$17_1 + 91 | 0] == 8;
                              if (($17_1 | 0) == ($5_1 | 0)) {
                               break block134
                              }
                              if ($17_1) {
                               break block143
                              }
                              break block144;
                             }
                             $9_1 = Math_fround(Math_fround($23_1 + $9_1) * Math_fround(.5));
                             $18_1 = Math_fround(Math_fround($31_1 + $34_1) * Math_fround(.5));
                            }
                            HEAP16[$16_1 + 28 >> 1] = 0;
                            break block139;
                           }
                           HEAP16[$16_1 + 28 >> 1] = 0;
                           break block144;
                          }
                          $9_1 = Math_fround(Math_fround($23_1 + $9_1) * Math_fround(.5));
                          $18_1 = Math_fround(Math_fround($31_1 + $34_1) * Math_fround(.5));
                          break block139;
                         }
                         $100($2_1, $5_1, 1051192);
                         wasm2js_trap();
                        }
                        $100($0_1, $5_1, 1051208);
                        wasm2js_trap();
                       }
                       $100($20_1, 2, 1050400);
                       wasm2js_trap();
                      }
                      $100($17_1, 2, 1050400);
                      wasm2js_trap();
                     }
                     if (!$5_1) {
                      break block137
                     }
                    }
                    $5_1 = HEAP32[$4_1 + 8 >> 2];
                    if ($5_1 >>> 0 > $0_1 >>> 0) {
                     HEAP16[(HEAP32[$4_1 + 4 >> 2] + $14_1 | 0) + 68 >> 1] = 0;
                     break block137;
                    }
                    $100($0_1, $5_1, 1051224);
                    wasm2js_trap();
                   }
                   $12($4_1, 2, $18_1, $9_1, 14);
                   $13($4_1, 1051080, 5);
                  }
                  $14_1 = $14_1 + 40 | 0;
                  $0_1 = $0_1 + 1 | 0;
                  if (($7_1 | 0) != ($0_1 | 0)) {
                   continue
                  }
                  break;
                 }
                }
                $10_1 = $10_1 + 40 | 0;
                if (($1_1 | 0) != ($8_1 | 0)) {
                 continue
                }
                break;
               };
               $7_1 = HEAP32[$4_1 + 8 >> 2];
               if (!$7_1) {
                break block127
               }
               $10_1 = 0;
               while (1) {
                block145 : {
                 block149 : {
                  block146 : {
                   $22_1 = HEAP32[$4_1 + 8 >> 2];
                   if ($22_1 >>> 0 > $10_1 >>> 0) {
                    $17_1 = Math_imul($10_1, 40);
                    $0_1 = $17_1 + HEAP32[$4_1 + 4 >> 2] | 0;
                    if (HEAPU8[$0_1 + 35 | 0] != 15) {
                     break block145
                    }
                    if (HEAPU16[$0_1 + 32 >> 1]) {
                     break block145
                    }
                    if (!HEAPU16[$0_1 + 28 >> 1]) {
                     break block145
                    }
                    $31_1 = HEAPF32[$0_1 + 16 >> 2];
                    $34_1 = HEAPF32[$0_1 >> 2];
                    $14_1 = 0;
                    $20_1 = HEAPU8[$0_1 + 34 | 0];
                    $0_1 = 0;
                    while (1) {
                     $21_1 = HEAP32[$4_1 + 8 >> 2];
                     if ($21_1 >>> 0 <= $0_1 >>> 0) {
                      break block146
                     }
                     $5_1 = HEAP32[$4_1 + 4 >> 2];
                     $16_1 = $5_1 + $14_1 | 0;
                     $2_1 = $16_1 + 34 | 0;
                     block147 : {
                      if (($20_1 | 0) == HEAPU8[$2_1 | 0]) {
                       break block147
                      }
                      $1_1 = HEAPU8[$16_1 + 35 | 0];
                      if (1 << $1_1 & 11644768 ? $1_1 >>> 0 <= 23 : 0) {
                       break block147
                      }
                      $1_1 = $16_1 + 28 | 0;
                      $8_1 = HEAPU16[$1_1 >> 1];
                      if (!$8_1) {
                       break block147
                      }
                      $23_1 = HEAPF32[$16_1 >> 2];
                      if (Math_fround(Math_abs(Math_fround($23_1 - $34_1))) > Math_fround(Math_fround(Math_fround($31_1 + HEAPF32[$16_1 + 16 >> 2]) * Math_fround(.5)) + Math_fround(4.0))) {
                       break block147
                      }
                      $9_1 = HEAPF32[$16_1 + 4 >> 2];
                      block148 : {
                       if (!HEAPU8[$16_1 + 38 | 0]) {
                        HEAP8[$2_1 | 0] = $20_1;
                        HEAP16[$16_1 + 36 >> 1] = 1;
                        HEAP16[$1_1 >> 1] = $8_1 >>> 0 <= 60 ? 60 : $8_1;
                        $1_1 = $16_1 + 8 | 0;
                        HEAPF32[$1_1 >> 2] = -HEAPF32[$1_1 >> 2];
                        break block148;
                       }
                       if ($10_1 >>> 0 >= $21_1 >>> 0) {
                        break block149
                       }
                       HEAP16[($5_1 + $17_1 | 0) + 28 >> 1] = 0;
                      }
                      $12($4_1, 3, $23_1, $9_1, 14);
                      $13($4_1, 1051080, 5);
                     }
                     $14_1 = $14_1 + 40 | 0;
                     $0_1 = $0_1 + 1 | 0;
                     if (($22_1 | 0) != ($0_1 | 0)) {
                      continue
                     }
                     break;
                    };
                    break block145;
                   }
                   $100($10_1, $22_1, 1051032);
                   wasm2js_trap();
                  }
                  $100($0_1, $21_1, 1051048);
                  wasm2js_trap();
                 }
                 $100($10_1, $21_1, 1051064);
                 wasm2js_trap();
                }
                $10_1 = $10_1 + 1 | 0;
                if (($7_1 | 0) != ($10_1 | 0)) {
                 continue
                }
                break;
               };
              }
              $5_1 = 1;
              $20_1 = 0;
              while (1) {
               $0_1 = Math_imul($20_1, 100) + $39_1 | 0;
               block150 : {
                if (HEAPU8[$0_1 + 91 | 0] != 3) {
                 break block150
                }
                if (HEAPU8[$0_1 + 90 | 0] != 19) {
                 break block150
                }
                if ((HEAPU16[$0_1 + 50 >> 1] - 4 & 65535) >>> 0 > 18) {
                 break block150
                }
                $2_1 = HEAP32[$4_1 + 8 >> 2];
                if (!$2_1) {
                 break block150
                }
                $31_1 = Math_fround(HEAPF32[$0_1 + 4 >> 2] + Math_fround(-46.0));
                $34_1 = HEAPF32[$0_1 >> 2];
                $14_1 = 0;
                $0_1 = 0;
                while (1) {
                 block151 : {
                  $1_1 = HEAP32[$4_1 + 8 >> 2];
                  if ($1_1 >>> 0 > $0_1 >>> 0) {
                   $17_1 = HEAP32[$4_1 + 4 >> 2] + $14_1 | 0;
                   if (HEAPU8[$17_1 + 34 | 0] == ($20_1 | 0)) {
                    break block151
                   }
                   $1_1 = HEAPU8[$17_1 + 35 | 0];
                   if (1 << $1_1 & 11644768 ? $1_1 >>> 0 <= 23 : 0) {
                    break block151
                   }
                   if (HEAPU8[$17_1 + 38 | 0]) {
                    break block151
                   }
                   $1_1 = $17_1 + 28 | 0;
                   if (!HEAPU16[$1_1 >> 1]) {
                    break block151
                   }
                   $23_1 = HEAPF32[$17_1 >> 2];
                   if (!(Math_fround(Math_abs(Math_fround($23_1 - $34_1))) < Math_fround(78.0))) {
                    break block151
                   }
                   $9_1 = HEAPF32[$17_1 + 4 >> 2];
                   if (!(Math_fround(Math_abs(Math_fround($9_1 - $31_1))) < Math_fround(60.0))) {
                    break block151
                   }
                   HEAP16[$1_1 >> 1] = 0;
                   $12($4_1, 2, $23_1, $9_1, 14);
                   $13($4_1, 1051080, 5);
                   break block151;
                  }
                  $100($0_1, $1_1, 1051176);
                  wasm2js_trap();
                 }
                 $14_1 = $14_1 + 40 | 0;
                 $0_1 = $0_1 + 1 | 0;
                 if (($2_1 | 0) != ($0_1 | 0)) {
                  continue
                 }
                 break;
                };
               }
               $20_1 = 1;
               $0_1 = $5_1;
               $5_1 = 0;
               if ($0_1) {
                continue
               }
               break;
              };
              $36_1 = HEAP32[$4_1 + 8 >> 2];
              if ($36_1) {
               $58_1 = $3_1 + 228 | 0;
               $20_1 = 0;
               $14_1 = 0;
               while (1) {
                block152 : {
                 block157 : {
                  block159 : {
                   block158 : {
                    block153 : {
                     $0_1 = HEAP32[$4_1 + 8 >> 2];
                     if ($0_1 >>> 0 > $14_1 >>> 0) {
                      $8_1 = HEAP32[$4_1 + 4 >> 2] + $20_1 | 0;
                      $59_1 = $8_1 + 28 | 0;
                      $1_1 = HEAPU16[$59_1 >> 1];
                      if (!$1_1) {
                       break block152
                      }
                      $2_1 = HEAPU8[$8_1 + 34 | 0];
                      if ($2_1 >>> 0 > 1) {
                       break block153
                      }
                      $0_1 = Math_imul($2_1, 100) + $39_1 | 0;
                      $10_1 = 0;
                      $42_1 = Math_imul(1 - $2_1 | 0, 100) + $39_1 | 0;
                      block154 : {
                       if (HEAPU16[$42_1 + 56 >> 1]) {
                        break block154
                       }
                       $2_1 = HEAPU8[$42_1 + 90 | 0];
                       block155 : {
                        if ($2_1 >>> 0 > 22) {
                         break block155
                        }
                        if (1 << $2_1 & 6316032) {
                         break block154
                        }
                        if (($2_1 | 0) != 12) {
                         break block155
                        }
                        if (HEAPU8[$42_1 + 96 | 0]) {
                         break block154
                        }
                        if (HEAPU8[$42_1 + 72 | 0] >= 4) {
                         break block154
                        }
                       }
                       $10_1 = HEAPF32[$42_1 + 4 >> 2] >= Math_fround(295.5) & HEAPF32[$42_1 + 12 >> 2] >= Math_fround(0.0);
                      }
                      $31_1 = HEAPF32[$0_1 >> 2];
                      $34_1 = HEAPF32[$42_1 >> 2];
                      HEAP16[$59_1 >> 1] = $1_1 - 1;
                      $0_1 = $8_1 + 30 | 0;
                      $17_1 = HEAPU16[$0_1 >> 1] + 1 | 0;
                      HEAP16[$0_1 >> 1] = $17_1;
                      $5_1 = $8_1 + 37 | 0;
                      $7_1 = HEAPU8[$5_1 | 0];
                      HEAP8[$5_1 | 0] = $7_1 - (($7_1 | 0) != 0);
                      $0_1 = $8_1 + 32 | 0;
                      $1_1 = HEAPU16[$0_1 >> 1];
                      HEAP16[$0_1 >> 1] = $1_1 - (($1_1 | 0) != 0);
                      $2_1 = HEAPU8[$8_1 + 35 | 0];
                      block156 : {
                       if (($2_1 | 0) != 7) {
                        $18_1 = HEAPF32[$8_1 + 8 >> 2];
                        break block156;
                       }
                       $1_1 = $17_1 & 65535;
                       if ($1_1 >>> 0 >= 35) {
                        $0_1 = $8_1 + 8 | 0;
                        $23_1 = HEAPF32[$8_1 >> 2];
                        $9_1 = Math_fround(HEAPF32[$0_1 >> 2] + ($23_1 <= $31_1 ? Math_fround(.699999988079071) : Math_fround(-.699999988079071)));
                        $9_1 = $9_1 < Math_fround(-10.0) ? Math_fround(-10.0) : $9_1;
                        $18_1 = $9_1 > Math_fround(10.0) ? Math_fround(10.0) : $9_1;
                        HEAPF32[$0_1 >> 2] = $18_1;
                        if (!(Math_fround(Math_abs(Math_fround($23_1 - $31_1))) < Math_fround(16.0))) {
                         break block156
                        }
                        break block157;
                       }
                       $0_1 = $8_1 + 8 | 0;
                       $18_1 = Math_fround(HEAPF32[$0_1 >> 2] * Math_fround(.9549999833106995));
                       HEAPF32[$0_1 >> 2] = $18_1;
                       if (($1_1 | 0) == 34) {
                        break block158
                       }
                      }
                      block160 : {
                       if (!HEAPU8[$8_1 + 38 | 0]) {
                        if ($7_1 >>> 0 < 2) {
                         break block159
                        }
                        if (($2_1 | 0) == 1) {
                         break block160
                        }
                        break block159;
                       }
                       if ($7_1 >>> 0 < 2) {
                        break block159
                       }
                      }
                      $18_1 = Math_fround($18_1 * Math_fround(.30000001192092896));
                      break block159;
                     }
                     $100($14_1, $0_1, 1051120);
                     wasm2js_trap();
                    }
                    $100($2_1, 2, 1051136);
                    wasm2js_trap();
                   }
                   HEAP8[$5_1 | 0] = 0;
                   HEAP8[$8_1 + 36 | 0] = 1;
                  }
                  $31_1 = Math_fround($18_1 + HEAPF32[$8_1 >> 2]);
                  HEAPF32[$8_1 >> 2] = $31_1;
                  $23_1 = HEAPF32[$8_1 + 12 >> 2];
                  $37_1 = $8_1 + 4 | 0;
                  $18_1 = Math_fround($23_1 + HEAPF32[$37_1 >> 2]);
                  block161 : {
                   if (($2_1 | 0) != 19) {
                    break block161
                   }
                   if ($23_1 != Math_fround(0.0)) {
                    break block161
                   }
                   $2_1 = 0;
                   $40_1 = global$0 - 16 | 0;
                   global$0 = $40_1;
                   $9_1 = Math_fround(Math_fround(($17_1 & 65535) >>> 0) * Math_fround(.23999999463558197));
                   $12_1 = +$9_1;
                   block195 : {
                    block197 : {
                     block196 : {
                      $41_1 = (wasm2js_scratch_store_f32($9_1), wasm2js_scratch_load_i32(2));
                      $0_1 = $41_1 & 2147483647;
                      if ($0_1 >>> 0 >= 1061752795) {
                       if ($0_1 >>> 0 >= 1081824210) {
                        if ($0_1 >>> 0 >= 1088565718) {
                         block192 : {
                          block191 : {
                           block194 : {
                            block193 : {
                             if ($0_1 >>> 0 <= 2139095039) {
                              HEAP32[$40_1 + 8 >> 2] = 0;
                              HEAP32[$40_1 + 12 >> 2] = 0;
                              block162 : {
                               if ($0_1 >>> 0 <= 1305022426) {
                                $13_1 = $12_1;
                                $12_1 = $12_1 * .6366197723675814 + 6755399441055744.0 + -6755399441055744.0;
                                $13_1 = $13_1 + $12_1 * -1.5707963109016418 + $12_1 * -1.5893254773528196e-08;
                                $0_1 = Math_abs($12_1) < 2147483647.0 ? ~~$12_1 : -2147483648;
                                break block162;
                               }
                               $17_1 = ($0_1 >>> 23 | 0) - 150 | 0;
                               HEAPF64[$40_1 >> 3] = (wasm2js_scratch_store_i32(2, $0_1 - ($17_1 << 23) | 0), wasm2js_scratch_load_f32());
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
                               $125($6_1 + 480 | 0, 0, 80);
                               $8_1 = HEAP32[264497];
                               $5_1 = $8_1;
                               $0_1 = ($17_1 - 3 | 0) / 24 | 0;
                               $19_1 = ($0_1 | 0) > 0 ? $0_1 : 0;
                               $1_1 = $19_1;
                               $11_1 = ($1_1 << 2) + 1058004 | 0;
                               while (1) {
                                HEAPF64[$6_1 + ($2_1 << 3) >> 3] = ($1_1 | 0) < 0 ? 0.0 : +HEAP32[$11_1 >> 2];
                                $0_1 = $2_1 >>> 0 < $5_1 >>> 0;
                                if ($0_1) {
                                 $11_1 = $11_1 + 4 | 0;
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
                                HEAPF64[$0_1 + ($6_1 + 320 | 0) >> 3] = HEAPF64[$40_1 >> 3] * HEAPF64[$0_1 + $6_1 >> 3] + 0.0;
                                $0_1 = $1_1 >>> 0 < $8_1 >>> 0;
                                if ($0_1) {
                                 $1_1 = $0_1 + $1_1 | 0;
                                 if ($8_1 >>> 0 >= $1_1 >>> 0) {
                                  continue
                                 }
                                }
                                break;
                               };
                               $7_1 = $17_1 + Math_imul($19_1, -24) | 0;
                               $5_1 = $7_1 - 24 | 0;
                               $44_1 = $5_1 >>> 0 > 2046;
                               $27_1 = $5_1 >>> 0 < 4294965305;
                               $33_1 = ($5_1 | 0) < -1022;
                               $47_1 = ($5_1 | 0) > 1023;
                               wasm2js_scratch_store_i32(0, 0);
                               $25_1 = $44_1 ? ($5_1 >>> 0 >= 3069 ? 3069 : $5_1) - 2046 | 0 : $7_1 - 1047 | 0;
                               $29_1 = $27_1 ? ($5_1 >>> 0 <= 4294964336 ? -2960 : $5_1) + 1938 | 0 : $7_1 + 945 | 0;
                               wasm2js_scratch_store_i32(1, ($47_1 ? $25_1 : $33_1 ? $29_1 : $5_1) + 1023 << 20);
                               $35_1 = ($47_1 ? ($44_1 ? Infinity : 8988465674311579538646525.0e283) : $33_1 ? ($27_1 ? 0.0 : 2.004168360008973e-292) : 1.0) * +wasm2js_scratch_load_f64();
                               $17_1 = ($6_1 + ($8_1 << 2) | 0) + 476 | 0;
                               $30_1 = 47 - $7_1 & 31;
                               $55_1 = 48 - $7_1 & 31;
                               $56_1 = ($5_1 | 0) > 0;
                               $26_1 = $5_1 - 1 | 0;
                               $1_1 = $8_1;
                               block181 : {
                                label26 : while (1) {
                                 $0_1 = $1_1;
                                 $13_1 = HEAPF64[($6_1 + 320 | 0) + ($0_1 << 3) >> 3];
                                 block163 : {
                                  if (!$0_1) {
                                   break block163
                                  }
                                  $24_1 = $6_1 + 480 | 0;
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
                                   HEAP32[$24_1 >> 2] = $1_1;
                                   $13_1 = HEAPF64[($6_1 + ($2_1 << 3) | 0) + 312 >> 3] + $15_1;
                                   $1_1 = ($2_1 | 0) == 1;
                                   if ($1_1) {
                                    break block163
                                   }
                                   $24_1 = $24_1 + 4 | 0;
                                   $2_1 = $1_1 ? 1 : $2_1 - 1 | 0;
                                   if ($2_1) {
                                    continue
                                   }
                                   break;
                                  };
                                 }
                                 wasm2js_scratch_store_i32(0, 0);
                                 block165 : {
                                  block164 : {
                                   if (!$47_1) {
                                    if ($33_1) {
                                     break block164
                                    }
                                    $1_1 = $5_1;
                                    break block165;
                                   }
                                   $12_1 = $13_1 * 8988465674311579538646525.0e283;
                                   $13_1 = $44_1 ? $12_1 * 8988465674311579538646525.0e283 : $12_1;
                                   $1_1 = $25_1;
                                   break block165;
                                  }
                                  $12_1 = $13_1 * 2.004168360008973e-292;
                                  $13_1 = $27_1 ? $12_1 * 2.004168360008973e-292 : $12_1;
                                  $1_1 = $29_1;
                                 }
                                 wasm2js_scratch_store_i32(1, $1_1 + 1023 << 20);
                                 $12_1 = $13_1 * +wasm2js_scratch_load_f64();
                                 $12_1 = $12_1 + Math_floor($12_1 * .125) * -8.0;
                                 if (Math_abs($12_1) < 2147483647.0) {
                                  $45_1 = ~~$12_1
                                 } else {
                                  $45_1 = -2147483648
                                 }
                                 $13_1 = $12_1 - +($45_1 | 0);
                                 block167 : {
                                  block178 : {
                                   block169 : {
                                    block168 : {
                                     block166 : {
                                      if (!$56_1) {
                                       $48_1 = HEAP32[($6_1 + ($0_1 << 2) | 0) + 476 >> 2] >> 23;
                                       if (!$5_1) {
                                        break block166
                                       }
                                       $48_1 = 2;
                                       $16_1 = 0;
                                       if (!($13_1 >= .5)) {
                                        break block167
                                       }
                                       break block168;
                                      }
                                      $2_1 = ($6_1 + ($0_1 << 2) | 0) + 476 | 0;
                                      $1_1 = HEAP32[$2_1 >> 2];
                                      $22_1 = $1_1 >> $55_1;
                                      $1_1 = $1_1 - ($22_1 << $55_1) | 0;
                                      HEAP32[$2_1 >> 2] = $1_1;
                                      $45_1 = $22_1 + $45_1 | 0;
                                      $48_1 = $1_1 >> $30_1;
                                     }
                                     if (($48_1 | 0) <= 0) {
                                      break block169
                                     }
                                    }
                                    $24_1 = 1;
                                    block170 : {
                                     if (!$0_1) {
                                      break block170
                                     }
                                     $1_1 = 0;
                                     $11_1 = 0;
                                     if (($0_1 | 0) != 1) {
                                      $32_1 = $0_1 & 1;
                                      $16_1 = $0_1 & 30;
                                      $2_1 = $6_1 + 480 | 0;
                                      while (1) {
                                       $22_1 = HEAP32[$2_1 >> 2];
                                       block172 : {
                                        block171 : {
                                         if ($11_1) {
                                          $11_1 = 16777215
                                         } else {
                                          if (!$22_1) {
                                           break block171
                                          }
                                          $11_1 = 16777216;
                                         }
                                         HEAP32[$2_1 >> 2] = $11_1 - $22_1;
                                         $21_1 = 0;
                                         break block172;
                                        }
                                        $21_1 = 1;
                                       }
                                       $22_1 = $2_1 + 4 | 0;
                                       $63_1 = HEAP32[$22_1 >> 2];
                                       block174 : {
                                        block173 : {
                                         if ($21_1) {
                                          if (!$63_1) {
                                           break block173
                                          }
                                          $11_1 = 16777216;
                                         } else {
                                          $11_1 = 16777215
                                         }
                                         HEAP32[$22_1 >> 2] = $11_1 - $63_1;
                                         $24_1 = 0;
                                         $11_1 = 1;
                                         break block174;
                                        }
                                        $24_1 = 1;
                                        $11_1 = 0;
                                       }
                                       $2_1 = $2_1 + 8 | 0;
                                       $1_1 = $1_1 + 2 | 0;
                                       if (($16_1 | 0) != ($1_1 | 0)) {
                                        continue
                                       }
                                       break;
                                      };
                                      if (!$32_1) {
                                       break block170
                                      }
                                     }
                                     $1_1 = ($6_1 + 480 | 0) + ($1_1 << 2) | 0;
                                     $2_1 = HEAP32[$1_1 >> 2];
                                     if ($11_1) {
                                      $11_1 = 16777215
                                     } else {
                                      $24_1 = 1;
                                      if (!$2_1) {
                                       break block170
                                      }
                                      $11_1 = 16777216;
                                     }
                                     HEAP32[$1_1 >> 2] = $11_1 - $2_1;
                                     $24_1 = 0;
                                    }
                                    block175 : {
                                     if (!$56_1) {
                                      break block175
                                     }
                                     $2_1 = 8388607;
                                     block176 : {
                                      switch ($26_1 | 0) {
                                      case 1:
                                       $2_1 = 4194303;
                                       break;
                                      case 0:
                                       break block176;
                                      default:
                                       break block175;
                                      };
                                     }
                                     $1_1 = ($6_1 + ($0_1 << 2) | 0) + 476 | 0;
                                     HEAP32[$1_1 >> 2] = HEAP32[$1_1 >> 2] & $2_1;
                                    }
                                    $45_1 = $45_1 + 1 | 0;
                                    if (($48_1 | 0) == 2) {
                                     break block178
                                    }
                                   }
                                   $16_1 = $48_1;
                                   break block167;
                                  }
                                  $12_1 = 1.0 - $13_1;
                                  $13_1 = $24_1 ? $12_1 : $12_1 - $35_1;
                                  $16_1 = 2;
                                 }
                                 if ($13_1 == 0.0) {
                                  $2_1 = $17_1;
                                  $1_1 = $0_1;
                                  block179 : {
                                   $24_1 = $0_1 - 1 | 0;
                                   if ($8_1 >>> 0 > $24_1 >>> 0) {
                                    break block179
                                   }
                                   $11_1 = 0;
                                   while (1) {
                                    block180 : {
                                     $11_1 = HEAP32[($6_1 + 480 | 0) + ($24_1 << 2) >> 2] | $11_1;
                                     if ($8_1 >>> 0 >= $24_1 >>> 0) {
                                      break block180
                                     }
                                     $24_1 = $24_1 - ($8_1 >>> 0 < $24_1 >>> 0) | 0;
                                     if ($8_1 >>> 0 <= $24_1 >>> 0) {
                                      continue
                                     }
                                    }
                                    break;
                                   };
                                   $1_1 = $0_1;
                                   if (!$11_1) {
                                    break block179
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
                                   break block181;
                                  }
                                  while (1) {
                                   $1_1 = $1_1 + 1 | 0;
                                   $22_1 = HEAP32[$2_1 >> 2];
                                   $2_1 = $2_1 - 4 | 0;
                                   if (!$22_1) {
                                    continue
                                   }
                                   break;
                                  };
                                  if ($0_1 >>> 0 >= $1_1 >>> 0) {
                                   continue
                                  }
                                  $11_1 = $0_1 + 1 | 0;
                                  while (1) {
                                   $2_1 = $11_1 << 3;
                                   $0_1 = $2_1 + $6_1 | 0;
                                   HEAPF64[$0_1 >> 3] = HEAP32[($11_1 + $19_1 << 2) + 1058004 >> 2];
                                   HEAPF64[$2_1 + ($6_1 + 320 | 0) >> 3] = HEAPF64[$40_1 >> 3] * HEAPF64[$0_1 >> 3] + 0.0;
                                   if ($1_1 >>> 0 <= $11_1 >>> 0) {
                                    continue label26
                                   }
                                   $0_1 = ($1_1 >>> 0 > $11_1 >>> 0) + $11_1 | 0;
                                   $11_1 = $0_1;
                                   if ($0_1 >>> 0 <= $1_1 >>> 0) {
                                    continue
                                   }
                                   break;
                                  };
                                  continue;
                                 }
                                 break;
                                };
                                block182 : {
                                 block184 : {
                                  block183 : {
                                   $2_1 = 0 - $5_1 | 0;
                                   if (($2_1 | 0) <= 1023) {
                                    if (($2_1 | 0) >= -1022) {
                                     break block182
                                    }
                                    $13_1 = $13_1 * 2.004168360008973e-292;
                                    if ($2_1 >>> 0 <= 4294965304) {
                                     break block183
                                    }
                                    $2_1 = 969 - $5_1 | 0;
                                    break block182;
                                   }
                                   $13_1 = $13_1 * 8988465674311579538646525.0e283;
                                   if ($2_1 >>> 0 > 2046) {
                                    break block184
                                   }
                                   $2_1 = -1023 - $5_1 | 0;
                                   break block182;
                                  }
                                  $13_1 = $13_1 * 2.004168360008973e-292;
                                  $2_1 = ($2_1 >>> 0 <= 4294964336 ? -2960 : $2_1) + 1938 | 0;
                                  break block182;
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
                                 $5_1 = $7_1;
                                 $0_1 = $0_1 + 1 | 0;
                                }
                                HEAP32[($6_1 + 480 | 0) + ($0_1 << 2) >> 2] = Math_abs($13_1) < 2147483647.0 ? ~~$13_1 : -2147483648;
                               }
                               block186 : {
                                block187 : {
                                 block185 : {
                                  if (($5_1 | 0) <= 1023) {
                                   if (($5_1 | 0) < -1022) {
                                    break block185
                                   }
                                   $13_1 = 1.0;
                                   break block186;
                                  }
                                  if ($5_1 >>> 0 > 2046) {
                                   break block187
                                  }
                                  $5_1 = $5_1 - 1023 | 0;
                                  $13_1 = 8988465674311579538646525.0e283;
                                  break block186;
                                 }
                                 if ($5_1 >>> 0 > 4294965304) {
                                  $5_1 = $5_1 + 969 | 0;
                                  $13_1 = 2.004168360008973e-292;
                                  break block186;
                                 }
                                 $5_1 = ($5_1 >>> 0 <= 4294964336 ? -2960 : $5_1) + 1938 | 0;
                                 $13_1 = 0.0;
                                 break block186;
                                }
                                $5_1 = ($5_1 >>> 0 >= 3069 ? 3069 : $5_1) - 2046 | 0;
                                $13_1 = Infinity;
                               }
                               wasm2js_scratch_store_i32(0, 0);
                               wasm2js_scratch_store_i32(1, $5_1 + 1023 << 20);
                               $13_1 = $13_1 * +wasm2js_scratch_load_f64();
                               if ($0_1 & 1) {
                                $5_1 = $0_1
                               } else {
                                HEAPF64[($6_1 + 320 | 0) + ($0_1 << 3) >> 3] = $13_1 * +HEAP32[($6_1 + 480 | 0) + ($0_1 << 2) >> 2];
                                $13_1 = $13_1 * 5.9604644775390625e-08;
                                $5_1 = $0_1 - 1 | 0;
                               }
                               if ($0_1) {
                                $2_1 = ($6_1 + ($5_1 << 3) | 0) + 312 | 0;
                                $1_1 = ($6_1 + ($5_1 << 2) | 0) + 476 | 0;
                                while (1) {
                                 $12_1 = $13_1 * 5.9604644775390625e-08;
                                 HEAPF64[$2_1 >> 3] = $12_1 * +HEAP32[$1_1 >> 2];
                                 HEAPF64[$2_1 + 8 >> 3] = $13_1 * +HEAP32[$1_1 + 4 >> 2];
                                 $2_1 = $2_1 - 16 | 0;
                                 $1_1 = $1_1 - 8 | 0;
                                 $13_1 = $12_1 * 5.9604644775390625e-08;
                                 $17_1 = ($5_1 | 0) != 1;
                                 $5_1 = $5_1 - 2 | 0;
                                 if ($17_1) {
                                  continue
                                 }
                                 break;
                                };
                               }
                               $21_1 = $0_1 + 1 | 0;
                               $24_1 = ($6_1 + 320 | 0) + ($0_1 << 3) | 0;
                               $2_1 = $0_1;
                               while (1) {
                                $5_1 = $2_1;
                                $32_1 = $0_1 - $2_1 | 0;
                                $1_1 = $8_1 >>> 0 < $32_1 >>> 0 ? $8_1 : $32_1;
                                block189 : {
                                 block188 : {
                                  if (!$1_1) {
                                   $13_1 = 0.0;
                                   $1_1 = 0;
                                   break block188;
                                  }
                                  $1_1 = $1_1 + 1 | 0;
                                  $22_1 = $1_1 & 1;
                                  $7_1 = $1_1 & -2;
                                  $13_1 = 0.0;
                                  $2_1 = 0;
                                  $1_1 = 0;
                                  while (1) {
                                   $17_1 = $2_1 + $24_1 | 0;
                                   $13_1 = $13_1 + HEAPF64[$2_1 + 1058272 >> 3] * HEAPF64[$17_1 >> 3] + HEAPF64[$2_1 + 1058280 >> 3] * HEAPF64[$17_1 + 8 >> 3];
                                   $2_1 = $2_1 + 16 | 0;
                                   $1_1 = $1_1 + 2 | 0;
                                   if (($7_1 | 0) != ($1_1 | 0)) {
                                    continue
                                   }
                                   break;
                                  };
                                  if (!$22_1) {
                                   break block189
                                  }
                                 }
                                 $13_1 = $13_1 + HEAPF64[($1_1 << 3) + 1058272 >> 3] * HEAPF64[($6_1 + 320 | 0) + ($1_1 + $5_1 << 3) >> 3];
                                }
                                HEAPF64[($6_1 + 160 | 0) + ($32_1 << 3) >> 3] = $13_1;
                                $24_1 = $24_1 - 8 | 0;
                                $2_1 = $5_1 - 1 | 0;
                                if ($5_1) {
                                 continue
                                }
                                break;
                               };
                               $5_1 = $21_1 & 3;
                               block190 : {
                                if (!$5_1) {
                                 $13_1 = 0.0;
                                 $1_1 = $0_1;
                                 break block190;
                                }
                                $2_1 = ($6_1 + 160 | 0) + ($0_1 << 3) | 0;
                                $13_1 = 0.0;
                                $1_1 = $0_1;
                                while (1) {
                                 $1_1 = $1_1 - 1 | 0;
                                 $13_1 = $13_1 + HEAPF64[$2_1 >> 3];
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
                               HEAPF64[$40_1 + 8 >> 3] = $16_1 ? -$13_1 : $13_1;
                               global$0 = $6_1 + 560 | 0;
                               $0_1 = $45_1 & 7;
                               if (($41_1 | 0) >= 0) {
                                $13_1 = HEAPF64[$40_1 + 8 >> 3];
                                break block162;
                               }
                               $0_1 = 0 - $0_1 | 0;
                               $13_1 = -HEAPF64[$40_1 + 8 >> 3];
                              }
                              switch (($0_1 & 3) - 1 | 0) {
                              case 0:
                               break block191;
                              case 1:
                               break block192;
                              case 2:
                               break block193;
                              default:
                               break block194;
                              };
                             }
                             $9_1 = Math_fround($9_1 - $9_1);
                             break block195;
                            }
                            $15_1 = $13_1 * $13_1;
                            $12_1 = $13_1 * $15_1;
                            $9_1 = Math_fround($12_1 * ($15_1 * $15_1) * ($15_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($13_1 + $12_1 * ($15_1 * .008333329385889463 + -.16666666641626524)));
                            break block195;
                           }
                           $15_1 = $13_1 * $13_1;
                           $12_1 = $15_1 * $15_1;
                           $9_1 = Math_fround($15_1 * -.499999997251031 + 1.0 + $12_1 * .04166662332373906 + $15_1 * $12_1 * ($15_1 * 2.439044879627741e-05 + -.001388676377460993));
                           break block195;
                          }
                          $15_1 = $13_1 * $13_1;
                          $12_1 = $15_1 * -$13_1;
                          $9_1 = Math_fround($12_1 * ($15_1 * $15_1) * ($15_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($12_1 * ($15_1 * .008333329385889463 + -.16666666641626524) - $13_1));
                          break block195;
                         }
                         $15_1 = $13_1 * $13_1;
                         $12_1 = $15_1 * $15_1;
                         $9_1 = Math_fround(-Math_fround($15_1 * -.499999997251031 + 1.0 + $12_1 * .04166662332373906 + $15_1 * $12_1 * ($15_1 * 2.439044879627741e-05 + -.001388676377460993)));
                         break block195;
                        }
                        if ($0_1 >>> 0 > 1085271519) {
                         break block196
                        }
                        if (($41_1 | 0) >= 0) {
                         $15_1 = $12_1 + -4.71238898038469;
                         $35_1 = $15_1 * $15_1;
                         $12_1 = $15_1 * $35_1;
                         $9_1 = Math_fround($12_1 * ($35_1 * $35_1) * ($35_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($15_1 + $12_1 * ($35_1 * .008333329385889463 + -.16666666641626524)));
                         break block195;
                        }
                        $15_1 = -4.71238898038469 - $12_1;
                        $35_1 = $15_1 * $15_1;
                        $12_1 = $15_1 * $35_1;
                        $9_1 = Math_fround($12_1 * ($35_1 * $35_1) * ($35_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($15_1 + $12_1 * ($35_1 * .008333329385889463 + -.16666666641626524)));
                        break block195;
                       }
                       if ($0_1 >>> 0 > 1075235811) {
                        break block197
                       }
                       if (($41_1 | 0) >= 0) {
                        $15_1 = 1.5707963267948966 - $12_1;
                        $35_1 = $15_1 * $15_1;
                        $12_1 = $15_1 * $35_1;
                        $9_1 = Math_fround($12_1 * ($35_1 * $35_1) * ($35_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($15_1 + $12_1 * ($35_1 * .008333329385889463 + -.16666666641626524)));
                        break block195;
                       }
                       $15_1 = $12_1 + 1.5707963267948966;
                       $35_1 = $15_1 * $15_1;
                       $12_1 = $15_1 * $35_1;
                       $9_1 = Math_fround($12_1 * ($35_1 * $35_1) * ($35_1 * 2.718311493989822e-06 + -1.9839334836096632e-04) + ($15_1 + $12_1 * ($35_1 * .008333329385889463 + -.16666666641626524)));
                       break block195;
                      }
                      if ($0_1 >>> 0 >= 964689920) {
                       $15_1 = $12_1 * $12_1;
                       $12_1 = $15_1 * $15_1;
                       $9_1 = Math_fround($15_1 * -.499999997251031 + 1.0 + $12_1 * .04166662332373906 + $15_1 * $12_1 * ($15_1 * 2.439044879627741e-05 + -.001388676377460993));
                       break block195;
                      }
                      HEAPF32[$40_1 + 8 >> 2] = $9_1 + Math_fround(1329227995784915872903807.0e12);
                      $9_1 = Math_fround(1.0);
                      break block195;
                     }
                     $12_1 = (($41_1 | 0) >= 0 ? -6.283185307179586 : 6.283185307179586) + $12_1;
                     $15_1 = $12_1 * $12_1;
                     $12_1 = $15_1 * $15_1;
                     $9_1 = Math_fround($15_1 * -.499999997251031 + 1.0 + $12_1 * .04166662332373906 + $15_1 * $12_1 * ($15_1 * 2.439044879627741e-05 + -.001388676377460993));
                     break block195;
                    }
                    $12_1 = (($41_1 | 0) >= 0 ? -3.141592653589793 : 3.141592653589793) + $12_1;
                    $15_1 = $12_1 * $12_1;
                    $12_1 = $15_1 * $15_1;
                    $9_1 = Math_fround(-Math_fround($15_1 * -.499999997251031 + 1.0 + $12_1 * .04166662332373906 + $15_1 * $12_1 * ($15_1 * 2.439044879627741e-05 + -.001388676377460993)));
                   }
                   global$0 = $40_1 + 16 | 0;
                   $18_1 = Math_fround(Math_fround($9_1 + $9_1) + $18_1);
                  }
                  HEAPF32[$37_1 >> 2] = $18_1;
                  block200 : {
                   block198 : {
                    if (!($23_1 > Math_fround(0.0) & $18_1 > Math_fround(288.0))) {
                     if ($31_1 < Math_fround(-16.0)) {
                      break block157
                     }
                     if ($31_1 > Math_fround(1096.0)) {
                      break block157
                     }
                     $5_1 = HEAP32[$4_1 + 8 >> 2];
                     if ($14_1 >>> 0 >= $5_1 >>> 0) {
                      break block198
                     }
                     block202 : {
                      block199 : {
                       block201 : {
                        $0_1 = HEAP32[$4_1 + 4 >> 2] + $20_1 | 0;
                        switch (HEAPU8[$0_1 + 35 | 0] - 6 | 0) {
                        case 0:
                         break block199;
                        case 4:
                         break block201;
                        default:
                         break block200;
                        };
                       }
                       if ($10_1) {
                        break block202
                       }
                       break block200;
                      }
                      if (!(HEAPU16[$0_1 + 32 >> 1] != 0 & $10_1)) {
                       break block200
                      }
                     }
                     $23_1 = Math_fround(HEAPF32[$0_1 >> 2] - $34_1);
                     $9_1 = Math_fround(Math_abs($23_1));
                     if (!($9_1 < Math_fround(170.0))) {
                      break block200
                     }
                     if (!($9_1 > Math_fround(6.0))) {
                      break block200
                     }
                     $9_1 = Math_fround(Math_fround((wasm2js_scratch_store_i32(2, (wasm2js_scratch_store_f32($23_1), wasm2js_scratch_load_i32(2)) & -2147483648 | 1065353216), wasm2js_scratch_load_f32()) * Math_fround(1.899999976158142)) + HEAPF32[$42_1 >> 2]);
                     $9_1 = $9_1 < Math_fround(44.0) ? Math_fround(44.0) : $9_1;
                     HEAPF32[$42_1 >> 2] = $9_1 > Math_fround(1036.0) ? Math_fround(1036.0) : $9_1;
                     break block200;
                    }
                    HEAP16[$59_1 >> 1] = 0;
                    $12($4_1, 4, $31_1, Math_fround(292.0), 12);
                    break block152;
                   }
                   $100($14_1, $5_1, 1051152);
                   wasm2js_trap();
                  }
                  if (HEAPU16[$0_1 + 32 >> 1] == 1) {
                   $13($4_1, 1051168, 5);
                   $0_1 = HEAPU8[$4_1 + 352 | 0];
                   HEAP8[$4_1 + 352 | 0] = $0_1 >>> 0 <= 4 ? 4 : $0_1;
                   $5_1 = HEAP32[$4_1 + 8 >> 2];
                  }
                  block215 : {
                   block214 : {
                    block203 : {
                     if ($5_1 >>> 0 > $14_1 >>> 0) {
                      $26_1 = HEAP32[$4_1 + 4 >> 2] + $20_1 | 0;
                      $7_1 = HEAPU8[$26_1 + 34 | 0];
                      $22_1 = 1 - $7_1 | 0;
                      if ($22_1 >>> 0 > 1) {
                       break block203
                      }
                      if (HEAPU16[$26_1 + 32 >> 1]) {
                       break block152
                      }
                      $17_1 = $26_1 + 37 | 0;
                      if (HEAPU8[$17_1 | 0]) {
                       break block152
                      }
                      $8_1 = $26_1 + 36 | 0;
                      $10_1 = HEAPU8[$8_1 | 0];
                      if (!$10_1) {
                       break block152
                      }
                      $1_1 = Math_imul($22_1, 100) + $39_1 | 0;
                      if (HEAPU16[$1_1 + 56 >> 1]) {
                       break block152
                      }
                      $60_1 = HEAPF32[$26_1 >> 2];
                      $21_1 = HEAPU8[$26_1 + 38 | 0];
                      $32_1 = HEAPU8[$26_1 + 35 | 0];
                      $5_1 = HEAP32[$26_1 + 24 >> 2];
                      $34_1 = HEAPF32[$26_1 + 20 >> 2];
                      $31_1 = HEAPF32[$26_1 + 16 >> 2];
                      $23_1 = HEAPF32[$26_1 + 8 >> 2];
                      $9_1 = HEAPF32[$26_1 + 4 >> 2];
                      $0_1 = HEAPU8[$1_1 + 90 | 0];
                      block204 : {
                       if ($0_1 >>> 0 > 22) {
                        break block204
                       }
                       if (1 << $0_1 & 6316032) {
                        break block152
                       }
                       if (($0_1 | 0) != 12) {
                        break block204
                       }
                       if (HEAPU8[$1_1 + 96 | 0]) {
                        break block152
                       }
                       if (HEAPU8[$1_1 + 72 | 0] > 3) {
                        break block152
                       }
                      }
                      if (Math_fround(Math_abs(Math_fround($60_1 - HEAPF32[$1_1 >> 2]))) > Math_fround(Math_fround($31_1 * Math_fround(.5)) + Math_fround(20.0))) {
                       break block152
                      }
                      $18_1 = $9_1;
                      $61_1 = HEAPF32[$1_1 + 4 >> 2];
                      $9_1 = $34($1_1);
                      if (Math_fround(Math_abs(Math_fround($18_1 - Math_fround($61_1 - Math_fround($9_1 * Math_fround(.5)))))) > Math_fround(Math_fround($34_1 + $9_1) * Math_fround(.5))) {
                       break block152
                      }
                      $16_1 = 5132447 >>> $32_1 | $32_1 >>> 0 > 23;
                      block212 : {
                       block210 : {
                        block209 : {
                         block213 : {
                          block208 : {
                           block211 : {
                            block205 : {
                             switch ($32_1 - 9 | 0) {
                             default:
                              if (($10_1 | 0) == 1) {
                               break block208
                              }
                              if ($16_1 & 1) {
                               break block209
                              }
                              $18_1 = Math_fround(1.7999999523162842);
                              break block210;
                             case 1:
                              $0_1 = ($10_1 | 0) != 1;
                              break block211;
                             case 0:
                              break block205;
                             };
                            }
                            $0_1 = $31_1 < Math_fround(92.0);
                           }
                           $18_1 = $0_1 ? Math_fround(0.0) : Math_fround(1.7999999523162842);
                           $1_1 = $16_1 ^ 1 | $0_1;
                           if (($10_1 | 0) != 1) {
                            if (!($1_1 & 1)) {
                             break block209
                            }
                            $1_1 = 0;
                            break block212;
                           }
                           if ($1_1 & 1) {
                            $1_1 = $0_1 ^ 1;
                            break block212;
                           }
                           $1_1 = 1;
                           if (!($21_1 & 1)) {
                            break block213
                           }
                           break block214;
                          }
                          $1_1 = 1;
                          if (!($16_1 & 1)) {
                           $0_1 = 0;
                           $18_1 = Math_fround(1.7999999523162842);
                           break block212;
                          }
                          if ($21_1 & 1) {
                           break block214
                          }
                         }
                         $1_1 = 0;
                         $18_1 = Math_fround(4.599999904632568);
                         $9_1 = Math_fround(-7.0);
                         $2_1 = 21;
                         break block215;
                        }
                        $18_1 = $21_1 & 1 ? Math_fround(2.5999999046325684) : Math_fround(4.599999904632568);
                       }
                       $1_1 = 0;
                       $0_1 = 0;
                      }
                      $1_1 = $1_1 & $21_1 | ($0_1 | $16_1) ^ 1;
                      $9_1 = $16_1 & 1 ? Math_fround(-7.0) : Math_fround(-8.399999618530273);
                      $2_1 = $21_1 & 1 ? 30 : 21;
                      break block215;
                     }
                     $100($14_1, $5_1, 1051240);
                     wasm2js_trap();
                    }
                    $100($22_1, 2, 1051256);
                    wasm2js_trap();
                   }
                   $18_1 = Math_fround(8.600000381469727);
                   $9_1 = Math_fround(-7.0);
                   $2_1 = 30;
                  }
                  HEAP32[$58_1 >> 2] = 0;
                  HEAP32[$58_1 + 4 >> 2] = 0;
                  HEAP32[$58_1 + 8 >> 2] = 0;
                  HEAP32[$58_1 + 12 >> 2] = 0;
                  $0_1 = $10_1 - 1 | 0;
                  HEAP8[$8_1 | 0] = $0_1;
                  HEAP8[$17_1 | 0] = 9;
                  HEAP32[$3_1 + 252 >> 2] = 0;
                  HEAP32[$3_1 + 224 >> 2] = $5_1;
                  HEAP8[$3_1 + 264 | 0] = $21_1;
                  HEAP16[$3_1 + 258 >> 1] = 15;
                  HEAP16[$3_1 + 260 >> 1] = 0;
                  HEAP16[$3_1 + 256 >> 1] = $2_1;
                  HEAPF32[$3_1 + 248 >> 2] = $9_1;
                  HEAPF32[$3_1 + 244 >> 2] = $18_1;
                  HEAP8[$3_1 + 263 | 0] = 1;
                  HEAP8[$3_1 + 262 | 0] = $1_1 & 1;
                  block216 : {
                   if ($0_1 & 255) {
                    break block216
                   }
                   if (!($16_1 & ($32_1 | 0) != 7)) {
                    break block216
                   }
                   HEAP16[$26_1 + 28 >> 1] = 0;
                  }
                  block217 : {
                   if (($32_1 | 0) != 7) {
                    if (($32_1 | 0) != 15 & ($32_1 | 0) != 20) {
                     break block217
                    }
                    HEAP16[$26_1 + 28 >> 1] = 8;
                    break block217;
                   }
                   HEAP8[$8_1 | 0] = 0;
                  }
                  $0_1 = HEAP32[($3_1 + 16 | 0) + ($22_1 << 2) >> 2];
                  HEAPF32[$3_1 + 128 >> 2] = $23_1;
                  HEAP32[$3_1 + 124 >> 2] = $16_1 & 1;
                  HEAPF32[$3_1 + 120 >> 2] = $60_1;
                  if (!$37($4_1, $7_1, $22_1, $3_1 + 224 | 0, $0_1, $3_1 + 120 | 0)) {
                   break block152
                  }
                  $0_1 = HEAP32[$4_1 + 8 >> 2];
                  if ($0_1 >>> 0 > $14_1 >>> 0) {
                   HEAP16[(HEAP32[$4_1 + 4 >> 2] + $20_1 | 0) + 28 >> 1] = 0;
                   break block152;
                  }
                  $100($14_1, $0_1, 1051272);
                  wasm2js_trap();
                 }
                 HEAP16[$59_1 >> 1] = 0;
                }
                $20_1 = $20_1 + 40 | 0;
                $14_1 = $14_1 + 1 | 0;
                if (($36_1 | 0) != ($14_1 | 0)) {
                 continue
                }
                break;
               };
              }
              $0_1 = 0;
              $5_1 = HEAP32[$4_1 + 8 >> 2];
              if ($5_1) {
               block218 : {
                $2_1 = HEAP32[$4_1 + 4 >> 2];
                $1_1 = $2_1 + 68 | 0;
                while (1) {
                 if (!HEAPU16[$1_1 - 40 >> 1]) {
                  if ($5_1 >>> 0 > $0_1 + 1 >>> 0) {
                   $10_1 = $5_1 + ($0_1 ^ -1) | 0;
                   while (1) {
                    if (HEAPU16[$1_1 >> 1]) {
                     $124($2_1 + Math_imul($0_1, 40) | 0, $1_1 - 28 | 0, 40);
                     $0_1 = $0_1 + 1 | 0;
                    }
                    $1_1 = $1_1 + 40 | 0;
                    $10_1 = $10_1 - 1 | 0;
                    if ($10_1) {
                     continue
                    }
                    break;
                   };
                  }
                  HEAP32[$4_1 + 8 >> 2] = $0_1;
                  break block218;
                 }
                 $1_1 = $1_1 + 40 | 0;
                 $0_1 = $0_1 + 1 | 0;
                 if (($5_1 | 0) != ($0_1 | 0)) {
                  continue
                 }
                 break;
                };
               }
              }
              if (HEAPU8[$4_1 + 343 | 0] != 3) {
               $2_1 = HEAP32[$4_1 + 320 >> 2];
               HEAP32[$4_1 + 320 >> 2] = $2_1 - (($2_1 | 0) != 0);
               $1_1 = HEAP32[$4_1 + 236 >> 2];
               $0_1 = HEAP32[$4_1 + 136 >> 2];
               block219 : {
                if ($2_1 >>> 0 < 2) {
                 break block219
                }
                if (($0_1 | 0) <= 0) {
                 break block219
                }
                if (($1_1 | 0) > 0) {
                 break block10
                }
               }
               $7_1 = ($0_1 | 0) <= 0;
               $8_1 = ($1_1 | 0) <= 0;
               $0_1 = 0;
               $20_1 = global$0 - 16 | 0;
               global$0 = $20_1;
               HEAP16[$4_1 + 336 >> 1] = 130;
               HEAP8[$4_1 + 344 | 0] = 2;
               HEAP32[$4_1 + 8 >> 2] = 0;
               $5_1 = 176;
               while (1) {
                HEAP16[$4_1 + $5_1 >> 1] = 0;
                $5_1 = $5_1 + 100 | 0;
                if (($5_1 | 0) != 376) {
                 continue
                }
                break;
               };
               block234 : {
                block233 : {
                 block230 : {
                  block232 : {
                   block225 : {
                    if ($7_1 | $8_1) {
                     $17_1 = $4_1 + 120 | 0;
                     HEAP8[$4_1 + 352 | 0] = 16;
                     HEAP16[$4_1 + 350 >> 1] = 12302;
                     $13($4_1, 1050949, 2);
                     HEAP16[$20_1 + 8 >> 1] = $7_1 | ($8_1 ? 256 : 0);
                     $2_1 = $20_1 + 8 | 0;
                     $5_1 = 0;
                     while (1) {
                      if (HEAPU8[$2_1 + $5_1 | 0]) {
                       $1_1 = $17_1 + Math_imul($5_1, 100) | 0;
                       HEAP16[$1_1 + 92 >> 1] = 0;
                       HEAP8[$1_1 + 70 | 0] = 0;
                       HEAP16[$1_1 + 50 >> 1] = 0;
                       HEAP16[$1_1 + 52 >> 1] = 0;
                       HEAP8[$1_1 + 90 | 0] = 14;
                       HEAP8[$1_1 + 73 | 0] = 0;
                       HEAP32[$1_1 + 32 >> 2] = HEAP32[$1_1 + 32 >> 2] + 1;
                      }
                      $5_1 = 1;
                      $1_1 = $0_1;
                      $0_1 = 1;
                      if (!$1_1) {
                       continue
                      }
                      break;
                     };
                     block228 : {
                      block224 : {
                       block227 : {
                        block226 : {
                         block220 : {
                          if (!$7_1) {
                           if (!$8_1) {
                            break block220
                           }
                           HEAP8[$4_1 + 195 | 0] = HEAPU8[$4_1 + 195 | 0] + 1;
                           block222 : {
                            block223 : {
                             block221 : {
                              $2_1 = HEAP32[$4_1 + 136 >> 2] == HEAP32[$4_1 + 140 >> 2];
                              $5_1 = $2_1 ? 13 : 5;
                              if ($5_1 >>> 0 <= 2147483647) {
                               if ($5_1) {
                                break block221
                               }
                               HEAP32[$20_1 + 8 >> 2] = 1;
                               HEAP32[$20_1 + 4 >> 2] = 0;
                               $0_1 = 0;
                               break block222;
                              }
                              HEAP32[$20_1 + 4 >> 2] = 0;
                              break block223;
                             }
                             $0_1 = $62($5_1, 1);
                             if (!$0_1) {
                              HEAP32[$20_1 + 8 >> 2] = $5_1;
                              HEAP32[$20_1 + 4 >> 2] = 1;
                              break block223;
                             }
                             HEAP32[$20_1 + 8 >> 2] = $0_1;
                             HEAP32[$20_1 + 4 >> 2] = $5_1;
                             $0_1 = 0;
                             break block222;
                            }
                            $0_1 = 1;
                           }
                           HEAP32[$20_1 >> 2] = $0_1;
                           $1_1 = HEAP32[$20_1 + 4 >> 2];
                           if (HEAP32[$20_1 >> 2] == 1) {
                            break block224
                           }
                           $0_1 = HEAP32[$20_1 + 8 >> 2];
                           if ($5_1) {
                            $124($0_1, $2_1 ? 1050956 : 1050951, $5_1)
                           }
                           $4($4_1 + 24 | 0, 1, 1);
                           HEAP32[$4_1 + 32 >> 2] = $5_1;
                           HEAP32[$4_1 + 28 >> 2] = $0_1;
                           HEAP32[$4_1 + 24 >> 2] = $1_1;
                           HEAP32[$4_1 + 328 >> 2] = (HEAP32[$4_1 + 328 >> 2] + (HEAP32[$4_1 + 136 >> 2] + ($2_1 ? 2500 : 1e3) | 0) | 0) + Math_imul(HEAPU32[$4_1 + 320 >> 2] / 60 | 0, 10);
                           break block225;
                          }
                          if ($8_1) {
                           break block226
                          }
                         }
                         HEAP8[$4_1 + 295 | 0] = HEAPU8[$4_1 + 295 | 0] + 1;
                         $1_1 = $62(5, 1);
                         if (!$1_1) {
                          break block227
                         }
                         HEAP8[$1_1 + 4 | 0] = HEAPU8[1050955];
                         $0_1 = HEAPU8[1050951] | HEAPU8[1050952] << 8 | (HEAPU8[1050953] << 16 | HEAPU8[1050954] << 24);
                         HEAP8[$1_1 | 0] = $0_1;
                         HEAP8[$1_1 + 1 | 0] = $0_1 >>> 8;
                         HEAP8[$1_1 + 2 | 0] = $0_1 >>> 16;
                         HEAP8[$1_1 + 3 | 0] = $0_1 >>> 24;
                         $4($4_1 + 24 | 0, 1, 1);
                         HEAP32[$4_1 + 32 >> 2] = 5;
                         HEAP32[$4_1 + 28 >> 2] = $1_1;
                         HEAP32[$4_1 + 24 >> 2] = 5;
                         break block225;
                        }
                        $2_1 = $62(12, 1);
                        if (!$2_1) {
                         break block228
                        }
                        $0_1 = HEAPU8[1050977] | HEAPU8[1050978] << 8 | (HEAPU8[1050979] << 16 | HEAPU8[1050980] << 24);
                        HEAP8[$2_1 + 8 | 0] = $0_1;
                        HEAP8[$2_1 + 9 | 0] = $0_1 >>> 8;
                        HEAP8[$2_1 + 10 | 0] = $0_1 >>> 16;
                        HEAP8[$2_1 + 11 | 0] = $0_1 >>> 24;
                        $1_1 = HEAPU8[1050973] | HEAPU8[1050974] << 8 | (HEAPU8[1050975] << 16 | HEAPU8[1050976] << 24);
                        $0_1 = HEAPU8[1050969] | HEAPU8[1050970] << 8 | (HEAPU8[1050971] << 16 | HEAPU8[1050972] << 24);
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
                        break block225;
                       }
                       $85(1, 5);
                       wasm2js_trap();
                      }
                      $85($1_1, HEAP32[$20_1 + 8 >> 2]);
                      wasm2js_trap();
                     }
                     $85(1, 12);
                     wasm2js_trap();
                    }
                    block231 : {
                     block229 : {
                      $0_1 = HEAP32[$4_1 + 140 >> 2];
                      $1_1 = (Math_imul(HEAP32[$4_1 + 136 >> 2], 1e3) | 0) / ((($0_1 | 0) <= 1 ? 1 : $0_1) | 0) | 0;
                      $0_1 = HEAP32[$4_1 + 240 >> 2];
                      $0_1 = (Math_imul(HEAP32[$4_1 + 236 >> 2], 1e3) | 0) / ((($0_1 | 0) <= 1 ? 1 : $0_1) | 0) | 0;
                      if (($1_1 | 0) <= ($0_1 | 0)) {
                       if (($0_1 | 0) > ($1_1 | 0)) {
                        break block229
                       }
                       $0_1 = $62(4, 1);
                       if (!$0_1) {
                        break block230
                       }
                       HEAP8[$0_1 | 0] = 68;
                       HEAP8[$0_1 + 1 | 0] = 82;
                       HEAP8[$0_1 + 2 | 0] = 65;
                       HEAP8[$0_1 + 3 | 0] = 87;
                       $4($4_1 + 24 | 0, 1, 1);
                       HEAP32[$4_1 + 32 >> 2] = 4;
                       HEAP32[$4_1 + 28 >> 2] = $0_1;
                       HEAP32[$4_1 + 24 >> 2] = 4;
                       break block231;
                      }
                      HEAP8[$4_1 + 310 | 0] = 14;
                      HEAP16[$4_1 + 312 >> 1] = 0;
                      HEAP8[$4_1 + 290 | 0] = 0;
                      HEAP16[$4_1 + 270 >> 1] = 0;
                      HEAP16[$4_1 + 272 >> 1] = 0;
                      HEAP8[$4_1 + 293 | 0] = 0;
                      HEAP8[$4_1 + 195 | 0] = HEAPU8[$4_1 + 195 | 0] + 1;
                      HEAP32[$4_1 + 252 >> 2] = HEAP32[$4_1 + 252 >> 2] + 1;
                      $2_1 = $62(14, 1);
                      if (!$2_1) {
                       break block232
                      }
                      $1_1 = HEAPU8[1050945] | HEAPU8[1050946] << 8 | (HEAPU8[1050947] << 16 | HEAPU8[1050948] << 24);
                      $0_1 = HEAPU8[1050941] | HEAPU8[1050942] << 8 | (HEAPU8[1050943] << 16 | HEAPU8[1050944] << 24);
                      HEAP8[$2_1 + 6 | 0] = $0_1;
                      HEAP8[$2_1 + 7 | 0] = $0_1 >>> 8;
                      HEAP8[$2_1 + 8 | 0] = $0_1 >>> 16;
                      HEAP8[$2_1 + 9 | 0] = $0_1 >>> 24;
                      HEAP8[$2_1 + 10 | 0] = $1_1;
                      HEAP8[$2_1 + 11 | 0] = $1_1 >>> 8;
                      HEAP8[$2_1 + 12 | 0] = $1_1 >>> 16;
                      HEAP8[$2_1 + 13 | 0] = $1_1 >>> 24;
                      $1_1 = HEAPU8[1050939] | HEAPU8[1050940] << 8 | (HEAPU8[1050941] << 16 | HEAPU8[1050942] << 24);
                      $0_1 = HEAPU8[1050935] | HEAPU8[1050936] << 8 | (HEAPU8[1050937] << 16 | HEAPU8[1050938] << 24);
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
                      HEAP32[$4_1 + 328 >> 2] = HEAP32[$4_1 + 328 >> 2] + 800;
                      break block231;
                     }
                     HEAP8[$4_1 + 210 | 0] = 14;
                     HEAP16[$4_1 + 212 >> 1] = 0;
                     HEAP8[$4_1 + 190 | 0] = 0;
                     HEAP16[$4_1 + 170 >> 1] = 0;
                     HEAP16[$4_1 + 172 >> 1] = 0;
                     HEAP8[$4_1 + 193 | 0] = 0;
                     HEAP8[$4_1 + 295 | 0] = HEAPU8[$4_1 + 295 | 0] + 1;
                     HEAP32[$4_1 + 152 >> 2] = HEAP32[$4_1 + 152 >> 2] + 1;
                     $2_1 = $62(15, 1);
                     if (!$2_1) {
                      break block233
                     }
                     $1_1 = HEAPU8[1050931] | HEAPU8[1050932] << 8 | (HEAPU8[1050933] << 16 | HEAPU8[1050934] << 24);
                     $0_1 = HEAPU8[1050927] | HEAPU8[1050928] << 8 | (HEAPU8[1050929] << 16 | HEAPU8[1050930] << 24);
                     HEAP8[$2_1 + 7 | 0] = $0_1;
                     HEAP8[$2_1 + 8 | 0] = $0_1 >>> 8;
                     HEAP8[$2_1 + 9 | 0] = $0_1 >>> 16;
                     HEAP8[$2_1 + 10 | 0] = $0_1 >>> 24;
                     HEAP8[$2_1 + 11 | 0] = $1_1;
                     HEAP8[$2_1 + 12 | 0] = $1_1 >>> 8;
                     HEAP8[$2_1 + 13 | 0] = $1_1 >>> 16;
                     HEAP8[$2_1 + 14 | 0] = $1_1 >>> 24;
                     $1_1 = HEAPU8[1050924] | HEAPU8[1050925] << 8 | (HEAPU8[1050926] << 16 | HEAPU8[1050927] << 24);
                     $0_1 = HEAPU8[1050920] | HEAPU8[1050921] << 8 | (HEAPU8[1050922] << 16 | HEAPU8[1050923] << 24);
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
                    $13($4_1, 1050840, 10);
                   }
                   global$0 = $20_1 + 16 | 0;
                   break block234;
                  }
                  $85(1, 14);
                  wasm2js_trap();
                 }
                 $85(1, 4);
                 wasm2js_trap();
                }
                $85(1, 15);
                wasm2js_trap();
               }
               break block10;
              }
              $10_1 = 0;
              $2_1 = $4_1 + 120 | 0;
              $0_1 = 1;
              while (1) {
               $17_1 = $2_1 + Math_imul($10_1, 100) | 0;
               block235 : {
                if (HEAPU16[$17_1 + 66 >> 1]) {
                 break block235
                }
                $1_1 = HEAPU8[$17_1 + 90 | 0];
                if ($1_1 - 11 >>> 0 < 2) {
                 break block235
                }
                block236 : {
                 switch ($1_1 - 21 | 0) {
                 case 0:
                 case 2:
                  break block235;
                 default:
                  break block236;
                 };
                }
                $1_1 = HEAP32[$17_1 + 16 >> 2];
                $5_1 = HEAP32[$17_1 + 20 >> 2];
                if (($1_1 | 0) >= ($5_1 | 0)) {
                 break block235
                }
                $1_1 = $1_1 + 12 | 0;
                HEAP32[$17_1 + 16 >> 2] = ($1_1 | 0) > ($5_1 | 0) ? $5_1 : $1_1;
               }
               if (HEAP32[$17_1 + 16 >> 2] <= 0) {
                HEAP32[$17_1 + 16 >> 2] = 1
               }
               $10_1 = 1;
               $1_1 = $0_1;
               $0_1 = 0;
               if ($1_1) {
                continue
               }
               break;
              };
              block237 : {
               if (HEAPU32[$4_1 + 324 >> 2] % 6 | 0) {
                break block237
               }
               $0_1 = HEAP32[$4_1 + 144 >> 2] + 1 | 0;
               $0_1 = ($0_1 | 0) > 0 ? $0_1 : 0;
               HEAP32[$4_1 + 144 >> 2] = ($0_1 | 0) >= 100 ? 100 : $0_1;
               $0_1 = HEAPU8[$4_1 + 189 | 0];
               if ($0_1 >>> 0 > 2) {
                break block237
               }
               $0_1 = HEAP32[$4_1 + 148 >> 2] + Math_imul(HEAP32[($0_1 << 2) + 1051384 >> 2], 20) | 0;
               $0_1 = ($0_1 | 0) > 0 ? $0_1 : 0;
               HEAP32[$4_1 + 148 >> 2] = ($0_1 | 0) >= 1e3 ? 1e3 : $0_1;
              }
              break block10;
             }
             $35($4_1, 0);
             $35($4_1, 1);
             $31($4_1);
             break block10;
            }
            $0_1 = 170;
            while (1) {
             $1_1 = $0_1 + $4_1 | 0;
             $2_1 = HEAPU16[$1_1 >> 1] + 1 | 0;
             HEAP16[$1_1 >> 1] = $2_1 >>> 0 >= 65535 ? 65535 : $2_1;
             $0_1 = $0_1 + 100 | 0;
             if (($0_1 | 0) != 370) {
              continue
             }
             break;
            };
            $0_1 = HEAPU16[$4_1 + 336 >> 1];
            HEAP16[$4_1 + 336 >> 1] = $0_1 - (($0_1 | 0) != 0);
            if ($0_1 >>> 0 > 1) {
             break block10
            }
            $0_1 = HEAPU8[$4_1 + 343 | 0] == 2 ? 1 : 2;
            if ($0_1 >>> 0 > HEAPU8[$4_1 + 195 | 0]) {
             block239 : {
              if ($0_1 >>> 0 > HEAPU8[$4_1 + 295 | 0]) {
               $0_1 = HEAPU8[$4_1 + 349 | 0] + 1 | 0;
               $1_1 = $0_1 >>> 0 >= 255 ? 255 : $0_1;
               HEAP8[$4_1 + 349 | 0] = $1_1;
               $17_1 = $4_1 + 48 | 0;
               $7_1 = $4_1 + 349 | 0;
               $8_1 = $3_1 + 324 | 3;
               $14_1 = 1;
               while (1) {
                $10_1 = Math_imul($20_1, 100) + $39_1 | 0;
                $0_1 = HEAPU8[$10_1 + 91 | 0];
                block238 : {
                 if ($14_1 & 1) {
                  $9($3_1 + 224 | 0, $0_1);
                  HEAP8[$8_1 | 0] = 0;
                  HEAP8[$8_1 + 1 | 0] = 0;
                  HEAP8[$8_1 + 2 | 0] = 0;
                  HEAP8[$8_1 + 3 | 0] = 0;
                  HEAP8[$8_1 + 3 | 0] = 0;
                  HEAP8[$8_1 + 4 | 0] = 0;
                  HEAP8[$8_1 + 5 | 0] = 0;
                  HEAP8[$8_1 + 6 | 0] = 0;
                  HEAP32[$3_1 + 360 >> 2] = 0;
                  HEAP32[$3_1 + 364 >> 2] = 0;
                  HEAP32[$3_1 + 368 >> 2] = 0;
                  HEAP32[$3_1 + 120 >> 2] = 0;
                  HEAP32[$3_1 + 124 >> 2] = 0;
                  HEAP32[$3_1 + 128 >> 2] = 0;
                  HEAP32[$3_1 + 132 >> 2] = 0;
                  HEAP16[$3_1 + 136 >> 1] = 0;
                  HEAP32[$3_1 + 432 >> 2] = 0;
                  HEAP8[$3_1 + 436 | 0] = 0;
                  HEAP16[$3_1 + 324 >> 1] = 0;
                  HEAP8[$3_1 + 326 | 0] = 0;
                  HEAP32[$3_1 + 448 >> 2] = 0;
                  HEAP16[$3_1 + 452 >> 1] = 0;
                  HEAP8[$3_1 + 420 | 0] = 0;
                  HEAP32[$3_1 + 416 >> 2] = 0;
                  $5_1 = HEAP32[$3_1 + 224 >> 2];
                  $18_1 = Math_fround(420.0);
                  $2_1 = 1;
                  break block238;
                 }
                 $9($3_1 + 224 | 0, $0_1);
                 HEAP8[$8_1 | 0] = 0;
                 HEAP8[$8_1 + 1 | 0] = 0;
                 HEAP8[$8_1 + 2 | 0] = 0;
                 HEAP8[$8_1 + 3 | 0] = 0;
                 HEAP8[$8_1 + 3 | 0] = 0;
                 HEAP8[$8_1 + 4 | 0] = 0;
                 HEAP8[$8_1 + 5 | 0] = 0;
                 HEAP8[$8_1 + 6 | 0] = 0;
                 HEAP32[$3_1 + 360 >> 2] = 0;
                 HEAP32[$3_1 + 364 >> 2] = 0;
                 HEAP32[$3_1 + 368 >> 2] = 0;
                 HEAP32[$3_1 + 120 >> 2] = 0;
                 HEAP32[$3_1 + 124 >> 2] = 0;
                 HEAP32[$3_1 + 128 >> 2] = 0;
                 HEAP32[$3_1 + 132 >> 2] = 0;
                 HEAP16[$3_1 + 136 >> 1] = 0;
                 HEAP32[$3_1 + 432 >> 2] = 0;
                 HEAP8[$3_1 + 436 | 0] = 0;
                 HEAP16[$3_1 + 324 >> 1] = 0;
                 HEAP8[$3_1 + 326 | 0] = 0;
                 HEAP32[$3_1 + 448 >> 2] = 0;
                 HEAP16[$3_1 + 452 >> 1] = 0;
                 HEAP8[$3_1 + 420 | 0] = 0;
                 HEAP32[$3_1 + 416 >> 2] = 0;
                 $5_1 = HEAP32[$3_1 + 224 >> 2];
                 $18_1 = Math_fround(660.0);
                 $2_1 = 255;
                }
                HEAP32[$10_1 + 20 >> 2] = $5_1;
                HEAP32[$10_1 + 16 >> 2] = $5_1;
                HEAP32[$10_1 + 12 >> 2] = 0;
                HEAP32[$10_1 + 4 >> 2] = 1133772800;
                HEAP32[$10_1 + 8 >> 2] = 0;
                HEAPF32[$10_1 >> 2] = $18_1;
                $0_1 = HEAP32[$3_1 + 364 >> 2];
                HEAP32[$10_1 + 32 >> 2] = HEAP32[$3_1 + 360 >> 2];
                HEAP32[$10_1 + 36 >> 2] = $0_1;
                HEAP32[$10_1 + 40 >> 2] = HEAP32[$3_1 + 368 >> 2];
                $5_1 = HEAP32[$3_1 + 124 >> 2];
                $0_1 = HEAP32[$3_1 + 120 >> 2];
                HEAP16[$10_1 + 50 >> 1] = $0_1;
                HEAP16[$10_1 + 52 >> 1] = $0_1 >>> 16;
                HEAP16[$10_1 + 54 >> 1] = $5_1;
                HEAP16[$10_1 + 56 >> 1] = $5_1 >>> 16;
                $5_1 = HEAP32[$3_1 + 132 >> 2];
                $0_1 = HEAP32[$3_1 + 128 >> 2];
                HEAP16[$10_1 + 58 >> 1] = $0_1;
                HEAP16[$10_1 + 60 >> 1] = $0_1 >>> 16;
                HEAP16[$10_1 + 62 >> 1] = $5_1;
                HEAP16[$10_1 + 64 >> 1] = $5_1 >>> 16;
                HEAP16[$10_1 + 66 >> 1] = HEAPU16[$3_1 + 136 >> 1];
                HEAP8[$10_1 + 68 | 0] = $2_1;
                HEAP8[$10_1 + 74 | 0] = HEAPU8[$3_1 + 436 | 0];
                $0_1 = HEAP32[$3_1 + 432 >> 2];
                HEAP16[$10_1 + 70 >> 1] = $0_1;
                HEAP16[$10_1 + 72 >> 1] = $0_1 >>> 16;
                HEAP16[$10_1 + 84 >> 1] = HEAPU16[$3_1 + 332 >> 1];
                $0_1 = HEAP32[$3_1 + 328 >> 2];
                HEAP32[$10_1 + 76 >> 2] = HEAP32[$3_1 + 324 >> 2];
                HEAP32[$10_1 + 80 >> 2] = $0_1;
                $0_1 = HEAP32[$3_1 + 416 >> 2];
                HEAP16[$10_1 + 86 >> 1] = $0_1;
                HEAP16[$10_1 + 88 >> 1] = $0_1 >>> 16;
                HEAP8[$10_1 + 90 | 0] = HEAPU8[$3_1 + 420 | 0];
                HEAP32[$10_1 + 92 >> 2] = HEAP32[$3_1 + 448 >> 2];
                HEAP16[$10_1 + 96 >> 1] = HEAPU16[$3_1 + 452 >> 1];
                $0_1 = $17_1 + Math_imul($20_1, 36) | 0;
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
                $20_1 = 1;
                $0_1 = $14_1 & 1;
                $14_1 = 0;
                if ($0_1) {
                 continue
                }
                break;
               };
               break block239;
              }
              HEAP8[$4_1 + 355 | 0] = 1;
              HEAP8[$4_1 + 344 | 0] = 3;
              $1_1 = $62(6, 1);
              if ($1_1) {
               $0_1 = HEAPU8[1051089] | HEAPU8[1051090] << 8;
               HEAP8[$1_1 + 4 | 0] = $0_1;
               HEAP8[$1_1 + 5 | 0] = $0_1 >>> 8;
               $0_1 = HEAPU8[1051085] | HEAPU8[1051086] << 8 | (HEAPU8[1051087] << 16 | HEAPU8[1051088] << 24);
               HEAP8[$1_1 | 0] = $0_1;
               HEAP8[$1_1 + 1 | 0] = $0_1 >>> 8;
               HEAP8[$1_1 + 2 | 0] = $0_1 >>> 16;
               HEAP8[$1_1 + 3 | 0] = $0_1 >>> 24;
               $4($4_1 + 24 | 0, 1, 1);
               HEAP32[$4_1 + 32 >> 2] = 6;
               HEAP32[$4_1 + 28 >> 2] = $1_1;
               HEAP32[$4_1 + 24 >> 2] = 6;
               $13($4_1, 1051091, 6);
               break block10;
              }
              $85(1, 6);
              wasm2js_trap();
             }
             if (HEAPU8[$4_1 + 341 | 0] == 1) {
              HEAP32[$3_1 + 248 >> 2] = 0;
              HEAP32[$3_1 + 252 >> 2] = 0;
              HEAP32[$3_1 + 240 >> 2] = 1e3;
              HEAP32[$3_1 + 244 >> 2] = 500;
              $2_1 = $4_1 + 148 | 0;
              $0_1 = $3_1 + 240 | 0;
              while (1) {
               $1_1 = $2_1 + $14_1 | 0;
               $5_1 = HEAP32[$1_1 >> 2];
               $8_1 = $1_1;
               $1_1 = HEAP32[$0_1 >> 2];
               HEAP32[$8_1 >> 2] = ($1_1 | 0) > ($5_1 | 0) ? $1_1 : $5_1;
               $0_1 = $0_1 + 4 | 0;
               $14_1 = $14_1 + 100 | 0;
               if (($14_1 | 0) != 200) {
                continue
               }
               break;
              };
              $1_1 = HEAPU8[$7_1 | 0];
             }
             HEAP8[$4_1 + 342 | 0] = 0;
             HEAP32[$4_1 + 20 >> 2] = 0;
             HEAP32[$4_1 + 8 >> 2] = 0;
             HEAP8[$4_1 + 344 | 0] = 0;
             HEAP32[$4_1 + 320 >> 2] = 5940;
             HEAP16[$4_1 + 336 >> 1] = 96;
             block247 : {
              if (($1_1 & 255) >>> 0 <= 2) {
               HEAP32[$3_1 + 468 >> 2] = 1;
               HEAP32[$3_1 + 464 >> 2] = $7_1;
               $17_1 = $3_1 + 224 | 0;
               $5_1 = 0;
               $14_1 = 0;
               $8_1 = global$0 - 16 | 0;
               global$0 = $8_1;
               block246 : {
                block243 : {
                 block245 : {
                  block244 : {
                   $2_1 = $3_1 + 464 | 0;
                   block241 : {
                    block240 : {
                     if ($2_1 & 1) {
                      $0_1 = $2_1 >>> 1 | 0;
                      break block240;
                     }
                     $0_1 = HEAPU8[1048788];
                     if (!$0_1) {
                      break block241
                     }
                     $10_1 = 1048788;
                     while (1) {
                      $7_1 = $10_1 + 1 | 0;
                      block242 : {
                       if ($0_1 << 24 >> 24 < 0) {
                        if (($0_1 & 255) == 128) {
                         $0_1 = HEAPU8[$7_1 | 0] | HEAPU8[$7_1 + 1 | 0] << 8;
                         $5_1 = $0_1 + $5_1 | 0;
                         $10_1 = ($0_1 + $7_1 | 0) + 2 | 0;
                         break block242;
                        }
                        $1_1 = ($0_1 & 3) << 24;
                        $10_1 = (($7_1 + (($1_1 << 5 & 1073741824 | $1_1 << 7) >>> 29 | 0) | 0) + ($0_1 >>> 1 & 2) | 0) + ($0_1 >>> 2 & 2) | 0;
                        $14_1 = !$5_1 | $14_1;
                        break block242;
                       }
                       $0_1 = $0_1 & 255;
                       $10_1 = $0_1 + $7_1 | 0;
                       $5_1 = $0_1 + $5_1 | 0;
                      }
                      $0_1 = HEAPU8[$10_1 | 0];
                      if ($0_1) {
                       continue
                      }
                      break;
                     };
                     $0_1 = 0;
                     if ($5_1 >>> 0 < 16 & $14_1) {
                      break block240
                     }
                     $14_1 = 0;
                     $0_1 = $5_1 << 1;
                     if (($0_1 | 0) < 0) {
                      break block243
                     }
                    }
                    if ($0_1) {
                     break block244
                    }
                   }
                   $10_1 = 1;
                   $0_1 = 0;
                   break block245;
                  }
                  $14_1 = 1;
                  $10_1 = $62($0_1, 1);
                  if (!$10_1) {
                   break block243
                  }
                 }
                 HEAP32[$8_1 + 8 >> 2] = 0;
                 HEAP32[$8_1 + 4 >> 2] = $10_1;
                 HEAP32[$8_1 >> 2] = $0_1;
                 if (!$98($8_1, 1054520, 1048788, $2_1)) {
                  break block246
                 }
                 $0_1 = global$0 - 32 | 0;
                 global$0 = $0_1;
                 HEAP32[$0_1 + 4 >> 2] = 86;
                 HEAP32[$0_1 >> 2] = 1054560;
                 HEAP32[$0_1 + 12 >> 2] = 1054544;
                 HEAP32[$0_1 + 8 >> 2] = $8_1 + 15;
                 HEAP32[$0_1 + 24 >> 2] = $0_1 + 8;
                 HEAP32[$0_1 + 28 >> 2] = 32;
                 HEAP32[$0_1 + 16 >> 2] = $0_1;
                 HEAP32[$0_1 + 20 >> 2] = 34;
                 $96(1049065, $0_1 + 16 | 0, 1054648);
                 wasm2js_trap();
                }
                $85($14_1, $0_1);
                wasm2js_trap();
               }
               HEAP32[$17_1 + 8 >> 2] = HEAP32[$8_1 + 8 >> 2];
               $0_1 = HEAP32[$8_1 + 4 >> 2];
               HEAP32[$17_1 >> 2] = HEAP32[$8_1 >> 2];
               HEAP32[$17_1 + 4 >> 2] = $0_1;
               global$0 = $8_1 + 16 | 0;
               $14_1 = HEAP32[$3_1 + 224 >> 2];
               $0_1 = HEAP32[$3_1 + 228 >> 2];
               $20_1 = HEAP32[$3_1 + 232 >> 2];
               break block247;
              }
              $14_1 = 11;
              $0_1 = $62(11, 1);
              if ($0_1) {
               $1_1 = HEAPU8[1050895] | HEAPU8[1050896] << 8 | (HEAPU8[1050897] << 16 | HEAPU8[1050898] << 24);
               HEAP8[$0_1 + 7 | 0] = $1_1;
               HEAP8[$0_1 + 8 | 0] = $1_1 >>> 8;
               HEAP8[$0_1 + 9 | 0] = $1_1 >>> 16;
               HEAP8[$0_1 + 10 | 0] = $1_1 >>> 24;
               $2_1 = HEAPU8[1050892] | HEAPU8[1050893] << 8 | (HEAPU8[1050894] << 16 | HEAPU8[1050895] << 24);
               $1_1 = HEAPU8[1050888] | HEAPU8[1050889] << 8 | (HEAPU8[1050890] << 16 | HEAPU8[1050891] << 24);
               HEAP8[$0_1 | 0] = $1_1;
               HEAP8[$0_1 + 1 | 0] = $1_1 >>> 8;
               HEAP8[$0_1 + 2 | 0] = $1_1 >>> 16;
               HEAP8[$0_1 + 3 | 0] = $1_1 >>> 24;
               HEAP8[$0_1 + 4 | 0] = $2_1;
               HEAP8[$0_1 + 5 | 0] = $2_1 >>> 8;
               HEAP8[$0_1 + 6 | 0] = $2_1 >>> 16;
               HEAP8[$0_1 + 7 | 0] = $2_1 >>> 24;
               $20_1 = 11;
               break block247;
              }
              $85(1, 11);
              wasm2js_trap();
             }
             $4($4_1 + 24 | 0, 1, 1);
             HEAP32[$4_1 + 32 >> 2] = $20_1;
             HEAP32[$4_1 + 28 >> 2] = $0_1;
             HEAP32[$4_1 + 24 >> 2] = $14_1;
             $13($4_1, 1050840, 10);
             break block10;
            }
            HEAP8[$4_1 + 355 | 0] = 0;
            HEAP8[$4_1 + 344 | 0] = 3;
            $0_1 = $62(8, 1);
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
             $13($4_1, 1051097, 7);
             break block10;
            }
            $85(1, 8);
            wasm2js_trap();
           }
           if (($0_1 & 65535) == 36) {
            $1_1 = $62(6, 1);
            if (!$1_1) {
             break block248
            }
            $0_1 = HEAPU8[1050854] | HEAPU8[1050855] << 8;
            HEAP8[$1_1 + 4 | 0] = $0_1;
            HEAP8[$1_1 + 5 | 0] = $0_1 >>> 8;
            $0_1 = HEAPU8[1050850] | HEAPU8[1050851] << 8 | (HEAPU8[1050852] << 16 | HEAPU8[1050853] << 24);
            HEAP8[$1_1 | 0] = $0_1;
            HEAP8[$1_1 + 1 | 0] = $0_1 >>> 8;
            HEAP8[$1_1 + 2 | 0] = $0_1 >>> 16;
            HEAP8[$1_1 + 3 | 0] = $0_1 >>> 24;
            $4($4_1 + 24 | 0, 1, 1);
            HEAP32[$4_1 + 32 >> 2] = 6;
            HEAP32[$4_1 + 28 >> 2] = $1_1;
            HEAP32[$4_1 + 24 >> 2] = 6;
            $13($4_1, 1050856, 11);
            $0_1 = HEAPU16[$4_1 + 336 >> 1];
           }
           $1_1 = $0_1;
           $0_1 = $0_1 & 65535;
           HEAP16[$4_1 + 336 >> 1] = $1_1 - (($0_1 | 0) != 0);
           if ($0_1 >>> 0 > 1) {
            break block10
           }
           HEAP32[$4_1 + 32 >> 2] = 0;
           HEAP8[$4_1 + 344 | 0] = 1;
          }
          global$0 = $3_1 + 480 | 0;
          break block249;
         }
         $85(1, 6);
         wasm2js_trap();
        }
        $1($50_1 + 4 | 0, $4_1);
        HEAP32[$46_1 >> 2] = HEAP32[$46_1 >> 2] + 1;
        $0_1 = HEAP32[$50_1 + 4 >> 2];
        if (($0_1 | 0) == -1) {
         break block1
        }
       }
       $1_1 = HEAP32[$50_1 + 12 >> 2];
       HEAP32[$62_1 + 4 >> 2] = HEAP32[$50_1 + 8 >> 2];
       HEAP32[$62_1 + 8 >> 2] = $1_1;
       HEAP32[$62_1 >> 2] = $0_1;
       global$0 = $50_1 + 16 | 0;
       break block250;
      }
      $109(1050320);
      wasm2js_trap();
     }
     $85(1, 2);
     wasm2js_trap();
    }
    $69();
    wasm2js_trap();
   }
   $0_1 = $3(HEAP32[$38_1 + 20 >> 2], HEAP32[$38_1 + 24 >> 2]);
   $4($62_1, 1, 1);
  }
  global$0 = $38_1 + 48 | 0;
  return $0_1 | 0;
 }
 
 function $57() {
  return $3(1052392, 21) | 0;
 }
 
 function $58($0_1, $1_1, $2_1, $3_1) {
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
             $2_1 = $63($2_1, $3_1);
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
              if (($5_1 | 0) == HEAP32[264706]) {
               break block5
              }
              if (($5_1 | 0) != HEAP32[264705]) {
               $8_1 = HEAP32[$5_1 + 4 >> 2];
               if ($8_1 & 2) {
                break block4
               }
               $8_1 = $8_1 & -8;
               $4_1 = $8_1 + $4_1 | 0;
               if ($4_1 >>> 0 < $1_1 >>> 0) {
                break block4
               }
               $66($5_1, $8_1);
               $5_1 = $4_1 - $1_1 | 0;
               if ($5_1 >>> 0 >= 16) {
                HEAP32[$6_1 >> 2] = $1_1 | HEAP32[$6_1 >> 2] & 1 | 2;
                $1_1 = $1_1 + $7_1 | 0;
                HEAP32[$1_1 + 4 >> 2] = $5_1 | 3;
                $4_1 = $4_1 + $7_1 | 0;
                HEAP32[$4_1 + 4 >> 2] = HEAP32[$4_1 + 4 >> 2] | 1;
                $67($1_1, $5_1);
                break block6;
               }
               HEAP32[$6_1 >> 2] = $4_1 | HEAP32[$6_1 >> 2] & 1 | 2;
               $1_1 = $4_1 + $7_1 | 0;
               HEAP32[$1_1 + 4 >> 2] = HEAP32[$1_1 + 4 >> 2] | 1;
               break block6;
              }
              $4_1 = $4_1 + HEAP32[264703] | 0;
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
              HEAP32[264705] = $1_1;
              HEAP32[264703] = $5_1;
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
             $67($1_1, $4_1);
             break block6;
            }
            $4_1 = $4_1 + HEAP32[264704] | 0;
            if ($4_1 >>> 0 > $1_1 >>> 0) {
             break block8
            }
            break block4;
           }
           $3_1 = $1_1 >>> 0 > $3_1 >>> 0 ? $3_1 : $1_1;
           if ($3_1) {
            $124($2_1, $0_1, $3_1)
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
           $91(1054276, 46, 1054324);
           wasm2js_trap();
          }
          $91(1054212, 46, 1054260);
          wasm2js_trap();
         }
         $91(1054276, 46, 1054324);
         wasm2js_trap();
        }
        $91(1054212, 46, 1054260);
        wasm2js_trap();
       }
       HEAP32[$6_1 >> 2] = $1_1 | $8_1 & 1 | 2;
       $5_1 = $1_1 + $7_1 | 0;
       $1_1 = $4_1 - $1_1 | 0;
       HEAP32[$5_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[264704] = $1_1;
       HEAP32[264706] = $5_1;
      }
      if (!$7_1) {
       break block4
      }
      break block2;
     }
     $1_1 = $64($3_1);
     if (!$1_1) {
      break block3
     }
     $2_1 = HEAP32[$6_1 >> 2];
     $2_1 = ($2_1 & 3 ? -4 : -8) + ($2_1 & -8) | 0;
     $2_1 = $2_1 >>> 0 > $3_1 >>> 0 ? $3_1 : $2_1;
     if ($2_1) {
      $124($1_1, $0_1, $2_1)
     }
     $2_1 = $1_1;
    }
    $65($0_1);
   }
   $0_1 = $2_1;
  }
  return $0_1;
 }
 
 function $59($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $4_1 = $2_1;
  $2_1 = $1_1 + $2_1 | 0;
  if ($4_1 >>> 0 > $2_1 >>> 0) {
   $85(0, 0);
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
       $1_1 = $58($8_1, $6_1, 1, $2_1);
       break block1;
      }
      if (!$2_1) {
       $1_1 = 1;
       break block2;
      }
      $1_1 = $62($2_1, 1);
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
   $85(HEAP32[$3_1 + 8 >> 2], HEAP32[$3_1 + 12 >> 2]);
   wasm2js_trap();
  }
  $1_1 = HEAP32[$3_1 + 8 >> 2];
  HEAP32[$0_1 >> 2] = $4_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $3_1 + 16 | 0;
 }
 
 function $60($0_1, $1_1, $2_1, $3_1, $4_1) {
  var $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $5_1 = global$0 - 32 | 0;
  global$0 = $5_1;
  $7_1 = HEAP32[264598];
  HEAP32[264598] = $7_1 + 1;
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
          if (HEAPU8[1058372]) {
           break block
          }
          HEAP8[1058372] = 1;
          HEAP32[264592] = HEAP32[264592] + 1;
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
        $6_1 = HEAP32[264595];
        if (($6_1 | 0) < 0) {
         break block1
        }
        $7_1 = $6_1 + 1 | 0;
        if (($6_1 | 0) > ($7_1 | 0)) {
         break block4
        }
        HEAP32[264595] = $7_1;
        if (!HEAP32[264596]) {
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
        FUNCTION_TABLE[HEAP32[HEAP32[264597] + 20 >> 2]](HEAP32[264596], $5_1 + 16 | 0);
        break block5;
       }
       FUNCTION_TABLE[HEAP32[$1_1 + 24 >> 2]]($5_1, $0_1);
       wasm2js_trap();
      }
      $0_1 = HEAP32[264595];
      HEAP32[264595] = $0_1 - 1;
      if (($0_1 | 0) <= 0) {
       break block6
      }
      HEAP8[1058372] = 0;
      if ($3_1) {
       break block7
      }
     }
     wasm2js_trap();
    }
    $0_1 = global$0 - 16 | 0;
    global$0 = $0_1;
    HEAP32[$0_1 + 4 >> 2] = 28;
    HEAP32[$0_1 >> 2] = 1054340;
    HEAP32[$0_1 + 8 >> 2] = $0_1;
    HEAP32[$0_1 + 12 >> 2] = 34;
    $96(1049069, $0_1 + 8 | 0, 1054368);
    wasm2js_trap();
   }
   $96(1054428, 77, 1054468);
   wasm2js_trap();
  }
  wasm2js_trap();
 }
 
 function $61($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP8[1058848] = 1;
 }
 
 function $62($0_1, $1_1) {
  if ($1_1 >>> 0 >= 9) {
   return $63($1_1, $0_1)
  }
  return $64($0_1);
 }
 
 function $63($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0;
  $0_1 = $0_1 >>> 0 <= 16 ? 16 : $0_1;
  block : {
   if (-65587 - $0_1 >>> 0 <= $1_1 >>> 0) {
    break block
   }
   $4_1 = $1_1 >>> 0 < 11 ? 16 : $1_1 + 11 & -8;
   $2_1 = $64(($4_1 + $0_1 | 0) + 12 | 0);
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
     $67($1_1, $2_1);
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
    $67($1_1, $4_1);
   }
   $3_1 = $0_1 + 8 | 0;
  }
  return $3_1;
 }
 
 function $64($0_1) {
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
      $8_1 = HEAP32[264702];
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
          $4_1 = HEAP32[264701];
          $5_1 = $0_1 >>> 0 < 11 ? 16 : $0_1 + 11 & 504;
          $0_1 = $5_1 >>> 3 | 0;
          $1_1 = $4_1 >>> $0_1 | 0;
          if ($1_1 & 3) {
           $6_1 = $0_1 + (($1_1 ^ -1) & 1) | 0;
           $1_1 = $6_1 << 3;
           $0_1 = $1_1 + 1058540 | 0;
           $2_1 = HEAP32[$1_1 + 1058548 >> 2];
           $3_1 = HEAP32[$2_1 + 8 >> 2];
           if (($0_1 | 0) == ($3_1 | 0)) {
            break block3
           }
           HEAP32[$3_1 + 12 >> 2] = $0_1;
           HEAP32[$0_1 + 8 >> 2] = $3_1;
           break block4;
          }
          if (HEAPU32[264703] >= $5_1 >>> 0) {
           break block1
          }
          if ($1_1) {
           break block5
          }
          $0_1 = HEAP32[264702];
          if (!$0_1) {
           break block1
          }
          if ($0_1) {
           $0_1 = 31 - Math_clz32($0_1 - 1 ^ $0_1) | 0
          } else {
           $0_1 = 32
          }
          $1_1 = HEAP32[($0_1 << 2) + 1058396 >> 2];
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
            $1_1 = (HEAP32[$2_1 + 28 >> 2] << 2) + 1058396 | 0;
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
         (wasm2js_i32$0 = 1058804, wasm2js_i32$1 = __wasm_rotl_i32($6_1) & $4_1), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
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
       $2_1 = $1_1 + 1058540 | 0;
       $0_1 = HEAP32[$1_1 + 1058548 >> 2];
       $3_1 = HEAP32[$0_1 + 8 >> 2];
       block12 : {
        if (($2_1 | 0) != ($3_1 | 0)) {
         HEAP32[$3_1 + 12 >> 2] = $2_1;
         HEAP32[$2_1 + 8 >> 2] = $3_1;
         break block12;
        }
        (wasm2js_i32$0 = 1058804, wasm2js_i32$1 = __wasm_rotl_i32($6_1) & $4_1), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
       }
       HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
       $7_1 = $0_1 + $5_1 | 0;
       $6_1 = $1_1 - $5_1 | 0;
       HEAP32[$7_1 + 4 >> 2] = $6_1 | 1;
       HEAP32[$0_1 + $1_1 >> 2] = $6_1;
       $2_1 = HEAP32[264703];
       if ($2_1) {
        $1_1 = HEAP32[264705];
        $4_1 = HEAP32[264701];
        $3_1 = 1 << ($2_1 >>> 3);
        block13 : {
         if (!($4_1 & $3_1)) {
          HEAP32[264701] = $3_1 | $4_1;
          $3_1 = ($2_1 & -8) + 1058540 | 0;
          $4_1 = $3_1;
          break block13;
         }
         $2_1 = $2_1 & -8;
         $4_1 = $2_1 + 1058540 | 0;
         $3_1 = HEAP32[$2_1 + 1058548 >> 2];
        }
        HEAP32[$4_1 + 8 >> 2] = $1_1;
        HEAP32[$3_1 + 12 >> 2] = $1_1;
        HEAP32[$1_1 + 12 >> 2] = $4_1;
        HEAP32[$1_1 + 8 >> 2] = $3_1;
       }
       $0_1 = $0_1 + 8 | 0;
       HEAP32[264705] = $7_1;
       HEAP32[264703] = $6_1;
       break block;
      }
      (wasm2js_i32$0 = 1058808, wasm2js_i32$1 = HEAP32[264702] & __wasm_rotl_i32(HEAP32[$2_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
     }
     block16 : {
      block14 : {
       if ($3_1 >>> 0 >= 16) {
        HEAP32[$2_1 + 4 >> 2] = $5_1 | 3;
        $6_1 = $2_1 + $5_1 | 0;
        HEAP32[$6_1 + 4 >> 2] = $3_1 | 1;
        HEAP32[$3_1 + $6_1 >> 2] = $3_1;
        $1_1 = HEAP32[264703];
        if (!$1_1) {
         break block14
        }
        $0_1 = HEAP32[264705];
        $4_1 = HEAP32[264701];
        $7_1 = 1 << ($1_1 >>> 3);
        block15 : {
         if (!($4_1 & $7_1)) {
          HEAP32[264701] = $4_1 | $7_1;
          $4_1 = ($1_1 & -8) + 1058540 | 0;
          $1_1 = $4_1;
          break block15;
         }
         $4_1 = $1_1 & -8;
         $1_1 = $4_1 + 1058540 | 0;
         $4_1 = HEAP32[$4_1 + 1058548 >> 2];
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
      HEAP32[264705] = $6_1;
      HEAP32[264703] = $3_1;
     }
     $0_1 = $2_1 + 8 | 0;
     if (!$0_1) {
      break block1
     }
     break block;
    }
    $3_1 = 0 - $5_1 | 0;
    $2_1 = HEAP32[($7_1 << 2) + 1058396 >> 2];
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
       $0_1 = HEAP32[($0_1 << 2) + 1058396 >> 2];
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
    $0_1 = HEAP32[264703];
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
      $2_1 = (HEAP32[$1_1 + 28 >> 2] << 2) + 1058396 | 0;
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
     (wasm2js_i32$0 = 1058808, wasm2js_i32$1 = HEAP32[264702] & __wasm_rotl_i32(HEAP32[$1_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
    }
    block26 : {
     if ($3_1 >>> 0 >= 16) {
      HEAP32[$1_1 + 4 >> 2] = $5_1 | 3;
      $0_1 = $1_1 + $5_1 | 0;
      HEAP32[$0_1 + 4 >> 2] = $3_1 | 1;
      HEAP32[$0_1 + $3_1 >> 2] = $3_1;
      if ($3_1 >>> 0 >= 256) {
       $68($0_1, $3_1);
       break block26;
      }
      $2_1 = HEAP32[264701];
      $4_1 = 1 << ($3_1 >>> 3);
      block27 : {
       if (!($2_1 & $4_1)) {
        HEAP32[264701] = $2_1 | $4_1;
        $3_1 = ($3_1 & 248) + 1058540 | 0;
        $2_1 = $3_1;
        break block27;
       }
       $4_1 = $3_1 & 248;
       $2_1 = $4_1 + 1058540 | 0;
       $3_1 = HEAP32[$4_1 + 1058548 >> 2];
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
        $1_1 = HEAP32[264703];
        if ($1_1 >>> 0 < $5_1 >>> 0) {
         $0_1 = HEAP32[264704];
         if ($0_1 >>> 0 <= $5_1 >>> 0) {
          $0_1 = $9_1 + 4 | 0;
          block29 : {
           block28 : {
            $1_1 = $5_1 + 65583 & -65536;
            if (!$1_1) {
             break block28
            }
            $4_1 = HEAPU8[1058849];
            HEAP8[1058849] = 1;
            $2_1 = 1058864;
            if ($1_1 >>> 0 > 55248) {
             break block28
            }
            if ($4_1) {
             break block28
            }
            $3_1 = 55248;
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
          $0_1 = $4_1 + HEAP32[264707] | 0;
          HEAP32[264707] = $0_1;
          $2_1 = HEAP32[264708];
          HEAP32[264708] = $0_1 >>> 0 > $2_1 >>> 0 ? $0_1 : $2_1;
          block31 : {
           block30 : {
            $2_1 = HEAP32[264706];
            if ($2_1) {
             $0_1 = 1058524;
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
            $0_1 = HEAP32[264710];
            if (!($0_1 >>> 0 <= $1_1 >>> 0 ? $0_1 : 0)) {
             HEAP32[264710] = $1_1
            }
            HEAP32[264711] = 4095;
            HEAP32[264634] = $6_1;
            HEAP32[264632] = $4_1;
            HEAP32[264631] = $1_1;
            HEAP32[264638] = 1058540;
            HEAP32[264640] = 1058548;
            HEAP32[264637] = 1058540;
            HEAP32[264642] = 1058556;
            HEAP32[264639] = 1058548;
            HEAP32[264644] = 1058564;
            HEAP32[264641] = 1058556;
            HEAP32[264646] = 1058572;
            HEAP32[264643] = 1058564;
            HEAP32[264648] = 1058580;
            HEAP32[264645] = 1058572;
            HEAP32[264650] = 1058588;
            HEAP32[264647] = 1058580;
            HEAP32[264652] = 1058596;
            HEAP32[264649] = 1058588;
            HEAP32[264654] = 1058604;
            HEAP32[264651] = 1058596;
            HEAP32[264653] = 1058604;
            HEAP32[264656] = 1058612;
            HEAP32[264655] = 1058612;
            HEAP32[264658] = 1058620;
            HEAP32[264657] = 1058620;
            HEAP32[264660] = 1058628;
            HEAP32[264659] = 1058628;
            HEAP32[264662] = 1058636;
            HEAP32[264661] = 1058636;
            HEAP32[264664] = 1058644;
            HEAP32[264663] = 1058644;
            HEAP32[264666] = 1058652;
            HEAP32[264665] = 1058652;
            HEAP32[264668] = 1058660;
            HEAP32[264667] = 1058660;
            HEAP32[264670] = 1058668;
            HEAP32[264672] = 1058676;
            HEAP32[264669] = 1058668;
            HEAP32[264674] = 1058684;
            HEAP32[264671] = 1058676;
            HEAP32[264676] = 1058692;
            HEAP32[264673] = 1058684;
            HEAP32[264678] = 1058700;
            HEAP32[264675] = 1058692;
            HEAP32[264680] = 1058708;
            HEAP32[264677] = 1058700;
            HEAP32[264682] = 1058716;
            HEAP32[264679] = 1058708;
            HEAP32[264684] = 1058724;
            HEAP32[264681] = 1058716;
            HEAP32[264686] = 1058732;
            HEAP32[264683] = 1058724;
            HEAP32[264688] = 1058740;
            HEAP32[264685] = 1058732;
            HEAP32[264690] = 1058748;
            HEAP32[264687] = 1058740;
            HEAP32[264692] = 1058756;
            HEAP32[264689] = 1058748;
            HEAP32[264694] = 1058764;
            HEAP32[264691] = 1058756;
            HEAP32[264696] = 1058772;
            HEAP32[264693] = 1058764;
            HEAP32[264698] = 1058780;
            HEAP32[264695] = 1058772;
            HEAP32[264700] = 1058788;
            HEAP32[264697] = 1058780;
            $0_1 = $1_1 + 15 & -8;
            $2_1 = $0_1 - 8 | 0;
            HEAP32[264706] = $2_1;
            HEAP32[264699] = 1058788;
            $4_1 = $4_1 - 40 | 0;
            $0_1 = ($4_1 + ($1_1 - $0_1 | 0) | 0) + 8 | 0;
            HEAP32[264704] = $0_1;
            HEAP32[$2_1 + 4 >> 2] = $0_1 | 1;
            HEAP32[($1_1 + $4_1 | 0) + 4 >> 2] = 40;
            HEAP32[264709] = 2097152;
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
          $0_1 = HEAP32[264710];
          HEAP32[264710] = $0_1 >>> 0 < $1_1 >>> 0 ? $0_1 : $1_1;
          $3_1 = $1_1 + $4_1 | 0;
          $0_1 = 1058524;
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
           $0_1 = 1058524;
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
           HEAP32[264706] = $3_1;
           $8_1 = $4_1 - 40 | 0;
           $0_1 = ($8_1 + ($1_1 - $0_1 | 0) | 0) + 8 | 0;
           HEAP32[264704] = $0_1;
           HEAP32[$3_1 + 4 >> 2] = $0_1 | 1;
           HEAP32[($1_1 + $8_1 | 0) + 4 >> 2] = 40;
           HEAP32[264709] = 2097152;
           $0_1 = ($7_1 - 32 & -8) - 8 | 0;
           $3_1 = $0_1 >>> 0 < $2_1 + 16 >>> 0 ? $2_1 : $0_1;
           HEAP32[$3_1 + 4 >> 2] = 27;
           $8_1 = HEAP32[264632];
           $11_1 = HEAP32[264631];
           $0_1 = HEAP32[264634];
           $10_1 = $3_1 + 16 | 0;
           HEAP32[$10_1 >> 2] = HEAP32[264633];
           HEAP32[$10_1 + 4 >> 2] = $0_1;
           $0_1 = $3_1 + 8 | 0;
           HEAP32[$0_1 >> 2] = $11_1;
           HEAP32[$0_1 + 4 >> 2] = $8_1;
           HEAP32[264634] = $6_1;
           HEAP32[264632] = $4_1;
           HEAP32[264631] = $1_1;
           HEAP32[264633] = $0_1;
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
            $68($2_1, $0_1);
            break block32;
           }
           $1_1 = HEAP32[264701];
           $4_1 = 1 << ($0_1 >>> 3);
           block37 : {
            if (!($1_1 & $4_1)) {
             HEAP32[264701] = $1_1 | $4_1;
             $0_1 = ($0_1 & 248) + 1058540 | 0;
             $1_1 = $0_1;
             break block37;
            }
            $0_1 = $0_1 & 248;
            $1_1 = $0_1 + 1058540 | 0;
            $0_1 = HEAP32[$0_1 + 1058548 >> 2];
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
          if (HEAP32[264706] == ($3_1 | 0)) {
           break block38
          }
          if (HEAP32[264705] == ($3_1 | 0)) {
           break block39
          }
          $2_1 = HEAP32[$3_1 + 4 >> 2];
          if (($2_1 & 3) == 1) {
           $1_1 = $2_1 & -8;
           $66($3_1, $1_1);
           $5_1 = $1_1 + $5_1 | 0;
           $3_1 = $1_1 + $3_1 | 0;
           $2_1 = HEAP32[$3_1 + 4 >> 2];
          }
          HEAP32[$3_1 + 4 >> 2] = $2_1 & -2;
          HEAP32[$0_1 + 4 >> 2] = $5_1 | 1;
          HEAP32[$0_1 + $5_1 >> 2] = $5_1;
          if ($5_1 >>> 0 >= 256) {
           $68($0_1, $5_1);
           break block40;
          }
          $1_1 = HEAP32[264701];
          $2_1 = 1 << ($5_1 >>> 3);
          block41 : {
           if (!($1_1 & $2_1)) {
            HEAP32[264701] = $1_1 | $2_1;
            $5_1 = ($5_1 & 248) + 1058540 | 0;
            $3_1 = $5_1;
            break block41;
           }
           $1_1 = $5_1 & 248;
           $3_1 = $1_1 + 1058540 | 0;
           $5_1 = HEAP32[$1_1 + 1058548 >> 2];
          }
          HEAP32[$3_1 + 8 >> 2] = $0_1;
          HEAP32[$5_1 + 12 >> 2] = $0_1;
          HEAP32[$0_1 + 12 >> 2] = $3_1;
          HEAP32[$0_1 + 8 >> 2] = $5_1;
          break block40;
         }
         $1_1 = $0_1 - $5_1 | 0;
         HEAP32[264704] = $1_1;
         $0_1 = HEAP32[264706];
         $2_1 = $0_1 + $5_1 | 0;
         HEAP32[264706] = $2_1;
         HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
         HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
         $0_1 = $0_1 + 8 | 0;
         break block;
        }
        $0_1 = HEAP32[264705];
        $2_1 = $1_1 - $5_1 | 0;
        block42 : {
         if ($2_1 >>> 0 <= 15) {
          HEAP32[264705] = 0;
          HEAP32[264703] = 0;
          HEAP32[$0_1 + 4 >> 2] = $1_1 | 3;
          $1_1 = $0_1 + $1_1 | 0;
          HEAP32[$1_1 + 4 >> 2] = HEAP32[$1_1 + 4 >> 2] | 1;
          break block42;
         }
         HEAP32[264703] = $2_1;
         $4_1 = $0_1 + $5_1 | 0;
         HEAP32[264705] = $4_1;
         HEAP32[$4_1 + 4 >> 2] = $2_1 | 1;
         HEAP32[$0_1 + $1_1 >> 2] = $2_1;
         HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
        }
        $0_1 = $0_1 + 8 | 0;
        break block;
       }
       HEAP32[$0_1 + 4 >> 2] = $4_1 + $7_1;
       $0_1 = HEAP32[264706];
       $1_1 = $0_1 + 15 & -8;
       $2_1 = $1_1 - 8 | 0;
       HEAP32[264706] = $2_1;
       $4_1 = $4_1 + HEAP32[264704] | 0;
       $1_1 = ($4_1 + ($0_1 - $1_1 | 0) | 0) + 8 | 0;
       HEAP32[264704] = $1_1;
       HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[($0_1 + $4_1 | 0) + 4 >> 2] = 40;
       HEAP32[264709] = 2097152;
       break block32;
      }
      HEAP32[264706] = $0_1;
      $1_1 = HEAP32[264704] + $5_1 | 0;
      HEAP32[264704] = $1_1;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      break block40;
     }
     HEAP32[264705] = $0_1;
     $1_1 = HEAP32[264703] + $5_1 | 0;
     HEAP32[264703] = $1_1;
     HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
     HEAP32[$0_1 + $1_1 >> 2] = $1_1;
    }
    $0_1 = $4_1 + 8 | 0;
    break block;
   }
   $0_1 = 0;
   $1_1 = HEAP32[264704];
   if ($1_1 >>> 0 <= $5_1 >>> 0) {
    break block
   }
   $1_1 = $1_1 - $5_1 | 0;
   HEAP32[264704] = $1_1;
   $0_1 = HEAP32[264706];
   $2_1 = $0_1 + $5_1 | 0;
   HEAP32[264706] = $2_1;
   HEAP32[$2_1 + 4 >> 2] = $1_1 | 1;
   HEAP32[$0_1 + 4 >> 2] = $5_1 | 3;
   $0_1 = $0_1 + 8 | 0;
  }
  global$0 = $9_1 + 16 | 0;
  return $0_1;
 }
 
 function $65($0_1) {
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
    if (($1_1 | 0) == HEAP32[264705]) {
     if ((HEAP32[$2_1 + 4 >> 2] & 3) != 3) {
      break block
     }
     HEAP32[264703] = $0_1;
     HEAP32[$2_1 + 4 >> 2] = HEAP32[$2_1 + 4 >> 2] & -2;
     HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
     HEAP32[$2_1 >> 2] = $0_1;
     return;
    }
    $66($1_1, $3_1);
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
           if (($2_1 | 0) == HEAP32[264706]) {
            break block2
           }
           if (($2_1 | 0) == HEAP32[264705]) {
            break block3
           }
           $4_1 = $2_1;
           $2_1 = $3_1 & -8;
           $66($4_1, $2_1);
           $0_1 = $0_1 + $2_1 | 0;
           HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
           HEAP32[$0_1 + $1_1 >> 2] = $0_1;
           if (HEAP32[264705] != ($1_1 | 0)) {
            break block4
           }
           HEAP32[264703] = $0_1;
           return;
          }
          HEAP32[$2_1 + 4 >> 2] = $3_1 & -2;
          HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
          HEAP32[$0_1 + $1_1 >> 2] = $0_1;
         }
         if ($0_1 >>> 0 < 256) {
          break block5
         }
         $68($1_1, $0_1);
         $0_1 = HEAP32[264711] - 1 | 0;
         HEAP32[264711] = $0_1;
         if ($0_1) {
          break block1
         }
         $0_1 = HEAP32[264633];
         if ($0_1) {
          break block6
         }
         $0_1 = 4095;
         break block7;
        }
        HEAP32[264706] = $1_1;
        $0_1 = HEAP32[264704] + $0_1 | 0;
        HEAP32[264704] = $0_1;
        HEAP32[$1_1 + 4 >> 2] = $0_1 | 1;
        if (HEAP32[264705] == ($1_1 | 0)) {
         HEAP32[264703] = 0;
         HEAP32[264705] = 0;
        }
        $2_1 = HEAP32[264709];
        if ($2_1 >>> 0 >= $0_1 >>> 0) {
         break block1
        }
        $0_1 = HEAP32[264706];
        if (!$0_1) {
         break block1
        }
        $3_1 = HEAP32[264704];
        if ($3_1 >>> 0 < 41) {
         break block8
        }
        $1_1 = 1058524;
        while (1) {
         $4_1 = HEAP32[$1_1 >> 2];
         if ($0_1 >>> 0 >= $4_1 >>> 0 & $0_1 >>> 0 < HEAP32[$1_1 + 4 >> 2] + $4_1 >>> 0) {
          break block8
         }
         $1_1 = HEAP32[$1_1 + 8 >> 2];
         continue;
        };
       }
       HEAP32[264705] = $1_1;
       $0_1 = HEAP32[264703] + $0_1 | 0;
       HEAP32[264703] = $0_1;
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
     HEAP32[264711] = $0_1;
     return;
    }
    $2_1 = HEAP32[264701];
    $3_1 = 1 << ($0_1 >>> 3);
    block9 : {
     if (!($2_1 & $3_1)) {
      HEAP32[264701] = $2_1 | $3_1;
      $0_1 = ($0_1 & 248) + 1058540 | 0;
      $2_1 = $0_1;
      break block9;
     }
     $0_1 = $0_1 & 248;
     $2_1 = $0_1 + 1058540 | 0;
     $0_1 = HEAP32[$0_1 + 1058548 >> 2];
    }
    HEAP32[$2_1 + 8 >> 2] = $1_1;
    HEAP32[$0_1 + 12 >> 2] = $1_1;
    HEAP32[$1_1 + 12 >> 2] = $2_1;
    HEAP32[$1_1 + 8 >> 2] = $0_1;
    return;
   }
   $0_1 = HEAP32[264633];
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
   HEAP32[264711] = $0_1;
   if ($2_1 >>> 0 >= $3_1 >>> 0) {
    break block1
   }
   HEAP32[264709] = -1;
  }
 }
 
 function $66($0_1, $1_1) {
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
       $1_1 = (HEAP32[$0_1 + 28 >> 2] << 2) + 1058396 | 0;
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
     (wasm2js_i32$0 = 1058804, wasm2js_i32$1 = HEAP32[264701] & __wasm_rotl_i32($1_1 >>> 3 | 0)), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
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
  (wasm2js_i32$0 = 1058808, wasm2js_i32$1 = HEAP32[264702] & __wasm_rotl_i32(HEAP32[$0_1 + 28 >> 2])), HEAP32[wasm2js_i32$0 >> 2] = wasm2js_i32$1;
 }
 
 function $67($0_1, $1_1) {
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
     if (($0_1 | 0) == HEAP32[264705]) {
      if ((HEAP32[$2_1 + 4 >> 2] & 3) != 3) {
       break block
      }
      HEAP32[264703] = $1_1;
      HEAP32[$2_1 + 4 >> 2] = HEAP32[$2_1 + 4 >> 2] & -2;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      HEAP32[$2_1 >> 2] = $1_1;
      return;
     }
     $66($0_1, $3_1);
    }
    block2 : {
     $3_1 = HEAP32[$2_1 + 4 >> 2];
     block4 : {
      if (!($3_1 & 2)) {
       if (($2_1 | 0) == HEAP32[264706]) {
        break block2
       }
       if (($2_1 | 0) == HEAP32[264705]) {
        break block3
       }
       $4_1 = $2_1;
       $2_1 = $3_1 & -8;
       $66($4_1, $2_1);
       $1_1 = $1_1 + $2_1 | 0;
       HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
       HEAP32[$0_1 + $1_1 >> 2] = $1_1;
       if (HEAP32[264705] != ($0_1 | 0)) {
        break block4
       }
       HEAP32[264703] = $1_1;
       return;
      }
      HEAP32[$2_1 + 4 >> 2] = $3_1 & -2;
      HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
      HEAP32[$0_1 + $1_1 >> 2] = $1_1;
     }
     if ($1_1 >>> 0 >= 256) {
      $68($0_1, $1_1);
      return;
     }
     $2_1 = HEAP32[264701];
     $3_1 = 1 << ($1_1 >>> 3);
     block5 : {
      if (!($2_1 & $3_1)) {
       HEAP32[264701] = $2_1 | $3_1;
       $1_1 = ($1_1 & 248) + 1058540 | 0;
       $2_1 = $1_1;
       break block5;
      }
      $1_1 = $1_1 & 248;
      $2_1 = $1_1 + 1058540 | 0;
      $1_1 = HEAP32[$1_1 + 1058548 >> 2];
     }
     HEAP32[$2_1 + 8 >> 2] = $0_1;
     HEAP32[$1_1 + 12 >> 2] = $0_1;
     HEAP32[$0_1 + 12 >> 2] = $2_1;
     HEAP32[$0_1 + 8 >> 2] = $1_1;
     return;
    }
    HEAP32[264706] = $0_1;
    $1_1 = HEAP32[264704] + $1_1 | 0;
    HEAP32[264704] = $1_1;
    HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
    if (HEAP32[264705] != ($0_1 | 0)) {
     break block1
    }
    HEAP32[264703] = 0;
    HEAP32[264705] = 0;
   }
   return;
  }
  HEAP32[264705] = $0_1;
  $1_1 = HEAP32[264703] + $1_1 | 0;
  HEAP32[264703] = $1_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1 | 1;
  HEAP32[$0_1 + $1_1 >> 2] = $1_1;
 }
 
 function $68($0_1, $1_1) {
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
  $3_1 = ($0_1 << 2) + 1058396 | 0;
  $4_1 = 1 << $0_1;
  if (!($4_1 & HEAP32[264702])) {
   HEAP32[$3_1 >> 2] = $2_1;
   HEAP32[$2_1 + 24 >> 2] = $3_1;
   HEAP32[$2_1 + 12 >> 2] = $2_1;
   HEAP32[$2_1 + 8 >> 2] = $2_1;
   HEAP32[264702] = $4_1 | HEAP32[264702];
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
 
 function $69() {
  var $0_1 = 0;
  $0_1 = global$0 - 16 | 0;
  global$0 = $0_1;
  HEAP32[$0_1 >> 2] = $0_1 + 15;
  HEAP32[$0_1 + 4 >> 2] = 11;
  $96(1048990, $0_1, 1050140);
  wasm2js_trap();
 }
 
 function $70($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0;
  $0_1 = global$0 - 16 | 0;
  global$0 = $0_1;
  $3_1 = FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1054400, 11) | 0;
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
     $3_1 = FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1054929, 2) | 0;
     break block;
    }
    $3_1 = FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1054856, 1) | 0;
   }
   $1_1 = $3_1;
   HEAP8[$2_1 + 4 | 0] = $1_1;
  }
  global$0 = $0_1 + 16 | 0;
  return $1_1 & 1;
 }
 
 function $71($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $1_1 = HEAP32[263552];
  HEAP32[$0_1 + 8 >> 2] = 0 | HEAP32[263551];
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $1_1 = HEAP32[263550];
  HEAP32[$0_1 >> 2] = HEAP32[263549];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
 }
 
 function $72($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $1_1 = HEAP32[263548];
  HEAP32[$0_1 + 8 >> 2] = 0 | HEAP32[263547];
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $1_1 = HEAP32[263546];
  HEAP32[$0_1 >> 2] = HEAP32[263545];
  HEAP32[$0_1 + 4 >> 2] = $1_1;
 }
 
 function $73($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  if (HEAP32[$0_1 >> 2] != -1) {
   return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], HEAP32[$0_1 + 4 >> 2], HEAP32[$0_1 + 8 >> 2]) | 0
  }
  $0_1 = HEAP32[HEAP32[$0_1 + 12 >> 2] >> 2];
  return $98(HEAP32[$1_1 >> 2], HEAP32[$1_1 + 4 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $74($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP32[$0_1 + 4 >> 2] = 1054384;
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $75($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0;
  $2_1 = $0_1;
  $0_1 = HEAP32[$1_1 + 4 >> 2];
  HEAP32[$2_1 >> 2] = HEAP32[$1_1 >> 2];
  HEAP32[$2_1 + 4 >> 2] = $0_1;
 }
 
 function $76($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  var $2_1 = 0, $3_1 = 0;
  $2_1 = HEAP32[$1_1 + 4 >> 2];
  $3_1 = HEAP32[$1_1 >> 2];
  $1_1 = $62(8, 4);
  if (!$1_1) {
   $86(4, 8);
   wasm2js_trap();
  }
  HEAP32[$1_1 + 4 >> 2] = $2_1;
  HEAP32[$1_1 >> 2] = $3_1;
  HEAP32[$0_1 + 4 >> 2] = 1054384;
  HEAP32[$0_1 >> 2] = $1_1;
 }
 
 function $77($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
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
   $59($0_1, $5_1, $3_1)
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
     $59($0_1, $3_1, $2_1);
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
   $124(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1);
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
  return 0;
 }
 
 function $80($0_1, $1_1) {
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
   $98($2_1 + 20 | 0, 1054100, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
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
  HEAP32[$0_1 + 4 >> 2] = 1054412;
  HEAP32[$0_1 >> 2] = $1_1;
  global$0 = $2_1 + 32 | 0;
 }
 
 function $81($0_1, $1_1) {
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
   $98($2_1 + 16 | 0, 1054100, HEAP32[$3_1 >> 2], HEAP32[$3_1 + 4 >> 2]);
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
  $1_1 = $62(12, 4);
  if (!$1_1) {
   $86(4, 12);
   wasm2js_trap();
  }
  HEAP32[$1_1 + 8 >> 2] = HEAP32[$2_1 + 24 >> 2];
  $4_1 = HEAP32[$2_1 + 20 >> 2];
  HEAP32[$1_1 >> 2] = HEAP32[$2_1 + 16 >> 2];
  HEAP32[$1_1 + 4 >> 2] = $4_1;
  HEAP32[$0_1 + 4 >> 2] = 1054412;
  HEAP32[$0_1 >> 2] = $1_1;
  global$0 = $2_1 + 32 | 0;
 }
 
 function $82($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  HEAP32[$0_1 >> 2] = 0;
 }
 
 function $83($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $98($0_1, 1054100, $1_1, $2_1) | 0;
 }
 
 function $84($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $1_1 = $1_1 + $2_1 | 0;
  if ($1_1 >>> 0 < $2_1 >>> 0) {
   $85(0, 0);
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
       $2_1 = $58($5_1, $2_1, 1, $1_1);
       break block1;
      }
      if (!$1_1) {
       $2_1 = 1;
       break block2;
      }
      $2_1 = $62($1_1, 1);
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
   $85(HEAP32[$3_1 + 8 >> 2], HEAP32[$3_1 + 12 >> 2]);
   wasm2js_trap();
  }
  $1_1 = HEAP32[$3_1 + 8 >> 2];
  HEAP32[$0_1 >> 2] = $4_1;
  HEAP32[$0_1 + 4 >> 2] = $1_1;
  global$0 = $3_1 + 16 | 0;
 }
 
 function $85($0_1, $1_1) {
  if ($0_1) {
   $86($0_1, $1_1);
   wasm2js_trap();
  }
  $96(1054484, 35, 1054504);
  wasm2js_trap();
 }
 
 function $86($0_1, $1_1) {
  var $2_1 = 0;
  $2_1 = global$0 - 16 | 0;
  global$0 = $2_1;
  HEAP32[$2_1 + 12 >> 2] = $1_1;
  HEAP32[$2_1 + 8 >> 2] = $0_1;
  $0_1 = $2_1 + 8 | 0;
  $1_1 = HEAP32[$0_1 >> 2];
  $2_1 = HEAP32[$0_1 + 4 >> 2];
  $0_1 = HEAP32[264594];
  FUNCTION_TABLE[($0_1 ? $0_1 : 10) | 0]($1_1, $2_1);
  wasm2js_trap();
 }
 
 function $87($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$1_1 + 4 >> 2] + 12 >> 2]](HEAP32[$1_1 >> 2], 1054664, 5) | 0;
 }
 
 function $88($0_1, $1_1) {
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
   $84($0_1, $5_1, $3_1)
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
 
 function $89($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  var $3_1 = 0;
  $3_1 = HEAP32[$0_1 + 8 >> 2];
  block1 : {
   block : {
    if (HEAP32[$0_1 >> 2] - $3_1 >>> 0 < $2_1 >>> 0) {
     $84($0_1, $3_1, $2_1);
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
   $124(HEAP32[$0_1 + 4 >> 2] + $3_1 | 0, $1_1, $2_1);
  }
  HEAP32[$0_1 + 8 >> 2] = $2_1 + $3_1;
  return 0;
 }
 
 function $90($0_1, $1_1, $2_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  $2_1 = $2_1 | 0;
  return $98($0_1, 1054520, $1_1, $2_1) | 0;
 }
 
 function $91($0_1, $1_1, $2_1) {
  $96($0_1, $1_1 << 1 | 1, $2_1);
  wasm2js_trap();
 }
 
 function $92($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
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
        HEAP32[$5_1 + 4 >> 2] = 1054792;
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
       HEAP32[$5_1 + 28 >> 2] = 1055252;
       HEAP16[$5_1 + 24 >> 1] = 2;
       break block4;
      }
      HEAP16[$5_1 + 24 >> 1] = 2;
      HEAP32[$5_1 + 20 >> 2] = 1;
      HEAP32[$5_1 + 16 >> 2] = 1055252;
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
   $91(1055335, 33, 1055368);
   wasm2js_trap();
  }
  $91(1055384, 31, 1055416);
  wasm2js_trap();
 }
 
 function $93($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0;
  $3_1 = global$0 - 16 | 0;
  global$0 = $3_1;
  $4_1 = HEAPU16[$0_1 + 12 >> 1];
  block : {
   if (!$4_1) {
    $1_1 = $106(HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2], $1_1);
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
     $1_1 = $106(HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2], $3_1);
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
    if ($106($7_1, $6_1, $3_1)) {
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
 
 function $94($0_1, $1_1, $2_1) {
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
            $1_1 = HEAP32[$5_1 + 1055488 >> 2];
            $5_1 = HEAP32[$5_1 + 1055492 >> 2];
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
            $123($11_1, $1_1, $8_1, $4_1, $3_1);
            $123($15_1 + 16 | 0, $1_1, $8_1, $14_1, $7_1);
            $123($15_1, $1_1, $8_1, $17_1, $9_1);
            $1_1 = 0 - ($26_1 + HEAPU16[$13_1 + 1055496 >> 1] | 0) | 0;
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
            $5_1 = HEAPU16[$13_1 + 1055498 >> 1];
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
           $91(1056784, 28, 1056960);
           wasm2js_trap();
          }
          $91(1056976, 29, 1057008);
          wasm2js_trap();
         }
         $91(1057024, 28, 1057052);
         wasm2js_trap();
        }
        $91(1057268, 54, 1057324);
        wasm2js_trap();
       }
       $91(1057196, 55, 1057252);
       wasm2js_trap();
      }
      $91(1057084, 45, 1057132);
      wasm2js_trap();
     }
     $1_1 = $8_1 >>> 0 < 1e5;
     $22_1 = $1_1 ? 4 : 5;
     $18_1 = $1_1 ? 1e4 : 1e5;
     break block8;
    }
    $100($1_1, 81, 1056896);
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
             $115(1057148);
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
          $100(17, 17, 1057164);
          wasm2js_trap();
         }
         $100($1_1, 17, 1057180);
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
  HEAP32[$0_1 + 4 >> 2] = 1054688;
  HEAP32[$0_1 >> 2] = $1_1 + 8;
  HEAP32[$0_1 + 12 >> 2] = 1054688;
  HEAP32[$0_1 + 8 >> 2] = $1_1 + 12;
  HEAP32[$0_1 + 20 >> 2] = HEAP32[264494];
  HEAP32[$0_1 + 16 >> 2] = HEAP32[264491];
  HEAP32[$0_1 + 48 >> 2] = $0_1 + 8;
  HEAP32[$0_1 + 52 >> 2] = 32;
  HEAP32[$0_1 + 40 >> 2] = $0_1;
  HEAP32[$0_1 + 44 >> 2] = 32;
  HEAP32[$0_1 + 32 >> 2] = $0_1 + 16;
  HEAP32[$0_1 + 36 >> 2] = 34;
  $96(1048876, $0_1 + 32 | 0, 1054860);
  wasm2js_trap();
 }
 
 function $95($0_1, $1_1, $2_1) {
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
               $125($8_1 + 8 | 0, 0, 152);
               HEAP32[$8_1 + 164 >> 2] = $7_1;
               $1_1 = $13_1;
               HEAP32[$8_1 + 168 >> 2] = $1_1;
               HEAP32[$8_1 + 324 >> 2] = $1_1 ? 2 : 1;
               $125($8_1 + 172 | 0, 0, 152);
               HEAP32[$8_1 + 328 >> 2] = $12_1;
               $1_1 = $4_1;
               HEAP32[$8_1 + 332 >> 2] = $1_1;
               HEAP32[$8_1 + 488 >> 2] = $1_1 ? 2 : 1;
               $125($8_1 + 336 | 0, 0, 152);
               $125($8_1 + 496 | 0, 0, 156);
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
                 $102($8_1, $11_1);
                 $102($8_1 + 164 | 0, $11_1);
                 $102($8_1 + 328 | 0, $11_1);
                 break block4;
                }
                $102($8_1 + 492 | 0, 0 - $11_1 << 16 >> 16);
               }
               block5 : {
                if (($15_1 | 0) < 0) {
                 $1_1 = 0 - $15_1 & 65535;
                 $118($8_1, $1_1);
                 $118($8_1 + 164 | 0, $1_1);
                 $118($8_1 + 328 | 0, $1_1);
                 break block5;
                }
                $118($8_1 + 492 | 0, $3_1 & 32767);
               }
               $124($8_1 + 1148 | 0, $8_1, 164);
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
                     $99(0, $5_1, 40, 1054932);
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
               $124($3_1, $1_1, 164);
               $21_1 = $102($3_1, 1);
               $3_1 = $8_1 + 820 | 0;
               $124($3_1, $1_1, 164);
               $22_1 = $102($3_1, 2);
               $3_1 = $8_1 + 984 | 0;
               $124($3_1, $1_1, 164);
               block54 : {
                block44 : {
                 block43 : {
                  $23_1 = $102($3_1, 3);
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
                    $124($8_1 + 1148 | 0, $8_1, 164);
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
                 $102($8_1, 1);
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
                 $125($1_1 + 2 | 0, 48, $9_1);
                 break block54;
                }
                HEAP8[$2_1 | 0] = 49;
                if ($6_1) {
                 $125($2_1 + 1 | 0, 48, $6_1)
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
               $99(0, $12_1, 17, 1057596);
               wasm2js_trap();
              }
              $91(1056784, 28, 1057500);
              wasm2js_trap();
             }
             $91(1056976, 29, 1057516);
             wasm2js_trap();
            }
            $91(1057024, 28, 1057532);
            wasm2js_trap();
           }
           $91(1057268, 54, 1057628);
           wasm2js_trap();
          }
          $91(1057196, 55, 1057612);
          wasm2js_trap();
         }
         $100(17, 17, 1057564);
         wasm2js_trap();
        }
        $100($12_1, 17, 1057580);
        wasm2js_trap();
       }
       HEAP16[$0_1 + 8 >> 1] = $15_1;
       HEAP32[$0_1 + 4 >> 2] = $12_1;
       HEAP32[$0_1 >> 2] = $2_1;
       global$0 = $8_1 + 1312 | 0;
       return;
      }
      $99(0, $4_1, 40, 1054932);
      wasm2js_trap();
     }
     $100(40, 40, 1054932);
     wasm2js_trap();
    }
    $99(0, $1_1, 40, 1054932);
    wasm2js_trap();
   }
   $91(1054903, 26, 1054932);
   wasm2js_trap();
  }
  $99(0, $3_1, 40, 1054932);
  wasm2js_trap();
 }
 
 function $96($0_1, $1_1, $2_1) {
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
   $60($2_1, 1054124, HEAP32[$1_1 + 4 >> 2], HEAPU8[$0_1 + 8 | 0], HEAPU8[$0_1 + 9 | 0]);
   wasm2js_trap();
  }
  HEAP32[$0_1 >> 2] = -1;
  HEAP32[$0_1 + 12 >> 2] = $1_1;
  $2_1 = $0_1;
  $0_1 = HEAP32[$1_1 + 8 >> 2];
  $60($2_1, 1054152, HEAP32[$1_1 + 4 >> 2], HEAPU8[$0_1 + 8 | 0], HEAPU8[$0_1 + 9 | 0]);
  wasm2js_trap();
 }
 
 function $97($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return $107($1_1, HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $98($0_1, $1_1, $2_1, $3_1) {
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
 
 function $99($0_1, $1_1, $2_1, $3_1) {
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
    $96(1048581, $4_1 + 16 | 0, $3_1);
    wasm2js_trap();
   }
   HEAP32[$4_1 + 8 >> 2] = $0_1;
   HEAP32[$4_1 + 12 >> 2] = $2_1;
   HEAP32[$4_1 + 24 >> 2] = $4_1 + 12;
   HEAP32[$4_1 + 28 >> 2] = 35;
   HEAP32[$4_1 + 16 >> 2] = $4_1 + 8;
   HEAP32[$4_1 + 20 >> 2] = 35;
   $96(1048676, $4_1 + 16 | 0, $3_1);
   wasm2js_trap();
  }
  HEAP32[$4_1 + 8 >> 2] = $1_1;
  HEAP32[$4_1 + 12 >> 2] = $2_1;
  HEAP32[$4_1 + 24 >> 2] = $4_1 + 12;
  HEAP32[$4_1 + 28 >> 2] = 35;
  HEAP32[$4_1 + 16 >> 2] = $4_1 + 8;
  HEAP32[$4_1 + 20 >> 2] = 35;
  $96(1048733, $4_1 + 16 | 0, $3_1);
  wasm2js_trap();
 }
 
 function $100($0_1, $1_1, $2_1) {
  var $3_1 = 0;
  $3_1 = global$0 - 32 | 0;
  global$0 = $3_1;
  HEAP32[$3_1 + 12 >> 2] = $1_1;
  HEAP32[$3_1 + 8 >> 2] = $0_1;
  HEAP32[$3_1 + 24 >> 2] = $3_1 + 8;
  HEAP32[$3_1 + 28 >> 2] = 35;
  HEAP32[$3_1 + 16 >> 2] = $3_1 + 12;
  HEAP32[$3_1 + 20 >> 2] = 35;
  $96(1048621, $3_1 + 16 | 0, $2_1);
  wasm2js_trap();
 }
 
 function $101($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = 0, $5_1 = 0, $6_1 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = 0, $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = 0, $18_1 = 0, $19_1 = 0;
  $9_1 = global$0 - 160 | 0;
  global$0 = $9_1;
  $125($9_1, 0, 160);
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
      $100($1_1, 40, 1054932);
      wasm2js_trap();
     }
     $100($1_1, 40, 1054932);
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
     $100($3_1, 40, 1054932);
     wasm2js_trap();
    }
    $100($3_1, 40, 1054932);
    wasm2js_trap();
   }
   $124($0_1, $9_1, 160);
   HEAP32[$0_1 + 160 >> 2] = $8_1;
   global$0 = $9_1 + 160 | 0;
   return;
  }
  $99(0, $5_1, 40, 1054932);
  wasm2js_trap();
 }
 
 function $102($0_1, $1_1) {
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
        $125($0_1, 0, $1_1);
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
       $100($1_1, 40, 1054932);
       wasm2js_trap();
      }
      $100($3_1, 40, 1054932);
      wasm2js_trap();
     }
     $100($6_1, 40, 1054932);
     wasm2js_trap();
    }
    $91(1054948, 29, 1054932);
    wasm2js_trap();
   }
   $100($2_1, 40, 1054932);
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
 
 function $103($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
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
     $6_1 = $104($2_1, $3_1);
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
      if ($105($12_1, $13_1, $11_1, $2_1, $3_1)) {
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
     if ($105($0_1, $8_1, $11_1, $2_1, $3_1)) {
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
   if ($105($1_1, $0_1, $11_1, $2_1, $3_1)) {
    break block6
   }
   $7_1 = FUNCTION_TABLE[HEAP32[$0_1 + 12 >> 2]]($1_1, $4_1, $5_1) | 0;
  }
  return $7_1;
 }
 
 function $104($0_1, $1_1) {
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
 
 function $105($0_1, $1_1, $2_1, $3_1, $4_1) {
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
 
 function $106($0_1, $1_1, $2_1) {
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
             if (FUNCTION_TABLE[$3_1 | 0]($0_1, 1054977, 64) | 0) {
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
      if (FUNCTION_TABLE[HEAP32[$1_1 + 12 >> 2]]($0_1, 1054977, $2_1) | 0) {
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
 
 function $107($0_1, $1_1, $2_1) {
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
         $4_1 = $104($1_1, $2_1);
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
 
 function $108($0_1, $1_1) {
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
    $7_1 = HEAPU8[$7_1 + 1055052 | 0] | HEAPU8[$7_1 + 1055053 | 0] << 8;
    HEAP8[$4_1 | 0] = $7_1;
    HEAP8[$4_1 + 1 | 0] = $7_1 >>> 8;
    $2_1 = $2_1 - 2 | 0;
    $4_1 = ($9_1 - Math_imul($10_1, 100) & 65535) << 1;
    $4_1 = HEAPU8[$4_1 + 1055052 | 0] | HEAPU8[$4_1 + 1055053 | 0] << 8;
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
   $2_1 = HEAPU8[$2_1 + 1055052 | 0] | HEAPU8[$2_1 + 1055053 | 0] << 8;
   HEAP8[$6_1 | 0] = $2_1;
   HEAP8[$6_1 + 1 | 0] = $2_1 >>> 8;
  }
  if (!($0_1 ? 0 : $8_1)) {
   $3_1 = $3_1 - 1 | 0;
   HEAP8[$3_1 + ($5_1 + 6 | 0) | 0] = HEAPU8[($0_1 << 1) + 1055053 | 0];
  }
  $0_1 = $103($1_1, 1, 1, 0, ($5_1 + 6 | 0) + $3_1 | 0, 10 - $3_1 | 0);
  global$0 = $5_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $109($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  HEAP32[$1_1 >> 2] = $1_1 + 15;
  HEAP32[$1_1 + 4 >> 2] = 36;
  $96(1049069, $1_1, $0_1);
  wasm2js_trap();
 }
 
 function $110($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return $107($1_1, 1057938, 24) | 0;
 }
 
 function $111($0_1) {
  var $1_1 = 0;
  $1_1 = global$0 - 16 | 0;
  global$0 = $1_1;
  HEAP32[$1_1 >> 2] = $1_1 + 15;
  HEAP32[$1_1 + 4 >> 2] = 37;
  $96(1049069, $1_1, $0_1);
  wasm2js_trap();
 }
 
 function $112($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return $107($1_1, 1057906, 32) | 0;
 }
 
 function $113($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return FUNCTION_TABLE[HEAP32[HEAP32[$0_1 + 4 >> 2] + 12 >> 2]](HEAP32[$0_1 >> 2], $1_1) | 0;
 }
 
 function $114($0_1, $1_1) {
  $0_1 = $0_1 | 0;
  $1_1 = $1_1 | 0;
  return $98(HEAP32[$1_1 >> 2], HEAP32[$1_1 + 4 >> 2], HEAP32[$0_1 >> 2], HEAP32[$0_1 + 4 >> 2]) | 0;
 }
 
 function $115($0_1) {
  $96(1055253, 51, $0_1);
  wasm2js_trap();
 }
 
 function $116($0_1) {
  $96(1055278, 115, $0_1);
  wasm2js_trap();
 }
 
 function $117($0_1, $1_1, $2_1, $3_1, $4_1, $5_1, $6_1, $7_1, $8_1, $9_1, $10_1, $11_1) {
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
          $125($7_1 + 1 | 0, 48, $5_1);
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
         $125($1_1 + 1 | 0, 48, $6_1);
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
       $99(0, $3_1, $2_1, 1057840);
       wasm2js_trap();
      }
      if ($2_1 >>> 0 >= $3_1 >>> 0) {
       break block7
      }
      $99(0, $3_1, $2_1, 1057872);
      wasm2js_trap();
     }
     HEAP32[$0_1 >> 2] = 0;
     return;
    }
    $99(0, $3_1, $2_1, 1057856);
    wasm2js_trap();
   }
   HEAP16[$0_1 + 8 >> 1] = $4_1;
   HEAP32[$0_1 + 4 >> 2] = $3_1;
   HEAP32[$0_1 >> 2] = $1_1;
   return;
  }
  HEAP32[$0_1 >> 2] = 0;
 }
 
 function $118($0_1, $1_1) {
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
      $9_1 = HEAP32[($2_1 << 2) + 1057644 >> 2] >>> $2_1 | 0;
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
     $1_1 = HEAP32[($1_1 << 2) + 1057644 >> 2];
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
      $101($0_1, 1057684, 2)
     }
     if ($1_1 & 32) {
      $101($0_1, 1057692, 3)
     }
     if ($1_1 & 64) {
      $101($0_1, 1057704, 5)
     }
     if ($1_1 & 128) {
      $101($0_1, 1057724, 10)
     }
     if ($1_1 & 256) {
      $101($0_1, 1057764, 19)
     }
     $102($0_1, $1_1);
     return;
    }
    break block3;
   }
   $99(0, $7_1, 40, 1054932);
   wasm2js_trap();
  }
  $100(40, 40, 1054932);
  wasm2js_trap();
 }
 
 function $119($0_1, $1_1) {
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
   $2_1 = HEAPU8[$2_1 + 1055052 | 0] | HEAPU8[$2_1 + 1055053 | 0] << 8;
   HEAP8[$3_1 + 14 | 0] = $2_1;
   HEAP8[$3_1 + 15 | 0] = $2_1 >>> 8;
   $2_1 = 1;
  }
  if (!($4_1 ? 0 : $0_1)) {
   $2_1 = $2_1 - 1 | 0;
   HEAP8[$2_1 + ($3_1 + 13 | 0) | 0] = HEAPU8[($4_1 << 1) + 1055053 | 0];
  }
  $0_1 = $103($1_1, 1, 1, 0, ($3_1 + 13 | 0) + $2_1 | 0, 3 - $2_1 | 0);
  global$0 = $3_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $120($0_1, $1_1) {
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
    $3_1 = HEAPU8[$3_1 + 1055052 | 0] | HEAPU8[$3_1 + 1055053 | 0] << 8;
    HEAP8[$8_1 | 0] = $3_1;
    HEAP8[$8_1 + 1 | 0] = $3_1 >>> 8;
    $8_1 = $11_1 - 2 | 0;
    $3_1 = ($12_1 - Math_imul($13_1, 100) & 65535) << 1;
    $3_1 = HEAPU8[$3_1 + 1055052 | 0] | HEAPU8[$3_1 + 1055053 | 0] << 8;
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
   $2_1 = HEAPU8[$2_1 + 1055052 | 0] | HEAPU8[$2_1 + 1055053 | 0] << 8;
   HEAP8[$6_1 | 0] = $2_1;
   HEAP8[$6_1 + 1 | 0] = $2_1 >>> 8;
   $5_1 = 0;
  }
  if (!(!($0_1 | $5_1) & ($9_1 | $10_1) != 0)) {
   $4_1 = $4_1 - 1 | 0;
   HEAP8[$4_1 + ($7_1 + 12 | 0) | 0] = HEAPU8[($0_1 << 1) + 1055053 | 0];
  }
  $0_1 = $9_1;
  if (($0_1 | 0) > 0) {
   $0_1 = 1
  } else {
   $0_1 = ($0_1 | 0) >= 0
  }
  $0_1 = $103($1_1, $0_1, 1, 0, ($7_1 + 12 | 0) + $4_1 | 0, 20 - $4_1 | 0);
  global$0 = $7_1 + 32 | 0;
  return $0_1 | 0;
 }
 
 function $121($0_1, $1_1) {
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
       $4_1 = HEAPU8[$4_1 + 1055052 | 0] | HEAPU8[$4_1 + 1055053 | 0] << 8;
       HEAP8[$8_1 | 0] = $4_1;
       HEAP8[$8_1 + 1 | 0] = $4_1 >>> 8;
       $8_1 = $10_1 - 2 | 0;
       $4_1 = ($12_1 - Math_imul($13_1, 100) & 65535) << 1;
       $4_1 = HEAPU8[$4_1 + 1055052 | 0] | HEAPU8[$4_1 + 1055053 | 0] << 8;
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
      $2_1 = HEAPU8[$2_1 + 1055052 | 0] | HEAPU8[$2_1 + 1055053 | 0] << 8;
      HEAP8[$5_1 | 0] = $2_1;
      HEAP8[$5_1 + 1 | 0] = $2_1 >>> 8;
      $2_1 = 0;
     }
     if (!(!($2_1 | $3_1) & ($9_1 | $14_1) != 0)) {
      $0_1 = $0_1 - 1 | 0;
      HEAP8[$0_1 + ($7_1 + 12 | 0) | 0] = HEAPU8[($3_1 << 1) + 1055053 | 0];
     }
     $0_1 = $103($1_1, 1, 1, 0, ($7_1 + 12 | 0) + $0_1 | 0, 20 - $0_1 | 0);
     global$0 = $7_1 + 32 | 0;
     break block1;
    }
    $3_1 = HEAP32[$2_1 >> 2];
    $2_1 = HEAP32[$2_1 + 4 >> 2];
    $0_1 = 0;
    while (1) {
     HEAP8[($0_1 + $6_1 | 0) + 15 | 0] = HEAPU8[($3_1 & 15) + 1054669 | 0];
     $0_1 = $0_1 - 1 | 0;
     $5_1 = $2_1;
     $2_1 = $2_1 >>> 4 | 0;
     $3_1 = ($5_1 & 15) << 28 | $3_1 >>> 4;
     if ($2_1 | $3_1) {
      continue
     }
     break;
    };
    $0_1 = $103($1_1, 1, 1057888, 2, ($0_1 + $6_1 | 0) + 16 | 0, 0 - $0_1 | 0);
    break block1;
   }
   $3_1 = HEAP32[$2_1 >> 2];
   $2_1 = HEAP32[$2_1 + 4 >> 2];
   $0_1 = 0;
   while (1) {
    HEAP8[($0_1 + $6_1 | 0) + 15 | 0] = HEAPU8[($3_1 & 15) + 1057890 | 0];
    $0_1 = $0_1 - 1 | 0;
    $5_1 = $2_1;
    $2_1 = $2_1 >>> 4 | 0;
    $3_1 = ($5_1 & 15) << 28 | $3_1 >>> 4;
    if ($2_1 | $3_1) {
     continue
    }
    break;
   };
   $0_1 = $103($1_1, 1, 1057888, 2, ($0_1 + $6_1 | 0) + 16 | 0, 0 - $0_1 | 0);
  }
  global$0 = $6_1 + 16 | 0;
  return $0_1 | 0;
 }
 
 function $122($0_1, $1_1) {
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
           $94($0_1 + 32 | 0, $0_1 + 96 | 0, $0_1 + 15 | 0);
           $3_1 = ($2_1 | 0) < 0;
           $11_1 = $3_1 ? 1054783 : 1;
           $3_1 = $3_1 ? 1054783 : 1054784;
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
          $7_1 = $4_1 ? ($5_1 ? 1054783 : 1054784) : $5_1 ? 1054783 : 1;
          $4_1 = $4_1 | $2_1 >>> 31;
          if (($3_1 | 0) != 2) {
           break block9
          }
          HEAP16[$0_1 + 32 >> 1] = 2;
          break block10;
         }
         $95($0_1 + 80 | 0, $0_1 + 96 | 0, $0_1 + 15 | 0);
        }
        $7_1 = $4_1 ? $3_1 : $11_1;
        $4_1 = $2_1 | $4_1;
        $92($0_1, HEAP32[$0_1 + 80 >> 2], HEAP32[$0_1 + 84 >> 2], HEAPU16[$0_1 + 88 >> 1], 1, $0_1 + 32 | 0);
        $9_1 = HEAP32[$0_1 + 4 >> 2];
        $3_1 = HEAP32[$0_1 >> 2];
        break block11;
       }
       HEAP32[$0_1 + 40 >> 2] = 3;
       HEAP32[$0_1 + 36 >> 2] = 1054785;
       HEAP16[$0_1 + 32 >> 1] = 2;
       $7_1 = 1;
       $4_1 = 0;
       $9_1 = 1;
       $3_1 = $0_1 + 32 | 0;
       break block11;
      }
      HEAP32[$0_1 + 40 >> 2] = 3;
      HEAP32[$0_1 + 36 >> 2] = 1054788;
      HEAP16[$0_1 + 32 >> 1] = 2;
      $3_1 = $0_1 + 32 | 0;
      break block11;
     }
     HEAP32[$0_1 + 48 >> 2] = 1;
     HEAP16[$0_1 + 44 >> 1] = 0;
     $9_1 = 2;
     HEAP32[$0_1 + 40 >> 2] = 2;
     HEAP32[$0_1 + 36 >> 2] = 1054792;
     $3_1 = $0_1 + 32 | 0;
    }
    HEAP32[$0_1 + 92 >> 2] = $9_1;
    HEAP32[$0_1 + 88 >> 2] = $3_1;
    HEAP32[$0_1 + 84 >> 2] = $4_1;
    HEAP32[$0_1 + 80 >> 2] = $7_1;
    $1_1 = $93($1_1, $0_1 + 80 | 0);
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
            $94($0_1 + 96 | 0, $0_1 + 112 | 0, $0_1 + 7 | 0);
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
           $3_1 = $6_1 ? ($3_1 ? 1054783 : 1054784) : $3_1 ? 1054783 : 1;
           $4_1 = $6_1 | $2_1 >>> 31;
           if (($5_1 | 0) == 2) {
            break block20
           }
           HEAP32[$0_1 + 32 >> 2] = 3;
           HEAP32[$0_1 + 28 >> 2] = 1054788;
           HEAP16[$0_1 + 24 >> 1] = 2;
           break block21;
          }
          $95($0_1 + 144 | 0, $0_1 + 112 | 0, $0_1 + 7 | 0);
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
         $4_1 = $11_1 ? 1054783 : 1;
         $11_1 = $11_1 ? 1054783 : 1054784;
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
         HEAP32[$0_1 + 40 >> 2] = 1055252;
         HEAP16[$0_1 + 36 >> 1] = 2;
         HEAP32[$0_1 + 44 >> 2] = 1;
         HEAP32[$0_1 + 52 >> 2] = $3_1 + 1;
         $9_1 = 5;
         break block24;
        }
        HEAP32[$0_1 + 32 >> 2] = 3;
        HEAP32[$0_1 + 28 >> 2] = 1054785;
        HEAP16[$0_1 + 24 >> 1] = 2;
        $3_1 = 1;
        $4_1 = 0;
        $9_1 = 1;
        break block21;
       }
       HEAP32[$0_1 + 32 >> 2] = 3;
       HEAP16[$0_1 + 24 >> 1] = 2;
       HEAP32[$0_1 + 28 >> 2] = 1054794;
       break block21;
      }
      $91(1055335, 33, 1055448);
      wasm2js_trap();
     }
     $91(1055384, 31, 1055464);
     wasm2js_trap();
    }
    $3_1 = $6_1 ? $11_1 : $4_1;
    $4_1 = $6_1 | $10_1;
    HEAP16[$7_1 + 12 >> 1] = 1;
    HEAP16[$7_1 >> 1] = 2;
    $5_1 = ($2_1 | 0) <= 0;
    HEAP32[$7_1 + 8 >> 2] = $5_1 ? 2 : 1;
    HEAP32[$7_1 + 4 >> 2] = $5_1 ? 1055482 : 1055480;
    $5_1 = $2_1 - 1 | 0;
    $2_1 = $5_1 >> 31;
    HEAP16[$7_1 + 14 >> 1] = ($2_1 ^ $5_1) - $2_1;
   }
   HEAP32[$0_1 + 108 >> 2] = $9_1;
   HEAP32[$0_1 + 100 >> 2] = $4_1;
   HEAP32[$0_1 + 96 >> 2] = $3_1;
   HEAP32[$0_1 + 104 >> 2] = $0_1 + 24;
   $1_1 = $93($1_1, $0_1 + 96 | 0);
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
     $91(1054800, 37, 1054840);
     wasm2js_trap();
    }
    block32 : {
     block31 : {
      $3_1 = $0_1 - 2 & 255;
      if ($3_1) {
       $0_1 = 1;
       $1_1 = ($2_1 | 0) < 0;
       $1_1 = $26_1 ? ($1_1 ? 1054783 : 1054784) : $1_1 ? 1054783 : 1;
       $9_1 = $2_1 >>> 31 | $26_1;
       if (($3_1 | 0) != 2) {
        break block31
       }
       HEAP16[$10_1 + 1040 >> 1] = 2;
       if ($24_1) {
        break block32
       }
       HEAP32[$10_1 + 1048 >> 2] = 1;
       HEAP32[$10_1 + 1044 >> 2] = 1054791;
       $3_1 = $10_1 + 1040 | 0;
       break block33;
      }
      HEAP32[$10_1 + 1048 >> 2] = 3;
      HEAP32[$10_1 + 1044 >> 2] = 1054785;
      HEAP16[$10_1 + 1040 >> 1] = 2;
      $1_1 = 1;
      $9_1 = 0;
      $0_1 = 1;
      $3_1 = $10_1 + 1040 | 0;
      break block33;
     }
     HEAP32[$10_1 + 1048 >> 2] = 3;
     HEAP32[$10_1 + 1044 >> 2] = 1054788;
     HEAP16[$10_1 + 1040 >> 1] = 2;
     $3_1 = $10_1 + 1040 | 0;
     break block33;
    }
    HEAP32[$10_1 + 1056 >> 2] = $24_1;
    HEAP16[$10_1 + 1052 >> 1] = 0;
    $0_1 = 2;
    HEAP32[$10_1 + 1048 >> 2] = 2;
    HEAP32[$10_1 + 1044 >> 2] = 1054792;
    $3_1 = $10_1 + 1040 | 0;
    break block33;
   }
   $1_1 = ($2_1 | 0) < 0;
   $35_1 = $1_1 ? 1054783 : 1;
   $36_1 = $1_1 ? 1054783 : 1054784;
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
           $6_1 = HEAP32[$3_1 + 1055488 >> 2];
           $9_1 = HEAP32[$3_1 + 1055492 >> 2];
           $11_1 = $0_1;
           $3_1 = $2_1 & 31;
           if (($2_1 & 63) >>> 0 >= 32) {
            $1_1 = $0_1 << $3_1;
            $0_1 = 0;
           } else {
            $1_1 = (1 << $3_1) - 1 & $11_1 >>> 32 - $3_1 | $1_1 << $3_1;
            $0_1 = $11_1 << $3_1;
           }
           $123($21_1, $6_1, $9_1, $0_1, $1_1);
           $2_1 = HEAP32[$21_1 + 4 >> 2] >>> 31 | 0;
           $3_1 = $2_1 + HEAP32[$21_1 + 8 >> 2] | 0;
           $1_1 = HEAP32[$21_1 + 12 >> 2];
           $1_1 = $2_1 >>> 0 > $3_1 >>> 0 ? $1_1 + 1 | 0 : $1_1;
           $11_1 = $1_1;
           $6_1 = $3_1;
           $15_1 = -64 - ($4_1 + HEAPU16[$5_1 + 1055496 >> 1] | 0) | 0;
           $0_1 = $15_1 & 31;
           if (($15_1 & 63) >>> 0 >= 32) {
            $0_1 = $1_1 >>> $0_1 | 0
           } else {
            $0_1 = ((1 << $0_1) - 1 & $1_1) << 32 - $0_1 | $3_1 >>> $0_1
           }
           $18_1 = HEAPU16[$5_1 + 1055498 >> 1];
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
            if (HEAPU32[($12_1 << 2) + 1057640 >> 2] > $0_1 >>> 0) {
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
          $91(1056784, 28, 1056812);
          wasm2js_trap();
         }
         $91(1056828, 36, 1056864);
         wasm2js_trap();
        }
        $91(1055335, 33, 1056880);
        wasm2js_trap();
       }
       $100($3_1, 81, 1056896);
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
          $115(1056912);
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
         $117($8_1, $17_1, $12_1, 0, $18_1, $14_1, $3_1, $5_1, $0_1, $1_1, $19_1, $9_1);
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
        $117($8_1, $17_1, $12_1, $15_1, $18_1, $14_1, $3_1, $5_1, $19_1, $9_1, $11_1, $0_1);
        break block43;
       }
       $100($12_1, $12_1, 1056928);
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
      $117($8_1, $17_1, $12_1, $15_1, $18_1, $14_1, $11_1, $1_1, $0_1, $6_1, $19_1, $9_1);
      break block43;
     }
     $100($1_1, $12_1, 1056944);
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
                    $125($8_1 + 20 | 0, 0, 152);
                    $125($8_1 + 180 | 0, 0, 156);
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
                      $102($8_1 + 12 | 0, $2_1);
                      break block50;
                     }
                     $102($8_1 + 176 | 0, 0 - $2_1 << 16 >> 16);
                    }
                    block51 : {
                     if (($17_1 | 0) < 0) {
                      $118($8_1 + 12 | 0, 0 - $17_1 & 65535);
                      break block51;
                     }
                     $118($8_1 + 176 | 0, $1_1 & 32767);
                    }
                    $124($8_1 + 668 | 0, $8_1 + 176 | 0, 164);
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
                    $3_1 = HEAP32[($7_1 << 2) + 1057644 >> 2] << 1;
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
                    $124($1_1, $0_1, 164);
                    $25_1 = $102($1_1, 1);
                    $1_1 = $8_1 + 504 | 0;
                    $124($1_1, $0_1, 164);
                    $20_1 = $102($1_1, 2);
                    $1_1 = $8_1 + 668 | 0;
                    $124($1_1, $0_1, 164);
                    $38_1 = $8_1 + 172 | 0;
                    $39_1 = $8_1 + 336 | 0;
                    $40_1 = $8_1 + 500 | 0;
                    $41_1 = $8_1 + 664 | 0;
                    $30_1 = $102($1_1, 3);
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
                     $100($12_1, $12_1, 1057436);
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
                     $125($3_1 + $15_1 | 0, 48, $0_1);
                    }
                    HEAP16[$19_1 + 8 >> 1] = $17_1;
                    HEAP32[$19_1 + 4 >> 2] = $16_1;
                    break block92;
                   }
                   $91(1056784, 28, 1057340);
                   wasm2js_trap();
                  }
                  $91(1056976, 29, 1057356);
                  wasm2js_trap();
                 }
                 $91(1057024, 28, 1057372);
                 wasm2js_trap();
                }
                $91(1057268, 54, 1057484);
                wasm2js_trap();
               }
               $91(1057196, 55, 1057468);
               wasm2js_trap();
              }
              $91(1054876, 27, 1054932);
              wasm2js_trap();
             }
             $99($3_1, $16_1, $12_1, 1057452);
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
                  $125($1_1 + 1 | 0, 48, $3_1);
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
                  $125($15_1 + 1 | 0, 48, $1_1);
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
                $100($1_1, $12_1, 1057388);
                wasm2js_trap();
               }
               $99(0, $0_1, $12_1, 1057404);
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
            $99(0, $0_1, $12_1, 1057420);
            wasm2js_trap();
           }
           HEAP32[$19_1 >> 2] = $15_1;
           global$0 = $8_1 + 832 | 0;
           break block105;
          }
          $99(0, $2_1, 40, 1054932);
          wasm2js_trap();
         }
         $99(0, $0_1, 40, 1054932);
         wasm2js_trap();
        }
        $100(40, 40, 1054932);
        wasm2js_trap();
       }
       $99(0, $9_1, 40, 1054932);
       wasm2js_trap();
      }
      $99(0, $1_1, 40, 1054932);
      wasm2js_trap();
     }
     $91(1054903, 26, 1054932);
     wasm2js_trap();
    }
   }
   $1_1 = $26_1 ? $36_1 : $35_1;
   $9_1 = $26_1 | $37_1;
   $0_1 = HEAP16[$10_1 + 1096 >> 1];
   if (($0_1 | 0) > ($18_1 | 0)) {
    $92($10_1 + 8 | 0, HEAP32[$10_1 + 1088 >> 2], HEAP32[$10_1 + 1092 >> 2], $0_1, $24_1, $10_1 + 1040 | 0);
    $0_1 = HEAP32[$10_1 + 12 >> 2];
    $3_1 = HEAP32[$10_1 + 8 >> 2];
    break block33;
   }
   $0_1 = 2;
   HEAP16[$10_1 + 1040 >> 1] = 2;
   if (!$24_1) {
    $0_1 = 1;
    HEAP32[$10_1 + 1048 >> 2] = 1;
    HEAP32[$10_1 + 1044 >> 2] = 1054791;
    $3_1 = $10_1 + 1040 | 0;
    break block33;
   }
   HEAP32[$10_1 + 1056 >> 2] = $24_1;
   HEAP16[$10_1 + 1052 >> 1] = 0;
   HEAP32[$10_1 + 1048 >> 2] = 2;
   HEAP32[$10_1 + 1044 >> 2] = 1054792;
   $3_1 = $10_1 + 1040 | 0;
  }
  HEAP32[$10_1 + 1100 >> 2] = $0_1;
  HEAP32[$10_1 + 1096 >> 2] = $3_1;
  HEAP32[$10_1 + 1092 >> 2] = $9_1;
  HEAP32[$10_1 + 1088 >> 2] = $1_1;
  $0_1 = $93($34_1, $10_1 + 1088 | 0);
  global$0 = $10_1 + 1136 | 0;
  return $0_1 | 0;
 }
 
 function $123($0_1, $1_1, $2_1, $3_1, $4_1) {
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
 
 function $124($0_1, $1_1, $2_1) {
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
 
 function $125($0_1, $1_1, $2_1) {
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
 var FUNCTION_TABLE = [null, $119, $2, $122, $120, $47, $5, $46, $45, $48, $61, $70, $5, $79, $78, $83, $77, $76, $74, $75, $5, $73, $81, $80, $82, $72, $71, $5, $89, $88, $90, $87, $113, $114, $97, $108, $110, $112, $121];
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
  "ce_create": $49, 
  "ce_destroy": $50, 
  "ce_out_ptr": $51, 
  "ce_set_boss": $52, 
  "ce_set_dummy": $53, 
  "ce_set_hp": $54, 
  "ce_snapshot": $55, 
  "ce_step": $56, 
  "ce_version": $57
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
