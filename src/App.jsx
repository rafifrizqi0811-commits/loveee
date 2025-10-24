import React, { useEffect, useMemo, useRef, useState } from "react";

/* ----------------- DATA ----------------- */
const YOUR_NAME = "Rafif Rizqi Ramadhan";
const PARTNER = "Audreyelle Febyari";
const SINCE = "Since March 2025";
const OFFICIAL = "Officially since 25/08/2025";
const PASSCODE = "250825";

/* HERO slideshow (fit contain) */
const HERO = [
  "https://imgur.com/xh9pbX2.jpg",
  "https://imgur.com/PecE2QL.jpg",
  "https://imgur.com/h2NDvPa.jpg",
  "https://imgur.com/wjwgEN3.jpg"
];

/* OUR STORY */
const STORIES = [
  {
    title: "Gym",
    img: "https://imgur.com/xh9pbX2.jpg",
    text: "We’d been to the gym before, but this was the first time we came back as more than friends. New feeling, same team — stronger together every time."
  },
  {
    title: "Photobooth",
    img: "https://imgur.com/YBS4zFK.jpg",
    text: "We were hanging out with friends at a Harry Potter–themed café and found a photobooth. Our first photos there — silly, warm, and a little bit magical."
  },
  {
    title: "Date Night",
    img: "https://imgur.com/PecE2QL.jpg",
    text: "We went to look for fabric at a tailor, then stopped by a café called Nerd Lab. The vibes were cozy, the drinks were great, and our favorite dish was coto Makassar."
  },
  {
    title: "First Mall in Jakarta",
    img: "https://imgur.com/h2NDvPa.jpg",
    text: "On the way back from Bandung we stopped at Central Park. We spent time in OH SOME, played the claw machine, laughed hard, got annoyed, and finally won a plushie — we named it MOMO."
  },
  {
    title: "The Last Picture Before LDR",
    img: "https://imgur.com/wjwgEN3.jpg",
    text: "You took me to the airport. My flight was at 4 PM and got delayed, so we had more time together. We ate at Soekarno–Hatta and took this photo. It became our last picture before the distance, and we were both so quiet for a bit."
  }
];

/* GALLERY – 15 foto loop tengah blur sisi */
const GALLERY = [
  "https://imgur.com/yBSK6Rc.jpg","https://imgur.com/XOamrYs.jpg",
  "https://imgur.com/Q7NYpLy.jpg","https://imgur.com/vsQyZns.jpg",
  "https://imgur.com/YbpF040.jpg","https://imgur.com/9PLvvWi.jpg",
  "https://imgur.com/wOnxeyr.jpg","https://imgur.com/oTmEJLL.jpg",
  "https://imgur.com/BGwQxCr.jpg","https://imgur.com/fzxKjFx.jpg",
  "https://imgur.com/YLTe86U.jpg","https://imgur.com/chk45ZS.jpg",
  "https://imgur.com/PGZVkRU.jpg","https://imgur.com/qotKlax.jpg",
  "https://imgur.com/PQdXkfW.jpg"
];

/* Ucapan panjang (Indo) */
const LONG_MSG = `happyy anniv sayaang aku mau ucapin terimakasiii buatt semua semuanyaa yang udaa terjadi selama kita bersama aku happy sekali bersama kamu aku harap kita selalu bareng selamanyaa walaupun skarang kita ldr tapi aku yakin kitaa bisa melewatin rintangan ini semua aku harap kita kita makin saling mengerti makin sayang makin kompak makin seruu dan saling menjaga kepercayaan ituuu sajaa sayaangg ILOVEYOUUSOOOMUCHHHH!!`;

/* Spotify */
const SPOTIFY = "https://open.spotify.com/embed/playlist/1RGNqa6bQBtHNorXZWGoqC?utm_source=generator&theme=0";

/* ------------------------------------------------------- */

