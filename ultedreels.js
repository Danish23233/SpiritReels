
document.querySelectorAll('.add-character').forEach(button=>{
  button.addEventListener('click',()=>{
    const story=document.getElementById('story');
    if(!story){return;}
    const definition=button.dataset.character;
    const existing=story.value.trim();
    const line=definition+'\\n';
    if(existing.includes(definition.split(' ')[1]+' ')){
      document.getElementById('character-feedback').textContent='That character is already in your story setup.';
      return;
    }
    story.value=line+existing;
    story.dispatchEvent(new Event('input',{bubbles:true}));
    document.getElementById('character-feedback').textContent=button.textContent.replace('Add ','')+' added to your story setup. Open Studio to continue.';
    document.getElementById('make').scrollIntoView({behavior:'smooth'});
  });
});
