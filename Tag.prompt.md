<!-- @dsCard group="Components" viewport="700x480" name="Cards — ArtistCard, TrackCard" -->
<html><head><link rel="stylesheet" href="../../styles.css"><script src="../../_ds_bundle.js"></script></head>
<body style="margin:0;background:var(--bg-page);padding:24px;box-sizing:border-box;font-family:var(--font-body)">
<div id="root"></div>
<script type="text/babel">
const { ArtistCard, TrackCard } = window.ImpaktEstDioDesignSystem_478635;
const spotifySvg = `<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%"><circle cx="12" cy="12" r="10"/></svg>`;
function Demo(){
  return React.createElement('div',{style:{display:'flex',gap:'24px',flexWrap:'wrap'}},
    React.createElement(ArtistCard,{name:'MC Ravin',genres:['Trap','Rap'],photo:'../../assets/photography/live-session-bw.jpg',instagramUrl:'#',spotifyUrl:'#',icons:{instagram:spotifySvg,spotify:spotifySvg}}),
    React.createElement('div',{style:{width:'320px',display:'flex',flexDirection:'column',gap:'4px'}},
      React.createElement(TrackCard,{title:'Sem Rumo',artist:'MC Ravin',spotifyUrl:'#',icons:{spotify:spotifySvg}}),
      React.createElement(TrackCard,{title:'Madrugada',artist:'MC Ravin',spotifyUrl:'#',icons:{spotify:spotifySvg}})
    )
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(Demo));
</script>
</body></html>
