import parseSessionDescription from "./lib/parseSession";

const localAudio = document.querySelector<HTMLAudioElement>("#localAudio");
const remoteAudio = document.querySelector<HTMLAudioElement>("#remoteAudio");
const offerText = document.querySelector<HTMLTextAreaElement>("#offer");

const createOfferBtn = document.querySelector<HTMLButtonElement>("#createOfferBtn");
const acceptOfferBtn = document.querySelector<HTMLButtonElement>("#acceptOfferBtn");
const acceptAnswerBtn = document.querySelector<HTMLButtonElement>("#acceptAnswerBtn");

const pc = new RTCPeerConnection();
let localStream: MediaStream;

async function init() {
  if (!localAudio || !remoteAudio || !offerText) return;
  try {
    localStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    console.log(localStream);
  } catch (err) {
    console.error("Cannot access microphone:", err);
    alert("لطفاً میکروفون خود را فعال کنید.");
    return;
  }
  localAudio.srcObject = localStream;

  localStream.getTracks().forEach((track) => pc.addTrack(track, localStream));

  pc.ontrack = (event) => {
    remoteAudio.srcObject = event.streams[0];
  };

  pc.onicecandidate = (event) => {
    if (!event.candidate) {
      offerText.value = JSON.stringify(pc.localDescription);
    }
  };
}

async function createOffer() {
  const offer = await pc.createOffer();
  await pc.setLocalDescription(offer);
}

async function acceptOffer() {
  if (!offerText?.value) return;
  const offer = parseSessionDescription(offerText.value);
  if (!offer) return;
  await pc.setRemoteDescription(offer);

  const answer = await pc.createAnswer();
  await pc.setLocalDescription(answer);

  offerText.value = JSON.stringify(pc.localDescription);
}

async function acceptAnswer() {
  if (!offerText?.value) return;

  const answer = parseSessionDescription(offerText.value);
  if (!answer) return;
  await pc.setRemoteDescription(answer);
}

init();
createOfferBtn?.addEventListener("click", () => createOffer());
acceptOfferBtn?.addEventListener("click", () => acceptOffer());
acceptAnswerBtn?.addEventListener("click", () => acceptAnswer());
