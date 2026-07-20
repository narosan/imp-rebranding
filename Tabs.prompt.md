<!-- @dsCard group="Components" viewport="700x260" name="Core — Button, Tag, IconButton" -->
<html><head><link rel="stylesheet" href="../../styles.css"><script src="../../_ds_bundle.js"></script></head>
<body style="margin:0;background:var(--bg-page);padding:24px;box-sizing:border-box;font-family:var(--font-body)">
<div id="root"></div>
<script type="text/babel">
const { Button, Tag, IconButton } = window.ImpaktEstDioDesignSystem_478635;
const instaSvg = `<svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%"><circle cx="12" cy="12" r="10"/></svg>`;
function Demo(){
  return React.createElement('div',{style:{display:'flex',flexDirection:'column',gap:'20px'}},
    React.createElement('div',{style:{display:'flex',gap:'12px',flexWrap:'wrap',alignItems:'center'}},
      React.createElement(Button,{variant:'primary'},'Marcar Sessão'),
      React.createElement(Button,{variant:'secondary'},'Ver Perfil'),
      React.createElement(Button,{variant:'ghost'},'Saiba mais'),
      React.createElement(Button,{variant:'primary',disabled:true},'Indisponível')
    ),
    React.createElement('div',{style:{display:'flex',gap:'8px',flexWrap:'wrap'}},
      React.createElement(Tag,null,'Trap'),
      React.createElement(Tag,{tone:'neon'},'Disponível'),
      React.createElement(Tag,{tone:'purple'},'Novo')
    ),
    React.createElement('div',{style:{display:'flex',gap:'10px'}},
      React.createElement(IconButton,{icon:instaSvg,label:'Instagram',href:'#'}),
      React.createElement(IconButton,{icon:instaSvg,label:'Spotify',href:'#',tone:'filled'})
    )
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(Demo));
</script>
</body></html>
