function b()
{
    const p = document.getElementById('p2');
    const i = document.querySelector('input');
    if(p.style.display=== 'none')
    {
        p.style.display = 'block'
    }
    else
    {
        p.style.display = 'none'
    }
    if(p.style.display === 'block')
    {
        i.style.border = '1px solid red'
    }
    else
    {
        i.style.border = '1px solid rgba(0, 0, 0, 0.1)'
    }
    
}