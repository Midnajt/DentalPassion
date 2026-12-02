import logoUrl from "../../assets/logo.png?url";
import heroUrl from "../../assets/images/hero.jpg?url";
import feathersUrl from "../../assets/images/feathers.png?url";
import portraitUrl from "../../assets/images/marcin-portrait.jpg?url";
import aniaUrl from "../../assets/images/ania.jpg?url";
import wiktorUrl from "../../assets/images/wiktor-poczobutt.jpg?url";
import stellaUrl from "../../assets/images/stella-stepniewska.png?url";
import agnieszkaUrl from "../../assets/images/agnieszka_fundowska.png?url";
import fbUrl from "../../assets/images/fb.png?url";
import znanyUrl from "../../assets/images/znanylekarz.png?url";
import placeholderM from "../../assets/images/team-placeholder-m.svg?url";
import placeholderF from "../../assets/images/team-placeholder-f.svg?url";
import event1 from "../../assets/events/first/1.jpg?url";
import event2 from "../../assets/events/first/2.jpg?url";
import event3 from "../../assets/events/first/3.jpg?url";
import event4 from "../../assets/events/first/4.jpg?url";
import event5 from "../../assets/events/first/5.jpg?url";
import reelThumb from "../../assets/events/summer/reel-thumb.jpg?url";
import postural1 from "../../assets/events/postural/1.png?url";
import postural2 from "../../assets/events/postural/2.png?url";
import postural3 from "../../assets/events/postural/3.png?url";
import occlusionSkull from "../../assets/events/occlusion-posture/skull-planes.jpg?url";
import occlusionCertificate from "../../assets/events/occlusion-posture/certificate.jpg?url";
import occlusionTympanum from "../../assets/events/occlusion-posture/tympanum.jpg?url";
import occlusionFetal from "../../assets/events/occlusion-posture/fetal-skull.jpg?url";
import zoomDemo from "../../assets/events/philips-zoom/demo.jpg?url";
import zoomBanner from "../../assets/events/philips-zoom/banner.jpg?url";
import zoomAudience from "../../assets/events/philips-zoom/audience.jpg?url";
import zoomPoster from "../../assets/events/philips-zoom/poster.jpg?url";
import zoomPortrait from "../../assets/events/philips-zoom/portrait.jpg?url";
import infodentWebinar from "../../assets/events/infodent/webinar.png?url";

export const assets = {
  logo: logoUrl,
  hero: heroUrl,
  feathers: feathersUrl,
  portrait: portraitUrl,
  ania: aniaUrl,
  wiktor: wiktorUrl,
  stella: stellaUrl,
  agnieszka: agnieszkaUrl,
  facebookIcon: fbUrl,
  znanyLekarzIcon: znanyUrl,
  placeholderM,
  placeholderF,
  events: {
    first: [event1, event2, event3, event4, event5] as const,
    postural: [postural1, postural2, postural3] as const,
    occlusionPosture: [occlusionSkull, occlusionCertificate, occlusionTympanum, occlusionFetal] as const,
    philipsZoom: [zoomDemo, zoomBanner, zoomAudience, zoomPoster, zoomPortrait] as const,
    infodentWebinar,
    reelThumb,
  },
} as const;
