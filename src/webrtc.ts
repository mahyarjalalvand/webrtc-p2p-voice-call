const pc = new RTCPeerConnection();

const localAudio = document.querySelector<HTMLAudioElement>("#localAudio");
const remoteAudio = document.querySelector<HTMLAudioElement>("#remoteAudio");
const offerText = document.querySelector<HTMLTextAreaElement>("#offer");

const createOfferBtn = (document.querySelector<HTMLButtonElement>("#createOfferBtn")!.onclick = createOffer);
const acceptOfferBtn = (document.querySelector<HTMLButtonElement>("#acceptOfferBtn")!.onclick = acceptOffer);
const acceptAnswerBtn = (document.querySelector<HTMLButtonElement>("#acceptAnswerBtn")!.onclick = acceptAnswer);

let localStream: MediaStream;

async function init() {
  try {
    localStream = await navigator.mediaDevices.getUserMedia({ audio: true });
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
  const offer = JSON.parse(offerText.value);
  await pc.setRemoteDescription(offer);

  const answer = await pc.createAnswer();
  await pc.setLocalDescription(answer);

  offerText.value = JSON.stringify(pc.localDescription);
}

async function acceptAnswer() {
  const answer = JSON.parse(offerText.value);
  await pc.setRemoteDescription(answer);
}

init();
