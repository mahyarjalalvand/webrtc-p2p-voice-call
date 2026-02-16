function parseSessionDescription(value: string): RTCSessionDescriptionInit | null {
  try {
    const parsed = JSON.parse(value);
    if (typeof parsed === "object" && parsed !== null && "type" in parsed && "sdp" in parsed) {
      return parsed as RTCSessionDescriptionInit;
    }
    return null;
  } catch (err) {
    console.log(err);
    return null;
  }
}
export default parseSessionDescription;