export default function App(){
  /* lock */
  const [unlocked,setUnlocked] = useState(false);
  const [pin,setPin] = useState("");

  /* audio */
  const audioRef = useRef(null);
  const [playing,setPlaying] = useState(false);

  /* pages slider */
  const [page,setPage] = useState(0); // 0 story,1 gallery,2 music,3 anniv
  const total = 4;

  /* hero & gallery index */
  const [h,setH] = useState(0);
  const [g,setG] = useState(0);

  /* toast easter egg */
  const [toast,setToast] = useState("");

  /* modal story */
  const [modal,setModal] = useState(null);

  /* anniversary long press */
  const hold = useRef(null);
  const [showMsg,setShowMsg] = useState(false);

  /* hero auto change */
  useEffect(()=>{ const t=setInterval(()=>setH(v=>(v+1)%HERO.length),3000); return ()=>clearInterval(t);},[]);

  /* gallery loop */
  useEffect(()=>{ const t=setInterval(()=>setG(v=>(v+1)%GALLERY.length),3000); return ()=>clearInterval(t);},[]);

  const play = async()=>{ try{ await audioRef.current.play(); setPlaying(true);}catch{} }
  const pause = ()=>{ audioRef.current.pause(); setPlaying(false); }

  /* unlock */
  const inputKey = (k)=>{
    if(k==="reset"){ setPin(""); return; }
    const next = (pin + k).slice(0,6);
    setPin(next);
    if(next.length===6){
      if(next===PASSCODE){
        setUnlocked(true);
        setTimeout(()=>play(),120);
      } else { setPin(""); }
    }
  };

  const go = i => setPage(Math.max(0,Math.min(total-1,i)));

  /* alooo cantikk (page 0 only) – long press 1s, hilang saat dilepas */
  const aloTimer = useRef(null);
  const startAlo = ()=>{ aloTimer.current = setTimeout(()=> setToast("ILOVEYOUU CANTIKK"), 1000); }
  const endAlo = ()=>{ clearTimeout(aloTimer.current); setToast(""); }

  /* lock clue hold */
  const [showClue,setShowClue] = useState(false);
  const clueTimer = useRef(null);
  const startClue = ()=>{ clueTimer.current = setTimeout(()=> setShowClue(true), 1000); }
  const endClue = ()=>{ clearTimeout(clueTimer.current); setShowClue(false); }

  /* flower rain */
  const spawnPetal = ()=>{
    for(let i=0;i<100;i++){
      const el=document.createElement("div");
      el.className="petal";
      el.style.left = Math.random()*100 + "vw";
      el.style.animationDuration = (5+Math.random()*5)+"s";
      el.style.opacity = 0.9;
      document.body.appendChild(el);
      setTimeout(()=> el.remove(), 11000);
    }
  };

  /* gallery window (3 item: kiri-aktif-kanan) */
  const galleryWindow = useMemo(()=>{
    const left = (g-1+GALLERY.length)%GALLERY.length;
    const right = (g+1)%GALLERY.length;
    return [left,g,right];
  },[g]);

  return (<>
    {/* badge easter egg (stay di page 0) */}
    {page===0 && (
      <button className="badge"
        onMouseDown={startAlo} onMouseUp={endAlo} onMouseLeave={endAlo}
        onTouchStart={startAlo} onTouchEnd={endAlo} onTouchCancel={endAlo}>
        alooo cantikk
      </button>
    )}
    {toast && <div className="toast">{toast}</div>}

    {/* tombol music (muncul sesudah unlock) */}
    {unlocked && (
      <div className="fab">
        {playing ? <button className="btn" onClick={pause}>Pause</button>
                 : <button className="btn" onClick={play}>Play</button>}
      </div>
    )}

    {/* HERO (Halaman Pertama) */}
    <div className="container">
      <div className="card" style={{display:"grid",gridTemplateColumns:"1.2fr .95fr",gap:22,alignItems:"center"}}>
        <div>
          <div className="subtle" style={{fontWeight:700}}>{SINCE}  {OFFICIAL}</div>
          <h1 className="h1">{YOUR_NAME} &<br/>{PARTNER}</h1>
          <div className="subtle">
            A small place to keep our footprints photos stories and all the simple things that make us choose each other day after day.
          </div>
          <div style={{marginTop:14,display:"flex",gap:10,flexWrap:"wrap"}}>
            <button className="btn" onClick={()=>go(0)}>Our Story</button>
            <button className="btn" onClick={()=>go(1)} style={{background:"#fda4af"}}>Gallery</button>
            <button className="btn" onClick={()=>go(2)} style={{background:"#fbcfe8"}}>Music</button>
            <button className="btn" onClick={()=>go(3)} style={{background:"#f9a8d4"}}>Anniversary</button>
          </div>
        </div>
        <div className="heroImgWrap">
          <img className="heroImg" src={HERO[h]} alt="us"/>
        </div>
      </div>
    </div>

    {/* SLIDES (horizontal) */}
    <div className="viewport">
      <div className="slides" style={{transform:`translateX(-${page*100}%)`}}>
        {/* 0 Our Story */}
        <section className="slide">
          <div className="container">
            <h2 style={{margin:"4px 0 14px"}}>Our Story</h2>
            <div className="storyGrid">
              {STORIES.map((s,i)=>(
                <div key={i} className="card storyCard" onClick={()=>setModal(s)}>
                  <img src={s.img} alt={s.title}/>
                  <div>
                    <h3 style={{margin:"6px 0 8px"}}>{s.title}</h3>
                    <div className="subtle">{s.text}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 1 Gallery */}
        <section className="slide">
          <div className="container">
            <h2 style={{margin:"4px 0 12px",textAlign:"center"}}>Gallery</h2>
            <div className="galleryWrap">
              <div className="galleryTrack">
                {galleryWindow.map((idx,i)=>(
                  <div key={i} className={`gItem ${i===1?"active":""}`}>
                    <img src={GALLERY[idx]} alt="gallery"/>
                  </div>
                ))}
              </div>
            </div>
            <div className="dots">
              {GALLERY.slice(0,5).map((_,i)=>(<div key={i} className={`dot ${i===(g%5)?"active":""}`}/>))}
            </div>
          </div>
        </section>

        {/* 2 Music */}
        <section className="slide">
          <div className="container">
            <h2 style={{margin:"4px 0 12px"}}>Music</h2>
            <iframe
              style={{borderRadius:12,width:"100%",height:380}}
              src={SPOTIFY}
              frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy">
            </iframe>
          </div>
        </section>

        {/* 3 Anniversary */}
        <section className="slide">
          <div className="container">
            <h2 style={{margin:"4px 0 12px"}}>Anniversary</h2>
            <div className="card" style={{textAlign:"center"}}>
              <h3 className="h1" style={{fontSize:"28px"}}>Happy Anniversary, sayang</h3>
              <p className="subtle">Long-press the hearts to reveal the message.</p>
              <button className="longbtn"
                onMouseDown={()=>{hold.current=setTimeout(()=>{setShowMsg(true);spawnPetal();},1000)}}
                onMouseUp={()=>{clearTimeout(hold.current); setShowMsg(false);}}
                onMouseLeave={()=>{clearTimeout(hold.current); setShowMsg(false);}}
                onTouchStart={()=>{hold.current=setTimeout(()=>{setShowMsg(true);spawnPetal();},1000)}}
                onTouchEnd={()=>{clearTimeout(hold.current); setShowMsg(false);}}
              >
                ❤️ ❤️ ❤️ ❤️ ❤️ ❤️ ❤️ ❤️ ❤️ ❤️ ❤️ ❤️ ❤️ ❤️
              </button>
              {showMsg && (<div style={{marginTop:18,fontWeight:600}} className="subtle">{LONG_MSG}</div>)}
            </div>
          </div>
        </section>
      </div>

      <div className="dots" style={{margin:"10px 0 26px"}}>
        {Array.from({length:total}).map((_,i)=>(
          <div key={i} className={`dot ${i===page?"active":""}`} onClick={()=>go(i)}/>
        ))}
      </div>
    </div>

    {/* FOOTER */}
    <div className="container subtle footer">
      Made with ❤️ by Rafif Rizqi Ramadhan for Audreyelle Febyari
    </div>

    {/* MODAL STORY */}
    {modal && (
      <div className="modalMask" onClick={()=>setModal(null)}>
        <div className="modal" onClick={e=>e.stopPropagation()}>
          <img src={modal.img} alt={modal.title}
               style={{maxWidth:"86vw",maxHeight:"60vh",objectFit:"contain",display:"block",margin:"0 auto 10px"}}/>
          <h3 style={{margin:"6px 0 8px"}}>{modal.title}</h3>
          <div className="subtle" style={{maxWidth:700}}>{modal.text}</div>
          <div style={{textAlign:"right",marginTop:10}}><button className="btn" onClick={()=>setModal(null)}>Close</button></div>
        </div>
      </div>
    )}

    {/* LOCKSCREEN */}
    {!unlocked && (
      <div className="lockWrap">
        <div className="lockCard">
          <div style={{display:"flex",gap:10,alignItems:"center",justifyContent:"center",marginBottom:10}}>
            <button
              onMouseDown={()=>{clueTimer.current=setTimeout(()=>setShowClue(true),1000)}}
              onMouseUp={()=>{clearTimeout(clueTimer.current); setShowClue(false);}}
              onMouseLeave={()=>{clearTimeout(clueTimer.current); setShowClue(false);}}
              onTouchStart={()=>{clueTimer.current=setTimeout(()=>setShowClue(true),1000)}}
              onTouchEnd={()=>{clearTimeout(clueTimer.current); setShowClue(false);}}
              className="btn" style={{background:"#fbcfe8",color:"#be185d"}}
            >❤️🔑</button>
            {showClue && <div className="subtle" style={{fontWeight:700}}>It all started on a special date only we’ll never forget 💗</div>}
          </div>
          <h3 className="h1" style={{fontSize:"28px",textAlign:"center"}}>Private Page</h3>
          <div style={{display:"flex",gap:8,justifyContent:"center",margin:"8px 0"}}>
            {Array.from({length:6}).map((_,i)=>(<div key={i} style={{width:10,height:10,borderRadius:999,background:i<pin.length? "#f43f5e":"#fbcfe8"}}/>))}
          </div>
          <div className="keypad">
            {[1,2,3,4,5,6,7,8,9].map(n=>(<button key={n} className="key" onClick={()=>inputKey(String(n))}>{n}</button>))}
            <button className="key" onClick={()=>setPin("")}>Reset</button>
            <button className="key" onClick={()=>inputKey("0")}>0</button>
            <button className="key" onClick={()=>setPin(pin.slice(0,-1))}>⌫</button>
          </div>
        </div>
      </div>
    )}

    {/* AUDIO */}
    <audio ref={audioRef} src="/song.mp3" preload="auto" loop />
  </>);
}
