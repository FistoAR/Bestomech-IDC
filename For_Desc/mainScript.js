document.addEventListener("DOMContentLoaded", () => {

  // const pages = document.querySelectorAll("#flipbook .page");
  // console.log("Total pages found:", pages.length);

  // pages.forEach((page, index) => {
  //   const topsec = document.createElement("div");
  //   const bottomsec = document.createElement("div");
  //   topsec.classList.add("topsec");
  //   bottomsec.classList.add("bottomsec");

  //   if ((index + 1) % 2 !== 0) {
  //     topsec.innerHTML = `<img src="../global assets/Images/Top&Bottom/right1.webp" alt="">`;
  //     bottomsec.innerHTML = `<img src="../global assets/Images/Top&Bottom/right2.webp" alt="">`;
  //   }
  //   else {
  //     topsec.innerHTML = `<img src="../global assets/Images/Top&Bottom/left.webp" alt="">`;
  //     bottomsec.innerHTML = `<img src="../global assets/Images/Top&Bottom/left.webp" alt="">`;
  //   }

  //   const midsec = page.querySelector(".midsec");
  //   page.insertBefore(topsec, midsec);
  //   page.appendChild(bottomsec);

  // });

  // const timing_pulley = {
  //   
  //   "8mm": {
  //     "20mm": {
  //       text: "8MM PITCH HIGH TORQUE PULLEYS (20MM WIDE BELTS)",
  //       table: "../global assets/Images/TimingPulley_8mm/20mm.svg",
  //       images: [
  //         "../global assets/Images/TimingPulley_8mm/20mm1.webp",
  //         "../global assets/Images/TimingPulley_8mm/20mm2.webp",
  //         "../global assets/Images/TimingPulley_8mm/20mm3.webp"
  //       ]
  //     },
  //     "30mm": {
  //       text: "8MM PITCH HIGH TORQUE PULLEYS (30MM WIDE BELTS)",
  //       table: "../global assets/Images/TimingPulley_8mm/30mm.svg",
  //       images: [
  //         "../global assets/Images/TimingPulley_8mm/30mm1.webp",
  //         "../global assets/Images/TimingPulley_8mm/30mm2.webp",
  //         "../global assets/Images/TimingPulley_8mm/30mm3.webp",
  //         "../global assets/Images/TimingPulley_8mm/30mm4.webp"
  //       ]
  //     },
  //     "50mm": {
  //       text: "8MM PITCH HIGH TORQUE PULLEYS (50MM WIDE BELTS)",
  //       table: "../global assets/Images/TimingPulley_8mm/50mm.svg",
  //       images: [
  //         "../global assets/Images/TimingPulley_8mm/50mm1.webp",
  //         "../global assets/Images/TimingPulley_8mm/50mm2.webp",
  //         "../global assets/Images/TimingPulley_8mm/50mm3.webp",
  //         "../global assets/Images/TimingPulley_8mm/50mm4.webp",
  //         "../global assets/Images/TimingPulley_8mm/50mm5.webp"
  //       ]
  //     },
  //     "80mm": {
  //       text: "8MM PITCH HIGH TORQUE PULLEYS (80MM WIDE BELTS)",
  //       table: "../global assets/Images/TimingPulley_8mm/80mm.svg",
  //       images: [
  //         "../global assets/Images/TimingPulley_8mm/80mm1.webp",
  //         "../global assets/Images/TimingPulley_8mm/80mm2.webp",
  //         "../global assets/Images/TimingPulley_8mm/80mm3.webp"
  //       ]
  //     }
  //   },
  //   "14mm": {
  //     "40mm": {
  //       text: "14MM PITCH HIGH TORQUE PULLEYS (40MM WIDE BELTS)",
  //       table: "../global assets/Images/TimingPulley_14mm/40mm.svg",
  //       images: [
  //         "../global assets/Images/TimingPulley_14mm/40mm1.webp",
  //         "../global assets/Images/TimingPulley_14mm/40mm2.webp",
  //         "../global assets/Images/TimingPulley_14mm/40mm3.webp",
  //         "../global assets/Images/TimingPulley_14mm/40mm4.webp",
  //         "../global assets/Images/TimingPulley_14mm/40mm5.webp"
  //       ]
  //     },
  //     "55mm": {
  //       text: "14MM PITCH HIGH TORQUE PULLEYS (55MM WIDE BELTS)",
  //       table: "../global assets/Images/TimingPulley_14mm/50mm.svg",
  //       images: [
  //         "../global assets/Images/TimingPulley_14mm/50mm1.webp",
  //         "../global assets/Images/TimingPulley_14mm/50mm2.webp",
  //         "../global assets/Images/TimingPulley_14mm/50mm3.webp",
  //         "../global assets/Images/TimingPulley_14mm/50mm4.webp"
  //       ]
  //     },
  //     "85mm": {
  //       text: "14MM PITCH HIGH TORQUE PULLEYS (85MM WIDE BELTS)",
  //       table: "../global assets/Images/TimingPulley_14mm/85mm.svg",
  //       images: [
  //         "../global assets/Images/TimingPulley_14mm/85mm1.webp",
  //         "../global assets/Images/TimingPulley_14mm/85mm2.webp",
  //         "../global assets/Images/TimingPulley_14mm/85mm3.webp"
  //       ]
  //     }
  //   }
  // };

  // const pulleySections = [];
  // Object.entries(timing_pulley).forEach(([pitch, data]) => {
  //   if (data.text) {
  //     pulleySections.push(data);
  //   } else {
  //     Object.values(data).forEach(item => pulleySections.push(item));
  //   }
  // });

  // let pageIndex = 1;

  // pulleySections.forEach((section, idx) => {
   
  //   const midsec = pages[pageIndex].querySelector(".midsec");

  //   midsec.innerHTML = `
  //     <div class="timing-pulley-page">
  //       <h3>${section.text}</h3>
  //       <img src="${section.table}" alt="table" class="pulley-table" />
  //       <div class="pulley-images">
  //         ${section.images.map(img => `<img src="${img}" alt="">`).join("")}
  //       </div>
  //     </div>
  //   `;

  //   pageIndex++;
  // });




});