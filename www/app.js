const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const roles={presbitero:{es:'Presbítero',en:'Presbyter',titleEs:'Administrador del circuito',titleEn:'Circuit administrator'},tesorero:{es:'Tesorero',en:'Treasurer',titleEs:'Finanzas',titleEn:'Finance'},secretario:{es:'Secretario',en:'Secretary',titleEs:'Secretaría',titleEn:'Secretariat'},pastor:{es:'Pastor',en:'Pastor',titleEs:'Pastor · Iglesia Central',titleEn:'Pastor · Central Church'},maestro:{es:'Maestro ITAIC',en:'ITAIC Teacher',titleEs:'Maestro · Ana Lucía Ríos',titleEn:'Teacher · Ana Lucía Ríos'},itaic:{es:'Administrador ITAIC',en:'ITAIC Administrator',titleEs:'Administración del instituto',titleEn:'Institute administrator'}};
let lang='es',role='presbitero',page='dashboard',filter='',selectedYear='2026',finance=[],members=[
 {name:'María Fernanda Gómez',id:'1067245891',age:34,sex:'Femenino',civil:'Casado',baptized:true,church:'Iglesia Central'},
 {name:'Carlos Andrés Pérez',id:'1102834567',age:42,sex:'Masculino',civil:'Casado',baptized:true,church:'Iglesia Central'},
 {name:'Daniela Ríos Martínez',id:'1004528311',age:16,sex:'Femenino',civil:'No aplica',baptized:false,church:'Iglesia Central'},
 {name:'José Miguel Torres',id:'1098324550',age:28,sex:'Masculino',civil:'Soltero',baptized:true,church:'Iglesia Central'},
 {name:'Lucía Esther Díaz',id:'1056743220',age:61,sex:'Femenino',civil:'Unión libre',baptized:false,church:'Iglesia Central'}
];
const churches=[['Iglesia Central','Calle 15 # 8-42 · Montería','Pr. José Martínez','128'],['Iglesia Betania','Barrio La Granja · Montería','Pr. David López','86'],['Iglesia El Redentor','Carrera 7 · Cereté','Pr. Samuel Ríos','74'],['Iglesia Nueva Vida','Vía a Planeta Rica · Montería','Pr. Andrés Pérez','52']];
const verseList=[['Todo lo que hagan, háganlo de corazón, como para el Señor.','Colosenses 3:23'],['El Señor es mi pastor, nada me faltará.','Salmos 23:1'],['Esfuércense y cobren ánimo; no teman ni tengan miedo.','Deuteronomio 31:6'],['Porque donde están dos o tres reunidos en mi nombre, allí estoy yo.','Mateo 18:20']];
const I={es:{welcome:'CIRCUITO CÓRDOBA',signIn:'Bienvenido',signHint:'Ingresa tus credenciales para continuar.',userLabel:'Cédula',privacyNotice:'Aviso de privacidad',passwordLabel:'Contraseña',enter:'Ingresar',previewRole:'Vista de demostración por rol',workspace:'ESPACIO DE TRABAJO',helpTitle:'¿Necesitas ayuda?',helpText:'Consulta con el administrador del circuito.',logout:'Cerrar sesión',dashboard:'Panel general',churches:'Iglesias',finance:'Finanzas',secretary:'Secretaría',itaic:'ITAIC',pastors:'Pastores',teachers:'Maestros',overview:'Resumen',reports:'Informes',members:'Miembros',hello:'Buenos días',circuit:'Circuito Córdoba',newChurch:'Añadir iglesia',generate:'Generar informe',download:'Exportar',addMember:'Añadir miembro',addMovement:'Registrar movimiento',viewAll:'Ver todos',totalChurches:'Iglesias del circuito',totalMembers:'Miembros',baptized:'Bautizados',monthlyIncome:'Ingresos del mes',recentActivity:'Actividad reciente',churchOverview:'Iglesias del circuito',quickStats:'Resumen del circuito',active:'Activa',membersLabel:'miembros',churchLabel:'Iglesia',pastorLabel:'Pastor asignado',address:'Dirección',status:'Estado',actions:'Acciones',search:'Buscar…',allChurches:'Todas las iglesias',member:'Miembro',document:'Documento',age:'Edad',sex:'Sexo',civil:'Estado civil',baptism:'Bautismo',yes:'Bautizado',no:'No bautizado',balance:'Saldo actual',initial:'Saldo inicial',income:'Ingresos',expenses:'Egresos',final:'Saldo final',description:'Descripción',date:'Fecha',closePeriod:'Cerrar periodo',periodClosed:'Periodo cerrado',students:'Estudiantes',year1:'Primer año',year2:'Segundo año',year3:'Tercer año',campuses:'Sedes',teachersTitle:'Asignación de maestros',pastoral:'Administración pastoral',newPastor:'Añadir pastor',academic:'Preparación académica',enroll:'Inscribir estudiante',grades:'Calificaciones',all:'Todos',children:'Niños',men:'Caballeros',women:'Damas',churchDetail:'Detalle de iglesia',reportReady:'Informe generado y listo para exportar.',empty:'No hay registros para mostrar.',save:'Guardar',cancel:'Cancelar',name:'Nombres y apellidos',roleLabel:'Rol',select:'Seleccionar',monthlyReport:'Informe mensual',memberAdded:'Miembro guardado correctamente.',movementAdded:'Movimiento registrado correctamente.',churchAdded:'Iglesia añadida correctamente.',registered:'Registros',thisMonth:'Este mes',pending:'Pendiente',closed:'Cerrado',dateRange:'Periodo: enero – diciembre 2026',financeSubtitle:'Consulta y genera informes financieros del circuito.',secretarySubtitle:'Información y estadísticas de membresía del circuito.',churchesSubtitle:'Iglesias que conforman el Circuito Córdoba.',itaicSubtitle:'Instituto Teológico de la AIC.',pastorsSubtitle:'Equipo pastoral del circuito.',membersSubtitle:'Personas registradas en tu iglesia.',financeSubtitlePastor:'Movimientos y saldo del periodo actual.',noAccess:'Este módulo no está disponible para tu rol.'},en:{welcome:'CÓRDOBA CIRCUIT',signIn:'Welcome',signHint:'Sign in with your credentials to continue.',userLabel:'ID number',privacyNotice:'Privacy notice',passwordLabel:'Password',enter:'Sign in',previewRole:'Demo view by role',workspace:'WORKSPACE',helpTitle:'Need help?',helpText:'Contact the circuit administrator.',logout:'Sign out',dashboard:'Overview',churches:'Churches',finance:'Finance',secretary:'Secretariat',itaic:'ITAIC',pastors:'Pastors',teachers:'Teachers',overview:'Overview',reports:'Reports',members:'Members',hello:'Good morning',circuit:'Córdoba Circuit',newChurch:'Add church',generate:'Generate report',download:'Export',addMember:'Add member',addMovement:'Add transaction',viewAll:'View all',totalChurches:'Circuit churches',totalMembers:'Members',baptized:'Baptized',monthlyIncome:'Monthly income',recentActivity:'Recent activity',churchOverview:'Circuit churches',quickStats:'Circuit overview',active:'Active',membersLabel:'members',churchLabel:'Church',pastorLabel:'Assigned pastor',address:'Address',status:'Status',actions:'Actions',search:'Search…',allChurches:'All churches',member:'Member',document:'ID number',age:'Age',sex:'Gender',civil:'Marital status',baptism:'Baptism',yes:'Baptized',no:'Not baptized',balance:'Current balance',initial:'Opening balance',income:'Income',expenses:'Expenses',final:'Closing balance',description:'Description',date:'Date',closePeriod:'Close period',periodClosed:'Period closed',students:'Students',year1:'First year',year2:'Second year',year3:'Third year',campuses:'Campuses',teachersTitle:'Teacher assignments',pastoral:'Pastoral administration',newPastor:'Add pastor',academic:'Academic background',enroll:'Enroll student',grades:'Grades',all:'All',children:'Children',men:'Men',women:'Women',churchDetail:'Church details',reportReady:'Report generated and ready to export.',empty:'No records to display.',save:'Save',cancel:'Cancel',name:'Full name',roleLabel:'Role',select:'Select',monthlyReport:'Monthly report',memberAdded:'Member saved successfully.',movementAdded:'Transaction recorded successfully.',churchAdded:'Church added successfully.',registered:'Records',thisMonth:'This month',pending:'Pending',closed:'Closed',dateRange:'Period: January – December 2026',financeSubtitle:'Review and generate circuit financial reports.',secretarySubtitle:'Membership information and statistics for the circuit.',churchesSubtitle:'Churches that make up the Córdoba Circuit.',itaicSubtitle:'AIC Theological Institute.',pastorsSubtitle:'Pastoral team of the circuit.',membersSubtitle:'People registered in your church.',financeSubtitlePastor:'Transactions and balance for the current period.',noAccess:'This module is not available for your role.'}};
const t=k=>I[lang][k]||({amount:lang==='es'?'Valor':'Amount'}[k])||k;
function pickVerse(){let v=verseList[Math.floor(Math.random()*verseList.length)];$('#verse').innerHTML=`<span>“</span><p>${v[0]}</p><cite>${v[1]}</cite>`}
pickVerse(); $('#loginLang').onclick=()=>{lang=lang==='es'?'en':'es';updateLogin()};function updateLogin(){$$('.login-screen [data-i18n]').forEach(e=>e.textContent=t(e.dataset.i18n));$('#loginLang').textContent=lang==='es'?'EN':'ES';document.documentElement.lang=lang;}
$('#togglePass').onclick=()=>{let i=$('#passInput');i.type=i.type==='password'?'text':'password'};
$$('.role-pills button').forEach(b=>b.onclick=()=>{role=b.dataset.role;$('#userInput').value=b.textContent;$('#passInput').value='demo';login()});$('#loginForm').onsubmit=e=>{e.preventDefault();login()};
function login(){if(!$('#userInput').value||!$('#passInput').value)return;$('#login').classList.add('hidden');$('#sidebar').classList.remove('open');$('#app').classList.remove('hidden');$('#userName').textContent=roles[role][lang];$('#userRole').textContent=roles[role][lang==='es'?'titleEs':'titleEn'];$('#avatar').textContent=roles[role][lang][0];page='dashboard';renderNav();renderPage()}
$('#logout').onclick=()=>{$('#app').classList.add('hidden');$('#login').classList.remove('hidden')};$('#langToggle').onclick=()=>{lang=lang==='es'?'en':'es';updateLogin();$('#langToggle').textContent=lang.toUpperCase();$('#userName').textContent=roles[role][lang];$('#userRole').textContent=roles[role][lang==='es'?'titleEs':'titleEn'];renderNav();renderPage()};$('#mobileMenu').onclick=()=>$('#sidebar').classList.toggle('open');
const navByRole={presbitero:['dashboard','churches','finance','secretary','itaic','pastors'],tesorero:['dashboard','finance'],secretario:['dashboard','secretary'],pastor:['dashboard','members','finance','itaic','teachers']};const navInfo={dashboard:['⌂','dashboard'],churches:['⌂','churches'],finance:['◈','finance'],secretary:['▤','secretary'],itaic:['✧','itaic'],pastors:['♙','pastors'],members:['♙','members'],teachers:['▧','teachers']};
function renderNav(){const list=navByRole[role];$('#navigation').innerHTML=list.map((key,i)=>`${i===1?'<div class="nav-sep"></div>':''}<button class="nav-item ${page===key?'active':''}" data-page="${key}"><span class="nav-icon">${navInfo[key][0]}</span>${t(navInfo[key][1])}</button>`).join('');$$('.nav-item').forEach(b=>b.onclick=()=>{page=b.dataset.page;$('#sidebar').classList.remove('open');renderNav();renderPage()})}
function pageHead(title,sub,action=''){return `<div class="page-head"><div><div class="eyebrow-line">${t('circuit').toUpperCase()}</div><h1>${title}</h1><p>${sub}</p></div><div class="head-actions">${action}</div></div>`}
function stats(items){return `<div class="stats-grid">${items.map(([ico,label,val,note])=>`<article class="stat-card"><div class="stat-top"><span>${label}</span><span class="stat-icon">${ico}</span></div><div class="stat-value">${val}</div><div class="stat-note">${note}</div></article>`).join('')}</div>`}
function churchRows(){let list=role==='pastor'?[churchFirst()]:churches;return `<div class="church-list">${list.map((c,i)=>`<div class="church-row"><div class="church-emblem">⌂</div><div><b>${c[0]}</b><small>${c[1]}</small></div><div class="row-end"><b>${c[3]}</b><small>${t('membersLabel')}</small></div><button class="text-link" data-church="${i}">→</button></div>`).join('')}</div>`}
function activityRows(){return `<div class="activity"><div class="activity-row"><div class="activity-dot">＋</div><div><b>${lang==='es'?'Nuevo miembro registrado':'New member registered'}</b><small>Iglesia Central · María Fernanda Gómez</small></div><time>09:42</time></div><div class="activity-row"><div class="activity-dot">◈</div><div><b>${lang==='es'?'Informe mensual enviado':'Monthly report submitted'}</b><small>Iglesia Betania · ${lang==='es'?'Finanzas':'Finance'}</small></div><time>Ayer</time></div><div class="activity-row"><div class="activity-dot">✧</div><div><b>${lang==='es'?'Matrículas ITAIC actualizadas':'ITAIC enrollment updated'}</b><small>${lang==='es'?'Instituto teológico':'Theological institute'} · 3 ${lang==='es'?'estudiantes':'students'}</small></div><time>12 jun</time></div></div>`}
function dashboard(){let pastor=role==='pastor',secret=role==='secretario';let s=stats([[ '⌂',t('totalChurches'),pastor?'1':'12',lang==='es'?'en el circuito':'in circuit'],['♙',t('totalMembers'),pastor?'128':'1,246',`<span class="positive">↑ 4.8%</span> ${lang==='es'?'este año':'this year'}`],['✧',t('baptized'),pastor?'96':'918',lang==='es'?'73.6% del total':'73.6% of total'],['◈',t('monthlyIncome'),pastor?'$2.450.000':'$18.640.000',t('thisMonth')]]);if(secret)s=stats([['♙',t('totalMembers'),'1,246',t('registered')],['✧',t('baptized'),'918','73.6%'],['♀',t('women'),'698',lang==='es'?'56% del total':'56% of total'],['♧',t('children'),'184',lang==='es'?'menores de 13 años':'under 13 years']]);return `${pageHead(`${t('hello')}, ${roles[role][lang]} 👋`,lang==='es'?'Aquí tienes el resumen de actividad del circuito.':'Here is the circuit activity overview.')} ${s}<div class="grid-2"><section class="panel"><div class="panel-head"><div><h2>${t('churchOverview')}</h2><p>${t('dateRange')}</p></div>${role==='presbitero'?`<button class="text-link" data-go="churches">${t('viewAll')} →</button>`:''}</div>${churchRows()}</section><section class="panel"><div class="panel-head"><div><h2>${t('recentActivity')}</h2><p>${lang==='es'?'Últimos movimientos del circuito':'Latest circuit activity'}</p></div></div>${activityRows()}</section></div>`}
function churchPage(){return `${pageHead(t('churches'),t('churchesSubtitle'),`<button class="primary" data-modal="church">＋ ${t('newChurch')}</button>`)}<section class="panel"><div class="panel-head"><div><h2>${t('churchOverview')}</h2><p>${churches.length} ${t('churches').toLowerCase()} · ${t('dateRange')}</p></div><button class="secondary" data-export="churches">${t('generate')} →</button></div>${churchRows()}</section>`}
function financePage(){let totalIn=2450000+612000+455000,totalOut=1130000+302000+221000;return `${pageHead(t('finance'),role==='pastor'?t('financeSubtitlePastor'):t('financeSubtitle'),`<button class="primary" data-do="report">${t('generate')} →</button>`)}<div class="summary-band"><div><small>${t('initial')}</small><b>$8.420.000</b></div><div><small>${t('income')}</small><b>$${totalIn.toLocaleString('es-CO')}</b></div><div><small>${t('expenses')}</small><b>$${totalOut.toLocaleString('es-CO')}</b></div></div><section class="panel"><div class="panel-head"><div><h2>${t('monthlyReport')} · ${selectedYear}</h2><p>${role==='pastor'?HOME_CHURCH:t('allChurches')}</p></div><span class="status ${role==='pastor'?'pending':''}">${role==='pastor'?t('pending'):t('closed')}</span></div><div class="table-card"><table class="data-table"><thead><tr><th>${t('churchLabel')}</th><th>${t('initial')}</th><th>${t('income')}</th><th>${t('expenses')}</th><th>${t('final')}</th><th>${t('status')}</th></tr></thead><tbody>${(role==='pastor'?[churchFirst()]:churches).map((c,i)=>`<tr><td><strong>${c[0]}</strong></td><td>$${(1800000+i*380000).toLocaleString('es-CO')}</td><td class="amount">$${(2450000-i*260000).toLocaleString('es-CO')}</td><td>$${(1130000-i*110000).toLocaleString('es-CO')}</td><td><strong>$${(3120000+i*230000).toLocaleString('es-CO')}</strong></td><td><span class="status ${i===3&&role!=='pastor'?'pending':''}">${i===3&&role!=='pastor'?t('pending'):t('closed')}</span></td></tr>`).join('')}</tbody></table></div>${role==='pastor'?`<div class="head-actions" style="justify-content:flex-end;margin-top:15px"><button class="secondary" data-modal="movement">＋ ${t('addMovement')}</button><button class="primary" data-do="close">${t('closePeriod')} →</button></div>`:''}</section><section class="panel"><div class="panel-head"><div><h2>${t('recentActivity')}</h2><p>${HOME_CHURCH}</p></div></div><div class="table-card"><table class="data-table"><thead><tr><th>${t('date')}</th><th>${t('description')}</th><th>${t('income')} / ${t('expenses')}</th><th>${t('amount')}</th></tr></thead><tbody>${(finance.length?finance:[{date:'2026-06-01',description:lang==='es'?'Diezmos del domingo':'Sunday tithes',type:t('income'),amount:2450000},{date:'2026-06-04',description:lang==='es'?'Servicios públicos':'Utilities',type:t('expenses'),amount:320000}]).map(m=>`<tr><td>${m.date}</td><td>${m.description}</td><td>${m.type||t('income')}</td><td class="amount">$${Number(m.amount).toLocaleString('es-CO')}</td></tr>`).join('')}</tbody></table></div></section>`}
function memberRows(){let data=members.filter(m=>`${m.name} ${m.id}`.toLowerCase().includes(filter.toLowerCase()));return data.map(m=>`<tr><td><div class="person-cell"><span class="mini-avatar">${m.name.split(' ').map(x=>x[0]).slice(0,2).join('')}</span><strong>${m.name}</strong></div></td><td>${m.id}</td><td>${m.age}</td><td>${m.sex}</td><td>${m.civil}</td><td><span class="status ${m.baptized?'':'pending'}">${m.baptized?t('yes'):t('no')}</span></td><td><button class="inline-actions" data-edit-member="${m.id}">⋯</button></td></tr>`).join('')||`<tr><td colspan="7" class="empty">${t('empty')}</td></tr>`}
function secretaryPage(){let baptized=members.filter(m=>m.baptized).length,women=members.filter(m=>m.sex==='Femenino').length,children=members.filter(m=>m.age<13).length;return `${pageHead(t('secretary'),t('secretarySubtitle'),`<button class="primary" data-do="report">${t('generate')} →</button>`)}${stats([['♙',t('totalMembers'),role==='pastor'?members.length:'1,246',t('registered')],['✧',t('baptized'),role==='pastor'?baptized:'918',`${role==='pastor'?Math.round(baptized/Math.max(1,members.length)*100):74}%`],['♀',t('women'),role==='pastor'?women:'698',t('women')],['♧',t('children'),role==='pastor'?children:'184',lang==='es'?'menores de 13 años':'under 13 years']])}${assocBar()}<section class="table-card"><div class="table-tools"><div class="search"><input id="memberSearch" placeholder="${t('search')}" value="${filter}"></div><select class="filter"><option>${t('allChurches')}</option>${churches.map(c=>`<option>${c[0]}</option>`).join('')}</select>${role==='pastor'?`<button class="primary" data-modal="member">＋ ${t('addMember')}</button>`:''}</div><table class="data-table"><thead><tr><th>${t('member')}</th><th>${t('document')}</th><th>${t('age')}</th><th>${t('sex')}</th><th>${t('civil')}</th><th>${L('Asociación','Association')}</th><th>${t('baptism')}</th><th></th></tr></thead><tbody id="memberRows">${memberRows()}</tbody></table><div class="table-foot">${members.length} ${t('registered').toLowerCase()}</div></section>`}
function simplePage(which){let title=t(which),sub=t(which+'Subtitle')||t('itaicSubtitle'),students=which==='itaic';return `${pageHead(title,sub,students?`<button class="secondary" data-export="students">${t('generate')} →</button>`:`<button class="primary" data-modal="pastor">＋ ${t('newPastor')}</button>`)}${students?`<div class="stats-grid">${[['▣',t('students'),'48',lang==='es'?'matriculados actualmente':'currently enrolled'],['⌂',t('campuses'),'4',lang==='es'?'sedes activas':'active campuses'],['♙',t('teachersTitle'),'12',lang==='es'?'maestros asignados':'assigned teachers'],['✧',t('churches'),'9',lang==='es'?'iglesias participantes':'participating churches']].map(a=>`<article class="stat-card"><div class="stat-top"><span>${a[1]}</span><span class="stat-icon">${a[0]}</span></div><div class="stat-value">${a[2]}</div><div class="stat-note">${a[3]}</div></article>`).join('')}</div><div class="toolbar" style="margin-bottom:16px"><button class="secondary">${t('all')} · 48</button><button class="secondary">${t('year1')} · 19</button><button class="secondary">${t('year2')} · 16</button><button class="secondary">${t('year3')} · 13</button><button class="secondary">⌄ ${t('churchLabel')}</button><button class="secondary">⌄ ${t('campuses')}</button></div><div class="grid-2">${[['Primer año','19','Sede Central'],['Segundo año','16','Sede Betania'],['Tercer año','13','Sede Central']].map(a=>`<section class="panel"><div class="panel-head"><div><h2>${lang==='en'?({ 'Primer año':'First year','Segundo año':'Second year','Tercer año':'Third year'}[a[0]]):a[0]}</h2><p>${a[1]} ${t('students').toLowerCase()} · ${a[2]}</p></div><button class="text-link">${t('viewAll')} →</button></div><div class="church-row"><div class="church-emblem">♙</div><div><b>${a[0]==='Primer año'?'María Gómez':a[0]==='Segundo año'?'José Torres':'Lucía Díaz'}</b><small>Iglesia Central</small></div><div class="row-end"><b>4.6</b><small>${t('grades')}</small></div></div><div class="church-row"><div class="church-emblem">♙</div><div><b>${a[0]==='Primer año'?'David López':'Ana Martínez'}</b><small>Iglesia Betania</small></div><div class="row-end"><b>4.2</b><small>${t('grades')}</small></div></div></section>`).join('')}</div><section class="panel"><div class="panel-head"><div><h2>${t('teachersTitle')}</h2><p>${lang==='es'?'Maestros asignados por sede y año':'Teachers assigned by campus and year'}</p></div><button class="secondary" data-modal="teacher">＋ ${t('teachers')}</button></div><div class="church-row"><div class="church-emblem">♙</div><div><b>Pr. José Martínez</b><small>Sede Central · ${t('year1')} y ${t('year2')}</small></div></div><div class="church-row"><div class="church-emblem">♙</div><div><b>Ana Lucía Ríos</b><small>Sede Betania · ${t('year3')}</small></div></div></section>`:`<section class="panel"><div class="panel-head"><div><h2>${t('pastors')}</h2><p>4 ${t('pastors').toLowerCase()} · Circuito Córdoba</p></div></div>${churches.map(c=>`<div class="church-row"><div class="church-emblem">♙</div><div><b>${c[2]}</b><small>${c[0]} · ${lang==='es'?'Preparación: Instituto bíblico':'Education: Bible institute'}</small></div>${role==='presbitero'?`<button class="inline-actions" data-it3="editPastor|${churches.indexOf(c)}" title="${L('Editar','Edit')}">✎</button>`:''}</div>`).join('')}</section>`}`}
function renderPage(){let title=navInfo[page]?t(navInfo[page][1]):t('dashboard');$('#breadcrumb').textContent=title;$('#content').innerHTML=page==='dashboard'?dashboard():page==='churches'?churchPage():page==='finance'?financePage():page==='secretary'||page==='members'?secretaryPage():page==='itaic'||page==='pastors'?simplePage(page):page==='teachers'?simplePage('itaic'):`<div class="empty">${t('noAccess')}</div>`;bindPage()}
function baseBindPage(){document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.page===page));$$('[data-go]').forEach(b=>b.onclick=()=>{page=b.dataset.go;renderNav();renderPage()});$$('[data-modal]').forEach(b=>b.onclick=()=>openModal(b.dataset.modal));$$('[data-export]').forEach(b=>b.onclick=()=>exportData(b.dataset.export));$$('[data-do="report"]').forEach(b=>b.onclick=()=>{notify(t('reportReady'));print()});$$('[data-do="close"]').forEach(b=>b.onclick=()=>{notify(t('periodClosed'));b.textContent='✓ '+t('periodClosed');b.disabled=true});$$('[data-church]').forEach(b=>b.onclick=()=>{let c=churches[Number(b.dataset.church)];page='churches';$('#content').innerHTML=`${pageHead(c[0],t('churchDetail'))}${stats(churchDetailStats(c))}<section class="panel"><div class="panel-head"><h2>${c[0]}</h2><span class="status">${t('active')}</span></div><p>${t('address')}: ${c[1]}</p><p>${t('pastorLabel')}: ${c[2]}</p><button class="secondary" data-go="secretary">${t('members')} →</button></section>`;bindPage()});let search=$('#memberSearch');if(search)search.oninput=()=>{filter=search.value;$('#memberRows').innerHTML=memberRows()}}
function baseOpenModal(type){let content='';if(type==='member')content=`<h2>${t('addMember')}</h2><p>${t('membersSubtitle')}</p><div class="modal-grid"><div class="field"><label>${t('name')}</label><input name="name" required></div><div class="field"><label>${t('document')}</label><input name="id" required></div><div class="field"><label>${t('age')}</label><input name="age" type="number" min="0" required></div><div class="field"><label>${t('sex')}</label><select name="sex"><option>Femenino</option><option>Masculino</option></select></div><div class="field"><label>${t('civil')}</label><select name="civil"><option>Soltero</option><option>Casado</option><option>Unión libre</option><option>No aplica</option></select></div><div class="field"><label>${t('baptism')}</label><select name="baptized"><option value="true">${t('yes')}</option><option value="false">${t('no')}</option></select></div></div>`;else if(type==='movement')content=`<h2>${t('addMovement')}</h2><p>${t('financeSubtitlePastor')}</p><div class="field"><label>${t('description')}</label><input name="description" required></div><div class="modal-grid"><div class="field"><label>${t('income')} / ${t('expenses')}</label><select name="type"><option>${t('income')}</option><option>${t('expenses')}</option></select></div><div class="field"><label>${t('amount')}</label><input name="amount" type="number" min="1" required></div><div class="field"><label>${t('date')}</label><input name="date" type="date" value="2026-06-15"></div></div>`;else if(type==='church')content=`<h2>${t('newChurch')}</h2><p>${t('churchesSubtitle')}</p><div class="field"><label>${t('churchLabel')}</label><input name="name" required></div><div class="field"><label>${t('address')}</label><input name="address" required></div><div class="field"><label>${t('pastorLabel')}</label><input name="pastor"></div>`;else content=`<h2>${type==='teacher'?t('teachersTitle'):t('newPastor')}</h2><p>${t('pastorsSubtitle')}</p><div class="field"><label>${t('name')}</label><input name="name" required></div><div class="field"><label>${t('document')}</label><input name="id"></div><div class="field"><label>${type==='teacher'?t('campuses'):t('academic')}</label><input name="extra"></div>`;$('#modalRoot').innerHTML=`<div class="modal-backdrop"><form class="modal" id="modalForm">${content}<div class="modal-actions"><button type="button" class="secondary" id="cancelModal">${t('cancel')}</button><button class="primary">${t('save')}</button></div></form></div>`;$('#cancelModal').onclick=()=>$('#modalRoot').innerHTML='';$('#modalForm').onsubmit=e=>{e.preventDefault();let d=Object.fromEntries(new FormData(e.target));if(type==='member'){members.unshift({...d,age:Number(d.age),baptized:d.baptized==='true',church:HOME_CHURCH});filter='';notify(t('memberAdded'));if(page==='members'||page==='secretary')renderPage()}else if(type==='movement'){finance.unshift({...d,amount:Number(d.amount)});notify(t('movementAdded'));page='finance';renderPage()}else if(type==='church'){churches.push([d.name,d.address,d.pastor||'Por asignar','0']);notify(t('churchAdded'));page='churches';renderPage()}else{notify(t('save')+' ✓')}$('#modalRoot').innerHTML=''}}
function notify(msg){let n=$('#toast');n.textContent=msg;n.classList.add('show');setTimeout(()=>n.classList.remove('show'),2800)}
function exportData(type){let rows,filename;if(type==='members'){rows=[['Nombre',t('document'),t('age'),t('sex'),t('civil'),L('Asociación','Association'),t('baptism')],...members.map(m=>[m.name,(m.virtualPastor?m.cedula:m.id),m.age,m.sex,m.civil,assocName(m),m.baptized?t('yes'):t('no')])];filename='miembros-circuito.csv'}else if(type==='churches'){rows=[['Iglesia',t('address'),t('pastorLabel'),t('totalMembers')],...churches];filename='iglesias-circuito.csv'}else if(type==='finance'){rows=[['Iglesia',t('initial'),t('income'),t('expenses'),t('final')],...churches.map(c=>{let x=ledgerTotals(ensureLedger(c[0]));return [c[0],x.opening,x.income,x.expenses,x.closing]})];filename='informe-financiero.csv'}else{rows=studentCsvRows();filename='itaic-estudiantes.csv'}let csv='\uFEFF'+rows.map(r=>r.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(';')).join('\r\n');let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download=filename;a.click();URL.revokeObjectURL(a.href);notify(t('download')+' ✓')}

// Acceso ITAIC y evaluación ponderada por curso asignado.
const itaicCourses=[
 {id:'first-central',year:'year1',campus:'Sede Central',teacher:'Pr. José Martínez',students:['1067245891','1102834567']},
 {id:'second-central',year:'year2',campus:'Sede Central',teacher:'Pr. José Martínez',students:['1098324550']},
 {id:'third-betania',year:'year3',campus:'Sede Betania',teacher:'Ana Lucía Ríos',students:['1004528311','1056743220']}
];
let teacherAssignments=[{teacher:'Pr. José Martínez',course:'first-central'},{teacher:'Pr. José Martínez',course:'second-central'},{teacher:'Ana Lucía Ríos',course:'third-betania'}];
let courseAssessments={'first-central':[{name:'Taller bíblico',weight:20,grades:{'1067245891':4.5,'1102834567':4.2}},{name:'Examen parcial',weight:30,grades:{'1067245891':4.0}}],'second-central':[{name:'Lectura',weight:25,grades:{'1102834567':4.7}}],'third-betania':[{name:'Evaluación 1',weight:30,grades:{'1004528311':4.4}}]};
let selectedCourseId=null;
const teacherName=()=>role==='maestro'?maestraName():pastorName();
const teacherCourseList=()=>sections().filter(x=>x.teacher===teacherName());
const isItaicTeacher=()=>['pastor','maestro'].includes(role)&&teacherCourseList().length>0;
const originalBindPage=baseBindPage;
function renderNav(){let list=role==='presbitero'?['dashboard','churches','finance','secretary','itaic','itaicGrades','itaicFinance','pastors']:role==='tesorero'?['dashboard','finance']:role==='secretario'?['dashboard','secretary','pastors']:role==='pastor'?['dashboard','members','finance',...(isItaicTeacher()?['itaic','itaicGrades','itaicFinance']:[])]:role==='maestro'?['dashboard','itaic','itaicGrades','itaicFinance']:['dashboard'];$('#navigation').innerHTML=list.map((key,i)=>`${i===1?'<div class="nav-sep"></div>':''}<button class="nav-item ${page===key?'active':''}" data-page="${key}"><span class="nav-icon">${navInfo[key][0]}</span>${key==='itaic'&&isItaicTeacher()?t('myCourses'):t(navInfo[key][1])}</button>`).join('');$$('.nav-item').forEach(b=>b.onclick=()=>{page=b.dataset.page;selectedCourseId=null;$('#sidebar').classList.remove('open');renderNav();renderPage()})}
function teacherSummary(course){let as=courseAssessments[course.id]||[],weight=as.reduce((n,a)=>n+a.weight,0),students=course.students.map(id=>members.find(m=>m.id===id)).filter(Boolean);return `<section class="panel teacher-course"><div class="panel-head"><div><div class="eyebrow-line">${(course.subjectName||'').toUpperCase()} · ${t(course.year).toUpperCase()} · ${course.campus}</div><h2>${t('students')} · ${students.length}</h2><p>${t('assignedOnly')}: ${course.teacher}</p></div><button class="primary" data-open-course="${course.id}">${t('openCourse')} →</button></div><div class="grade-progress"><span>${t('weightGraded')}</span><b>${weight}%</b><div class="progress-track"><i style="width:${Math.min(100,weight)}%"></i></div><small>${t('remainingWeight')}: ${100-weight}%</small></div></section>`}
function teacherHome(){let courses=teacherCourseList();if(!courses.length)return `${pageHead(t('itaic'),t('noAssignedCourses'))}<section class="panel empty">${t('noAssignedCourses')}</section>`;return `${pageHead(t('myCourses'),t('teacherWelcome'))}${courses.map(teacherSummary).join('')}`}
function weightedTotal(course,studentId){let assessments=courseAssessments[course.id]||[];return assessments.reduce((sum,a)=>sum+(Number(a.grades[studentId]||0)*a.weight/100),0)}
function coursePage(){let course=teacherCourseList().find(c=>c.id===selectedCourseId);if(!course){selectedCourseId=null;return teacherHome()}let assessments=courseAssessments[course.id]||[],weight=assessments.reduce((n,a)=>n+a.weight,0),students=course.students.map(id=>members.find(m=>m.id===id)).filter(Boolean);return `${pageHead(`${course.subjectName||''} · ${t(course.year)} · ${course.campus}`,`${t('teacherWelcome')} · ${course.teacher}`,`<button class="secondary" data-back-courses>← ${t('myCourses')}</button><button class="primary" data-modal="assessment" ${weight>=100?'disabled':''}>＋ ${t('addAssessment')}</button>`)}<div class="summary-band"><div><small>${t('students')}</small><b>${students.length}</b></div><div><small>${t('weightGraded')}</small><b>${weight}%</b></div><div><small>${t('remainingWeight')}</small><b>${100-weight}%</b></div></div><section class="panel"><div class="panel-head"><div><h2>${t('gradebook')}</h2><p>${t('weightedNote')}</p></div><button class="secondary" data-save-grades>${t('saveGrades')}</button></div><div class="table-card"><table class="data-table grade-table"><thead><tr><th>${t('student')}</th>${assessments.map(a=>`<th>${a.name}<small class="weight-label">${a.weight}%</small></th>`).join('')}<th>${t('weightedTotal')}</th><th>${t('completedWeight')}</th></tr></thead><tbody>${students.map(m=>{let got=assessments.reduce((n,a)=>n+(a.grades[m.id]!==undefined?a.weight:0),0),total=weightedTotal(course,m.id);return `<tr data-student-row="${m.id}"><td><strong>${m.name}</strong><small class="student-meta">${m.id}</small></td>${assessments.map((a,i)=>`<td><input aria-label="${a.name} · ${m.name}" class="grade-input" data-grade-course="${course.id}" data-grade-assessment="${i}" data-grade-student="${m.id}" type="number" min="0" max="5" step="0.1" value="${a.grades[m.id]??''}" placeholder="—"></td>`).join('')}<td><strong class="weighted-result">${total.toFixed(2)} / 5.00</strong></td><td><span class="status ${got<100?'pending':''}">${got}%</span></td></tr>`}).join('')}</tbody></table></div>${!assessments.length?`<div class="empty">${t('addFirstAssessment')}</div>`:''}</section>`}
function itaicAdminPage(){let actions=`<button class="secondary" data-export="students">${t('generate')} →</button><button class="primary" data-modal="teacher">＋ ${t('assignTeacher')}</button>`;let courses=itaicCourses;return `${pageHead(t('itaic'),t('itaicSubtitle'),actions)}<div class="stats-grid">${[['▣',t('students'),'48',lang==='es'?'matriculados actualmente':'currently enrolled'],['⌂',t('campuses'),'4',lang==='es'?'sedes activas':'active campuses'],['♙',t('teachersTitle'),teacherAssignments.length,lang==='es'?'asignaciones activas':'active assignments'],['✧',t('churches'),'9',lang==='es'?'iglesias participantes':'participating churches']].map(a=>`<article class="stat-card"><div class="stat-top"><span>${a[1]}</span><span class="stat-icon">${a[0]}</span></div><div class="stat-value">${a[2]}</div><div class="stat-note">${a[3]}</div></article>`).join('')}</div><section class="panel"><div class="panel-head"><div><h2>${t('courseGroups')}</h2><p>${t('courseGroupsHint')}</p></div></div>${courses.map(c=>`<div class="church-row"><div class="church-emblem">✧</div><div><b>${t(c.year)} · ${c.campus}</b><small>${t('teacherLabel')}: ${c.teacher}</small></div><div class="row-end"><b>${c.students.length}</b><small>${t('students').toLowerCase()}</small></div></div>`).join('')}</section><section class="panel"><div class="panel-head"><div><h2>${t('assignments')}</h2><p>${t('onlyPresbyterAssign')}</p></div><button class="secondary" data-modal="teacher">＋ ${t('assignTeacher')}</button></div>${teacherAssignments.map(a=>{let c=itaicCourses.find(x=>x.id===a.course);return `<div class="church-row"><div class="church-emblem">♙</div><div><b>${a.teacher}</b><small>${t(c.year)} · ${c.campus}</small></div><button class="inline-actions" data-remove-assignment="${a.course}">×</button></div>`}).join('')}</section>`}
function renderPage(){let authorized=['presbitero','pastor','maestro'].includes(role);if(page==='itaic'&&role==='presbitero'){$('#breadcrumb').textContent=t('itaic');$('#content').innerHTML=itaicAdminPage();bindPage();return}if(page==='itaic'&&authorized&&isItaicTeacher()){page='teacherHome';}if((page==='teacherHome'||page==='teacherCourse')&&authorized&&isItaicTeacher()){$('#breadcrumb').textContent=t('myCourses');$('#content').innerHTML=page==='teacherCourse'?coursePage():teacherHome();bindPage();return}if(page==='teacherHome'||page==='teacherCourse'||(page==='itaic'&&role!=='presbitero')){page='dashboard'}let title=navInfo[page]?t(navInfo[page][1]):t('dashboard');$('#breadcrumb').textContent=title;$('#content').innerHTML=page==='dashboard'?dashboard():page==='churches'?churchPage():page==='finance'?financePage():page==='secretary'||page==='members'?secretaryPage():page==='itaic'||page==='pastors'?simplePage(page):`<div class="empty">${t('noAccess')}</div>`;bindPage()}
function teacherBindPage(){originalBindPage();$$('[data-open-course]').forEach(b=>b.onclick=()=>{selectedCourseId=b.dataset.openCourse;page='teacherCourse';renderPage()});$$('[data-back-courses]').forEach(b=>b.onclick=()=>{page='teacherHome';renderPage()});$$('[data-grade-course]').forEach(input=>input.oninput=()=>{let course=input.dataset.gradeCourse,a=courseAssessments[course][Number(input.dataset.gradeAssessment)],id=input.dataset.gradeStudent;if(input.value==='')delete a.grades[id];else a.grades[id]=Math.max(0,Math.min(5,Number(input.value)));let row=input.closest('tr'),c={id:course},got=courseAssessments[course].reduce((n,x)=>n+(x.grades[id]!==undefined?x.weight:0),0);row.querySelector('.weighted-result').textContent=`${weightedTotal(c,id).toFixed(2)} / 5.00`;row.querySelector('.status').textContent=`${got}%`;row.querySelector('.status').classList.toggle('pending',got<100)});$$('[data-save-grades]').forEach(b=>b.onclick=()=>notify(t('gradesSaved')));$$('[data-modal="assessment"]').forEach(b=>b.onclick=()=>openModal('assessment'));$$('[data-modal="teacher"]').forEach(b=>{if(role!=='presbitero'&&role!=='itaic'){b.remove();return}b.onclick=()=>openModal('teacher')});$$('[data-remove-assignment]').forEach(b=>b.onclick=()=>{teacherAssignments=teacherAssignments.filter(a=>a.course!==b.dataset.removeAssignment);let c=itaicCourses.find(x=>x.id===b.dataset.removeAssignment);if(c){let replacements=teacherAssignments.filter(a=>a.teacher===c.teacher);if(!replacements.length&&c.teacher==='Pr. José Martínez')c.teacher='';}renderPage();notify(t('assignmentRemoved'))})}
const originalOpenModal=baseOpenModal;
function teacherOpenModal(type){if(type!=='teacher'&&type!=='assessment'){originalOpenModal(type);return}let content=type==='assessment'?`<h2>${t('addAssessment')}</h2><p>${t('weightRule')} ${100-(courseAssessments[selectedCourseId]||[]).reduce((n,a)=>n+a.weight,0)}%.</p><div class="field"><label>${t('assessmentName')}</label><input name="name" required></div><div class="field"><label>${t('weightPercent')}</label><input name="weight" type="number" min="1" max="${100-(courseAssessments[selectedCourseId]||[]).reduce((n,a)=>n+a.weight,0)}" required></div>`:`<h2>${t('assignTeacher')}</h2><p>${t('onlyPresbyterAssign')}</p><div class="field"><label>${t('teacherLabel')}</label><select name="teacher"><option>Pr. José Martínez</option><option>Pr. David López</option><option>Pr. Samuel Ríos</option><option>Pr. Andrés Pérez</option>${members.map(m=>`<option>${m.name}</option>`).join('')}</select></div><div class="field"><label>${t('courseYear')}</label><select name="year"><option value="year1">${t('year1')}</option><option value="year2">${t('year2')}</option><option value="year3">${t('year3')}</option></select></div><div class="field"><label>${t('campuses')}</label><select name="campus"><option>Sede Central</option><option>Sede Betania</option></select></div>`;$('#modalRoot').innerHTML=`<div class="modal-backdrop"><form class="modal" id="modalForm">${content}<div class="modal-actions"><button type="button" class="secondary" id="cancelModal">${t('cancel')}</button><button class="primary">${t('save')}</button></div></form></div>`;$('#cancelModal').onclick=()=>$('#modalRoot').innerHTML='';$('#modalForm').onsubmit=e=>{e.preventDefault();let d=Object.fromEntries(new FormData(e.target));if(type==='assessment'){let total=(courseAssessments[selectedCourseId]||[]).reduce((n,a)=>n+a.weight,0),weight=Number(d.weight);if(total+weight>100){notify(t('weightExceeded'));return}courseAssessments[selectedCourseId].push({name:d.name,weight,grades:{}});notify(t('assessmentAdded'));renderPage()}else if(role==='presbitero'){let c=itaicCourses.find(x=>x.year===d.year&&x.campus===d.campus);if(!c){c={id:`${d.year}-${Date.now()}`,year:d.year,campus:d.campus,teacher:d.teacher,students:members.map(m=>m.id)};itaicCourses.push(c);courseAssessments[c.id]=[]}teacherAssignments=teacherAssignments.filter(a=>a.course!==c.id);c.teacher=d.teacher;teacherAssignments.push({teacher:d.teacher,course:c.id});notify(t('teacherAssigned'));renderPage()}$('#modalRoot').innerHTML=''}}
// English/Spanish labels added for the teacher gradebook and assignment workflow.
Object.assign(I.es,{myCourses:'Mis cursos',teacherWelcome:'Consulta tus grupos asignados y actualiza las calificaciones.',assignedOnly:'Grupo asignado a',openCourse:'Abrir curso',weightGraded:'Porcentaje evaluado',remainingWeight:'Porcentaje pendiente',gradebook:'Registro de calificaciones',weightedNote:'Las notas se califican de 0 a 5 y se ponderan según el porcentaje definido para cada evaluación.',addAssessment:'Añadir evaluación',saveGrades:'Guardar calificaciones',weightedTotal:'Nota ponderada',completedWeight:'Peso registrado',addFirstAssessment:'Añade una evaluación para empezar a ingresar notas.',assignTeacher:'Asignar maestro',onlyPresbyterAssign:'Solo el Presbítero puede asignar maestros a una sede y año.',teacherLabel:'Maestro',courseYear:'Año de curso',weightRule:'El peso debe completar como máximo el 100%. Disponible',assessmentName:'Nombre de la evaluación',weightPercent:'Porcentaje de la nota final (%)',weightExceeded:'El total de porcentajes supera el 100%.',assessmentAdded:'Evaluación añadida.',teacherAssigned:'Maestro asignado al curso.',assignmentRemoved:'Asignación retirada.',gradesSaved:'Calificaciones guardadas.',noAssignedCourses:'No tienes cursos ITAIC asignados.'});Object.assign(I.en,{myCourses:'My courses',teacherWelcome:'View your assigned groups and update student grades.',assignedOnly:'Assigned group for',openCourse:'Open course',weightGraded:'Graded weight',remainingWeight:'Remaining weight',gradebook:'Gradebook',weightedNote:'Grades use a 0–5 scale and are weighted by the percentage set for each assessment.',addAssessment:'Add assessment',saveGrades:'Save grades',weightedTotal:'Weighted grade',completedWeight:'Recorded weight',addFirstAssessment:'Add an assessment to start entering grades.',assignTeacher:'Assign teacher',onlyPresbyterAssign:'Only the Presbyter can assign teachers to a campus and year.',teacherLabel:'Teacher',courseYear:'Course year',weightRule:'Assessment weights may total up to 100%. Available',assessmentName:'Assessment name',weightPercent:'Final grade percentage (%)',weightExceeded:'The assessment weights exceed 100%.',assessmentAdded:'Assessment added.',teacherAssigned:'Teacher assigned to course.',assignmentRemoved:'Assignment removed.',gradesSaved:'Grades saved.',noAssignedCourses:'You have no ITAIC courses assigned.'});

// ITAIC has its own administrator role and report center.
navInfo.itaicFinance=['◈','itaicFinance'];
const itaicPayments=[
 {id:'1067245891',due:300000,paid:300000},{id:'1102834567',due:300000,paid:150000},
 {id:'1098324550',due:300000,paid:300000},{id:'1004528311',due:300000,paid:0},{id:'1056743220',due:300000,paid:150000}
];
let itaicCampuses=['Sede Central','Sede Betania'];
let activeReport=null;
Object.assign(I.es,{itaicFinance:'Finanzas ITAIC',itaicAdmin:'Administración del instituto',itaicSecretaryReport:'Informe general de secretaría',itaicFinanceReport:'Informe financiero ITAIC',reportingPeriod:'Periodo del informe',scopeGeneral:'Todo ITAIC · Todas las sedes',scopeCampus:'Sede',reportActions:'Descargar en Excel, Word editable o PDF',exportExcel:'Excel',exportWord:'Word editable',exportPdf:'Guardar como PDF',reportTitle:'Informe',headerAic:'Asamblea de Iglesias Cristianas (AIC)',headerCircuit:'Circuito Córdoba',general:'General',studentsByYear:'Estudiantes por año',studentsByCampus:'Estudiantes por sede',averageByGroup:'Promedio de notas por grupo',averageByCampus:'Promedio de notas por sede',topByGroup:'Mejor nota por grupo',topByCampus:'Mejor nota por sede',totalCollected:'Total recaudado',outstanding:'Pendiente por recaudar',paidAccounts:'Estudiantes a paz y salvo',owingAccounts:'Estudiantes con saldo pendiente',verifyPayments:'Verificar pagos',tuition:'Valor del periodo',paid:'Pagado',owed:'Saldo pendiente',markPayment:'Registrar pago',amountToAdd:'Valor recibido',paymentRecorded:'Pago registrado.',paymentStatus:'Estado de cuenta',paymentFullyPaid:'A paz y salvo',paymentPartial:'Saldo pendiente',itaicReports:'Informes ITAIC',studentsReport:'Informe de secretaría',allCourses:'Todos los cursos',gradesCheck:'Ver calificaciones',editAssignment:'Solo ITAIC administra cursos y asignaciones.',studentCount:'Total de estudiantes',average:'Promedio',topStudent:'Estudiante con mejor nota',notAvailable:'Sin calificaciones disponibles',reportGenerated:'Informe listo para descargar.'});
Object.assign(I.en,{itaicFinance:'ITAIC Finance',itaicAdmin:'Institute administration',itaicSecretaryReport:'General secretariat report',itaicFinanceReport:'ITAIC financial report',reportingPeriod:'Report period',scopeGeneral:'All ITAIC · All campuses',scopeCampus:'Campus',reportActions:'Download as Excel, editable Word, or PDF',exportExcel:'Excel',exportWord:'Editable Word',exportPdf:'Save as PDF',reportTitle:'Report',headerAic:'Assembly of Christian Churches (AIC)',headerCircuit:'Córdoba Circuit',general:'General',studentsByYear:'Students by year',studentsByCampus:'Students by campus',averageByGroup:'Average grades by group',averageByCampus:'Average grades by campus',topByGroup:'Top grade by group',topByCampus:'Top grade by campus',totalCollected:'Total collected',outstanding:'Outstanding balance',paidAccounts:'Students paid in full',owingAccounts:'Students with balance due',verifyPayments:'Verify payments',tuition:'Term fee',paid:'Paid',owed:'Balance due',markPayment:'Record payment',amountToAdd:'Amount received',paymentRecorded:'Payment recorded.',paymentStatus:'Account status',paymentFullyPaid:'Paid in full',paymentPartial:'Balance due',itaicReports:'ITAIC reports',studentsReport:'Secretariat report',allCourses:'All courses',gradesCheck:'Review grades',editAssignment:'Only ITAIC administers courses and teacher assignments.',studentCount:'Total students',average:'Average',topStudent:'Highest grade student',notAvailable:'No grades available',reportGenerated:'Report ready to download.'});
const reportEsc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paymentFor=id=>itaicPayments.find(p=>p.id===id)||{id,due:300000,paid:0};
const courseStudents=c=>c.students.map(id=>members.find(m=>m.id===id)).filter(Boolean);
function itaicCourseStats(courses){let rows=courses.map(c=>{let ss=courseStudents(c),avg=ss.length?ss.reduce((s,m)=>s+weightedTotal(c,m.id),0)/ss.length:0,top=ss.slice().sort((a,b)=>weightedTotal(c,b.id)-weightedTotal(c,a.id))[0];return {course:c,students:ss,avg,top,topGrade:top?weightedTotal(c,top.id):null}});return rows}
function itaicReportRows(kind,scope){let courses=itaicCourses.filter(c=>scope==='General'||c.campus===scope),groups=itaicCourseStats(courses),unique=[...new Set(courses.flatMap(c=>c.students))],pays=unique.map(paymentFor),sumDue=pays.reduce((a,p)=>a+p.due,0),sumPaid=pays.reduce((a,p)=>a+p.paid,0),fully=pays.filter(p=>p.paid>=p.due).length,owing=pays.filter(p=>p.paid<p.due).length,rows=[];if(kind==='itaic-finance'){rows=[['Indicador','Resultado'],[t('studentCount'),unique.length],[t('tuition')+' · '+t('allCourses'),sumDue],[t('totalCollected'),sumPaid],[t('outstanding'),sumDue-sumPaid],[t('paidAccounts'),fully],[t('owingAccounts'),owing],['Detalle por estudiante',''],...unique.map(id=>{let m=members.find(x=>x.id===id),p=paymentFor(id);return [m?.name||id,`${t('paid')}: ${p.paid} · ${t('owed')}: ${p.due-p.paid} · ${p.paid>=p.due?t('paymentFullyPaid'):t('paymentPartial')}`]})];return rows}rows=[['Indicador','Grupo / sede','Resultado'],[t('studentCount'),scope,unique.length]];for(let g of groups)rows.push([t('studentsByYear'),`${t(g.course.year)} · ${g.course.campus}`,g.students.length]);for(let campus of [...new Set(courses.map(c=>c.campus))]){let cs=courses.filter(c=>c.campus===campus),ids=[...new Set(cs.flatMap(c=>c.students))];rows.push([t('studentsByCampus'),campus,ids.length]);let vals=cs.flatMap(c=>c.students.map(id=>weightedTotal(c,id)));rows.push([t('averageByCampus'),campus,vals.length?(vals.reduce((a,b)=>a+b,0)/vals.length).toFixed(2):t('notAvailable')])}for(let g of groups){rows.push([t('averageByGroup'),`${t(g.course.year)} · ${g.course.campus}`,g.students.length?g.avg.toFixed(2):t('notAvailable')]);rows.push([t('topByGroup'),`${t(g.course.year)} · ${g.course.campus}`,g.top?`${g.top.name} · ${g.topGrade.toFixed(2)}`:t('notAvailable')])}for(let campus of [...new Set(courses.map(c=>c.campus))]){let cs=courses.filter(c=>c.campus===campus),entries=cs.flatMap(c=>c.students.map(id=>({m:members.find(x=>x.id===id),grade:weightedTotal(c,id)}))).filter(x=>x.m).sort((a,b)=>b.grade-a.grade),grades=entries.map(x=>x.grade);rows.push([t('topByCampus'),campus,entries[0]?`${entries[0].m.name} · ${entries[0].grade.toFixed(2)}`:t('notAvailable')]);rows.push([t('averageByCampus'),campus,grades.length?(grades.reduce((a,b)=>a+b,0)/grades.length).toFixed(2):t('notAvailable')])}return rows}
function reportHeader(kind,scope){let lines=[t('headerAic'),t('headerCircuit')];if(kind.startsWith('itaic'))lines.push(scope==='General'?'ITAIC':`ITAIC · ${scope}`);else if(role==='pastor')lines.push('Iglesia Central');return lines}
function reportRows(kind,scope){if(kind.startsWith('itaic'))return itaicReportRows(kind,scope);if(kind==='finance'){return [['Iglesia',t('initial'),t('income'),t('expenses'),t('final')],...(role==='pastor'?[churchFirst()]:churches).map((c,i)=>[c[0],1800000+i*380000,2450000-i*260000,1130000-i*110000,3120000+i*230000])]}if(kind==='secretary'){if(role==='pastor')return [['Nombre',t('document'),t('age'),t('sex'),t('civil'),L('Asociación','Association'),t('baptism')],...members.map(m=>[m.name,(m.virtualPastor?m.cedula:m.id),m.age,m.sex,m.civil,assocName(m),m.baptized?t('yes'):t('no')])];return [['Iglesia',t('totalMembers'),t('baptized'),t('women'),t('men'),t('children')],...churches.map((c,i)=>[c[0],c[3],Math.round(Number(c[3])*.74),Math.round(Number(c[3])*.56),Math.round(Number(c[3])*.44),Math.round(Number(c[3])*.15)])]}return [['Nombre',t('document'),t('age'),t('sex'),t('civil'),L('Asociación','Association'),t('baptism')],...members.map(m=>[m.name,(m.virtualPastor?m.cedula:m.id),m.age,m.sex,m.civil,assocName(m),m.baptized?t('yes'):t('no')])]}
function reportScopeName(kind,scope){return kind.startsWith('itaic')?(scope==='General'?'ITAIC':`ITAIC · ${scope}`):role==='pastor'?'Iglesia Central':t('general')}
function reportHtml(kind,scope){let title=kind==='itaic-finance'?t('itaicFinanceReport'):kind==='itaic-secretary'?t('itaicSecretaryReport'):kind==='finance'?t('finance'):t('secretary'),headers=reportHeader(kind,scope),rows=reportRows(kind,scope),body=rows.map((r,i)=>`<tr>${r.map(v=>i===0?`<th>${reportEsc(v)}</th>`:`<td>${reportEsc(v)}</td>`).join('')}</tr>`).join('');return `<article class="formal-report"><header class="report-letterhead"><div class="report-seal">AIC</div><div><b>${reportEsc(headers[0])}</b><span>${reportEsc(headers[1])}</span>${headers[2]?`<span>${reportEsc(headers[2])}</span>`:''}</div></header><h1>${reportEsc(title)}</h1><p class="report-date">${reportEsc(t('reportingPeriod'))}: ${new Date().toLocaleDateString(lang==='es'?'es-CO':'en-US')}</p><table class="formal-table">${body}</table><footer>${reportEsc(t('headerAic'))} · ${reportEsc(t('headerCircuit'))}</footer></article>`}
function openReportBuilder(kind){activeReport=kind;let scopes=['General',...new Set(itaicCourses.map(c=>c.campus))],isItaic=kind.startsWith('itaic');let html=reportHtml(kind,isItaic?'General':reportScopeName(kind,'General'));$('#modalRoot').innerHTML=`<div class="modal-backdrop"><section class="modal report-modal"><div class="panel-head"><div><h2>${t('reportTitle')} · ${kind.includes('finance')?t('finance'):t('secretary')}</h2><p>${t('reportActions')}</p></div><button class="inline-actions" id="closeReport">×</button></div>${isItaic?`<div class="field"><label>${t('scopeCampus')}</label><select id="reportScope">${scopes.map(s=>`<option>${s==='General'?t('scopeGeneral'):s}</option>`).join('')}</select></div>`:''}<div id="reportPreview">${html}</div><div class="modal-actions report-actions"><button class="secondary" data-report-format="excel">${t('exportExcel')}</button><button class="secondary" data-report-format="word">${t('exportWord')}</button><button class="primary" data-report-format="pdf">${t('exportPdf')}</button></div></section></div>`;$('#closeReport').onclick=()=>$('#modalRoot').innerHTML='';const scopeValue=()=>{let v=$('#reportScope')?.value||'General';return v===t('scopeGeneral')?'General':v};$('#reportScope')?.addEventListener('change',()=>{$('#reportPreview').innerHTML=reportHtml(kind,scopeValue())});$$('[data-report-format]').forEach(b=>b.onclick=()=>exportFormalReport(kind,scopeValue(),b.dataset.reportFormat))}
function exportFormalReport(kind,scope,format){let title=reportTitleFor(kind,scope,kind==='itaic-finance'?t('itaicFinanceReport'):kind==='itaic-secretary'?t('itaicSecretaryReport'):kind==='finance'?t('finance'):t('secretary')),html=reportHtml(kind,scope),rows=reportRows(kind,scope),safeTitle=reportFileBase(title),wide=Math.max.apply(null,rows.map(r=>r.length))>=6;if(format==='pdf'){let w=window.open('','_blank');if(!w){notify('Permite las ventanas emergentes para imprimir el informe.');return}w.document.write(`<!doctype html><html><head><meta charset=\"utf-8\"><meta name=\"color-scheme\" content=\"light\"><title>${reportEsc(safeTitle)}</title><style>:root{color-scheme:light}html,body{background:#fff;color:#14233A}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}body{font:14px Arial,Helvetica,sans-serif;padding:30px}.formal-report{max-width:${wide?'1100px':'900px'};margin:auto}.report-letterhead{display:flex;gap:15px;border-bottom:2px solid #16406F;padding-bottom:15px;align-items:center}.report-letterhead b{color:#16406F;font-size:17px}.report-letterhead span{display:block;margin-top:5px;color:#5f6e82}.formal-report h1{color:#16406F;font-size:22px}.report-date{color:#5f6e82}.formal-table{width:100%;border-collapse:collapse}.formal-table td,.formal-table th{border:1px solid #cdd5e0;padding:7px 9px;text-align:left;vertical-align:middle}.formal-table th{background:#16406F;color:#fff}.formal-table tr.sec td{background:#EEF2F8;color:#16406F;font-weight:700}.formal-table tr.tot td{background:#F3F6FA;font-weight:700}.formal-table td.num,.formal-table th.num{text-align:right;white-space:nowrap}.formal-table tr{page-break-inside:avoid}.formal-report footer{margin-top:35px;border-top:1px solid #16406F;padding-top:10px;color:#5f6e82;font-size:12px}@page{margin:${wide?'12mm;size:A4 landscape':'18mm'}}</style></head><body>${html}<script>onload=()=>setTimeout(()=>print(),300)<\/script></body></html>`);w.document.close();return}if(format==='word'){exportDocx(kind,scope,title,safeTitle);return}if(format==='excel'){exportXlsx(kind,scope,title,safeTitle);return}let body=`<html><head><meta charset="utf-8"><title>${reportEsc(title)}</title><style>body{font-family:Arial;color:#14233A}.report-letterhead{border-bottom:2px solid #16406F;padding:0 0 12px;margin-bottom:20px}.report-letterhead span{display:block;margin-top:4px}.report-seal{font-weight:bold;color:#16406F}.formal-report h1{font-size:22px}.report-date{color:#5f6e82}.formal-table{border-collapse:collapse;width:100%}.formal-table td,.formal-table th{border:1px solid #cdd5e0;padding:8px;text-align:left}.formal-report footer{margin-top:30px;border-top:1px solid #ccc;padding-top:8px}</style></head><body>${html}</body></html>`;let mime= format==='excel'?'application/vnd.ms-excel':'application/msword',ext=format==='excel'?'xls':'doc';downloadFile(body,`${safeTitle}.`+ext,mime);notify(t('reportGenerated'))}
function downloadFile(content,name,mime){name=uniqueFileName(name);let blob=new Blob([content],{type:`${mime};charset=utf-8`}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
function itaicFinancePage(){let totalDue=itaicPayments.reduce((a,p)=>a+p.due,0),collected=itaicPayments.reduce((a,p)=>a+p.paid,0),paid=itaicPayments.filter(p=>p.paid>=p.due).length,owing=itaicPayments.length-paid;return `${pageHead(t('itaicFinance'),t('itaicFinanceReport'),`<button class="secondary" data-report="itaic-finance">${t('generate')} →</button>`)}${stats([['◈',t('totalCollected'),`$${collected.toLocaleString('es-CO')}`,t('paid')],['◌',t('outstanding'),`$${(totalDue-collected).toLocaleString('es-CO')}`,t('owed')],['✓',t('paidAccounts'),paid,t('paymentFullyPaid')],['!',t('owingAccounts'),owing,t('paymentPartial')]])}<section class="table-card"><div class="table-tools"><b>${t('verifyPayments')}</b></div><table class="data-table"><thead><tr><th>${t('student')}</th><th>${t('tuition')}</th><th>${t('paid')}</th><th>${t('owed')}</th><th>${t('paymentStatus')}</th><th></th></tr></thead><tbody>${itaicPayments.map(p=>{let m=members.find(x=>x.id===p.id),due=p.due-p.paid;return `<tr><td><strong>${m?.name||p.id}</strong></td><td>$${p.due.toLocaleString('es-CO')}</td><td>$${p.paid.toLocaleString('es-CO')}</td><td>$${due.toLocaleString('es-CO')}</td><td><span class="status ${due?'pending':''}">${due?t('paymentPartial'):t('paymentFullyPaid')}</span></td><td>${role==='itaic'?`<button class="secondary" data-payment-student="${p.id}">${t('markPayment')}</button>`:''}</td></tr>`}).join('')}</tbody></table></section>`}
function itaicAdminPage(){let canManage=role==='itaic',actions=`<button class="secondary" data-report="itaic-secretary">${t('studentsReport')} · ${t('generate')}</button>${canManage?`<button class="primary" data-modal="teacher">＋ ${t('assignTeacher')}</button>`:''}`;return `${pageHead(t('itaic'),t('itaicAdmin'),actions)}<div class="stats-grid">${[['▣',t('students'),'5',t('registered')],['⌂',t('campuses'),'2',lang==='es'?'sedes activas':'active campuses'],['♙',t('teachersTitle'),teacherAssignments.length,lang==='es'?'asignaciones activas':'active assignments'],['◈',t('totalCollected'),`$${itaicPayments.reduce((n,p)=>n+p.paid,0).toLocaleString('es-CO')}`,t('itaicFinance')]].map(a=>`<article class="stat-card"><div class="stat-top"><span>${a[1]}</span><span class="stat-icon">${a[0]}</span></div><div class="stat-value">${a[2]}</div><div class="stat-note">${a[3]}</div></article>`).join('')}</div><section class="panel"><div class="panel-head"><div><h2>${t('courseGroups')}</h2><p>${t('courseGroupsHint')}</p></div></div>${itaicCourses.map(c=>`<div class="church-row"><div class="church-emblem">✧</div><div><b>${t(c.year)} · ${c.campus}</b><small>${t('teacherLabel')}: ${c.teacher||t('select')}</small></div><div class="row-end"><b>${c.students.length}</b><small>${t('students').toLowerCase()}</small></div><button class="text-link" data-admin-course="${c.id}">${t('gradesCheck')} →</button></div>`).join('')}</section><section class="panel"><div class="panel-head"><div><h2>${t('assignments')}</h2><p>${t('editAssignment')}</p></div>${canManage?`<button class="secondary" data-modal="teacher">＋ ${t('assignTeacher')}</button>`:''}</div>${teacherAssignments.map(a=>{let c=itaicCourses.find(x=>x.id===a.course);return `<div class="church-row"><div class="church-emblem">♙</div><div><b>${a.teacher}</b><small>${t(c.year)} · ${c.campus}</small></div>${canManage?`<button class="inline-actions" data-remove-assignment="${a.course}">×</button>`:''}</div>`}).join('')}</section>`}
function renderNav(){let list=role==='presbitero'?['dashboard','churches','finance','secretary','itaic','itaicGrades','itaicFinance','pastors']:role==='tesorero'?['dashboard','finance']:role==='secretario'?['dashboard','secretary','pastors']:role==='pastor'?['dashboard','members','finance',...(isItaicTeacher()?['itaic','itaicGrades','itaicFinance']:[])]:role==='maestro'?['dashboard','itaic','itaicGrades','itaicFinance']:role==='itaic'?['dashboard','itaic','itaicGrades','itaicFinance']:['dashboard'];$('#navigation').innerHTML=list.map((key,i)=>`<button class="nav-item ${page===key?'active':''}" data-page="${key}"><span class="nav-icon">${navInfo[key][0]}</span>${key==='itaic'&&isItaicTeacher()?t('myCourses'):t(navInfo[key][1])}</button>`).join('');$$('.nav-item').forEach(b=>b.onclick=()=>{page=b.dataset.page;selectedCourseId=null;$('#sidebar').classList.remove('open');renderNav();renderPage()})}
function coursePage(){let course=(role==='itaic'||role==='presbitero'?itaicCourses:teacherCourseList()).find(c=>c.id===selectedCourseId);if(!course)return teacherHome();let assessments=courseAssessments[course.id]||[],weight=assessments.reduce((n,a)=>n+a.weight,0),students=courseStudents(course),editable=['maestro','pastor'].includes(role)&&teacherCourseList().some(c=>c.id===course.id);return `${pageHead(`${course.subjectName||''} · ${t(course.year)} · ${course.campus}`,`${t('teacherWelcome')} · ${course.teacher}`,`<button class="secondary" data-back-courses>← ${role==='itaic'?t('itaic'):t('myCourses')}</button>${editable?`<button class="primary" data-modal="assessment" ${weight>=100?'disabled':''}>＋ ${t('addAssessment')}</button>`:''}`)}<div class="summary-band"><div><small>${t('students')}</small><b>${students.length}</b></div><div><small>${t('weightGraded')}</small><b>${weight}%</b></div><div><small>${t('remainingWeight')}</small><b>${100-weight}%</b></div></div><section class="panel"><div class="panel-head"><div><h2>${t('gradebook')}</h2><p>${t('weightedNote')}</p></div>${editable?`<button class="secondary" data-save-grades>${t('saveGrades')}</button>`:''}</div><div class="table-card"><table class="data-table grade-table"><thead><tr><th>${t('student')}</th>${assessments.map(a=>`<th>${a.name}<small class="weight-label">${a.weight}%</small></th>`).join('')}<th>${t('weightedTotal')}</th><th>${t('completedWeight')}</th></tr></thead><tbody>${students.map(m=>{let got=assessments.reduce((n,a)=>n+(a.grades[m.id]!==undefined?a.weight:0),0),total=weightedTotal(course,m.id);return `<tr><td><strong>${m.name}</strong><small class="student-meta">${m.id}</small></td>${assessments.map((a,i)=>`<td>${editable?`<input aria-label="${a.name} · ${m.name}" class="grade-input" data-grade-course="${course.id}" data-grade-assessment="${i}" data-grade-student="${m.id}" type="number" min="0" max="5" step="0.1" value="${a.grades[m.id]??''}" placeholder="—">`:(a.grades[m.id]??'—')}</td>`).join('')}<td><strong class="weighted-result">${total.toFixed(2)} / 5.00</strong></td><td><span class="status ${got<100?'pending':''}">${got}%</span></td></tr>`}).join('')}</tbody></table></div></section>`}
function previousRenderPage(){if(page==='itaic'&&['itaic','presbitero'].includes(role)){$('#breadcrumb').textContent=t('itaic');$('#content').innerHTML=itaicAdminPage();bindPage();return}if(page==='itaicFinance'&&role==='itaic'){$('#breadcrumb').textContent=t('itaicFinance');$('#content').innerHTML=itaicFinancePage();bindPage();return}if(page==='itaic'&&isItaicTeacher())page='teacherHome';if((page==='teacherHome'||page==='teacherCourse')&&(['itaic','presbitero'].includes(role)||isItaicTeacher())){$('#breadcrumb').textContent=page==='teacherCourse'?t('gradesCheck'):t('myCourses');$('#content').innerHTML=page==='teacherCourse'?coursePage():teacherHome();bindPage();return}if(page==='teacherHome'||page==='teacherCourse'||(page==='itaic'&&role!=='presbitero'&&role!=='itaic'))page='dashboard';if(page==='dashboard'){let title=t('dashboard');$('#breadcrumb').textContent=title;$('#content').innerHTML=role==='itaic'?`${pageHead(t('itaicAdmin'),t('itaicSubtitle'))}<section class="panel"><div class="toolbar"><button class="primary" data-go="itaic">${t('itaic')} →</button></div></section>`:dashboard()}else if(page==='itaic'){return renderPage()}else if(page==='itaicFinance'){page='dashboard';return renderPage()}else{let title=navInfo[page]?t(navInfo[page][1]):t('dashboard');$('#breadcrumb').textContent=title;$('#content').innerHTML=page==='churches'?churchPage():page==='finance'?financePage():page==='secretary'||page==='members'?secretaryPage():page==='pastors'?simplePage(page):`<div class="empty">${t('noAccess')}</div>`}bindPage()}
function bindPage(){if(page==='itaic'&&['itaic','presbitero'].includes(role)){ $$('[data-go="itaicFinance"]').forEach(b=>b.onclick=()=>{page='itaicFinance';renderPage()});$$('[data-modal="teacher"]').forEach(b=>{if(role==='itaic')b.onclick=()=>openModal('teacher');else b.remove()});$$('[data-report]').forEach(b=>b.onclick=()=>openReportBuilder(b.dataset.report));$$('[data-admin-course]').forEach(b=>b.onclick=()=>{selectedCourseId=b.dataset.adminCourse;page='teacherCourse';renderPage()});$$('[data-remove-assignment]').forEach(b=>b.onclick=()=>{if(role!=='itaic')return;let id=b.dataset.removeAssignment;teacherAssignments=teacherAssignments.filter(a=>a.course!==id);let c=itaicCourses.find(x=>x.id===id);if(c)c.teacher='';renderPage()});return}originalBindPage();$$('[data-do="report"]').forEach(b=>b.onclick=()=>openReportBuilder(page==='finance'?'finance':'secretary'));$$('[data-report]').forEach(b=>b.onclick=()=>openReportBuilder(b.dataset.report));$$('[data-open-course]').forEach(b=>b.onclick=()=>{selectedCourseId=b.dataset.openCourse;page='teacherCourse';renderPage()});$$('[data-payment-student]').forEach(b=>b.onclick=()=>openModal('payment',b.dataset.paymentStudent));$$('[data-go="itaicFinance"]').forEach(b=>b.onclick=()=>{page='itaicFinance';renderPage()});}
function openModal(type,studentId){if(type==='teacher'){if(role!=='itaic'){notify(t('editAssignment'));return}let content=`<h2>${t('assignTeacher')}</h2><p>${t('editAssignment')}</p><div class="field"><label>${t('teacherLabel')}</label><select name="teacher"><option>Pr. José Martínez</option><option>Pr. David López</option><option>Pr. Samuel Ríos</option><option>Pr. Andrés Pérez</option>${members.map(m=>`<option>${m.name}</option>`).join('')}</select></div><div class="field"><label>${t('courseYear')}</label><select name="year"><option value="year1">${t('year1')}</option><option value="year2">${t('year2')}</option><option value="year3">${t('year3')}</option></select></div><div class="field"><label>${t('campuses')}</label><select name="campus"><option>Sede Central</option><option>Sede Betania</option></select></div>`;showModalForm(content,d=>{let c=itaicCourses.find(x=>x.year===d.year&&x.campus===d.campus);if(!c){c={id:`${d.year}-${Date.now()}`,year:d.year,campus:d.campus,teacher:d.teacher,students:members.map(m=>m.id)};itaicCourses.push(c);courseAssessments[c.id]=[]}teacherAssignments=teacherAssignments.filter(a=>a.course!==c.id);c.teacher=d.teacher;teacherAssignments.push({teacher:d.teacher,course:c.id});notify(t('teacherAssigned'));renderPage()});return}if(type==='assessment'){if(!['maestro','pastor'].includes(role)||!teacherCourseList().some(c=>c.id===selectedCourseId))return;let max=100-(courseAssessments[selectedCourseId]||[]).reduce((n,a)=>n+a.weight,0),content=`<h2>${t('addAssessment')}</h2><p>${t('weightRule')} ${max}%.</p><div class="field"><label>${t('assessmentName')}</label><input name="name" required></div><div class="field"><label>${t('weightPercent')}</label><input name="weight" type="number" min="1" max="${max}" required></div>`;showModalForm(content,d=>{let total=(courseAssessments[selectedCourseId]||[]).reduce((n,a)=>n+a.weight,0),weight=Number(d.weight);if(total+weight>100){notify(t('weightExceeded'));return}courseAssessments[selectedCourseId].push({name:d.name,weight,grades:{}});notify(t('assessmentAdded'));renderPage()});return}if(type==='payment'){if(role!=='presbitero')return;let id=studentId,p=paymentFor(id),m=members.find(x=>x.id===id),content=`<h2>${t('markPayment')}</h2><p>${m?.name||id} · ${t('owed')}: $${(p.due-p.paid).toLocaleString('es-CO')}</p><div class="field"><label>${t('amountToAdd')}</label><input name="amount" type="number" min="1" max="${p.due-p.paid}" required></div>`;showModalForm(content,d=>{p.paid=Math.min(p.due,p.paid+Number(d.amount));notify(t('paymentRecorded'));renderPage()});return}originalOpenModal(type)}
const openModalBeforeCampus=teacherOpenModal;const bindPageBeforeCampus=teacherBindPage;
function campusOpenModal(type,studentId){if(type==='campus'){if(role!=='presbitero')return;showModalForm(`<h2>${t('addCampus')}</h2><p>${t('itaicSubtitle')}</p><div class="field"><label>${t('campusName')}</label><input name="name" required></div>`,d=>{let name=d.name.trim();if(name&&!itaicCampuses.includes(name)){itaicCampuses.push(name);notify(t('campusAdded'));renderPage()}});return}openModalBeforeCampus(type,studentId);if(type==='teacher'){let select=$('#modalForm select[name="campus"]');if(select)select.innerHTML=itaicCampuses.map(c=>`<option>${reportEsc(c)}</option>`).join('')}}
function campusBindPage(){bindPageBeforeCampus();if(page==='itaic'&&role==='itaic'){$$('[data-modal="campus"]').forEach(b=>b.onclick=()=>openModal('campus'));$$('[data-remove-campus]').forEach(b=>b.onclick=()=>{if(role!=='itaic')return;let name=b.dataset.removeCampus;itaicCampuses=itaicCampuses.filter(c=>c!==name);let removed=itaicCourses.filter(c=>c.campus===name).map(c=>c.id);itaicCourses.splice(0,itaicCourses.length,...itaicCourses.filter(c=>c.campus!==name));teacherAssignments=teacherAssignments.filter(a=>!removed.includes(a.course));removed.forEach(id=>delete courseAssessments[id]);renderPage()})}}
function itaicAdminPage(){let canManage=role==='itaic',actions=`<button class="secondary" data-report="itaic-secretary">${t('studentsReport')} · ${t('generate')}</button>${canManage?`<button class="primary" data-modal="teacher">＋ ${t('assignTeacher')}</button>`:''}`;return `${pageHead(t('itaic'),t('itaicAdmin'),actions)}<div class="stats-grid">${[['▣',t('students'),'5',t('registered')],['⌂',t('campuses'),itaicCampuses.length,lang==='es'?'sedes activas':'active campuses'],['♙',t('teachersTitle'),teacherAssignments.length,lang==='es'?'asignaciones activas':'active assignments'],['◈',t('totalCollected'),`$${itaicPayments.reduce((n,p)=>n+p.paid,0).toLocaleString('es-CO')}`,t('itaicFinance')]].map(a=>`<article class="stat-card"><div class="stat-top"><span>${a[1]}</span><span class="stat-icon">${a[0]}</span></div><div class="stat-value">${a[2]}</div><div class="stat-note">${a[3]}</div></article>`).join('')}</div><section class="panel"><div class="panel-head"><div><h2>${t('courseGroups')}</h2><p>${t('courseGroupsHint')}</p></div></div>${itaicCourses.map(c=>`<div class="church-row"><div class="church-emblem">✧</div><div><b>${t(c.year)} · ${c.campus}</b><small>${t('teacherLabel')}: ${c.teacher||t('select')}</small></div><div class="row-end"><b>${c.students.length}</b><small>${t('students').toLowerCase()}</small></div><button class="text-link" data-admin-course="${c.id}">${t('gradesCheck')} →</button></div>`).join('')}</section><section class="panel"><div class="panel-head"><div><h2>${t('campuses')}</h2><p>${t('campusManagement')}</p></div>${canManage?`<button class="secondary" data-modal="campus">＋ ${t('addCampus')}</button>`:''}</div>${itaicCampuses.map(name=>`<div class="church-row"><div class="church-emblem">⌂</div><div><b>${name}</b><small>${itaicCourses.filter(c=>c.campus===name).length} ${t('courseGroups').toLowerCase()}</small></div>${canManage?`<button class="inline-actions" data-remove-campus="${reportEsc(name)}">×</button>`:''}</div>`).join('')}</section><section class="panel"><div class="panel-head"><div><h2>${t('assignments')}</h2><p>${t('editAssignment')}</p></div>${canManage?`<button class="secondary" data-modal="teacher">＋ ${t('assignTeacher')}</button>`:''}</div>${teacherAssignments.map(a=>{let c=itaicCourses.find(x=>x.id===a.course);return c?`<div class="church-row"><div class="church-emblem">♙</div><div><b>${a.teacher}</b><small>${t(c.year)} · ${c.campus}</small></div>${canManage?`<button class="inline-actions" data-remove-assignment="${a.course}">×</button>`:''}</div>`:''}).join('')}</section>`}
Object.assign(I.es,{addCampus:'Añadir sede',campusName:'Nombre de la sede',campusAdded:'Sede añadida.',campusManagement:'Sedes disponibles para organizar grupos ITAIC.'});Object.assign(I.en,{addCampus:'Add campus',campusName:'Campus name',campusAdded:'Campus added.',campusManagement:'Campuses available for ITAIC groups.'});
document.addEventListener('click',e=>{let report=e.target.closest('[data-report]');if(report){openReportBuilder(report.dataset.report);return}let group=e.target.closest('[data-admin-course]');if(group){selectedCourseId=group.dataset.adminCourse;page='teacherCourse';renderPage()}});
courseAssessments['second-central'][0].grades['1098324550']=4.7;delete courseAssessments['second-central'][0].grades['1102834567'];
Object.assign(I.es,{financialReportTitle:'Informe financiero',generalReportTitle:'Informe general'});Object.assign(I.en,{financialReportTitle:'Financial report',generalReportTitle:'General report'});
let localAgeRanges={childrenMax:8,juvenilesMax:15,youthMax:30};
members.push({name:'Camilo Andrés Pérez',id:'1111222333',age:19,sex:'Masculino',civil:'Soltero',baptized:false,church:'Iglesia Central'});
let itaicEnrollmentRequests=[];
function renderNav(){let list=role==='presbitero'?['dashboard','churches','finance','secretary','itaic','itaicGrades','itaicFinance','pastors']:role==='tesorero'?['dashboard','finance']:role==='secretario'?['dashboard','secretary','pastors']:role==='pastor'?['dashboard','members','finance','itaic',...(teacherCourseList().length?['itaicGrades','itaicFinance']:[])]:role==='maestro'?['dashboard','itaic','itaicGrades','itaicFinance']:role==='itaic'?['dashboard','itaic','itaicGrades','itaicFinance']:['dashboard'];$('#navigation').innerHTML=list.map((key,i)=>`<button class="nav-item ${page===key?'active':''}" data-page="${key}"><span class="nav-icon">${navInfo[key][0]}</span>${key==='itaic'&&role==='pastor'?(lang==='es'?'ITAIC · Inscripciones': 'ITAIC · Enrollment'):key==='itaic'&&isItaicTeacher()?t('myCourses'):t(navInfo[key][1])}</button>`).join('');$$('.nav-item').forEach(b=>b.onclick=()=>{page=b.dataset.page;selectedCourseId=null;$('#sidebar').classList.remove('open');renderNav();renderPage()})}
Object.assign(I.es,{no:'No bautizado',ageGroups:'Miembros por grupo de edad',editAgeRanges:'Establecer rangos',childrenRange:'Niños · desde 1 año hasta',juvenilesRange:'Juveniles · hasta',youthRange:'Jóvenes · hasta',ladiesGentlemen:'Damas y caballeros',noBaptism:'No bautizados',generalReport:'Informe general'});Object.assign(I.en,{ageGroups:'Members by age group',editAgeRanges:'Set age ranges',childrenRange:'Children · from age 1 to',juvenilesRange:'Juveniles · through age',youthRange:'Youth · through age',ladiesGentlemen:'Women and men',noBaptism:'Not baptized',generalReport:'General report'});
function memberAgeCategory(m){let age=Number(m.age),married=['Casado','Unión libre','Married','Common-law'].includes(m.civil),female=['Femenino','Female'].includes(m.sex);if(age>=1&&age<=localAgeRanges.childrenMax)return 'Niños';if(age<=localAgeRanges.juvenilesMax)return 'Juveniles';if(age<=localAgeRanges.youthMax&&!married)return 'Jóvenes';return female?'Damas':'Caballeros'}
function pastorDashboard(){let local=members.filter(m=>m.church===HOME_CHURCH),baptized=local.filter(m=>m.baptized).length,unbaptized=local.length-baptized,groups=['Niños','Juveniles','Jóvenes','Damas','Caballeros'],counts=Object.fromEntries(groups.map(g=>[g,local.filter(m=>memberAgeCategory(m)===g).length]));return `${pageHead(HOME_CHURCH,'Circuito Córdoba · Calle 15 # 8-42 · Montería')} ${stats([['♙',t('totalMembers'),local.length,t('membersSubtitle')],['✧',t('baptized'),baptized,lang==='es'?'Miembros bautizados':'Baptized members'],['○',t('noBaptism'),unbaptized,lang==='es'?'Miembros pendientes de bautismo':'Not baptized'],['◈',t('balance'),'$3.120.000',t('thisMonth')]])}<section class="panel"><div class="panel-head"><div><h2>${t('ageGroups')}</h2><p>${t('childrenRange')} ${localAgeRanges.childrenMax} · Juveniles ${localAgeRanges.childrenMax+1}–${localAgeRanges.juvenilesMax} · Jóvenes ${localAgeRanges.juvenilesMax+1}–${localAgeRanges.youthMax} · Damas/caballeros según edad, sexo y estado civil</p></div><button class="secondary" data-modal="ageRanges">${t('editAgeRanges')}</button></div><div class="summary-band">${groups.map((g,i)=>`<div><small>${g}</small><b>${counts[g]}</b></div>`).join('')}</div><div class="table-card"><table class="data-table"><thead><tr><th>${t('member')}</th><th>${t('age')}</th><th>${t('civil')}</th><th>${t('sex')}</th><th>${lang==='es'?'Grupo':'Group'}</th><th>${t('baptism')}</th></tr></thead><tbody>${local.map(m=>`<tr><td><strong>${m.name}</strong></td><td>${m.age}</td><td>${m.civil}</td><td>${m.sex}</td><td>${memberAgeCategory(m)}</td><td>${m.baptized?t('yes'):t('noBaptism')}</td></tr>`).join('')}</tbody></table></div></section><div class="grid-2"><section class="panel"><div class="panel-head"><div><h2>${lang==='es'?'Datos de mi iglesia':'My church details'}</h2><p>${t('pastorLabel')}: Pr. José Martínez</p></div></div><div class="church-row"><div class="church-emblem">⌂</div><div><b>${HOME_CHURCH}</b><small>${homeRow()[1]}</small></div><div class="row-end"><b>$3.120.000</b><small>${t('balance')}</small></div></div></section><section class="panel"><div class="panel-head"><div><h2>${lang==='es'?'Actividad local':'Local activity'}</h2><p>${lang==='es'?'Actividad reciente de la iglesia':'Recent church activity'}</p></div></div><div class="activity-row"><div class="activity-dot">♙</div><div><b>${lang==='es'?'Miembros registrados':'Members registered'}</b><small>${local.length} ${t('membersLabel')}</small></div></div><div class="activity-row"><div class="activity-dot">◈</div><div><b>${lang==='es'?'Saldo del periodo':'Current period balance'}</b><small>$3.120.000</small></div></div></section></div>`}
const priorCampusOpenModal=campusOpenModal;function openModal(type,studentId){if(type!=='ageRanges'){if(type==='campus'&&role!=='presbitero')return;return priorCampusOpenModal(type,studentId)}if(role!=='pastor')return;let content=`<h2>${t('editAgeRanges')}</h2><p>${lang==='es'?'Los rangos se aplican automáticamente a los miembros de Iglesia Central.':'Ranges apply to members of Central Church.'}</p><div class="field"><label>${t('childrenRange')} (1–)</label><input name="childrenMax" type="number" min="1" value="${localAgeRanges.childrenMax}" required></div><div class="field"><label>Juveniles · ${Number(localAgeRanges.childrenMax)+1}–</label><input name="juvenilesMax" type="number" min="${localAgeRanges.childrenMax+1}" value="${localAgeRanges.juvenilesMax}" required></div><div class="field"><label>Jóvenes · ${Number(localAgeRanges.juvenilesMax)+1}–</label><input name="youthMax" type="number" min="${localAgeRanges.juvenilesMax+1}" value="${localAgeRanges.youthMax}" required></div><p class="muted">${lang==='es'?'Los menores de 30 años casados o en unión libre y las personas mayores del rango juvenil se clasifican como damas o caballeros según sexo.':'Married people under 30 and people above the youth range are classified as women or men by sex.'}</p>`;showModalForm(content,d=>{let c=Number(d.childrenMax),j=Number(d.juvenilesMax),y=Number(d.youthMax);if(c<1||j<=c||y<=j){notify(lang==='es'?'Define rangos consecutivos y sin superposición.':'Set consecutive, non-overlapping ranges.');return}localAgeRanges={childrenMax:c,juvenilesMax:j,youthMax:y};renderPage()})}
function itaicAdminPage(){let canManage=role==='presbitero',actions=`<button class="secondary" data-report="itaic-secretary">${t('studentsReport')} · ${t('generate')}</button>${canManage?`<button class="primary" data-modal="teacher">＋ ${t('assignTeacher')}</button>`:''}`;return `${pageHead(t('itaic'),t('itaicAdmin'),actions)}<div class="stats-grid">${[['▣',t('students'),'5',t('registered')],['⌂',t('campuses'),itaicCampuses.length,lang==='es'?'sedes activas':'active campuses'],['♙',t('teachersTitle'),teacherAssignments.length,lang==='es'?'asignaciones activas':'active assignments'],['◈',t('totalCollected'),`$${itaicPayments.reduce((n,p)=>n+p.paid,0).toLocaleString('es-CO')}`,t('itaicFinance')]].map(a=>`<article class="stat-card"><div class="stat-top"><span>${a[1]}</span><span class="stat-icon">${a[0]}</span></div><div class="stat-value">${a[2]}</div><div class="stat-note">${a[3]}</div></article>`).join('')}</div><section class="panel"><div class="panel-head"><div><h2>${t('courseGroups')}</h2><p>${t('courseGroupsHint')}</p></div></div>${itaicCourses.map(c=>`<div class="church-row"><div class="church-emblem">✧</div><div><b>${t(c.year)} · ${c.campus}</b><small>${t('teacherLabel')}: ${c.teacher||t('select')}</small></div><div class="row-end"><b>${c.students.length}</b><small>${t('students').toLowerCase()}</small></div><button class="text-link" data-admin-course="${c.id}">${t('gradesCheck')} →</button></div>`).join('')}</section><section class="panel"><div class="panel-head"><div><h2>${t('campuses')}</h2><p>${t('campusManagement')}</p></div>${canManage?`<button class="secondary" data-modal="campus">＋ ${t('addCampus')}</button>`:''}</div>${itaicCampuses.map(name=>`<div class="church-row"><div class="church-emblem">⌂</div><div><b>${name}</b><small>${itaicCourses.filter(c=>c.campus===name).length} ${t('courseGroups').toLowerCase()}</small></div>${canManage?`<button class="inline-actions" data-remove-campus="${reportEsc(name)}">×</button>`:''}</div>`).join('')}</section><section class="panel"><div class="panel-head"><div><h2>${t('assignments')}</h2><p>${t('editAssignment')}</p></div>${canManage?`<button class="secondary" data-modal="teacher">＋ ${t('assignTeacher')}</button>`:''}</div>${teacherAssignments.map(a=>{let c=itaicCourses.find(x=>x.id===a.course);return c?`<div class="church-row"><div class="church-emblem">♙</div><div><b>${a.teacher}</b><small>${t(c.year)} · ${c.campus}</small></div>${canManage?`<button class="inline-actions" data-remove-assignment="${a.course}">×</button>`:''}</div>`:''}).join('')}</section>`}
function itaicFinancePage(){let totalDue=itaicPayments.reduce((a,p)=>a+p.due,0),collected=itaicPayments.reduce((a,p)=>a+p.paid,0),paid=itaicPayments.filter(p=>p.paid>=p.due).length,owing=itaicPayments.length-paid;return `${pageHead(t('itaicFinance'),t('itaicFinanceReport'),`<button class="secondary" data-report="itaic-finance">${t('generate')} →</button>`)}${stats([['◈',t('totalCollected'),`$${collected.toLocaleString('es-CO')}`,t('paid')],['◌',t('outstanding'),`$${(totalDue-collected).toLocaleString('es-CO')}`,t('owed')],['✓',t('paidAccounts'),paid,t('paymentFullyPaid')],['!',t('owingAccounts'),owing,t('paymentPartial')]])}<section class="table-card"><div class="table-tools"><b>${t('verifyPayments')}</b></div><table class="data-table"><thead><tr><th>${t('student')}</th><th>${t('tuition')}</th><th>${t('paid')}</th><th>${t('owed')}</th><th>${t('paymentStatus')}</th><th></th></tr></thead><tbody>${itaicPayments.map(p=>{let m=members.find(x=>x.id===p.id),due=p.due-p.paid;return `<tr><td><strong>${m?.name||p.id}</strong></td><td>$${p.due.toLocaleString('es-CO')}</td><td>$${p.paid.toLocaleString('es-CO')}</td><td>$${due.toLocaleString('es-CO')}</td><td><span class="status ${due?'pending':''}">${due?t('paymentPartial'):t('paymentFullyPaid')}</span></td><td>${role==='presbitero'&&due>0?`<button class="secondary" data-payment-student="${p.id}">${t('markPayment')}</button>`:''}</td></tr>`}).join('')}</tbody></table></section>`}
function reportRows(kind,scope){if(kind==='churches')return [['Iglesia',t('address'),t('pastorLabel'),t('totalMembers')],...churches.map(c=>[c[0],c[1],c[2],c[3]])];if(kind.startsWith('itaic'))return itaicReportRows(kind,scope);if(kind==='finance')return [['Iglesia',t('initial'),t('income'),t('expenses'),t('final')],...(role==='pastor'?[churchFirst()]:churches).map((c,i)=>[c[0],1800000+i*380000,2450000-i*260000,1130000-i*110000,3120000+i*230000])];if(kind==='secretary'){if(role==='pastor')return [['Nombre',t('document'),t('age'),t('sex'),t('civil'),L('Asociación','Association'),t('baptism')],...members.map(m=>[m.name,(m.virtualPastor?m.cedula:m.id),m.age,m.sex,m.civil,assocName(m),m.baptized?t('yes'):t('no')])];return [['Iglesia',t('totalMembers'),t('baptized'),t('women'),t('men'),t('children')],...churches.map((c,i)=>[c[0],c[3],Math.round(Number(c[3])*.74),Math.round(Number(c[3])*.56),Math.round(Number(c[3])*.44),Math.round(Number(c[3])*.15)])]}return [['Nombre',t('document'),t('age'),t('sex'),t('civil'),L('Asociación','Association'),t('baptism')],...members.map(m=>[m.name,(m.virtualPastor?m.cedula:m.id),m.age,m.sex,m.civil,assocName(m),m.baptized?t('yes'):t('no')])]}
function reportHtml(kind,scope){let title=reportTitleFor(kind,scope,kind.endsWith('finance')||kind==='finance'?t('financialReportTitle'):t('generalReportTitle')),headers=reportHeader(kind,scope),rows=reportRows(kind,scope),body=rows.map((r,i)=>`<tr>${r.map(v=>i===0?`<th>${reportEsc(v)}</th>`:`<td>${reportEsc(v)}</td>`).join('')}</tr>`).join('');return `<article class="formal-report"><header class="report-letterhead"><img class="report-mark" style="width:58px;height:58px;object-fit:contain;flex:none" src="${window.AIC_REPORT_LOGO}" alt="Logo de la AIC"><div><b>${reportEsc(headers[0])}</b><span>${reportEsc(headers[1])}</span>${headers[2]?`<span>${reportEsc(headers[2])}</span>`:''}</div></header><h1>${reportEsc(title)}</h1><p class="report-date">${reportEsc(t('reportingPeriod'))}: ${new Date().toLocaleDateString(lang==='es'?'es-CO':'en-US')}</p><table class="formal-table">${body}</table><footer>${reportEsc(t('headerAic'))} · ${reportEsc(t('headerCircuit'))}</footer></article>`}
function openReportBuilder(kind){activeReport=kind;let isItaic=kind.startsWith('itaic'),title=kind.includes('finance')?t('financialReportTitle'):t('generalReportTitle'),scopeOptions=['General',...new Set(itaicCourses.map(c=>c.campus))],html=reportHtml(kind,isItaic?'General':'General');$('#modalRoot').innerHTML=`<div class="modal-backdrop"><section class="modal report-modal"><div class="panel-head"><div><h2>${title}</h2><p>${t('reportActions')}</p></div><button class="inline-actions" id="closeReport">×</button></div>${isItaic?`<div class="field"><label>${t('scopeCampus')}</label><select id="reportScope">${scopeOptions.map(s=>`<option value="${reportEsc(s)}">${s==='General'?t('scopeGeneral'):reportEsc(s)}</option>`).join('')}</select></div>`:''}<div id="reportPreview">${html}</div><div class="modal-actions report-actions"><button class="secondary" data-report-format="excel">${t('exportExcel')}</button><button class="secondary" data-report-format="word">${t('exportWord')}</button><button class="primary" data-report-format="pdf">${t('exportPdf')}</button></div></section></div>`;$('#closeReport').onclick=()=>$('#modalRoot').innerHTML='';const scopeValue=()=>$('#reportScope')?.value||'General';$('#reportScope')?.addEventListener('change',()=>$('#reportPreview').innerHTML=reportHtml(kind,scopeValue()));$$('[data-report-format]').forEach(b=>b.onclick=()=>exportFormalReport(kind,scopeValue(),b.dataset.reportFormat))}
function previousOpenModal(type,studentId){if(type==='ageRanges'){if(role!=='pastor')return;let content=`<h2>${t('editAgeRanges')}</h2><p>${lang==='es'?'Configura rangos consecutivos para clasificar los miembros de Iglesia Central.':'Set consecutive age ranges for members of Central Church.'}</p><div class="field"><label>${t('childrenRange')} (1–)</label><input name="childrenMax" type="number" min="1" value="${localAgeRanges.childrenMax}" required></div><div class="field"><label>Juveniles · ${localAgeRanges.childrenMax+1}–</label><input name="juvenilesMax" type="number" min="${localAgeRanges.childrenMax+1}" value="${localAgeRanges.juvenilesMax}" required></div><div class="field"><label>Jóvenes · ${localAgeRanges.juvenilesMax+1}–</label><input name="youthMax" type="number" min="${localAgeRanges.juvenilesMax+1}" value="${localAgeRanges.youthMax}" required></div><p class="muted">${lang==='es'?'Menores de 30 años casados o en unión libre, y mayores del rango juvenil, se clasifican por sexo como Damas o Caballeros.':'Married people under 30 and people above the youth range are classified by sex as women or men.'}</p>`;showModalForm(content,d=>{let c=Number(d.childrenMax),j=Number(d.juvenilesMax),y=Number(d.youthMax);if(c<1||j<=c||y<=j){notify(lang==='es'?'Define rangos consecutivos y sin superposición.':'Set consecutive, non-overlapping ranges.');return}localAgeRanges={childrenMax:c,juvenilesMax:j,youthMax:y};renderPage()});return}priorCampusOpenModal(type,studentId)}
function bindPage(){campusBindPage();$$('[data-payment-student]').forEach(b=>b.onclick=()=>openModal('payment',b.dataset.paymentStudent));$$('[data-do="report"]').forEach(b=>b.onclick=()=>openReportBuilder(page==='finance'?'finance':page==='churches'?'churches':'secretary'));$$('[data-export]').forEach(b=>b.onclick=()=>openReportBuilder(b.dataset.export==='finance'?'finance':b.dataset.export==='churches'?'churches':b.dataset.export==='students'?'itaic-secretary':b.dataset.export==='members'?'secretary':'secretary'));if(page==='itaic'&&role==='presbitero'){$$('[data-modal="campus"]').forEach(b=>b.onclick=()=>openModal('campus'));$$('[data-remove-campus]').forEach(b=>b.onclick=()=>{let name=b.dataset.removeCampus;itaicCampuses=itaicCampuses.filter(c=>c!==name);let removed=itaicCourses.filter(c=>c.campus===name).map(c=>c.id);itaicCourses.splice(0,itaicCourses.length,...itaicCourses.filter(c=>c.campus!==name));teacherAssignments=teacherAssignments.filter(a=>!removed.includes(a.course));removed.forEach(id=>delete courseAssessments[id]);renderPage()})}}
Object.assign(I.es,{enrollmentRequests:'Solicitudes de inscripción',requestEnrollment:'Solicitar inscripción',requestedStudent:'Estudiante',requestedCourse:'Año y sede solicitados',requestStatus:'Estado',approve:'Aprobar',reject:'Rechazar',pendingRequest:'Pendiente',approvedRequest:'Aprobada',rejectedRequest:'Rechazada',enrollmentSent:'Solicitud enviada al Administrador ITAIC.',noEnrollmentRequests:'Aún no hay solicitudes de inscripción.',teacherStudents:'Estudiantes de mis cursos',recordPayment:'Registrar abono',paymentsReceived:'Abonos recibidos',studentApproved:'Estudiante aprobado y asignado al grupo.',studentRejected:'Solicitud rechazada.',approvalOnly:'Solo el Administrador ITAIC puede aprobar matrículas.',assignmentOnly:'Solo el Administrador ITAIC puede asignar maestros.'});Object.assign(I.en,{enrollmentRequests:'Enrollment requests',requestEnrollment:'Request enrollment',requestedStudent:'Student',requestedCourse:'Requested year and campus',requestStatus:'Status',approve:'Approve',reject:'Reject',pendingRequest:'Pending',approvedRequest:'Approved',rejectedRequest:'Rejected',enrollmentSent:'Request sent to the ITAIC administrator.',noEnrollmentRequests:'There are no enrollment requests yet.',teacherStudents:'Students in my courses',recordPayment:'Record payment',paymentsReceived:'Payments received',studentApproved:'Student approved and assigned to the group.',studentRejected:'Request rejected.',approvalOnly:'Only the ITAIC administrator can approve enrollments.',assignmentOnly:'Only the ITAIC administrator can assign teachers.'});
function itaicFinancePage(){let due=itaicPayments.reduce((a,p)=>a+p.due,0),collected=itaicPayments.reduce((a,p)=>a+p.paid,0),fully=itaicPayments.filter(p=>p.paid>=p.due).length,owing=itaicPayments.length-fully;return `${pageHead(t('itaicFinance'),t('itaicFinanceReport'),`<button class="primary" data-report="itaic-finance">${t('generate')} →</button>`)}${stats([['◈',t('totalCollected'),`$${collected.toLocaleString('es-CO')}`,t('paid')],['◌',t('outstanding'),`$${(due-collected).toLocaleString('es-CO')}`,t('owed')],['✓',t('paidAccounts'),fully,t('paymentFullyPaid')],['!',t('owingAccounts'),owing,t('paymentPartial')]])}<section class="table-card"><div class="table-tools"><b>${t('verifyPayments')}</b></div><table class="data-table"><thead><tr><th>${t('student')}</th><th>${t('tuition')}</th><th>${t('paid')}</th><th>${t('owed')}</th><th>${t('paymentStatus')}</th></tr></thead><tbody>${itaicPayments.map(p=>{let m=members.find(x=>x.id===p.id),balance=p.due-p.paid;return `<tr><td><strong>${m?.name||p.id}</strong></td><td>$${p.due.toLocaleString('es-CO')}</td><td>$${p.paid.toLocaleString('es-CO')}</td><td>$${balance.toLocaleString('es-CO')}</td><td><span class="status ${balance?'pending':''}">${balance?t('paymentPartial'):t('paymentFullyPaid')}</span></td></tr>`}).join('')}</tbody></table></section>`}
function teacherSummary(course){let assessments=courseAssessments[course.id]||[],weight=assessments.reduce((n,a)=>n+a.weight,0),students=courseStudents(course);return `<section class="panel teacher-course"><div class="panel-head"><div><div class="eyebrow-line">${(course.subjectName||'').toUpperCase()} · ${t(course.year).toUpperCase()} · ${course.campus}</div><h2>${t('students')} · ${students.length}</h2><p>${course.teacher}</p></div><div class="head-actions"><button class="secondary" data-it9="goGrades|${course.id}">${L('Notas','Grades')} →</button><button class="secondary" data-it9="goMoney|${course.id}">${L('Financiero','Financial')} →</button><button class="primary" data-open-course="${course.id}">${t('openCourse')} →</button></div></div><div class="grade-progress"><span>${t('weightGraded')}</span><b>${weight}%</b><div class="progress-track"><i style="width:${Math.min(100,weight)}%"></i></div><small>${t('remainingWeight')}: ${100-weight}%</small></div></section>`}
function activeCourseForStudent(id){return itaicCourses.find(c=>c.students.includes(id))}
function pastorItaicPage(){let own=itaicEnrollmentRequests.filter(r=>r.church===HOME_CHURCH),available=members.filter(m=>m.church===HOME_CHURCH&&!activeCourseForStudent(m.id)&&!itaicEnrollmentRequests.some(r=>r.memberId===m.id&&r.status==='Pendiente'));return `${pageHead('ITAIC · Inscripciones',lang==='es'?'Solicita una sede y un año para los miembros de tu iglesia.':'Request a campus and year for members of your church.',`<button class="primary" data-modal="enrollment" ${available.length?'':'disabled'}>＋ ${t('requestEnrollment')}</button>`)}<section class="panel"><div class="panel-head"><div><h2>${t('enrollmentRequests')}</h2><p>${HOME_CHURCH}</p></div></div>${own.length?`<div class="table-card"><table class="data-table"><thead><tr><th>${t('requestedStudent')}</th><th>${t('requestedCourse')}</th><th>${t('date')}</th><th>${t('requestStatus')}</th></tr></thead><tbody>${own.map(r=>{let m=members.find(x=>x.id===r.memberId);return `<tr><td><strong>${m?.name||r.memberId}</strong></td><td>${t(r.year)} · ${r.campus}</td><td>${r.date}</td><td><span class="status ${r.status==='Pendiente'?'pending':''}">${t(r.status==='Aprobada'?'approvedRequest':r.status==='Rechazada'?'rejectedRequest':'pendingRequest')}</span></td></tr>`}).join('')}</tbody></table></div>`:`<div class="empty">${t('noEnrollmentRequests')}</div>`}</section>${isItaicTeacher()?`<section class="panel"><div class="panel-head"><div><h2>${t('teacherStudents')}</h2><p>${lang==='es'?'Tus grupos como maestro ITAIC':'Your ITAIC teaching groups'}</p></div></div>${teacherCourseList().map(c=>teacherSummary(c)).join('')}</section>`:''}`}
function itaicRequestPanel(){let rows=itaicEnrollmentRequests;return `<section class="panel"><div class="panel-head"><div><h2>${t('enrollmentRequests')}</h2><p>${rows.filter(r=>r.status==='Pendiente').length} ${t('pendingRequest').toLowerCase()}</p></div></div>${rows.length?`<div class="table-card"><table class="data-table"><thead><tr><th>${t('requestedStudent')}</th><th>${t('churchLabel')}</th><th>${t('requestedCourse')}</th><th>${t('date')}</th><th>${t('requestStatus')}</th><th></th></tr></thead><tbody>${rows.map(r=>{let m=members.find(x=>x.id===r.memberId);return `<tr><td><strong>${m?.name||r.memberId}</strong><small class="student-meta">${m?.id||r.memberId}</small></td><td>${r.church}</td><td>${t(r.year)} · ${r.campus}</td><td>${r.date}</td><td><span class="status ${r.status==='Pendiente'?'pending':''}">${t(r.status==='Aprobada'?'approvedRequest':r.status==='Rechazada'?'rejectedRequest':'pendingRequest')}</span></td><td>${role==='itaic'&&r.status==='Pendiente'?`<button class="secondary" data-enrollment-approve="${r.id}">${t('approve')}</button> <button class="secondary" data-enrollment-reject="${r.id}">${t('reject')}</button>`:''}</td></tr>`}).join('')}</tbody></table></div>`:`<div class="empty">${t('noEnrollmentRequests')}</div>`}</section>`}
function approveItaicEnrollment(id,approve){if(role!=='itaic')return;let r=itaicEnrollmentRequests.find(x=>x.id===id);if(!r||r.status!=='Pendiente')return;if(!approve){r.status='Rechazada';notify(t('studentRejected'));renderPage();return}let c=itaicCourses.find(x=>x.year===r.year&&x.campus===r.campus);if(!c){c={id:`${r.year}-${Date.now()}`,year:r.year,campus:r.campus,teacher:'',students:[]};itaicCourses.push(c);courseAssessments[c.id]=[]}if(!c.students.includes(r.memberId))c.students.push(r.memberId);if(!itaicPayments.some(p=>p.id===r.memberId))itaicPayments.push({id:r.memberId,due:300000,paid:0});r.status='Aprobada';r.approvedAt=new Date().toISOString();notify(t('studentApproved'));renderPage()}
function itaicAdminPage(){let canManage=role==='itaic';let headActions=`<button class="secondary" data-report="itaic-secretary">${t('generalReportTitle')} · ${t('generate')}</button>${canManage?`<button class="primary" data-modal="teacher">＋ ${t('assignTeacher')}</button>`:''}`;return `${pageHead(t('itaicAdmin'),t('itaicSubtitle'),headActions)}<div class="stats-grid">${[['▣',t('students'),[...new Set(itaicCourses.flatMap(c=>c.students))].length,t('registered')],['⌂',t('campuses'),itaicCampuses.length,lang==='es'?'sedes activas':'active campuses'],['♙',t('teachersTitle'),teacherAssignments.length,lang==='es'?'asignaciones activas':'active assignments'],['◈',t('totalCollected'),`$${itaicPayments.reduce((n,p)=>n+p.paid,0).toLocaleString('es-CO')}`,t('itaicFinance')]].map(a=>`<article class="stat-card"><div class="stat-top"><span>${a[1]}</span><span class="stat-icon">${a[0]}</span></div><div class="stat-value">${a[2]}</div><div class="stat-note">${a[3]}</div></article>`).join('')}</div><section class="panel"><div class="panel-head"><div><h2>${t('courseGroups')}</h2><p>${t('courseGroupsHint')}</p></div></div>${itaicCourses.map(c=>`<div class="church-row"><div class="church-emblem">✧</div><div><b>${t(c.year)} · ${c.campus}</b><small>${t('teacherLabel')}: ${c.teacher||t('select')}</small></div><div class="row-end"><b>${c.students.length}</b><small>${t('students').toLowerCase()}</small></div><button class="text-link" data-admin-course="${c.id}">${t('gradesCheck')} →</button></div>`).join('')}</section><section class="panel"><div class="panel-head"><div><h2>${t('campuses')}</h2><p>${t('campusManagement')}</p></div>${canManage?`<button class="secondary" data-modal="campus">＋ ${t('addCampus')}</button>`:''}</div>${itaicCampuses.map(name=>`<div class="church-row"><div class="church-emblem">⌂</div><div><b>${name}</b><small>${itaicCourses.filter(c=>c.campus===name).length} ${t('courseGroups').toLowerCase()}</small></div>${canManage?`<button class="inline-actions" data-remove-campus="${reportEsc(name)}">×</button>`:''}</div>`).join('')}</section><section class="panel"><div class="panel-head"><div><h2>${t('assignments')}</h2><p>${t('assignmentOnly')}</p></div>${canManage?`<button class="secondary" data-modal="teacher">＋ ${t('assignTeacher')}</button>`:''}</div>${teacherAssignments.map(a=>{let c=itaicCourses.find(x=>x.id===a.course);return c?`<div class="church-row"><div class="church-emblem">♙</div><div><b>${a.teacher}</b><small>${t(c.year)} · ${c.campus}</small></div>${canManage?`<button class="inline-actions" data-remove-assignment="${a.course}">×</button>`:''}</div>`:''}).join('')}</section>${itaicRequestPanel()}`}
function teacherSummary(course){let as=courseAssessments[course.id]||[],weight=as.reduce((n,a)=>n+a.weight,0),students=courseStudents(course);return `<section class="panel teacher-course"><div class="panel-head"><div><div class="eyebrow-line">${(course.subjectName||'').toUpperCase()} · ${t(course.year).toUpperCase()} · ${course.campus}</div><h2>${t('students')} · ${students.length}</h2><p>${course.teacher}</p></div><div class="head-actions"><button class="secondary" data-it9="goGrades|${course.id}">${L('Notas','Grades')} →</button><button class="primary" data-open-course="${course.id}">${t('openCourse')} →</button></div></div><div class="grade-progress"><span>${t('weightGraded')}</span><b>${weight}%</b><div class="progress-track"><i style="width:${Math.min(100,weight)}%"></i></div><small>${t('remainingWeight')}: ${100-weight}%</small></div></section>`}
function teacherHome(){let courses=teacherFilteredList();return `${pageHead(t('myCourses'),t('teacherWelcome'))}${homeFilterBar()}${courses.map(teacherSummary).join('')||`<section class="panel empty">${t('noAssignedCourses')}</section>`}`}
function coursePage(){let course=teacherCourseList().find(c=>c.id===selectedCourseId);if(!course){selectedCourseId=null;return teacherHome()}let assessments=courseAssessments[course.id]||[],weight=assessments.reduce((n,a)=>n+a.weight,0),students=courseStudents(course),editable=teacherCourseList().some(c=>c.id===course.id);return `${pageHead(`${course.subjectName||''} · ${t(course.year)} · ${course.campus}`,`${t('teacherWelcome')} · ${course.teacher}`,`<button class="secondary" data-back-courses>← ${t('myCourses')}</button><button class="secondary" data-it9="goGrades|${course.id}">${L('Notas','Grades')} →</button><button class="secondary" data-it9="goMoney|${course.id}">${L('Financiero','Financial')} →</button>${editable?`<button class="primary" data-modal="assessment" ${weight>=100?'disabled':''}>＋ ${t('addAssessment')}</button>`:''}`)}<div class="summary-band"><div><small>${t('students')}</small><b>${students.length}</b></div><div><small>${t('weightGraded')}</small><b>${weight}%</b></div><div><small>${t('remainingWeight')}</small><b>${100-weight}%</b></div></div><section class="panel"><div class="panel-head"><div><h2>${t('gradebook')}</h2><p>${t('weightedNote')}</p></div>${editable?`<button class="secondary" data-save-grades>${t('saveGrades')}</button>`:''}</div><div class="table-card"><table class="data-table grade-table"><thead><tr><th>${t('student')}</th>${assessments.map(a=>`<th>${a.name}<small class="weight-label">${a.weight}%</small></th>`).join('')}<th>${t('weightedTotal')}</th><th>${t('completedWeight')}</th><th>${t('paymentsReceived')}</th><th>${t('owed')}</th><th></th></tr></thead><tbody>${students.map(m=>{let got=assessments.reduce((n,a)=>n+(a.grades[m.id]!==undefined?a.weight:0),0),total=weightedTotal(course,m.id),p=paymentFor(m.id);return `<tr><td><strong>${m.name}</strong><small class="student-meta">${m.id}</small></td>${assessments.map((a,i)=>`<td><input aria-label="${a.name} · ${m.name}" class="grade-input" data-grade-course="${course.id}" data-grade-assessment="${i}" data-grade-student="${m.id}" type="number" min="0" max="5" step="0.1" value="${a.grades[m.id]??''}" placeholder="—"></td>`).join('')}<td><strong class="weighted-result">${total.toFixed(2)} / 5.00</strong></td><td><span class="status ${got<100?'pending':''}">${got}%</span></td><td>$${p.paid.toLocaleString('es-CO')}</td><td>$${(p.due-p.paid).toLocaleString('es-CO')}</td><td><button class="secondary" data-payment-student="${m.id}" data-payment-course="${course.id}">${t('recordPayment')}</button></td></tr>`}).join('')}</tbody></table></div></section>`}
function itaicFinancePage(){let due=itaicPayments.reduce((a,p)=>a+p.due,0),paidAmount=itaicPayments.reduce((a,p)=>a+p.paid,0),fully=itaicPayments.filter(p=>p.paid>=p.due).length,owing=itaicPayments.length-fully;return `${pageHead(t('itaicFinance'),t('itaicFinanceReport'),`<button class="primary" data-report="itaic-finance">${t('generate')} →</button>`)}${stats([['◈',t('totalCollected'),`$${paidAmount.toLocaleString('es-CO')}`,t('paid')],['◌',t('outstanding'),`$${(due-paidAmount).toLocaleString('es-CO')}`,t('owed')],['✓',t('paidAccounts'),fully,t('paymentFullyPaid')],['!',t('owingAccounts'),owing,t('paymentPartial')]])}<section class="table-card"><div class="table-tools"><b>${t('verifyPayments')}</b></div><table class="data-table"><thead><tr><th>${t('student')}</th><th>${t('tuition')}</th><th>${t('paid')}</th><th>${t('owed')}</th><th>${t('paymentStatus')}</th></tr></thead><tbody>${itaicPayments.map(p=>{let m=members.find(x=>x.id===p.id),balance=p.due-p.paid;return `<tr><td><strong>${m?.name||p.id}</strong></td><td>$${p.due.toLocaleString('es-CO')}</td><td>$${p.paid.toLocaleString('es-CO')}</td><td>$${balance.toLocaleString('es-CO')}</td><td><span class="status ${balance?'pending':''}">${balance?t('paymentPartial'):t('paymentFullyPaid')}</span></td></tr>`}).join('')}</tbody></table></section>`}
function openReportBuilder(kind,onlyCampus=null){activeReport=kind;let itaic=kind.startsWith('itaic'),teacherContext=role==='maestro'||(role==='pastor'&&isItaicTeacher()),sites=onlyCampus?[onlyCampus]:teacherContext?[...new Set(teacherCourseList().map(c=>c.campus))]:[...new Set(itaicCourses.map(c=>c.campus))],scopes=itaic?(teacherContext?sites:['General',...sites]):[],defaultScope=itaic?(teacherContext?sites[0]||'General':'General'):'General',title=kind.includes('finance')?t('financialReportTitle'):t('generalReportTitle');$('#modalRoot').innerHTML=`<div class="modal-backdrop"><section class="modal report-modal"><div class="panel-head"><div><h2>${title}</h2><p>${t('reportActions')}</p></div><button class="inline-actions" id="closeReport">×</button></div>${itaic&&scopes.length?`<div class="field"><label>${t('scopeCampus')}</label><select id="reportScope">${scopes.map(s=>`<option value="${reportEsc(s)}" ${s===defaultScope?'selected':''}>${s==='General'?t('scopeGeneral'):reportEsc(s)}</option>`).join('')}</select></div>`:''}<div id="reportPreview">${reportHtml(kind,defaultScope)}</div><div class="modal-actions report-actions"><button class="secondary" data-report-format="excel">${t('exportExcel')}</button><button class="secondary" data-report-format="word">${t('exportWord')}</button><button class="primary" data-report-format="pdf">${t('exportPdf')}</button></div></section></div>`;$('#closeReport').onclick=()=>$('#modalRoot').innerHTML='';const scope=()=>$('#reportScope')?.value||defaultScope;$('#reportScope')?.addEventListener('change',()=>$('#reportPreview').innerHTML=reportHtml(kind,scope()));$$('[data-report-format]').forEach(b=>b.onclick=()=>exportFormalReport(kind,scope(),b.dataset.reportFormat))}
function studentFlowOpenModal(type,studentId,courseId){if(type==='enrollment'){if(role!=='pastor')return;let options=members.filter(m=>m.church===HOME_CHURCH&&!activeCourseForStudent(m.id)&&!itaicEnrollmentRequests.some(r=>r.memberId===m.id&&r.status==='Pendiente')),html=`<h2>${t('requestEnrollment')}</h2><p>${lang==='es'?'La solicitud debe aprobarla el Administrador ITAIC.':'The ITAIC administrator must approve the request.'}</p><div class="field"><label>${t('requestedStudent')}</label><select name="memberId" required>${options.map(m=>`<option value="${reportEsc(m.id)}">${reportEsc(m.name)} · ${reportEsc(m.id)}</option>`).join('')}</select></div><div class="field"><label>${t('courseYear')}</label><select name="year"><option value="year1">${t('year1')}</option><option value="year2">${t('year2')}</option><option value="year3">${t('year3')}</option></select></div><div class="field"><label>${t('campuses')}</label><select name="campus">${itaicCampuses.map(c=>`<option>${reportEsc(c)}</option>`).join('')}</select></div>`;showModalForm(html,d=>{itaicEnrollmentRequests.push({id:`req-${Date.now()}`,memberId:d.memberId,year:d.year,campus:d.campus,church:HOME_CHURCH,pastor:pastorName(),date:new Date().toLocaleDateString('es-CO'),status:'Pendiente'});notify(t('enrollmentSent'));renderPage()});return}if(type==='teacher'){if(role!=='itaic')return;let html=`<h2>${t('assignTeacher')}</h2><p>${t('assignmentOnly')}</p><div class="field"><label>${t('teacherLabel')}</label><select name="teacher"><option>Pr. José Martínez</option><option>Pr. David López</option><option>Pr. Samuel Ríos</option><option>Pr. Andrés Pérez</option>${members.map(m=>`<option>${reportEsc(m.name)}</option>`).join('')}</select></div><div class="field"><label>${t('courseYear')}</label><select name="year"><option value="year1">${t('year1')}</option><option value="year2">${t('year2')}</option><option value="year3">${t('year3')}</option></select></div><div class="field"><label>${t('campuses')}</label><select name="campus">${itaicCampuses.map(c=>`<option>${reportEsc(c)}</option>`).join('')}</select></div>`;showModalForm(html,d=>{let c=itaicCourses.find(x=>x.year===d.year&&x.campus===d.campus);if(!c){c={id:`${d.year}-${Date.now()}`,year:d.year,campus:d.campus,teacher:d.teacher,students:[]};itaicCourses.push(c);courseAssessments[c.id]=[]}teacherAssignments=teacherAssignments.filter(a=>a.course!==c.id);c.teacher=d.teacher;teacherAssignments.push({teacher:d.teacher,course:c.id});notify(t('teacherAssigned'));renderPage()});return}if(type==='payment'){let c=teacherCourseList().find(x=>x.id===courseId&&x.students.includes(studentId));if(!c||!['maestro','pastor'].includes(role))return;let m=members.find(x=>x.id===studentId),p=paymentFor(studentId),remaining=p.due-p.paid;showModalForm(`<h2>${t('recordPayment')}</h2><p>${m?.name} · ${t(c.year)} · ${c.campus}</p><p>${t('owed')}: $${remaining.toLocaleString('es-CO')}</p><div class="field"><label>${t('amountToAdd')}</label><input name="amount" type="number" min="1" max="${remaining}" required></div>`,d=>{let saved=itaicPayments.find(x=>x.id===studentId);if(!saved){saved={id:studentId,due:300000,paid:0};itaicPayments.push(saved)}saved.paid=Math.min(saved.due,saved.paid+Number(d.amount));notify(t('paymentRecorded'));renderPage()});return}if(type==='campus'&&role!=='itaic')return;if(type==='campus'){showModalForm(`<h2>${t('addCampus')}</h2><div class="field"><label>${t('campusName')}</label><input name="name" required></div>`,d=>{let name=d.name.trim();if(name&&!itaicCampuses.includes(name)){itaicCampuses.push(name);renderPage()}});return}previousOpenModal(type,studentId)}
const incomeCategories=['Diezmos','Ofrendas','Primicias','Actividades','Otros'];
const expenseCategories=['Diezmo de diezmos','Diezmo de ofrendas','Servicios públicos','Pago pastor','Remodelación','Implementos de limpieza','Muebles','Compra de equipos','Mantenimiento de equipos'];
const incomeShares=[70,20,5,4,1],expenseShares=[20,8,16,40,5,4,3,2,2];
function splitCategories(total,categories,shares){let assigned=0;return categories.map((category,i)=>{let amount=i===categories.length-1?total-assigned:Math.floor(total*shares[i]/100);assigned+=amount;return {category,amount}})}
function makeSeedLedger(church,index){let incomeTotal=2450000-index*260000,expenseTotal=1130000-index*110000,opening=1800000+index*380000,transactions=[];for(const {category,amount} of splitCategories(incomeTotal,incomeCategories,incomeShares))if(amount)transactions.push({type:'income',category,description:category==='Actividades'?'Actividad congregacional':category==='Otros'?'Ingreso extraordinario':'',amount,date:'2026-06-01'});for(const {category,amount} of splitCategories(expenseTotal,expenseCategories,expenseShares))if(amount)transactions.push({type:'expense',category,description:'',amount,date:'2026-06-03'});return {church,opening,transactions}}
const financeLedgers=Object.fromEntries(churches.map((c,i)=>[c[0],makeSeedLedger(c[0],i)]));
function ensureLedger(church){if(!church)return {church:'',opening:0,transactions:[]};if(!financeLedgers[church])financeLedgers[church]={church,opening:0,transactions:[]};return financeLedgers[church]}
function ledgerTotals(ledger){let income=ledger.transactions.filter(x=>x.type==='income').reduce((n,x)=>n+Number(x.amount),0),expenses=ledger.transactions.filter(x=>x.type==='expense').reduce((n,x)=>n+Number(x.amount),0);return {opening:Number(ledger.opening)||0,income,expenses,closing:(Number(ledger.opening)||0)+income-expenses}}
function sumLedgers(ledgers){return ledgers.reduce((a,l)=>{let x=ledgerTotals(l);a.opening+=x.opening;a.income+=x.income;a.expenses+=x.expenses;a.closing+=x.closing;return a},{opening:0,income:0,expenses:0,closing:0})}
const categoryLabel=c=>({Diezmos:'tithes',Ofrendas:'offerings',Primicias:'firstFruits',Actividades:'activities',Otros:'otherIncome','Diezmo de diezmos':'titheOfTithes','Diezmo de ofrendas':'titheOfOfferings','Servicios públicos':'utilities','Pago pastor':'pastorPay',Remodelación:'renovation','Implementos de limpieza':'cleaningSupplies',Muebles:'furniture','Compra de equipos':'equipmentPurchase','Mantenimiento de equipos':'equipmentMaintenance'}[c]?t(({Diezmos:'tithes',Ofrendas:'offerings',Primicias:'firstFruits',Actividades:'activities',Otros:'otherIncome','Diezmo de diezmos':'titheOfTithes','Diezmo de ofrendas':'titheOfOfferings','Servicios públicos':'utilities','Pago pastor':'pastorPay',Remodelación:'renovation','Implementos de limpieza':'cleaningSupplies',Muebles:'furniture','Compra de equipos':'equipmentPurchase','Mantenimiento de equipos':'equipmentMaintenance'})[c]):c);
Object.assign(I.es,{tithes:'Diezmos',offerings:'Ofrendas',firstFruits:'Primicias',activities:'Actividades',otherIncome:'Otros',titheOfTithes:'Diezmo de diezmos',titheOfOfferings:'Diezmo de ofrendas',utilities:'Servicios públicos',pastorPay:'Pago pastor',renovation:'Remodelación',cleaningSupplies:'Implementos de limpieza',furniture:'Muebles',equipmentPurchase:'Compra de equipos',equipmentMaintenance:'Mantenimiento de equipos',openingBalance:'Saldo inicial',incomeBreakdown:'Ingresos desglosados',expenseBreakdown:'Egresos desglosados',totalIncome:'Total ingresos',totalExpenses:'Total egresos',closingBalance:'Saldo final',recordMovement:'Registrar ingreso o egreso',manualDescription:'Descripción del movimiento',manualDescriptionHint:'Obligatoria para Actividades y Otros'});Object.assign(I.en,{tithes:'Tithes',offerings:'Offerings',firstFruits:'First fruits',activities:'Activities',otherIncome:'Other',titheOfTithes:'Tithe of tithes',titheOfOfferings:'Tithe of offerings',utilities:'Utilities',pastorPay:'Pastor payment',renovation:'Renovation',cleaningSupplies:'Cleaning supplies',furniture:'Furniture',equipmentPurchase:'Equipment purchase',equipmentMaintenance:'Equipment maintenance',openingBalance:'Opening balance',incomeBreakdown:'Income breakdown',expenseBreakdown:'Expense breakdown',totalIncome:'Total income',totalExpenses:'Total expenses',closingBalance:'Closing balance',recordMovement:'Record income or expense',manualDescription:'Transaction description',manualDescriptionHint:'Required for Activities and Other'});
function ledgerRows(ledger,includeChurch=false){let totals=ledgerTotals(ledger),rows=[[t('category'),t('date'),t('description'),t('amount')],[t('openingBalance'),'','',totals.opening]];for(const type of ['income','expense']){let list=ledger.transactions.filter(x=>x.type===type),cats=type==='income'?incomeCategories:expenseCategories;rows.push([type==='income'?t('incomeBreakdown'):t('expenseBreakdown'),'','', '']);for(const cat of cats){let entries=list.filter(x=>x.category===cat);if(!entries.length)continue;for(const item of entries)rows.push([categoryLabel(cat),item.date,item.description||'',Number(item.amount)]);rows.push([`${lang==='es'?'Subtotal':'Subtotal'} · ${categoryLabel(cat)}`,'','',entries.reduce((n,x)=>n+Number(x.amount),0)])}}rows.push([t('totalIncome'),'','',totals.income],[t('totalExpenses'),'','',totals.expenses],[t('closingBalance'),'','',totals.closing]);return rows}
function reportRowsPrevious(kind,scope){if(kind==='finance'){let ledgers=role==='pastor'?[ensureLedger(HOME_CHURCH)]:Object.values(financeLedgers),summary=sumLedgers(ledgers);if(role==='pastor')return ledgerRows(ledgers[0]);let rows=[[t('category'),t('churchLabel'),`${t('description')} / ${t('date')}`,t('amount')],[t('openingBalance'),t('general'),' ',summary.opening],[t('incomeBreakdown'),'','','']];for(const cat of incomeCategories){let entries=ledgers.flatMap(l=>l.transactions.filter(x=>x.type==='income'&&x.category===cat).map(x=>({...x,church:l.church})));if(entries.length){entries.forEach(x=>rows.push([categoryLabel(cat),x.church,x.description||x.date,x.amount]));rows.push([`${lang==='es'?'Subtotal':'Subtotal'} · ${categoryLabel(cat)}`,'','',entries.reduce((n,x)=>n+x.amount,0)])}}rows.push([t('totalIncome'),'','',summary.income],[t('expenseBreakdown'),'','','']);for(const cat of expenseCategories){let entries=ledgers.flatMap(l=>l.transactions.filter(x=>x.type==='expense'&&x.category===cat).map(x=>({...x,church:l.church})));if(entries.length){entries.forEach(x=>rows.push([categoryLabel(cat),x.church,x.description||x.date,x.amount]));rows.push([`${lang==='es'?'Subtotal':'Subtotal'} · ${categoryLabel(cat)}`,'','',entries.reduce((n,x)=>n+x.amount,0)])}}rows.push([t('totalExpenses'),'','',summary.expenses],[t('closingBalance'),t('general'),' ',summary.closing],['','', '', ''],[lang==='es'?'Saldo final por iglesia':'Closing balance by church','','','']);for(const l of ledgers)rows.push([l.church,'','',ledgerTotals(l).closing]);return rows}if(kind==='churches')return [['Iglesia',t('address'),t('pastorLabel'),t('totalMembers')],...churches.map(c=>[c[0],c[1],c[2],c[3]])];if(kind.startsWith('itaic'))return itaicReportRows(kind,scope);if(kind==='secretary'){if(role==='pastor')return [['Nombre',t('document'),t('age'),t('sex'),t('civil'),L('Asociación','Association'),t('baptism')],...members.filter(m=>m.church===HOME_CHURCH).map(m=>[m.name,(m.virtualPastor?m.cedula:m.id),m.age,m.sex,m.civil,assocName(m),m.baptized?t('yes'):t('no')])];return [['Iglesia',t('totalMembers'),t('baptized'),t('women'),t('men'),t('children')],...churches.map(c=>{let l=members.filter(m=>m.church===c[0]);return [c[0],l.length,l.filter(m=>m.baptized).length,l.filter(m=>m.sex==='Femenino').length,l.filter(m=>m.sex==='Masculino').length,l.filter(m=>m.assoc==='ANAIC').length]}),(()=>{let l=circuitMembers();return [L('Total del circuito (el pastor se cuenta una vez)','Circuit total (each pastor counted once)'),l.length,l.filter(m=>m.baptized).length,l.filter(m=>m.sex==='Femenino').length,l.filter(m=>m.sex==='Masculino').length,l.filter(m=>m.assoc==='ANAIC').length]})()]}return [['Nombre',t('document'),t('age'),t('sex'),t('civil'),L('Asociación','Association'),t('baptism')],...circuitMembers().map(m=>[m.name,(m.virtualPastor?m.cedula:m.id),m.age,m.sex,m.civil,assocName(m),m.baptized?t('yes'):t('no')])]}
function financePage(){if(role==='pastor'){let ledger=ensureLedger(HOME_CHURCH),totals=ledgerTotals(ledger),cats=(type,list)=>list.map(c=>{let sum=ledger.transactions.filter(x=>x.type===type&&x.category===c).reduce((n,x)=>n+Number(x.amount),0);return drillRows(type,c,sum,ledger)}).join('');return `${pageHead(t('finance'),HOME_CHURCH+' · '+periodLabelOf(HOME_CHURCH),`<button class="primary" data-modal="movement">＋ ${t('recordMovement')}</button><button class="secondary" data-export="finance">${t('generate')} →</button>`)}<div class="summary-band"><div><small>${t('openingBalance')}${closureData(HOME_CHURCH).closed.length?'':` <button class="inline-actions" data-modal="openingBalance" title="${L('Editar saldo inicial','Edit opening balance')}">✎</button>`}</small><b>$${totals.opening.toLocaleString('es-CO')}</b></div><div><small>${t('totalIncome')}</small><b>$${totals.income.toLocaleString('es-CO')}</b></div><div><small>${t('totalExpenses')}</small><b>$${totals.expenses.toLocaleString('es-CO')}</b></div><div><small>${t('closingBalance')}</small><b>$${totals.closing.toLocaleString('es-CO')}</b></div></div><div class="grid-2"><section class="panel"><div class="panel-head"><div><h2>${t('incomeBreakdown')}</h2><p>${t('totalIncome')}: $${totals.income.toLocaleString('es-CO')}</p></div></div><div class="table-card"><table class="data-table compact"><tbody>${cats('income',incomeCategories)}</tbody></table></div></section><section class="panel"><div class="panel-head"><div><h2>${t('expenseBreakdown')}</h2><p>${t('totalExpenses')}: $${totals.expenses.toLocaleString('es-CO')}</p></div></div><div class="table-card"><table class="data-table compact"><tbody>${cats('expense',expenseCategories)}</tbody></table></div></section></div><section class="table-card"><div class="table-tools"><b>${lang==='es'?'Movimientos del periodo':'Current period transactions'}</b></div><table class="data-table"><thead><tr><th>${t('date')}</th><th>${t('type')}</th><th>${t('category')}</th><th>${t('description')}</th><th>${t('amount')}</th><th></th></tr></thead><tbody>${ledger.transactions.map((x,i)=>({x,i})).reverse().map(({x,i})=>`<tr><td>${x.date}</td><td>${t(x.type==='income'?'income':'expenses')}</td><td>${categoryLabel(x.category)}</td><td>${x.description||'—'}</td><td>$${Number(x.amount).toLocaleString('es-CO')}</td><td class="tx-actions">${x.auto?`<span class="status">${L('Auto','Auto')}</span>`:`<button class="inline-actions" data-it4="editTx|${i}" title="${L('Editar','Edit')}">✎</button><button class="inline-actions" data-it4="delTx|${i}" title="${L('Eliminar','Delete')}">×</button>`}</td></tr>`).join('')}</tbody></table></section>${periodPanel(HOME_CHURCH)}`}let ledgers=Object.values(financeLedgers),sum=sumLedgers(ledgers),churchRowsHtml=ledgers.map(l=>{let x=ledgerTotals(l);return `<tr><td><strong>${l.church}</strong></td><td>$${x.opening.toLocaleString('es-CO')}</td><td>$${x.income.toLocaleString('es-CO')}</td><td>$${x.expenses.toLocaleString('es-CO')}</td><td><strong>$${x.closing.toLocaleString('es-CO')}</strong></td></tr>`}).join('');return `${pageHead(t('finance'),t('financeSubtitle'),`<button class="primary" data-do="report">${t('generate')} →</button>`)}<div class="summary-band"><div><small>${t('openingBalance')}</small><b>$${sum.opening.toLocaleString('es-CO')}</b></div><div><small>${t('totalIncome')}</small><b>$${sum.income.toLocaleString('es-CO')}</b></div><div><small>${t('totalExpenses')}</small><b>$${sum.expenses.toLocaleString('es-CO')}</b></div><div><small>${t('closingBalance')}</small><b>$${sum.closing.toLocaleString('es-CO')}</b></div></div><section class="panel"><div class="panel-head"><div><h2>${lang==='es'?'Desglose general por concepto':'Circuit-wide breakdown by category'}</h2><p>${t('dateRange')}</p></div></div><div class="grid-2"><div><h3>${t('incomeBreakdown')}</h3><table class="data-table compact"><tbody>${incomeCategories.map(c=>`<tr><td>${categoryLabel(c)}</td><td>$${ledgers.flatMap(l=>l.transactions).filter(x=>x.type==='income'&&x.category===c).reduce((n,x)=>n+x.amount,0).toLocaleString('es-CO')}</td></tr>`).join('')}</tbody></table></div><div><h3>${t('expenseBreakdown')}</h3><table class="data-table compact"><tbody>${expenseCategories.map(c=>`<tr><td>${categoryLabel(c)}</td><td>$${ledgers.flatMap(l=>l.transactions).filter(x=>x.type==='expense'&&x.category===c).reduce((n,x)=>n+x.amount,0).toLocaleString('es-CO')}</td></tr>`).join('')}</tbody></table></div></div></section><section class="table-card"><table class="data-table"><thead><tr><th>${t('churchLabel')}</th><th>${t('openingBalance')}</th><th>${t('totalIncome')}</th><th>${t('totalExpenses')}</th><th>${t('closingBalance')}</th></tr></thead><tbody>${churchRowsHtml}</tbody></table></section>`}
function presbyterDashboard(){let s=sumLedgers(Object.values(financeLedgers));return `${pageHead(`${t('hello')}, ${roles.presbitero[lang]} 👋`,lang==='es'?'Resumen general del Circuito Córdoba.':'Córdoba Circuit overview.')} ${stats([['⌂',t('totalChurches'),'12',lang==='es'?'en el circuito':'in circuit'],['♙',t('totalMembers'),'1,246',`<span class="positive">↑ 4.8%</span> ${lang==='es'?'este año':'this year'}`],['✧',t('baptized'),'918','73.6%'],['◈',t('monthlyIncome'),`$${s.income.toLocaleString('es-CO')}`,t('thisMonth')]])}<div class="grid-2"><section class="panel"><div class="panel-head"><div><h2>${t('churchOverview')}</h2><p>${t('dateRange')}</p></div><button class="text-link" data-go="churches">${t('viewAll')} →</button></div>${churchRows()}</section><section class="panel"><div class="panel-head"><div><h2>${t('recentActivity')}</h2><p>${lang==='es'?'Actividad del circuito':'Circuit activity'}</p></div></div>${activityRows()}</section></div>`}
function reportHtml(kind,scope){let title=kind==='finance'||kind==='itaic-finance'?t('financialReportTitle'):t('generalReportTitle'),headers=reportHeader(kind,scope),rows=reportRows(kind,scope),body=rows.map((r,ri)=>`<tr>${r.map((v,ci)=>{let value=(kind==='finance'||kind==='period-finance')&&ci===r.length-1&&typeof v==='number'?`$${v.toLocaleString('es-CO')}`:v;return ri===0?`<th>${reportEsc(value)}</th>`:`<td>${reportEsc(value)}</td>`}).join('')}</tr>`).join('');return `<article class="formal-report"><header class="report-letterhead"><img class="report-mark" style="width:58px;height:58px;object-fit:contain;flex:none" src="${window.AIC_REPORT_LOGO}" alt="Logo de la AIC"><div><b>${reportEsc(headers[0])}</b><span>${reportEsc(headers[1])}</span>${headers[2]?`<span>${reportEsc(headers[2])}</span>`:''}</div></header><h1>${reportEsc(title)}</h1><p class="report-date">${reportEsc(t('reportingPeriod'))}: ${new Date().toLocaleDateString(lang==='es'?'es-CO':'en-US')}</p><table class="formal-table">${body}</table><footer>${reportEsc(t('headerAic'))} · ${reportEsc(t('headerCircuit'))}</footer></article>`}
function treasurerDashboard(){let sum=sumLedgers(Object.values(financeLedgers));return `${pageHead(t('finance'),t('financeSubtitle'))}<div class="summary-band"><div><small>${t('openingBalance')}</small><b>$${sum.opening.toLocaleString('es-CO')}</b></div><div><small>${t('totalIncome')}</small><b>$${sum.income.toLocaleString('es-CO')}</b></div><div><small>${t('totalExpenses')}</small><b>$${sum.expenses.toLocaleString('es-CO')}</b></div><div><small>${t('closingBalance')}</small><b>$${sum.closing.toLocaleString('es-CO')}</b></div></div><section class="panel"><div class="panel-head"><div><h2>${t('incomeBreakdown')} · ${t('expenseBreakdown')}</h2><p>${t('dateRange')}</p></div><button class="primary" data-go="finance">${t('generate')} →</button></div><p>${lang==='es'?'Ingresos y egresos consolidados con rubros unificados.':'Income and expenses consolidated under shared categories.'}</p></section>`}
function treasurerDashboard(){let sum=sumLedgers(Object.values(financeLedgers));return `${pageHead(t('finance'),t('financeSubtitle'))}<div class="summary-band"><div><small>${t('openingBalance')}</small><b>$${sum.opening.toLocaleString('es-CO')}</b></div><div><small>${t('totalIncome')}</small><b>$${sum.income.toLocaleString('es-CO')}</b></div><div><small>${t('totalExpenses')}</small><b>$${sum.expenses.toLocaleString('es-CO')}</b></div><div><small>${t('closingBalance')}</small><b>$${sum.closing.toLocaleString('es-CO')}</b></div></div><section class="panel"><div class="panel-head"><div><h2>${t('incomeBreakdown')} · ${t('expenseBreakdown')}</h2><p>${t('dateRange')}</p></div><button class="primary" data-go="finance">${t('generate')} →</button></div><p>${lang==='es'?'Ingresos y egresos consolidados por los mismos rubros registrados por las iglesias.':'Income and expenses consolidated using the churches’ shared categories.'}</p></section>`}
const priorFlowOpenModal=studentFlowOpenModal;function openModal(type,studentId,courseId){if(type==='openingBalance'){if(role!=='pastor')return;let ledger=ensureLedger(HOME_CHURCH);showModalForm(`<h2>${t('openingBalance')}</h2><p>${HOME_CHURCH} · ${t('dateRange')}</p><div class="field"><label>${t('amount')}</label><input name="amount" type="number" min="0" value="${ledger.opening}" required></div>`,d=>{ledger.opening=Number(d.amount);notify(lang==='es'?'Saldo inicial actualizado.':'Opening balance updated.');renderPage()});return}if(type!=='movement'){priorFlowOpenModal(type,studentId,courseId);return}if(role!=='pastor')return;let content=`<h2>${t('recordMovement')}</h2><div class="field"><label>${t('type')}</label><select name="type" id="movementType"><option value="income">${t('income')}</option><option value="expense">${t('expenses')}</option></select></div><div class="field"><label>${t('category')}</label><select name="category" id="movementCategory"></select></div><div class="field" id="manualDescriptionField"><label>${t('manualDescription')}</label><input name="description" id="movementDescription"><small class="muted">${t('manualDescriptionHint')}</small></div><div class="field"><label>${t('amount')}</label><input name="amount" type="number" min="1" required></div><div class="field"><label>${t('date')}</label><input name="date" type="date" value="${new Date().toISOString().slice(0,10)}" required></div>`;showModalForm(content,d=>{let cat=d.category,description=(d.description||'').trim();if(d.type==='income'&&['Actividades','Otros'].includes(cat)&&!description){notify(t('manualDescriptionHint'));return}ensureLedger(HOME_CHURCH).transactions.push({type:d.type,category:cat,description,amount:Number(d.amount),date:d.date});notify(t('movementAdded'));renderPage()});let typeSelect=$('#movementType'),catSelect=$('#movementCategory'),desc=$('#movementDescription');function updateCategories(){let list=typeSelect.value==='income'?incomeCategories:expenseCategories;catSelect.innerHTML=list.map(c=>`<option value="${reportEsc(c)}">${categoryLabel(c)}</option>`).join('');updateDescription()}function updateDescription(){let required=typeSelect.value==='income'&&['Actividades','Otros'].includes(catSelect.value);desc.required=required;desc.placeholder=required?t('manualDescriptionHint'):'';$('#manualDescriptionField').classList.toggle('hidden',!required)}typeSelect.onchange=updateCategories;catSelect.onchange=updateDescription;updateCategories()}
function financeReportOpen(type){return openReportBuilder(type)}
Object.assign(I.es,{category:'Concepto',amount:'Valor',tithes:'Diezmos',offerings:'Ofrendas',firstFruits:'Primicias',activities:'Actividades',otherIncome:'Otros',titheOfTithes:'Diezmo de diezmos',titheOfOfferings:'Diezmo de ofrendas',utilities:'Servicios públicos',pastorPay:'Pago pastor',renovation:'Remodelación',cleaningSupplies:'Implementos de limpieza',furniture:'Muebles',equipmentPurchase:'Compra de equipos',equipmentMaintenance:'Mantenimiento de equipos',openingBalance:'Saldo inicial',incomeBreakdown:'Ingresos desglosados',expenseBreakdown:'Egresos desglosados',totalIncome:'Total ingresos',totalExpenses:'Total egresos',closingBalance:'Saldo final',recordMovement:'Registrar ingreso o egreso',manualDescription:'Descripción del movimiento',manualDescriptionHint:'Obligatoria para Actividades y Otros'});Object.assign(I.en,{category:'Category',amount:'Amount',tithes:'Tithes',offerings:'Offerings',firstFruits:'First fruits',activities:'Activities',otherIncome:'Other',titheOfTithes:'Tithe of tithes',titheOfOfferings:'Tithe of offerings',utilities:'Utilities',pastorPay:'Pastor payment',renovation:'Renovation',cleaningSupplies:'Cleaning supplies',furniture:'Furniture',equipmentPurchase:'Equipment purchase',equipmentMaintenance:'Equipment maintenance',openingBalance:'Opening balance',incomeBreakdown:'Income breakdown',expenseBreakdown:'Expense breakdown',totalIncome:'Total income',totalExpenses:'Total expenses',closingBalance:'Closing balance',recordMovement:'Record income or expense',manualDescription:'Transaction description',manualDescriptionHint:'Required for Activities and Other'});
I.es.type='Tipo';I.en.type='Type';
document.addEventListener('click',e=>{let report=e.target.closest('[data-do="report"]');if(report){e.preventDefault();e.stopImmediatePropagation();openReportBuilder(page==='finance'?'finance':page==='secretary'?'secretary':'finance')}},true);
function renderPage(){if(page==='itaic'&&role==='pastor'){$('#breadcrumb').textContent=t('itaic');$('#content').innerHTML=pastorItaicPage();bindPage();return}if(page==='itaic'&&['itaic','presbitero'].includes(role)){$('#breadcrumb').textContent=t('itaic');$('#content').innerHTML=itaicAdminPage();bindPage();return}if(page==='itaicFinance'&&['itaic','presbitero','maestro','pastor'].includes(role)){$('#breadcrumb').textContent=t('navMoney');$('#content').innerHTML=itaicFinancePage();bindPage();return}if(page==='itaicGrades'&&['itaic','presbitero','maestro','pastor'].includes(role)){$('#breadcrumb').textContent=t('navGrades');$('#content').innerHTML=itaicGradesPage();bindPage();return}previousRenderPage()}
document.addEventListener('click',e=>{let report=e.target.closest('[data-report]');if(report){e.preventDefault();e.stopImmediatePropagation();openReportBuilder(report.dataset.report,report.dataset.reportCampus||null);return}let pay=e.target.closest('[data-payment-student]');if(pay){e.preventDefault();e.stopImmediatePropagation();openModal('payment',pay.dataset.paymentStudent,pay.dataset.paymentCourse);return}let ok=e.target.closest('[data-enrollment-approve]');if(ok){e.preventDefault();e.stopImmediatePropagation();approveItaicEnrollment(ok.dataset.enrollmentApprove,true);return}let no=e.target.closest('[data-enrollment-reject]');if(no){e.preventDefault();e.stopImmediatePropagation();approveItaicEnrollment(no.dataset.enrollmentReject,false);return}},true);
function coursePage(){let readAll=['itaic','presbitero'].includes(role),course=(readAll?sections():teacherCourseList()).find(c=>c.id===selectedCourseId);if(!course){selectedCourseId=null;return readAll?itaicAdminPage():teacherHome()}let assessments=courseAssessments[course.id]||[],weight=assessments.reduce((n,a)=>n+a.weight,0),students=courseStudents(course),editable=!readAll&&teacherCourseList().some(c=>c.id===course.id),returnButton=readAll?`<button class="secondary" data-back-itaic>← ${t('itaic')}</button>`:`<button class="secondary" data-back-courses>← ${t('myCourses')}</button>`,reportButtons=role==='itaic'?`<button class="secondary" data-it9="goGrades|${course.id}">${L('Notas','Grades')} →</button><button class="secondary" data-it9="goMoney|${course.id}">${L('Financiero','Financial')} →</button>`:'';return `${pageHead(`${course.subjectName||''} · ${t(course.year)} · ${course.campus}`,`${t('teacherWelcome')} · ${course.teacher}`,`${returnButton}${reportButtons}${editable?`<button class="primary" data-modal="assessment" ${weight>=100?'disabled':''}>＋ ${t('addAssessment')}</button>`:''}`)}<div class="summary-band"><div><small>${t('students')}</small><b>${students.length}</b></div><div><small>${t('weightGraded')}</small><b>${weight}%</b></div><div><small>${t('remainingWeight')}</small><b>${100-weight}%</b></div></div><section class="panel"><div class="panel-head"><div><h2>${t('gradebook')}</h2><p>${t('weightedNote')}</p></div>${editable?`<button class="secondary" data-save-grades>${t('saveGrades')}</button>`:''}</div><div class="table-card"><table class="data-table grade-table"><thead><tr><th>${t('student')}</th>${assessments.map(a=>`<th>${a.name}<small class="weight-label">${a.weight}%</small></th>`).join('')}<th>${t('weightedTotal')}</th><th>${t('completedWeight')}</th><th>${t('paymentsReceived')}</th><th>${t('owed')}</th><th></th></tr></thead><tbody>${students.map(m=>{let got=assessments.reduce((n,a)=>n+(a.grades[m.id]!==undefined?a.weight:0),0),total=weightedTotal(course,m.id),p=paymentFor(m.id);return `<tr><td><strong>${m.name}</strong><small class="student-meta">${m.id}</small></td>${assessments.map((a,i)=>`<td>${editable?`<input aria-label="${a.name} · ${m.name}" class="grade-input" data-grade-course="${course.id}" data-grade-assessment="${i}" data-grade-student="${m.id}" type="number" min="0" max="5" step="0.1" value="${a.grades[m.id]??''}" placeholder="—">`:a.grades[m.id]??'—'}</td>`).join('')}<td><strong class="weighted-result">${total.toFixed(2)} / 5.00</strong></td><td><span class="status ${got<100?'pending':''}">${got}%</span></td><td>$${p.paid.toLocaleString('es-CO')}</td><td>$${(p.due-p.paid).toLocaleString('es-CO')}</td><td>${editable?`<button class="secondary" data-payment-student="${m.id}" data-payment-course="${course.id}">${t('recordPayment')}</button>`:''}<button class="secondary" data-it="studentReport|${m.id}">${L('Informe','Report')}</button></td></tr>`}).join('')}</tbody></table></div></section>`}
document.addEventListener('click',e=>{let back=e.target.closest('[data-back-itaic]');if(back){e.preventDefault();e.stopImmediatePropagation();page='itaic';renderPage()}},true);
document.addEventListener('click',e=>{let action=e.target.closest('[data-do="report"]');if(action){e.preventDefault();e.stopImmediatePropagation();openReportBuilder(page==='finance'?'finance':page==='churches'?'churches':'secretary');return}let exportButton=e.target.closest('[data-export]');if(exportButton){e.preventDefault();e.stopImmediatePropagation();let kind=exportButton.dataset.export==='finance'?'finance':exportButton.dataset.export==='churches'?'churches':exportButton.dataset.export==='students'?'itaic-secretary':'secretary';openReportBuilder(kind)}},true);
function reportHtml(kind,scope){let title=reportTitleFor(kind,scope,kind.endsWith('finance')||kind==='finance'?t('financialReportTitle'):t('generalReportTitle')),headers=reportHeader(kind,scope),rows=reportRows(kind,scope),body=rows.map((r,i)=>`<tr>${r.map(v=>i===0?`<th>${reportEsc(v)}</th>`:`<td>${reportEsc(v)}</td>`).join('')}</tr>`).join('');return `<article class="formal-report"><header class="report-letterhead"><img class="report-mark" style="width:58px;height:58px;object-fit:contain;flex:none" src="${window.AIC_REPORT_LOGO}" alt="Logo de la AIC"><div><b>${reportEsc(headers[0])}</b><span>${reportEsc(headers[1])}</span>${headers[2]?`<span>${reportEsc(headers[2])}</span>`:''}</div></header><h1>${reportEsc(title)}</h1><p class="report-date">${reportEsc(t('reportingPeriod'))}: ${new Date().toLocaleDateString(lang==='es'?'es-CO':'en-US')}</p><table class="formal-table">${body}</table><footer>${reportEsc(t('headerAic'))} · ${reportEsc(t('headerCircuit'))}</footer></article>`}
function pastorDashboard(){let local=members.filter(m=>m.church===HOME_CHURCH),baptized=local.filter(m=>m.baptized).length,unbaptized=local.length-baptized;return `${pageHead(lang==='es'?'Resumen de mi iglesia':'My church overview',HOME_CHURCH+' · '+homeRow()[1])} ${stats([['♙',t('totalMembers'),local.length,t('membersSubtitle')],['✧',t('baptized'),baptized,lang==='es'?'Miembros bautizados':'Baptized members'],['○',t('no'),unbaptized,lang==='es'?'Miembros pendientes de bautismo':'Not baptized'],['◈',t('balance'),money(ledgerTotals(ensureLedger(HOME_CHURCH)).closing),periodLabelOf(HOME_CHURCH)]])}<div class="grid-2"><section class="panel"><div class="panel-head"><div><h2>${lang==='es'?'Composición de la iglesia':'Church composition'}</h2><p>${HOME_CHURCH}</p></div></div><div class="summary-band">${assocList().map(a=>`<div><small>${a[0]}</small><b>${local.filter(m=>m.assoc===a[0]).length}</b></div>`).join('')}</div><div class="church-row"><div class="church-emblem">⌂</div><div><b>${HOME_CHURCH}</b><small>${homeRow()[1]}</small></div><div class="row-end"><small>${t('pastorLabel')}</small><b>${pastorName()}</b></div></div></section><section class="panel"><div class="panel-head"><div><h2>${lang==='es'?'Actividad de mi iglesia':'My church activity'}</h2><p>${lang==='es'?'Movimientos recientes locales':'Recent local activity'}</p></div></div><div class="activity"><div class="activity-row"><div class="activity-dot">♙</div><div><b>${lang==='es'?'Miembros registrados':'Members registered'}</b><small>${local.length} ${t('membersLabel')}</small></div><time>${t('thisMonth')}</time></div><div class="activity-row"><div class="activity-dot">◈</div><div><b>${lang==='es'?'Saldo del periodo':'Current period balance'}</b><small>${money(ledgerTotals(ensureLedger(HOME_CHURCH)).closing)}</small></div><time>${t('finance')}</time></div></div></section></div>`}
function teacherDashboard(){let courses=teacherFilteredList(),students=[...new Set(courses.flatMap(c=>c.students))],records=[];for(let c of courses){let assessments=courseAssessments[c.id]||[];for(let id of c.students){let m=members.find(x=>x.id===id),p=paymentFor(id);if(!m)continue;if(assessments.length)for(let a of assessments)records.push([`${t(c.year)} · ${m.name}`,`${a.name} (${a.weight}%)`,a.grades[id]??'—',a.grades[id]!==undefined?(Number(a.grades[id])*a.weight/100).toFixed(2):'—',`$${p.paid.toLocaleString('es-CO')}`,`$${(p.due-p.paid).toLocaleString('es-CO')}`]);else records.push([`${t(c.year)} · ${m.name}`,t('notAvailable'),'—','—',`$${p.paid.toLocaleString('es-CO')}`,`$${(p.due-p.paid).toLocaleString('es-CO')}`])}}let nAssess=courses.reduce((n,c)=>n+(courseAssessments[c.id]||[]).length,0);return `${pageHead(lang==='es'?'Panel de maestro':'Teacher dashboard',t('teacherWelcome'))}${homeFilterBar()}${stats([['▣',t('myCourses'),courses.length,lang==='es'?'Cursos asignados':'Assigned courses'],['♙',t('students'),students.length,lang==='es'?'Estudiantes de mis grupos':'Students in my groups'],['✎',t('grades'),nAssess,lang==='es'?'Evaluaciones en mis cursos':'Assessments in my courses']])}<section class="panel"><div class="panel-head"><div><h2>${t('myCourses')}</h2><p>${lang==='es'?'Solo aparecen los cursos y estudiantes asignados a tu usuario.':'Only your assigned courses and students are shown.'}</p></div></div>${courses.map(c=>teacherSummary(c)).join('')||`<div class="empty">${t('noAssignedCourses')}</div>`}</section><section class="panel"><div class="panel-head"><div><h2>${lang==='es'?'Notas y abonos de mis estudiantes':'My students’ grades and payments'}</h2><p>${lang==='es'?'Detalle por curso, estudiante y evaluación':'Details by course, student, and assessment'}</p></div></div><div class="table-card"><table class="data-table"><thead><tr><th>${t('student')} · ${t('courseYear')}</th><th>${t('assessmentName')}</th><th>${t('grades')}</th><th>${t('weightedTotal')}</th><th>${t('paid')}</th><th>${t('owed')}</th></tr></thead><tbody>${records.map(r=>`<tr>${r.map((v,i)=>`<td>${i===0||i===2?`<strong>${reportEsc(v)}</strong>`:reportEsc(v)}</td>`).join('')}</tr>`).join('')||`<tr><td colspan="6" class="empty">${t('noAssignedCourses')}</td></tr>`}</tbody></table></div></section>`}
function secretaryDashboard(){return `${pageHead(t('secretary'),t('secretarySubtitle'))}${stats(memberStats(circuitMembers()))}<section class="panel"><div class="panel-head"><div><h2>${t('churchOverview')}</h2><p>${lang==='es'?'Distribución de membresía por iglesia':'Membership by church'}</p></div><button class="primary" data-go="secretary">${t('generate')} →</button></div>${churchRows()}</section>`}
function treasurerDashboard(){return `${pageHead(t('finance'),t('financeSubtitle'))}<div class="summary-band"><div><small>${t('income')}</small><b>$18.640.000</b></div><div><small>${t('expenses')}</small><b>$9.520.000</b></div><div><small>${t('balance')}</small><b>$9.120.000</b></div></div><section class="panel"><div class="panel-head"><div><h2>${lang==='es'?'Resumen financiero por iglesia':'Finance by church'}</h2><p>${t('dateRange')}</p></div><button class="primary" data-go="finance">${t('generate')} →</button></div><div class="table-card"><table class="data-table"><thead><tr><th>${t('churchLabel')}</th><th>${t('income')}</th><th>${t('expenses')}</th><th>${t('final')}</th></tr></thead><tbody>${churches.map((c,i)=>`<tr><td><strong>${c[0]}</strong></td><td>$${(2450000-i*260000).toLocaleString('es-CO')}</td><td>$${(1130000-i*110000).toLocaleString('es-CO')}</td><td><strong>$${(3120000+i*230000).toLocaleString('es-CO')}</strong></td></tr>`).join('')}</tbody></table></div></section>`}
function presbyterDashboard(){return `${pageHead(`${t('hello')}, ${roles.presbitero[lang]} 👋`,lang==='es'?'Resumen general del Circuito Córdoba.':'Córdoba Circuit overview.')} ${stats([['⌂',t('totalChurches'),'12',lang==='es'?'en el circuito':'in circuit'],['♙',t('totalMembers'),'1,246',`<span class="positive">↑ 4.8%</span> ${lang==='es'?'este año':'this year'}`],['✧',t('baptized'),'918','73.6%'],['◈',t('monthlyIncome'),'$18.640.000',t('thisMonth')]])}<div class="grid-2"><section class="panel"><div class="panel-head"><div><h2>${t('churchOverview')}</h2><p>${t('dateRange')}</p></div><button class="text-link" data-go="churches">${t('viewAll')} →</button></div>${churchRows()}</section><section class="panel"><div class="panel-head"><div><h2>${t('recentActivity')}</h2><p>${lang==='es'?'Actividad del circuito':'Circuit activity'}</p></div></div>${activityRows()}</section></div>`}
function dashboard(){if(role==='pastor')return pastorDashboard();if(role==='maestro')return teacherDashboard();if(role==='tesorero')return treasurerDashboard();if(role==='secretario')return secretaryDashboard();if(role==='presbitero')return presbyterDashboard();return `${pageHead(t('itaicAdmin'),t('itaicSubtitle'))}<section class="panel"><div class="toolbar"><button class="primary" data-go="itaic">${t('itaic')} →</button></div></section>`}
function showModalForm(content,onSave){$('#modalRoot').innerHTML=`<div class="modal-backdrop"><form class="modal" id="modalForm">${content}<div class="modal-actions"><button type="button" class="secondary" id="cancelModal">${t('cancel')}</button><button class="primary">${t('save')}</button></div></form></div>`;$('#cancelModal').onclick=()=>$('#modalRoot').innerHTML='';$('#modalForm').onsubmit=e=>{e.preventDefault();onSave(Object.fromEntries(new FormData(e.target)));$('#modalRoot').innerHTML=''}}
function itaicFinancePage(){let totalDue=itaicPayments.reduce((a,p)=>a+p.due,0),collected=itaicPayments.reduce((a,p)=>a+p.paid,0),paid=itaicPayments.filter(p=>p.paid>=p.due).length,owing=itaicPayments.length-paid;return `${pageHead(t('itaicFinance'),t('itaicFinanceReport'),`<button class="secondary" data-report="itaic-finance">${t('generate')} →</button>`)}${stats([['◈',t('totalCollected'),`$${collected.toLocaleString('es-CO')}`,t('paid')],['◌',t('outstanding'),`$${(totalDue-collected).toLocaleString('es-CO')}`,t('owed')],['✓',t('paidAccounts'),paid,t('paymentFullyPaid')],['!',t('owingAccounts'),owing,t('paymentPartial')]])}<section class="table-card"><div class="table-tools"><b>${t('verifyPayments')}</b></div><table class="data-table"><thead><tr><th>${t('student')}</th><th>${t('tuition')}</th><th>${t('paid')}</th><th>${t('owed')}</th><th>${t('paymentStatus')}</th><th></th></tr></thead><tbody>${itaicPayments.map(p=>{let m=members.find(x=>x.id===p.id),due=p.due-p.paid;return `<tr><td><strong>${m?.name||p.id}</strong></td><td>$${p.due.toLocaleString('es-CO')}</td><td>$${p.paid.toLocaleString('es-CO')}</td><td>$${due.toLocaleString('es-CO')}</td><td><span class="status ${due?'pending':''}">${due?t('paymentPartial'):t('paymentFullyPaid')}</span></td><td>${role==='itaic'&&due>0?`<button class="secondary" data-payment-student="${p.id}">${t('markPayment')}</button>`:''}</td></tr>`}).join('')}</tbody></table></section>`}
Object.assign(I.es,{courseGroups:'Cursos y grupos',courseGroupsHint:'Consulta los estudiantes, maestros y calificaciones por grupo.',teacherAssigned:'Maestro asignado al curso.',itaicSubtitle:'Instituto Teológico de la AIC.'});Object.assign(I.en,{courseGroups:'Courses and groups',courseGroupsHint:'Review students, teachers, and grades by group.',teacherAssigned:'Teacher assigned to course.',itaicSubtitle:'AIC Theological Institute.'});
function reportHtml(kind,scope){let title=reportTitleFor(kind,scope,kind.endsWith('finance')||kind==='finance'?t('financialReportTitle'):t('generalReportTitle')),headers=reportHeader(kind,scope),rows=reportRows(kind,scope),body=rows.map((r,i)=>`<tr>${r.map((v,ci)=>{let value=(kind==='finance'||kind==='period-finance')&&ci===r.length-1&&typeof v==='number'?`$${v.toLocaleString('es-CO')}`:v;return i===0?`<th>${reportEsc(value)}</th>`:`<td>${reportEsc(value)}</td>`}).join('')}</tr>`).join('');return `<article class="formal-report"><header class="report-letterhead"><img class="report-mark" style="width:58px;height:58px;object-fit:contain;flex:none" src="${window.AIC_REPORT_LOGO}" alt="Logo de la AIC"><div><b>${reportEsc(headers[0])}</b><span>${reportEsc(headers[1])}</span>${headers[2]?`<span>${reportEsc(headers[2])}</span>`:''}</div></header><h1>${reportEsc(title)}</h1><p class="report-date">${reportEsc(t('reportingPeriod'))}: ${new Date().toLocaleDateString(lang==='es'?'es-CO':'en-US')}</p><table class="formal-table">${body}</table><footer>${reportEsc(t('headerAic'))} · ${reportEsc(t('headerCircuit'))}</footer></article>`}
function treasurerDashboard(){let s=sumLedgers(Object.values(financeLedgers));return `${pageHead(t('finance'),t('financeSubtitle'))}<div class="summary-band"><div><small>${t('openingBalance')}</small><b>$${s.opening.toLocaleString('es-CO')}</b></div><div><small>${t('totalIncome')}</small><b>$${s.income.toLocaleString('es-CO')}</b></div><div><small>${t('totalExpenses')}</small><b>$${s.expenses.toLocaleString('es-CO')}</b></div><div><small>${t('closingBalance')}</small><b>$${s.closing.toLocaleString('es-CO')}</b></div></div><section class="panel"><div class="panel-head"><div><h2>${t('incomeBreakdown')} · ${t('expenseBreakdown')}</h2><p>${t('dateRange')}</p></div><button class="primary" data-go="finance">${t('generate')} →</button></div><p>${lang==='es'?'Ingresos y egresos consolidados por rubro.':'Income and expenses consolidated by category.'}</p></section>`}
function presbyterDashboard(){let s=sumLedgers(Object.values(financeLedgers));return `${pageHead(`${t('hello')}, ${roles.presbitero[lang]} 👋`,lang==='es'?'Resumen general del Circuito Córdoba.':'Córdoba Circuit overview.')} ${stats([['⌂',t('totalChurches'),churches.length,lang==='es'?'en el circuito':'in circuit'],['♙',t('totalMembers'),circuitMembers().length,t('registered')],['✧',t('baptized'),circuitMembers().filter(m=>m.baptized).length,''],['◈',t('monthlyIncome'),`$${s.income.toLocaleString('es-CO')}`,t('thisMonth')]])}<div class="grid-2"><section class="panel"><div class="panel-head"><div><h2>${t('churchOverview')}</h2><p>${t('dateRange')}</p></div><button class="text-link" data-go="churches">${t('viewAll')} →</button></div>${churchRows()}</section><section class="panel"><div class="panel-head"><div><h2>${t('recentActivity')}</h2><p>${lang==='es'?'Actividad del circuito':'Circuit activity'}</p></div></div>${activityRows()}</section></div>`}
const originalReportRowsForFinance=reportRowsPrevious;
function reportRows(kind,scope){if(kind==='finance'&&role!=='pastor'){ let ledgers=Object.values(financeLedgers),summary=sumLedgers(ledgers),rows=[[t('category'),t('amount')],[t('openingBalance'),summary.opening],[t('incomeBreakdown'),'']];for(const cat of incomeCategories){let amount=ledgers.flatMap(l=>l.transactions).filter(x=>x.type==='income'&&x.category===cat).reduce((n,x)=>n+Number(x.amount),0);rows.push([categoryLabel(cat),amount])}rows.push([t('totalIncome'),summary.income],[t('expenseBreakdown'),'']);for(const cat of expenseCategories){let amount=ledgers.flatMap(l=>l.transactions).filter(x=>x.type==='expense'&&x.category===cat).reduce((n,x)=>n+Number(x.amount),0);rows.push([categoryLabel(cat),amount])}rows.push([t('totalExpenses'),summary.expenses],[t('closingBalance'),summary.closing]);return rows}return originalReportRowsForFinance(kind,scope)}

/* ===== Botón "atrás" del celular =====
   Android le pregunta a la app (window.aicBack) y la app decide: cierra la ventana o el menú abierto,
   retrocede una pantalla, o en el inicio pide cerrar sesión. Si devuelve false (pantalla de inicio de
   sesión), Android cierra la aplicación. No depende del historial del WebView. */
(function(){
  var stack=[],restoring=false;
  var appEl=document.getElementById('app'),modalRoot=document.getElementById('modalRoot'),sideEl=document.getElementById('sidebar');
  function inApp(){return !appEl.classList.contains('hidden')}
  function track(){
    if(restoring||!inApp())return;
    var key=page+'|'+(selectedCourseId||'')+'|'+assocFilter;
    if(page==='dashboard'){stack=[{page:page,sel:null,assoc:'',key:key}]}
    else if(stack.length>1&&stack[stack.length-2].key===key){stack.pop()}
    else if(!stack.length||stack[stack.length-1].key!==key){
      stack.push({page:page,sel:selectedCourseId||null,assoc:assocFilter,key:key});
      if(stack.length>40)stack.shift();
    }
  }
  var baseRenderPage=renderPage;
  renderPage=function(){var r=baseRenderPage.apply(this,arguments);track();return r};
  window.aicBack=function(){
    if(!inApp())return false;
    var sl=document.querySelector('.smart-list.open');if(sl){sl.classList.remove('open');return true}
    if(modalRoot.firstElementChild){modalRoot.innerHTML='';return true}
    if(sideEl.classList.contains('open')){sideEl.classList.remove('open');return true}
    if(stack.length>1){
      stack.pop();
      var prev=stack[stack.length-1];
      restoring=true;
      try{page=prev.page;selectedCourseId=prev.sel;assocFilter=prev.assoc||'';renderNav();renderPage()}finally{restoring=false}
      return true;
    }
    confirmModal('<h2>'+L('Cerrar sesión','Sign out')+'</h2><p>'+L('¿Deseas cerrar sesión y volver a la pantalla de inicio?','Do you want to sign out and return to the start screen?')+'</p>',L('Cerrar sesión','Sign out'),function(){document.getElementById('logout').click()});
    return true;
  };
  var lo=document.getElementById('logout');
  if(lo)lo.addEventListener('click',function(){sideEl.classList.remove('open');stack=[]});
})();

/* ===================== ITAIC: materias por año, maestros por materia, informes con filtros ===================== */
function L(es,en){return lang==='es'?es:en}
let itaicSubjects=['year1','year2','year3'].map(y=>({id:'sub-'+y+'-general',year:y,name:'General'}));
let subjectTeachers=[];
let itaicSettings={passMin:3};
(function migrate(){
  let store={};
  itaicCourses.forEach(c=>{
    let sid='sub-'+c.year+'-general',key=sid+'|'+c.campus;
    if(courseAssessments[c.id]){store[key]=courseAssessments[c.id]}
    if(c.teacher)subjectTeachers.push({subjectId:sid,campus:c.campus,teacher:c.teacher});
  });
  // las listas de evaluaciones se crean solas al consultarlas por primera vez
  courseAssessments=new Proxy(store,{get(o,k){if(typeof k==='string'&&k.indexOf('|')>0&&!(k in o))o[k]=[];return o[k]}});
})();
function syncTA(){teacherAssignments=subjectTeachers.map(a=>({teacher:a.teacher,course:a.subjectId+'|'+a.campus}))}
syncTA();
function sections(){
  let out=[];
  itaicSubjects.forEach(sub=>itaicCampuses.forEach(campus=>{
    let course=itaicCourses.find(c=>c.year===sub.year&&c.campus===campus),tr=subjectTeachers.find(a=>a.subjectId===sub.id&&a.campus===campus);
    out.push({id:sub.id+'|'+campus,subjectId:sub.id,subjectName:sub.name,year:sub.year,campus,teacher:tr?tr.teacher:'',students:course?course.students:[]});
  }));
  return out;
}
const itaicReadAll=()=>['itaic','presbitero'].includes(role);
const visibleSections=()=>itaicReadAll()?sections():teacherCourseList();
const subjectLabel=sub=>`${sub.name} · ${t(sub.year)}`;
const studentName=id=>(members.find(m=>m.id===id)||{}).name||id;
const passed=g=>g>=itaicSettings.passMin;
const resultLabel=g=>passed(g)?L('Aprobó','Passed'):L('Reprobó','Failed');
const money=n=>'$'+Number(n).toLocaleString('es-CO');

/* ---------- Informes (académico y financiero) con filtros ---------- */
function scopeParse(scope){
  if(!scope||scope==='General')return {mode:'general',value:''};
  let i=scope.indexOf('|');
  return i<0?{mode:'campus',value:scope}:{mode:scope.slice(0,i),value:scope.slice(i+1)};
}
function scopeLabel(scope){
  let f=scopeParse(scope);
  if(f.mode==='campus')return L('Sede: ','Campus: ')+f.value;
  if(f.mode==='subject'){let sub=itaicSubjects.find(x=>x.id===f.value);return L('Materia: ','Subject: ')+(sub?subjectLabel(sub):f.value)}
  if(f.mode==='student')return L('Alumno: ','Student: ')+studentName(f.value)+' ('+f.value+')';
  return L('General','General');
}
function filteredSections(f){
  let list=visibleSections();
  if(f.mode==='campus')list=list.filter(x=>x.campus===f.value);
  if(f.mode==='subject')list=list.filter(x=>x.subjectId===f.value);
  return list;
}
function academicRows(f){
  let secs=filteredSections(f),rows;
  if(f.mode==='student'){
    rows=[[L('Materia','Subject'),L('Sede','Campus'),L('Evaluación','Assessment'),L('Peso','Weight'),L('Nota','Grade')]];
    secs.filter(x=>x.students.includes(f.value)).forEach(x=>{
      (courseAssessments[x.id]||[]).forEach(a=>rows.push([`${x.subjectName} (${t(x.year)})`,x.campus,a.name,a.weight+'%',a.grades[f.value]!==undefined?Number(a.grades[f.value]).toFixed(1):'—']));
      let fin=weightedTotal(x,f.value);
      rows.push([`${x.subjectName} (${t(x.year)})`,x.campus,L('NOTA FINAL','FINAL GRADE'),'',`${fin.toFixed(2)} · ${resultLabel(fin)}`]);
    });
  }else{
    rows=[[L('Alumno','Student'),L('Documento','ID'),L('Año','Year'),L('Materia','Subject'),L('Sede','Campus'),L('Nota final','Final grade'),L('Resultado','Result')]];
    secs.slice().sort((a,b)=>a.campus.localeCompare(b.campus)||a.year.localeCompare(b.year)||a.subjectName.localeCompare(b.subjectName)).forEach(x=>{
      x.students.slice().sort((a,b)=>studentName(a).localeCompare(studentName(b))).forEach(id=>{let g=weightedTotal(x,id);rows.push([studentName(id),id,t(x.year),x.subjectName,x.campus,g.toFixed(2),resultLabel(g)])});
    });
  }
  if(rows.length===1)rows.push([L('Sin registros para este filtro','No records for this filter')]);
  return rows;
}
function financeRows(f){
  let ids;
  if(f.mode==='student')ids=[f.value];
  else if(f.mode==='subject')ids=[...new Set(filteredSections(f).flatMap(x=>x.students))];
  else if(itaicReadAll())ids=[...new Set(itaicCourses.filter(c=>f.mode!=='campus'||c.campus===f.value).flatMap(c=>c.students))];
  else ids=[...new Set(filteredSections(f).flatMap(x=>x.students))];
  let pays=ids.map(paymentFor),due=pays.reduce((a,p)=>a+p.due,0),paid=pays.reduce((a,p)=>a+p.paid,0);
  if(f.mode==='student'){
    let p=pays[0]||{due:0,paid:0};
    return [[L('Concepto','Item'),L('Valor','Value')],[L('Alumno','Student'),studentName(f.value)],[L('Documento','ID'),f.value],[L('Valor anual (matrícula)','Annual tuition'),money(p.due)],[L('Total abonado','Total paid'),money(p.paid)],[L('Saldo pendiente','Outstanding'),money(p.due-p.paid)],[L('Estado','Status'),p.paid>=p.due?t('paymentFullyPaid'):t('paymentPartial')]];
  }
  let rows=[['Indicador','Resultado'],[t('studentCount'),ids.length],[L('Valor anual (matrícula)','Annual tuition'),money(due)],[t('totalCollected'),money(paid)],[t('outstanding'),money(due-paid)],[t('paidAccounts'),pays.filter(p=>p.paid>=p.due).length],[t('owingAccounts'),pays.filter(p=>p.paid<p.due).length]];
  if(f.mode==='subject')rows.push([L('Nota','Note'),L('El pago es anual por alumno, no por materia','Payment is annual per student, not per subject')]);
  rows.push([L('Detalle por alumno','Detail by student'),'']);
  ids.forEach(id=>{let p=paymentFor(id);rows.push([studentName(id),`${t('paid')}: ${money(p.paid)} · ${t('owed')}: ${money(p.due-p.paid)} · ${p.paid>=p.due?t('paymentFullyPaid'):t('paymentPartial')}`])});
  return rows;
}
itaicReportRows=function(kind,scope){let f=scopeParse(scope);return kind==='itaic-finance'?financeRows(f):academicRows(f)};
let baseReportHeader=reportHeader;
reportHeader=function(kind,scope){
  if(!kind.startsWith('itaic'))return baseReportHeader(kind,scope);
  return [t('headerAic'),t('headerCircuit'),'ITAIC · '+scopeLabel(scope)];
};

/* ---------- Ventana de informes con filtros ---------- */
function itaicFilterOptions(mode){
  let secs=visibleSections();
  if(mode==='campus')return itaicCampuses.map(c=>[c,c]);
  if(mode==='subject')return itaicSubjects.filter(sub=>secs.some(x=>x.subjectId===sub.id)).map(sub=>[sub.id,subjectLabel(sub)]);
  if(mode==='student'){
    let ids=[...new Set(secs.flatMap(x=>x.students))].sort((a,b)=>studentName(a).localeCompare(studentName(b)));
    return ids.map(id=>[id,`${studentName(id)} · ${id}`]);
  }
  return [];
}
function itaicOpenReport(kind,preset){
  let admin=itaicReadAll(),st={kind:kind,mode:(preset&&preset.mode)||'general',value:(preset&&preset.value)||''};
  let modes=admin?[['general',L('General (todas las sedes)','General (all campuses)')],['campus',L('Por sede','By campus')],['subject',L('Por materia','By subject')],['student',L('Por alumno','By student')]]:[['general',L('Mis materias (general)','My subjects (general)')],['student',L('Por alumno (desglose)','By student (breakdown)')]];
  let scope=()=>st.mode==='general'?'General':st.mode+'|'+st.value;
  $('#modalRoot').innerHTML=`<div class="modal-backdrop"><section class="modal report-modal"><div class="panel-head"><div><h2>${L('Informe ITAIC','ITAIC report')}</h2><p>${t('reportActions')}</p></div><button class="inline-actions" id="closeReport">×</button></div>
  <div class="modal-grid"><div class="field"><label>${L('Tipo de informe','Report type')}</label><select id="irKind"><option value="itaic-secretary">${L('Académico (notas)','Academic (grades)')}</option><option value="itaic-finance">${L('Financiero','Financial')}</option></select></div>
  <div class="field"><label>${L('Alcance','Scope')}</label><select id="irMode">${modes.map(m=>`<option value="${m[0]}">${m[1]}</option>`).join('')}</select></div></div>
  <div class="field" id="irValWrap"><label id="irValLbl"></label><select id="irVal"></select></div>
  <div id="reportPreview"></div>
  <div class="modal-actions report-actions"><button class="secondary" data-report-format="excel">${t('exportExcel')}</button><button class="secondary" data-report-format="word">${t('exportWord')}</button><button class="primary" data-report-format="pdf">${t('exportPdf')}</button></div></section></div>`;
  function refresh(){
    let opts=itaicFilterOptions(st.mode),wrap=$('#irValWrap');
    wrap.style.display=st.mode==='general'?'none':'';
    $('#irValLbl').textContent=({campus:L('Sede','Campus'),subject:L('Materia','Subject'),student:L('Alumno','Student')})[st.mode]||'';
    if(st.mode!=='general'&&!opts.some(o=>o[0]===st.value))st.value=opts.length?opts[0][0]:'';
    $('#irVal').innerHTML=opts.map(o=>`<option value="${reportEsc(o[0])}" ${o[0]===st.value?'selected':''}>${reportEsc(o[1])}</option>`).join('');
    $('#irKind').value=st.kind;$('#irMode').value=st.mode;
    $('#reportPreview').innerHTML=reportHtml(st.kind,scope());
  }
  $('#closeReport').onclick=()=>$('#modalRoot').innerHTML='';
  $('#irKind').onchange=e=>{st.kind=e.target.value;refresh()};
  $('#irMode').onchange=e=>{st.mode=e.target.value;st.value='';refresh()};
  $('#irVal').onchange=e=>{st.value=e.target.value;refresh()};
  $$('[data-report-format]').forEach(b=>b.onclick=()=>exportFormalReport(st.kind,scope(),b.dataset.reportFormat));
  refresh();
}
let baseOpenReportBuilder=openReportBuilder;
openReportBuilder=function(kind,onlyCampus){
  if(!String(kind).startsWith('itaic'))return baseOpenReportBuilder.apply(this,arguments);
  itaicOpenReport(kind,onlyCampus&&itaicReadAll()?{mode:'campus',value:onlyCampus}:null);
};

/* ---------- Panel ITAIC: materias, maestros por materia y valores de referencia ---------- */
itaicAdminPage=function(){
  let can=role==='itaic',secs=sections(),active=secs.filter(x=>x.teacher||x.students.length);
  let head='';
  let stat=[['▣',t('students'),[...new Set(itaicCourses.flatMap(c=>c.students))].length,t('registered')],['⌂',t('campuses'),itaicCampuses.length,L('sedes activas','active campuses')],['♙',L('Maestros','Teachers'),subjectTeachers.length,L('asignaciones activas','active assignments')],['◈',t('totalCollected'),money(itaicPayments.reduce((n,p)=>n+p.paid,0)),t('itaicFinance')]];
  let years=['year1','year2','year3'].map(y=>`<div class="subject-year"><div class="panel-head"><div><div class="eyebrow-line">${t(y).toUpperCase()}</div></div>${can?`<button class="secondary" data-it="newSubject|${y}">＋ ${L('Agregar materia','Add subject')}</button>`:''}</div>${itaicSubjects.filter(x=>x.year===y).map(sub=>`<div class="church-row"><div class="church-emblem">✎</div><div><b>${reportEsc(sub.name)}</b><small>${secs.filter(x=>x.subjectId===sub.id&&x.teacher).length} ${L('sedes con maestro','campuses with teacher')}</small></div>${can?`<button class="inline-actions" data-it="editSubject|${sub.id}" title="${L('Renombrar','Rename')}">✎</button><button class="inline-actions" data-it="delSubject|${sub.id}" title="${L('Eliminar','Delete')}">×</button>`:''}</div>`).join('')||`<div class="empty">${L('Sin materias para este año','No subjects for this year')}</div>`}</div>`).join('');
  let assigns=subjectTeachers.map(a=>{let sub=itaicSubjects.find(x=>x.id===a.subjectId);return sub&&itaicCampuses.includes(a.campus)?`<div class="church-row"><div class="church-emblem">♙</div><div><b>${reportEsc(a.teacher)}</b><small>${reportEsc(subjectLabel(sub))} · ${reportEsc(a.campus)}</small></div>${can?`<button class="inline-actions" data-it="unassign|${a.subjectId}|${reportEsc(a.campus)}">×</button>`:''}</div>`:''}).join('');
  return `${pageHead(t('itaicAdmin'),t('itaicSubtitle'),head)}<div class="stats-grid">${stat.map(a=>`<article class="stat-card"><div class="stat-top"><span>${a[1]}</span><span class="stat-icon">${a[0]}</span></div><div class="stat-value">${a[2]}</div><div class="stat-note">${a[3]}</div></article>`).join('')}</div>
  <section class="panel"><div class="panel-head"><div><h2>${L('Materias por año','Subjects by year')}</h2><p>${L('Los estudiantes se matriculan al año completo y aparecen en todas sus materias.','Students enroll in the whole year and appear in all of its subjects.')}</p></div></div>${years}</section>
  <section class="panel"><div class="panel-head"><div><h2>${t('assignments')}</h2><p>${L('Cada materia tiene su maestro en cada sede.','Each subject has its own teacher at each campus.')}</p></div>${can?`<button class="secondary" data-it="assign">＋ ${t('assignTeacher')}</button>`:''}</div>${assigns||`<div class="empty">${L('Aún no hay maestros asignados','No teachers assigned yet')}</div>`}</section>
  <section class="panel"><div class="panel-head"><div><h2>${t('courseGroups')}</h2><p>${L('Materias por sede con su maestro y estudiantes','Subjects per campus with teacher and students')}</p></div></div>${active.map(x=>`<div class="church-row"><div class="church-emblem">✧</div><div><b>${reportEsc(x.subjectName)} · ${t(x.year)} · ${reportEsc(x.campus)}</b><small>${t('teacherLabel')}: ${reportEsc(x.teacher)||t('select')}</small></div><div class="row-end"><b>${x.students.length}</b><small>${t('students').toLowerCase()}</small></div><button class="text-link" data-admin-course="${reportEsc(x.id)}">${t('gradesCheck')} →</button></div>`).join('')||`<div class="empty">${L('Aún no hay materias activas','No active subjects yet')}</div>`}</section>
  <section class="panel"><div class="panel-head"><div><h2>${t('campuses')}</h2><p>${t('campusManagement')}</p></div>${can?`<button class="secondary" data-modal="campus">＋ ${t('addCampus')}</button>`:''}</div>${itaicCampuses.map(name=>`<div class="church-row"><div class="church-emblem">⌂</div><div><b>${reportEsc(name)}</b><small>${itaicCourses.filter(c=>c.campus===name).length} ${t('courseGroups').toLowerCase()}</small></div>${can?`<button class="inline-actions" data-remove-campus="${reportEsc(name)}">×</button>`:''}</div>`).join('')}</section>
  <section class="panel"><div class="panel-head"><div><h2>${L('Valores de referencia','Reference values')}</h2><p>${L('Escala de 0.0 a 5.0. Define cuándo un alumno aprueba una materia.','Scale 0.0 to 5.0. Defines when a student passes a subject.')}</p></div></div><div class="church-row"><div class="church-emblem">✓</div><div><b>${L('Nota mínima para aprobar','Minimum passing grade')}</b><small>${L('Reprobó','Failed')} &lt; ${itaicSettings.passMin.toFixed(1)} · ${L('Aprobó','Passed')} ≥ ${itaicSettings.passMin.toFixed(1)}</small></div>${can?`<input id="passMinInput" class="grade-input" type="number" min="0" max="5" step="0.1" value="${itaicSettings.passMin}"><button class="secondary" data-it="savePass">${t('save')}</button>`:`<div class="row-end"><b>${itaicSettings.passMin.toFixed(1)}</b></div>`}</div></section>${itaicRequestPanel()}`;
};

/* ---------- Acciones del panel (ventanas y botones) ---------- */
document.addEventListener('click',e=>{
  let el=e.target.closest('[data-it]');if(!el)return;
  e.preventDefault();e.stopImmediatePropagation();
  let a=el.dataset.it.split('|'),act=a[0],can=role==='itaic';
  if(act==='studentReport'){itaicOpenReport('itaic-secretary',{mode:'student',value:a[1]});return}
  if(!can)return;
  if(act==='newSubject'||act==='editSubject'){
    let editing=act==='editSubject',sub=editing?itaicSubjects.find(x=>x.id===a[1]):null,year=editing?sub.year:a[1];
    showModalForm(`<h2>${editing?L('Renombrar materia','Rename subject'):L('Agregar materia','Add subject')}</h2><p>${t(year)}</p><div class="field"><label>${L('Nombre de la materia','Subject name')}</label><input name="name" required value="${editing?reportEsc(sub.name):''}"></div>`,d=>{
      let name=String(d.name||'').trim();if(!name)return;
      if(itaicSubjects.some(x=>x.year===year&&x.id!==(sub&&sub.id)&&x.name.toLowerCase()===name.toLowerCase())){notify(L('Ya existe esa materia en el año','That subject already exists in the year'));return}
      if(editing)sub.name=name;else itaicSubjects.push({id:'sub-'+Date.now(),year,name});
      renderPage();
    });return;
  }
  if(act==='delSubject'){
    let sub=itaicSubjects.find(x=>x.id===a[1]);if(!sub)return;
    showModalForm(`<h2>${L('Eliminar materia','Delete subject')}</h2><p>${reportEsc(subjectLabel(sub))}</p><p>${L('Se eliminarán también sus evaluaciones, notas y maestros asignados.','Its assessments, grades and assigned teachers will also be deleted.')}</p>`,()=>{
      itaicSubjects=itaicSubjects.filter(x=>x.id!==sub.id);subjectTeachers=subjectTeachers.filter(x=>x.subjectId!==sub.id);
      Object.keys(courseAssessments).filter(k=>k.indexOf(sub.id+'|')===0).forEach(k=>delete courseAssessments[k]);
      syncTA();renderPage();
    });return;
  }
  if(act==='assign'){
    if(!itaicSubjects.length||!itaicCampuses.length){notify(L('Primero crea materias y sedes','Create subjects and campuses first'));return}
    let names=pastorsList.map(p=>p.name);
    showModalForm(`<h2>${t('assignTeacher')}</h2><p>${t('assignmentOnly')}</p><div class="field"><label>${L('Materia','Subject')}</label><select name="subject">${itaicSubjects.map(sub=>`<option value="${sub.id}">${reportEsc(subjectLabel(sub))}</option>`).join('')}</select></div><div class="field"><label>${t('campuses')}</label><select name="campus">${itaicCampuses.map(c=>`<option>${reportEsc(c)}</option>`).join('')}</select></div><div class="field"><label>${t('teacherLabel')}</label><select name="teacher">${[...new Set(names.concat(members.map(m=>m.name)))].map(n=>`<option>${reportEsc(n)}</option>`).join('')}</select></div>`,d=>{
      subjectTeachers=subjectTeachers.filter(x=>!(x.subjectId===d.subject&&x.campus===d.campus));
      subjectTeachers.push({subjectId:d.subject,campus:d.campus,teacher:d.teacher});
      syncTA();notify(t('teacherAssigned'));renderPage();
    });return;
  }
  if(act==='unassign'){subjectTeachers=subjectTeachers.filter(x=>!(x.subjectId===a[1]&&x.campus===a[2]));syncTA();renderPage();return}
  if(act==='savePass'){
    let v=Number(($('#passMinInput')||{}).value);
    if(!(v>=0&&v<=5)){notify(L('Ingresa un valor entre 0 y 5','Enter a value between 0 and 5'));return}
    itaicSettings.passMin=Math.round(v*10)/10;notify(L('Valor de referencia guardado','Reference value saved'));renderPage();
  }
},true);
Object.assign(I.es,{assignments:'Maestros por materia',student:'Estudiante'});Object.assign(I.en,{assignments:'Teachers by subject',student:'Student'});

/* ===================== Entrega 3: guardado en el celular, permisos de edición, asociaciones, detalle por concepto ===================== */
let HOME_CHURCH=(churches[0]||[''])[0];

/* ---------- Asociaciones ---------- */
function assocList(){return [['ACAIC',L('Caballeros','Men')],['ADAIC',L('Damas','Women')],['AJAIC',L('Jóvenes','Youth')],['AJUVAIC',L('Juveniles','Juveniles')],['ANAIC',L('Niños','Children')]]}
function assocName(m){return m.assoc||L('Sin asociación','No association')}
function suggestAssoc(age,sex,civil){
  let r=localAgeRanges;age=Number(age);
  if(age<=r.childrenMax)return 'ANAIC';
  if(age<=r.juvenilesMax)return 'AJUVAIC';
  let married=['Casado','Unión libre'].includes(civil);
  if(age<=r.youthMax&&!married)return 'AJAIC';
  return sex==='Masculino'?'ACAIC':'ADAIC';
}
let assocFilter='';
function assocBar(){
  let chip=(k,label,n)=>`<button type="button" class="chip${assocFilter===k?' active':''}" data-it3="assocFilter|${k}">${label} · ${n}</button>`;
  return `<div class="assoc-bar">${chip('',L('Todos','All'),members.length)}${assocList().map(a=>chip(a[0],a[0],members.filter(m=>m.assoc===a[0]).length)).join('')}${chip('none',L('Sin asociación','None'),members.filter(m=>!m.assoc).length)}</div>`;
}
memberRows=function(){
  let data=members.filter(m=>`${m.name} ${m.id}`.toLowerCase().includes(filter.toLowerCase())&&(!assocFilter||(assocFilter==='none'?!m.assoc:m.assoc===assocFilter))),can=role==='pastor';
  return data.map(m=>`<tr><td><div class="person-cell"><span class="mini-avatar">${reportEsc(m.name.split(' ').map(x=>x[0]).slice(0,2).join(''))}</span><strong>${reportEsc(m.name)}</strong></div></td><td>${reportEsc(m.id)}</td><td>${m.age}</td><td>${m.sex}</td><td>${m.civil}</td><td>${m.assoc?`<span class="assoc-badge">${m.assoc}</span>`:'<span class="muted">—</span>'}</td><td><span class="status ${m.baptized?'':'pending'}">${m.baptized?t('yes'):t('no')}</span></td><td>${can?`<button class="inline-actions" data-it3="editMember|${reportEsc(m.id)}" title="${L('Editar','Edit')}">✎</button>`:''}</td></tr>`).join('')||`<tr><td colspan="8" class="empty">${t('empty')}</td></tr>`;
};
function assocField(sel){return `<div class="field"><label>${L('Asociación','Association')}</label><select name="assoc"><option value="">${L('Sin asociación','No association')}</option>${assocList().map(a=>`<option value="${a[0]}" ${sel===a[0]?'selected':''}>${a[0]} · ${a[1]}</option>`).join('')}</select></div>`}
function wireAssocSuggestion(form,touched){
  let sel=form.querySelector('[name=assoc]');if(!sel)return;
  sel.addEventListener('change',()=>{touched=true});
  let update=()=>{if(touched)return;let age=form.querySelector('[name=age]').value;if(age==='')return;sel.value=suggestAssoc(age,form.querySelector('[name=sex]').value,form.querySelector('[name=civil]').value)};
  ['age','sex','civil'].forEach(n=>{let el=form.querySelector('[name='+n+']');if(el){el.addEventListener('input',update);el.addEventListener('change',update)}});
}
let baseOpenModalE3=openModal;
openModal=function(type){
  baseOpenModalE3.apply(this,arguments);
  if(type==='member'&&role==='pastor'){
    let form=document.getElementById('modalForm'),grid=form&&form.querySelector('.modal-grid');
    if(grid){grid.insertAdjacentHTML('beforeend',assocField(''));wireAssocSuggestion(form,false)}
  }
};

/* ---------- Edición de datos (solo quien los crea) ---------- */
function renameMemberId(oldId,newId){
  itaicCourses.forEach(c=>{let i=c.students.indexOf(oldId);if(i>=0)c.students[i]=newId});
  itaicPayments.forEach(p=>{if(p.id===oldId)p.id=newId});
  Object.values(courseAssessments).forEach(list=>list.forEach(a=>{if(oldId in a.grades){a.grades[newId]=a.grades[oldId];delete a.grades[oldId]}}));
  itaicEnrollmentRequests.forEach(r=>{if(r.memberId===oldId)r.memberId=newId});
}
function editMember(id){
  let m=members.find(x=>x.id===id);if(!m||role!=='pastor')return;
  showModalForm(`<h2>${L('Editar miembro','Edit member')}</h2><p>${reportEsc(m.name)}</p><div class="modal-grid"><div class="field"><label>${t('name')}</label><input name="name" required value="${reportEsc(m.name)}"></div><div class="field"><label>${t('document')}</label><input name="id" required value="${reportEsc(m.id)}"></div><div class="field"><label>${t('age')}</label><input name="age" type="number" min="0" required value="${m.age}"></div><div class="field"><label>${t('sex')}</label><select name="sex"><option ${m.sex==='Femenino'?'selected':''}>Femenino</option><option ${m.sex==='Masculino'?'selected':''}>Masculino</option></select></div><div class="field"><label>${t('civil')}</label><select name="civil">${['Soltero','Casado','Unión libre','No aplica'].map(c=>`<option ${m.civil===c?'selected':''}>${c}</option>`).join('')}</select></div><div class="field"><label>${t('baptism')}</label><select name="baptized"><option value="true" ${m.baptized?'selected':''}>${t('yes')}</option><option value="false" ${m.baptized?'':'selected'}>${t('no')}</option></select></div>${assocField(m.assoc||'')}</div>${studiesField(m.studies)}`,d=>{
    let name=String(d.name||'').trim(),newId=String(d.id||'').trim();if(!name||!newId)return;
    if(newId!==m.id&&members.some(x=>x.id===newId)){notify(L('Ya existe un miembro con ese documento','A member with that ID already exists'));return}
    if(newId!==m.id)renameMemberId(m.id,newId);
    Object.assign(m,{name,id:newId,age:Number(d.age),sex:d.sex,civil:d.civil,baptized:d.baptized==='true',assoc:d.assoc||'',studies:readStudies(document.getElementById('modalForm'))});
    notify(L('Miembro actualizado ✓','Member updated ✓'));renderPage();
  });
  wireAssocSuggestion(document.getElementById('modalForm'),true);
}
churchRows=function(){
  let list=role==='pastor'?[churchFirst()]:churches;
  return `<div class="church-list">${list.map(c=>{let i=churches.indexOf(c);return `<div class="church-row"><div class="church-emblem">⌂</div><div><b>${reportEsc(c[0])}</b><small>${reportEsc(c[1])}</small></div><div class="row-end"><b>${c[3]}</b><small>${t('membersLabel')}</small></div>${role==='presbitero'?`<button class="inline-actions" data-it3="editChurch|${i}" title="${L('Editar','Edit')}">✎</button>`:''}<button class="text-link" data-church="${i}">→</button></div>`}).join('')}</div>`;
};
function editChurch(i){
  let c=churches[i];if(!c||role!=='presbitero')return;
  showModalForm(`<h2>${L('Editar iglesia','Edit church')}</h2><div class="field"><label>${t('name')}</label><input name="name" required value="${reportEsc(c[0])}"></div><div class="field"><label>${t('address')}</label><input name="address" required value="${reportEsc(c[1])}"></div>`,d=>{
    let name=String(d.name||'').trim(),old=c[0];if(!name)return;
    if(churches.some((x,j)=>j!==i&&x[0].toLowerCase()===name.toLowerCase())){notify(L('Ya existe una iglesia con ese nombre','A church with that name already exists'));return}
    c[0]=name;c[1]=String(d.address||'').trim();
    if(name!==old){
      if(financeLedgers[old]){financeLedgers[name]=financeLedgers[old];delete financeLedgers[old];financeLedgers[name].church=name}if(financeClosures[old]){financeClosures[name]=financeClosures[old];delete financeClosures[old];financeClosures[name].requests.forEach(r=>{r.church=name})}
      members.forEach(m=>{if(m.church===old)m.church=name});
      itaicEnrollmentRequests.forEach(r=>{if(r.church===old)r.church=name});
      if(old===HOME_CHURCH)HOME_CHURCH=name;
    }
    notify(L('Iglesia actualizada ✓','Church updated ✓'));renderPage();
  });
}
function editPastor(i){
  let c=churches[i];if(!c||role!=='presbitero')return;
  showModalForm(`<h2>${L('Editar pastor','Edit pastor')}</h2><p>${reportEsc(c[0])}</p><div class="field"><label>${t('name')}</label><input name="name" required value="${reportEsc(c[2])}"></div>`,d=>{
    let name=String(d.name||'').trim(),old=c[2];if(!name)return;
    c[2]=name;
    if(name!==old){
      subjectTeachers.forEach(a=>{if(a.teacher===old)a.teacher=name});
      itaicCourses.forEach(x=>{if(x.teacher===old)x.teacher=name});
      itaicEnrollmentRequests.forEach(r=>{if(r.pastor===old)r.pastor=name});
      syncTA();
    }
    notify(L('Pastor actualizado ✓','Pastor updated ✓'));renderPage();
  });
}

/* ---------- Finanzas del pastor: detalle por concepto (solo pantalla, no afecta informes) ---------- */
function drillRows(type,cat,sum,ledger){
  let tx=ledger.transactions.filter(x=>x.type===type&&x.category===cat).slice().sort((a,b)=>String(a.date).localeCompare(String(b.date))),key=type+'|'+cat;
  return `<tr class="drill-head" data-drill="${reportEsc(key)}"><td><span class="drill-caret">›</span> ${categoryLabel(cat)}${tx.length?` <small class="muted">(${tx.length})</small>`:''}</td><td>$${sum.toLocaleString('es-CO')}</td></tr><tr class="drill-body hidden" data-drill-body="${reportEsc(key)}"><td colspan="2">${tx.length?`<div class="drill-list">${tx.map(x=>`<div class="drill-item"><span>${reportEsc(x.date)}</span><span>${reportEsc(x.description||'')}</span><b>$${Number(x.amount).toLocaleString('es-CO')}</b></div>`).join('')}</div>`:`<div class="empty">${L('Sin movimientos en el periodo','No transactions in this period')}</div>`}</td></tr>`;
}

/* ---------- Clics de las nuevas acciones ---------- */
document.addEventListener('click',e=>{
  let dr=e.target.closest('[data-drill]');
  if(dr){
    let key=dr.dataset.drill,body=[...document.querySelectorAll('[data-drill-body]')].find(x=>x.dataset.drillBody===key);
    if(body){body.classList.toggle('hidden');dr.classList.toggle('open',!body.classList.contains('hidden'))}
    return;
  }
  let el=e.target.closest('[data-it3]');if(!el)return;
  e.preventDefault();e.stopImmediatePropagation();
  let a=el.dataset.it3.split('|'),act=a[0];
  if(act==='assocFilter'){assocFilter=a[1]||'';renderPage()}
  else if(act==='editMember')editMember(a.slice(1).join('|'));
  else if(act==='editChurch')editChurch(Number(a[1]));
  else if(act==='editPastor')editPastor(Number(a[1]));
},true);

/* ---------- Guardado en el celular (localStorage) ---------- */
const PERSIST_KEY='aic-app-state-v2';
const PERSIST_VARS=['members','churches','financeLedgers','itaicCourses','itaicPayments','itaicCampuses','itaicSubjects','subjectTeachers','itaicSettings','localAgeRanges','itaicEnrollmentRequests','courseAssessments','financeClosures','circuitState','pastorsList'];
let persistBlocked=false;
function persistSave(){
  if(persistBlocked)return;
  if(realActivo){realEstadoGuardar();return}
  try{let o={},prev=null;if(session){try{prev=JSON.parse(localStorage.getItem(PERSIST_KEY)).data}catch(e){}}PERSIST_VARS.forEach(n=>{try{if(session&&(n==='churches'||n==='pastorsList')){if(prev&&n in prev)o[n]=prev[n];return}o[n]=n==='members'?members.filter(m=>!m.virtualPastor):eval(n)}catch(e){}});localStorage.setItem(PERSIST_KEY,JSON.stringify({v:1,data:o}))}catch(e){}
}
function persistLoad(){
  let raw;try{raw=localStorage.getItem(PERSIST_KEY)}catch(e){return}
  if(!raw)return;
  let saved;try{saved=JSON.parse(raw).data}catch(e){return}
  PERSIST_VARS.forEach(n=>{
    try{
      if(!(n in saved))return;
      let cur=eval(n),val=saved[n];
      if(Array.isArray(cur)){cur.length=0;val.forEach(x=>cur.push(x))}
      else{Object.keys(cur).forEach(k=>delete cur[k]);Object.assign(cur,val)}
    }catch(e){}
  });
  HOME_CHURCH=(churches[0]||[''])[0];syncTA();
}
setTimeout(persistLoad,0); /* se restaura al terminar de cargar todo el script */
let persistTimer=null;
function persistSoon(){clearTimeout(persistTimer);persistTimer=setTimeout(persistSave,350)}
['click','input','change'].forEach(ev=>document.addEventListener(ev,persistSoon,true));
/* ---------- Cédulas sin puntos ---------- */
const cleanId=v=>String(v==null?'':v).replace(/[.,\s]/g,'');
document.addEventListener('input',e=>{let el=e.target;if(el&&el.tagName==='INPUT'&&(el.name==='id'||el.name==='idNumber')){let c=cleanId(el.value);if(c!==el.value)el.value=c}},true);
document.addEventListener('submit',e=>{let f=e.target;if(f&&f.querySelectorAll)f.querySelectorAll('input[name="id"],input[name="idNumber"]').forEach(el=>{el.value=cleanId(el.value)})},true);
function migrateIds(){
  try{
    members.forEach(m=>{let c=cleanId(m.id);if(c!==m.id&&!members.some(x=>x!==m&&x.id===c)){renameMemberId(m.id,c);m.id=c}});
    pastorsList.forEach(p=>{if(p.idNumber)p.idNumber=cleanId(p.idNumber)});
    persistSoon();
  }catch(err){console.error(err)}
}
setTimeout(migrateIds,50); /* después de restaurar los datos guardados */
document.addEventListener('visibilitychange',()=>{if(document.hidden)persistSave()});
window.addEventListener('pagehide',persistSave);
(function(){
  let card=document.querySelector('.login-card');if(!card)return;
  let b=document.createElement('button');b.type='button';b.className='text-link reset-data';b.textContent=L('Restablecer datos de ejemplo','Reset sample data');
  b.onclick=()=>{if(confirm(L('Se borrarán los datos guardados en este celular y volverán los datos de ejemplo. ¿Continuar?','Data saved on this phone will be erased and the sample data restored. Continue?'))){persistBlocked=true;try{localStorage.removeItem(PERSIST_KEY)}catch(e){}location.reload()}};
  card.appendChild(b);
})();

/* ===================== Entrega 4: cierre de periodo, historial, comparativos, cierre anual y reapertura ===================== */
let financeClosures={};
function closureData(church){
  let d=financeClosures[church];
  if(!d)d=financeClosures[church]={closed:[],annual:[],requests:[]};
  if(!d.closed)d.closed=[];if(!d.annual)d.annual=[];if(!d.requests)d.requests=[];
  return d;
}
function periodLabel(id){
  let a=String(id).split('-').map(Number),name=new Date(a[0],a[1]-1,1).toLocaleDateString(lang==='es'?'es-CO':'en-US',{month:'long'});
  return name.charAt(0).toUpperCase()+name.slice(1)+' '+a[0];
}
function nextPeriod(id){let a=String(id).split('-').map(Number),m=a[1]+1,y=a[0];if(m>12){m=1;y++}return y+'-'+String(m).padStart(2,'0')}
function lastDayOf(id){let a=String(id).split('-').map(Number);return new Date(a[0],a[1],0).getDate()}
function ledgerPeriod(ledger){
  if(!ledger.period){
    let months=ledger.transactions.map(x=>String(x.date).slice(0,7)).filter(x=>/^\d{4}-\d{2}$/.test(x)).sort();
    ledger.period=months.length?months[months.length-1]:new Date().toISOString().slice(0,7);
  }
  return ledger.period;
}
const periodLabelOf=church=>periodLabel(ledgerPeriod(ensureLedger(church)));
const snapLedger=(church,snap)=>({church,opening:snap.opening,transactions:snap.transactions});

/* ---------- Cierre y reapertura ---------- */
function doClosePeriod(church){
  let ledger=ensureLedger(church),id=ledgerPeriod(ledger),tot=ledgerTotals(ledger),cd=closureData(church),a=id.split('-').map(Number);
  cd.closed.push({id,year:a[0],month:a[1],closedAt:new Date().toISOString(),snap:{opening:tot.opening,income:tot.income,expenses:tot.expenses,closing:tot.closing,transactions:ledger.transactions.map(x=>Object.assign({},x))}});
  cd.closed.sort((x,y)=>x.id.localeCompare(y.id));
  let parked=ledger.parked,next=nextPeriod(id);
  ledger.opening=tot.closing;ledger.period=next;
  ledger.transactions=parked&&parked.period===next?parked.transactions:[];
  delete ledger.parked;
}
function doReopen(church,periodId){
  let cd=closureData(church),ledger=ensureLedger(church),i=cd.closed.findIndex(c=>c.id===periodId);
  if(i<0||i!==cd.closed.length-1)return false;
  let c=cd.closed[i];
  ledger.parked={period:ledger.period,transactions:ledger.transactions};
  ledger.period=c.id;ledger.opening=c.snap.opening;ledger.transactions=c.snap.transactions.map(x=>Object.assign({},x));
  cd.closed.splice(i,1);
  cd.annual=cd.annual.filter(a=>a.year!==c.year);
  return true;
}
function pendingRequests(){
  let out=[];
  Object.keys(financeClosures).forEach(ch=>closureData(ch).requests.forEach(r=>{if(r.status==='pending')out.push(r)}));
  return out;
}

/* ---------- Datos agregados, anual y comparativos ---------- */
function aggregateMonths(months){
  let byCat={income:{},expense:{}};
  months.forEach(c=>c.snap.transactions.forEach(x=>{let b=byCat[x.type==='income'?'income':'expense'];b[x.category]=(b[x.category]||0)+Number(x.amount)}));
  return {opening:months[0].snap.opening,income:months.reduce((n,c)=>n+c.snap.income,0),expenses:months.reduce((n,c)=>n+c.snap.expenses,0),closing:months[months.length-1].snap.closing,byCat,
    months:months.map(c=>({id:c.id,label:periodLabel(c.id),income:c.snap.income,expenses:c.snap.expenses,closing:c.snap.closing}))};
}
function closedYears(church){return [...new Set(closureData(church).closed.map(c=>c.year))].sort()}
function doAnnualClose(church,year){
  let cd=closureData(church),months=cd.closed.filter(c=>c.year===Number(year));if(!months.length)return;
  cd.annual=cd.annual.filter(a=>a.year!==Number(year));
  cd.annual.push({id:'annual-'+year,year:Number(year),createdAt:new Date().toISOString(),monthIds:months.map(c=>c.id),snap:aggregateMonths(months)});
  cd.annual.sort((a,b)=>a.year-b.year);
}
function periodData(church,mode,id){
  let cd=closureData(church);
  if(mode==='m'){let c=cd.closed.find(x=>x.id===id);return c?aggregateMonths([c]):null}
  let months=cd.closed.filter(c=>String(c.year)===String(id));return months.length?aggregateMonths(months):null;
}
const signedMoney=n=>(n<0?'-':n>0?'+':'')+money(Math.abs(n));
function compareRows(church,mode,ida,idb){
  let A=periodData(church,mode,ida),B=periodData(church,mode,idb);
  if(!A||!B)return [[L('Sin datos para comparar','No data to compare')]];
  let la=mode==='m'?periodLabel(ida):String(ida),lb=mode==='m'?periodLabel(idb):String(idb);
  let line=(label,a,b)=>[label,money(a),money(b),signedMoney(b-a),a?((b-a)/Math.abs(a)*100).toFixed(1)+'%':'—'];
  let rows=[[L('Concepto','Item'),la,lb,L('Diferencia','Difference'),L('Variación','Change')],line(t('openingBalance'),A.opening,B.opening),[t('incomeBreakdown'),'','','','']];
  incomeCategories.forEach(c=>rows.push(line(categoryLabel(c),A.byCat.income[c]||0,B.byCat.income[c]||0)));
  rows.push(line(t('totalIncome'),A.income,B.income),[t('expenseBreakdown'),'','','','']);
  expenseCategories.forEach(c=>rows.push(line(categoryLabel(c),A.byCat.expense[c]||0,B.byCat.expense[c]||0)));
  rows.push(line(t('totalExpenses'),A.expenses,B.expenses),line(t('closingBalance'),A.closing,B.closing));
  return rows;
}
function annualRows(church,year){
  let a=closureData(church).annual.find(x=>x.year===Number(year));if(!a)return [[L('Sin datos','No data')]];
  let sn=a.snap,rows=[[L('Concepto','Item'),L('Valor','Value')],[L('Saldo inicial del año','Opening balance of the year'),money(sn.opening)],[t('incomeBreakdown'),'']];
  incomeCategories.forEach(c=>{if(sn.byCat.income[c])rows.push([categoryLabel(c),money(sn.byCat.income[c])])});
  rows.push([t('totalIncome'),money(sn.income)],[t('expenseBreakdown'),'']);
  expenseCategories.forEach(c=>{if(sn.byCat.expense[c])rows.push([categoryLabel(c),money(sn.byCat.expense[c])])});
  rows.push([t('totalExpenses'),money(sn.expenses)],[L('Saldo final del año','Closing balance of the year'),money(sn.closing)],['',''],[L('Resumen mensual','Monthly summary'),'']);
  sn.months.forEach(m=>rows.push([m.label,`${L('Ingresos','Income')} ${money(m.income)} · ${L('Egresos','Expenses')} ${money(m.expenses)} · ${L('Saldo final','Closing')} ${money(m.closing)}`]));
  return rows;
}

/* ---------- Conexión con el sistema de informes ---------- */
const SNAP_KINDS=['period-finance','annual-finance','compare-finance'];
function snapParts(scope){return String(scope).split('|')}
function reportTitleFor(kind,scope,fallback){
  if(!SNAP_KINDS.includes(kind))return fallback;
  let a=snapParts(scope);
  if(kind==='period-finance')return `${L('Informe financiero','Financial report')} · ${a[0]} · ${periodLabel(a[1])}`;
  if(kind==='annual-finance')return `${L('Informe general contable','General accounting report')} · ${a[0]} · ${a[1]}`;
  return `${L('Comparativo financiero','Financial comparison')} · ${a[0]}`;
}
let baseReportRowsE4=reportRows;
reportRows=function(kind,scope){
  if(!SNAP_KINDS.includes(kind))return baseReportRowsE4.apply(this,arguments);
  let a=snapParts(scope);
  if(kind==='period-finance'){let c=closureData(a[0]).closed.find(x=>x.id===a[1]);return c?ledgerRows(snapLedger(a[0],c.snap)):[[L('Sin datos','No data')]]}
  if(kind==='annual-finance')return annualRows(a[0],a[2]||a[1]);
  return compareRows(a[0],a[1],a[2],a[3]);
};
let baseReportHeaderE4=reportHeader;
reportHeader=function(kind,scope){
  if(!SNAP_KINDS.includes(kind))return baseReportHeaderE4.apply(this,arguments);
  let a=snapParts(scope),third=kind==='period-finance'?`${a[0]} · ${periodLabel(a[1])}`:kind==='annual-finance'?`${a[0]} · ${a[1]}`:a[0];
  return [t('headerAic'),t('headerCircuit'),third];
};
function openPlainReport(kind,scope,heading){
  $('#modalRoot').innerHTML=`<div class="modal-backdrop"><section class="modal report-modal"><div class="panel-head"><div><h2>${reportEsc(heading)}</h2><p>${t('reportActions')}</p></div><button class="inline-actions" id="closeReport">×</button></div><div id="reportPreview">${reportHtml(kind,scope)}</div><div class="modal-actions report-actions"><button class="secondary" data-report-format="excel">${t('exportExcel')}</button><button class="secondary" data-report-format="word">${t('exportWord')}</button><button class="primary" data-report-format="pdf">${t('exportPdf')}</button></div></section></div>`;
  $('#closeReport').onclick=()=>$('#modalRoot').innerHTML='';
  $$('[data-report-format]').forEach(b=>b.onclick=()=>exportFormalReport(kind,scope,b.dataset.reportFormat));
}
function openCompare(church){
  let cd=closureData(church),years=closedYears(church),st={mode:'m',a:'',b:''};
  if(cd.closed.length<2&&years.length<2){notify(L('Necesitas al menos dos periodos cerrados para comparar','You need at least two closed periods to compare'));return}
  let opts=()=>st.mode==='m'?cd.closed.slice().reverse().map(c=>[c.id,periodLabel(c.id)]):years.slice().reverse().map(y=>[String(y),String(y)]);
  $('#modalRoot').innerHTML=`<div class="modal-backdrop"><section class="modal report-modal"><div class="panel-head"><div><h2>${L('Comparar periodos','Compare periods')}</h2><p>${t('reportActions')}</p></div><button class="inline-actions" id="closeReport">×</button></div><div class="modal-grid"><div class="field"><label>${L('Comparación','Comparison')}</label><select id="cmpMode"><option value="m">${L('Mes con mes','Month vs month')}</option><option value="y">${L('Año con año','Year vs year')}</option></select></div><div></div><div class="field"><label>${L('Periodo base','Base period')}</label><select id="cmpA"></select></div><div class="field"><label>${L('Comparar con','Compare with')}</label><select id="cmpB"></select></div></div><div id="reportPreview"></div><div class="modal-actions report-actions"><button class="secondary" data-report-format="excel">${t('exportExcel')}</button><button class="secondary" data-report-format="word">${t('exportWord')}</button><button class="primary" data-report-format="pdf">${t('exportPdf')}</button></div></section></div>`;
  let scope=()=>`${church}|${st.mode}|${st.a}|${st.b}`;
  function refresh(){
    let o=opts();
    if(!o.some(x=>x[0]===st.a))st.a=o.length>1?o[1][0]:(o[0]?o[0][0]:'');
    if(!o.some(x=>x[0]===st.b)||st.b===st.a)st.b=o.length?o[0][0]:'';
    let html=o.map(x=>`<option value="${reportEsc(x[0])}">${reportEsc(x[1])}</option>`).join('');
    $('#cmpA').innerHTML=html;$('#cmpB').innerHTML=html;$('#cmpA').value=st.a;$('#cmpB').value=st.b;$('#cmpMode').value=st.mode;
    $('#reportPreview').innerHTML=o.length>1?reportHtml('compare-finance',scope()):`<div class="empty">${L('No hay suficientes periodos para esta comparación','Not enough periods for this comparison')}</div>`;
  }
  $('#closeReport').onclick=()=>$('#modalRoot').innerHTML='';
  $('#cmpMode').onchange=e=>{st.mode=e.target.value;st.a='';st.b='';refresh()};
  $('#cmpA').onchange=e=>{st.a=e.target.value;refresh()};
  $('#cmpB').onchange=e=>{st.b=e.target.value;refresh()};
  $$('[data-report-format]').forEach(b=>b.onclick=()=>exportFormalReport('compare-finance',scope(),b.dataset.reportFormat));
  refresh();
}

/* ---------- Panel de periodos (pantalla Finanzas del pastor) ---------- */
function periodPanel(church){
  let cd=closureData(church),ledger=ensureLedger(church),open=periodLabel(ledgerPeriod(ledger)),last=cd.closed[cd.closed.length-1];
  let lastReq=last?cd.requests.filter(r=>r.periodId===last.id).slice(-1)[0]:null,note='';
  if(ledger.parked)note=`<div class="notice">${L('Periodo reabierto con aprobación del presbítero. Corrige lo necesario y ciérralo de nuevo: los saldos del periodo siguiente se recalcularán.','Period reopened with the presbyter’s approval. Make the corrections and close it again: the next period balances will be recalculated.')}</div>`;
  else {let rej=cd.requests.filter(r=>r.status==='rejected').slice(-1)[0];if(rej&&rej.decidedAt&&Date.now()-Date.parse(rej.decidedAt)<7*864e5)note=`<div class="notice">${L('El presbítero rechazó la reapertura de','The presbyter rejected reopening')} ${periodLabel(rej.periodId)}.</div>`}
  let rows=cd.closed.slice().reverse().map((c,i)=>{
    let canReq=i===0,pending=lastReq&&lastReq.status==='pending'&&canReq;
    return `<div class="church-row"><div class="church-emblem">▤</div><div><b>${periodLabel(c.id)}</b><small>${L('Ingresos','Income')} ${money(c.snap.income)} · ${L('Egresos','Expenses')} ${money(c.snap.expenses)} · ${L('Saldo final','Closing')} ${money(c.snap.closing)}</small></div><button class="secondary" data-it4="periodReport|${c.id}">${L('Informe','Report')}</button>${canReq?(pending?`<span class="status pending">${L('Reapertura solicitada','Reopening requested')}</span>`:`<button class="secondary" data-it4="requestReopen|${c.id}">${L('Solicitar reapertura','Request reopening')}</button>`):''}</div>`;
  }).join('')||`<div class="empty">${L('Aún no hay periodos cerrados','No closed periods yet')}</div>`;
  let annual=cd.annual.slice().reverse().map(a=>{
    let months=cd.closed.filter(c=>c.year===a.year).map(c=>c.id),stale=months.join()!==a.monthIds.join();
    return `<div class="church-row"><div class="church-emblem">★</div><div><b>${L('Informe general contable','General accounting report')} · ${reportEsc(church)} · ${a.year}</b><small>${a.monthIds.length} ${L('meses consolidados','months consolidated')}${stale?` · ${L('desactualizado: hay cambios en los meses','outdated: months changed')}`:''}</small></div><button class="secondary" data-it4="annualReport|${a.year}">${L('Informe','Report')}</button></div>`;
  }).join('');
  return `<section class="panel period-panel"><div class="panel-head"><div><h2>${L('Cierre de periodos','Period closing')}</h2><p>${L('Periodo abierto','Open period')}: <b>${open}</b></p></div><div class="head-actions"><button class="primary" data-it4="closePeriod">${L('Cierre de periodo','Close period')}</button><button class="secondary" data-it4="compare">${L('Comparar','Compare')}</button><button class="secondary" data-it4="annualClose">${L('Cierre anual','Annual closing')}</button></div></div>${note}${rows}${annual?`<div class="eyebrow-line" style="margin-top:14px">${L('INFORMES ANUALES','ANNUAL REPORTS')}</div>${annual}`:''}</section>`;
}

/* ---------- Solicitudes de reapertura (presbítero) ---------- */
function reopenRequestsPanel(){
  let pend=pendingRequests();
  let decided=[];Object.keys(financeClosures).forEach(ch=>closureData(ch).requests.forEach(r=>{if(r.status!=='pending')decided.push(r)}));
  decided.sort((a,b)=>String(b.decidedAt).localeCompare(String(a.decidedAt)));
  let row=r=>`<div class="church-row"><div class="church-emblem">↺</div><div><b>${reportEsc(r.church)} · ${periodLabel(r.periodId)}</b><small>${reportEsc(r.reason)}</small></div>${r.status==='pending'?`<button class="secondary" data-it4="rejectReopen|${r.id}">${L('Rechazar','Reject')}</button><button class="primary" data-it4="approveReopen|${r.id}">${L('Aprobar','Approve')}</button>`:`<span class="status ${r.status==='approved'?'':'pending'}">${r.status==='approved'?L('Aprobada','Approved'):L('Rechazada','Rejected')}</span>`}</div>`;
  return `<section class="panel"><div class="panel-head"><div><h2>${L('Solicitudes de reapertura de periodo','Period reopening requests')}</h2><p>${L('Los pastores piden reabrir su último periodo cerrado para corregirlo.','Pastors ask to reopen their last closed period to correct it.')}</p></div></div>${pend.map(row).join('')||`<div class="empty">${L('No hay solicitudes pendientes','No pending requests')}</div>`}${decided.length?`<div class="eyebrow-line" style="margin-top:12px">${L('RECIENTES','RECENT')}</div>${decided.slice(0,4).map(row).join('')}`:''}</section>`;
}
let baseRenderPageE4=renderPage;
renderPage=function(){
  let r=baseRenderPageE4.apply(this,arguments);
  try{
    let c=document.getElementById('content');
    if(c&&role==='presbitero'&&page==='finance'){let band=c.querySelector('.summary-band');if(band)band.insertAdjacentHTML('beforebegin',reopenRequestsPanel())}
    if(c&&role==='presbitero'&&page==='dashboard'&&pendingRequests().length&&c.firstElementChild)c.firstElementChild.insertAdjacentHTML('afterend',`<div class="notice"><b>${pendingRequests().length}</b> ${L('solicitud(es) de reapertura de periodo esperan tu decisión.','period reopening request(s) are waiting for your decision.')} <button class="text-link" data-it4="goFinance">${L('Revisar','Review')} →</button></div>`);
  }catch(e){}
  return r;
};

/* ---------- Ventanas de acciones ---------- */
function confirmModal(html,okLabel,onOk){
  showModalForm(html,onOk);
  let b=document.querySelector('#modalForm .primary');if(b)b.textContent=okLabel;
}
function txForm(x,per){
  let types=['income','expense'];
  return `<div class="modal-grid"><div class="field"><label>${t('type')}</label><select name="type" id="txType">${types.map(v=>`<option value="${v}" ${x.type===v?'selected':''}>${v==='income'?t('income'):t('expenses')}</option>`).join('')}</select></div><div class="field"><label>${t('category')}</label><select name="category" id="txCat"></select></div><div class="field"><label>${t('description')}</label><input name="description" value="${reportEsc(x.description||'')}"></div><div class="field"><label>${t('amount')}</label><input name="amount" type="number" min="1" step="1" required value="${x.amount}"></div><div class="field"><label>${t('date')}</label><input name="date" type="date" required min="${per}-01" max="${per}-${lastDayOf(per)}" value="${x.date}"></div></div>`;
}
function wireTxCategories(sel){
  let type=document.getElementById('txType'),cat=document.getElementById('txCat');
  let fill=()=>{let list=(type.value==='income'?incomeCategories:expenseCategories).filter(c=>!AUTO_CATS.includes(c));cat.innerHTML=list.map(c=>`<option value="${c}" ${c===sel?'selected':''}>${categoryLabel(c)}</option>`).join('')};
  type.onchange=()=>{sel='';fill()};fill();
}
function editTx(i){
  let ledger=ensureLedger(HOME_CHURCH),x=ledger.transactions[i];if(!x||x.auto||role!=='pastor')return;
  let per=ledgerPeriod(ledger);
  showModalForm(`<h2>${L('Editar movimiento','Edit transaction')}</h2><p>${L('Periodo abierto','Open period')}: ${periodLabel(per)}</p>${txForm(x,per)}`,d=>{
    let amount=Number(d.amount),date=String(d.date||'');
    if(!(amount>0)||date.slice(0,7)!==per){notify(L('La fecha debe estar dentro del periodo abierto','The date must be inside the open period'));return}
    Object.assign(x,{type:d.type,category:d.category,description:String(d.description||'').trim(),amount,date});
    notify(L('Movimiento actualizado ✓','Transaction updated ✓'));renderPage();
  });
  wireTxCategories(x.category);
}
function delTx(i){
  let ledger=ensureLedger(HOME_CHURCH),x=ledger.transactions[i];if(!x||x.auto||role!=='pastor')return;
  confirmModal(`<h2>${L('Eliminar movimiento','Delete transaction')}</h2><p>${reportEsc(x.date)} · ${categoryLabel(x.category)} · ${money(x.amount)}</p><p>${L('Solo se pueden eliminar movimientos del periodo abierto.','Only transactions of the open period can be deleted.')}</p>`,L('Eliminar','Delete'),()=>{ledger.transactions.splice(i,1);notify(L('Movimiento eliminado','Transaction deleted'));renderPage()});
}
function closePeriodDialog(){
  let church=HOME_CHURCH,ledger=ensureLedger(church),id=ledgerPeriod(ledger),tot=ledgerTotals(ledger);
  confirmModal(`<h2>${L('Cierre de periodo','Close period')} · ${periodLabel(id)}</h2><p>${L('Se cerrará el periodo contable con estos valores:','The accounting period will be closed with these values:')}</p><div class="summary-band"><div><span>${t('openingBalance')}</span><b>${money(tot.opening)}</b></div><div><span>${t('totalIncome')}</span><b>${money(tot.income)}</b></div><div><span>${t('totalExpenses')}</span><b>${money(tot.expenses)}</b></div><div><span>${t('closingBalance')}</span><b>${money(tot.closing)}</b></div></div><p>${L('El saldo final pasará a ser el saldo inicial de','The closing balance will become the opening balance of')} <b>${periodLabel(nextPeriod(id))}</b> ${L('y los ingresos y egresos quedarán en cero.','and income and expenses will reset to zero.')}</p><p class="muted">${L('Para corregir un periodo cerrado deberás solicitar su reapertura al presbítero.','To correct a closed period you must request reopening from the presbyter.')}</p>`,L('Cerrar periodo','Close period'),()=>{
    doClosePeriod(church);notify(`${periodLabel(id)} · ${L('periodo cerrado ✓','period closed ✓')}`);renderPage();
  });
}
function annualCloseDialog(){
  let church=HOME_CHURCH,years=closedYears(church);
  if(!years.length){notify(L('Primero cierra al menos un mes del año','Close at least one month of the year first'));return}
  let cd=closureData(church),info=y=>{let ms=cd.closed.filter(c=>c.year===Number(y)).map(c=>c.month),miss=[];for(let m=1;m<=12;m++)if(!ms.includes(m))miss.push(periodLabel(y+'-'+String(m).padStart(2,'0')).split(' ')[0]);return miss.length?`${ms.length} ${L('de 12 meses cerrados. Faltan:','of 12 months closed. Missing:')} ${miss.join(', ')}.`:L('Los 12 meses están cerrados.','All 12 months are closed.')};
  let last=years[years.length-1];
  confirmModal(`<h2>${L('Cierre anual contable','Annual accounting closing')}</h2><p>${reportEsc(church)}</p><div class="field"><label>${L('Año','Year')}</label><select name="year" id="annualYear">${years.slice().reverse().map(y=>`<option>${y}</option>`).join('')}</select></div><p id="annualInfo" class="muted">${info(last)}</p><p>${L('Se consolidará la información de los meses cerrados y se guardará como "Informe general contable · iglesia · año".','The closed months will be consolidated and saved as "General accounting report · church · year".')}</p>`,L('Generar cierre anual','Generate annual closing'),d=>{
    doAnnualClose(church,d.year);notify(L('Cierre anual guardado ✓','Annual closing saved ✓'));renderPage();
    setTimeout(()=>openPlainReport('annual-finance',church+'|'+d.year,reportTitleFor('annual-finance',church+'|'+d.year,'')),0);
  });
  document.getElementById('annualYear').onchange=e=>{document.getElementById('annualInfo').textContent=info(e.target.value)};
}
function requestReopenDialog(periodId){
  let church=HOME_CHURCH;
  showModalForm(`<h2>${L('Solicitar reapertura','Request reopening')} · ${periodLabel(periodId)}</h2><p>${L('El presbítero revisará tu solicitud. Si la aprueba, podrás corregir el periodo y cerrarlo de nuevo.','The presbyter will review your request. If approved, you can correct the period and close it again.')}</p><div class="field"><label>${L('Motivo de la corrección','Reason for the correction')}</label><textarea name="reason" required rows="3"></textarea></div>`,d=>{
    let reason=String(d.reason||'').trim();if(!reason)return;
    closureData(church).requests.push({id:'rq-'+Date.now(),church,periodId,reason,requestedAt:new Date().toISOString(),status:'pending'});
    notify(L('Solicitud enviada al presbítero ✓','Request sent to the presbyter ✓'));renderPage();
  });
  let b=document.querySelector('#modalForm .primary');if(b)b.textContent=L('Enviar solicitud','Send request');
}
function decideReopen(id,approve){
  let req=null;Object.keys(financeClosures).forEach(ch=>closureData(ch).requests.forEach(r=>{if(r.id===id)req=r}));
  if(!req||req.status!=='pending'||role!=='presbitero')return;
  confirmModal(`<h2>${approve?L('Aprobar reapertura','Approve reopening'):L('Rechazar reapertura','Reject reopening')}</h2><p><b>${reportEsc(req.church)}</b> · ${periodLabel(req.periodId)}</p><p>${reportEsc(req.reason)}</p>${approve?`<p class="muted">${L('Si existe un informe anual de ese año, se eliminará y habrá que generarlo de nuevo.','If an annual report exists for that year it will be removed and must be generated again.')}</p>`:''}`,approve?L('Aprobar','Approve'):L('Rechazar','Reject'),()=>{
    if(approve&&!doReopen(req.church,req.periodId)){notify(L('Solo se puede reabrir el último periodo cerrado','Only the last closed period can be reopened'));req.status='rejected'}
    else req.status=approve?'approved':'rejected';
    req.decidedAt=new Date().toISOString();
    notify(approve?L('Periodo reabierto ✓','Period reopened ✓'):L('Solicitud rechazada','Request rejected'));renderPage();
  });
}

/* ---------- Reglas del periodo abierto en el formulario de movimientos / saldo inicial ---------- */
let baseOpenModalE4=openModal;
openModal=function(type){
  if(type==='openingBalance'&&role==='pastor'&&closureData(HOME_CHURCH).closed.length){
    notify(L('El saldo inicial viene del cierre del periodo anterior','The opening balance comes from the previous period closing'));return;
  }
  baseOpenModalE4.apply(this,arguments);
  if(type==='movement'&&role==='pastor'){
    let form=document.getElementById('modalForm'),di=form&&form.querySelector('[name=date]');
    if(di){
      let per=ledgerPeriod(ensureLedger(HOME_CHURCH)),min=per+'-01',max=per+'-'+lastDayOf(per);
      di.min=min;di.max=max;if(!(di.value>=min&&di.value<=max))di.value=min;
      di.insertAdjacentHTML('afterend',`<small class="muted">${L('Periodo abierto','Open period')}: ${periodLabel(per)}</small>`);
      let prev=form.onsubmit;
      form.onsubmit=function(e){
        if(!(di.value>=min&&di.value<=max)){e.preventDefault();notify(L('La fecha debe estar dentro del periodo abierto','The date must be inside the open period'));return false}
        return prev?prev.call(this,e):undefined;
      };
    }
  }
};

/* ---------- Clics ---------- */
document.addEventListener('click',e=>{
  let el=e.target.closest('[data-it4]');if(!el)return;
  e.preventDefault();e.stopImmediatePropagation();
  let a=el.dataset.it4.split('|'),act=a[0];
  if(role==='pastor'){
    if(act==='closePeriod')closePeriodDialog();
    else if(act==='editTx')editTx(Number(a[1]));
    else if(act==='delTx')delTx(Number(a[1]));
    else if(act==='annualClose')annualCloseDialog();
    else if(act==='compare')openCompare(HOME_CHURCH);
    else if(act==='requestReopen')requestReopenDialog(a[1]);
    else if(act==='periodReport')openPlainReport('period-finance',HOME_CHURCH+'|'+a[1],reportTitleFor('period-finance',HOME_CHURCH+'|'+a[1],''));
    else if(act==='annualReport')openPlainReport('annual-finance',HOME_CHURCH+'|'+a[1],reportTitleFor('annual-finance',HOME_CHURCH+'|'+a[1],''));
  }else if(role==='presbitero'){
    if(act==='approveReopen')decideReopen(a[1],true);
    else if(act==='rejectReopen')decideReopen(a[1],false);
    else if(act==='goFinance'){page='finance';renderNav();renderPage()}
  }
},true);

/* ===================== Entrega 5: consolidado automático del circuito (tesorero) ===================== */
let circuitState={seen:[]};
const CIRCUIT_KINDS=['circuit-period-finance','circuit-annual-finance','circuit-compare-finance'];
const circuitNames=()=>churches.map(c=>c[0]);

/* ---------- Datos consolidados (se calculan de los cierres de cada iglesia) ---------- */
function circuitSnaps(P){return circuitNames().map(n=>{let c=closureData(n).closed.find(x=>x.id===P);return c?{church:n,snap:c.snap,closedAt:c.closedAt}:null})}
function circuitPeriods(){
  let ids=new Set();circuitNames().forEach(n=>closureData(n).closed.forEach(c=>ids.add(c.id)));
  return [...ids].filter(P=>circuitSnaps(P).every(Boolean)).sort();
}
function circuitKey(P){return P+'@'+circuitSnaps(P).map(x=>x.closedAt).sort().slice(-1)[0]}
function sumCats(list){
  let by={income:{},expense:{}};
  list.forEach(x=>x.snap.transactions.forEach(tx=>{let b=by[tx.type==='income'?'income':'expense'];b[tx.category]=(b[tx.category]||0)+Number(tx.amount)}));
  return by;
}
function monthTotals(P){
  let list=circuitSnaps(P);if(!list.every(Boolean))return null;
  return {opening:list.reduce((n,x)=>n+x.snap.opening,0),income:list.reduce((n,x)=>n+x.snap.income,0),expenses:list.reduce((n,x)=>n+x.snap.expenses,0),closing:list.reduce((n,x)=>n+x.snap.closing,0),byCat:sumCats(list),
    perChurch:list.map(x=>({church:x.church,income:x.snap.income,expenses:x.snap.expenses,closing:x.snap.closing}))};
}
function yearTotals(Y){
  let ids=circuitPeriods().filter(P=>P.slice(0,4)===String(Y));if(!ids.length)return null;
  let ms=ids.map(monthTotals),by={income:{},expense:{}};
  ms.forEach(m=>['income','expense'].forEach(k=>Object.keys(m.byCat[k]).forEach(c=>{by[k][c]=(by[k][c]||0)+m.byCat[k][c]})));
  let per=circuitNames().map(n=>({church:n,income:ms.reduce((a,m)=>a+m.perChurch.find(x=>x.church===n).income,0),expenses:ms.reduce((a,m)=>a+m.perChurch.find(x=>x.church===n).expenses,0),closing:ms[ms.length-1].perChurch.find(x=>x.church===n).closing}));
  return {opening:ms[0].opening,income:ms.reduce((n,m)=>n+m.income,0),expenses:ms.reduce((n,m)=>n+m.expenses,0),closing:ms[ms.length-1].closing,byCat:by,perChurch:per,months:ids.map((P,i)=>({label:periodLabel(P),income:ms[i].income,expenses:ms[i].expenses,closing:ms[i].closing}))};
}
function circuitAnnualYears(){
  let ys=new Set();circuitNames().forEach(n=>closureData(n).annual.forEach(a=>ys.add(a.year)));
  return [...ys].filter(y=>circuitNames().every(n=>closureData(n).annual.some(a=>a.year===y))).sort();
}
function circuitAnnual(Y){
  let list=circuitNames().map(n=>({church:n,a:closureData(n).annual.find(x=>x.year===Number(Y))}));if(!list.every(x=>x.a))return null;
  let by={income:{},expense:{}},months={};
  list.forEach(x=>{['income','expense'].forEach(k=>Object.keys(x.a.snap.byCat[k]).forEach(c=>{by[k][c]=(by[k][c]||0)+x.a.snap.byCat[k][c]}));x.a.snap.months.forEach(m=>{let o=months[m.id]||(months[m.id]={label:m.label,income:0,expenses:0,closing:0});o.income+=m.income;o.expenses+=m.expenses;o.closing+=m.closing})});
  return {opening:list.reduce((n,x)=>n+x.a.snap.opening,0),income:list.reduce((n,x)=>n+x.a.snap.income,0),expenses:list.reduce((n,x)=>n+x.a.snap.expenses,0),closing:list.reduce((n,x)=>n+x.a.snap.closing,0),byCat:by,
    perChurch:list.map(x=>({church:x.church,income:x.a.snap.income,expenses:x.a.snap.expenses,closing:x.a.snap.closing})),months:Object.keys(months).sort().map(k=>months[k]),createdAt:list.map(x=>x.a.createdAt).sort().slice(-1)[0]};
}
function circuitWorkingPeriod(){return circuitNames().map(n=>ledgerPeriod(ensureLedger(n))).sort()[0]||(new Date().getFullYear()+'-'+String(new Date().getMonth()+1).padStart(2,'0'))}

/* ---------- Filas de informes consolidados ---------- */
function consolidatedRows(d,labels){
  let rows=[[L('Concepto','Item'),L('Valor','Value')],[labels.opening,money(d.opening)],[t('incomeBreakdown'),'']];
  incomeCategories.forEach(c=>rows.push([categoryLabel(c),money(d.byCat.income[c]||0)]));
  rows.push([t('totalIncome'),money(d.income)],[t('expenseBreakdown'),'']);
  expenseCategories.forEach(c=>rows.push([categoryLabel(c),money(d.byCat.expense[c]||0)]));
  rows.push([t('totalExpenses'),money(d.expenses)],[labels.closing,money(d.closing)],['',''],[L('Detalle por iglesia','Detail by church'),'']);
  d.perChurch.forEach(c=>rows.push([c.church,`${L('Ingresos','Income')} ${money(c.income)} · ${L('Egresos','Expenses')} ${money(c.expenses)} · ${L('Saldo final','Closing')} ${money(c.closing)}`]));
  if(d.months){rows.push(['',''],[L('Resumen mensual','Monthly summary'),'']);d.months.forEach(m=>rows.push([m.label,`${L('Ingresos','Income')} ${money(m.income)} · ${L('Egresos','Expenses')} ${money(m.expenses)} · ${L('Saldo final','Closing')} ${money(m.closing)}`]))}
  return rows;
}
function compareFromData(A,B,la,lb){
  if(!A||!B)return [[L('Sin datos para comparar','No data to compare')]];
  let line=(label,a,b)=>[label,money(a),money(b),signedMoney(b-a),a?((b-a)/Math.abs(a)*100).toFixed(1)+'%':'—'];
  let rows=[[L('Concepto','Item'),la,lb,L('Diferencia','Difference'),L('Variación','Change')],line(t('openingBalance'),A.opening,B.opening),[t('incomeBreakdown'),'','','','']];
  incomeCategories.forEach(c=>rows.push(line(categoryLabel(c),A.byCat.income[c]||0,B.byCat.income[c]||0)));
  rows.push(line(t('totalIncome'),A.income,B.income),[t('expenseBreakdown'),'','','','']);
  expenseCategories.forEach(c=>rows.push(line(categoryLabel(c),A.byCat.expense[c]||0,B.byCat.expense[c]||0)));
  rows.push(line(t('totalExpenses'),A.expenses,B.expenses),line(t('closingBalance'),A.closing,B.closing));
  return rows;
}
let baseReportRowsE5=reportRows;
reportRows=function(kind,scope){
  if(!CIRCUIT_KINDS.includes(kind))return baseReportRowsE5.apply(this,arguments);
  let a=String(scope).split('|');
  if(kind==='circuit-period-finance'){let d=monthTotals(a[0]);return d?consolidatedRows(d,{opening:t('openingBalance'),closing:t('closingBalance')}):[[L('Sin datos','No data')]]}
  if(kind==='circuit-annual-finance'){let d=circuitAnnual(a[0]);return d?consolidatedRows(d,{opening:L('Saldo inicial del año','Opening balance of the year'),closing:L('Saldo final del año','Closing balance of the year')}):[[L('Sin datos','No data')]]}
  let m=a[0]==='m',get=id=>m?monthTotals(id):yearTotals(id);
  return compareFromData(get(a[1]),get(a[2]),m?periodLabel(a[1]):a[1],m?periodLabel(a[2]):a[2]);
};
let baseReportHeaderE5=reportHeader;
reportHeader=function(kind,scope){
  if(!CIRCUIT_KINDS.includes(kind))return baseReportHeaderE5.apply(this,arguments);
  let a=String(scope).split('|'),third=kind==='circuit-period-finance'?`${L('Consolidado','Consolidated')} · ${periodLabel(a[0])}`:kind==='circuit-annual-finance'?`${L('Consolidado anual','Annual consolidated')} · ${a[0]}`:L('Consolidado del circuito','Circuit consolidated');
  return [t('headerAic'),t('headerCircuit'),third];
};
let baseReportTitleE5=reportTitleFor;
reportTitleFor=function(kind,scope,fallback){
  if(!CIRCUIT_KINDS.includes(kind))return baseReportTitleE5(kind,scope,fallback);
  let a=String(scope).split('|');
  if(kind==='circuit-period-finance')return `${L('Informe financiero consolidado','Consolidated financial report')} · ${periodLabel(a[0])}`;
  if(kind==='circuit-annual-finance')return `${L('Informe general contable consolidado','Consolidated general accounting report')} · ${a[0]}`;
  return L('Comparativo financiero consolidado','Consolidated financial comparison');
};

/* ---------- Panel "Cierres del circuito" ---------- */
function circuitNotices(){
  let out=[];
  circuitPeriods().forEach(P=>{let k=circuitKey(P);if(!circuitState.seen.includes(k))out.push({key:k,label:periodLabel(P),kind:'circuit-period-finance',scope:P})});
  circuitAnnualYears().forEach(y=>{let d=circuitAnnual(y),k='annual-'+y+'@'+d.createdAt;if(!circuitState.seen.includes(k))out.push({key:k,label:L('año ','year ')+y,kind:'circuit-annual-finance',scope:String(y)})});
  return out;
}
function circuitNoticeHtml(){
  return circuitNotices().map(n=>`<div class="notice">${L('Se generó automáticamente el cierre consolidado de','The consolidated closing was automatically generated for')} <b>${n.label}</b>. <button class="text-link" data-it5="openNotice|${reportEsc(n.key)}">${L('Ver informe','View report')} →</button></div>`).join('');
}
function circuitPanel(){
  let P=circuitWorkingPeriod(),names=circuitNames(),done=names.filter(n=>closureData(n).closed.some(c=>c.id===P)),pend=names.filter(n=>!done.includes(n));
  let pastorOf=n=>(churches.find(c=>c[0]===n)||[])[2]||'';
  let chip=(n,ok)=>`<div class="church-row"><div class="church-emblem">${ok?'✓':'…'}</div><div><b>${reportEsc(n)}</b><small>${reportEsc(pastorOf(n))}</small></div><span class="status ${ok?'':'pending'}">${ok?L('Cerrado','Closed'):L('Pendiente','Pending')}</span></div>`;
  let months=circuitPeriods().slice().reverse().map(Q=>{let d=monthTotals(Q);return `<div class="church-row"><div class="church-emblem">▤</div><div><b>${periodLabel(Q)}</b><small>${L('Ingresos','Income')} ${money(d.income)} · ${L('Egresos','Expenses')} ${money(d.expenses)} · ${L('Saldo final','Closing')} ${money(d.closing)}</small></div><button class="secondary" data-it5="periodReport|${Q}">${L('Informe','Report')}</button></div>`}).join('')||`<div class="empty">${L('Aún no hay cierres consolidados','No consolidated closings yet')}</div>`;
  let years=circuitAnnualYears().slice().reverse().map(y=>{let d=circuitAnnual(y);return `<div class="church-row"><div class="church-emblem">★</div><div><b>${L('Informe general contable consolidado','Consolidated general accounting report')} · ${y}</b><small>${L('Ingresos','Income')} ${money(d.income)} · ${L('Egresos','Expenses')} ${money(d.expenses)} · ${L('Saldo final','Closing')} ${money(d.closing)}</small></div><button class="secondary" data-it5="annualReport|${y}">${L('Informe','Report')}</button></div>`}).join('');
  let yearsAny=[...new Set(names.flatMap(n=>closureData(n).closed.map(c=>c.year)))].sort(),Y=yearsAny[yearsAny.length-1],annualPend='';
  if(Y&&!circuitAnnualYears().includes(Y)){let ok=names.filter(n=>closureData(n).annual.some(a=>a.year===Y));annualPend=`<div class="notice">${L('Cierre anual','Annual closing')} ${Y}: ${ok.length} ${L('de','of')} ${names.length} ${L('iglesias lo han realizado. El consolidado anual se genera solo cuando todas lo hagan.','churches have done it. The annual consolidation is generated automatically once all do.')}</div>`}
  let tools='';
  return `<section class="panel circuit-panel"><div class="panel-head"><div><h2>${L('Cierres del circuito','Circuit closings')}</h2><p>${L('El consolidado se genera automáticamente cuando todos los pastores cierran el periodo.','The consolidation is generated automatically when all pastors close the period.')}</p></div><div class="head-actions"><button class="secondary" data-it5="compare">${L('Comparar','Compare')}</button></div></div>${circuitNoticeHtml()}<div class="eyebrow-line">${L('PERIODO EN CIERRE','PERIOD IN PROGRESS')} · ${periodLabel(P).toUpperCase()} · ${done.length} ${L('DE','OF')} ${names.length}</div>${names.map(n=>chip(n,done.includes(n))).join('')}${annualPend}<div class="eyebrow-line" style="margin-top:14px">${L('CIERRES MENSUALES CONSOLIDADOS','CONSOLIDATED MONTHLY CLOSINGS')}</div>${months}${years?`<div class="eyebrow-line" style="margin-top:14px">${L('CIERRES ANUALES CONSOLIDADOS','CONSOLIDATED ANNUAL CLOSINGS')}</div>${years}`:''}</section>`;
}
function openCircuitCompare(){
  let mp=circuitPeriods(),yrs=[...new Set(mp.map(P=>P.slice(0,4)))],st={mode:'m',a:'',b:''};
  if(mp.length<2&&yrs.length<2){notify(L('Necesitas al menos dos cierres consolidados para comparar','You need at least two consolidated closings to compare'));return}
  let opts=()=>st.mode==='m'?mp.slice().reverse().map(P=>[P,periodLabel(P)]):yrs.slice().reverse().map(y=>[y,y]);
  $('#modalRoot').innerHTML=`<div class="modal-backdrop"><section class="modal report-modal"><div class="panel-head"><div><h2>${L('Comparar cierres del circuito','Compare circuit closings')}</h2><p>${t('reportActions')}</p></div><button class="inline-actions" id="closeReport">×</button></div><div class="modal-grid"><div class="field"><label>${L('Comparación','Comparison')}</label><select id="cmpMode"><option value="m">${L('Mes con mes','Month vs month')}</option><option value="y">${L('Año con año','Year vs year')}</option></select></div><div></div><div class="field"><label>${L('Periodo base','Base period')}</label><select id="cmpA"></select></div><div class="field"><label>${L('Comparar con','Compare with')}</label><select id="cmpB"></select></div></div><div id="reportPreview"></div><div class="modal-actions report-actions"><button class="secondary" data-report-format="excel">${t('exportExcel')}</button><button class="secondary" data-report-format="word">${t('exportWord')}</button><button class="primary" data-report-format="pdf">${t('exportPdf')}</button></div></section></div>`;
  let scope=()=>`${st.mode}|${st.a}|${st.b}`;
  function refresh(){
    let o=opts();
    if(!o.some(x=>x[0]===st.a))st.a=o.length>1?o[1][0]:(o[0]?o[0][0]:'');
    if(!o.some(x=>x[0]===st.b)||st.b===st.a)st.b=o.length?o[0][0]:'';
    let html=o.map(x=>`<option value="${reportEsc(x[0])}">${reportEsc(x[1])}</option>`).join('');
    $('#cmpA').innerHTML=html;$('#cmpB').innerHTML=html;$('#cmpA').value=st.a;$('#cmpB').value=st.b;$('#cmpMode').value=st.mode;
    $('#reportPreview').innerHTML=o.length>1?reportHtml('circuit-compare-finance',scope()):`<div class="empty">${L('No hay suficientes cierres para esta comparación','Not enough closings for this comparison')}</div>`;
  }
  $('#closeReport').onclick=()=>$('#modalRoot').innerHTML='';
  $('#cmpMode').onchange=e=>{st.mode=e.target.value;st.a='';st.b='';refresh()};
  $('#cmpA').onchange=e=>{st.a=e.target.value;refresh()};
  $('#cmpB').onchange=e=>{st.b=e.target.value;refresh()};
  $$('[data-report-format]').forEach(b=>b.onclick=()=>exportFormalReport('circuit-compare-finance',scope(),b.dataset.reportFormat));
  refresh();
}

/* ---------- Integración con las pantallas ---------- */
let baseRenderPageE5=renderPage;
renderPage=function(){
  let r=baseRenderPageE5.apply(this,arguments);
  try{
    let c=document.getElementById('content');
    if(c&&['tesorero','presbitero'].includes(role)&&page==='finance')c.insertAdjacentHTML('beforeend',circuitPanel());
    if(c&&role==='tesorero'&&page==='dashboard'&&c.firstElementChild){let h=circuitNoticeHtml();if(h)c.firstElementChild.insertAdjacentHTML('afterend',h)}
  }catch(e){}
  return r;
};
document.addEventListener('click',e=>{
  let el=e.target.closest('[data-it5]');if(!el)return;
  e.preventDefault();e.stopImmediatePropagation();
  if(!['tesorero','presbitero'].includes(role))return;
  let a=el.dataset.it5.split('|'),act=a[0];
  if(act==='periodReport')openPlainReport('circuit-period-finance',a[1],reportTitleFor('circuit-period-finance',a[1],''));
  else if(act==='annualReport')openPlainReport('circuit-annual-finance',a[1],reportTitleFor('circuit-annual-finance',a[1],''));
  else if(act==='compare')openCircuitCompare();
  else if(act==='openNotice'){
    let key=a.slice(1).join('|'),n=circuitNotices().find(x=>x.key===key);
    if(n){circuitState.seen.push(key);renderPage();openPlainReport(n.kind,n.scope,reportTitleFor(n.kind,n.scope,''))}
  }
},true);

/* ===================== Entrega 6: Secretaría por asociaciones, cifras dinámicas y año de ejemplo ===================== */
function assocLabel(code){let a=assocList().find(x=>x[0]===code);return a?a[1]:''}
const assocTitle=code=>code?`${code} — ${assocLabel(code)}`:L('Todas las asociaciones','All associations');
let churchFilter='',baptFilter='';/* '' todos · 'yes' bautizados · 'no' no bautizados */
function scopeMembers(){return role==='pastor'?members.filter(m=>m.church===HOME_CHURCH):members.filter(m=>(!churchFilter||m.church===churchFilter)&&(!m.virtualPastor||!!churchFilter||m.cuentaGeneral))}
function memberStats(list){
  let b=list.filter(m=>m.baptized).length,w=list.filter(m=>m.sex==='Femenino').length,k=list.filter(m=>m.assoc==='ANAIC').length;
  return [['♙',t('totalMembers'),list.length,t('registered')],['✧',t('baptized'),b,list.length?(b/list.length*100).toFixed(1)+'%':'0%'],['♀',t('women'),w,t('women')],['♧',t('children'),k,L('Asociación ANAIC','ANAIC association')]];
}
function secCards(list,active){
  let total=list.length,b=list.filter(m=>m.baptized).length,pct=total?Math.round(b/total*100)+'%':'0%';
  let card=(code,n,name,sub,clickable)=>`<button type="button" class="assoc-card${clickable?'':' static'}${clickable&&active===code?' active':''}"${clickable?` data-it6="goAssoc|${code}"`:''}><b>${n}</b><span>${name}</span><small>${sub}</small></button>`;
  return `<section class="panel"><div class="assoc-cards">${card('',total,L('Total','Total'),L('Todos los miembros','All members'),true)}${card('',b,L('Bautizados','Baptized'),pct,false)}${assocList().map(a=>card(a[0],list.filter(m=>m.assoc===a[0]).length,a[0],a[1],true)).join('')}</div></section>`;
}
function churchDetailStats(c){
  let list=members.filter(m=>m.church===c[0]),b=list.filter(m=>m.baptized).length,l=ensureLedger(c[0]);
  return [['♙',t('totalMembers'),list.length,t('registered')],['✧',t('baptized'),b,list.length?(b/list.length*100).toFixed(0)+'%':'0%'],['◈',t('balance'),money(ledgerTotals(l).closing),periodLabel(ledgerPeriod(l))],['♙',t('pastorLabel'),c[2],'']];
}
function syncChurchCounts(){churches.forEach(c=>{c[3]=String(members.filter(m=>m.church===c[0]).length)})}
function syncMemberDates(){members.forEach(m=>{if(!m.createdAt)m.createdAt=new Date().toISOString()})}
['es','en'].forEach(l=>Object.defineProperty(I[l],'dateRange',{configurable:true,enumerable:true,get(){let y=circuitWorkingPeriod().slice(0,4);return l==='es'?`Periodo: enero – diciembre ${y}`:`Period: January – December ${y}`}}));
function studentCsvRows(){
  let rows=[['Estudiante',t('churchLabel'),t('grades'),t('itaic')]];
  itaicCourses.forEach(c=>c.students.forEach(id=>{
    let m=members.find(x=>x.id===id),secs=sections().filter(x=>x.year===c.year&&x.campus===c.campus&&x.students.includes(id)),avg=secs.length?(secs.reduce((n,x)=>n+weightedTotal(x,id),0)/secs.length).toFixed(1):'—';
    rows.push([m?m.name:id,m?m.church:'',avg,t(c.year)]);
  }));
  return rows;
}

/* ---------- Asociación obligatoria al registrar o editar miembros ---------- */
assocField=function(sel){return `<div class="field"><label>${L('Asociación','Association')} *</label><select name="assoc" required><option value="">${L('Selecciona la asociación','Select the association')}</option>${assocList().map(a=>`<option value="${a[0]}" ${sel===a[0]?'selected':''}>${a[0]} · ${a[1]}</option>`).join('')}</select></div>`};
let baseOpenModalE6=openModal;
openModal=function(type){
  baseOpenModalE6.apply(this,arguments);
  if(type==='member'&&role==='pastor'){
    let form=document.getElementById('modalForm');
    if(form){let prev=form.onsubmit;form.onsubmit=function(e){let sel=form.querySelector('[name=assoc]');if(sel&&!sel.value){e.preventDefault();notify(L('Selecciona la asociación del miembro','Select the member’s association'));return false}return prev?prev.call(this,e):undefined}}
  }
};
let baseEditMemberE6=editMember;
editMember=function(id){
  baseEditMemberE6.apply(this,arguments);
  let form=document.getElementById('modalForm');
  if(form){let prev=form.onsubmit;form.onsubmit=function(e){let sel=form.querySelector('[name=assoc]');if(sel&&!sel.value){e.preventDefault();notify(L('Selecciona la asociación del miembro','Select the member’s association'));return false}return prev?prev.call(this,e):undefined}}
};

/* ---------- Página de Secretaría ---------- */
memberRows=function(){
  let circuit=role!=='pastor',can=role==='pastor',q=filter.toLowerCase();
  let data=scopeMembers().filter(m=>`${m.name} ${m.id}`.toLowerCase().includes(q)&&(!assocFilter||m.assoc===assocFilter)&&(!baptFilter||(baptFilter==='yes')===!!m.baptized));
  return data.map(m=>`<tr><td><div class="person-cell"><span class="mini-avatar">${reportEsc(m.name.split(' ').map(x=>x[0]).slice(0,2).join(''))}</span><strong>${reportEsc(m.name)}</strong>${m.virtualPastor&&!m.pastorSinIglesia?`<span class="assoc-badge">${L('Pastor','Pastor')}</span>`:''}${m.pendiente?`<span class="assoc-badge" style="background:#fff3cd;color:#8a6d00">${L('Pendiente','Pending')}</span>`:''}</div></td><td>${reportEsc(m.virtualPastor?m.cedula:m.id)}</td><td>${m.age}</td><td>${m.sex}</td><td>${m.civil}</td>${circuit?`<td>${reportEsc(m.church)}</td>`:''}<td>${m.assoc?`<span class="assoc-badge">${m.assoc}</span>`:'<span class="muted">—</span>'}</td><td><span class="status ${m.baptized?'':'pending'}">${m.baptized?t('yes'):t('no')}</span></td><td>${vsEstadoBadge(m)}</td><td><button class="inline-actions" data-it7="viewMember|${reportEsc(m.id)}" title="${L('Ver detalle','View details')}">ⓘ</button>${can&&!m.virtualPastor?`<button class="inline-actions" data-it3="editMember|${reportEsc(m.id)}" title="${L('Editar','Edit')}">✎</button>`:''}${movBotones(m)?`<button class="inline-actions" data-it7="transferMember|${reportEsc(m.id)}" title="${L('Trasladar a otra iglesia','Transfer to another church')}">⇄</button>`:''}${movBotones(m)?`<button class="inline-actions" data-it7="bajaMember|${reportEsc(m.id)}" title="${L('Dar de baja','Remove from membership')}">⊖</button>`:''}</td></tr>`).join('')||`<tr><td colspan="${circuit?10:9}" class="empty">${t('empty')}</td></tr>`;
};
secretaryPage=function(){
  let af=assocFilter,circuit=role!=='pastor',scoped=scopeMembers(),inA=af?scoped.filter(m=>m.assoc===af):scoped;
  let place=circuit?(churchFilter||L('Todas las iglesias','All churches')):HOME_CHURCH;
  let actions=`${role==='pastor'?`<button class="primary" data-modal="member">＋ ${t('addMember')}</button>`:''}<button class="secondary" data-it6="assocReport">${t('generate')} →</button>`;
  let cards='';/* las asociaciones están en el menú lateral */ let _unusedCards=af?'':`<section class="panel"><div class="panel-head"><div><h2>${L('Miembros por asociación','Members by association')}</h2><p>${reportEsc(place)}</p></div></div><div class="assoc-cards">${assocList().map(a=>`<button type="button" class="assoc-card" data-it6="goAssoc|${a[0]}"><b>${scoped.filter(m=>m.assoc===a[0]).length}</b><span>${a[0]}</span><small>${a[1]}</small></button>`).join('')}</div></section>`;
  let churchSel=circuit?`<select id="churchFilterSel" class="filter"><option value="">${t('allChurches')}</option>${churches.map(c=>`<option ${churchFilter===c[0]?'selected':''}>${reportEsc(c[0])}</option>`).join('')}</select>`:'';
  return `${pageHead(t('secretary')+(af?' · '+af:''),af?`${assocLabel(af)} · ${reportEsc(place)}`:t('secretarySubtitle'),actions)}${secCards(scoped,af)}<section class="panel filter-panel">${smartHtml('sec')}</section><section class="table-card"><table class="data-table"><thead><tr><th>${L('Miembro','Member')}</th><th>${t('document')}</th><th>${t('age')}</th><th>${t('sex')}</th><th>${t('civil')}</th>${circuit?`<th>${L('Iglesia','Church')}</th>`:''}<th>${L('Asociación','Association')}</th><th>${t('baptism')}</th><th>${L('Estado','Status')}</th><th></th></tr></thead><tbody id="memberRows">${memberRows()}</tbody></table></section>`;
};

/* ---------- Informe de miembros por asociación ---------- */
function assocReportRows(code,church){
  let circuit=role!=='pastor';
  let list=members.filter(m=>(circuit?(!church||m.church===church):m.church===HOME_CHURCH)&&(!m.virtualPastor||m.cuentaGeneral||!!church||!circuit)&&(!code||m.assoc===code)&&(!baptFilter||(baptFilter==='yes')===!!m.baptized)).sort((a,b)=>a.church.localeCompare(b.church)||a.name.localeCompare(b.name));
  let head=[L('Nombre','Name'),L('Documento','ID'),L('Edad','Age'),L('Sexo','Sex'),L('Estado civil','Marital status'),L('Bautizado','Baptized')];
  if(!code)head.push(L('Asociación','Association'));
  if(circuit)head.push(L('Iglesia','Church'));
  let rows=[head].concat(list.map(m=>{let r=[m.name,m.virtualPastor?m.cedula:m.id,m.age,m.sex,m.civil,m.baptized?t('yes'):t('no')];if(!code)r.push(m.assoc||'—');if(circuit)r.push(m.church);return r}));
  let pad=(label,n)=>{let r=Array(head.length).fill('');r[0]=label;r[head.length-1]=String(n);return r};
  if(circuit&&!church){let by={};list.forEach(m=>{by[m.church]=(by[m.church]||0)+1});Object.keys(by).forEach(c=>rows.push(pad('Subtotal · '+c,by[c])))}
  rows.push(pad(L('Total de miembros','Total members'),list.length));
  return rows;
}
let baseReportRowsE6=reportRows;
reportRows=function(kind,scope){
  if(kind!=='assoc-members')return baseReportRowsE6.apply(this,arguments);
  let a=String(scope).split('|');return assocReportRows(a[0],a[1]||'');
};
let baseReportHeaderE6=reportHeader;
reportHeader=function(kind,scope){
  if(kind!=='assoc-members')return baseReportHeaderE6.apply(this,arguments);
  let a=String(scope).split('|'),place=role==='pastor'?HOME_CHURCH:(a[1]||L('Circuito','Circuit'));
  return [t('headerAic'),t('headerCircuit'),`${t('secretary')} · ${assocTitle(a[0])} · ${place}${baptFilter?' · '+(baptFilter==='yes'?L('Bautizados','Baptized'):L('No bautizados','Not baptized')):''}`];
};
let baseReportTitleE6=reportTitleFor;
reportTitleFor=function(kind,scope,fallback){
  if(kind!=='assoc-members')return baseReportTitleE6(kind,scope,fallback);
  let a=String(scope).split('|');
  return `${L('Informe de miembros','Members report')} · ${assocTitle(a[0])} · ${role==='pastor'?HOME_CHURCH:(a[1]||L('Circuito','Circuit'))}`;
};

/* ---------- Menú lateral: asociaciones como subcategorías de Secretaría ---------- */
let baseRenderNavE6=renderNav;
renderNav=function(){
  baseRenderNavE6.apply(this,arguments);
  let key=role==='pastor'?'members':['secretario','presbitero'].includes(role)?'secretary':null,nav=document.getElementById('navigation');
  if(!key||!nav)return;
  let parent=nav.querySelector(`.nav-item[data-page="${key}"]`);if(!parent)return;
  if(role==='pastor'&&parent.childNodes[1])parent.childNodes[1].textContent=t('secretary');
  if(page===key&&assocFilter)parent.classList.remove('active');
  let scoped=scopeMembers(),html=assocList().map(a=>`<button class="nav-item nav-sub ${page===key&&assocFilter===a[0]?'active':''}" data-page="${key}" data-assoc="${a[0]}"><span class="nav-icon">•</span>${a[0]}<span class="nav-count">${scoped.filter(m=>m.assoc===a[0]).length}</span></button>`).join('');
  parent.insertAdjacentHTML('afterend',html);
  nav.querySelectorAll('.nav-sub').forEach(b=>b.onclick=()=>{page=key;selectedCourseId=null;assocFilter=b.dataset.assoc;let sb=document.getElementById('sidebar');if(sb)sb.classList.remove('open');renderNav();renderPage()});
};
document.getElementById('navigation').addEventListener('click',e=>{let b=e.target.closest('.nav-item');if(b&&!b.classList.contains('nav-sub')){assocFilter='';baptFilter=''}},true);

/* ---------- Actividad reciente dinámica ---------- */
activityRows=function(){
  let ev=[];
  members.forEach(m=>{if(m.createdAt)ev.push({ts:m.createdAt,icon:'＋',title:L('Nuevo miembro registrado','New member registered'),sub:`${m.church} · ${m.name}`})});
  Object.keys(financeClosures).forEach(ch=>{let cd=closureData(ch);
    cd.closed.forEach(c=>ev.push({ts:c.closedAt,icon:'◈',title:L('Periodo cerrado','Period closed'),sub:`${ch} · ${periodLabel(c.id)}`}));
    cd.annual.forEach(a=>ev.push({ts:a.createdAt,icon:'★',title:L('Cierre anual','Annual closing'),sub:`${ch} · ${a.year}`}));
    cd.requests.forEach(r=>ev.push({ts:r.decidedAt||r.requestedAt,icon:'↺',title:r.status==='pending'?L('Reapertura solicitada','Reopening requested'):r.status==='approved'?L('Reapertura aprobada','Reopening approved'):L('Reapertura rechazada','Reopening rejected'),sub:`${r.church} · ${periodLabel(r.periodId)}`}))});
  ev.sort((a,b)=>String(b.ts).localeCompare(String(a.ts)));
  let fmt=ts=>new Date(ts).toLocaleDateString(lang==='es'?'es-CO':'en-US',{day:'numeric',month:'short'});
  return `<div class="activity">${ev.slice(0,5).map(e=>`<div class="activity-row"><div class="activity-dot">${e.icon}</div><div><b>${e.title}</b><small>${reportEsc(e.sub)}</small></div><time>${fmt(e.ts)}</time></div>`).join('')||`<div class="empty">${t('empty')}</div>`}</div>`;
};

/* ---------- Integración: render, clics y filtros ---------- */
let baseRenderPageE6=renderPage;
renderPage=function(){
  if(!['secretary','members'].includes(page)){assocFilter='';baptFilter=''}
  syncChurchCounts();syncMemberDates();
  let r=baseRenderPageE6.apply(this,arguments);
  if(['secretario','presbitero','pastor'].includes(role)&&document.getElementById('navigation'))renderNav();
  return r;
};
document.addEventListener('click',e=>{
  let el=e.target.closest('[data-it6]');if(!el)return;
  e.preventDefault();e.stopImmediatePropagation();
  let a=el.dataset.it6.split('|');
  if(a[0]==='goAssoc'){assocFilter=a[1];renderNav();renderPage()}
  else if(a[0]==='assocReport'){let sc=`${assocFilter}|${role==='pastor'?'':churchFilter}`;openPlainReport('assoc-members',sc,reportTitleFor('assoc-members',sc,''))}
},true);
document.addEventListener('change',e=>{if(e.target&&e.target.id==='churchFilterSel'){churchFilter=e.target.value;renderPage()}},true);

/* ---------- Año de ejemplo (2026): datos propios, 12 meses ---------- */
function seedDemoData(){
  let seed=20260101;const rnd=()=>{seed=(seed*1664525+1013904223)%4294967296;return seed/4294967296};
  const pick=(a,b)=>Math.round((a+(b-a)*rnd())/1000)*1000;
  const pad2=n=>String(n).padStart(2,'0');
  const empty=o=>Object.keys(o).forEach(k=>delete o[k]);
  /* Iglesias y miembros */
  churches.length=0;
  [['Iglesia Central','Calle 15 # 8-42 · Montería','Rev. José Martínez'],['Iglesia Betania','Carrera 6 # 32-18 · Montería','Lic. Pr. David López'],['Iglesia El Redentor','Calle 41 # 12-05 · Cereté','Rev. Samuel Ríos'],['Iglesia Nueva Vida','Carrera 9 # 20-33 · Lorica','Rev. José Martínez']].forEach(c=>churches.push([c[0],c[1],c[2],'0']));
  const roster=[
   ['Iglesia Central',[['Ana Lucía Ríos',34,'Femenino','Casado',true],['Carlos Mario Ortega',45,'Masculino','Casado',true],['María Fernanda Gómez',24,'Femenino','Soltero',true],['Juan Sebastián Díaz',13,'Masculino','Soltero',false],['Laura Valentina Pérez',7,'Femenino','No aplica',false],['Luis Alberto Mendoza',22,'Masculino','Soltero',true]]],
   ['Iglesia Betania',[['Rosa Elena Martínez',52,'Femenino','Casado',true],['Pedro Pablo Castro',38,'Masculino','Casado',true],['Daniela Andrea Suárez',19,'Femenino','Soltero',true],['Miguel Ángel Torres',12,'Masculino','Soltero',false],['Sofía Camila Vargas',6,'Femenino','No aplica',false],['Jorge Iván Salcedo',29,'Masculino','Soltero',true]]],
   ['Iglesia El Redentor',[['Marta Lucía Herrera',47,'Femenino','Casado',true],['Andrés Felipe Cogollo',31,'Masculino','Casado',true],['Paola Andrea Ruiz',26,'Femenino','Soltero',true],['Santiago Hoyos',10,'Masculino','Soltero',false],['Isabella Narváez',5,'Femenino','No aplica',false],['Camilo Andrés Pastrana',20,'Masculino','Soltero',true]]],
   ['Iglesia Nueva Vida',[['Gladys Stella Berrío',58,'Femenino','Casado',true],['Wilson Darío Pacheco',43,'Masculino','Unión libre',false],['Karen Julieth Lozano',23,'Femenino','Soltero',true],['Emmanuel David Julio',14,'Masculino','Soltero',false],['Mariana Sofía Jiménez',8,'Femenino','No aplica',false],['Brayan Stiven Doria',27,'Masculino','Soltero',true]]]
  ];
  members.length=0;let n=0;
  roster.forEach(r=>r[1].forEach(x=>{n++;let ttl=DEMO_TITLES[x[0]]||'';members.push({name:composeName(ttl,x[0]),rawName:x[0],title:ttl,id:'1'+String(40+n*3).padStart(3,'0')+String(100+n*37).padStart(3,'0')+String(100+(n*91)%900),age:x[1],sex:x[2],civil:x[3],baptized:x[4],church:r[0],assoc:suggestAssoc(x[1],x[2],x[3]),createdAt:new Date(2026,0,5+n*13).toISOString()})}));
  const idOf=name=>(members.find(m=>(m.rawName||m.name)===name)||{}).id;
  /* Finanzas: 12 meses por iglesia */
  empty(financeLedgers);empty(financeClosures);
  const scales=[1,.8,.6,.7],opens=[1800000,1200000,800000,950000];
  const addMonth=(ledger,m,sc,maxDay)=>{
    const add=(type,category,description,amount,day)=>{if(day<=maxDay&&amount>0)ledger.transactions.push({type,category,description,amount,date:`2026-${pad2(m)}-${pad2(day)}`})};
    let tithes=0,offers=0;
    [5,12,26].forEach(d=>{let a=pick(520000*sc,880000*sc);if(d<=maxDay)tithes+=a;add('income','Diezmos','',a,d)});
    [8,22].forEach(d=>{let a=pick(150000*sc,330000*sc);if(d<=maxDay)offers+=a;add('income','Ofrendas','',a,d)});
    if(m%3===1)add('income','Primicias','',pick(100000*sc,240000*sc),15);
    if(m%4===0||m===6)add('income','Actividades','Actividad congregacional',pick(220000*sc,460000*sc),20);
    if(m%5===0)add('income','Otros','Ingreso extraordinario',pick(90000*sc,180000*sc),18);
    add('expense','Servicios públicos','',pick(150000*sc,230000*sc),10);
    add('expense','Pago pastor','',Math.round(900000*sc/1000)*1000,28);
    add('expense','Implementos de limpieza','',pick(40000*sc,90000*sc),18);
    if(m%2===0)add('expense','Mantenimiento de equipos','',pick(60000*sc,120000*sc),14);
    if(m===3)add('expense','Remodelación','Pintura y adecuación del templo',Math.round(450000*sc/1000)*1000,16);
    if(m===7)add('expense','Muebles','Sillas nuevas',Math.round(300000*sc/1000)*1000,21);
    if(m===10)add('expense','Compra de equipos','Equipo de sonido',Math.round(380000*sc/1000)*1000,12);
  };
  const stamp=(plan,k)=>new Date(Math.min(plan,Date.now()-k*3600000)).toISOString();
  churches.forEach((c,ci)=>{
    let name=c[0],lastClosed=ci===0||ci===3?11:12,ledger=financeLedgers[name]={church:name,opening:opens[ci],transactions:[],period:'2026-01'};
    for(let m=1;m<=12;m++){
      ledger.period='2026-'+pad2(m);
      addMonth(ledger,m,scales[ci],m<=lastClosed?28:15);
      if(m<=lastClosed){doClosePeriod(name);let cl=closureData(name).closed;cl[cl.length-1].closedAt=stamp(new Date(2026,m,2,10,0).getTime(),14-m)}
    }
    if(ci>0&&ci!==3){doAnnualClose(name,2026);let an=closureData(name).annual;an[an.length-1].createdAt=stamp(new Date(2027,0,6,10,0).getTime(),1)}
  });
  circuitState.seen=circuitPeriods().map(circuitKey);
  /* ITAIC */
  itaicCampuses.length=0;itaicCampuses.push('Sede Central','Sede Betania');
  itaicSubjects.length=0;
  [['year1',['Introducción a la Biblia','Doctrina Cristiana']],['year2',['Hermenéutica','Historia de la Iglesia']],['year3',['Teología Sistemática','Homilética']]].forEach(y=>y[1].forEach((name,i)=>itaicSubjects.push({id:`sub-${y[0]}-${i+1}`,year:y[0],name})));
  const groups=[['year1','Sede Central',['Luis Alberto Mendoza','Camilo Andrés Pastrana']],['year1','Sede Betania',['Daniela Andrea Suárez']],['year2','Sede Central',['María Fernanda Gómez']],['year2','Sede Betania',['Jorge Iván Salcedo','Karen Julieth Lozano']],['year3','Sede Central',['Paola Andrea Ruiz']],['year3','Sede Betania',['Brayan Stiven Doria','Andrés Felipe Cogollo']]];
  itaicCourses.length=0;itaicPayments.length=0;
  const paid=[300000,150000,300000,0,300000,150000,300000,150000,0];let pi=0;
  groups.forEach(g=>{let ids=g[2].map(idOf);itaicCourses.push({id:`${g[0]}-${g[1]==='Sede Central'?'central':'betania'}`,year:g[0],campus:g[1],teacher:'',students:ids});ids.forEach(id=>itaicPayments.push({id,due:300000,paid:paid[pi++%paid.length]}))});
  subjectTeachers.length=0;
  const ana=maestraName(),pJ=churches[0][2],pD=churches[1][2],pS=churches[2][2],pA='Exh. Andrés Pérez',teach={'sub-year1-1':[pJ,pJ],'sub-year1-2':[ana,ana],'sub-year2-1':[pD,pD],'sub-year2-2':[ana,pS],'sub-year3-1':[pA,pA],'sub-year3-2':[pJ,pJ]};
  Object.keys(teach).forEach(sid=>['Sede Central','Sede Betania'].forEach((campus,i)=>subjectTeachers.push({subjectId:sid,campus,teacher:teach[sid][i]})));
  Object.keys(courseAssessments).forEach(k=>delete courseAssessments[k]);
  sections().forEach(sec=>{
    if(!sec.students.length)return;
    let list=courseAssessments[sec.id];
    [['Quiz 1',20],['Taller',30],['Examen final',50]].forEach((ev,ei)=>{
      let grades={};sec.students.forEach((id,si)=>{if(ei===2&&si===sec.students.length-1&&sec.students.length>1)return;grades[id]=Math.round((3+rnd()*2)*10)/10});
      list.push({name:ev[0],weight:ev[1],grades});
    });
  });
  syncTA();
  itaicEnrollmentRequests.length=0;
  [['Carlos Mario Ortega','year1','Sede Central',0],['Gladys Stella Berrío','year1','Sede Betania',3]].forEach((r,i)=>itaicEnrollmentRequests.push({id:'req-demo-'+(i+1),memberId:idOf(r[0]),year:r[1],campus:r[2],church:churches[r[3]][0],pastor:churches[r[3]][2],date:'15/11/2026',status:'Pendiente'}));
  itaicSettings.passMin=3;
  HOME_CHURCH=(churches[0]||[''])[0];assocFilter='';churchFilter='';baptFilter='';
  syncChurchCounts();
}

/* ===================== Entrega 7: datos de pastores, estudios y edición de iglesias ===================== */
let pastorsList=[];
const canManagePastors=()=>['presbitero','secretario'].includes(role);
const churchOfPastor=name=>churches.filter(c=>c[2]===name).map(c=>c[0]).join(', ');
function syncPastors(){
  churches.forEach(c=>{if(c[2]&&c[2]!=='Por asignar'&&!pastorsList.some(p=>p.name===c[2]))pastorsList.push({id:'p-'+Date.now()+'-'+pastorsList.length,name:c[2],idNumber:'',phone:'',address:'',email:'',studies:[]})});
}

/* ---------- Estudios (varios, con botón +) ---------- */
function studyRow(x){
  x=x||{};
  return `<div class="study-row"><input class="s-title" placeholder="${L('Título o estudio','Title or study')}" value="${reportEsc(x.title||'')}"><input class="s-inst" placeholder="${L('Institución','Institution')}" value="${reportEsc(x.institution||'')}"><input class="s-year" type="number" min="1900" max="2100" placeholder="${L('Año','Year')}" value="${reportEsc(x.year||'')}"><button type="button" class="inline-actions" data-it7="delStudy" title="${L('Quitar','Remove')}">×</button></div>`;
}
function studiesField(list){
  let rows=(list&&list.length?list:[{}]).map(studyRow).join('');
  return `<div class="studies" data-studies><div class="studies-head"><label>${L('Estudios','Studies')}</label><button type="button" class="secondary" data-it7="addStudy">＋ ${L('Agregar estudio','Add study')}</button></div><div class="studies-list">${rows}</div></div>`;
}
function readStudies(form){
  if(!form)return [];
  return [...form.querySelectorAll('.study-row')].map(r=>({title:r.querySelector('.s-title').value.trim(),institution:r.querySelector('.s-inst').value.trim(),year:r.querySelector('.s-year').value.trim()})).filter(x=>x.title||x.institution||x.year);
}
const studiesText=list=>(list||[]).map(x=>[x.title,x.institution,x.year].filter(Boolean).join(' · ')).join(' | ');
function studiesView(list){
  return (list&&list.length)?`<ul class="studies-view">${list.map(x=>`<li><b>${reportEsc(x.title||'—')}</b><small>${reportEsc([x.institution,x.year].filter(Boolean).join(' · '))}</small></li>`).join('')}</ul>`:`<p class="muted">${L('Sin estudios registrados','No studies registered')}</p>`;
}

/* ---------- Miembros: estudios al registrar y detalle ---------- */
let baseOpenModalE7=openModal;
openModal=function(type){
  baseOpenModalE7.apply(this,arguments);
  if(type==='member'&&role==='pastor'){
    let form=document.getElementById('modalForm'),grid=form&&form.querySelector('.modal-grid');
    if(grid){
      grid.insertAdjacentHTML('afterend',studiesField([]));
      let prev=form.onsubmit;
      form.onsubmit=function(e){let st=readStudies(form),n0=members.length,r=prev?prev.call(this,e):undefined;if(members.length>n0)members[0].studies=st;return r};
    }
  }
};
function showInfoModal(html){
  $('#modalRoot').innerHTML=`<div class="modal-backdrop"><section class="modal">${html}<div class="modal-actions"><button type="button" class="primary" id="closeInfo">${L('Cerrar','Close')}</button></div></section></div>`;
  $('#closeInfo').onclick=()=>$('#modalRoot').innerHTML='';
}
function viewMember(id){
  let m=members.find(x=>x.id===id);if(!m)return;
  let row=(k,v)=>`<div class="info-row"><span>${k}</span><b>${reportEsc(v||'—')}</b></div>`;
  showInfoModal(`<h2>${reportEsc(m.name)}</h2><p>${reportEsc(m.church)}</p>${row(t('document'),m.virtualPastor?m.cedula:m.id)}${row(t('age'),m.age)}${row(t('sex'),m.sex)}${row(t('civil'),m.civil)}${row(L('Asociación','Association'),m.assoc?`${m.assoc} · ${assocLabel(m.assoc)}`:'')}${row(t('baptism'),m.baptized?t('yes'):t('no'))}<div class="eyebrow-line" style="margin:14px 0 6px">${L('ESTUDIOS','STUDIES')}</div>${studiesView(m.studies)}`);
}

/* ---------- Pastores ---------- */
function pastorForm(p){
  return `<div class="modal-grid"><div class="field"><label>${t('name')} *</label><input name="name" required value="${reportEsc(p.name||'')}"></div><div class="field"><label>${L('Cédula','ID number')}</label><input name="idNumber" value="${reportEsc(p.idNumber||'')}"></div><div class="field"><label>${L('Teléfono','Phone')}</label><input name="phone" type="tel" value="${reportEsc(p.phone||'')}"></div><div class="field"><label>${L('Correo electrónico','Email')}</label><input name="email" type="email" value="${reportEsc(p.email||'')}"></div></div><div class="field"><label>${L('Dirección','Address')}</label><input name="address" value="${reportEsc(p.address||'')}"></div>${studiesField(p.studies)}`;
}
function pastorsPage(){
  syncPastors();
  let can=canManagePastors(),assigned=pastorsList.filter(p=>churchOfPastor(p.name)).length;
  let rows=pastorsList.map(p=>`<div class="church-row pastor-row"><div class="church-emblem">♙</div><div><b>${reportEsc(p.name)}</b><small>${reportEsc(churchOfPastor(p.name)||L('Sin iglesia asignada','No church assigned'))}${p.phone?' · '+reportEsc(p.phone):''}${p.email?' · '+reportEsc(p.email):''}</small>${p.studies&&p.studies.length?`<small>${L('Estudios','Studies')}: ${reportEsc(studiesText(p.studies))}</small>`:''}</div><button class="inline-actions" data-it7="editPastor|${reportEsc(p.id)}" title="${can?L('Editar','Edit'):L('Ver','View')}">✎</button>${session&&role==='presbitero'&&!churchOfPastor(p.name)?`<button class="inline-actions" data-it7="delPastor|${reportEsc(p.id)}" title="${L('Eliminar pastor sin iglesia','Delete pastor without a church')}">🗑</button>`:''}</div>`).join('');
  return `${pageHead(t('pastors'),L('Datos de los pastores del circuito','Circuit pastors’ data'),can?`<button class="primary" data-it7="newPastor">＋ ${t('newPastor')}</button>`:'')}${stats([['♙',t('pastors'),pastorsList.length,L('registrados','registered')],['⌂',L('Con iglesia','With church'),assigned,L('asignados','assigned')],['◌',L('Sin iglesia','Unassigned'),pastorsList.length-assigned,L('disponibles','available')],['✉',L('Con correo','With email'),pastorsList.filter(p=>p.email).length,L('registrados','registered')]])}<section class="panel"><div class="panel-head"><div><h2>${t('pastors')}</h2><p>${pastorsList.length} · ${L('toca ✎ para ver o editar sus datos','tap ✎ to view or edit their data')}</p></div></div>${rows||`<div class="empty">${t('empty')}</div>`}</section>`;
}
let baseSimplePageE7=simplePage;
simplePage=function(type){return type==='pastors'?pastorsPage():baseSimplePageE7.apply(this,arguments)};
function savePastorFromForm(p,d,isNew){
  let name=String(d.name||'').trim();if(!name)return false;
  if(pastorsList.some(x=>x!==p&&x.name.toLowerCase()===name.toLowerCase())){notify(L('Ya existe un pastor con ese nombre','A pastor with that name already exists'));return false}
  let old=p.name;
  Object.assign(p,{name,idNumber:String(d.idNumber||'').trim(),phone:String(d.phone||'').trim(),email:String(d.email||'').trim(),address:String(d.address||'').trim(),studies:readStudies(document.getElementById('modalForm'))});
  if(!isNew&&name!==old){
    churches.forEach(c=>{if(c[2]===old)c[2]=name});
    subjectTeachers.forEach(a=>{if(a.teacher===old)a.teacher=name});
    itaicCourses.forEach(x=>{if(x.teacher===old)x.teacher=name});
    itaicEnrollmentRequests.forEach(r=>{if(r.pastor===old)r.pastor=name});
    syncTA();
  }
  return true;
}
function newPastorDialog(){
  if(!canManagePastors())return;
  showModalForm(`<h2>${t('newPastor')}</h2><p>${L('Después puedes asignarlo a una iglesia desde la edición de la iglesia.','You can assign him to a church later from the church edit screen.')}</p>${pastorForm({})}`,d=>{
    let p={id:'p-'+Date.now(),name:'',idNumber:'',phone:'',address:'',email:'',studies:[]};
    if(savePastorFromForm(p,d,true)){pastorsList.push(p);notify(L('Pastor agregado ✓','Pastor added ✓'));renderPage()}
  });
}
function editPastorDialog(id){
  let p=pastorsList.find(x=>x.id===id);if(!p)return;
  if(!canManagePastors()){showInfoModal(`<h2>${reportEsc(p.name)}</h2><p>${reportEsc(churchOfPastor(p.name))}</p>${studiesView(p.studies)}`);return}
  showModalForm(`<h2>${L('Datos del pastor','Pastor data')}</h2><p>${reportEsc(churchOfPastor(p.name)||L('Sin iglesia asignada','No church assigned'))}</p>${pastorForm(p)}`,d=>{
    if(savePastorFromForm(p,d,false)){notify(L('Pastor actualizado ✓','Pastor updated ✓'));renderPage()}
  });
}

/* ---------- Iglesias: editar conservando sus datos; el presbítero puede cambiar el pastor ---------- */
editChurch=function(i){
  let c=churches[i];if(!c||role!=='presbitero')return;
  syncPastors();
  let avail=pastorsList.slice();
  showModalForm(`<h2>${L('Editar iglesia','Edit church')}</h2><div class="field"><label>${t('name')}</label><input name="name" required value="${reportEsc(c[0])}"></div><div class="field"><label>${t('address')}</label><input name="address" required value="${reportEsc(c[1])}"></div><div class="field"><label>${L('Pastor asignado','Assigned pastor')}</label><select name="pastor"><option value="">${L('Por asignar','To be assigned')}</option>${avail.map(p=>`<option ${p.name===c[2]?'selected':''}>${reportEsc(p.name)}</option>`).join('')}</select></div>`,d=>{
    let name=String(d.name||'').trim(),old=c[0];if(!name)return;
    if(churches.some((x,j)=>j!==i&&x[0].toLowerCase()===name.toLowerCase())){notify(L('Ya existe una iglesia con ese nombre','A church with that name already exists'));return}
    c[0]=name;c[1]=String(d.address||'').trim();c[2]=d.pastor||'Por asignar';
    if(name!==old){
      if(financeLedgers[old]){financeLedgers[name]=financeLedgers[old];delete financeLedgers[old];financeLedgers[name].church=name}
      if(financeClosures[old]){financeClosures[name]=financeClosures[old];delete financeClosures[old];financeClosures[name].requests.forEach(r=>{r.church=name})}
      members.forEach(m=>{if(m.church===old)m.church=name});
      itaicEnrollmentRequests.forEach(r=>{if(r.church===old)r.church=name});
      if(old===HOME_CHURCH)HOME_CHURCH=name;
    }
    notify(L('Iglesia actualizada ✓','Church updated ✓'));renderPage();
  });
};

/* ---------- Clics ---------- */
document.addEventListener('click',e=>{
  let el=e.target.closest('[data-it7]');if(!el)return;
  e.preventDefault();e.stopImmediatePropagation();
  let a=el.dataset.it7.split('|'),act=a[0];
  if(act==='addStudy'){let list=el.closest('[data-studies]').querySelector('.studies-list');list.insertAdjacentHTML('beforeend',studyRow({}));let ins=list.querySelectorAll('.s-title');ins[ins.length-1].focus()}
  else if(act==='delStudy'){let row=el.closest('.study-row'),list=row.parentNode;row.remove();if(!list.children.length)list.insertAdjacentHTML('beforeend',studyRow({}))}
  else if(act==='viewMember')viewMember(a.slice(1).join('|'));
  else if(act==='newPastor')newPastorDialog();
  else if(act==='editPastor')editPastorDialog(a.slice(1).join('|'));
  else if(act==='delPastor')delPastorAccion(a.slice(1).join('|'));
},true);
let baseRenderPageE7=renderPage;
renderPage=function(){syncPastors();return baseRenderPageE7.apply(this,arguments)};

/* ---------- Datos de ejemplo: pastores y estudios ---------- */
function seedPastors(){
  pastorsList.length=0;
  [['p-1','Rev.','José Martínez','1067412558','310 456 7821','jose.martinez@iglesia.example','Calle 15 # 8-42 · Montería',[['Licenciatura en Teología','Seminario Bíblico del Caribe','2008'],['Maestría en Consejería Pastoral','Universidad Cristiana de Córdoba','2015']]],
   ['p-2','Lic. Pr.','David López','1003221874','312 908 4416','david.lopez@iglesia.example','Carrera 6 # 32-18 · Montería',[['Técnico en Estudios Bíblicos','Instituto Bíblico Betania','2011']]],
   ['p-3','Rev.','Samuel Ríos','1102775309','315 220 7788','samuel.rios@iglesia.example','Calle 41 # 12-05 · Cereté',[['Licenciatura en Teología','Seminario Bíblico del Caribe','2010'],['Diplomado en Liderazgo','Universidad de Córdoba','2018']]],
   ['p-4','Exh.','Andrés Pérez','1064118642','318 774 3095','andres.perez@iglesia.example','Carrera 9 # 20-33 · Lorica',[['Instituto Bíblico','Instituto Bíblico del Sinú','2013']]],
   ['p-5','Lic. Pr.','Luis Fernando Gómez','1070556213','301 662 9054','luis.gomez@iglesia.example','Calle 30 # 14-20 · Sahagún',[['Licenciatura en Teología','Seminario Bíblico del Caribe','2016']]]
  ].forEach(x=>pastorsList.push({id:x[0],title:x[1],baseName:x[2],name:composeName(x[1],x[2]),idNumber:x[3],phone:x[4],email:x[5],address:x[6],studies:x[7].map(y=>({title:y[0],institution:y[1],year:y[2]}))}));
  const st={'Ana Lucía Ríos':[['Licenciatura en Educación Religiosa','Universidad Cristiana de Córdoba','2016']],'Carlos Mario Ortega':[['Técnico en Contabilidad','SENA','2012']],'María Fernanda Gómez':[['Profesional en Educación Infantil','Universidad de Córdoba','2023']]};
  members.forEach(m=>{let k=m.rawName||m.name;if(st[k])m.studies=st[k].map(y=>({title:y[0],institution:y[1],year:y[2]}))});
}

/* ===================== Entrega 8: diezmos automáticos y comparación en pantalla ===================== */
const AUTO_CATS=['Diezmo de diezmos','Diezmo de ofrendas'];
function syncAutoTithes(ledger){
  if(!ledger||!Array.isArray(ledger.transactions))return;
  let manual=ledger.transactions.filter(x=>!AUTO_CATS.includes(x.category));
  ledger.transactions.length=0;manual.forEach(x=>ledger.transactions.push(x));
  let per=ledgerPeriod(ledger),date=`${per}-${String(lastDayOf(per)).padStart(2,'0')}`;
  let sum=cat=>manual.filter(x=>x.type==='income'&&x.category===cat).reduce((n,x)=>n+Number(x.amount),0);
  [['Diezmos','Diezmo de diezmos',L('10% de los diezmos','10% of tithes')],['Ofrendas','Diezmo de ofrendas',L('10% de las ofrendas','10% of offerings')]].forEach(r=>{
    let base=sum(r[0]);
    if(base>0)ledger.transactions.push({type:'expense',category:r[1],description:L('Calculado automáticamente · ','Automatically calculated · ')+r[2],amount:Math.round(base*0.1),date,auto:true});
  });
}
let baseEnsureLedgerE8=ensureLedger;
ensureLedger=function(church){let l=baseEnsureLedgerE8.apply(this,arguments);syncAutoTithes(l);return l};
let baseOpenModalE8=openModal;
openModal=function(type){
  baseOpenModalE8.apply(this,arguments);
  if(type==='movement'&&role==='pastor'){
    let sel=document.querySelector('#modalForm [name=category]');
    if(sel){
      let autoLabels=AUTO_CATS.map(c=>categoryLabel(c));
      let clean=()=>[...sel.options].forEach(o=>{if(AUTO_CATS.includes(o.value)||autoLabels.includes(o.textContent))o.remove()});
      clean();new MutationObserver(clean).observe(sel,{childList:true});
      sel.insertAdjacentHTML('afterend',`<small class="muted">${L('El diezmo de diezmos y el de ofrendas se calculan solos (10%).','Tithe of tithes and of offerings are calculated automatically (10%).')}</small>`);
    }
  }
};

/* ---------- Comparación: primero en pantalla, después se decide generar el informe ---------- */
let cmpState={mode:'m',a:'',b:''};
const compareKind=()=>role==='pastor'?'compare-finance':'circuit-compare-finance';
function compareOptions(mode){
  if(role==='pastor'){let cd=closureData(HOME_CHURCH);return mode==='m'?cd.closed.slice().reverse().map(c=>[c.id,periodLabel(c.id)]):closedYears(HOME_CHURCH).slice().reverse().map(y=>[String(y),String(y)])}
  let mp=circuitPeriods();return mode==='m'?mp.slice().reverse().map(P=>[P,periodLabel(P)]):[...new Set(mp.map(P=>P.slice(0,4)))].reverse().map(y=>[y,y]);
}
const compareScope=()=>role==='pastor'?`${HOME_CHURCH}|${cmpState.mode}|${cmpState.a}|${cmpState.b}`:`${cmpState.mode}|${cmpState.a}|${cmpState.b}`;
function rowsToTable(rows){
  let head=rows[0],body=rows.slice(1);
  return `<table class="data-table compare-table"><thead><tr>${head.map(h=>`<th>${reportEsc(h)}</th>`).join('')}</tr></thead><tbody>${body.map(r=>`<tr class="${r.length>1&&r.slice(1).every(x=>x==='')?'section-row':''}">${r.map((c,i)=>`<td class="${i?'num':''}">${reportEsc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}
function comparePageHtml(){
  let o=compareOptions(cmpState.mode),ok=o.length>1;
  if(!o.some(x=>x[0]===cmpState.a))cmpState.a=ok?o[1][0]:(o[0]?o[0][0]:'');
  if(!o.some(x=>x[0]===cmpState.b)||cmpState.b===cmpState.a)cmpState.b=(o.find(x=>x[0]!==cmpState.a)||[''])[0];
  let opts=v=>o.map(x=>`<option value="${reportEsc(x[0])}" ${x[0]===v?'selected':''}>${reportEsc(x[1])}</option>`).join('');
  let place=role==='pastor'?HOME_CHURCH:t('headerCircuit');
  let rows=ok?reportRows(compareKind(),compareScope()):null;
  return `${pageHead(L('Comparar periodos','Compare periods'),place,`<button class="secondary" data-it8="backFinance">← ${t('finance')}</button><button class="primary" data-it8="compareReport" ${ok?'':'disabled'}>${t('generate')} →</button>`)}<section class="panel"><div class="modal-grid"><div class="field"><label>${L('Comparación','Comparison')}</label><select id="cmpModeSel"><option value="m" ${cmpState.mode==='m'?'selected':''}>${L('Mes con mes','Month vs month')}</option><option value="y" ${cmpState.mode==='y'?'selected':''}>${L('Año con año','Year vs year')}</option></select></div><div></div><div class="field"><label>${L('Periodo base','Base period')}</label><select id="cmpASel">${opts(cmpState.a)}</select></div><div class="field"><label>${L('Comparar con','Compare with')}</label><select id="cmpBSel">${opts(cmpState.b)}</select></div></div></section>${ok?`<section class="table-card">${rowsToTable(rows)}</section>`:`<div class="empty">${L('No hay suficientes periodos para esta comparación','Not enough periods for this comparison')}</div>`}`;
}
function goCompare(){cmpState={mode:'m',a:'',b:''};selectedCourseId='compare';renderPage()}
openCompare=function(church){
  if(closureData(church).closed.length<2&&closedYears(church).length<2){notify(L('Necesitas al menos dos periodos cerrados para comparar','You need at least two closed periods to compare'));return}
  goCompare();
};
openCircuitCompare=function(){
  let mp=circuitPeriods();
  if(mp.length<2&&new Set(mp.map(P=>P.slice(0,4))).size<2){notify(L('Necesitas al menos dos cierres consolidados para comparar','You need at least two consolidated closings to compare'));return}
  goCompare();
};
let baseRenderPageE8=renderPage;
renderPage=function(){
  Object.values(financeLedgers).forEach(syncAutoTithes);
  if(page!=='finance'&&selectedCourseId==='compare')selectedCourseId=null;
  let r=baseRenderPageE8.apply(this,arguments);
  if(page==='finance'&&selectedCourseId==='compare'&&['pastor','tesorero','presbitero'].includes(role)){let c=document.getElementById('content');if(c)c.innerHTML=comparePageHtml()}
  return r;
};
document.addEventListener('click',e=>{
  let el=e.target.closest('[data-it8]');if(!el)return;
  e.preventDefault();e.stopImmediatePropagation();
  let act=el.dataset.it8;
  if(act==='backFinance'){selectedCourseId=null;renderPage()}
  else if(act==='compareReport'&&!el.disabled){let sc=compareScope();openPlainReport(compareKind(),sc,reportTitleFor(compareKind(),sc,''))}
},true);
document.addEventListener('change',e=>{
  let id=e.target&&e.target.id;if(!['cmpModeSel','cmpASel','cmpBSel'].includes(id))return;
  if(id==='cmpModeSel'){cmpState.mode=e.target.value;cmpState.a='';cmpState.b=''}
  else if(id==='cmpASel')cmpState.a=e.target.value;
  else cmpState.b=e.target.value;
  renderPage();
},true);


/* ===================== Entrega 9: ITAIC con filtros previos, Notas y Financiero ===================== */
Object.assign(I.es,{navGrades:'Notas',navMoney:'Financiero'});Object.assign(I.en,{navGrades:'Grades',navMoney:'Financial'});
navInfo.itaicGrades=['✎','navGrades'];navInfo.itaicFinance=['◈','navMoney'];
const ITF_KEYS=['year','campus','subject','student'];
let gradeFilter={year:'',campus:'',subject:'',student:''},moneyFilter={year:'',campus:'',subject:'',student:''},homeFilter={year:'',campus:'',subject:'',student:''};
const ITF_STATE={grade:()=>gradeFilter,money:()=>moneyFilter,home:()=>homeFilter};
const itfScope=f=>'f|'+ITF_KEYS.map(k=>f[k]||'').join('|');
function itfParse(scope){let a=String(scope).split('|');return {year:a[1]||'',campus:a[2]||'',subject:a[3]||'',student:a[4]||''}}
const itfMatch=(x,f)=>(!f.year||x.year===f.year)&&(!f.campus||x.campus===f.campus)&&(!f.subject||x.subjectId===f.subject)&&(!f.student||x.students.includes(f.student));
const itfSections=(f,base)=>(base||visibleSections()).filter(x=>itfMatch(x,f));
function itfOptions(f,base){
  let bySub=base.filter(x=>!f.year||x.year===f.year),subs=[...new Map(bySub.map(x=>[x.subjectId,x])).values()];
  let studs=[...new Set(itfSections({year:f.year,campus:f.campus,subject:f.subject,student:''},base).flatMap(x=>x.students))].sort((a,b)=>studentName(a).localeCompare(studentName(b)));
  return {years:[...new Set(base.map(x=>x.year))].sort(),campuses:[...new Set(base.map(x=>x.campus))],subjects:subs.map(x=>[x.subjectId,`${x.subjectName} · ${t(x.year)}`]),students:studs};
}
function itfFix(f,base){
  for(let i=0;i<2;i++){let o=itfOptions(f,base);
    if(f.year&&!o.years.includes(f.year))f.year='';
    if(f.campus&&!o.campuses.includes(f.campus))f.campus='';
    if(f.subject&&!o.subjects.some(x=>x[0]===f.subject))f.subject='';
    if(f.student&&!o.students.includes(f.student))f.student='';}
  return f;
}
function itfBar(state,f,base,withStudent){
  let o=itfOptions(f,base),sel=(key,label,opts,all)=>`<div class="field"><label>${label}</label><select id="itf-${state}-${key}"><option value="">${all}</option>${opts.map(x=>`<option value="${reportEsc(x[0])}" ${x[0]===f[key]?'selected':''}>${reportEsc(x[1])}</option>`).join('')}</select></div>`;
  return `<section class="panel filter-panel"><div class="filter-bar">${sel('year',L('Año','Year'),o.years.map(y=>[y,t(y)]),L('Todos los años','All years'))}${sel('campus',L('Sede','Campus'),o.campuses.map(c=>[c,c]),L('Todas las sedes','All campuses'))}${sel('subject',L('Materia','Subject'),o.subjects,L('Todas las materias','All subjects'))}${withStudent?sel('student',L('Alumno','Student'),o.students.map(id=>[id,`${studentName(id)}`]),L('Todos los alumnos','All students')):''}<button type="button" class="secondary" data-it9="clear|${state}">${L('Limpiar','Clear')}</button></div></section>`;
}

/* ---------- Pantalla principal del maestro: filtro de sus cursos ---------- */
function teacherFilteredList(){let f=itfFix(homeFilter,teacherCourseList());return teacherCourseList().filter(x=>itfMatch(x,f))}
function homeFilterBar(){return itfBar('home',homeFilter,teacherCourseList(),false)}

/* ---------- Filas de informe con filtros previos ---------- */
function academicRowsF(f){
  let secs=itfSections(f),rows,finals=[];
  if(f.student){
    rows=[[L('Materia','Subject'),L('Sede','Campus'),L('Evaluación','Assessment'),L('Peso','Weight'),L('Nota','Grade')]];
    secs.filter(x=>x.students.includes(f.student)).forEach(x=>{
      (courseAssessments[x.id]||[]).forEach(a=>rows.push([`${x.subjectName} (${t(x.year)})`,x.campus,a.name,a.weight+'%',a.grades[f.student]!==undefined?Number(a.grades[f.student]).toFixed(1):'—']));
      let fin=weightedTotal(x,f.student);rows.push([`${x.subjectName} (${t(x.year)})`,x.campus,L('NOTA FINAL','FINAL GRADE'),'',`${fin.toFixed(2)} · ${resultLabel(fin)}`]);
    });
  }else{
    rows=[[L('Alumno','Student'),L('Documento','ID'),L('Año','Year'),L('Materia','Subject'),L('Sede','Campus'),L('Nota final','Final grade'),L('Resultado','Result')]];
    secs.slice().sort((a,b)=>a.campus.localeCompare(b.campus)||a.year.localeCompare(b.year)||a.subjectName.localeCompare(b.subjectName)).forEach(x=>{
      x.students.slice().sort((a,b)=>studentName(a).localeCompare(studentName(b))).forEach(id=>{let g=weightedTotal(x,id);finals.push(g);rows.push([studentName(id),id,t(x.year),x.subjectName,x.campus,g.toFixed(2),resultLabel(g)])});
    });
    if(finals.length)rows.push(['','','','',L('Promedio','Average'),(finals.reduce((a,b)=>a+b,0)/finals.length).toFixed(2),`${finals.filter(passed).length}/${finals.length} ${L('aprueban','pass')}`]);
  }
  if(rows.length===1)rows.push([L('Sin registros para este filtro','No records for this filter')]);
  return rows;
}
function moneyStudents(f){
  let ids;
  if(f.subject||f.student||!itaicReadAll())ids=[...new Set(itfSections(f).flatMap(x=>x.students))];
  else ids=[...new Set(itaicCourses.filter(c=>(!f.year||c.year===f.year)&&(!f.campus||c.campus===f.campus)).flatMap(c=>c.students))];
  return ids.sort((a,b)=>studentName(a).localeCompare(studentName(b))).map(id=>{
    let c=itaicCourses.find(x=>x.students.includes(id))||{},p=paymentFor(id);
    return {id,name:studentName(id),year:c.year?t(c.year):'—',yearKey:c.year||'',campus:c.campus||'—',due:p.due,paid:p.paid};
  });
}
function financeTableRows(f){
  let list=moneyStudents(f);
  let rows=[[L('Alumno','Student'),L('Documento','ID'),L('Año','Year'),L('Sede','Campus'),L('Valor anual','Annual tuition'),L('Abonado','Paid'),L('Saldo','Balance'),L('Estado','Status')]];
  list.forEach(r=>rows.push([r.name,r.id,r.year,r.campus,money(r.due),money(r.paid),money(r.due-r.paid),r.paid>=r.due?t('paymentFullyPaid'):t('paymentPartial')]));
  if(list.length){let d=list.reduce((n,r)=>n+r.due,0),p=list.reduce((n,r)=>n+r.paid,0);rows.push([L('TOTAL','TOTAL'),String(list.length)+' '+L('alumnos','students'),'','',money(d),money(p),money(d-p),`${list.filter(r=>r.paid>=r.due).length} ${L('al día','paid up')}`])}
  else rows.push([L('Sin registros para este filtro','No records for this filter')]);
  return rows;
}
let baseItaicReportRowsE9=itaicReportRows;
itaicReportRows=function(kind,scope){
  if(String(scope).startsWith('f|')){let f=itfParse(scope);return kind==='itaic-finance'?financeTableRows(f):academicRowsF(f)}
  return baseItaicReportRowsE9.apply(this,arguments);
};
let baseScopeLabelE9=scopeLabel;
scopeLabel=function(scope){
  if(!String(scope).startsWith('f|'))return baseScopeLabelE9.apply(this,arguments);
  let f=itfParse(scope),parts=[];
  if(f.year)parts.push(t(f.year));if(f.campus)parts.push(f.campus);
  if(f.subject){let sub=itaicSubjects.find(x=>x.id===f.subject);parts.push(sub?sub.name:f.subject)}
  if(f.student)parts.push(`${studentName(f.student)} (${f.student})`);
  return parts.length?parts.join(' · '):L('General','General');
};

/* ---------- Páginas Notas y Financiero ---------- */
const plainTable=rows=>`<table class="data-table plain-table"><thead><tr>${rows[0].map(h=>`<th>${reportEsc(h)}</th>`).join('')}</tr></thead><tbody>${rows.slice(1).map(r=>`<tr class="${/NOTA FINAL|FINAL GRADE/.test(String(r[2]))?'section-row':''}">${r.map(c=>`<td>${reportEsc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const scopeNote=()=>itaicReadAll()?L('Todas las sedes','All campuses'):L('Solo tus materias y alumnos asignados','Only your assigned subjects and students');
function itaicGradesPage(){
  let base=visibleSections(),f=itfFix(gradeFilter,base),rows=academicRowsF(f),secs=itfSections(f,base);
  let finals=[];if(!f.student)secs.forEach(x=>x.students.forEach(id=>finals.push(weightedTotal(x,id))));
  let studs=new Set(secs.flatMap(x=>x.students)),avg=finals.length?(finals.reduce((a,b)=>a+b,0)/finals.length).toFixed(2):'—';
  let st=f.student?[['♙',L('Alumno','Student'),1,studentName(f.student)],['▣',L('Materias','Subjects'),secs.filter(x=>x.students.includes(f.student)).length,L('que cursa','enrolled')]]:[['♙',t('students'),studs.size,L('en el filtro','in the filter')],['▣',L('Materias','Subjects'),new Set(secs.filter(x=>x.students.length).map(x=>x.subjectId)).size,L('con alumnos','with students')],['✎',L('Promedio','Average'),avg,L('nota final','final grade')],['✓',L('Aprobación','Pass rate'),finals.length?Math.round(finals.filter(passed).length/finals.length*100)+'%':'—',`≥ ${itaicSettings.passMin.toFixed(1)}`]];
  return `${pageHead(L('Notas','Grades'),scopeNote(),`<button class="primary" data-it9="gradesReport">${t('generate')} →</button>`)}${itfBar('grade',f,base,true)}${stats(st)}<section class="table-card">${plainTable(rows)}</section>`;
}
itaicFinancePage=function(){
  let base=visibleSections(),f=itfFix(moneyFilter,base),list=moneyStudents(f),due=list.reduce((n,r)=>n+r.due,0),paid=list.reduce((n,r)=>n+r.paid,0),ok=list.filter(r=>r.paid>=r.due).length;
  let can=false; /* los abonos los registra el maestro desde su libreta */
  return `${pageHead(L('Financiero','Financial'),scopeNote(),`<button class="primary" data-it9="moneyReport">${t('generate')} →</button>`)}${itfBar('money',f,base,true)}${stats([['◈',t('totalCollected'),money(paid),t('paid')],['◌',t('outstanding'),money(due-paid),t('owed')],['✓',t('paidAccounts'),ok,t('paymentFullyPaid')],['!',t('owingAccounts'),list.length-ok,t('paymentPartial')]])}<section class="table-card"><table class="data-table plain-table"><thead><tr><th>${t('student')}</th><th>${L('Año','Year')}</th><th>${L('Sede','Campus')}</th><th>${t('tuition')}</th><th>${t('paid')}</th><th>${t('owed')}</th><th>${t('paymentStatus')}</th>${can?'<th></th>':''}</tr></thead><tbody>${list.map(r=>{let bal=r.due-r.paid;return `<tr><td><strong>${reportEsc(r.name)}</strong></td><td>${reportEsc(r.year)}</td><td>${reportEsc(r.campus)}</td><td>${money(r.due)}</td><td>${money(r.paid)}</td><td>${money(bal)}</td><td><span class="status ${bal>0?'pending':''}">${bal>0?t('paymentPartial'):t('paymentFullyPaid')}</span></td>${can?`<td>${bal>0?`<button class="secondary" data-payment-student="${reportEsc(r.id)}">${t('markPayment')}</button>`:''}</td>`:''}</tr>`}).join('')||`<tr><td colspan="${can?8:7}" class="empty">${L('Sin registros para este filtro','No records for this filter')}</td></tr>`}</tbody></table></section>`;
};

/* ---------- Navegación desde botones antiguos ---------- */
function goItaicPage(p,preset){
  if(preset){let f={year:preset.year,campus:preset.campus,subject:preset.subjectId,student:''};if(p==='itaicGrades')gradeFilter=f;else moneyFilter=f}
  page=p;selectedCourseId=null;renderNav();renderPage();
}
let baseOpenReportBuilderE9=openReportBuilder;
openReportBuilder=function(kind){
  if(!String(kind).startsWith('itaic'))return baseOpenReportBuilderE9.apply(this,arguments);
  let allowed=['itaic','presbitero','maestro'].includes(role)||(role==='pastor'&&teacherCourseList().length>0);
  if(!allowed)return baseOpenReportBuilderE9.apply(this,arguments);
  goItaicPage(kind==='itaic-finance'?'itaicFinance':'itaicGrades');
};
document.addEventListener('click',e=>{
  let el=e.target.closest('[data-it9]');if(!el)return;
  e.preventDefault();e.stopImmediatePropagation();
  let a=el.dataset.it9.split('|'),act=a[0];
  if(act==='goGrades'||act==='goMoney'){let sec=sections().find(x=>x.id===a.slice(1).join('|'));goItaicPage(act==='goGrades'?'itaicGrades':'itaicFinance',sec)}
  else if(act==='gradesReport'){let sc=itfScope(itfFix(gradeFilter,visibleSections()));openPlainReport('itaic-secretary',sc,`${L('Informe de notas','Grades report')} · ${scopeLabel(sc)}`)}
  else if(act==='moneyReport'){let sc=itfScope(itfFix(moneyFilter,visibleSections()));openPlainReport('itaic-finance',sc,`${L('Informe financiero ITAIC','ITAIC financial report')} · ${scopeLabel(sc)}`)}
  else if(act==='clear'){let f=ITF_STATE[a[1]]();ITF_KEYS.forEach(k=>{f[k]=''});renderPage()}
},true);
document.addEventListener('change',e=>{
  let id=e.target&&e.target.id,m=/^itf-(grade|money|home)-(year|campus|subject|student)$/.exec(id||'');if(!m)return;
  let f=ITF_STATE[m[1]]();f[m[2]]=e.target.value;renderPage();
},true);

(function(){let lo=document.getElementById('logout');if(lo)lo.addEventListener('click',()=>{[gradeFilter,moneyFilter,homeFilter].forEach(f=>ITF_KEYS.forEach(k=>{f[k]=''}))})})();


/* ===================== Entrega 10: Word real (.docx) ===================== */
const DOCX_COLOR='16406F';
const xmlEsc=v=>String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
function docxRun(text,o){o=o||{};return `<w:r><w:rPr>${o.b?'<w:b/>':''}${o.color?`<w:color w:val="${o.color}"/>`:''}${o.sz?`<w:sz w:val="${o.sz}"/>`:''}</w:rPr><w:t xml:space="preserve">${xmlEsc(text)}</w:t></w:r>`}
function docxPara(runs,o){o=o||{};return `<w:p><w:pPr>${o.border?`<w:pBdr>${o.border==='top'?'<w:top':'<w:bottom'} w:val="single" w:sz="8" w:space="4" w:color="${DOCX_COLOR}"/></w:pBdr>`:''}<w:spacing w:before="${o.before||0}" w:after="${o.after==null?80:o.after}"/>${o.jc?`<w:jc w:val="${o.jc}"/>`:''}</w:pPr>${runs}</w:p>`}
const isNumericCell=v=>/^[-+]?\$?\s?[\d.,]+%?$/.test(String(v).trim());
function docxCell(text,w,o){
  o=o||{};
  return `<w:tc><w:tcPr><w:tcW w:w="${w}" w:type="dxa"/>${o.fill?`<w:shd w:val="clear" w:color="auto" w:fill="${o.fill}"/>`:''}<w:vAlign w:val="center"/></w:tcPr>${docxPara(docxRun(text,{b:o.b,color:o.color,sz:o.sz||19}),{jc:o.jc,after:0,before:0})}</w:tc>`;
}
function buildDocxZip(kind,scope){
  if(typeof JSZip==='undefined')throw new Error('JSZip no disponible');
  let title=reportTitleFor(kind,scope,kind.endsWith('finance')||kind==='finance'?t('financialReportTitle'):t('generalReportTitle')),headers=reportHeader(kind,scope),rows=reportRows(kind,scope);
  rows=rows.map(r=>r.map((v,ci)=>(kind==='finance'||kind==='period-finance')&&ci===r.length-1&&typeof v==='number'?`$${v.toLocaleString('es-CO')}`:String(v==null?'':v)));
  let cols=Math.max.apply(null,rows.map(r=>r.length)),landscape=cols>=6,total=landscape?14838:9026;
  let weights=[];for(let c=0;c<cols;c++){let m=Math.max.apply(null,rows.map((r,ri)=>{let k=rowKind(r,ri),n=String(r[c]||'').length;return k==='sec'?0:k==='head'?Math.min(n,16):n}));weights.push(Math.min(Math.max(m,6),42))}
  let sw=weights.reduce((a,b)=>a+b,0),widths=weights.map(w=>Math.floor(total*w/sw));
  let numeric=[];for(let c=0;c<cols;c++){let body=rows.filter((r,ri)=>{let k=rowKind(r,ri);return k!=='head'&&k!=='sec'}).map(r=>r[c]).filter(v=>v!==undefined&&v!==''),n=body.filter(isNumericCell).length;numeric.push(c>0&&body.length>0&&n/body.length>=0.6)}
  let borders=['top','left','bottom','right','insideH','insideV'].map(k=>`<w:${k} w:val="single" w:sz="4" w:space="0" w:color="CDD5E0"/>`).join('');
  let tbl=`<w:tbl><w:tblPr><w:tblW w:w="${total}" w:type="dxa"/><w:tblBorders>${borders}</w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar><w:top w:w="60" w:type="dxa"/><w:left w:w="100" w:type="dxa"/><w:bottom w:w="60" w:type="dxa"/><w:right w:w="100" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>${widths.map(w=>`<w:gridCol w:w="${w}"/>`).join('')}</w:tblGrid>`;
  rows.forEach((r,ri)=>{
    let cells=[];
    let rk=rowKind(r,ri),section=rk==='sec',totalRow=rk==='tot';
    for(let c=0;c<cols;c++){
      let v=r[c]===undefined?'':r[c],o={jc:numeric[c]?'right':undefined};
      if(rk==='head'){o.fill=DOCX_COLOR;o.color='FFFFFF';o.b=true}
      else if(section){o.fill='EEF2F8';o.b=true;o.color=DOCX_COLOR}
      else if(totalRow){o.b=true;o.fill='F3F6FA'}
      cells.push(docxCell(v,widths[c],o));
    }
    tbl+=`<w:tr>${rk==='head'&&ri===0?'<w:trPr><w:tblHeader/></w:trPr>':''}${cells.join('')}</w:tr>`;
  });
  tbl+='</w:tbl>';
  let logoNs='xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"';
  let logoRun=`<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="640080" cy="640080"/><wp:docPr id="1" name="Logo AIC"/><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="0" name="logo.png"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="rIdLogo"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="640080" cy="640080"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`;
  let none=['top','left','bottom','right','insideH','insideV'].map(k=>`<w:${k} w:val="nil"/>`).join('');
  let head=`<w:tbl><w:tblPr><w:tblW w:w="${total}" w:type="dxa"/><w:tblBorders>${none}</w:tblBorders><w:tblLayout w:type="fixed"/></w:tblPr><w:tblGrid><w:gridCol w:w="1200"/><w:gridCol w:w="${total-1200}"/></w:tblGrid><w:tr><w:tc><w:tcPr><w:tcW w:w="1200" w:type="dxa"/></w:tcPr>${docxPara(logoRun,{after:0})}</w:tc><w:tc><w:tcPr><w:tcW w:w="${total-1200}" w:type="dxa"/><w:vAlign w:val="center"/></w:tcPr>${docxPara(docxRun(headers[0],{b:true,color:DOCX_COLOR,sz:26}),{after:20})}${docxPara(docxRun(headers[1],{sz:20}),{after:20})}${headers[2]?docxPara(docxRun(headers[2],{sz:20}),{after:0}):''}</w:tc></w:tr></w:tbl>`;
  let date=`${t('reportingPeriod')}: ${new Date().toLocaleDateString(lang==='es'?'es-CO':'en-US')}`;
  let body=head+docxPara('',{border:'bottom',after:120})+docxPara(docxRun(title,{b:true,sz:34,color:DOCX_COLOR}),{before:120,after:60})+docxPara(docxRun(date,{sz:19,color:'5F6E82'}),{after:200})+tbl+docxPara(docxRun(`${t('headerAic')} · ${t('headerCircuit')}`,{sz:17,color:'5F6E82'}),{before:320,after:0,border:'top'});
  let sect=landscape?'<w:sectPr><w:pgSz w:w="16838" w:h="11906" w:orient="landscape"/><w:pgMar w:top="1134" w:right="1000" w:bottom="1134" w:left="1000" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr>':'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1440" w:bottom="1134" w:left="1440" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr>';
  let doc=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" ${logoNs}><w:body>${body}${sect}</w:body></w:document>`;
  let zip=new JSZip();
  zip.file('[Content_Types].xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>');
  zip.file('_rels/.rels','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>');
  zip.file('word/_rels/document.xml.rels','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rIdStyles" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/><Relationship Id="rIdLogo" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/logo.png"/></Relationships>');
  zip.file('word/styles.xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri" w:eastAsia="Calibri"/><w:sz w:val="21"/><w:lang w:val="es-CO"/></w:rPr></w:rPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style></w:styles>');
  zip.file('word/document.xml',doc);
  let logo=String(window.AIC_REPORT_LOGO||''),m=/^data:image\/png;base64,(.+)$/.exec(logo);
  if(m)zip.file('word/media/logo.png',m[1],{base64:true});
  else zip.file('word/media/logo.png','iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',{base64:true});
  return zip;
}
function downloadBlob(blob,name){name=uniqueFileName(name);let url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
function exportDocx(kind,scope,title,safeTitle){
  try{
    buildDocxZip(kind,scope).generateAsync({type:'blob',mimeType:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'}).then(blob=>{downloadBlob(blob,`${safeTitle}.docx`);notify(t('reportGenerated'))}).catch(err=>{console.error(err);notify(L('No se pudo generar el documento Word','Could not generate the Word document'))});
  }catch(err){console.error(err);notify(L('No se pudo generar el documento Word','Could not generate the Word document'))}
}


/* ===================== Entrega 11: títulos y pastores con varias iglesias ===================== */
const TITLES=[['Laic.','Laico'],['Exh.','Exhortador'],['Lic. Pd.','Licenciado predicador'],['Lic. Pr.','Licenciado pastor'],['Rev.','Reverendo']];
const DEMO_TITLES={'Ana Lucía Ríos':'Lic. Pd.','Carlos Mario Ortega':'Exh.','María Fernanda Gómez':'Laic.','Luis Alberto Mendoza':'Laic.','Rosa Elena Martínez':'Laic.','Pedro Pablo Castro':'Exh.','Daniela Andrea Suárez':'Laic.','Jorge Iván Salcedo':'Laic.','Marta Lucía Herrera':'Laic.','Andrés Felipe Cogollo':'Lic.','Paola Andrea Ruiz':'Laic.','Camilo Andrés Pastrana':'Laic.','Gladys Stella Berrío':'Laic.','Wilson Darío Pacheco':'Exh.','Karen Julieth Lozano':'Laic.','Brayan Stiven Doria':'Laic.'};
function titleField(sel,required){
  return `<div class="field"><label>${L('Título','Title')}${required?' *':''}</label><select name="title" ${required?'required':''}><option value="">${required?L('Selecciona el título','Select the title'):L('Sin título','No title')}</option>${TITLES.map(x=>`<option value="${x[0]}" ${x[0]===sel?'selected':''}>${x[1]} (${x[0]})</option>`).join('')}</select></div>`;
}
function stripTitle(name){
  let s=String(name||'').trim();
  for(let i=0;i<TITLES.length;i++)if(s.startsWith(TITLES[i][0]+' '))return {title:TITLES[i][0],base:s.slice(TITLES[i][0].length+1)};
  let m=/^Pr\.\s+(.*)$/.exec(s);return {title:'',base:m?m[1]:s};
}
const composeName=(title,base)=>(title?title+' ':'')+String(base||'').trim();
const memberBase=m=>m.rawName!==undefined?m.rawName:stripTitle(m.name).base;
function pastorName(){
  if(session&&session.perfil){let q=pastorsList.find(x=>x.idNumber===String(session.perfil.cedula||''));return q?q.name:(session.perfil.nombre||'')}
  let p=pastorsList.find(x=>x.id==='p-1');return p?p.name:((churches[0]||[])[2]||'')
}
function maestraName(){let m=members.find(x=>(x.rawName||x.name)==='Ana Lucía Ríos');return m?m.name:'Ana Lucía Ríos'}
const homeRow=()=>churches.find(c=>c[0]===HOME_CHURCH)||churches[0]||['','','','0'];
const pastorChurches=()=>churches.filter(c=>c[2]===pastorName());
function ensureHome(){
  if(role!=='pastor')return;
  let list=pastorChurches();
  if(list.length&&!list.some(c=>c[0]===HOME_CHURCH))HOME_CHURCH=list[0][0];
  else if(!list.length&&!session&&!churches.some(c=>c[0]===HOME_CHURCH))HOME_CHURCH=(churches[0]||[''])[0];
}

/* ---------- Pastores: título obligatorio ---------- */
pastorForm=function(p){
  let sp=p.title!==undefined?{title:p.title,base:p.baseName!==undefined?p.baseName:stripTitle(p.name).base}:stripTitle(p.name||'');
  return `<div class="modal-grid">${titleField(sp.title,true)}<div class="field"><label>${t('name')} *</label><input name="name" required value="${reportEsc(sp.base||'')}"></div><div class="field"><label>${L('Cédula','ID number')}</label><input name="idNumber" value="${reportEsc(p.idNumber||'')}"></div><div class="field"><label>${L('Teléfono','Phone')}</label><input name="phone" type="tel" value="${reportEsc(p.phone||'')}"></div><div class="field"><label>${L('Correo electrónico','Email')}</label><input name="email" type="email" value="${reportEsc(p.email||'')}"></div></div><div class="field"><label>${L('Dirección','Address')}</label><input name="address" value="${reportEsc(p.address||'')}"></div>${studiesField(p.studies)}`;
};
savePastorFromForm=function(p,d,isNew){
  let base=String(d.name||'').trim(),title=String(d.title||'').trim();
  if(!base)return false;
  if(!title){notify(L('Selecciona el título del pastor','Select the pastor’s title'));return false}
  let name=composeName(title,base),old=p.name;
  if(pastorsList.some(x=>x!==p&&x.name.toLowerCase()===name.toLowerCase())){notify(L('Ya existe un pastor con ese nombre','A pastor with that name already exists'));return false}
  Object.assign(p,{title,baseName:base,name,idNumber:String(d.idNumber||'').trim(),phone:String(d.phone||'').trim(),email:String(d.email||'').trim(),address:String(d.address||'').trim(),studies:readStudies(document.getElementById('modalForm'))});
  if(!isNew&&name!==old){
    churches.forEach(c=>{if(c[2]===old)c[2]=name});
    subjectTeachers.forEach(a=>{if(a.teacher===old)a.teacher=name});
    itaicCourses.forEach(x=>{if(x.teacher===old)x.teacher=name});
    itaicEnrollmentRequests.forEach(r=>{if(r.pastor===old)r.pastor=name});
    syncTA();
  }
  return true;
};

/* ---------- Miembros: título opcional al registrar y editar ---------- */
let baseOpenModalE11=openModal;
openModal=function(type){
  baseOpenModalE11.apply(this,arguments);
  if(type==='member'&&role==='pastor'){
    let form=document.getElementById('modalForm'),grid=form&&form.querySelector('.modal-grid');
    if(grid){
      grid.insertAdjacentHTML('afterbegin',titleField('',false));
      let prev=form.onsubmit;
      form.onsubmit=function(e){
        let ttl=form.querySelector('[name=title]').value,raw=String(form.querySelector('[name=name]').value||'').trim(),n0=members.length;
        let r=prev?prev.call(this,e):undefined;
        if(members.length>n0){let m=members[0];m.rawName=raw;m.title=ttl;m.name=composeName(ttl,raw)}
        return r;
      };
    }
  }
};
editMember=function(id){
  let m=members.find(x=>x.id===id);if(!m||role!=='pastor')return;
  showModalForm(`<h2>${L('Editar miembro','Edit member')}</h2><p>${reportEsc(m.name)}</p><div class="modal-grid">${titleField(m.title||stripTitle(m.name).title,false)}<div class="field"><label>${t('name')}</label><input name="name" required value="${reportEsc(memberBase(m))}"></div><div class="field"><label>${t('document')}</label><input name="id" required value="${reportEsc(m.id)}"></div><div class="field"><label>${t('age')}</label><input name="age" type="number" min="0" required value="${m.age}"></div><div class="field"><label>${t('sex')}</label><select name="sex"><option ${m.sex==='Femenino'?'selected':''}>Femenino</option><option ${m.sex==='Masculino'?'selected':''}>Masculino</option></select></div><div class="field"><label>${t('civil')}</label><select name="civil">${['Soltero','Casado','Unión libre','No aplica'].map(c=>`<option ${m.civil===c?'selected':''}>${c}</option>`).join('')}</select></div><div class="field"><label>${t('baptism')}</label><select name="baptized"><option value="true" ${m.baptized?'selected':''}>${t('yes')}</option><option value="false" ${m.baptized?'':'selected'}>${t('no')}</option></select></div>${assocField(m.assoc||'')}</div>${studiesField(m.studies)}`,d=>{
    let base=String(d.name||'').trim(),newId=String(d.id||'').trim();if(!base||!newId)return;
    if(newId!==m.id&&members.some(x=>x.id===newId)){notify(L('Ya existe un miembro con ese documento','A member with that ID already exists'));return}
    let title=String(d.title||'').trim(),newName=composeName(title,base),oldName=m.name;
    if(newId!==m.id)renameMemberId(m.id,newId);
    Object.assign(m,{name:newName,rawName:base,title,id:newId,age:Number(d.age),sex:d.sex,civil:d.civil,baptized:d.baptized==='true',assoc:d.assoc||'',studies:readStudies(document.getElementById('modalForm'))});
    if(newName!==oldName){
      subjectTeachers.forEach(a=>{if(a.teacher===oldName)a.teacher=newName});
      itaicCourses.forEach(x=>{if(x.teacher===oldName)x.teacher=newName});
      syncTA();
    }
    notify(L('Miembro actualizado ✓','Member updated ✓'));renderPage();
  });
  let form=document.getElementById('modalForm');
  wireAssocSuggestion(form,true);
  let prev=form.onsubmit;
  form.onsubmit=function(e){let sel=form.querySelector('[name=assoc]');if(sel&&!sel.value){e.preventDefault();notify(L('Selecciona la asociación del miembro','Select the member’s association'));return false}return prev?prev.call(this,e):undefined};
};

/* ---------- Pastor con varias iglesias: selector de iglesia en el panel ---------- */
let baseRenderNavE11=renderNav;
renderNav=function(){
  ensureHome();
  baseRenderNavE11.apply(this,arguments);
  let nav=document.getElementById('navigation');
  if(role==='pastor'&&nav){
    let list=pastorChurches();
    if(list.length>1)nav.insertAdjacentHTML('afterbegin',`<div class="church-switch"><span>${L('Iglesia','Church')}</span><div>${list.map(c=>`<button type="button" class="chip${c[0]===HOME_CHURCH?' active':''}" data-it11="church|${reportEsc(c[0])}">${reportEsc(c[0].replace(/^Iglesia\s+/,''))}</button>`).join('')}</div></div>`);
  }
};
let baseRenderPageE11=renderPage;
renderPage=function(){ensureHome();return baseRenderPageE11.apply(this,arguments)};
document.addEventListener('click',e=>{
  let el=e.target.closest('[data-it11]');if(!el)return;
  e.preventDefault();e.stopImmediatePropagation();
  let a=el.dataset.it11.split('|');
  if(a[0]==='church'&&role==='pastor'){
    let name=a.slice(1).join('|');
    if(pastorChurches().some(c=>c[0]===name)&&name!==HOME_CHURCH){
      HOME_CHURCH=name;filter='';selectedCourseId=null;
      let sb=document.getElementById('sidebar');if(sb)sb.classList.remove('open');
      renderNav();renderPage();notify(`${L('Iglesia activa','Active church')}: ${name}`);
    }
  }
},true);


/* ===================== Modo de color: automático, claro u oscuro (solo iconos) ===================== */
const THEME_KEY='aic-theme';
const THEME_ICONS={
  auto:'<span class="theme-a">A</span>',
  light:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M18.7 5.3L17 7M7 17l-1.7 1.7"/></svg>',
  dark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.6 8.6 0 0 1 9.8 3.5a8.6 8.6 0 1 0 10.7 10.7z"/></svg>'
};
const THEME_NAMES={auto:['Modo automático','Automatic mode'],light:['Modo claro','Light mode'],dark:['Modo oscuro','Dark mode']};
function themeMode(){try{let m=localStorage.getItem(THEME_KEY);return m==='light'||m==='dark'?m:'auto'}catch(e){return 'auto'}}
function applyTheme(mode,save){
  let root=document.documentElement;
  if(mode==='auto')root.removeAttribute('data-theme');else root.setAttribute('data-theme',mode);
  if(save!==false){try{localStorage.setItem(THEME_KEY,mode)}catch(e){}}
  document.querySelectorAll('.theme-toggle').forEach(b=>{b.innerHTML=THEME_ICONS[mode];b.setAttribute('aria-label',THEME_NAMES[mode][lang==='es'?0:1]);b.dataset.mode=mode});
  try{let sb=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.SystemBars;if(sb&&typeof sb.setStyle==='function')sb.setStyle({style:mode==='auto'?'DEFAULT':mode==='dark'?'DARK':'LIGHT'})}catch(e){}
}
function cycleTheme(){applyTheme({auto:'light',light:'dark',dark:'auto'}[themeMode()])}
document.addEventListener('click',e=>{if(e.target.closest('.theme-toggle')){e.preventDefault();cycleTheme()}},true);
applyTheme(themeMode(),false);


/* ===================== Entrega 13: menús desplegables, menos repeticiones y pantallas por pestañas ===================== */
let navOpen='',navAutoPage='';
function groupNav(nav,parent,kids,key){
  if(!parent||!kids.length)return;
  let wrap=document.createElement('div');wrap.className='nav-children';wrap.dataset.group=key;
  kids.forEach(k=>wrap.appendChild(k));
  parent.insertAdjacentElement('afterend',wrap);
  parent.classList.add('nav-parent');
  parent.insertAdjacentHTML('beforeend','<span class="nav-chevron" aria-hidden="true">›</span>');
  if((page===key||kids.some(k=>k.dataset.page===page))&&navAutoPage!==page)navOpen=key;
  wrap.classList.toggle('open',navOpen===key);parent.classList.toggle('open',navOpen===key);
}
let baseRenderNavE13=renderNav;
renderNav=function(){
  baseRenderNavE13.apply(this,arguments);
  let nav=document.getElementById('navigation');if(!nav)return;
  // Secretaría: asociaciones
  let secKey=role==='pastor'?'members':['secretario','presbitero'].includes(role)?'secretary':null;
  if(secKey)groupNav(nav,nav.querySelector(`.nav-item[data-page="${secKey}"]`),[...nav.querySelectorAll('.nav-sub[data-assoc]')],secKey);
  // ITAIC: Notas y Financiero
  let itaic=nav.querySelector('.nav-item[data-page="itaic"]');
  if(itaic){
    let kids=['itaicGrades','itaicFinance'].map(k=>nav.querySelector(`.nav-item[data-page="${k}"]`)).filter(Boolean);
    kids.forEach(k=>{k.classList.add('nav-sub');let ic=k.querySelector('.nav-icon');if(ic)ic.textContent='•'});
    groupNav(nav,itaic,kids,'itaic');
  }
  navAutoPage=page;
};
let navEl=document.getElementById('navigation');
if(navEl)navEl.addEventListener('click',e=>{
  let ch=e.target.closest('.nav-chevron');
  if(ch){e.preventDefault();e.stopImmediatePropagation();let key=ch.closest('.nav-parent').dataset.page;navOpen=navOpen===key?'':key;renderNav();return}
  let par=e.target.closest('.nav-parent');if(par)navOpen=par.dataset.page;
},true);

/* ---------- Dashboard del maestro: resumen compacto (el detalle está en Mis cursos, Notas y Financiero) ---------- */
teacherDashboard=function(){
  let courses=teacherFilteredList(),students=[...new Set(courses.flatMap(c=>c.students))],nAssess=courses.reduce((n,c)=>n+(courseAssessments[c.id]||[]).length,0);
  let avg=c=>{let v=c.students.map(id=>weightedTotal(c,id));return v.length?(v.reduce((a,b)=>a+b,0)/v.length).toFixed(2):'—'};
  return `${pageHead(L('Panel de maestro','Teacher dashboard'),t('teacherWelcome'))}${homeFilterBar()}${stats([['▣',t('myCourses'),courses.length,L('Cursos asignados','Assigned courses')],['♙',t('students'),students.length,L('Estudiantes de mis grupos','Students in my groups')],['✎',t('grades'),nAssess,L('Evaluaciones en mis cursos','Assessments in my courses')]])}<section class="panel"><div class="panel-head"><div><h2>${L('Mis materias','My subjects')}</h2><p>${L('Toca una materia para abrir su libreta.','Tap a subject to open its gradebook.')}</p></div></div>${courses.map(c=>`<div class="church-row"><div class="church-emblem">▣</div><div><b>${reportEsc(c.subjectName)} · ${t(c.year)}</b><small>${reportEsc(c.campus)} · ${c.students.length} ${t('students').toLowerCase()} · ${L('promedio','average')} ${avg(c)}</small></div><button class="text-link" data-open-course="${reportEsc(c.id)}">→</button></div>`).join('')||`<div class="empty">${t('noAssignedCourses')}</div>`}</section>`;
};

/* ---------- Pantallas largas organizadas en pestañas ---------- */
const TAB_STATE={};
function tabDefs(kids){
  if(page==='finance'&&selectedCourseId!=='compare'){
    if(role==='pastor')return {defs:[['summary',L('Resumen','Summary')],['moves',L('Movimientos','Transactions')],['periods',L('Cierres','Closings')]],anchor:kids.find(e=>e.matches('.page-head')),
      assign:el=>el.matches('.summary-band,.grid-2')?'summary':el.matches('.table-card')?'moves':el.matches('.period-panel')?'periods':null};
    if(['tesorero','presbitero'].includes(role)){
      let seen=false;
      return {defs:[['summary',L('Resumen','Summary')],['churches',L('Iglesias','Churches')],['periods',L('Cierres','Closings')]],anchor:kids.find(e=>e.matches('.page-head')),badge:{periods:role==='presbitero'?pendingRequests().length:0},
        assign:el=>{if(el.matches('.summary-band')){seen=true;return 'summary'}if(el.matches('.circuit-panel'))return 'periods';if(el.matches('.table-card'))return 'churches';if(el.matches('section.panel'))return seen?'summary':'periods';return null}};
    }
  }
  if(page==='itaic'&&['itaic','presbitero'].includes(role)){
    let n=-1;
    return {defs:[['subjects',L('Materias','Subjects')],['teachers',L('Maestros','Teachers')],['courses',L('Cursos','Courses')],['setup',L('Sedes y valores','Campuses & values')],['requests',L('Solicitudes','Requests')]],anchor:kids.find(e=>e.matches('.stats-grid')),badge:{requests:itaicEnrollmentRequests.filter(r=>/pend/i.test(String(r.status))).length},
      assign:el=>{if(el.matches('section.panel')){n++;return ['subjects','teachers','courses','setup','setup','requests'][n]||'requests'}return null}};
  }
  return null;
}
function applyTabs(){
  let c=document.getElementById('content');if(!c)return;
  let kids=[...c.children],cfg=tabDefs(kids);if(!cfg||!cfg.anchor)return;
  let key=role+'|'+page,panes={},groups=[];
  cfg.defs.forEach(d=>{let p=document.createElement('div');p.className='tab-pane';p.dataset.pane=d[0];panes[d[0]]=p});
  kids.forEach(el=>{let g=cfg.assign(el);if(g&&panes[g])groups.push([el,g])});
  let bar=document.createElement('div');bar.className='tab-bar';
  bar.innerHTML=cfg.defs.map(d=>{let n=(cfg.badge&&cfg.badge[d[0]])||0;return `<button type="button" class="tab" data-tab="${d[0]}">${d[1]}${n?`<span class="tab-badge">${n}</span>`:''}</button>`}).join('');
  cfg.anchor.insertAdjacentElement('afterend',bar);
  let ref=bar;cfg.defs.forEach(d=>{ref.insertAdjacentElement('afterend',panes[d[0]]);ref=panes[d[0]]});
  groups.forEach(g=>panes[g[1]].appendChild(g[0]));
  let active=TAB_STATE[key];if(!cfg.defs.some(d=>d[0]===active))active=cfg.defs[0][0];
  showTab(active,key);
}
function showTab(id,key){
  TAB_STATE[key]=id;
  document.querySelectorAll('#content .tab-pane').forEach(p=>p.classList.toggle('tab-hidden',p.dataset.pane!==id));
  document.querySelectorAll('#content .tab').forEach(b=>b.classList.toggle('active',b.dataset.tab===id));
}
document.addEventListener('click',e=>{
  let tb=e.target.closest('#content .tab');if(!tb)return;
  e.preventDefault();e.stopImmediatePropagation();
  showTab(tb.dataset.tab,role+'|'+page);
},true);
let baseRenderPageE13=renderPage;
renderPage=function(){let r=baseRenderPageE13.apply(this,arguments);try{applyTabs()}catch(e){console.error(e)}return r};


/* ===================== Entrega 14: barras de búsqueda inteligente con etiquetas ===================== */
const SMART={};
const smartNorm=v=>String(v==null?'':v).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function smartScore(q,it){
  if(!q)return 1;
  let hay=smartNorm(it.key||(it.label+' '+(it.sub||''))),nl=smartNorm(it.label),nq=smartNorm(q).trim(),toks=nq.split(/\s+/).filter(Boolean);
  if(!toks.every(t=>hay.includes(t)))return 0;
  return nl.startsWith(nq)?3:nl.split(/\s+/).some(w=>w.startsWith(toks[0]))?2:1;
}
function smartHighlight(label,q){
  let toks=smartNorm(q).trim().split(/\s+/).filter(Boolean);
  if(!toks.length)return reportEsc(label);
  let cls={a:'aáàâä',e:'eéèêë',i:'iíìîï',o:'oóòôö',u:'uúùûü',n:'nñ'};
  let re=new RegExp(toks.map(t=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/[aeioun]/g,ch=>'['+cls[ch]+']')).join('|'),'gi');
  let out='',last=0,m;
  while((m=re.exec(label))){if(m[0]==='')break;out+=reportEsc(label.slice(last,m.index))+'<mark>'+reportEsc(m[0])+'</mark>';last=m.index+m[0].length}
  return out+reportEsc(label.slice(last));
}
function smartHtml(id){
  let S=SMART[id],chips=S.chips?S.chips():[],val=S.value?S.value():'';
  return `<div class="smart${S.single?' smart-single':''}" data-smart="${id}"><div class="smart-field"><span class="smart-icon" aria-hidden="true">⌕</span><div class="smart-body">${chips.map(c=>`<span class="smart-chip"><i>${reportEsc(c.type)}</i><b>${reportEsc(c.text)}</b><button type="button" data-it14="rm|${id}|${reportEsc(c.key)}" aria-label="×">×</button></span>`).join('')}<input class="smart-input" ${S.inputId?`id="${S.inputId}"`:''} type="text" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="search" placeholder="${reportEsc(chips.length&&!S.single?L('Agregar otro filtro…','Add another filter…'):S.placeholder())}" value="${reportEsc(val)}" data-label="${reportEsc(S.single?val:'')}"></div>${(!S.single&&(chips.length||val))?`<button type="button" class="smart-clear" data-it14="clear|${id}" aria-label="${L('Limpiar','Clear')}">×</button>`:''}</div><div class="smart-list" role="listbox"></div></div>`;
}
function smartGroups(id,q){
  return SMART[id].groups(q).map(g=>({key:g.key,label:g.label,items:g.items.map(it=>({it:it,sc:smartScore(q,it)})).filter(x=>x.sc).sort((a,b)=>b.sc-a.sc).slice(0,g.max||5).map(x=>x.it)})).filter(g=>g.items.length);
}
function smartSuggest(id,q){
  let box=document.querySelector(`[data-smart="${id}"]`);if(!box)return;
  let list=box.querySelector('.smart-list'),groups=smartGroups(id,q);
  list.innerHTML=groups.length?groups.map(g=>`${g.label?`<div class="smart-group">${reportEsc(g.label)}</div>`:''}${g.items.map(it=>`<button type="button" class="smart-sug" data-it14="pick|${id}|${g.key}|${encodeURIComponent(it.value)}"><span>${smartHighlight(it.label,q)}</span>${it.sub?`<small>${reportEsc(it.sub)}</small>`:''}</button>`).join('')}`).join(''):`<div class="smart-empty">${L('Sin coincidencias','No matches')}</div>`;
  document.querySelectorAll('.smart-list.open').forEach(l=>{if(l!==list)l.classList.remove('open')});
  list.classList.add('open');
}
const smartClose=()=>document.querySelectorAll('.smart-list.open').forEach(l=>l.classList.remove('open'));
function smartApply(fn){fn();smartClose();if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();renderPage()}

/* ---------- Filtros de ITAIC (Notas, Financiero y pantalla del maestro) ---------- */
['grade','money','home'].forEach(st=>{
  let state=()=>ITF_STATE[st](),base=()=>st==='home'?teacherCourseList():visibleSections();
  SMART[st]={
    placeholder:()=>st==='home'?L('Filtrar por año, sede o materia…','Filter by year, campus or subject…'):L('Buscar por año, sede, materia o alumno…','Search by year, campus, subject or student…'),
    chips(){
      let f=itfFix(state(),base()),out=[];
      if(f.year)out.push({key:'year',type:L('Año','Year'),text:t(f.year)});
      if(f.campus)out.push({key:'campus',type:L('Sede','Campus'),text:f.campus});
      if(f.subject){let sub=itaicSubjects.find(x=>x.id===f.subject);out.push({key:'subject',type:L('Materia','Subject'),text:sub?subjectLabel(sub):f.subject})}
      if(st!=='home'&&f.student)out.push({key:'student',type:L('Alumno','Student'),text:studentName(f.student)});
      return out;
    },
    groups(){
      let f=itfFix(state(),base()),o=itfOptions(f,base()),g=[
        {key:'year',label:L('Año','Year'),items:o.years.map(y=>({value:y,label:t(y)}))},
        {key:'campus',label:L('Sede','Campus'),items:o.campuses.map(c=>({value:c,label:c}))},
        {key:'subject',label:L('Materia','Subject'),items:o.subjects.map(x=>({value:x[0],label:x[1]}))}];
      if(st!=='home')g.push({key:'student',label:L('Alumno','Student'),max:6,items:o.students.map(id=>({value:id,label:studentName(id),sub:id}))});
      return g;
    },
    pick(key,v){state()[key]=v},
    remove(key){state()[key]=''},
    clear(){ITF_KEYS.forEach(k=>{state()[k]=''})}
  };
});
itfBar=function(state){return `<section class="panel filter-panel">${smartHtml(state)}</section>`};

/* ---------- Secretaría: iglesia y búsqueda de miembros en una sola barra ---------- */
SMART.sec={
  inputId:'memberSearch',
  placeholder:()=>role==='pastor'?L('Buscar por nombre, documento, asociación o bautismo…','Search by name, ID, association or baptism…'):L('Buscar miembro o filtrar por iglesia, asociación o bautismo…','Search a member or filter by church, association or baptism…'),
  value:()=>filter||'',
  chips(){
    let c=[];
    if(churchFilter&&role!=='pastor')c.push({key:'church',type:L('Iglesia','Church'),text:churchFilter});
    if(assocFilter)c.push({key:'assoc',type:L('Asociación','Association'),text:assocFilter});
    if(baptFilter)c.push({key:'bapt',type:L('Bautismo','Baptism'),text:baptFilter==='yes'?L('Bautizados','Baptized'):L('No bautizados','Not baptized')});
    return c;
  },
  groups(q){
    let g=[];
    if(role!=='pastor')g.push({key:'church',label:L('Iglesia','Church'),max:50,items:churches.map(c=>({value:c[0],label:c[0]}))});
    g.push({key:'assoc',label:L('Asociación','Association'),items:assocList().map(a=>({value:a[0],label:a[0],sub:a[1]}))});
    g.push({key:'bapt',label:L('Bautismo','Baptism'),items:[
      {value:'yes',label:L('Bautizados','Baptized'),key:'bautizados bautizado bautismo baptized'},
      {value:'no',label:L('No bautizados','Not baptized'),key:'no bautizados sin bautizar bautismo not baptized'}]});
    g.push({key:'member',label:L('Miembros','Members'),max:6,items:scopeMembers().filter(m=>(!assocFilter||m.assoc===assocFilter)&&(!baptFilter||(baptFilter==='yes')===!!m.baptized)).map(m=>({value:m.name,label:m.name,key:m.name+' '+m.id,sub:m.id+(role!=='pastor'?' · '+m.church:'')}))});
    return g;
  },
  pick(key,v){
    if(key==='church'){churchFilter=v;filter=''}
    else if(key==='assoc'){assocFilter=v;filter='';renderNav()}
    else if(key==='bapt'){baptFilter=v;filter=''}
    else filter=v;
  },
  remove(key){
    if(key==='church')churchFilter='';
    else if(key==='assoc'){assocFilter='';renderNav()}
    else if(key==='bapt')baptFilter='';
  },
  clear(){filter='';churchFilter='';baptFilter='';if(assocFilter){assocFilter='';renderNav()}}
};

/* ---------- Comparación: periodos con búsqueda predictiva ---------- */
['cmpA','cmpB'].forEach(id=>{
  let isA=id==='cmpA',lab=v=>{let o=compareOptions(cmpState.mode).find(x=>x[0]===v);return o?o[1]:''};
  SMART[id]={single:true,
    placeholder:()=>L('Escribe un mes o año…','Type a month or year…'),
    value:()=>lab(isA?cmpState.a:cmpState.b),
    groups:()=>[{key:'p',label:'',max:12,items:compareOptions(cmpState.mode).map(x=>({value:x[0],label:x[1]}))}],
    pick(key,v){if(isA)cmpState.a=v;else cmpState.b=v}
  };
});
comparePageHtml=function(){
  let o=compareOptions(cmpState.mode),ok=o.length>1;
  if(!o.some(x=>x[0]===cmpState.a))cmpState.a=ok?o[1][0]:(o[0]?o[0][0]:'');
  if(!o.some(x=>x[0]===cmpState.b)||cmpState.b===cmpState.a)cmpState.b=(o.find(x=>x[0]!==cmpState.a)||[''])[0];
  let place=role==='pastor'?HOME_CHURCH:t('headerCircuit'),rows=ok?reportRows(compareKind(),compareScope()):null;
  return `${pageHead(L('Comparar periodos','Compare periods'),place,`<button class="secondary" data-it8="backFinance">← ${t('finance')}</button><button class="primary" data-it8="compareReport" ${ok?'':'disabled'}>${t('generate')} →</button>`)}<section class="panel"><div class="seg"><button type="button" class="seg-btn${cmpState.mode==='m'?' active':''}" data-it14="cmpmode|m">${L('Mes con mes','Month vs month')}</button><button type="button" class="seg-btn${cmpState.mode==='y'?' active':''}" data-it14="cmpmode|y">${L('Año con año','Year vs year')}</button></div><div class="smart-pair"><div class="field"><label>${L('Periodo base','Base period')}</label>${smartHtml('cmpA')}</div><div class="field"><label>${L('Comparar con','Compare with')}</label>${smartHtml('cmpB')}</div></div></section>${ok?`<section class="table-card">${rowsToTable(rows)}</section>`:`<div class="empty">${L('No hay suficientes periodos para esta comparación','Not enough periods for this comparison')}</div>`}`;
};

/* ---------- Eventos de las barras ---------- */
function smartOf(el){let box=el.closest&&el.closest('[data-smart]');return box?{id:box.dataset.smart,box:box,S:SMART[box.dataset.smart]}:null}
document.addEventListener('input',e=>{
  let inp=e.target.closest&&e.target.closest('.smart-input');if(!inp)return;
  let c=smartOf(inp);if(!c||!c.S)return;
  if(c.id==='sec'){filter=inp.value;let rows=document.getElementById('memberRows');if(rows)rows.innerHTML=memberRows()}
  smartSuggest(c.id,inp.value);
},true);
document.addEventListener('focusin',e=>{
  let inp=e.target.closest&&e.target.closest('.smart-input');if(!inp)return;
  let c=smartOf(inp);if(!c||!c.S)return;
  if(c.S.single){inp.select();smartSuggest(c.id,'')}else smartSuggest(c.id,inp.value);
},true);
document.addEventListener('focusout',e=>{
  let inp=e.target.closest&&e.target.closest('.smart-input');if(!inp)return;
  let c=smartOf(inp);if(c&&c.S&&c.S.single)setTimeout(()=>{if(document.activeElement!==inp)inp.value=inp.dataset.label||''},150);
},true);
document.addEventListener('keydown',e=>{
  let inp=e.target.closest&&e.target.closest('.smart-input');if(!inp)return;
  let c=smartOf(inp);if(!c||!c.S)return;
  if(e.key==='Enter'){
    e.preventDefault();
    let first=c.box.querySelector('.smart-sug');if(first)first.click();
  }else if(e.key==='Escape'){smartClose();inp.blur()}
  else if(e.key==='Backspace'&&!inp.value&&c.S.chips){let ch=c.S.chips();if(ch.length)smartApply(()=>c.S.remove(ch[ch.length-1].key))}
},true);
document.addEventListener('click',e=>{
  let el=e.target.closest('[data-it14]');
  if(!el){if(!e.target.closest('[data-smart]'))smartClose();return}
  e.preventDefault();e.stopImmediatePropagation();
  let a=el.dataset.it14.split('|'),act=a[0];
  if(act==='pick'){let S=SMART[a[1]];smartApply(()=>S.pick(a[2],decodeURIComponent(a.slice(3).join('|'))))}
  else if(act==='rm'){let S=SMART[a[1]];smartApply(()=>S.remove(a[2]))}
  else if(act==='clear'){let S=SMART[a[1]];smartApply(()=>S.clear())}
  else if(act==='cmpmode'){smartApply(()=>{cmpState.mode=a[1];cmpState.a='';cmpState.b=''})}
},true);


/* ===================== Entrega 15: mismo estilo en pantalla, PDF, Word y Excel real (.xlsx); nombres únicos ===================== */
const MONEY_KINDS=['finance','period-finance'];
function reportStamp(){let d=new Date(),p=n=>String(n).padStart(2,'0');return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())} ${p(d.getHours())}.${p(d.getMinutes())}.${p(d.getSeconds())}`}
function reportFileBase(title){let b=String(title||'Informe').replace(/[\\/:*?"<>|]+/g,'-').replace(/\s+/g,' ').trim().slice(0,110);return `${b} (${reportStamp()})`}
function uniqueFileName(name){
  name=String(name||'archivo');
  if(/\(\d{4}-\d{2}-\d{2} \d{2}\.\d{2}\.\d{2}\)\.[A-Za-z0-9]+$/.test(name))return name;
  let m=/^(.*?)(\.[A-Za-z0-9]{2,5})$/.exec(name);
  return m?`${m[1]} (${reportStamp()})${m[2]}`:`${name} (${reportStamp()})`;
}
function rowKind(r,ri){
  let first=String(r[0]==null?'':r[0]).trim(),restEmpty=r.slice(1).every(v=>String(v).trim()==='');
  if(ri===0)return (r.length>1&&first!==''&&restEmpty)?'sec':'head';
  if(r.length>2&&/^(alumno|student)$/i.test(first)&&!restEmpty)return 'head'; /* encabezado propio de cada tabla (una por materia o año) */
  if(r.length>0&&String(r[0]).trim()!==''&&r.slice(1).every(v=>String(v).trim()===''))return 'sec';
  for(let i=0;i<Math.min(r.length,5);i++)if(/^(total|subtotal|nota final|final grade|promedio|average|saldo final|closing balance)\b/i.test(String(r[i]).trim()))return 'tot';
  return 'row';
}
const ID_HEADER=/doc|c[eé]dula|identif|^id$/i;
function numericColumns(rows,cols){
  let out=[];
  for(let c=0;c<cols;c++){
    let hr=rows.find((r,i)=>rowKind(r,i)==='head')||rows[0]||[],head=String(hr[c]||''),body=rows.filter((r,i)=>{let k=rowKind(r,i);return k!=='head'&&k!=='sec'}).map(r=>r[c]).filter(v=>v!==undefined&&String(v).trim()!==''),n=body.filter(isNumericCell).length;
    out.push(c>0&&!ID_HEADER.test(head)&&body.length>0&&n/body.length>=0.6);
  }
  return out;
}
reportHtml=function(kind,scope){
  let title=reportTitleFor(kind,scope,kind.endsWith('finance')||kind==='finance'?t('financialReportTitle'):t('generalReportTitle')),headers=reportHeader(kind,scope),raw=reportRows(kind,scope);
  let rows=raw.map(r=>r.map((v,ci)=>MONEY_KINDS.includes(kind)&&ci===r.length-1&&typeof v==='number'?`$${v.toLocaleString('es-CO')}`:v));
  let cols=Math.max.apply(null,rows.map(r=>r.length)),num=numericColumns(rows,cols);
  let body=rows.map((r,i)=>{let k=rowKind(r,i);return `<tr class="${k==='sec'?'sec':k==='tot'?'tot':''}">${r.map((v,ci)=>{let cl=num[ci]?' class="num"':'';return k==='head'?`<th${cl}>${reportEsc(v)}</th>`:`<td${cl}>${reportEsc(v)}</td>`}).join('')}</tr>`}).join('');
  return `<article class="formal-report"><header class="report-letterhead"><img class="report-mark" style="width:58px;height:58px;object-fit:contain;flex:none" src="${window.AIC_REPORT_LOGO}" alt="Logo de la AIC"><div><b>${reportEsc(headers[0])}</b><span>${reportEsc(headers[1])}</span>${headers[2]?`<span>${reportEsc(headers[2])}</span>`:''}</div></header><h1>${reportEsc(title)}</h1><p class="report-date">${reportEsc(t('reportingPeriod'))}: ${new Date().toLocaleDateString(lang==='es'?'es-CO':'en-US')}</p><table class="formal-table">${body}</table><footer>${reportEsc(t('headerAic'))} · ${reportEsc(t('headerCircuit'))}</footer></article>`;
};

/* ---------- Excel real: cifras numéricas con formato de pesos, independientes del idioma ---------- */
function xlsxCol(i){let s='';i++;while(i>0){let m=(i-1)%26;s=String.fromCharCode(65+m)+s;i=Math.floor((i-1)/26)}return s}
function xlsxValue(v,header,kind,isLast){
  if(typeof v==='number')return {t:'n',v:v,fmt:MONEY_KINDS.includes(kind)&&isLast?'cur':(Number.isInteger(v)?'int':'dec')};
  let str=String(v==null?'':v).trim();
  if(str==='')return {t:'s',v:''};
  let m=/^([+-])?\$\s?(\d{1,3}(?:\.\d{3})*|\d+)$/.exec(str);
  if(m){let n=Number(m[2].replace(/\./g,''));if(m[1]==='-')n=-n;return {t:'n',v:n,fmt:'cur'}}
  m=/^([+-]?\d+(?:\.\d+)?)%$/.exec(str);
  if(m)return {t:'n',v:Number(m[1])/100,fmt:'pct'};
  if((/^(nota final|nota|promedio|final grade|grade|average)$/i.test(header)||/%\)\s*$/.test(header))&&/^\d+(\.\d+)?$/.test(str))return {t:'n',v:Number(str),fmt:'dec'};
  if(/^(edad|age)$/i.test(header)&&/^\d+$/.test(str))return {t:'n',v:Number(str),fmt:'int'};
  return {t:'s',v:str};
}
function buildXlsxZip(kind,scope){
  if(typeof JSZip==='undefined')throw new Error('JSZip no disponible');
  let title=reportTitleFor(kind,scope,kind.endsWith('finance')||kind==='finance'?t('financialReportTitle'):t('generalReportTitle')),headers=reportHeader(kind,scope),raw=reportRows(kind,scope);
  let cols=Math.max.apply(null,raw.map(r=>r.length)),kinds=raw.map((r,i)=>rowKind(r,i)),curHead=[];
  let conv=raw.map((r,ri)=>{if(kinds[ri]==='head')curHead=r;let o=[];for(let c=0;c<cols;c++)o.push(kinds[ri]==='head'?{t:'s',v:String(r[c]==null?'':r[c])}:xlsxValue(r[c],String(curHead[c]||''),kind,c===r.length-1));return o});
  let numeric=[];for(let c=0;c<cols;c++){let body=conv.filter((o,i)=>kinds[i]!=='head'&&kinds[i]!=='sec').map(o=>o[c]).filter(x=>!(x.t==='s'&&x.v==='')),n=body.filter(x=>x.t==='n').length;numeric.push(c>0&&body.length>0&&n/body.length>=0.6)}
  const ST={head:1,headR:2,txt:3,cur:4,pct:5,dec:6,int:7,sec:8,tTxt:10,tCur:11,tPct:12,tDec:13,tInt:14,title:15,org:16,meta:17};
  let top=[[headers[0],ST.org],[headers[1],ST.meta],[headers[2],ST.meta]].filter(x=>x[0]),dateText=`${t('reportingPeriod')}: ${new Date().toLocaleDateString(lang==='es'?'es-CO':'en-US')}`;
  let rowsXml='',merges=[],rn=1,esc=xmlEsc;
  let inl=(ref,text,st)=>text===''?`<c r="${ref}" s="${st}"/>`:`<c r="${ref}" s="${st}" t="inlineStr"><is><t xml:space="preserve">${esc(text)}</t></is></c>`;
  let lastCol=xlsxCol(cols-1);
  top.forEach(x=>{rowsXml+=`<row r="${rn}">${inl('A'+rn,x[0],x[1])}</row>`;if(cols>1)merges.push(`A${rn}:${lastCol}${rn}`);rn++});
  rowsXml+=`<row r="${rn}" ht="26" customHeight="1">${inl('A'+rn,title,ST.title)}</row>`;if(cols>1)merges.push(`A${rn}:${lastCol}${rn}`);rn++;
  rowsXml+=`<row r="${rn}">${inl('A'+rn,dateText,ST.meta)}</row>`;if(cols>1)merges.push(`A${rn}:${lastCol}${rn}`);rn++;
  rn++;
  let widths=new Array(cols).fill(10);
  conv.forEach((o,ri)=>{
    let kind2=rowKind(raw[ri],ri),cells='';
    o.forEach((x,c)=>{
      let ref=xlsxCol(c)+rn,st;
      if(kind2==='head')st=numeric[c]?ST.headR:ST.head;
      else if(kind2==='sec')st=ST.sec;
      else if(kind2==='tot')st=x.t==='n'?({cur:ST.tCur,pct:ST.tPct,dec:ST.tDec,int:ST.tInt}[x.fmt]||ST.tInt):ST.tTxt;
      else st=x.t==='n'?({cur:ST.cur,pct:ST.pct,dec:ST.dec,int:ST.int}[x.fmt]||ST.int):ST.txt;
      let len=x.t==='n'?(x.fmt==='cur'?String(Math.abs(Math.round(x.v))).length*1.25+3:8):String(x.v).length;
      if(kind2==='sec'&&c===0)len=Math.min(len,24);
      widths[c]=Math.max(widths[c],Math.min(len,52));
      cells+=x.t==='n'?`<c r="${ref}" s="${st}"><v>${x.v}</v></c>`:inl(ref,x.v,st);
    });
    rowsXml+=`<row r="${rn}"${kind2==='head'?' ht="22" customHeight="1"':''}>${cells}</row>`;rn++;
  });
  let colsXml='<cols>'+widths.map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${Math.min(Math.max(w*1.12+2,11),50).toFixed(1)}" customWidth="1"/>`).join('')+'</cols>';
  let landscape=cols>=6;
  let sheet=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><sheetViews><sheetView workbookViewId="0" showGridLines="0"/></sheetViews><sheetFormatPr defaultRowHeight="18"/>${colsXml}<sheetData>${rowsXml}</sheetData>${merges.length?`<mergeCells count="${merges.length}">${merges.map(m=>`<mergeCell ref="${m}"/>`).join('')}</mergeCells>`:''}<pageMargins left="0.5" right="0.5" top="0.6" bottom="0.6" header="0.3" footer="0.3"/><pageSetup paperSize="9" orientation="${landscape?'landscape':'portrait'}" fitToWidth="1" fitToHeight="0"/></worksheet>`;
  const font=(b,sz,color)=>`<font>${b?'<b/>':''}<sz val="${sz}"/><color rgb="FF${color}"/><name val="Calibri"/></font>`;
  const fill=c=>`<fill><patternFill patternType="solid"><fgColor rgb="FF${c}"/><bgColor indexed="64"/></patternFill></fill>`;
  const xf=(nf,fo,fi,bo,h,wrap)=>`<xf numFmtId="${nf}" fontId="${fo}" fillId="${fi}" borderId="${bo}" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="${h}" vertical="center"${wrap?' wrapText="1"':''}/></xf>`;
  let xfs=[xf(0,0,0,0,'general'),
    xf(0,2,2,1,'left',1),xf(0,2,2,1,'right',1),xf(0,0,0,1,'left',1),xf(164,0,0,1,'right'),xf(165,0,0,1,'right'),xf(166,0,0,1,'right'),xf(1,0,0,1,'right'),
    xf(0,4,3,1,'left',1),xf(0,4,3,1,'left',1),
    xf(0,1,4,1,'left',1),xf(164,1,4,1,'right'),xf(165,1,4,1,'right'),xf(166,1,4,1,'right'),xf(1,1,4,1,'right'),
    xf(0,3,0,0,'left'),xf(0,4,0,0,'left'),xf(0,5,0,0,'left')];
  let styles=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="3"><numFmt numFmtId="164" formatCode="&quot;$&quot;#,##0;-&quot;$&quot;#,##0"/><numFmt numFmtId="165" formatCode="0.0%"/><numFmt numFmtId="166" formatCode="0.00"/></numFmts><fonts count="6">${font(0,11,'14233A')}${font(1,11,'14233A')}${font(1,11,'FFFFFF')}${font(1,16,'16406F')}${font(1,11,'16406F')}${font(0,10,'5F6E82')}</fonts><fills count="5"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>${fill('16406F')}${fill('EEF2F8')}${fill('F3F6FA')}</fills><borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"><color rgb="FFCDD5E0"/></left><right style="thin"><color rgb="FFCDD5E0"/></right><top style="thin"><color rgb="FFCDD5E0"/></top><bottom style="thin"><color rgb="FFCDD5E0"/></bottom><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="${xfs.length}">${xfs.join('')}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
  let zip=new JSZip();
  zip.file('[Content_Types].xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>');
  zip.file('_rels/.rels','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>');
  zip.file('xl/workbook.xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Informe" sheetId="1" r:id="rId1"/></sheets></workbook>');
  zip.file('xl/_rels/workbook.xml.rels','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>');
  zip.file('xl/styles.xml',styles);
  zip.file('xl/worksheets/sheet1.xml',sheet);
  return zip;
}
function exportXlsx(kind,scope,title,safeTitle){
  let fail=err=>{console.error(err);notify(L('No se pudo generar el archivo de Excel','Could not generate the Excel file'))};
  try{buildXlsxZip(kind,scope).generateAsync({type:'blob',mimeType:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}).then(blob=>{downloadBlob(blob,`${safeTitle}.xlsx`);notify(t('reportGenerated'))}).catch(fail)}catch(err){fail(err)}
}

/* ===================== Entrega 17 (punto 1a): ITAIC en desplegables Sede → Año → Materia ===================== */
let accOpen={};
document.addEventListener('toggle',e=>{let el=e.target;if(el&&el.tagName==='DETAILS'&&el.dataset&&el.dataset.acc)accOpen[el.dataset.acc]=el.open},true);
(function(){let lo=document.getElementById('logout');if(lo)lo.addEventListener('click',()=>{accOpen={}})})();
const accIsOpen=(key,def)=>key in accOpen?accOpen[key]:!!def;
function accBlock(key,def,level,title,meta,body){
  return `<details class="acc acc-${level}" data-acc="${reportEsc(key)}"${accIsOpen(key,def)?' open':''}><summary><span class="acc-title">${title}</span><span class="acc-meta">${meta}</span></summary><div class="acc-body">${body}</div></details>`;
}
const accCampusOrder=c=>{let i=itaicCampuses.indexOf(c);return i<0?99:i};
const accTable=(head,rows,finalRows)=>`<div class="acc-tablewrap"><table class="data-table plain-table"><thead><tr>${head.map(h=>`<th>${reportEsc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r,i)=>`<tr class="${finalRows&&finalRows.includes(i)?'section-row':''}">${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const accEmpty=()=>`<section class="table-card"><div class="empty">${L('Sin registros para este filtro','No records for this filter')}</div></section>`;
function accGroup(items,campusOf,yearOf){
  let byC=new Map();
  items.forEach(x=>{let c=campusOf(x),y=yearOf(x);if(!byC.has(c))byC.set(c,new Map());let ym=byC.get(c);if(!ym.has(y))ym.set(y,[]);ym.get(y).push(x)});
  return [...byC.keys()].sort((a,b)=>accCampusOrder(a)-accCampusOrder(b)||a.localeCompare(b)).map(c=>({campus:c,years:[...byC.get(c).keys()].sort().map(y=>({year:y,items:byC.get(c).get(y)}))}));
}
const accYearLabel=y=>y?t(y):'—';

/* ---------- Matriz de notas de una materia: una columna por evaluación + nota final + resultado ---------- */
function matrixOf(x,ids,pad){
  let as=courseAssessments[x.id]||[],blank=n=>Array(Math.max(0,n)).fill('');
  let head=[L('Alumno','Student'),L('Documento','ID')].concat(as.map(a=>`${a.name} (${a.weight}%)`),blank(pad-as.length),[L('Nota final','Final grade'),L('Resultado','Result')]);
  let sorted=ids.slice().sort((a,b)=>studentName(a).localeCompare(studentName(b)));
  let finals=[],rows=sorted.map(id=>{let g=weightedTotal(x,id);finals.push(g);return [studentName(id),id].concat(as.map(a=>a.grades[id]!==undefined&&a.grades[id]!==''?Number(a.grades[id]).toFixed(1):'—'),blank(pad-as.length),[g.toFixed(2),resultLabel(g)])});
  let avgs=as.map(a=>{let v=sorted.map(id=>a.grades[id]).filter(g=>g!==undefined&&g!=='').map(Number);return v.length?(v.reduce((p,q)=>p+q,0)/v.length).toFixed(1):'—'});
  let foot=[L('Promedio','Average'),''].concat(avgs,blank(pad-as.length),[finals.length?(finals.reduce((p,q)=>p+q,0)/finals.length).toFixed(2):'—',`${finals.filter(passed).length}/${finals.length} ${L('aprueban','pass')}`]);
  return {head,rows,foot};
}

/* ---------- Notas: Sede → Año → Materia → estudiantes ---------- */
itaicGradesPage=function(){
  let base=visibleSections(),f=itfFix(gradeFilter,base),secs=itfSections(f,base).filter(x=>x.students.length);
  let finals=[];if(!f.student)secs.forEach(x=>x.students.forEach(id=>finals.push(weightedTotal(x,id))));
  let studs=new Set(secs.flatMap(x=>x.students)),avg=finals.length?(finals.reduce((a,b)=>a+b,0)/finals.length).toFixed(2):'—';
  let st=f.student?[['♙',L('Alumno','Student'),1,studentName(f.student)],['▣',L('Materias','Subjects'),secs.filter(x=>x.students.includes(f.student)).length,L('que cursa','enrolled')]]:[['♙',t('students'),studs.size,L('en el filtro','in the filter')],['▣',L('Materias','Subjects'),new Set(secs.map(x=>x.subjectId)).size,L('con alumnos','with students')],['✎',L('Promedio','Average'),avg,L('nota final','final grade')],['✓',L('Aprobación','Pass rate'),finals.length?Math.round(finals.filter(passed).length/finals.length*100)+'%':'—',`≥ ${itaicSettings.passMin.toFixed(1)}`]];
  let nStud=ids=>new Set(ids).size,grp=accGroup(secs,x=>x.campus,x=>x.year);
  let sectionBody=x=>{
    let ids=f.student?[f.student]:x.students,m=matrixOf(x,ids,0);
    return accTable(m.head,m.rows.concat([m.foot]),[m.rows.length]);
  };
  let html=grp.map((c,ci)=>{
    let cKey='g|'+c.campus,cStud=nStud(c.years.flatMap(y=>y.items.flatMap(x=>x.students)));
    let body=c.years.map(y=>{
      let yKey=cKey+'|'+y.year,yStud=nStud(y.items.flatMap(x=>x.students));
      let inner=y.items.map(x=>{
        let gs=x.students.map(id=>weightedTotal(x,id)),ne=(courseAssessments[x.id]||[]).length,meta=f.student?`${ne} ${L('evaluaciones','assessments')}`:`${x.students.length} ${L('alumnos','students')} · ${ne} ${L('evaluaciones','assessments')} · ${L('Prom.','Avg.')} ${(gs.reduce((a,b)=>a+b,0)/gs.length).toFixed(2)}`;
        return accBlock(yKey+'|'+x.subjectId,false,3,reportEsc(x.subjectName),meta,sectionBody(x));
      }).join('');
      return accBlock(yKey,false,2,reportEsc(accYearLabel(y.year)),`${y.items.length} ${L('materias','subjects')} · ${yStud} ${L('alumnos','students')}`,inner);
    }).join('');
    return accBlock(cKey,ci===0,1,reportEsc(c.campus),`${cStud} ${L('alumnos','students')}`,body);
  }).join('');
  return `${pageHead(L('Notas','Grades'),scopeNote(),`<button class="primary" data-it9="gradesReport">${t('generate')} →</button>`)}${itfBar('grade',f,base,true)}${stats(st)}${html?`<section class="panel acc-wrap">${html}</section>`:accEmpty()}`;
};

/* ---------- Financiero: Sede → Año → alumnos (el pago es anual por alumno) ---------- */
itaicFinancePage=function(){
  let base=visibleSections(),f=itfFix(moneyFilter,base),list=moneyStudents(f),due=list.reduce((n,r)=>n+r.due,0),paid=list.reduce((n,r)=>n+r.paid,0),ok=list.filter(r=>r.paid>=r.due).length;
  let sum=a=>({n:a.length,due:a.reduce((n,r)=>n+r.due,0),paid:a.reduce((n,r)=>n+r.paid,0)});
  let metaOf=a=>{let m=sum(a);return `${m.n} ${L('alumnos','students')} · ${money(m.paid)} / ${money(m.due)}`};
  let grp=accGroup(list,r=>r.campus,r=>r.yearKey);
  let html=grp.map((c,ci)=>{
    let cKey='m|'+c.campus,all=c.years.flatMap(y=>y.items);
    let body=c.years.map(y=>{
      let rows=y.items.map(r=>{let bal=r.due-r.paid;return [`<strong>${reportEsc(r.name)}</strong>`,reportEsc(r.id),money(r.due),money(r.paid),money(bal),`<span class="status ${bal>0?'pending':''}">${bal>0?t('paymentPartial'):t('paymentFullyPaid')}</span>`]});
      let m=sum(y.items);rows.push([L('TOTAL','TOTAL'),`${m.n} ${L('alumnos','students')}`,money(m.due),money(m.paid),money(m.due-m.paid),`${y.items.filter(r=>r.paid>=r.due).length} ${L('al día','paid up')}`]);
      return accBlock(cKey+'|'+y.year,false,2,reportEsc(accYearLabel(y.year)),metaOf(y.items),accTable([t('student'),L('Documento','ID'),t('tuition'),t('paid'),t('owed'),t('paymentStatus')],rows,[rows.length-1]));
    }).join('');
    return accBlock(cKey,ci===0,1,reportEsc(c.campus),metaOf(all),body);
  }).join('');
  return `${pageHead(L('Financiero','Financial'),scopeNote(),`<button class="primary" data-it9="moneyReport">${t('generate')} →</button>`)}${itfBar('money',f,base,true)}${stats([['◈',t('totalCollected'),money(paid),t('paid')],['◌',t('outstanding'),money(due-paid),t('owed')],['✓',t('paidAccounts'),ok,t('paymentFullyPaid')],['!',t('owingAccounts'),list.length-ok,t('paymentPartial')]])}${html?`<section class="panel acc-wrap">${html}</section>`:accEmpty()}`;
};


/* ---------- Informes (punto 1b): mismo orden que la pantalla ---------- */
const accSecSort=(a,b)=>a.subjectName.localeCompare(b.subjectName);
academicRowsF=function(f){
  let secs=itfSections(f).filter(x=>x.students.length),grp=accGroup(secs,x=>x.campus,x=>x.year);
  if(!grp.length)return [[L('Sin registros para este filtro','No records for this filter')]];
  let maxE=Math.max.apply(null,secs.map(x=>(courseAssessments[x.id]||[]).length)),cols=4+maxE,rows=[];
  let pad=r=>{r=r.slice();while(r.length<cols)r.push('');return r};
  grp.forEach(c=>{
    rows.push(pad([c.campus.toUpperCase()]));
    c.years.forEach(y=>{
      rows.push(pad([accYearLabel(y.year)]));
      y.items.slice().sort(accSecSort).forEach(x=>{
        let m=matrixOf(x,f.student?[f.student]:x.students,maxE);
        rows.push(pad([`${L('Materia','Subject')}: ${x.subjectName}`]));rows.push(pad(m.head));m.rows.forEach(r=>rows.push(pad(r)));rows.push(pad(m.foot));
      });
    });
  });
  return rows;
};
financeTableRows=function(f){
  let list=moneyStudents(f),grp=accGroup(list,r=>r.campus,r=>r.yearKey);
  if(!grp.length)return [[L('Sin registros para este filtro','No records for this filter')]];
  let cols=6,rows=[],pad=r=>{r=r.slice();while(r.length<cols)r.push('');return r};
  let tot=(label,a)=>{let d=a.reduce((n,r)=>n+r.due,0),p=a.reduce((n,r)=>n+r.paid,0);return pad([label,`${a.length} ${L('alumnos','students')}`,money(d),money(p),money(d-p),`${a.filter(r=>r.paid>=r.due).length} ${L('al día','paid up')}`])};
  grp.forEach(c=>{
    rows.push(pad([c.campus.toUpperCase()]));
    c.years.forEach(y=>{
      rows.push(pad([accYearLabel(y.year)]));
      rows.push([L('Alumno','Student'),L('Documento','ID'),L('Valor anual','Annual tuition'),L('Abonado','Paid'),L('Saldo','Balance'),L('Estado','Status')]);
      y.items.forEach(r=>rows.push([r.name,r.id,money(r.due),money(r.paid),money(r.due-r.paid),r.paid>=r.due?t('paymentFullyPaid'):t('paymentPartial')]));
      rows.push(tot(`${L('Total','Total')} · ${accYearLabel(y.year)}`,y.items));
    });
    rows.push(tot(`${L('Subtotal','Subtotal')} · ${c.campus}`,c.years.flatMap(y=>y.items)));
  });
  if(grp.length>1)rows.push(tot(L('TOTAL GENERAL','GRAND TOTAL'),list));
  return rows;
};


/* ===================== Ingreso real (Supabase): cédula + contraseña ===================== */
const SB_URL='https://zokdwjsqiudhfgldhidu.supabase.co',SB_KEY='sb_publishable_iRkgseL0iaCrtoXcQnWcHg_A350EocW',SESSION_KEY='aic-session';
let session=null; /* {access_token,refresh_token,expires_at,perfil} */
const sbEmail=c=>cleanId(c).toLowerCase()+'@cedula.invalid';
const nowSec=()=>Math.floor(Date.now()/1000);
async function sbFetch(path,o={}){
  let ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),20000);
  try{
    let h={apikey:SB_KEY,'Content-Type':'application/json'};
    if(o.token)h.Authorization='Bearer '+o.token;
    if(o.accept)h.Accept=o.accept;
    if(o.prefer)h.Prefer=o.prefer;
    let r=await fetch(SB_URL+path,{method:o.method||'GET',headers:h,body:o.body?JSON.stringify(o.body):undefined,signal:ctl.signal}),d=null;
    try{d=await r.json()}catch(e){}
    return {ok:r.ok,status:r.status,data:d};
  }finally{clearTimeout(to)}
}
const PERFIL_COLS='id,cedula,nombre,titulo,rol,roles,iglesias,correo,activo,debe_cambiar_clave,aviso_version';
const sbPerfil=(token,id)=>sbFetch('/rest/v1/perfiles?id=eq.'+encodeURIComponent(id)+'&select='+PERFIL_COLS,{token,accept:'application/vnd.pgrst.object+json'});
function saveSession(){try{localStorage.setItem(SESSION_KEY,JSON.stringify(session))}catch(e){}}
function clearSession(){session=null;try{localStorage.removeItem(SESSION_KEY)}catch(e){}}
function showLoginScreen(msg){
  let pw=document.getElementById('pwScreen');if(pw)pw.remove();
  $('#app').classList.add('hidden');$('#login').classList.remove('hidden');
  $('#userInput').value='';$('#passInput').value='';loginMsg(msg||'');loginBusy(false);
}
function forceLogout(msg){clearSession();showLoginScreen(msg)}
function loginMsg(t){let e=document.getElementById('loginMsg');if(e)e.textContent=t||''}
function loginBusy(b){let f=$('#loginForm'),btn=f&&f.querySelector('button[type=submit]');if(btn)btn.disabled=!!b}
/* Token vigente: renueva con la nube si está por vencer; sin señal sigue con el guardado */
async function sbToken(){
  if(!session)return null;
  if(session.expires_at-60>nowSec())return session.access_token;
  try{
    let r=await sbFetch('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:{refresh_token:session.refresh_token}});
    if(r.ok&&r.data){session.access_token=r.data.access_token;session.refresh_token=r.data.refresh_token;session.expires_at=nowSec()+(r.data.expires_in||3600);saveSession();return session.access_token}
    if(r.status>=400&&r.status<500){forceLogout(L('Tu sesión venció. Ingresa de nuevo.','Your session expired. Sign in again.'));return null}
  }catch(e){}
  return session.access_token;
}
function displayName(p){return (p.titulo?p.titulo+' ':'')+p.nombre}
function applyRealUser(){if(!session)return;let p=session.perfil;$('#userName').textContent=displayName(p);$('#avatar').textContent=String(p.nombre||'?').trim()[0].toUpperCase()}
function enterApp(){
  let pw=document.getElementById('pwScreen');if(pw)pw.remove();
  if(needAviso()){showAviso({accept:true});return}
  let p=session.perfil;normalizePerfil(p);activeKey=pickActiveRole();role=uiRole(activeKey);
  $('#userInput').value=p.cedula;$('#passInput').value='*';
  login();
  $('#userInput').value='';$('#passInput').value='';loginMsg('');loginBusy(false);
  applyRealUser();
}
function afterAuth(lastClave){normalizePerfil(session.perfil);if(session.perfil.debe_cambiar_clave)showChangePassword(lastClave);else enterApp()}
async function realLogin(){
  let ced=cleanId($('#userInput').value),clave=$('#passInput').value;
  if(!ced||!clave)return;
  loginBusy(true);loginMsg('');
  try{
    let r=await sbFetch('/auth/v1/token?grant_type=password',{method:'POST',body:{email:sbEmail(ced),password:clave}});
    if(!r.ok||!r.data||!r.data.access_token){
      let code=r.data&&(r.data.error_code||r.data.code);
      loginMsg(code==='invalid_credentials'||r.status===400&&!code?L('Cédula o contraseña incorrecta.','Wrong ID number or password.')
        :code==='user_banned'?L('Esta cuenta está desactivada. Consulta con el presbítero.','This account is disabled. Ask the presbyter.')
        :r.status===429?L('Demasiados intentos. Espera un momento y vuelve a probar.','Too many attempts. Wait a moment and try again.')
        :L('No se pudo ingresar','Could not sign in')+' ('+r.status+(code?' · '+code:'')+').');
      loginBusy(false);return;
    }
    let p=await sbPerfil(r.data.access_token,r.data.user.id);
    if(!p.ok||!p.data){loginMsg(L('Tu cuenta no tiene un perfil asignado. Consulta con el presbítero.','Your account has no profile. Ask the presbyter.'));loginBusy(false);return}
    if(!p.data.activo){loginMsg(L('Esta cuenta está desactivada. Consulta con el presbítero.','This account is disabled. Ask the presbyter.'));loginBusy(false);return}
    session={access_token:r.data.access_token,refresh_token:r.data.refresh_token,expires_at:nowSec()+(r.data.expires_in||3600),perfil:p.data};
    saveSession();loginBusy(false);afterAuth(clave);
  }catch(e){
    loginMsg(L('Sin conexión. El primer ingreso en este celular necesita internet.','No connection. The first sign-in on this phone needs internet.'));loginBusy(false);
  }
}
/* Cambio obligatorio de la clave temporal */
function showChangePassword(lastClave){
  $('#login').classList.add('hidden');$('#app').classList.add('hidden');
  let host=document.getElementById('pwScreen');
  if(!host){host=document.createElement('main');host.id='pwScreen';host.className='login-screen';document.body.insertBefore(host,document.getElementById('app'))}
  let eye='<button type="button" class="eye" aria-label="'+L('Mostrar contraseña','Show password')+'">◉</button>';
  host.innerHTML=`<div class="login-mark" aria-hidden="true"><img class="seal-logo" src="Logo.png" alt=""><span>ASAMBLEA DE IGLESIAS CRISTIANAS<br>CONCILIO · AIC</span></div>
  <section class="login-card"><div class="eyebrow">${L('PRIMER INGRESO','FIRST SIGN-IN')}</div><h1>${L('Crea tu contraseña','Create your password')}</h1>
  <p class="muted">${L('Cambia la clave temporal por una personal de mínimo 8 caracteres.','Replace the temporary password with a personal one (at least 8 characters).')}</p>
  <form id="pwForm"><label>${L('Nueva contraseña','New password')}</label><div class="password-wrap"><input id="pwNew" type="password" required minlength="8" autocomplete="new-password">${eye}</div>
  <label>${L('Repite la contraseña','Repeat the password')}</label><div class="password-wrap"><input id="pwNew2" type="password" required minlength="8" autocomplete="new-password">${eye}</div>
  <p id="pwMsg" class="login-msg"></p><button class="primary full" type="submit">${L('Guardar y continuar','Save and continue')} <span>→</span></button>
  <button type="button" class="secondary full" id="pwCancel" style="margin-top:8px;width:100%">${L('Cancelar','Cancel')}</button></form></section>`;
  host.querySelectorAll('.eye').forEach(b=>b.onclick=()=>{let i=b.previousElementSibling;i.type=i.type==='password'?'text':'password'});
  let msg=t=>{host.querySelector('#pwMsg').textContent=t};
  host.querySelector('#pwCancel').onclick=()=>forceLogout('');
  host.querySelector('#pwForm').onsubmit=async e=>{
    e.preventDefault();
    let a=host.querySelector('#pwNew').value,b=host.querySelector('#pwNew2').value,btn=host.querySelector('button[type=submit]');
    if(a.length<8)return msg(L('Usa mínimo 8 caracteres.','Use at least 8 characters.'));
    if(a!==b)return msg(L('Las contraseñas no coinciden.','The passwords do not match.'));
    if(lastClave&&a===lastClave)return msg(L('La nueva contraseña debe ser distinta de la temporal.','The new password must differ from the temporary one.'));
    btn.disabled=true;msg('');
    try{
      let tok=await sbToken();if(!tok){btn.disabled=false;return}
      let r=await sbFetch('/auth/v1/user',{method:'PUT',token:tok,body:{password:a}});
      if(!r.ok){
        let code=r.data&&(r.data.error_code||r.data.code);
        msg(code==='same_password'?L('La nueva contraseña debe ser distinta de la actual.','The new password must differ from the current one.')
          :code==='weak_password'?L('Esa contraseña es muy fácil de adivinar. Prueba con otra.','That password is too easy to guess. Try another one.')
          :L('No se pudo guardar la contraseña','Could not save the password')+' ('+r.status+(code?' · '+code:'')+').');
        btn.disabled=false;return;
      }
      await sbFetch('/rest/v1/rpc/marcar_clave_cambiada',{method:'POST',token:session.access_token,body:{}});
      session.perfil.debe_cambiar_clave=false;saveSession();enterApp();
    }catch(err){msg(L('Necesitas conexión a internet para cambiar la contraseña.','You need an internet connection to change the password.'));btn.disabled=false}
  };
}
/* Cierre de sesión y sesión guardada */
$('#loginForm').onsubmit=e=>{e.preventDefault();realLogin()};
$('#logout').addEventListener('click',()=>{
  if(session){let tok=session.access_token;sbFetch('/auth/v1/logout',{method:'POST',token:tok}).catch(()=>{})}
  clearSession();activeKey='';$('#userInput').value='';$('#passInput').value='';loginMsg('');
});
$('#langToggle').addEventListener('click',()=>setTimeout(applyRealUser,0));
async function restoreSession(){
  let raw=null;try{raw=JSON.parse(localStorage.getItem(SESSION_KEY)||'null')}catch(e){}
  if(!raw||!raw.perfil||!raw.refresh_token)return;
  session=raw;
  try{
    let tok=await sbToken();if(!session)return;
    let p=await sbPerfil(tok,session.perfil.id);
    if(p.ok&&p.data){if(!p.data.activo)return forceLogout(L('Tu cuenta fue desactivada. Consulta con el presbítero.','Your account was disabled. Ask the presbyter.'));session.perfil=p.data;saveSession()}
    else if(p.status===401||p.status===403)return forceLogout(L('Tu sesión venció. Ingresa de nuevo.','Your session expired. Sign in again.'));
  }catch(e){avisoSkip=true;/* sin señal: sigue con la copia guardada en este celular */}
  if(session)afterAuth('');
}
(function(){let raw=null;try{raw=JSON.parse(localStorage.getItem(SESSION_KEY)||'null')}catch(e){}if(raw&&raw.perfil)$('#login').classList.add('hidden');setTimeout(restoreSession,100)})();

/* ===================== Varios roles por cuenta: menú del usuario ===================== */
const ROLE_ORDER=['presbitero','respaldo','tesorero','secretario','itaic','pastor','maestro'];
let activeKey=''; /* rol elegido en el menú; 'respaldo' se ve como presbítero en las pantallas */
const uiRole=k=>k==='respaldo'?'presbitero':k;
const ACTIVE_ROLE_KEY='aic-active-role:';
function normalizePerfil(p){if(!Array.isArray(p.roles)||!p.roles.length)p.roles=[p.rol]}
function rolesOfSession(){return session&&session.perfil?(Array.isArray(session.perfil.roles)&&session.perfil.roles.length?session.perfil.roles:[session.perfil.rol]):[]}
function pickActiveRole(){
  let rs=rolesOfSession(),saved=null;
  try{saved=localStorage.getItem(ACTIVE_ROLE_KEY+session.perfil.id)}catch(e){}
  return rs.includes(saved)?saved:(ROLE_ORDER.find(r=>rs.includes(r))||rs[0]);
}
function switchRole(r){
  if(!session||!rolesOfSession().includes(r))return;
  let same=r===activeKey;activeKey=r;role=uiRole(r);
  try{localStorage.setItem(ACTIVE_ROLE_KEY+session.perfil.id,r)}catch(e){}
  closeUserMenu();if(same)return;
  homeChurchPorRol();
  page='dashboard';assocFilter='';baptFilter='';churchFilter='';filter='';
  $('#userRole').textContent=roles[role][lang==='es'?'titleEs':'titleEn'];
  $('#sidebar').classList.remove('open');renderNav();renderPage();
  notify(L('Ahora trabajas como ','Now working as ')+cuRolName(activeKey));
}
let userMenuOpen=false;
function closeUserMenu(){let m=document.getElementById('userMenu');if(m)m.hidden=true;userMenuOpen=false}
function openUserMenu(){
  if(!session)return;
  let chip=document.querySelector('.user-chip'),m=document.getElementById('userMenu');
  if(!m){m=document.createElement('div');m.id='userMenu';m.className='user-menu';chip.appendChild(m);m.onclick=e=>{
    e.stopPropagation();let b=e.target.closest('button');if(!b)return;
    if(b.dataset.umRole)switchRole(b.dataset.umRole);
    else if(b.dataset.um==='aviso'){closeUserMenu();showAviso({})}
    else if(b.dataset.um==='pass'){closeUserMenu();cuCambiarClave()}
    else if(b.dataset.um==='sync'){closeUserMenu();syncDiagnostico()}
    else if(b.dataset.um==='logout'){closeUserMenu();$('#logout').click()}
  }}
  let p=session.perfil,rs=ROLE_ORDER.filter(r=>rolesOfSession().includes(r));
  m.innerHTML=`<div class="um-head"><b>${reportEsc(displayName(p))}</b><small>${reportEsc(p.cedula)}</small></div>
    ${rs.length>1?`<div class="um-label">${L('Cambiar de rol','Switch role')}</div>`+rs.map(r=>`<button type="button" class="um-item${r===activeKey?' on':''}" data-um-role="${r}"><span>${reportEsc(cuRolName(r))}</span>${r===activeKey?'<i>✓</i>':''}</button>`).join(''):`<div class="um-label">${L('Rol','Role')}</div><div class="um-single">${reportEsc(cuRolName(activeKey||role))}</div>`}
    <div class="um-sep"></div>
    ${rolesOfSession().some(r=>r==='presbitero'||r==='respaldo')?`<button type="button" class="um-item" data-um="sync"><span>${L('Diagnóstico de sincronización','Sync diagnostics')}</span></button>`:''}
    <button type="button" class="um-item" data-um="aviso"><span>${L('Aviso de privacidad','Privacy notice')}</span></button>
    <button type="button" class="um-item" data-um="pass"><span>${L('Cambiar mi contraseña','Change my password')}</span></button>
    <button type="button" class="um-item" data-um="logout"><span>${L('Cerrar sesión','Sign out')}</span></button>`;
  m.hidden=false;userMenuOpen=true;
}
document.querySelector('.user-chip').addEventListener('click',()=>{userMenuOpen?closeUserMenu():openUserMenu()});
document.addEventListener('click',e=>{if(userMenuOpen&&!e.target.closest('.user-chip'))closeUserMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeUserMenu()});
$('#logout').addEventListener('click',closeUserMenu);
function cuCambiarClave(){
  cuModal(`<h2>${L('Cambiar mi contraseña','Change my password')}</h2>
  <div class="field"><label>${L('Contraseña actual','Current password')}</label><input name="actual" type="password" required autocomplete="current-password"></div>
  <div class="field"><label>${L('Nueva contraseña (mínimo 8 caracteres)','New password (at least 8 characters)')}</label><input name="nueva" type="password" required minlength="8" autocomplete="new-password"></div>
  <div class="field"><label>${L('Repite la nueva contraseña','Repeat the new password')}</label><input name="nueva2" type="password" required minlength="8" autocomplete="new-password"></div>`,L('Guardar','Save'),async fd=>{
    let a=String(fd.get('actual')||''),n=String(fd.get('nueva')||''),n2=String(fd.get('nueva2')||'');
    if(n.length<8)return L('Usa mínimo 8 caracteres.','Use at least 8 characters.');
    if(n!==n2)return L('Las contraseñas nuevas no coinciden.','The new passwords do not match.');
    if(n===a)return L('La nueva contraseña debe ser distinta de la actual.','The new password must differ from the current one.');
    let chk;try{chk=await sbFetch('/auth/v1/token?grant_type=password',{method:'POST',body:{email:sbEmail(session.perfil.cedula),password:a}})}catch(e){return L('Necesitas conexión a internet para cambiar la contraseña.','You need an internet connection to change the password.')}
    if(!chk.ok)return L('La contraseña actual no es correcta.','The current password is not correct.');
    let tok=await sbToken(),r=await sbFetch('/auth/v1/user',{method:'PUT',token:tok,body:{password:n}});
    if(!r.ok){let code=r.data&&(r.data.error_code||r.data.code);return code==='weak_password'?L('Esa contraseña es muy fácil de adivinar. Prueba con otra.','That password is too easy to guess. Try another one.'):L('No se pudo guardar la contraseña','Could not save the password')+' ('+r.status+').'}
    $('#modalRoot').innerHTML='';notify(L('Contraseña actualizada','Password updated'));
  });
}

/* ===================== Aviso de privacidad y autorización de datos ===================== */
const AVISO_VERSION='2026-12-1',AVISO_CONTACTO_KEY='aic-aviso-contacto';
let avisoSkip=false; /* sin señal al reabrir: no se bloquea el ingreso por el aviso */
const AVISO_AUTORIZACION=()=>L('Confirmo que el miembro, o su acudiente si es menor de edad, leyó el aviso de privacidad y autorizó el tratamiento de sus datos personales para las finalidades descritas.','I confirm that the member, or their guardian if a minor, read the privacy notice and authorized the processing of their personal data for the purposes described.');
function needAviso(){return !!session&&!avisoSkip&&session.perfil.aviso_version!==AVISO_VERSION}
function avisoContacto(){let c='';try{c=localStorage.getItem(AVISO_CONTACTO_KEY)||''}catch(e){}return c.trim()||L('tu pastor o el presbítero del circuito','your pastor or the circuit presbyter')}
async function loadAvisoContacto(){
  if(!session)return false;
  try{
    let tok=await sbToken(),r=await sbFetch('/rest/v1/configuracion?clave=eq.aviso_contacto&select=valor',{token:tok});
    if(r.ok&&Array.isArray(r.data)&&r.data[0]){let v=r.data[0].valor;try{localStorage.setItem(AVISO_CONTACTO_KEY,typeof v==='string'?v:'')}catch(e){}return true}
  }catch(e){}
  return false;
}
function avisoHtml(){
  const S=[
    [L('Responsable','Controller'),L('Asamblea de Iglesias Cristianas – Concilio AIC, Circuito Córdoba.','Asamblea de Iglesias Cristianas – Concilio AIC, Circuito Córdoba.')],
    [L('Para qué usamos tus datos','What we use your data for'),L('Llevar el registro de miembros, pastores e iglesias del circuito, elaborar informes estadísticos y financieros internos, gestionar la formación en ITAIC y apoyar el cuidado pastoral. No se venden ni se entregan a terceros.','To keep the register of members, pastors and churches of the circuit, prepare internal statistical and financial reports, manage ITAIC training and support pastoral care. They are never sold or given to third parties.')],
    [L('Qué datos tratamos','What data we process'),L('Nombre, cédula, fecha de nacimiento o edad, sexo, estado civil, bautismo, iglesia a la que perteneces, estudios y, en el caso de los pastores, datos de contacto. La pertenencia a una iglesia es un dato sensible y suministrarlo es voluntario.','Name, ID number, date of birth or age, sex, marital status, baptism, the church you belong to, studies and, for pastors, contact details. Church membership is sensitive data and providing it is voluntary.')],
    [L('Tus derechos','Your rights'),L('Conocer, actualizar y corregir tus datos; pedir copia de tu autorización; revocarla; solicitar que se supriman; y presentar quejas ante la Superintendencia de Industria y Comercio. Puedes ejercerlos ante ','To know, update and correct your data; request a copy of your authorization; revoke it; ask for deletion; and file complaints with the Superintendencia de Industria y Comercio. You can exercise them with ')+reportEsc(avisoContacto())+'.'],
    [L('Menores de edad','Minors'),L('Los datos de niños y adolescentes se tratan solo con la autorización de su madre, padre o acudiente, cuidando su interés superior.','Children’s and teenagers’ data is processed only with the authorization of their mother, father or guardian, always in their best interest.')],
    [L('Seguridad','Security'),L('Acceso por roles y claves personales, y conexión cifrada.','Role-based access, personal passwords and encrypted connection.')],
    [L('Vigencia','Duration'),L('Mientras seas miembro o sea necesario. Después se suprimen o se anonimizan.','While you are a member or as long as necessary. Afterwards they are deleted or anonymized.')]
  ];
  return S.map(x=>`<h3>${x[0]}</h3><p>${x[0]===L('Tus derechos','Your rights')?x[1]:reportEsc(x[1])}</p>`).join('')+`<small class="aviso-ver">${L('Versión','Version')} ${AVISO_VERSION}</small>`;
}
function closeAviso(){let o=document.getElementById('avisoOverlay');if(o)o.remove()}
function showAviso(opts){
  opts=opts||{};closeAviso();
  let acc=!!opts.accept,admin=!!session&&role==='presbitero'&&['presbitero','respaldo'].some(r=>rolesOfSession().includes(r)),o=document.createElement('div');
  o.id='avisoOverlay';o.className='modal-backdrop aviso-overlay';
  o.innerHTML=`<form class="modal aviso-modal" id="avisoForm"><h2>${L('Aviso de privacidad y tratamiento de datos personales','Privacy notice and personal data processing')}</h2><div class="aviso-body" id="avisoBody">${avisoHtml()}</div>
    ${acc?`<label class="aviso-check"><input type="checkbox" id="avisoOk"> ${L('He leído el aviso de privacidad y autorizo el tratamiento de mis datos personales para las finalidades descritas.','I have read the privacy notice and authorize the processing of my personal data for the purposes described.')}</label>`:''}
    <p id="avisoMsg" class="login-msg" role="alert"></p>
    <div class="modal-actions">${acc?`<button type="button" class="secondary" id="avisoNo">${L('Cancelar','Cancel')}</button><button class="primary" type="submit">${L('Aceptar y continuar','Accept and continue')}</button>`:`${admin?`<button type="button" class="secondary" id="avisoEd">${L('Editar contacto','Edit contact')}</button>`:''}<button class="primary" type="submit">${L('Cerrar','Close')}</button>`}</div></form>`;
  document.body.appendChild(o);
  loadAvisoContacto().then(okk=>{if(okk&&document.getElementById('avisoBody'))document.getElementById('avisoBody').innerHTML=avisoHtml()});
  let msg=t=>{let m=o.querySelector('#avisoMsg');if(m)m.textContent=t};
  if(acc)o.querySelector('#avisoNo').onclick=()=>{closeAviso();forceLogout('')};
  let ed=o.querySelector('#avisoEd');if(ed)ed.onclick=()=>{closeAviso();avisoEditarContacto()};
  o.querySelector('#avisoForm').onsubmit=async e=>{
    e.preventDefault();
    if(!acc){closeAviso();return}
    if(!o.querySelector('#avisoOk').checked)return msg(L('Marca la casilla para continuar.','Check the box to continue.'));
    let btn=o.querySelector('button[type=submit]');btn.disabled=true;msg('');
    try{
      let tok=await sbToken();if(!tok){btn.disabled=false;return}
      let r=await sbFetch('/rest/v1/rpc/aceptar_aviso',{method:'POST',token:tok,body:{v:AVISO_VERSION}});
      if(!r.ok){msg(L('No se pudo registrar la aceptación','Could not record the acceptance')+' ('+r.status+').');btn.disabled=false;return}
      session.perfil.aviso_version=AVISO_VERSION;saveSession();closeAviso();enterApp();
    }catch(err){msg(L('Necesitas conexión a internet para aceptar el aviso.','You need an internet connection to accept the notice.'));btn.disabled=false}
  };
}
function avisoEditarContacto(){
  let actual='';try{actual=localStorage.getItem(AVISO_CONTACTO_KEY)||''}catch(e){}
  cuModal(`<h2>${L('Contacto del aviso de privacidad','Privacy notice contact')}</h2><p>${L('Aparece en el aviso como la persona o dato de contacto para ejercer los derechos sobre los datos personales. Por ejemplo: «el presbítero del circuito, Rev. … (teléfono o correo)».','Shown in the notice as who to contact to exercise rights over personal data.')}</p><div class="field"><label>${L('Contacto','Contact')}</label><input name="contacto" maxlength="200" value="${reportEsc(actual)}" placeholder="${L('Nombre, teléfono o correo','Name, phone or email')}"></div>`,L('Guardar','Save'),async fd=>{
    let v=String(fd.get('contacto')||'').trim();
    let tok=await sbToken(),r=await sbFetch('/rest/v1/configuracion?clave=eq.aviso_contacto',{method:'PATCH',token:tok,body:{valor:v},prefer:'return=representation'});
    if(!r.ok||!Array.isArray(r.data)||!r.data.length)return L('No se pudo guardar el contacto.','Could not save the contact.')+' ('+r.status+')';
    try{localStorage.setItem(AVISO_CONTACTO_KEY,v)}catch(e){}
    $('#modalRoot').innerHTML='';notify(L('Contacto guardado','Contact saved'));
  });
}
/* Autorización de datos al registrar un miembro (pastor) */
let baseOpenModalE18=openModal;
openModal=function(type){
  baseOpenModalE18.apply(this,arguments);
  if(type!=='member'||role!=='pastor')return;
  let form=document.getElementById('modalForm'),grid=form&&form.querySelector('.modal-grid');if(!grid)return;
  grid.insertAdjacentHTML('afterend',`<div class="aviso-auth"><label class="aviso-check"><input type="checkbox" name="autorizacion_datos" value="true"> ${AVISO_AUTORIZACION()}</label><div class="field" id="acudField" hidden><label>${L('Nombre del padre, madre o acudiente','Name of parent or guardian')}</label><input name="autorizacion_acudiente" maxlength="120"></div><button type="button" class="secondary aviso-link" id="avisoVer">${L('Ver aviso de privacidad','View privacy notice')}</button></div>`);
  let age=form.querySelector('[name=age]'),acud=form.querySelector('#acudField'),upd=()=>{acud.hidden=!(age.value!==''&&Number(age.value)<18)};
  age.addEventListener('input',upd);upd();
  form.querySelector('#avisoVer').onclick=()=>showAviso({});
  let prev=form.onsubmit;
  form.onsubmit=function(e){
    let chk=form.querySelector('[name=autorizacion_datos]'),ac=String(form.querySelector('[name=autorizacion_acudiente]').value||'').trim(),menor=Number(age.value)<18;
    if(!chk.checked){e.preventDefault();notify(L('Marca la autorización de datos para registrar al miembro.','Check the data authorization to register the member.'));return false}
    if(menor&&!ac){e.preventDefault();notify(L('Escribe el nombre del padre, madre o acudiente.','Enter the name of the parent or guardian.'));return false}
    let n0=members.length,r=prev?prev.call(this,e):undefined;
    if(members.length>n0){let m=members[0];m.autorizacion_datos=true;m.autorizacion_fecha=new Date().toISOString().slice(0,10);m.autorizacion_acudiente=menor?ac:'';}
    return r;
  };
};
/* Enlace al aviso en la pantalla de inicio */
(function(){let b=document.getElementById('privacyLink');if(b)b.addEventListener('click',()=>showAviso({}))})();

/* ===================== Menú Cuentas (presbítero y administrador ITAIC) ===================== */
const CU_ROLES={presbitero:['Presbítero','Presbyter'],respaldo:['Respaldo del presbítero','Presbyter backup'],tesorero:['Tesorero','Treasurer'],secretario:['Secretario','Secretary'],pastor:['Pastor','Pastor'],maestro:['Maestro ITAIC','ITAIC teacher'],itaic:['Administrador ITAIC','ITAIC administrator']};
const cuRolName=r=>(CU_ROLES[r]||[r,r])[lang==='es'?0:1];
const CU_TITLES=['Laic.','Exh.','Lic. Pd.','Lic. Pr.','Rev.'];
const cuNorm=v=>String(v==null?'':v).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
let cuState={list:null,loading:false,error:'',q:'',rol:''};
const cuAllowed=()=>!!session&&((role==='presbitero'&&['presbitero','respaldo'].some(r=>rolesOfSession().includes(r)))||(role==='itaic'&&rolesOfSession().includes('itaic')));
async function sbFunction(body){
  let tok=await sbToken();if(!tok)return {ok:false,error:L('Tu sesión venció. Ingresa de nuevo.','Your session expired. Sign in again.')};
  try{
    let r=await sbFetch('/functions/v1/gestionar-cuentas',{method:'POST',token:tok,body});
    if(r.data&&typeof r.data==='object'&&'ok' in r.data)return r.data;
    return {ok:false,error:L('No se pudo completar la acción','Could not complete the action')+' ('+r.status+').'};
  }catch(e){return {ok:false,error:L('Sin conexión. Esta acción necesita internet.','No connection. This action needs internet.')}}
}
async function loadCuentas(){
  cuState.loading=true;cuState.error='';
  try{
    let tok=await sbToken(),r=await sbFetch('/rest/v1/perfiles?select='+PERFIL_COLS+'&order=nombre.asc',{token:tok});
    if(r.ok&&Array.isArray(r.data)){r.data.forEach(normalizePerfil);cuState.list=r.data.filter(p=>role==='presbitero'||p.roles.includes('maestro'))}
    else cuState.error=L('No se pudo cargar la lista','Could not load the list')+' ('+r.status+').';
  }catch(e){cuState.error=L('Sin conexión. La gestión de cuentas necesita internet.','No connection. Account management needs internet.')}
  cuState.loading=false;if(page==='cuentas')renderPage();
}
function cuTableHtml(){
  let q=cuNorm(cuState.q),list=(cuState.list||[]).filter(p=>(!cuState.rol||p.roles.includes(cuState.rol))&&(!q||cuNorm(p.nombre).includes(q)||p.cedula.includes(q)));
  if(!list.length)return `<div class="empty">${L('No hay cuentas para mostrar.','No accounts to show.')}</div>`;
  let isP=role==='presbitero',rolesTxt=p=>ROLE_ORDER.filter(r=>p.roles.includes(r)).map(cuRolName).join(' · ');
  return `<div class="acc-tablewrap"><table class="data-table plain-table cu-table"><thead><tr><th>${L('Nombre','Name')}</th><th>${L('Cédula','ID number')}</th><th>${L('Roles','Roles')}</th><th>${L('Estado','Status')}</th><th></th></tr></thead><tbody>${list.map(p=>{
    let st=!p.activo?`<span class="status off">${L('Desactivada','Disabled')}</span>`:p.debe_cambiar_clave?`<span class="status pending">${L('Clave temporal','Temporary password')}</span>`:`<span class="status">${L('Activa','Active')}</span>`,self=session&&p.id===session.perfil.id,excl=p.roles.every(r=>r==='maestro'),c=reportEsc(p.cedula);
    let acts=(isP||excl)
      ?`<button class="secondary" data-cta="editar|${c}">${L('Editar','Edit')}</button> <button class="secondary" data-cta="clave|${c}">${L('Restablecer clave','Reset password')}</button>${self?'':` <button class="secondary" data-cta="estado|${c}">${p.activo?L('Desactivar','Disable'):L('Activar','Enable')}</button>`}${isP&&!self?` <button class="secondary" data-cta="eliminar|${c}" style="color:#b3261e">${L('Eliminar','Delete')}</button>`:''}`
      :`<button class="secondary" data-cta="quitar|${c}">${L('Quitar rol de maestro','Remove teacher role')}</button>`;
    return `<tr><td><strong>${reportEsc(displayName(p))}</strong>${p.roles.includes('pastor')&&p.iglesias&&p.iglesias.length?`<div class="cu-sub">${reportEsc(p.iglesias.join(', '))}</div>`:''}</td><td data-l="${L('Cédula','ID number')}">${c}</td><td data-l="${L('Roles','Roles')}">${reportEsc(isP||excl?rolesTxt(p):cuRolName('maestro'))}</td><td>${st}</td><td class="cu-actions">${acts}</td></tr>`}).join('')}</tbody></table></div>`;
}
function cuentasPage(){
  if(!cuAllowed())return `${pageHead(L('Cuentas','Accounts'),'')}<section class="panel"><div class="empty">${L('Disponible al ingresar con tu cuenta.','Available when signed in with your account.')}</div></section>`;
  if(!cuState.list&&!cuState.loading&&!cuState.error)loadCuentas();
  let list=cuState.list||[],sub=role==='presbitero'?L('Crea y administra las cuentas de ingreso de pastores, tesorero, secretario y maestros.','Create and manage sign-in accounts for pastors, treasurer, secretary and teachers.'):L('Crea y administra las cuentas de los maestros de ITAIC.','Create and manage ITAIC teacher accounts.');
  let rolOpts=role==='presbitero'?`<select id="cuRolFilter"><option value="">${L('Todos los roles','All roles')}</option>${Object.keys(CU_ROLES).map(r=>`<option value="${r}" ${cuState.rol===r?'selected':''}>${reportEsc(cuRolName(r))}</option>`).join('')}</select>`:'';
  let body=cuState.error?`<div class="empty">${reportEsc(cuState.error)}<br><button class="secondary" data-cta="recargar" style="margin-top:10px">${L('Reintentar','Retry')}</button></div>`:!cuState.list?`<div class="empty">${L('Cargando cuentas…','Loading accounts…')}</div>`:cuTableHtml();
  return `${pageHead(L('Cuentas','Accounts'),sub,`<button class="primary" data-cta="nueva">+ ${L('Nueva cuenta','New account')}</button>`)}${stats([['⚿',L('Cuentas','Accounts'),list.length,L('registradas','registered')],['✓',L('Activas','Active'),list.filter(p=>p.activo).length,L('pueden ingresar','can sign in')],['!',L('Clave temporal','Temporary password'),list.filter(p=>p.debe_cambiar_clave).length,L('aún no la cambian','not changed yet')]])}<section class="panel"><div class="cu-toolbar"><input id="cuSearch" type="search" placeholder="${L('Buscar por nombre o cédula','Search by name or ID number')}" value="${reportEsc(cuState.q)}">${rolOpts}</div><div id="cuTable">${body}</div></section>`;
}
/* ----- ventanas ----- */
function cuModal(inner,okLabel,onSubmit,opts={}){
  $('#modalRoot').innerHTML=`<div class="modal-backdrop"><form class="modal cu-modal" id="cuForm">${inner}<p id="cuMsg" class="login-msg" role="alert"></p><div class="modal-actions"><button type="button" class="secondary" id="cuCancel" ${opts.noCancel?'style="display:none"':''}>${L('Cancelar','Cancel')}</button>${okLabel?`<button class="primary" type="submit">${okLabel}</button>`:''}</div></form></div>`;
  $('#cuCancel').onclick=()=>{$('#modalRoot').innerHTML=''};
  $('#cuForm').onsubmit=async e=>{
    e.preventDefault();let btn=$('#cuForm button[type=submit]'),msg=t=>{let m=$('#cuMsg');if(m)m.textContent=t};
    if(btn)btn.disabled=true;msg('');
    try{let err=await onSubmit(new FormData(e.target),msg);if(err){msg(err);if(btn)btn.disabled=false}}
    catch(x){msg(String(x&&x.message||x));if(btn)btn.disabled=false}
  };
}
function cuShowClave(titulo,cedula,clave){
  cuModal(`<h2>${titulo}</h2><p>${L('Entrega estos datos a la persona. La clave se muestra una sola vez y deberá cambiarla en su primer ingreso.','Give these details to the person. The password is shown only once and must be changed on first sign-in.')}</p><div class="cu-code"><div><small>${L('Usuario (cédula)','User (ID number)')}</small><b>${reportEsc(cedula)}</b></div><div><small>${L('Clave temporal','Temporary password')}</small><b>${reportEsc(clave)}</b></div></div><button type="button" class="secondary" id="cuCopy" style="width:100%">${L('Copiar usuario y clave','Copy user and password')}</button>`,L('Listo','Done'),()=>{$('#modalRoot').innerHTML='';loadCuentas()},{noCancel:true});
  $('#cuCopy').onclick=async()=>{
    let txt=L('Usuario','User')+': '+cedula+'\n'+L('Clave temporal','Temporary password')+': '+clave;
    try{await navigator.clipboard.writeText(txt);notify(L('Copiado','Copied'))}catch(e){notify(L('No se pudo copiar. Anótalos manualmente.','Could not copy. Write them down.'))}
  };
}
function cuCandidates(){
  let out=[],seen=new Set();
  pastorsList.forEach(p=>{let c=cleanId(p.idNumber);if(!c||seen.has(c))return;seen.add(c);out.push({cedula:c,nombre:p.baseName||p.name,titulo:CU_TITLES.includes(p.title)?p.title:'',fuente:'pastor',iglesias:churches.filter(x=>x[2]===p.name).map(x=>x[0])})});
  members.filter(m=>!m.virtualPastor).forEach(m=>{let c=cleanId(m.id);if(!c||seen.has(c))return;seen.add(c);out.push({cedula:c,nombre:m.rawName||m.name,titulo:CU_TITLES.includes(m.title)?m.title:'',fuente:'miembro',iglesias:m.church?[m.church]:[]})});
  return out.sort((a,b)=>a.nombre.localeCompare(b.nombre));
}
function cuIglesiasField(cf){
  return `<div class="field" id="cuIgl" ${cf.roles.includes('pastor')?'':'hidden'}><label>${L('Iglesias a cargo','Churches in charge')}</label><p class="muted" style="font-size:12px;margin:0">${L('Las iglesias del pastor se asignan desde Iglesias. Puedes crear la cuenta sin asignarle una ahora: las verá en cuanto se la asignes.','A pastor’s churches are assigned from Churches. You can create the account without one now: he will see them as soon as you assign one.')}</p><p class="muted" style="font-size:12px;margin:6px 0 0">${L('Para que figure en Pastores: si la persona ya es miembro, se convierte en pastor al guardar; si no es miembro, créala primero en Pastores. Los roles se pueden combinar libremente.','To appear under Pastors: if the person is already a member, they become a pastor when you save; if not, create them first under Pastors. Roles can be combined freely.')}</p></div>`;
}
function cuRolesField(cf,locked,keep){
  keep=[].concat(keep||[]);
  let keys=role==='presbitero'?ROLE_ORDER:['maestro'];
  return `<div class="field"><label>${L('Roles de la cuenta','Account roles')}</label><div class="cu-checks cu-roles">${keys.map(r=>`<label class="cu-check"><input type="checkbox" name="rol" value="${r}" ${cf.roles.includes(r)?'checked':''} ${locked||keep.includes(r)?'disabled':''}> ${reportEsc(cuRolName(r))}</label>`).join('')}</div></div>`;
}
const cuRolesMarcados=()=>$$('#cuForm input[name=rol]').filter(x=>x.checked).map(x=>x.value);
function cuBindRol(cf){
  $$('#cuForm input[name=rol]').forEach(i=>i.onchange=()=>{cf.roles=cuRolesMarcados();let g=$('#cuIgl');if(g)g.hidden=!cf.roles.includes('pastor')});
  $$('#cuForm input[name=iglesia]').forEach(i=>i.onchange=()=>{cf.igl=$$('#cuForm input[name=iglesia]').filter(x=>x.checked).map(x=>x.value)});
}
function cuNueva(){
  let isP=role==='presbitero',cf={mode:'lista',sel:null,roles:isP?[]:['maestro'],igl:[]},cands=cuCandidates(),have=new Set((cuState.list||[]).map(p=>p.cedula));
  cuModal(`<h2>${L('Nueva cuenta','New account')}</h2><div id="cuBody"></div>`,L('Crear cuenta','Create account'),async(fd)=>{
    let nuevo=cf.mode==='nuevo';
    if(!nuevo&&!cf.sel)return L('Elige una persona de la lista.','Pick a person from the list.');
    let cedula=cleanId(nuevo?fd.get('cedula'):cf.sel.cedula),nombre=String(nuevo?fd.get('nombre')||'':cf.sel.nombre).trim(),titulo=nuevo?String(fd.get('titulo')||''):cf.sel.titulo;
    if(!cedula||!nombre)return L('Escribe la cédula y el nombre.','Enter the ID number and name.');
    let roles=isP?cuRolesMarcados():['maestro'];
    if(!roles.length)return L('Marca al menos un rol.','Check at least one role.');
    let igl=$$('#cuForm input[name=iglesia]').filter(x=>x.checked).map(x=>x.value);
    let r=await sbFunction({accion:'crear',cedula,nombre,titulo:titulo||null,roles,iglesias:roles.includes('pastor')?igl:[]});
    if(!r.ok)return r.error;
    if(r.ya_existia){
      cuModal(`<h2>${L('Esa persona ya tenía cuenta','This person already had an account')}</h2><p><b>${reportEsc(nombre)}</b> · ${reportEsc(cedula)}<br>${r.rol_agregado?L('Se le agregó el rol de Maestro ITAIC. Ingresa con su misma clave.','The ITAIC Teacher role was added. They sign in with their same password.'):L('Ya tenía el rol de Maestro ITAIC.','They already had the ITAIC Teacher role.')}</p>`,L('Listo','Done'),()=>{$('#modalRoot').innerHTML='';loadCuentas()},{noCancel:true});
      return;
    }
    $('#modalRoot').innerHTML='';cuShowClave(L('Cuenta creada','Account created'),r.cedula,r.clave_temporal);
  });
  const paint=()=>{
    let lista=cf.mode==='lista',b=$('#cuBody'),seg=`<div class="cu-seg"><button type="button" data-m="lista" class="${lista?'on':''}">${L('Elegir de la lista','Pick from list')}</button><button type="button" data-m="nuevo" class="${lista?'':'on'}">${L('Crear desde cero','Create from scratch')}</button></div>`,inner='';
    if(lista&&!cf.sel){
      inner=`<div class="field"><label>${L('Buscar entre pastores y miembros','Search pastors and members')}</label><input id="cuQ" type="search" autocomplete="off" placeholder="${L('Nombre o cédula','Name or ID number')}"></div><div class="cu-res" id="cuRes"></div>`;
    }else if(lista){
      let s=cf.sel;
      inner=`<div class="cu-picked"><div><b>${reportEsc((s.titulo?s.titulo+' ':'')+s.nombre)}</b><small>${reportEsc(s.cedula)} · ${s.fuente==='pastor'?L('Pastor','Pastor'):L('Miembro','Member')}</small></div><button type="button" class="secondary" id="cuChange">${L('Cambiar','Change')}</button></div>
      <div class="modal-grid"><div class="field"><label>${L('Cédula','ID number')}</label><input class="cu-lock" value="${reportEsc(s.cedula)}" readonly></div><div class="field"><label>${L('Nombre','Name')}</label><input class="cu-lock" value="${reportEsc(s.nombre)}" readonly></div></div>${cuRolesField(cf,!isP)}${cuIglesiasField(cf)}`;
    }else{
      inner=`<div class="modal-grid"><div class="field"><label>${L('Cédula','ID number')}</label><input name="cedula" required inputmode="text" autocomplete="off"></div><div class="field"><label>${L('Título','Title')}</label><select name="titulo"><option value="">—</option>${CU_TITLES.map(x=>`<option>${x}</option>`).join('')}</select></div></div><div class="field"><label>${L('Nombre completo','Full name')}</label><input name="nombre" required maxlength="120" autocomplete="off"></div>${cuRolesField(cf,!isP)}${cuIglesiasField(cf)}`;
    }
    b.innerHTML=seg+inner;
    b.querySelectorAll('.cu-seg button').forEach(x=>x.onclick=()=>{cf.mode=x.dataset.m;cf.sel=null;cf.igl=[];cf.roles=isP?[]:['maestro'];paint()});
    let ced=b.querySelector('input[name=cedula]');if(ced)ced.oninput=()=>{let c=cleanId(ced.value);if(c!==ced.value)ced.value=c};
    let ch=$('#cuChange');if(ch)ch.onclick=()=>{cf.sel=null;cf.igl=[];cf.roles=isP?[]:['maestro'];paint()};
    let q=$('#cuQ');
    if(q){
      const draw=()=>{
        let n=cuNorm(q.value),rows=cands.filter(c=>!n||cuNorm(c.nombre).includes(n)||c.cedula.includes(n)).slice(0,30);
        $('#cuRes').innerHTML=rows.length?rows.map(c=>`<button type="button" class="cu-res-item" data-ced="${reportEsc(c.cedula)}" ${have.has(c.cedula)?'disabled':''}><b>${reportEsc((c.titulo?c.titulo+' ':'')+c.nombre)}</b><small>${reportEsc(c.cedula)} · ${c.fuente==='pastor'?L('Pastor','Pastor'):L('Miembro','Member')}${c.iglesias.length?' · '+reportEsc(c.iglesias.join(', ')):''}</small>${have.has(c.cedula)?`<em>${isP?L('Ya tiene cuenta','Already has an account'):L('Ya es maestro','Already a teacher')}</em>`:''}</button>`).join(''):`<div class="empty" style="padding:14px">${L('Nadie coincide con la búsqueda.','No one matches the search.')}</div>`;
      };
      q.oninput=draw;draw();
      $('#cuRes').onclick=e=>{let it=e.target.closest('.cu-res-item');if(!it||it.disabled)return;let c=cands.find(x=>x.cedula===it.dataset.ced);if(!c)return;cf.sel=c;cf.roles=!isP?['maestro']:c.fuente==='pastor'?['pastor']:[];cf.igl=c.iglesias.slice();paint()};
    }
    cuBindRol(cf);
  };
  paint();
}
function cuEditar(p){
  let isP=role==='presbitero',self=p.id===session.perfil.id,cf={roles:p.roles.slice(),igl:(p.iglesias||[]).slice()};
  cuModal(`<h2>${L('Editar cuenta','Edit account')}</h2><div class="modal-grid"><div class="field"><label>${L('Cédula','ID number')}</label><input name="cedula" value="${reportEsc(p.cedula)}" ${isP?'':'readonly class="cu-lock"'} required></div><div class="field"><label>${L('Título','Title')}</label><select name="titulo"><option value="">—</option>${CU_TITLES.map(x=>`<option ${p.titulo===x?'selected':''}>${x}</option>`).join('')}</select></div></div><div class="field"><label>${L('Nombre completo','Full name')}</label><input name="nombre" value="${reportEsc(p.nombre)}" required maxlength="120"></div>${isP?cuRolesField(cf,false,self?['presbitero','respaldo'].filter(r=>p.roles.includes(r)):[]):''}${isP?cuIglesiasField(cf):''}${self&&isP?`<p class="muted">${L('Si cambias tu propia cédula, desde el próximo ingreso usa la nueva.','If you change your own ID number, use the new one from your next sign-in.')}</p>`:''}`,L('Guardar','Save'),async(fd)=>{
    let cedula=cleanId(fd.get('cedula')),nombre=String(fd.get('nombre')||'').trim(),titulo=String(fd.get('titulo')||'');
    if(!cedula||!nombre)return L('Escribe la cédula y el nombre.','Enter the ID number and name.');
    let body={accion:'editar',cedula:p.cedula,nombre,titulo:titulo||null};
    if(isP){
      let roles=cuRolesMarcados(),igl=$$('#cuForm input[name=iglesia]').filter(x=>x.checked).map(x=>x.value);
      if(!roles.length)return L('Marca al menos un rol.','Check at least one role.');
      if(cedula!==p.cedula)body.nueva_cedula=cedula;
      body.roles=roles;body.iglesias=roles.includes('pastor')?igl:[];
    }
    let r=await sbFunction(body);if(!r.ok)return r.error;
    $('#modalRoot').innerHTML='';notify(L('Cuenta actualizada','Account updated'));
    if(self){try{let tok=await sbToken(),pr=await sbPerfil(tok,session.perfil.id);if(pr.ok&&pr.data){session.perfil=pr.data;normalizePerfil(session.perfil);saveSession();if(!session.perfil.roles.includes(activeKey||role))switchRole(pickActiveRole());else applyRealUser()}}catch(e){}}
    loadCuentas();
  });
  cuBindRol(cf);
}
function cuConfirmar(titulo,texto,ok,accion,after){
  cuModal(`<h2>${titulo}</h2><p>${texto}</p>`,ok,async()=>{let r=await accion();if(!r.ok)return r.error;$('#modalRoot').innerHTML='';after(r)});
}
document.addEventListener('click',e=>{
  let b=e.target.closest('[data-cta]');if(!b||!cuAllowed())return;
  let [act,ced]=b.dataset.cta.split('|'),p=(cuState.list||[]).find(x=>x.cedula===ced);
  if(act==='nueva')cuNueva();
  else if(act==='recargar'){cuState.error='';cuState.list=null;renderPage()}
  else if(act==='editar'&&p)cuEditar(p);
  else if(act==='quitar'&&p)cuConfirmar(L('Quitar rol de maestro','Remove teacher role'),L('A ','')+'<b>'+reportEsc(displayName(p))+'</b>'+L(' se le quitará solo el rol de Maestro ITAIC. Sus demás roles no cambian.',' will lose only the ITAIC Teacher role. Their other roles stay the same.'),L('Quitar rol','Remove role'),()=>sbFunction({accion:'quitar_rol',cedula:p.cedula}),()=>{notify(L('Rol de maestro quitado','Teacher role removed'));loadCuentas()});
  else if(act==='eliminar'&&p&&role==='presbitero')cuConfirmar(L('Eliminar cuenta definitivamente','Delete account permanently'),L('Se eliminará para siempre la cuenta de ','The account of ')+'<b>'+reportEsc(displayName(p))+'</b>'+L('. Dejará de poder ingresar y no se puede deshacer. Su ficha como miembro o pastor se conserva, igual que el historial de movimientos.',' will be deleted forever. They will no longer be able to sign in and this cannot be undone. Their member or pastor record and the movement history are kept.'),L('Eliminar','Delete'),()=>sbFunction({accion:'eliminar',cedula:p.cedula}),()=>{notify(L('Cuenta eliminada','Account deleted'));loadCuentas()});
  else if(act==='clave'&&p)cuConfirmar(L('Restablecer clave','Reset password'),L('Se creará una clave temporal nueva para ','A new temporary password will be created for ')+'<b>'+reportEsc(displayName(p))+'</b>'+L('. Esa persona deberá cambiarla al ingresar.','. They must change it when signing in.'),L('Restablecer','Reset'),()=>sbFunction({accion:'restablecer',cedula:p.cedula}),r=>cuShowClave(L('Clave restablecida','Password reset'),r.cedula,r.clave_temporal));
  else if(act==='estado'&&p){let on=!p.activo;cuConfirmar(on?L('Activar cuenta','Enable account'):L('Desactivar cuenta','Disable account'),on?L('Esta persona podrá volver a ingresar a la app: ','This person will be able to sign in again: ')+'<b>'+reportEsc(displayName(p))+'</b>.':L('Esta persona ya no podrá ingresar a la app: ','This person will no longer be able to sign in: ')+'<b>'+reportEsc(displayName(p))+'</b>.',on?L('Activar','Enable'):L('Desactivar','Disable'),()=>sbFunction({accion:'estado',cedula:p.cedula,activo:on}),()=>{notify(on?L('Cuenta activada','Account enabled'):L('Cuenta desactivada','Account disabled'));loadCuentas()})}
});
document.addEventListener('input',e=>{if(e.target&&e.target.id==='cuSearch'){cuState.q=e.target.value;let t=$('#cuTable');if(t&&cuState.list)t.innerHTML=cuTableHtml()}});
document.addEventListener('change',e=>{if(e.target&&e.target.id==='cuRolFilter'){cuState.rol=e.target.value;let t=$('#cuTable');if(t&&cuState.list)t.innerHTML=cuTableHtml()}});
/* Ítem "Cuentas" en el menú lateral y su página */
let baseRenderNavE17=renderNav;
renderNav=function(){
  baseRenderNavE17.apply(this,arguments);
  let nav=document.getElementById('navigation');if(!nav||!cuAllowed())return;
  let b=document.createElement('button');b.className='nav-item'+(page==='cuentas'?' active':'');b.dataset.page='cuentas';
  b.innerHTML=`<span class="nav-icon">⚿</span>${L('Cuentas','Accounts')}`;
  b.onclick=()=>{page='cuentas';cuState.list=null;cuState.error='';$('#sidebar').classList.remove('open');renderNav();renderPage()};
  nav.appendChild(b);
};
let baseRenderPageE17=renderPage;
renderPage=function(){
  if(page==='cuentas'){
    if(!cuAllowed()){page='dashboard';return baseRenderPageE17.apply(this,arguments)}
    $('#breadcrumb').textContent=L('Cuentas','Accounts');$('#content').innerHTML=cuentasPage();return;
  }
  return baseRenderPageE17.apply(this,arguments);
};

/*__BOOT__*/
/* Los datos de ejemplo se cargan al final, cuando todo el código ya está definido. Los módulos nuevos se agregan ANTES de esta línea. */
seedDemoData();
seedPastors();


/* ---------- Miembros: Vida espiritual (estado, historial de estados y fechas) ---------- */
/* Campos del miembro (iguales a las columnas de Supabase): estado_membresia, fecha_ingreso, fecha_bautismo (en agua),
   fecha_bautismo_espiritu, fecha_profesion_fe, fecha_dedicacion. Locales por ahora: estado_desde e historial_estados. */
const VS_ESTADOS=[['activo','Activo','Active'],['pasivo','Pasivo','Passive'],['probante','Probante','Probationer'],['ausente','Ausente','Absent']];
function vsHoy(){let d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function vsFecha(iso){if(!iso)return L('fecha no registrada','date not recorded');let p=String(iso).split('-');return p.length===3?p[2]+'/'+p[1]+'/'+p[0]:String(iso)}
function vsEstadoNombre(k){let e=VS_ESTADOS.find(x=>x[0]===k)||VS_ESTADOS[0];return L(e[1],e[2])}
function vsEstadoClase(k){return k==='ausente'?'status off':(k==='activo'?'status':'status pending')}
function vsEstadoBadge(m){let k=(m&&m.estado_membresia)||'activo';return `<span class="${vsEstadoClase(k)}">${vsEstadoNombre(k)}</span>`}
function vsCampoFecha(name,label,val,hidden,id){return `<div class="field"${hidden?' hidden':''}${id?` id="${id}"`:''}><label>${label}</label><input type="date" name="${name}" max="${vsHoy()}" value="${reportEsc(val||'')}"></div>`}
function vsCampos(m,esNuevo){
  m=m||{};let est=m.estado_membresia||'activo';
  return `<div class="vs-section"><div class="eyebrow-line">${L('VIDA ESPIRITUAL','SPIRITUAL LIFE')}</div><div class="modal-grid"><div class="field"><label>${L('Estado','Status')}</label><select name="vs_estado">${VS_ESTADOS.map(e=>`<option value="${e[0]}" ${e[0]===est?'selected':''}>${L(e[1],e[2])}</option>`).join('')}</select></div>${esNuevo?'':vsCampoFecha('vs_estado_fecha',L('Fecha del cambio de estado *','Status change date *'),vsHoy(),true,'vsEstadoFechaField')}${vsCampoFecha('vs_ingreso',L('Fecha de ingreso','Membership date'),m.fecha_ingreso)}${vsCampoFecha('vs_bautismo_agua',L('Bautismo en agua *','Water baptism *'),m.fecha_bautismo,true,'vsBautAguaField')}${vsCampoFecha('vs_bautismo_espiritu',L('Bautismo del Espíritu Santo','Baptism of the Holy Spirit'),m.fecha_bautismo_espiritu)}${vsCampoFecha('vs_profesion',L('Profesión de fe','Profession of faith'),m.fecha_profesion_fe)}${vsCampoFecha('vs_dedicacion',L('Dedicación','Dedication'),m.fecha_dedicacion)}</div></div>`;
}
function vsConectar(form){
  let bap=form.querySelector('[name=baptized]'),agua=form.querySelector('#vsBautAguaField'),est=form.querySelector('[name=vs_estado]'),cf=form.querySelector('#vsEstadoFechaField'),orig=est?est.value:'';
  let updBap=()=>{if(agua&&bap)agua.hidden=bap.value!=='true'},updEst=()=>{if(cf&&est)cf.hidden=est.value===orig};
  if(bap)bap.addEventListener('change',updBap);if(est)est.addEventListener('change',updEst);updBap();updEst();
}
function vsValor(form,n){let e=form.querySelector('[name='+n+']');return e&&!e.closest('[hidden]')?String(e.value||''):''}
function vsValidar(form){
  let hoy=vsHoy(),bap=form.querySelector('[name=baptized]'),cf=form.querySelector('[name=vs_estado_fecha]');
  if(bap&&bap.value==='true'&&!vsValor(form,'vs_bautismo_agua')){notify(L('Indica la fecha de bautismo en agua.','Enter the water baptism date.'));return false}
  if(cf&&!cf.closest('[hidden]')&&!cf.value){notify(L('Indica la fecha del cambio de estado.','Enter the status change date.'));return false}
  for(let n of ['vs_estado_fecha','vs_ingreso','vs_bautismo_agua','vs_bautismo_espiritu','vs_profesion','vs_dedicacion']){
    if(vsValor(form,n)>hoy){notify(L('Las fechas no pueden ser futuras.','Dates cannot be in the future.'));return false}
  }
  return true;
}
function vsAplicar(m,form,esNuevo){
  let g=n=>{let e=form.querySelector('[name='+n+']');return e?String(e.value||''):''},bap=form.querySelector('[name=baptized]');
  m.fecha_ingreso=g('vs_ingreso');
  m.fecha_bautismo=(bap&&bap.value==='true')?g('vs_bautismo_agua'):'';
  m.fecha_bautismo_espiritu=g('vs_bautismo_espiritu');m.fecha_profesion_fe=g('vs_profesion');m.fecha_dedicacion=g('vs_dedicacion');
  let nuevo=g('vs_estado')||'activo';
  if(esNuevo){m.estado_membresia=nuevo;m.estado_desde=m.fecha_ingreso||vsHoy();m.historial_estados=[{estado:nuevo,fecha:m.estado_desde}];return}
  let prev=m.estado_membresia||'activo';
  if(!Array.isArray(m.historial_estados)||!m.historial_estados.length)m.historial_estados=[{estado:prev,fecha:m.estado_desde||''}];
  if(nuevo!==prev){let f=g('vs_estado_fecha')||vsHoy();m.historial_estados.push({estado:nuevo,fecha:f});m.estado_membresia=nuevo;m.estado_desde=f}
  else m.estado_membresia=prev;
}
function vsVista(m){
  let row=(k,v)=>`<div class="info-row"><span>${k}</span><b>${reportEsc(v||'—')}</b></div>`,est=m.estado_membresia||'activo',hist=(Array.isArray(m.historial_estados)?m.historial_estados.slice():[]).reverse();
  let desde=m.estado_desde?` · ${L('desde','since')} ${vsFecha(m.estado_desde)}`:'';
  return `<div class="eyebrow-line" style="margin:14px 0 6px">${L('VIDA ESPIRITUAL','SPIRITUAL LIFE')}</div>${row(L('Estado','Status'),vsEstadoNombre(est)+desde)}${row(L('Fecha de ingreso','Membership date'),m.fecha_ingreso?vsFecha(m.fecha_ingreso):'')}${row(L('Bautismo en agua','Water baptism'),m.fecha_bautismo?vsFecha(m.fecha_bautismo):(m.baptized?L('fecha no registrada','date not recorded'):''))}${row(L('Bautismo del Espíritu Santo','Baptism of the Holy Spirit'),m.fecha_bautismo_espiritu?vsFecha(m.fecha_bautismo_espiritu):'')}${row(L('Profesión de fe','Profession of faith'),m.fecha_profesion_fe?vsFecha(m.fecha_profesion_fe):'')}${row(L('Dedicación','Dedication'),m.fecha_dedicacion?vsFecha(m.fecha_dedicacion):'')}${hist.length?`<div class="vs-hist-title">${L('Historial de estados','Status history')}</div><ul class="vs-hist">${hist.map(h=>`<li><span class="${vsEstadoClase(h.estado)}">${vsEstadoNombre(h.estado)}</span><small>${vsFecha(h.fecha)}</small></li>`).join('')}</ul>`:''}`;
}
let baseOpenModalVS=openModal;
openModal=function(type){
  baseOpenModalVS.apply(this,arguments);
  if(type!=='member'||role!=='pastor')return;
  let form=document.getElementById('modalForm'),grid=form&&form.querySelector('.modal-grid');if(!grid)return;
  grid.insertAdjacentHTML('afterend',vsCampos(null,true));
  vsConectar(form);
  let prev=form.onsubmit;
  form.onsubmit=function(e){
    if(!vsValidar(form)){e.preventDefault();return false}
    let n0=members.length,r=prev?prev.call(this,e):undefined;
    if(members.length>n0){
      let m=members[0];vsAplicar(m,form,true);
      Object.keys(m).filter(k=>k.indexOf('vs_')===0).forEach(k=>delete m[k]);
      if(page==='members'||page==='secretary')renderPage();
    }
    return r;
  };
};
let baseEditMemberVS=editMember;
editMember=function(id){
  baseEditMemberVS.apply(this,arguments);
  let m=members.find(x=>x.id===id),form=document.getElementById('modalForm'),grid=form&&form.querySelector('.modal-grid');
  if(!m||!grid||role!=='pastor')return;
  grid.insertAdjacentHTML('afterend',vsCampos(m,false));
  vsConectar(form);
  let prev=form.onsubmit;
  form.onsubmit=function(e){
    if(!vsValidar(form)){e.preventDefault();return false}
    let nuevoId=String((form.querySelector('[name=id]')||{}).value||'').trim(),r=prev?prev.call(this,e):undefined;
    let guardado=!document.getElementById('modalForm'),duplicado=members.some(x=>x!==m&&x.id===nuevoId);
    if(guardado&&!duplicado){vsAplicar(m,form,false);renderPage()}
    return r;
  };
};
let baseViewMemberVS=viewMember;
viewMember=function(id){
  baseViewMemberVS.apply(this,arguments);
  let m=members.find(x=>x.id===id),root=document.getElementById('modalRoot'),ancla=root&&root.querySelector('.eyebrow-line');
  if(m&&ancla)ancla.insertAdjacentHTML('beforebegin',m.virtualPastor?vsVistaPastor(m):vsVista(m));
};

/* ---------- Miembros: traslado entre iglesias y libro de movimientos ---------- */
/* Cada traslado crea dos registros enlazados (mismos nombres de campo que la tabla movimientos de Supabase):
   baja_traslado_aic en la iglesia de origen e ingreso_traslado_aic en la iglesia destino. */
const movimientos=[];
PERSIST_VARS.push('movimientos');
function movPuedeTrasladar(){return !session?(role==='pastor'||role==='presbitero'):(role==='presbitero'||(role==='pastor'&&!pastorSinIglesia()))}
/* Quién puede mover (trasladar, dar de baja, restaurar) a esta persona: a un miembro común, el pastor de su iglesia y el presbítero;
   a un pastor, el presbítero y el secretario (la base lo valida igual) */
function movBotones(m){
  if(m.virtualPastor)return !!(session&&m.esReal&&(role==='presbitero'||role==='secretario'));
  return movPuedeTrasladar()&&!(role==='pastor'&&m.church!==HOME_CHURCH);
}
function trasladoDialogo(id){
  let m=members.find(x=>x.id===id);
  if(!m||!movBotones(m))return;
  let destinos=(m.virtualPastor?churches.filter(c=>c[2]===m.name):(session&&movDestinos.length?movDestinos.map(d=>[d.nombre]):churches)).filter(c=>c[0]!==m.church);
  if(!destinos.length){notify(m.virtualPastor?L('Un pastor solo se traslada entre las iglesias que pastorea. Para cambiarlo de iglesia, asígnalo en Iglesias.','A pastor can only be moved between churches he pastors. To change his church, assign him under Churches.'):L('No hay otra iglesia a la cual trasladar.','There is no other church to transfer to.'));return}
  $('#modalRoot').innerHTML=`<div class="modal-backdrop"><form class="modal" id="modalForm"><h2>${L('Trasladar miembro','Transfer member')}</h2><p>${reportEsc(m.name)} · ${reportEsc(m.church)}</p><div class="field"><label>${L('Iglesia destino *','Destination church *')}</label><select name="destino"><option value="">${L('Selecciona la iglesia','Select the church')}</option>${destinos.map(c=>`<option value="${reportEsc(c[0])}">${reportEsc(c[0])}</option>`).join('')}</select></div><div class="field"><label>${L('Fecha del traslado *','Transfer date *')}</label><input type="date" name="fecha" value="${vsHoy()}" max="${vsHoy()}"></div><div class="field"><label>${L('Nota (opcional)','Note (optional)')}</label><input name="nota" maxlength="200"></div><div class="modal-actions"><button type="button" class="secondary" id="cancelModal">${t('cancel')}</button><button class="primary">${L('Trasladar','Transfer')}</button></div></form></div>`;
  $('#cancelModal').onclick=()=>$('#modalRoot').innerHTML='';
  $('#modalForm').onsubmit=e=>{
    e.preventDefault();
    let f=e.target,destino=f.querySelector('[name=destino]').value,fecha=f.querySelector('[name=fecha]').value,nota=f.querySelector('[name=nota]').value.trim();
    if(!destino){notify(L('Selecciona la iglesia destino.','Select the destination church.'));return}
    if(!fecha){notify(L('Indica la fecha del traslado.','Enter the transfer date.'));return}
    if(fecha>vsHoy()){notify(L('La fecha no puede ser futura.','The date cannot be in the future.'));return}
    if(session){movRealTrasladar(m,destino,fecha,nota);return}
    if(destino===m.church||!churches.some(c=>c[0]===destino))return;
    let origen=m.church,tid='t'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
    let base={miembro_id:m.id,miembro_nombre:m.name,iglesia_origen:origen,iglesia_destino:destino,fecha:fecha,edad_al_registrar:m.age,nota:nota,traslado_id:tid};
    movimientos.unshift(Object.assign({id:tid+'b',tipo:'baja_traslado_aic',iglesia:origen},base),Object.assign({id:tid+'i',tipo:'ingreso_traslado_aic',iglesia:destino},base));
    m.church=destino;
    try{syncChurchCounts()}catch(err){}
    $('#modalRoot').innerHTML='';
    notify(L('Traslado registrado.','Transfer recorded.'));
    renderPage();persistSoon();
  };
}
window.addEventListener('click',e=>{
  let el=e.target&&e.target.closest?e.target.closest('[data-it7]'):null;if(!el)return;
  let a=el.dataset.it7.split('|');if(a[0]!=='transferMember')return;
  e.preventDefault();e.stopImmediatePropagation();trasladoDialogo(a.slice(1).join('|'));
},true);
let baseViewMemberMov=viewMember;
viewMember=function(id){
  baseViewMemberMov.apply(this,arguments);
  let m=members.find(x=>x.id===id),cerrar=document.getElementById('closeInfo');
  if(m&&cerrar&&movBotones(m))
    cerrar.insertAdjacentHTML('beforebegin',`<button type="button" class="secondary" data-it7="transferMember|${reportEsc(m.id)}">⇄ ${L('Trasladar','Transfer')}</button>`);
};
function movVisibles(){
  if(role==='pastor')return movimientos.filter(r=>r.iglesia===HOME_CHURCH);
  return movimientos.filter(r=>!r.traslado_id||String(r.tipo).indexOf('baja')===0);
}
function movTipoTexto(r){
  if(r.traslado_id&&role!=='pastor')return L('Traslado entre iglesias','Transfer between churches');
  if(r.tipo==='baja_traslado_aic')return L('Salida por traslado','Transfer out');
  if(r.tipo==='ingreso_traslado_aic')return L('Entrada por traslado','Transfer in');
  if(r.tipo==='baja_defuncion')return L('Baja por defunción','Removed: deceased');
  if(r.tipo==='baja_apartado')return L('Baja: apartado','Removed: set apart');
  if(r.tipo==='baja_traslado_otra_mision')return L('Baja: traslado a otra misión','Removed: transfer to another mission');
  if(r.tipo==='ingreso_restaurado')return L('Ingreso por restauración','Restored to membership');
  return String(r.tipo||'');
}
function movPanel(){
  let filas=movVisibles().slice(0,100).map(r=>`<tr><td>${vsFecha(r.fecha)}</td><td><strong>${reportEsc(r.miembro_nombre)}</strong></td><td>${movTipoTexto(r)}</td><td>${reportEsc(r.iglesia_origen||'—')}${r.iglesia_destino?' → '+reportEsc(r.iglesia_destino):''}</td><td>${reportEsc(r.nota||'')}</td></tr>`).join('')||`<tr><td colspan="5" class="empty">${L('Aún no hay movimientos registrados.','No movements recorded yet.')}</td></tr>`;
  return `<section class="table-card" style="margin-top:16px"><div class="table-tools"><b>${L('Movimientos de membresía','Membership movements')}</b></div><table class="data-table"><thead><tr><th>${t('date')}</th><th>${L('Miembro','Member')}</th><th>${L('Movimiento','Movement')}</th><th>${L('Iglesias','Churches')}</th><th>${L('Nota','Note')}</th></tr></thead><tbody>${filas}</tbody></table></section>`;
}
let baseSecretaryPageMov=secretaryPage;
secretaryPage=function(){return baseSecretaryPageMov.apply(this,arguments)+perdidosPanel()+movPanel()};

/* ---------- Miembros: bajas y lista de miembros perdidos ---------- */
/* Un miembro dado de baja sale de `members` (listas, conteos e informes) y se guarda en `miembrosPerdidos`
   con fecha_baja y motivo_baja (defuncion, apartado o traslado_otra_mision, igual que en Supabase). */
const miembrosPerdidos=[];
PERSIST_VARS.push('miembrosPerdidos');
const BAJA_MOTIVOS=[['defuncion','Defunción','Deceased'],['apartado','Apartado','Set apart'],['traslado_otra_mision','Traslado a otra misión','Transfer to another mission']];
function bajaMotivoNombre(k){let e=BAJA_MOTIVOS.find(x=>x[0]===k);return e?L(e[1],e[2]):String(k||'')}
function bajaDialogo(id){
  let m=members.find(x=>x.id===id);
  if(!m||!movBotones(m))return;
  $('#modalRoot').innerHTML=`<div class="modal-backdrop"><form class="modal" id="modalForm"><h2>${L('Dar de baja','Remove from membership')}</h2><p>${reportEsc(m.name)} · ${reportEsc(m.church)}</p><div class="field"><label>${L('Motivo *','Reason *')}</label><select name="motivo"><option value="">${L('Selecciona el motivo','Select the reason')}</option>${BAJA_MOTIVOS.map(e=>`<option value="${e[0]}">${L(e[1],e[2])}</option>`).join('')}</select></div><div class="field" id="bajaMisionField" hidden><label>${L('Misión o iglesia destino *','Destination mission or church *')}</label><input name="mision" maxlength="120"></div><div class="field"><label>${L('Fecha de la baja *','Removal date *')}</label><input type="date" name="fecha" value="${vsHoy()}" max="${vsHoy()}"></div><div class="field"><label>${L('Nota (opcional)','Note (optional)')}</label><input name="nota" maxlength="200"></div><p class="muted" style="font-size:12px">${L('El miembro saldrá de las listas y de los conteos de la iglesia. Su información queda guardada en Miembros perdidos.','The member will leave the church lists and counts. Their information is kept under Lost members.')}</p><div class="modal-actions"><button type="button" class="secondary" id="cancelModal">${t('cancel')}</button><button class="primary">${L('Dar de baja','Remove')}</button></div></form></div>`;
  let f=$('#modalForm'),mot=f.querySelector('[name=motivo]'),campo=f.querySelector('#bajaMisionField');
  mot.addEventListener('change',()=>{campo.hidden=mot.value!=='traslado_otra_mision'});
  $('#cancelModal').onclick=()=>$('#modalRoot').innerHTML='';
  f.onsubmit=e=>{
    e.preventDefault();
    let motivo=mot.value,fecha=f.querySelector('[name=fecha]').value,nota=f.querySelector('[name=nota]').value.trim(),mision=f.querySelector('[name=mision]').value.trim();
    if(!motivo){notify(L('Selecciona el motivo de la baja.','Select the removal reason.'));return}
    if(motivo==='traslado_otra_mision'&&!mision){notify(L('Indica la misión o iglesia destino.','Enter the destination mission or church.'));return}
    if(!fecha){notify(L('Indica la fecha de la baja.','Enter the removal date.'));return}
    if(fecha>vsHoy()){notify(L('La fecha no puede ser futura.','The date cannot be in the future.'));return}
    if(m.fecha_ingreso&&fecha<m.fecha_ingreso){notify(L('La fecha de la baja no puede ser anterior a la fecha de ingreso.','The removal date cannot be before the membership date.'));return}
    if(session){movRealBaja(m,motivo,fecha,nota,mision);return}
    let idx=members.indexOf(m);if(idx<0)return;
    members.splice(idx,1);
    m.fecha_baja=fecha;m.motivo_baja=motivo;m.baja_nota=nota;m.mision_destino=motivo==='traslado_otra_mision'?mision:'';
    miembrosPerdidos.unshift(m);
    movimientos.unshift({id:'b'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),tipo:'baja_'+motivo,iglesia:m.church,iglesia_origen:m.church,iglesia_destino:m.mision_destino,miembro_id:m.id,miembro_nombre:m.name,fecha:fecha,edad_al_registrar:m.age,nota:nota});
    try{syncChurchCounts()}catch(err){}
    $('#modalRoot').innerHTML='';
    notify(L('Baja registrada.','Removal recorded.'));
    renderPage();persistSoon();
  };
}
window.addEventListener('click',e=>{
  let el=e.target&&e.target.closest?e.target.closest('[data-it7]'):null;if(!el)return;
  let a=el.dataset.it7.split('|');if(a[0]!=='bajaMember')return;
  e.preventDefault();e.stopImmediatePropagation();bajaDialogo(a.slice(1).join('|'));
},true);
let baseViewMemberBaja=viewMember;
viewMember=function(id){
  baseViewMemberBaja.apply(this,arguments);
  let m=members.find(x=>x.id===id),cerrar=document.getElementById('closeInfo');
  if(m&&cerrar&&movBotones(m))
    cerrar.insertAdjacentHTML('beforebegin',`<button type="button" class="secondary" data-it7="bajaMember|${reportEsc(m.id)}">⊖ ${L('Dar de baja','Remove')}</button>`);
};
let perdidosFiltro='';
function perdidosVisibles(){
  return role==='pastor'?miembrosPerdidos.filter(m=>m.church===HOME_CHURCH):miembrosPerdidos.filter(m=>!churchFilter||m.church===churchFilter);
}
function perdidosPanel(){
  let todos=perdidosVisibles(),lista=perdidosFiltro?todos.filter(m=>m.motivo_baja===perdidosFiltro):todos;
  let opciones=`<option value="">${L('Todos los motivos','All reasons')} (${todos.length})</option>`+BAJA_MOTIVOS.map(e=>`<option value="${e[0]}" ${perdidosFiltro===e[0]?'selected':''}>${L(e[1],e[2])} (${todos.filter(m=>m.motivo_baja===e[0]).length})</option>`).join('');
  let filas=lista.map(m=>`<tr><td><strong>${reportEsc(m.name)}</strong><div class="muted" style="font-size:12px">${reportEsc(m.id)}</div></td><td>${reportEsc(m.church)}</td><td>${bajaMotivoNombre(m.motivo_baja)}</td><td>${vsFecha(m.fecha_baja)}</td><td>${reportEsc([m.mision_destino,m.baja_nota].filter(Boolean).join(' · '))}</td><td>${restPuede(m)?`<button class="inline-actions" data-it7="restoreMember|${reportEsc(m.id)}">${m.motivo_baja==='defuncion'?L('Corregir error','Fix error'):(session&&m.motivo_baja==='traslado_otra_mision'?L('Recibir','Receive'):L('Restaurar','Restore'))}</button>`:''}</td></tr>`).join('')||`<tr><td colspan="6" class="empty">${L('No hay miembros perdidos para mostrar.','No lost members to show.')}</td></tr>`;
  return `<section class="table-card" id="perdidosPanel" style="margin-top:16px"><div class="table-tools"><b>${L('Miembros perdidos','Lost members')}</b><select id="perdidosFiltro">${opciones}</select></div><table class="data-table"><thead><tr><th>${L('Miembro','Member')}</th><th>${L('Iglesia','Church')}</th><th>${L('Motivo','Reason')}</th><th>${L('Fecha de la baja','Removal date')}</th><th>${L('Detalle','Details')}</th><th></th></tr></thead><tbody>${filas}</tbody></table></section>`;
}
document.addEventListener('change',e=>{
  if(!e.target||e.target.id!=='perdidosFiltro')return;
  perdidosFiltro=e.target.value;
  let panel=document.getElementById('perdidosPanel');if(panel)panel.outerHTML=perdidosPanel();
});

/* ---------- Miembros: restauración de miembros dados de baja ---------- */
/* Vuelve a `members`, conserva sus datos e historial y registra movimientos.tipo='ingreso_restaurado' (tipo_ingreso='restaurado').
   Las bajas por defunción solo se restauran como corrección de un error de registro (confirmación y nota obligatorias). */
function restPuede(m){return movBotones(m)&&(!session||m.motivo_baja!=='defuncion'||role==='presbitero')}
function restaurarDialogo(id){
  let m=miembrosPerdidos.find(x=>x.id===id);
  if(!m||!restPuede(m))return;
  let corr=m.motivo_baja==='defuncion';
  $('#modalRoot').innerHTML=`<div class="modal-backdrop"><form class="modal" id="modalForm"><h2>${corr?L('Corregir baja por defunción','Fix removal for deceased'):(session&&m.motivo_baja==='traslado_otra_mision'?L('Recibir de otra misión','Receive from another mission'):L('Restaurar miembro','Restore member'))}</h2><p>${reportEsc(m.name)} · ${bajaMotivoNombre(m.motivo_baja)} · ${vsFecha(m.fecha_baja)}</p>${corr?`<p class="muted" style="font-size:12px">${L('Una baja por defunción solo se restaura cuando se registró por error.','A removal for death is only restored when it was recorded by mistake.')}</p><label style="display:flex;gap:8px;align-items:flex-start;margin:8px 0"><input type="checkbox" name="error" style="width:auto;margin-top:3px"><span>${L('Confirmo que esta baja por defunción se registró por error *','I confirm this removal for death was recorded by mistake *')}</span></label>`:''}<div class="field"><label>${L('Iglesia *','Church *')}</label><select name="iglesia">${((m.virtualPastor&&churches.some(c=>c[2]===m.name))?churches.filter(c=>c[2]===m.name):churches).map(c=>`<option value="${reportEsc(c[0])}" ${c[0]===m.church?'selected':''}>${reportEsc(c[0])}</option>`).join('')}</select></div><div class="field"><label>${L('Estado al volver','Status on return')}</label><select name="estado">${VS_ESTADOS.map(e=>`<option value="${e[0]}" ${e[0]==='activo'?'selected':''}>${L(e[1],e[2])}</option>`).join('')}</select></div><div class="field"><label>${L('Fecha de la restauración *','Restoration date *')}</label><input type="date" name="fecha" value="${vsHoy()}" max="${vsHoy()}"></div><div class="field"><label>${corr?L('Explica el error *','Explain the mistake *'):L('Nota (opcional)','Note (optional)')}</label><input name="nota" maxlength="200"></div><div class="modal-actions"><button type="button" class="secondary" id="cancelModal">${t('cancel')}</button><button class="primary">${corr?L('Corregir y restaurar','Fix and restore'):(session&&m.motivo_baja==='traslado_otra_mision'?L('Recibir','Receive'):L('Restaurar','Restore'))}</button></div></form></div>`;
  $('#cancelModal').onclick=()=>$('#modalRoot').innerHTML='';
  let f=$('#modalForm');
  f.onsubmit=e=>{
    e.preventDefault();
    let q=n=>f.querySelector('[name='+n+']'),iglesia=q('iglesia').value,estado=q('estado').value||'activo',fecha=q('fecha').value,nota=q('nota').value.trim();
    if(corr&&!q('error').checked){notify(L('Confirma que la baja se registró por error.','Confirm that the removal was recorded by mistake.'));return}
    if(corr&&!nota){notify(L('Explica brevemente el error.','Briefly explain the mistake.'));return}
    if(!churches.some(c=>c[0]===iglesia)){notify(L('Selecciona la iglesia.','Select the church.'));return}
    if(!fecha){notify(L('Indica la fecha de la restauración.','Enter the restoration date.'));return}
    if(fecha>vsHoy()){notify(L('La fecha no puede ser futura.','The date cannot be in the future.'));return}
    if(m.fecha_baja&&fecha<m.fecha_baja){notify(L('La fecha no puede ser anterior a la de la baja.','The date cannot be before the removal date.'));return}
    if(session){movRealRestaurar(m,corr,iglesia,estado,fecha,nota);return}
    let idx=miembrosPerdidos.indexOf(m);if(idx<0)return;
    miembrosPerdidos.splice(idx,1);
    let baja={fecha:m.fecha_baja,motivo:m.motivo_baja,nota:m.baja_nota||'',mision:m.mision_destino||'',iglesia:m.church};
    m.historial_bajas=(Array.isArray(m.historial_bajas)?m.historial_bajas:[]).concat([baja]);
    delete m.fecha_baja;delete m.motivo_baja;delete m.baja_nota;delete m.mision_destino;
    if(!Array.isArray(m.historial_estados)||!m.historial_estados.length)m.historial_estados=[{estado:m.estado_membresia||'activo',fecha:m.estado_desde||''}];
    m.historial_estados.push({estado:estado,fecha:fecha});m.estado_membresia=estado;m.estado_desde=fecha;
    m.church=iglesia;m.tipo_ingreso='restaurado';
    members.unshift(m);
    movimientos.unshift({id:'r'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),tipo:'ingreso_restaurado',iglesia:iglesia,iglesia_origen:iglesia,iglesia_destino:'',miembro_id:m.id,miembro_nombre:m.name,fecha:fecha,edad_al_registrar:m.age,nota:(corr?L('Corrección: baja por defunción registrada por error. ','Correction: removal for death recorded by mistake. '):'')+nota});
    try{syncChurchCounts()}catch(err){}
    $('#modalRoot').innerHTML='';
    notify(corr?L('Baja corregida y miembro restaurado.','Removal corrected and member restored.'):L('Miembro restaurado.','Member restored.'));
    renderPage();persistSoon();
  };
}
window.addEventListener('click',e=>{
  let el=e.target&&e.target.closest?e.target.closest('[data-it7]'):null;if(!el)return;
  let a=el.dataset.it7.split('|');if(a[0]!=='restoreMember')return;
  e.preventDefault();e.stopImmediatePropagation();restaurarDialogo(a.slice(1).join('|'));
},true);

/* ===================== 2d-2: traslados, bajas y restauraciones con cuenta real ===================== */
/* Con una cuenta real cada acción es un paso de la cola que llama a una función de la base (trasladar_miembro, dar_de_baja,
   restaurar_miembro, recibir_de_otra_mision, anular_baja_defuncion). La base valida permisos y fechas; en el celular el cambio
   se ve de inmediato y la descarga siguiente lo confirma. */
let movDestinos=[];
async function movCargarDestinos(){
  if(!session)return;
  movDestinos=[];
  try{await syncAbrir(session.perfil.id)}catch(e){return}
  let tok=null;
  if(!syncSinRed()){try{tok=await sbToken()}catch(e){}}
  if(tok){
    try{
      let r=await sbFetch('/rest/v1/rpc/iglesias_circuito',{method:'POST',token:tok,body:{}});
      if(r.ok&&Array.isArray(r.data)&&r.data.length){movDestinos=r.data.map(x=>({id:x.id,nombre:x.nombre}));await syncPut('meta',{k:'destinos_iglesias',v:movDestinos});return}
    }catch(e){}
  }
  try{let c=await syncGet('meta','destinos_iglesias');if(c&&Array.isArray(c.v))movDestinos=c.v}catch(e){}
  if(!movDestinos.length)movDestinos=[...churchExtra.values()].map(f=>({id:f.id,nombre:f.nombre}));
}
let baseTrasladoDialogo=trasladoDialogo;
trasladoDialogo=async function(){if(session)await movCargarDestinos();return baseTrasladoDialogo.apply(this,arguments)};
async function movLocalMiembro(dbId,cambios){
  try{
    await syncAbrir(session.perfil.id);
    let k='miembros|'+dbId,act=await syncGet('datos',k);
    if(act&&act.fila)await syncPut('datos',{k,tabla:'miembros',id:dbId,fila:Object.assign({},act.fila,cambios),local:true});
  }catch(e){}
}
async function movRealEjecutar(fn,args,cambios,aviso){
  if(!args.p_miembro){notify(L('No se pudo identificar al miembro.','The member could not be identified.'));return}
  try{
    await syncEncolar({tipo:'rpc',fn,args});
    await movLocalMiembro(args.p_miembro,cambios);
  }catch(err){notify(L('No se pudo guardar: ','Could not save: ')+((err&&err.message)||err));return}
  $('#modalRoot').innerHTML='';
  notify(syncSinRed()?aviso+' '+L('Se enviará al volver la conexión.','It will be sent when the connection returns.'):aviso);
  await churchRealActualizar(true);renderPage();
  if(!syncSinRed())syncAhora();
}
function movRealTrasladar(m,destino,fecha,nota){
  let d=movDestinos.find(x=>x.nombre===destino);
  if(!d){notify(L('Selecciona la iglesia destino.','Select the destination church.'));return}
  movRealEjecutar('trasladar_miembro',{p_miembro:m.dbId,p_destino:d.id,p_fecha:fecha,p_nota:nota||null},{iglesia_id:d.id},L('Traslado registrado.','Transfer recorded.'));
}
function movRealBaja(m,motivo,fecha,nota,mision){
  let dest=motivo==='traslado_otra_mision'?mision:null;
  movRealEjecutar('dar_de_baja',{p_miembro:m.dbId,p_motivo:motivo,p_fecha:fecha,p_nota:nota||null,p_destino:dest},{fecha_baja:fecha,motivo_baja:motivo,baja_nota:nota||null,baja_destino:dest},L('Baja registrada.','Removal recorded.'));
}
function movRealRestaurar(m,corr,iglesia,estado,fecha,nota){
  let nulos={fecha_baja:null,motivo_baja:null,baja_nota:null,baja_destino:null};
  if(corr){
    movRealEjecutar('anular_baja_defuncion',{p_miembro:m.dbId,p_nota:nota},nulos,L('Baja corregida y miembro restaurado.','Removal corrected and member restored.'));return;
  }
  let ext=churchExtra.get(iglesia);
  if(!ext){notify(L('Selecciona la iglesia.','Select the church.'));return}
  let otra=m.motivo_baja==='traslado_otra_mision';
  movRealEjecutar(otra?'recibir_de_otra_mision':'restaurar_miembro',{p_miembro:m.dbId,p_fecha:fecha,p_nota:nota||null,p_iglesia:ext.id,p_estado:estado},
    Object.assign({iglesia_id:ext.id,estado_membresia:estado,estado_desde:fecha},nulos),
    otra?L('Miembro recibido de otra misión.','Member received from another mission.'):L('Miembro restaurado.','Member restored.'));
}
function movimientosRealesArmar(entradas,iglesias){
  let nom=new Map(iglesias.map(f=>[f.id,f.nombre]));
  movDestinos.forEach(d=>{if(!nom.has(d.id))nom.set(d.id,d.nombre)});
  let per=new Map();
  members.concat(miembrosPerdidos).forEach(m=>{if(m.dbId)per.set(m.dbId,m)});
  movimientos.length=0;
  entradas.map(e=>e.fila).filter(f=>!f.anulado_en)
    .sort((a,b)=>String(b.fecha).localeCompare(String(a.fecha))||String(b.creado_en||'').localeCompare(String(a.creado_en||'')))
    .forEach(f=>{
      let m=per.get(f.miembro_id);
      movimientos.push({id:f.id,tipo:f.tipo,iglesia:nom.get(f.iglesia_id)||'',iglesia_origen:nom.get(f.iglesia_origen_id||f.iglesia_id)||'',iglesia_destino:nom.get(f.iglesia_destino_id)||f.destino_externo||'',
        miembro_id:f.miembro_id,miembro_nombre:m?m.name:'—',fecha:f.fecha,edad_al_registrar:f.edad_al_registrar,nota:f.nota||'',traslado_id:f.traslado_id||''});
    });
}
/* Al ingresar, se traen y guardan los nombres de las iglesias del circuito para los traslados y el libro de movimientos */
let baseEnterApp2d2=enterApp;
enterApp=function(){baseEnterApp2d2.apply(this,arguments);if(session)setTimeout(async()=>{await movCargarDestinos();churchRealActualizar(true)},1500)};

/* Con señal, se pregunta a la base si la cédula ya existe en el circuito (aunque sea de otra iglesia) antes de guardar. Sin señal, la base la rechaza al sincronizar. */
async function cedulaRegistradaNube(cedula,excluir){
  if(!session||syncSinRed())return null;
  try{
    let tok=await sbToken();if(!tok)return null;
    let r=await sbFetch('/rest/v1/rpc/cedula_registrada',{method:'POST',token:tok,body:{p_cedula:cedula,p_excluir:excluir||null}});
    return r.ok?r.data===true:null;
  }catch(e){return null}
}
async function delPastorAccion(id){
  let p=pastorsList.find(x=>x.id===id);if(!p||!session||role!=='presbitero')return;
  if(syncSinRed()){notify(L('Eliminar un pastor necesita conexión a internet.','Deleting a pastor needs an internet connection.'));return}
  if(!confirm(L('¿Eliminar a '+p.name+'? Solo se puede si no tiene iglesias ni cuenta de ingreso. Su cédula quedará libre.','Delete '+p.name+'? Only possible if he has no churches or login account. His ID number will be freed.')))return;
  try{
    let tok=await sbToken(),r=await sbFetch('/rest/v1/rpc/eliminar_pastor',{method:'POST',token:tok,body:{p_pastor:id}});
    if(!r.ok)throw new Error((r.data&&(r.data.message||r.data.error))||('Error '+r.status));
    notify(L('Pastor eliminado.','Pastor deleted.'));
    await syncAhora();await churchRealActualizar(true);renderPage();
  }catch(err){notify((err&&err.message)||String(err))}
}
/* ===================== 2d-3: carga de miembros desde Excel (un archivo por iglesia, lo sube su pastor) ===================== */
/* Obligatorios: cédula, nombre, sexo, estado civil, asociación y fecha de nacimiento. Todo lo demás es opcional.
   La base valida cada fila (importar_miembros) y guarda solo las correctas; antes de guardar se muestra una revisión. */
const IMP_COLS=[
  ['cedula','Cédula *',16,['cedula']],
  ['titulo','Título',10,['titulo']],
  ['nombre','Nombre completo *',30,['nombre']],
  ['sexo','Sexo *',12,['sexo']],
  ['estado_civil','Estado civil *',14,['estado civil']],
  ['asociacion','Asociación *',13,['asociacion']],
  ['fecha_nacimiento','Fecha de nacimiento *',20,['fecha de nacimiento','nacimiento']],
  ['telefono','Teléfono',15,['telefono','celular']],
  ['correo','Correo',26,['correo','email']],
  ['direccion','Dirección',28,['direccion']],
  ['bautizado','Bautizado',11,['bautizado']],
  ['fecha_bautismo','Fecha de bautismo en agua',24,['bautismo en agua']],
  ['fecha_ingreso','Fecha de ingreso a la iglesia',26,['fecha de ingreso','ingreso']],
  ['estado','Estado de membresía',20,['estado de membresia','estado membresia','estado']],
  ['fecha_bautismo_espiritu','Fecha de bautismo del Espíritu Santo',34,['espiritu']],
  ['fecha_profesion_fe','Fecha de profesión de fe',24,['profesion']],
  ['fecha_dedicacion','Fecha de dedicación',20,['dedicacion']],
  ['acudiente','Acudiente (menores de 18)',26,['acudiente']]
];
const IMP_OBLIG=['cedula','nombre','sexo','estado_civil','asociacion','fecha_nacimiento'];
const IMP_FECHAS=['fecha_nacimiento','fecha_bautismo','fecha_ingreso','fecha_bautismo_espiritu','fecha_profesion_fe','fecha_dedicacion'];
const IMP_LISTAS={titulo:'Laic.,Exh.,Lic. Pr.,Lic. Pd.,Rev.',sexo:'Masculino,Femenino',estado_civil:'Soltero,Casado,Unión libre,No aplica',asociacion:'ACAIC,ADAIC,AJAIC,AJUVAIC,ANAIC',bautizado:'Sí,No',estado:'Activo,Pasivo,Probante,Ausente'};
const impNorm=x=>String(x==null?'':x).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[*()]/g,' ').replace(/\s+/g,' ').trim();
const impColIdx=l=>{let n=0;for(let i=0;i<l.length;i++)n=n*26+(l.charCodeAt(i)-64);return n-1};
function impPlantillaZip(){
  let zip=new JSZip(),H='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',NS='xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"';
  let cols=IMP_COLS.map((c,i)=>`<col min="${i+1}" max="${i+1}" width="${c[2]}" customWidth="1"${c[0]==='cedula'?' style="3"':(IMP_FECHAS.includes(c[0])?' style="2"':'')}/>`).join('');
  let hdr=IMP_COLS.map((c,i)=>`<c r="${xlsxCol(i)}1" t="inlineStr" s="1"><is><t>${reportEsc(c[1])}</t></is></c>`).join('');
  let dv=Object.keys(IMP_LISTAS).map(k=>{let i=IMP_COLS.findIndex(c=>c[0]===k),c=xlsxCol(i);return `<dataValidation type="list" allowBlank="1" showErrorMessage="1" sqref="${c}2:${c}1001"><formula1>"${IMP_LISTAS[k]}"</formula1></dataValidation>`}).join('');
  zip.file('[Content_Types].xml',H+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>');
  zip.file('_rels/.rels',H+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>');
  zip.file('xl/workbook.xml',H+`<workbook ${NS} xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Miembros" sheetId="1" r:id="rId1"/><sheet name="Instrucciones" sheetId="2" r:id="rId2"/></sheets></workbook>`);
  zip.file('xl/_rels/workbook.xml.rels',H+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"/><Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>');
  zip.file('xl/styles.xml',H+`<styleSheet ${NS}><numFmts count="1"><numFmt numFmtId="164" formatCode="yyyy\\-mm\\-dd"/></numFmts><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF1F4E79"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="4"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment wrapText="1" vertical="center"/></xf><xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/><xf numFmtId="49" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`);
  zip.file('xl/worksheets/sheet1.xml',H+`<worksheet ${NS}><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${cols}</cols><sheetData><row r="1" ht="32" customHeight="1">${hdr}</row></sheetData><dataValidations count="${Object.keys(IMP_LISTAS).length}">${dv}</dataValidations></worksheet>`);
  let ins=['Carga de miembros desde Excel','',
    'Un archivo por iglesia: lo sube el pastor desde la iglesia que tiene asignada.',
    'Escribe un miembro por fila en la hoja "Miembros", a partir de la fila 2. No cambies los títulos de las columnas.','',
    'DATOS OBLIGATORIOS (columnas con *): cédula, nombre completo, sexo, estado civil, asociación y fecha de nacimiento.',
    'Todo lo demás es opcional y puede quedar vacío.','',
    'Fechas: escríbelas como fecha de Excel o en formato AAAA-MM-DD (por ejemplo 1985-03-27).',
    'Las columnas con lista (sexo, estado civil, asociación, título, bautizado y estado) se eligen del desplegable.',
    'Estado de membresía: si lo dejas vacío se registra como Activo.',
    'Menores de 18 años: es obligatorio escribir el nombre del acudiente.',
    'Si pones una fecha de bautismo en agua, la persona se registra como bautizada.','',
    'Al cargar el archivo, la app revisa cada fila y te muestra cuáles tienen errores. Solo se guardan las filas correctas.',
    'Una cédula ya registrada en el circuito, o repetida dentro del archivo, no se carga.'];
  zip.file('xl/worksheets/sheet2.xml',H+`<worksheet ${NS}><cols><col min="1" max="1" width="120" customWidth="1"/></cols><sheetData>${ins.map((x,i)=>`<row r="${i+1}"><c r="A${i+1}" t="inlineStr"${i===0?' s="1"':''}><is><t>${reportEsc(x)}</t></is></c></row>`).join('')}</sheetData></worksheet>`);
  return zip;
}
function impDescargarPlantilla(){
  try{impPlantillaZip().generateAsync({type:'blob',mimeType:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}).then(b=>{downloadBlob(b,'Plantilla_miembros.xlsx');notify(L('Plantilla descargada.','Template downloaded.'))}).catch(()=>notify(L('No se pudo generar la plantilla.','Could not generate the template.')))}
  catch(e){notify(L('No se pudo generar la plantilla.','Could not generate the template.'))}
}
const impSerialAISO=n=>new Date(Date.UTC(1899,11,30)+Math.floor(n)*86400000).toISOString().slice(0,10);
function impValor(key,v){
  v=String(v==null?'':v).trim();if(v==='')return '';
  if(IMP_FECHAS.includes(key)){
    if(/^\d+(\.\d+)?$/.test(v)&&Number(v)>1)return impSerialAISO(Number(v));
    let m=v.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/);if(m)return m[3]+'-'+m[2].padStart(2,'0')+'-'+m[1].padStart(2,'0');
    m=v.match(/^(\d{4})[\/\-.](\d{1,2})[\/\-.](\d{1,2})/);if(m)return m[1]+'-'+m[2].padStart(2,'0')+'-'+m[3].padStart(2,'0');
    return v;
  }
  if((key==='cedula'||key==='telefono')&&/^\d+(\.\d+)?[eE]\+?\d+$/.test(v))return Number(v).toFixed(0);
  if((key==='cedula'||key==='telefono')&&/^\d+\.0+$/.test(v))return v.split('.')[0];
  return v;
}
async function impLeerXlsx(buf){
  let zip=await JSZip.loadAsync(buf),dp=new DOMParser();
  let xml=async path=>{let f=zip.file(path);return f?dp.parseFromString(await f.async('string'),'application/xml'):null};
  let wb=await xml('xl/workbook.xml'),rels=await xml('xl/_rels/workbook.xml.rels'),target='worksheets/sheet1.xml';
  if(!wb)throw new Error(L('El archivo no es un Excel (.xlsx) válido.','The file is not a valid Excel (.xlsx) file.'));
  try{
    let sh=wb.getElementsByTagName('sheet')[0],rid=sh.getAttribute('r:id')||sh.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','id');
    if(rels)for(let r of rels.getElementsByTagName('Relationship'))if(r.getAttribute('Id')===rid){target=r.getAttribute('Target').replace(/^\/?(xl\/)?/,'');break}
  }catch(e){}
  let sheet=await xml('xl/'+target);if(!sheet)throw new Error(L('No se encontró la hoja de datos.','The data sheet was not found.'));
  let ss=[],sx=await xml('xl/sharedStrings.xml');
  if(sx)for(let si of sx.getElementsByTagName('si'))ss.push([...si.getElementsByTagName('t')].map(x=>x.textContent).join(''));
  let rows=[];
  for(let row of sheet.getElementsByTagName('row')){
    let rn=Number(row.getAttribute('r'))||rows.length+1,cells={};
    for(let c of row.getElementsByTagName('c')){
      let ref=c.getAttribute('r')||'',col=impColIdx(ref.replace(/\d+/g,'')),t=c.getAttribute('t'),v=c.getElementsByTagName('v')[0],val='';
      if(t==='s'&&v)val=ss[Number(v.textContent)]||'';
      else if(t==='inlineStr')val=[...c.getElementsByTagName('t')].map(x=>x.textContent).join('');
      else if(v)val=v.textContent;
      if(col>=0)cells[col]=String(val);
    }
    rows.push({rn,cells});
  }
  let hi=rows.findIndex(r=>Object.values(r.cells).filter(x=>impReconocer(x)).length>=3);
  if(hi<0)throw new Error(L('No se reconocieron los títulos de las columnas. Usa la plantilla de la app.','The column titles were not recognized. Use the app template.'));
  let mapa={};
  Object.entries(rows[hi].cells).forEach(([ci,x])=>{let k=impReconocer(x);if(k&&!Object.values(mapa).includes(k))mapa[ci]=k});
  let faltan=IMP_OBLIG.filter(k=>!Object.values(mapa).includes(k)).map(k=>IMP_COLS.find(c=>c[0]===k)[1].replace(' *',''));
  if(faltan.length)throw new Error(L('Faltan estas columnas: ','Missing columns: ')+faltan.join(', ')+'. '+L('Usa la plantilla de la app.','Use the app template.'));
  let filas=[];
  rows.slice(hi+1).forEach(r=>{
    let o={fila:r.rn},vacia=true;
    Object.entries(mapa).forEach(([ci,k])=>{let v=impValor(k,r.cells[ci]);if(v!=='')vacia=false;o[k]=v});
    if(!vacia)filas.push(o);
  });
  return filas;
}
function impReconocer(x){
  let h=impNorm(x);if(!h)return null;
  for(let c of IMP_COLS)if(c[3].some(a=>h.includes(a)))return c[0];
  return null;
}
let impE=null;
function impExcelAbrir(){
  if(!session||role!=='pastor'||pastorSinIglesia())return;
  if(syncSinRed()){notify(L('La carga desde Excel necesita conexión a internet.','Uploading from Excel needs an internet connection.'));return}
  let ext=churchExtra.get(HOME_CHURCH);
  if(!ext){notify(L('No se encontró tu iglesia. Sincroniza e intenta de nuevo.','Your church was not found. Sync and try again.'));return}
  impE={iglesia:ext,filas:null,res:null,paso:'elegir',msg:''};
  impPintar();
}
function impPintar(){
  let E=impE;if(!E)return;
  let cuerpo='';
  if(E.paso==='elegir'){
    cuerpo=`<h2>${L('Cargar miembros desde Excel','Upload members from Excel')}</h2><p>${L('Iglesia','Church')}: <strong>${reportEsc(E.iglesia.nombre)}</strong></p><p class="muted" style="font-size:13px">${L('Un archivo por iglesia. Obligatorios: cédula, nombre, sexo, estado civil, asociación y fecha de nacimiento; lo demás es opcional.','One file per church. Required: ID, name, sex, marital status, association and birth date; everything else is optional.')}</p>${E.msg?`<p style="color:var(--danger,#c0392b);font-size:13px">${reportEsc(E.msg)}</p>`:''}<div class="modal-actions" style="justify-content:flex-start"><button type="button" class="secondary" id="impPlantilla">⬇ ${L('Descargar plantilla','Download template')}</button></div><div class="field"><label>${L('Archivo de Excel (.xlsx)','Excel file (.xlsx)')}</label><input type="file" id="impArchivo" accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"></div><div class="modal-actions"><button type="button" class="secondary" id="impCerrar">${t('cancel')}</button></div>`;
  }else if(E.paso==='revisando'){
    cuerpo=`<h2>${L('Revisando el archivo…','Checking the file…')}</h2><p class="muted">${L('Un momento, se está validando cada fila.','One moment, each row is being checked.')}</p>`;
  }else if(E.paso==='revision'){
    let r=E.res,errs=r.errores||[],mostrar=errs.slice(0,40);
    cuerpo=`<h2>${L('Revisión del archivo','File review')}</h2><p><strong>${r.validas}</strong> ${L('filas correctas','valid rows')} · <strong>${errs.length}</strong> ${L('con error','with errors')} · ${r.total} ${L('en total','in total')}</p>${errs.length?`<div style="max-height:220px;overflow:auto;border:1px solid var(--line,#ddd);border-radius:8px;padding:8px;font-size:13px;margin:8px 0"><p class="muted" style="margin:0 0 6px">${L('Estas filas no se cargarán. Corrígelas en el Excel y vuelve a subirlo si quieres incluirlas:','These rows will not be uploaded. Fix them in Excel and upload again to include them:')}</p>${mostrar.map(e=>`<div style="margin-bottom:6px"><strong>${L('Fila','Row')} ${e.fila}</strong>${e.nombre?' · '+reportEsc(e.nombre):''}${e.cedula?' · '+reportEsc(e.cedula):''}<br><span class="muted">${reportEsc(e.error)}</span></div>`).join('')}${errs.length>mostrar.length?`<p class="muted">${L('…y','…and')} ${errs.length-mostrar.length} ${L('más','more')}</p>`:''}</div>`:''}${r.validas>0?`<label style="display:flex;gap:8px;align-items:flex-start;font-size:13px;margin:10px 0"><input type="checkbox" id="impAuto" style="margin-top:3px"><span>${L('Confirmo que cuento con la autorización de tratamiento de datos personales de estas personas (y de los acudientes de los menores de edad).','I confirm that I have the personal data processing authorization of these people (and of the guardians of minors).')}</span></label>`:`<p class="muted">${L('No hay filas correctas para cargar.','There are no valid rows to upload.')}</p>`}<div class="modal-actions"><button type="button" class="secondary" id="impOtro">${L('Elegir otro archivo','Choose another file')}</button><button type="button" class="secondary" id="impCerrar">${t('cancel')}</button>${r.validas>0?`<button type="button" class="primary" id="impCargar" disabled>${L('Cargar','Upload')} ${r.validas}</button>`:''}</div>`;
  }else if(E.paso==='guardando'){
    cuerpo=`<h2>${L('Guardando miembros…','Saving members…')}</h2><p class="muted">${L('No cierres la aplicación.','Do not close the app.')}</p>`;
  }else if(E.paso==='listo'){
    let r=E.res,errs=r.errores||[];
    cuerpo=`<h2>${L('Carga terminada','Upload finished')}</h2><p><strong>${r.validas}</strong> ${L('miembros cargados en','members uploaded to')} ${reportEsc(E.iglesia.nombre)}.${errs.length?` ${errs.length} ${L('filas no se cargaron.','rows were not uploaded.')}`:''}</p>${errs.length?`<div style="max-height:160px;overflow:auto;border:1px solid var(--line,#ddd);border-radius:8px;padding:8px;font-size:13px">${errs.slice(0,40).map(e=>`<div style="margin-bottom:6px"><strong>${L('Fila','Row')} ${e.fila}</strong> · ${reportEsc(e.error)}</div>`).join('')}</div>`:''}<div class="modal-actions"><button type="button" class="primary" id="impCerrar">${L('Cerrar','Close')}</button></div>`;
  }
  $('#modalRoot').innerHTML=`<div class="modal-backdrop"><div class="modal" id="impModal">${cuerpo}</div></div>`;
  let c=$('#impCerrar');if(c)c.onclick=()=>{$('#modalRoot').innerHTML='';let hecho=E.paso==='listo';impE=null;if(hecho){churchRealActualizar(true).then(()=>renderPage());if(!syncSinRed())syncAhora()}};
  let pl=$('#impPlantilla');if(pl)pl.onclick=impDescargarPlantilla;
  let ar=$('#impArchivo');if(ar)ar.onchange=()=>{if(ar.files&&ar.files[0])impProcesar(ar.files[0])};
  let ot=$('#impOtro');if(ot)ot.onclick=()=>{E.paso='elegir';E.msg='';impPintar()};
  let au=$('#impAuto'),cg=$('#impCargar');
  if(au&&cg){au.onchange=()=>{cg.disabled=!au.checked};cg.onclick=impGuardar}
}
async function impRpc(solo){
  let tok=await sbToken();if(!tok)throw new Error(L('Tu sesión venció. Ingresa de nuevo.','Your session expired. Sign in again.'));
  let r=await sbFetch('/rest/v1/rpc/importar_miembros',{method:'POST',token:tok,body:{p_iglesia:impE.iglesia.id,p_filas:impE.filas,p_solo_validar:solo}});
  if(!r.ok)throw new Error((r.data&&(r.data.message||r.data.error))||(L('Error del servidor ','Server error ')+r.status));
  return r.data;
}
async function impProcesar(file){
  let E=impE;if(!E)return;
  if(file.size>5*1024*1024){E.msg=L('El archivo es muy grande (máximo 5 MB).','The file is too large (5 MB maximum).');impPintar();return}
  if(!/\.xlsx$/i.test(file.name)){E.msg=L('El archivo debe ser de Excel (.xlsx).','The file must be an Excel (.xlsx) file.');impPintar();return}
  E.paso='revisando';impPintar();
  try{
    E.filas=await impLeerXlsx(await file.arrayBuffer());
    if(!E.filas.length)throw new Error(L('El archivo no tiene filas con datos.','The file has no rows with data.'));
    if(E.filas.length>1000)throw new Error(L('El archivo tiene más de 1000 filas. Divídelo en varios.','The file has more than 1000 rows. Split it into several.'));
    E.res=await impRpc(true);E.paso='revision';
  }catch(err){E.paso='elegir';E.msg=(err&&err.message)||String(err)}
  if(impE===E)impPintar();
}
async function impGuardar(){
  let E=impE;if(!E)return;
  if(syncSinRed()){notify(L('Se perdió la conexión. Intenta de nuevo cuando vuelva.','The connection was lost. Try again when it returns.'));return}
  E.paso='guardando';impPintar();
  try{E.res=await impRpc(false);E.paso='listo'}
  catch(err){E.paso='revision';notify(L('No se pudo guardar: ','Could not save: ')+((err&&err.message)||err))}
  if(impE===E)impPintar();
}
/* Botón "Cargar desde Excel" junto a "Agregar miembro" en la cuenta del pastor */
let baseBindPageImp=bindPage;
bindPage=function(){
  baseBindPageImp.apply(this,arguments);
  try{
    if(session&&role==='pastor'&&!pastorSinIglesia()&&!document.getElementById('btnImpExcel')){
      let b=document.querySelector('[data-modal="member"]');
      if(b&&b.parentNode){let x=document.createElement('button');x.id='btnImpExcel';x.type='button';x.className='secondary';x.textContent='⬆ '+L('Cargar desde Excel','Upload from Excel');x.onclick=impExcelAbrir;b.parentNode.insertBefore(x,b)}
    }
  }catch(e){}
};

/* ===================== Sincronización (2b-1): copia local y cola de cambios ===================== */
/* Cada cuenta tiene su propia copia en el celular (IndexedDB "aic-sync-<id>"). Cerrar sesión NO la borra:
   los cambios pendientes de una persona solo se envían cuando ella vuelve a ingresar con su cuenta. */
const SYNC_TABLAS=['iglesias','pastores','miembros','movimientos'];
const SYNC_PAGINA=500;
const syncEstado={enCurso:false,ultima:'',error:'',pendientes:0,rechazados:0};
let syncDb=null,syncUser=null;
function syncUuid(){return (window.crypto&&crypto.randomUUID)?crypto.randomUUID():'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{let r=Math.random()*16|0;return (c==='x'?r:(r&3|8)).toString(16)})}
function syncAbrir(userId){
  if(syncDb&&syncUser===userId)return Promise.resolve(syncDb);
  if(syncDb){try{syncDb.close()}catch(e){}syncDb=null;syncUser=null}
  return new Promise((res,rej)=>{
    let rq=indexedDB.open('aic-sync-'+userId,1);
    rq.onupgradeneeded=()=>{let d=rq.result,ds=d.createObjectStore('datos',{keyPath:'k'});ds.createIndex('tabla','tabla');d.createObjectStore('meta',{keyPath:'k'});d.createObjectStore('cola',{keyPath:'n',autoIncrement:true})};
    rq.onsuccess=async()=>{syncDb=rq.result;syncUser=userId;try{let m=await syncGet('meta','ultima_sync');syncEstado.ultima=m?m.v:''}catch(e){}res(syncDb)};
    rq.onerror=()=>rej(rq.error);
  });
}
function syncOp(store,modo,fn){return new Promise((res,rej)=>{
  if(!syncDb)return rej(new Error('Copia local cerrada'));
  let tx=syncDb.transaction(store,modo),rq=fn(tx.objectStore(store));
  tx.oncomplete=()=>res(rq?rq.result:undefined);tx.onerror=tx.onabort=()=>rej(tx.error||new Error('Error en la copia local'));
})}
const syncPut=(s,v)=>syncOp(s,'readwrite',o=>o.put(v));
const syncGet=(s,k)=>syncOp(s,'readonly',o=>o.get(k));
const syncDel=(s,k)=>syncOp(s,'readwrite',o=>o.delete(k));
const syncAll=s=>syncOp(s,'readonly',o=>o.getAll());
async function syncLeer(tabla){let a=await syncOp('datos','readonly',o=>o.index('tabla').getAll(tabla));return a.map(x=>x.fila)}
async function syncContar(){
  if(!syncDb){syncEstado.pendientes=0;syncEstado.rechazados=0;return}
  let c=await syncAll('cola');syncEstado.pendientes=c.filter(x=>x.estado==='pendiente').length;syncEstado.rechazados=c.filter(x=>x.estado==='rechazado').length;
}
function syncAviso(){try{window.dispatchEvent(new CustomEvent('aic-sync'))}catch(e){};if(document.getElementById('syncModal'))syncPintar()}
/* Anota un cambio: se aplica de inmediato en la copia local y queda en cola para la nube.
   op: {tipo:'insert'|'update', tabla, id, datos} o {tipo:'rpc', fn, args}.
   En un update solo se envían los campos que realmente cambiaron (así los cambios de dos personas en campos distintos se conservan). */
async function syncEncolar(op){
  if(!session)throw new Error('Sin sesión');
  await syncAbrir(session.perfil.id);
  let it=Object.assign({uid:syncUuid(),estado:'pendiente',intentos:0,mensaje:'',creado:new Date().toISOString()},op),act=null;
  if(it.tabla&&it.id)act=await syncGet('datos',it.tabla+'|'+it.id);
  if(it.tipo==='insert'){it.id=it.id||syncUuid();it.datos=Object.assign({},it.datos,{id:it.id})}
  if(it.tipo==='update'&&act&&act.fila){
    let cambios={};
    const norm=v=>JSON.stringify(v==null?null:v);
    Object.keys(it.datos||{}).forEach(k=>{if(norm(it.datos[k])!==norm(act.fila[k]))cambios[k]=it.datos[k]});
    if(!Object.keys(cambios).length)return null;
    it.datos=cambios;
  }
  /* Editar un alta que la base rechazó (por ejemplo, por cédula repetida): el cambio se une al alta y se reintenta,
     en vez de quedar como un paso aparte que depende de un paso rechazado. */
  if(it.tipo==='update'&&it.tabla&&it.id){
    let cola=(await syncAll('cola')).sort((x,y)=>x.n-y.n),ins=cola.find(x=>x.tipo==='insert'&&x.tabla===it.tabla&&x.id===it.id&&x.estado==='rechazado');
    if(ins){
      cola.filter(x=>x.n!==ins.n&&x.tipo==='update'&&x.tabla===it.tabla&&x.id===it.id&&x.estado==='rechazado').forEach(x=>{ins.datos=Object.assign({},ins.datos,x.datos)});
      ins.datos=Object.assign({},ins.datos,it.datos);
      ins.estado='pendiente';ins.mensaje='';ins.intentos=0;delete ins.incierto;
      await syncPut('cola',ins);
      for(let x of cola.filter(x=>x.n!==ins.n&&x.tipo==='update'&&x.tabla===it.tabla&&x.id===it.id&&x.estado==='rechazado'))await syncDel('cola',x.n);
      await syncPut('datos',{k:it.tabla+'|'+it.id,tabla:it.tabla,id:it.id,fila:Object.assign({},act&&act.fila,ins.datos),local:true});
      await syncContar();syncAviso();
      return ins;
    }
  }
  await syncOp('cola','readwrite',o=>o.add(it));
  if(it.tabla&&it.id&&(it.tipo==='insert'||it.tipo==='update')){
    let k=it.tabla+'|'+it.id;
    await syncPut('datos',{k,tabla:it.tabla,id:it.id,fila:Object.assign({},act&&act.fila,it.datos),local:true});
  }
  await syncContar();syncAviso();
  return it;
}
function syncLlamar(it,tok){
  if(it.tipo==='insert')return sbFetch('/rest/v1/'+it.tabla,{method:'POST',token:tok,body:it.datos,prefer:'return=representation'});
  if(it.tipo==='update')return sbFetch('/rest/v1/'+it.tabla+'?id=eq.'+encodeURIComponent(it.id),{method:'PATCH',token:tok,body:it.datos,prefer:'return=representation'});
  return sbFetch('/rest/v1/rpc/'+it.fn,{method:'POST',token:tok,body:it.args||{}});
}
function syncMensaje(r){
  let d=(r&&r.data)||{},c=String(d.code||''),m=String(d.message||'');
  if(c==='23505'&&/cedula/i.test(m+String(d.details||'')))return L('Esa cédula ya está registrada.','That ID number is already registered.');
  if(c==='23505')return L('Ya existe un registro con esos datos.','A record with that data already exists.');
  if(c==='23514')return L('Algún dato no cumple las reglas (revisa las fechas y las opciones).','Some data does not meet the rules (check dates and options).');
  if(c==='23502')return L('Falta un dato obligatorio.','A required field is missing.');
  if(c==='23503')return L('Depende de un registro que no existe.','It depends on a record that does not exist.');
  if(c==='42501'||/row-level security/i.test(m))return L('No tienes permiso para esta acción.','You do not have permission for this action.');
  return m||d.hint||d.details||('Error '+(r?r.status:''));
}
async function syncRechazar(it,msg){it.estado='rechazado';it.mensaje=msg;await syncPut('cola',it)}
/* Un insert repetido (la respuesta se perdió y se reenvió) se da por enviado solo si choca por el identificador, no por otro dato único como la cédula */
function syncYaExiste(r){let d=(r&&r.data)||{};return r.status===409&&d.code==='23505'&&(/_pkey/.test(String(d.message||''))||/^Key \(id\)=/.test(String(d.details||'')))}
/* Si la conexión se cortó justo mientras se enviaba una acción, no se sabe si la base alcanzó a aplicarla.
   Al reintentar, si la base responde con un error, se comprueba si el efecto ya estaba aplicado para no mostrar un error falso. */
async function syncRpcAplicado(it,tok){
  let id=it.args&&it.args.p_miembro;if(!id)return false;
  try{
    let r=await sbFetch('/rest/v1/miembros?select=id,iglesia_id,fecha_baja&id=eq.'+encodeURIComponent(id),{token:tok});
    let f=r.ok&&Array.isArray(r.data)?r.data[0]:null;if(!f)return false;
    if(it.fn==='trasladar_miembro')return f.iglesia_id===it.args.p_destino;
    if(it.fn==='dar_de_baja')return !!f.fecha_baja;
    if(it.fn==='restaurar_miembro'||it.fn==='recibir_de_otra_mision'||it.fn==='anular_baja_defuncion')return !f.fecha_baja;
  }catch(e){}
  return false;
}
function syncClave(it){
  if(it.tabla&&it.id)return it.tabla+'|'+it.id;
  if(it.args&&it.args.p_miembro)return 'miembros|'+it.args.p_miembro;
  return '';
}
async function syncEnviar(){
  let todo=(await syncAll('cola')).sort((a,b)=>a.n-b.n);
  let rech=new Set(todo.filter(x=>x.estado==='rechazado'&&x.tipo==='insert').map(x=>x.tabla+'|'+x.id));
  for(let it of todo.filter(x=>x.estado==='pendiente')){
    let clave=syncClave(it);
    if(clave&&it.tipo!=='insert'&&rech.has(clave)){await syncRechazar(it,L('Depende de un paso que la base rechazó.','It depends on a step the database rejected.'));continue}
    let tok=await sbToken();if(!tok)return {ok:false,motivo:'sesion'};
    let r;
    try{r=await syncLlamar(it,tok)}catch(e){it.incierto=true;await syncPut('cola',it);return {ok:false,motivo:'sin_conexion'}}
    if(r.status===401){
      session.expires_at=0;tok=await sbToken();if(!tok)return {ok:false,motivo:'sesion'};
      try{r=await syncLlamar(it,tok)}catch(e){it.incierto=true;await syncPut('cola',it);return {ok:false,motivo:'sin_conexion'}}
      if(r.status===401)return {ok:false,motivo:'sesion'};
    }
    if(r.ok&&it.tipo==='update'&&Array.isArray(r.data)&&!r.data.length){
      await syncRechazar(it,L('La base no encontró el registro o no tienes permiso para cambiarlo.','The database did not find the record or you lack permission to change it.'));continue;
    }
    if(r.ok||(it.tipo==='insert'&&syncYaExiste(r))){
      await syncDel('cola',it.n);
      let fila=r.ok&&Array.isArray(r.data)?r.data[0]:null;
      if(fila&&it.tabla)await syncPut('datos',{k:it.tabla+'|'+it.id,tabla:it.tabla,id:it.id,fila});
      continue;
    }
    if(r.status>=500||r.status===429||r.status===408){it.intentos=(it.intentos||0)+1;await syncPut('cola',it);return {ok:false,motivo:'servidor'}}
    if(it.tipo==='rpc'&&it.incierto&&await syncRpcAplicado(it,tok)){await syncDel('cola',it.n);continue}
    await syncRechazar(it,syncMensaje(r));
    if(it.tipo==='insert')rech.add(clave);
  }
  return {ok:true};
}
async function syncDescargar(){
  let pend=new Set((await syncAll('cola')).filter(x=>x.estado==='pendiente').map(syncClave).filter(Boolean));
  /* Filas de cambios descartados: se vuelve a traer la versión de la nube */
  for(let mk of (await syncAll('meta')).filter(x=>x.k.indexOf('refrescar|')===0)){
    let partes=mk.k.split('|'),t=partes[1],id=partes[2];
    if(pend.has(t+'|'+id))continue;
    let tok=await sbToken();if(!tok)return {ok:false,motivo:'sesion'};
    let r=await sbFetch('/rest/v1/'+t+'?select=*&id=eq.'+encodeURIComponent(id),{token:tok});
    if(!r.ok)return {ok:false,motivo:r.status===401?'sesion':'servidor',tabla:t};
    let f=Array.isArray(r.data)?r.data[0]:null;
    if(!f||f.eliminado_en)await syncDel('datos',t+'|'+id);else await syncPut('datos',{k:t+'|'+id,tabla:t,id:id,fila:f});
    await syncDel('meta',mk.k);
  }
  for(let t of SYNC_TABLAS){
    let meta=await syncGet('meta','ultima|'+t),desde=meta?meta.v:'';
    for(;;){
      let tok=await sbToken();if(!tok)return {ok:false,motivo:'sesion'};
      let r=await sbFetch('/rest/v1/'+t+'?select=*&order=actualizado_en.asc,id.asc&limit='+SYNC_PAGINA+(desde?'&actualizado_en=gte.'+encodeURIComponent(desde):''),{token:tok});
      if(!r.ok)return {ok:false,motivo:r.status===401?'sesion':'servidor',tabla:t};
      let filas=Array.isArray(r.data)?r.data:[];
      for(let f of filas){
        let k=t+'|'+f.id;if(pend.has(k))continue;
        if(f.eliminado_en)await syncDel('datos',k);else await syncPut('datos',{k,tabla:t,id:f.id,fila:f});
      }
      if(!filas.length)break;
      let ult=filas[filas.length-1].actualizado_en,sinAvance=ult===desde;
      desde=ult;
      if(filas.length<SYNC_PAGINA||sinAvance)break;
    }
    if(desde)await syncPut('meta',{k:'ultima|'+t,v:desde});
  }
  /* Lo que la cuenta dejó de poder ver (por ejemplo, una iglesia que ya no tiene asignada) no llega como cambio:
     cada cierto tiempo, o cuando cambian las iglesias de la cuenta, se compara con la lista de lo visible y se retira lo que sobra. */
  let rec=await syncGet('meta','reconciliado');
  if(syncForzarReconciliar||!rec||Date.now()-rec.v>300000){
    for(let t of SYNC_TABLAS){
      let tok=await sbToken();if(!tok)return {ok:false,motivo:'sesion'};
      let ok=await syncReconciliarTabla(t,tok);
      if(!ok)return {ok:false,motivo:'servidor',tabla:t};
    }
    await syncPut('meta',{k:'reconciliado',v:Date.now()});
    syncForzarReconciliar=false;
  }
  return {ok:true};
}
let syncForzarReconciliar=false;
async function syncReconciliarTabla(t,tok){
  let ids=new Set(),ultimo='';
  for(;;){
    let r=await sbFetch('/rest/v1/'+t+'?select=id&order=id.asc&limit=1000'+(ultimo?'&id=gt.'+encodeURIComponent(ultimo):''),{token:tok});
    if(!r.ok)return false;
    let filas=Array.isArray(r.data)?r.data:[];
    filas.forEach(f=>ids.add(f.id));
    if(filas.length<1000)break;
    ultimo=filas[filas.length-1].id;
  }
  let pend=new Set((await syncAll('cola')).filter(x=>x.estado==='pendiente'&&x.tabla===t).map(x=>x.id));
  let locales=await syncOp('datos','readonly',o=>o.index('tabla').getAll(t));
  for(let f of locales){if(!ids.has(f.id)&&!pend.has(f.id)&&!f.local)await syncDel('datos',f.k)}
  return true;
}
/* El perfil de la cuenta (roles e iglesias) puede cambiar en la nube mientras la sesión sigue abierta */
async function syncPerfil(){
  if(!session||!session.perfil)return false;
  let tok=await sbToken();if(!tok)return false;
  let r=await sbFetch('/rest/v1/perfiles?select=roles,iglesias,activo&id=eq.'+encodeURIComponent(session.perfil.id),{token:tok});
  let f=r.ok&&Array.isArray(r.data)?r.data[0]:null;if(!f)return false;
  let cambio=false;
  if(JSON.stringify(f.iglesias||[])!==JSON.stringify(session.perfil.iglesias||[])){session.perfil.iglesias=f.iglesias||[];cambio=true;syncForzarReconciliar=true}
  if(JSON.stringify(f.roles||[])!==JSON.stringify(session.perfil.roles||[])){
    session.perfil.roles=f.roles||session.perfil.roles;cambio=true;
    notify(L('Tus roles cambiaron. Cierra sesión y vuelve a ingresar para verlos.','Your roles changed. Sign out and back in to see them.'));
  }
  if(cambio)saveSession();
  return cambio;
}
async function syncAhora(){
  if(!session||syncEstado.enCurso)return syncEstado;
  syncEstado.enCurso=true;syncAviso();
  try{
    await syncAbrir(session.perfil.id);
    let e=await syncEnviar();
    if(e.ok){
      let d=await syncDescargar();
      if(d.ok){syncEstado.ultima=new Date().toISOString();syncEstado.error='';await syncPut('meta',{k:'ultima_sync',v:syncEstado.ultima})}
      else syncEstado.error=d.motivo;
    }else syncEstado.error=e.motivo;
  }catch(err){
    syncEstado.error=(err&&(err.name==='TypeError'||err.name==='AbortError'))?'sin_conexion':'interno: '+((err&&err.message)||err);
  }finally{
    syncEstado.enCurso=false;
    try{await syncContar()}catch(e){}
    syncAviso();
  }
  return syncEstado;
}
/* Se sincroniza al ingresar, al volver la señal, al volver a la app y cada 5 minutos */
let baseEnterAppSync=enterApp;
enterApp=function(){baseEnterAppSync.apply(this,arguments);setTimeout(()=>{syncAhora()},1500)};
window.addEventListener('online',()=>{if(session)syncAhora()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&session)syncAhora()});
setInterval(()=>{if(session&&!syncSinRed())syncAhora()},300000);
let SYNC_REINTENTO_MS=60000;
function syncReintentoCiclo(){setTimeout(()=>{if(session&&!syncSinRed()&&syncEstado.pendientes>0)syncAhora();syncReintentoCiclo()},SYNC_REINTENTO_MS)}
syncReintentoCiclo();
/* Diagnóstico (menú del usuario, solo presbítero) */
function syncErrorTexto(e){
  if(!e)return L('Sin problemas','No problems');
  if(e==='sin_conexion')return L('Sin conexión: los cambios se enviarán al volver la señal','Offline: changes will be sent when the signal returns');
  if(e==='servidor')return L('El servidor no respondió bien; se reintentará','The server did not respond properly; it will retry');
  if(e==='sesion')return L('La sesión necesita renovarse con conexión','The session must be renewed while online');
  return e;
}
const SYNC_RPC_TXT={trasladar_miembro:['Trasladar miembro','Transfer member'],dar_de_baja:['Dar de baja','Remove from membership'],restaurar_miembro:['Restaurar miembro','Restore member'],recibir_de_otra_mision:['Recibir miembro de otra misión','Receive member from another mission'],anular_baja_defuncion:['Anular baja por defunción','Cancel removal for death']};
const SYNC_TABLA_TXT={miembros:['miembro','member'],iglesias:['iglesia','church'],pastores:['pastor','pastor'],movimientos:['movimiento','movement']};
async function syncDescribir(it){
  let nombre='';
  try{
    if(it.tabla&&it.id){let a=await syncGet('datos',it.tabla+'|'+it.id);nombre=(a&&a.fila&&a.fila.nombre)||(it.datos&&it.datos.nombre)||''}
    if(!nombre&&it.args&&it.args.p_miembro){let a=await syncGet('datos','miembros|'+it.args.p_miembro);nombre=(a&&a.fila&&a.fila.nombre)||''}
  }catch(e){}
  let base;
  if(it.tipo==='rpc'){let t=SYNC_RPC_TXT[it.fn];base=t?L(t[0],t[1]):String(it.fn||'')}
  else{let tn=SYNC_TABLA_TXT[it.tabla]||[it.tabla,it.tabla];base=(it.tipo==='insert'?L('Crear ','Create '):L('Editar ','Edit '))+L(tn[0],tn[1])}
  return base+(nombre?': '+nombre:'');
}
/* Reintentar: el paso vuelve a la cola (y los que dependían de él, si era una creación) */
async function syncReintentar(n){
  let it=await syncGet('cola',n);if(!it)return;
  let todos=await syncAll('cola'),clave=syncClave(it);
  let lista=[it];
  if(it.tipo==='insert')lista=lista.concat(todos.filter(x=>x.n!==it.n&&x.estado==='rechazado'&&clave&&syncClave(x)===clave));
  for(let x of lista){x.estado='pendiente';x.mensaje='';await syncPut('cola',x)}
  await syncContar();syncAviso();
  if(!syncSinRed())syncAhora();
}
async function syncReintentarTodos(){
  for(let x of (await syncAll('cola')).filter(x=>x.estado==='rechazado')){x.estado='pendiente';x.mensaje='';await syncPut('cola',x)}
  await syncContar();syncAviso();
  if(!syncSinRed())syncAhora();
}
/* Descartar: se elimina el paso y el dato vuelve a como está en la nube */
async function syncDescartar(n){
  let it=await syncGet('cola',n);if(!it)return;
  let todos=await syncAll('cola'),clave=syncClave(it);
  await syncDel('cola',it.n);
  if(it.tipo==='insert'){
    for(let x of todos.filter(x=>x.n!==it.n&&clave&&syncClave(x)===clave))await syncDel('cola',x.n);
    await syncDel('datos',it.tabla+'|'+it.id);
  }else if(clave){
    let p=clave.split('|');await syncPut('meta',{k:'refrescar|'+p[0]+'|'+p[1],v:new Date().toISOString()});
  }
  await syncContar();syncAviso();
  if(!syncSinRed())syncAhora();
}
async function syncPintar(){
  let box=document.getElementById('syncModal');if(!box||!session)return;
  let cola=[],cuentas={};
  try{await syncAbrir(session.perfil.id);cola=await syncAll('cola');for(let t of SYNC_TABLAS)cuentas[t]=(await syncLeer(t)).length}catch(e){}
  let rech=cola.filter(x=>x.estado==='rechazado').sort((a,b)=>a.n-b.n),pend=cola.filter(x=>x.estado==='pendiente'),cuando=syncEstado.ultima?new Date(syncEstado.ultima).toLocaleString('es-CO'):L('Aún no se ha sincronizado','Not synced yet');
  let descr={};for(let x of rech)descr[x.n]=await syncDescribir(x);
  if(!document.getElementById('syncModal'))return;
  let admin=rolesOfSession().some(r=>r==='presbitero'||r==='respaldo');
  let fila=(k,v)=>`<div class="info-row"><span>${k}</span><b>${v}</b></div>`;
  box.innerHTML=`<h2>${admin?L('Diagnóstico de sincronización','Sync diagnostics'):L('Estado de sincronización','Sync status')}</h2>
    ${fila(L('Conexión','Connection'),syncSinRed()?L('Sin conexión','Offline'):L('En línea','Online'))}
    ${fila(L('Última sincronización','Last sync'),reportEsc(cuando))}
    ${fila(L('Cambios en cola','Queued changes'),pend.length)}
    ${fila(L('Cambios con error','Changes with errors'),rech.length)}
    ${fila(L('Estado','Status'),syncEstadoTexto())}
    ${admin?`<div class="eyebrow-line" style="margin:14px 0 6px">${L('COPIA EN ESTE CELULAR','COPY ON THIS PHONE')}</div>${SYNC_TABLAS.map(t=>fila(t[0].toUpperCase()+t.slice(1),cuentas[t]==null?0:cuentas[t])).join('')}`:''}
    ${rech.length?`<div class="eyebrow-line" style="margin:14px 0 6px">${L('CAMBIOS CON ERROR','CHANGES WITH ERRORS')}</div>`+rech.map(x=>`<div class="sync-err"><b>${reportEsc(descr[x.n])}</b><p class="muted" style="font-size:12px;margin:2px 0 6px">${reportEsc(x.mensaje)}</p><div class="sync-err-btns"><button type="button" class="secondary" data-sr="${x.n}">${L('Reintentar','Retry')}</button><button type="button" class="secondary" data-sd="${x.n}">${L('Descartar','Discard')}</button></div></div>`).join('')+(rech.length>1?`<div class="sync-err-btns"><button type="button" class="secondary" id="syncRetryAll">${L('Reintentar todos','Retry all')}</button></div>`:''):''}
    <div class="modal-actions"><button type="button" class="secondary" id="syncCerrar">${L('Cerrar','Close')}</button><button type="button" class="primary" id="syncAhoraBtn" ${syncEstado.enCurso?'disabled':''}>${syncEstado.enCurso?L('Sincronizando…','Syncing…'):L('Sincronizar ahora','Sync now')}</button></div>`;
  box.querySelector('#syncCerrar').onclick=()=>{document.getElementById('modalRoot').innerHTML=''};
  box.querySelector('#syncAhoraBtn').onclick=()=>{syncAhora()};
  box.querySelectorAll('[data-sr]').forEach(b=>b.onclick=()=>syncReintentar(parseInt(b.dataset.sr,10)));
  box.querySelectorAll('[data-sd]').forEach(b=>b.onclick=()=>{
    if(b.dataset.confirma){syncDescartar(parseInt(b.dataset.sd,10));return}
    b.dataset.confirma='1';b.textContent=L('¿Seguro? Toca otra vez','Sure? Tap again');
  });
  let todos=box.querySelector('#syncRetryAll');if(todos)todos.onclick=()=>syncReintentarTodos();
}
function syncEstadoTexto(){return syncEstado.enCurso?L('Sincronizando…','Syncing…'):syncErrorTexto(syncEstado.error)}
function syncDiagnostico(){
  if(!session)return;
  document.getElementById('modalRoot').innerHTML='<div class="modal-backdrop"><div class="modal" id="syncModal"></div></div>';
  syncPintar();
}

/* ===================== Sincronización (2b-2): indicador en pantalla y aviso al cerrar sesión ===================== */
function syncChipCrear(){
  let top=document.querySelector('.top-actions');if(!top||document.getElementById('syncChip'))return;
  top.insertAdjacentHTML('afterbegin','<button type="button" class="sync-chip" id="syncChip" hidden><span class="sync-dot"></span><span class="sync-txt"></span></button>');
  document.getElementById('syncChip').onclick=()=>syncDiagnostico();
}
function syncChipVista(){
  if(!session)return null;
  let n=syncEstado.pendientes,r=syncEstado.rechazados,sinRed=syncSinRed();
  if(syncEstado.enCurso)return {c:'busy',t:L('Sincronizando…','Syncing…'),n:''};
  if(r>0)return {c:'err',t:L(r+' con error',r+' with errors'),n:String(r)};
  if(sinRed)return {c:'off',t:n?L('Sin conexión · '+n+' pendiente'+(n>1?'s':''),'Offline · '+n+' pending'):L('Sin conexión','Offline'),n:n?String(n):''};
  if(n>0)return {c:'pend',t:L(n+' pendiente'+(n>1?'s':''),n+' pending'),n:String(n)};
  if(syncEstado.error==='servidor')return {c:'warn',t:L('Servidor sin respuesta','Server not responding'),n:''};
  if(syncEstado.error==='sesion')return {c:'warn',t:L('Renueva tu sesión','Renew your session'),n:''};
  if(!syncEstado.ultima)return {c:'warn',t:L('Sin sincronizar','Not synced'),n:''};
  return {c:'ok',t:L('Al día','Up to date'),n:''};
}
function syncChipPintar(){
  syncChipCrear();
  let chip=document.getElementById('syncChip');if(!chip)return;
  let v=syncChipVista();
  if(!v){chip.hidden=true;return}
  chip.hidden=false;chip.className='sync-chip '+v.c;chip.title=v.t;
  chip.querySelector('.sync-txt').textContent=v.t;
  if(v.n)chip.setAttribute('data-n',v.n);else chip.removeAttribute('data-n');
}
window.addEventListener('aic-sync',syncChipPintar);
window.addEventListener('online',syncChipPintar);
window.addEventListener('offline',syncChipPintar);
let baseEnterAppChip=enterApp;
enterApp=function(){baseEnterAppChip.apply(this,arguments);syncChipPintar()};
$('#logout').addEventListener('click',()=>{syncChipPintar();setTimeout(syncChipPintar,0)});
/* Aviso al cerrar sesión con cambios sin enviar (la copia y los cambios se conservan en el celular) */
let syncSalidaOk=false;
function syncSalir(){syncSalidaOk=true;try{$('#logout').click()}finally{syncSalidaOk=false}}
function syncAvisoSalida(){
  let raiz=document.getElementById('modalRoot');
  const texto=()=>{let n=syncEstado.pendientes;return L('Tienes '+n+' cambio'+(n>1?'s':'')+' que aún no se ha'+(n>1?'n':'')+' enviado a la nube. Se conservan en este celular y se enviarán cuando vuelvas a ingresar con tu cuenta y tengas conexión.','You have '+n+' change'+(n>1?'s':'')+' not yet sent to the cloud. They are kept on this phone and will be sent when you sign in again with your account and have a connection.')};
  raiz.innerHTML=`<div class="modal-backdrop"><div class="modal" id="syncSalida"><h2>${L('Cambios sin enviar','Unsent changes')}</h2><p id="syncSalidaTxt">${texto()}</p><div class="modal-actions"><button type="button" class="secondary" id="sCancelar">${L('Cancelar','Cancel')}</button><button type="button" class="secondary" id="sSync">${L('Sincronizar ahora','Sync now')}</button><button type="button" class="primary" id="sSalir">${L('Cerrar sesión','Sign out')}</button></div></div></div>`;
  document.getElementById('sCancelar').onclick=()=>{raiz.innerHTML=''};
  document.getElementById('sSalir').onclick=()=>{raiz.innerHTML='';syncSalir()};
  document.getElementById('sSync').onclick=async()=>{
    let b=document.getElementById('sSync');b.disabled=true;b.textContent=L('Sincronizando…','Syncing…');
    await syncAhora();
    if(!document.getElementById('syncSalida'))return;
    if(!syncEstado.pendientes){raiz.innerHTML='';syncSalir();return}
    document.getElementById('syncSalidaTxt').textContent=texto()+' '+syncErrorTexto(syncEstado.error);
    b.disabled=false;b.textContent=L('Sincronizar ahora','Sync now');
  };
}
window.addEventListener('click',e=>{
  let el=e.target&&e.target.closest?e.target.closest('#logout'):null;if(!el||syncSalidaOk)return;
  if(!session||!syncEstado.pendientes)return;
  e.preventDefault();e.stopImmediatePropagation();syncAvisoSalida();
},true);

/* ===================== Sincronización (2b-2b): detección automática de la conexión ===================== */
/* navigator.onLine no es confiable (puede decir "en línea" con Wi-Fi sin internet), por eso la app comprueba
   cada pocos segundos si la nube responde. El indicador y el diagnóstico se actualizan solos y, al volver la
   conexión, se sincroniza automáticamente. */
const syncRed={ok:true,chequeado:''};
let SYNC_SONDA_MS=10000,SYNC_SONDA_TIMEOUT=5000;
function syncSinRed(){return syncRed.chequeado?syncRed.ok===false:navigator.onLine===false}
function syncRedActualizar(ok){
  let cambio=syncRed.ok!==ok||!syncRed.chequeado;
  syncRed.ok=ok;syncRed.chequeado=new Date().toISOString();
  if(cambio){syncAviso();if(ok&&session)setTimeout(()=>{syncAhora()},300)}
}
async function syncSonda(){
  if(!session)return;
  let ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),SYNC_SONDA_TIMEOUT),ok=false;
  try{await fetch(SB_URL+'/auth/v1/health',{headers:{apikey:SB_KEY},cache:'no-store',signal:ctl.signal});ok=true}
  catch(e){ok=false}
  finally{clearTimeout(to)}
  if(session)syncRedActualizar(ok);
  return ok;
}
function syncSondaCiclo(){setTimeout(async()=>{if(session&&!document.hidden)await syncSonda();syncSondaCiclo()},SYNC_SONDA_MS)}
syncSondaCiclo();
window.addEventListener('offline',()=>{if(session){syncRedActualizar(false)}});
window.addEventListener('online',()=>{syncSonda()});
window.addEventListener('focus',()=>{syncSonda()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncSonda()});
let baseEnterAppSonda=enterApp;
enterApp=function(){baseEnterAppSonda.apply(this,arguments);syncSonda()};
/* Lo que diga la propia sincronización también cuenta como comprobación de la conexión */
let baseSyncAhoraRed=syncAhora;
syncAhora=async function(){
  let r=await baseSyncAhoraRed.apply(this,arguments);
  if(session){if(syncEstado.error==='sin_conexion')syncRedActualizar(false);else if(!syncEstado.error)syncRedActualizar(true)}
  if(session&&!syncEstado.error&&!syncEstado.enCurso){
    try{
      if(await syncPerfil()){await syncAhora();await churchRealActualizar(true);renderNav();renderPage()}
    }catch(e){}
  }
  return r;
};

/* ===================== 2c-2: Iglesias conectadas (copia local + cola de cambios) ===================== */
/* Con una cuenta real, la lista `churches` se arma a partir de la copia local de la tabla iglesias; cada cambio pasa por la cola.
   Con la demostración (sin sesión) todo sigue como antes. Los datos extra (municipio, barrio, inmueble...) viven en churchExtra. */
function churchFirst(){return churches.find(c=>c[0]===HOME_CHURCH)||churches[0]||['','','','0']}
const churchExtra=new Map();
let churchesDemoSnap=null,pastorsDemoSnap=null,churchRealSig='';
function churchResumen(f){
  let a=[f.direccion,f.barrio].filter(Boolean).join(', ');
  return a+(f.municipio?(a?' · ':'')+f.municipio:'');
}
async function churchRealRefrescar(forzar){
  if(!session)return false;
  try{await syncAbrir(session.perfil.id)}catch(e){return false}
  let ig=(await syncLeer('iglesias')).filter(f=>!f.eliminado_en),pas=await syncLeer('pastores');
  pas=pas.filter(p=>!p.eliminado_en);
  let entM=await syncLeerEntradas('miembros');
  let entMov=await syncLeerEntradas('movimientos');
  let pnom=new Map(pas.map(p=>[p.id,composeName(p.titulo,p.nombre)]));
  let sig=JSON.stringify([ig.map(f=>[f.id,f.nombre,f.direccion,f.municipio,f.barrio,f.propiedad_aic,f.valor_propiedad,f.en_arriendo,f.pastor_id]),pas.map(p=>[p.id,p.cedula,p.titulo,p.nombre,p.telefono,p.correo,p.direccion,p.estudios,p.sexo,p.fecha_nacimiento,p.fecha_bautismo,p.iglesia_membresia_id,p.estado_civil,p.asociacion,p.fecha_ingreso,p.fecha_bautismo_espiritu,p.fecha_profesion_fe,p.fecha_dedicacion,p.autorizacion_datos]),session.perfil.iglesias||[],role,entM.map(e=>e.local?JSON.stringify(e.fila):e.id+'|'+(e.fila.actualizado_en||'')).join(','),entMov.map(e=>e.id+'|'+(e.fila.anulado_en||'')).join(',')]);
  if(!forzar&&churchesDemoSnap&&sig===churchRealSig)return homeChurchPorRol();
  churchRealSig=sig;
  if(!churchesDemoSnap)churchesDemoSnap=JSON.parse(JSON.stringify(churches));
  if(!pastorsDemoSnap)pastorsDemoSnap=JSON.parse(JSON.stringify(pastorsList));
  churchExtra.clear();
  ig.sort((a,b)=>String(a.nombre).localeCompare(String(b.nombre),'es'));
  churches.length=0;
  ig.forEach(f=>{churchExtra.set(f.nombre,f);churches.push([f.nombre,churchResumen(f),(f.pastor_id&&pnom.get(f.pastor_id))||'Por asignar','0'])});
  pastorsList.length=0;
  pas.sort((a,b)=>composeName(a.titulo,a.nombre).localeCompare(composeName(b.titulo,b.nombre),'es')).forEach(p=>pastorsList.push({id:p.id,title:p.titulo||'',baseName:p.nombre,name:composeName(p.titulo,p.nombre),idNumber:p.cedula,phone:p.telefono||'',email:p.correo||'',address:p.direccion||'',studies:Array.isArray(p.estudios)?p.estudios:[],sexo:p.sexo||'',fechaNac:p.fecha_nacimiento||'',fechaBau:p.fecha_bautismo||'',membresiaId:p.iglesia_membresia_id||null,civil:p.estado_civil||'',assoc:p.asociacion||'',fechaIng:p.fecha_ingreso||'',fechaEsp:p.fecha_bautismo_espiritu||'',fechaProf:p.fecha_profesion_fe||'',fechaDed:p.fecha_dedicacion||'',autoriz:!!p.autorizacion_datos,estado_membresia:'activo',estado_desde:'',historial_estados:[]}));
  homeChurchPorRol();
  miembrosRealesArmar(entM,ig);
  pastorEstadosAplicar(entM);
  try{let c=await syncGet('meta','destinos_iglesias');movDestinos=(c&&Array.isArray(c.v))?c.v:[]}catch(e){}
  movimientosRealesArmar(entMov,ig);
  pastorMiembrosVirtuales();
  try{syncChurchCounts()}catch(e){}
  return true;
}
/* Iglesia propia según el rol: se recalcula siempre (al entrar, al cambiar de rol y al sincronizar). Un pastor sin iglesia no hereda la de otra persona */
function homeChurchPorRol(){
  if(!session)return false;
  let antes=HOME_CHURCH;
  if(role==='pastor'){
    let ps=session.perfil.iglesias||[],mias=churchesDemoSnap?ps.filter(n=>churches.some(c=>c[0]===n)):ps;
    if(!mias.includes(HOME_CHURCH))HOME_CHURCH=mias[0]||'';
  }else if(churchesDemoSnap&&!churches.some(c=>c[0]===HOME_CHURCH))HOME_CHURCH=(churches[0]||[''])[0];
  return antes!==HOME_CHURCH;
}
function churchRealLimpiar(){
  if(!churchesDemoSnap)return;
  churches.length=0;churchesDemoSnap.forEach(c=>churches.push(c));
  if(pastorsDemoSnap){pastorsList.length=0;pastorsDemoSnap.forEach(p=>pastorsList.push(p))}
  churchesDemoSnap=null;pastorsDemoSnap=null;churchRealSig='';churchExtra.clear();
  HOME_CHURCH=(churches[0]||[''])[0];
  pastorMiembrosVirtuales();
}
let baseClearSessionIg=clearSession;
clearSession=function(){baseClearSessionIg.apply(this,arguments);realEstadoSalir();churchRealLimpiar()};
let churchRefTimer=null;
async function churchRealActualizar(forzar){
  let cambio=await churchRealRefrescar(forzar);
  churchTopPintar();
  if(cambio&&!document.querySelector('#modalRoot .modal')&&['churches','dashboard','members','secretary'].includes(page))renderPage();
  return cambio;
}
window.addEventListener('aic-sync',()=>{clearTimeout(churchRefTimer);churchRefTimer=setTimeout(()=>{churchRealActualizar(false)},250)});
let baseEnterAppIg=enterApp;
enterApp=function(){realEstadoEntrar();baseEnterAppIg.apply(this,arguments);if(homeChurchPorRol())renderPage();setTimeout(()=>{churchRealActualizar(true)},50)};
/* Renombrar una iglesia: lo que la app guarda por nombre se actualiza en el celular */
function churchRenombrarLocal(old,name){
  if(financeLedgers[old]){financeLedgers[name]=financeLedgers[old];delete financeLedgers[old];financeLedgers[name].church=name}
  if(financeClosures[old]){financeClosures[name]=financeClosures[old];delete financeClosures[old];(financeClosures[name].requests||[]).forEach(r=>{r.church=name})}
  members.forEach(m=>{if(m.church===old)m.church=name});
  itaicEnrollmentRequests.forEach(r=>{if(r.church===old)r.church=name});
  if(old===HOME_CHURCH)HOME_CHURCH=name;
}
async function iglesiaDialogo(id){
  if(!session||role!=='presbitero')return;
  await syncAbrir(session.perfil.id);
  let todas=(await syncLeer('iglesias')).filter(x=>!x.eliminado_en),f=id?todas.find(x=>x.id===id):null;
  if(id&&!f)return;
  let pas=(await syncLeer('pastores')).filter(p=>!p.eliminado_en).sort((a,b)=>String(a.nombre).localeCompare(String(b.nombre),'es'));
  let bajasP=new Set((await syncLeer('miembros')).filter(x=>x.es_pastor&&!x.eliminado_en&&(x.fecha_baja||(x.estado_membresia||'activo')!=='activo')).map(x=>x.id));
  pas=pas.filter(p=>!bajasP.has(p.id)||(f&&f.pastor_id===p.id));
  let inm=f?(f.propiedad_aic?'propia':(f.en_arriendo?'arriendo':'')):'',v=x=>reportEsc(x==null?'':x);
  $('#modalRoot').innerHTML=`<div class="modal-backdrop"><form class="modal" id="modalForm"><h2>${f?L('Editar iglesia','Edit church'):L('Nueva iglesia','New church')}</h2>
    <div class="field"><label>${t('name')} *</label><input name="nombre" maxlength="120" value="${v(f&&f.nombre)}"></div>
    <div class="field"><label>${t('address')} *</label><input name="direccion" maxlength="200" value="${v(f&&f.direccion)}"></div>
    <div class="modal-grid"><div class="field"><label>${L('Municipio','Municipality')}</label><input name="municipio" maxlength="80" value="${v(f&&f.municipio)}"></div><div class="field"><label>${L('Barrio','Neighborhood')}</label><input name="barrio" maxlength="80" value="${v(f&&f.barrio)}"></div></div>
    <div class="field"><label>${L('Inmueble','Property')}</label><select name="inmueble"><option value="">${L('No indicado','Not specified')}</option><option value="propia" ${inm==='propia'?'selected':''}>${L('Propiedad de AIC','AIC property')}</option><option value="arriendo" ${inm==='arriendo'?'selected':''}>${L('En arriendo','Rented')}</option></select></div>
    <div class="field" id="igValorField" ${inm==='propia'?'':'hidden'}><label>${L('Valor de la propiedad (COP)','Property value (COP)')}</label><input type="number" name="valor" min="0" step="1" inputmode="numeric" value="${v(f&&f.valor_propiedad)}"></div>
    <div class="field"><label>${L('Pastor asignado','Assigned pastor')}</label><select name="pastor"><option value="">${L('Por asignar','To be assigned')}</option>${pas.map(p=>`<option value="${reportEsc(p.id)}" ${f&&f.pastor_id===p.id?'selected':''}>${reportEsc(composeName(p.titulo,p.nombre))}</option>`).join('')}</select></div>
    <div class="modal-actions"><button type="button" class="secondary" id="cancelModal">${t('cancel')}</button><button class="primary">${t('save')}</button></div></form></div>`;
  let form=$('#modalForm'),sel=form.querySelector('[name=inmueble]'),campo=form.querySelector('#igValorField');
  sel.addEventListener('change',()=>{campo.hidden=sel.value!=='propia'});
  $('#cancelModal').onclick=()=>{$('#modalRoot').innerHTML=''};
  form.onsubmit=async e=>{
    e.preventDefault();
    let q=n=>form.querySelector('[name='+n+']').value,nombre=q('nombre').trim(),direccion=q('direccion').trim();
    if(!nombre){notify(L('Escribe el nombre de la iglesia.','Enter the church name.'));return}
    if(!direccion){notify(L('Escribe la dirección.','Enter the address.'));return}
    if(todas.some(x=>x.id!==(f&&f.id)&&String(x.nombre).toLowerCase()===nombre.toLowerCase())){notify(L('Ya existe una iglesia con ese nombre','A church with that name already exists'));return}
    let im=q('inmueble'),val=q('valor').trim();
    if(im==='propia'&&val!==''&&!(Number(val)>=0)){notify(L('El valor de la propiedad no es válido.','The property value is not valid.'));return}
    let datos={nombre,direccion,municipio:q('municipio').trim()||null,barrio:q('barrio').trim()||null,propiedad_aic:im==='propia',en_arriendo:im==='arriendo',valor_propiedad:im==='propia'&&val!==''?Number(val):null,pastor_id:q('pastor')||null};
    if(f&&f.pastor_id&&datos.pastor_id&&datos.pastor_id!==f.pastor_id){
      let ant=pas.find(x=>x.id===f.pastor_id),nue=pas.find(x=>x.id===datos.pastor_id);
      let na=ant?composeName(ant.titulo,ant.nombre):'—',nn=nue?composeName(nue.titulo,nue.nombre):'—';
      if(!confirm(L('«'+nombre+'» ya tiene como pastor a '+na+'. ¿Reemplazarlo por '+nn+'? '+na+' dejará de pastorear esta iglesia.','«'+nombre+'» already has '+na+' as pastor. Replace with '+nn+'? '+na+' will no longer pastor this church.')))return;
    }
    $('#modalRoot').innerHTML='';
    try{
      if(f){if(f.nombre!==nombre)churchRenombrarLocal(f.nombre,nombre);await syncEncolar({tipo:'update',tabla:'iglesias',id:f.id,datos})}
      else await syncEncolar({tipo:'insert',tabla:'iglesias',datos});
    }catch(err){notify(L('No se pudo guardar: ','Could not save: ')+((err&&err.message)||err));return}
    notify(f?L('Iglesia actualizada ✓','Church updated ✓'):L('Iglesia creada ✓','Church created ✓'));
    await churchRealActualizar(true);renderPage();
    if(!syncSinRed())syncAhora();
  };
}
let baseOpenModalIg=openModal;
openModal=function(type){
  if(type==='church'&&session&&role==='presbitero'){iglesiaDialogo();return}
  return baseOpenModalIg.apply(this,arguments);
};
let baseEditChurchIg=editChurch;
editChurch=function(i){
  if(session){let c=churches[i],f=c&&churchExtra.get(c[0]);if(f&&role==='presbitero')iglesiaDialogo(f.id);return}
  return baseEditChurchIg.apply(this,arguments);
};
let baseChurchDetailStatsIg=churchDetailStats;
churchDetailStats=function(c){
  let base=baseChurchDetailStatsIg.apply(this,arguments),f=session&&churchExtra.get(c[0]);
  if(!f)return base;
  let inm=f.propiedad_aic?L('Propiedad de AIC','AIC property'):(f.en_arriendo?L('En arriendo','Rented'):L('No indicado','Not specified'));
  return base.concat([['⌖',L('Ubicación','Location'),f.municipio||'—',f.barrio||''],['⌂',L('Inmueble','Property'),inm,f.propiedad_aic&&f.valor_propiedad!=null?money(f.valor_propiedad):'']]);
};

/* ===================== 2c-3: Pastores conectados (copia local + cola de cambios) ===================== */
/* Con una cuenta real, pastorsList sale de la copia local de la tabla pastores (la arma churchRealRefrescar). */
let baseSyncPastorsReal=syncPastors;
syncPastors=function(){if(session)return;return baseSyncPastorsReal.apply(this,arguments)};
/* Editan el presbítero (y su respaldo) y el secretario; crean solo el presbítero y su respaldo (así está en la base) */
function pastorPuedeCrear(){return role==='presbitero'||rolesOfSession().some(r=>r==='presbitero'||r==='respaldo')}
let basePastorsPageReal=pastorsPage;
pastorsPage=function(){
  let h=basePastorsPageReal.apply(this,arguments);
  if(session&&!pastorPuedeCrear())h=h.replace(/<button class="primary" data-it7="newPastor">[^<]*<\/button>/,'');
  return h;
};
let baseNewPastorDialogReal=newPastorDialog;
newPastorDialog=function(){
  if(session){if(pastorPuedeCrear())pastorDialogo();else notify(L('Solo el presbítero o su respaldo pueden agregar pastores.','Only the presbyter or backup can add pastors.'));return}
  return baseNewPastorDialogReal.apply(this,arguments);
};
let baseEditPastorDialogReal=editPastorDialog;
editPastorDialog=function(id){
  if(session&&canManagePastors()){pastorDialogo(id);return}
  return baseEditPastorDialogReal.apply(this,arguments);
};
async function pastorDialogo(id){
  if(!session||!canManagePastors())return;
  await syncAbrir(session.perfil.id);
  let p=id?pastorsList.find(x=>x.id===id):null;
  if(id&&!p)return;
  let nuevo=!p,d=p||{},mias=p?churches.filter(c=>c[2]===p.name):[],v=x=>reportEsc(x==null?'':x),hoy=vsHoy();
  let miasIds=mias.map(c=>({n:c[0],id:(churchExtra.get(c[0])||{}).id})).filter(x=>x.id);
  let campoMembresia=miasIds.length>=2?`<div class="field"><label>${L('Iglesia donde cuenta en el informe general','Church where counted in the general report')}</label><select name="membresia">${miasIds.map(x=>`<option value="${reportEsc(x.id)}" ${x.id===d.membresiaId?'selected':''}>${reportEsc(x.n)}</option>`).join('')}</select><small class="muted">${L('Es miembro de todas sus iglesias; en el informe general se cuenta una sola vez.','He is a member of all his churches; the general report counts him once.')}</small></div>`:'';
  let candP=(nuevo&&role==='presbitero')?members.filter(m=>!m.virtualPastor&&m.dbId&&!m.fecha_baja).sort((a,b)=>String(a.name).localeCompare(String(b.name),'es')):[];
  let bloqueMiembros=candP.length?`<div class="field"><label>${L('Elegir entre los miembros existentes','Pick from existing members')}</label><select id="pastorDeMiembro"><option value="">${L('— Crear uno nuevo: llena el formulario —','— Create a new one: fill in the form —')}</option>${candP.map(m=>`<option value="${reportEsc(m.dbId)}">${reportEsc(m.name)} · ${reportEsc(m.cedula||m.id)} · ${reportEsc(m.church)}</option>`).join('')}</select><small class="muted">${L('Si la persona ya es miembro, elígela: se convierte en pastor y conserva sus datos.','If the person is already a member, pick them: they become a pastor and keep their data.')}</small></div>`:'';
  $('#modalRoot').innerHTML=`<div class="modal-backdrop"><form class="modal" id="modalForm"><h2>${nuevo?t('newPastor'):L('Datos del pastor','Pastor data')}</h2><p>${nuevo?L('Después puedes asignarlo a una iglesia desde la edición de la iglesia.','You can assign him to a church later from the church edit screen.'):reportEsc(churchOfPastor(p.name)||L('Sin iglesia asignada','No church assigned'))}</p>
    ${bloqueMiembros}
    <div class="modal-grid">${titleField(d.title||'',true)}<div class="field"><label>${t('name')} *</label><input name="nombre" maxlength="120" value="${v(d.baseName)}"></div><div class="field"><label>${L('Cédula','ID number')} *</label><input name="cedula" maxlength="20" value="${v(d.idNumber)}"></div><div class="field"><label>${L('Sexo','Sex')} *</label><select name="sexo"><option value="">${L('Selecciona','Select')}</option><option value="Masculino" ${d.sexo==='Masculino'?'selected':''}>${L('Masculino','Male')}</option><option value="Femenino" ${d.sexo==='Femenino'?'selected':''}>${L('Femenino','Female')}</option></select></div><div class="field"><label>${t('civil')} *</label><select name="civil"><option value="">${L('Selecciona','Select')}</option>${['Soltero','Casado','Unión libre','No aplica'].map(x=>`<option ${d.civil===x?'selected':''}>${x}</option>`).join('')}</select></div><div class="field"><label>${L('Asociación','Association')} *</label><select name="assoc"><option value="">${L('Selecciona','Select')}</option>${assocList().map(a=>`<option value="${a[0]}" ${d.assoc===a[0]?'selected':''}>${a[0]} · ${a[1]}</option>`).join('')}</select></div><div class="field"><label>${L('Fecha de nacimiento','Date of birth')}</label><input type="date" name="nacimiento" max="${hoy}" value="${v(d.fechaNac)}"></div><div class="field"><label>${L('Fecha de bautismo','Baptism date')}</label><input type="date" name="bautismo" max="${hoy}" value="${v(d.fechaBau)}"></div>${vsCampoFecha('vs_ingreso',L('Fecha de ingreso','Membership date'),d.fechaIng)}${vsCampoFecha('vs_bautismo_espiritu',L('Bautismo del Espíritu Santo','Baptism of the Holy Spirit'),d.fechaEsp)}${vsCampoFecha('vs_profesion',L('Profesión de fe','Profession of faith'),d.fechaProf)}${vsCampoFecha('vs_dedicacion',L('Dedicación','Dedication'),d.fechaDed)}${nuevo?'':`<div class="field"><label>${L('Estado','Status')}</label><select name="vs_estado">${VS_ESTADOS.map(e=>`<option value="${e[0]}" ${e[0]===(d.estado_membresia||'activo')?'selected':''}>${L(e[1],e[2])}</option>`).join('')}</select></div>${vsCampoFecha('vs_estado_fecha',L('Fecha del cambio de estado *','Status change date *'),hoy,true,'vsEstadoFechaField')}`}<div class="field"><label>${L('Teléfono','Phone')}</label><input name="telefono" type="tel" value="${v(d.phone)}"></div><div class="field"><label>${L('Correo electrónico','Email')}</label><input name="correo" type="email" value="${v(d.email)}"></div></div>
    <div class="field"><label>${L('Dirección','Address')}</label><input name="direccion" value="${v(d.address)}"></div>${campoMembresia}${studiesField(d.studies)}${d.autoriz?'':`<div class="aviso-auth"><label class="aviso-check"><input type="checkbox" name="autorizacion_datos" value="true"> ${AVISO_AUTORIZACION()}</label><button type="button" class="secondary aviso-link" id="avisoVer">${L('Ver aviso de privacidad','View privacy notice')}</button></div>`}
    <div class="modal-actions"><button type="button" class="secondary" id="cancelModal">${t('cancel')}</button><button class="primary">${t('save')}</button></div></form></div>`;
  $('#cancelModal').onclick=()=>{$('#modalRoot').innerHTML=''};
  let form=$('#modalForm');vsConectar(form);
  let selM=$('#pastorDeMiembro');
  if(selM)selM.onchange=async()=>{
    let mid=selM.value;if(!mid)return;
    let m=members.find(x=>x.dbId===mid);if(!m){selM.value='';return}
    if(syncSinRed()){notify(L('Esto necesita conexión a internet.','This needs an internet connection.'));selM.value='';return}
    if(!confirm(L('¿Convertir en pastor a '+m.name+'? Conserva su ficha y sigue como miembro de '+m.church+'. Después puedes asignarle una iglesia desde Iglesias.','Make '+m.name+' a pastor? The record is kept and he stays a member of '+m.church+'. You can assign a church later from Churches.'))){selM.value='';return}
    try{
      let tok=await sbToken(),r=await sbFetch('/rest/v1/rpc/convertir_en_pastor',{method:'POST',token:tok,body:{p_miembro:mid}});
      if(!r.ok)throw new Error((r.data&&(r.data.message||r.data.error))||('Error '+r.status));
      notify(L('Ahora es pastor.','Now a pastor.'));
      $('#modalRoot').innerHTML='';
      await syncAhora();await churchRealActualizar(true);renderPage();
      if(pastorsList.some(x=>x.id===mid))pastorDialogo(mid);
    }catch(err){notify((err&&err.message)||String(err));selM.value=''}
  };
  let av=form.querySelector('#avisoVer');if(av)av.onclick=()=>showAviso({});
  form.onsubmit=async e=>{
    e.preventDefault();
    let q=n=>{let el=form.querySelector('[name='+n+']');return el?String(el.value||'').trim():''};
    let titulo=q('title'),base=q('nombre'),cedula=cleanId(q('cedula')),sexo=q('sexo'),nac=q('nacimiento'),bau=q('bautismo');
    if(!titulo){notify(L('Selecciona el título del pastor','Select the pastor’s title'));return}
    if(!base){notify(L('Escribe el nombre del pastor.','Enter the pastor’s name.'));return}
    if(!cedula||!/^[A-Za-z0-9]+$/.test(cedula)){notify(L('Escribe la cédula (solo letras y números, sin puntos).','Enter the ID number (letters and numbers only).'));return}
    if(!sexo){notify(L('Selecciona el sexo.','Select the sex.'));return}
    if(!q('civil')||!q('assoc')){notify(L('Completa el estado civil y la asociación.','Complete marital status and association.'));return}
    let chkAut=form.querySelector('[name=autorizacion_datos]');
    if(chkAut&&!chkAut.checked){notify(L('Marca la autorización de tratamiento de datos.','Check the data processing authorization.'));return}
    if(await cedulaRegistradaNube(cedula,nuevo?null:p.id)===true){notify(L('Esa cédula ya está registrada en el circuito.','That ID number is already registered in the circuit.'));return}
    if(nac>hoy||bau>hoy||['vs_ingreso','vs_bautismo_espiritu','vs_profesion','vs_dedicacion','vs_estado_fecha'].some(n=>q(n)>hoy)){notify(L('Las fechas no pueden ser futuras.','Dates cannot be in the future.'));return}
    let estNuevo=(!nuevo&&q('vs_estado'))||'activo',estCambia=!nuevo&&estNuevo!==(p.estado_membresia||'activo');
    if(estCambia&&!q('vs_estado_fecha')){notify(L('Indica la fecha del cambio de estado.','Enter the status change date.'));return}
    if(estCambia&&estNuevo!=='activo'){
      let mias=churches.filter(c=>c[2]===p.name).map(c=>c[0]);
      if(mias.length&&!confirm(L('Un pastor '+vsEstadoNombre(estNuevo).toLowerCase()+' no puede tener iglesia asignada. Quedarán «Por asignar»: '+mias.join(', ')+'. ¿Continuar?','A pastor who is '+vsEstadoNombre(estNuevo).toLowerCase()+' cannot have a church assigned. These will become "To be assigned": '+mias.join(', ')+'. Continue?')))return;
    }
    if(nac&&bau&&bau<nac){notify(L('El bautismo no puede ser anterior al nacimiento.','The baptism cannot be before the birth date.'));return}
    let name=composeName(titulo,base);
    if(pastorsList.some(x=>x.id!==(p&&p.id)&&x.idNumber.toLowerCase()===cedula.toLowerCase())){notify(L('Ya existe un pastor con esa cédula.','A pastor with that ID number already exists.'));return}
    if(members.some(x=>!x.virtualPastor&&String(x.id).toLowerCase()===cedula.toLowerCase())){notify(L('Esa cédula ya está registrada como miembro de una iglesia.','That ID number is already registered as a church member.'));return}
    if(pastorsList.some(x=>x.id!==(p&&p.id)&&x.name.toLowerCase()===name.toLowerCase())){notify(L('Ya existe un pastor con ese nombre','A pastor with that name already exists'));return}
    let datos={cedula,titulo,nombre:base,telefono:q('telefono')||null,correo:q('correo')||null,direccion:q('direccion')||null,sexo,estado_civil:q('civil'),asociacion:q('assoc'),fecha_nacimiento:nac||null,fecha_bautismo:bau||null,fecha_ingreso:q('vs_ingreso')||null,fecha_bautismo_espiritu:q('vs_bautismo_espiritu')||null,fecha_profesion_fe:q('vs_profesion')||null,fecha_dedicacion:q('vs_dedicacion')||null,estudios:readStudies(form)};
    if(chkAut&&chkAut.checked){datos.autorizacion_datos=true;datos.autorizacion_fecha=hoy}
    let mem=q('membresia');if(mem&&!nuevo)datos.iglesia_membresia_id=mem;
    $('#modalRoot').innerHTML='';
    try{
      if(nuevo)await syncEncolar({tipo:'insert',tabla:'pastores',datos});
      else{
        let old=p.name;
        await syncEncolar({tipo:'update',tabla:'pastores',id:p.id,datos});
        if(estCambia)await syncEncolar({tipo:'update',tabla:'miembros',id:p.id,datos:{estado_membresia:estNuevo,estado_desde:q('vs_estado_fecha')}});
        if(old!==name){
          subjectTeachers.forEach(a=>{if(a.teacher===old)a.teacher=name});
          itaicCourses.forEach(x=>{if(x.teacher===old)x.teacher=name});
          itaicEnrollmentRequests.forEach(r=>{if(r.pastor===old)r.pastor=name});
          try{syncTA()}catch(err){}
        }
      }
    }catch(err){notify(L('No se pudo guardar: ','Could not save: ')+((err&&err.message)||err));return}
    notify(nuevo?L('Pastor agregado ✓','Pastor added ✓'):L('Pastor actualizado ✓','Pastor updated ✓'));
    await churchRealActualizar(true);renderPage();
    if(!syncSinRed())syncAhora();
  };
}

/* ===================== 2c-4: Pastor con varias iglesias ===================== */
/* El pastor es miembro de todas sus iglesias: aparece como miembro en la lista de cada una y suma en su total.
   El informe general lo cuenta una sola vez, en la iglesia donde cuenta (cuentaGeneral). Son filas virtuales que se arman
   desde la tabla pastores (la cédula del miembro es única en la base): no se editan, no se guardan en el celular y no se envían. */
function pastorEdad(iso){
  if(!iso)return '';
  let n=new Date(iso+'T00:00:00'),h=new Date(),e=h.getFullYear()-n.getFullYear();
  if(h.getMonth()<n.getMonth()||(h.getMonth()===n.getMonth()&&h.getDate()<n.getDate()))e--;
  return e>=0?e:'';
}
function pastorMiembrosVirtuales(){
  for(let i=members.length-1;i>=0;i--)if(members[i].virtualPastor&&!members[i].esReal)members.splice(i,1);
  if(!session)return;
  pastorsList.forEach(p=>{
    if(miembrosPerdidos.some(x=>x.esReal&&x.pastorId===p.id))return;
    let mias=churches.filter(c=>c[2]===p.name&&churchExtra.has(c[0]));
    if(!mias.length||!p.idNumber)return;
    let cuenta=(mias.find(c=>churchExtra.get(c[0]).id===p.membresiaId)||mias[0])[0],otras=0;
    mias.forEach(c=>{
      let es=c[0]===cuenta;
      if(es&&members.some(x=>x.esReal&&x.pastorId===p.id))return;
      members.push({id:es?p.idNumber:p.idNumber+'-'+(++otras+1),cedula:p.idNumber,name:p.name,rawName:p.baseName,title:p.title,church:c[0],age:pastorEdad(p.fechaNac),sex:p.sexo||'',civil:p.civil||'',baptized:!!p.fechaBau,assoc:p.assoc||'',virtualPastor:true,pastorId:p.id,cuentaGeneral:es,studies:p.studies||[],estado_membresia:p.estado_membresia||'activo',estado_desde:p.estado_desde||'',historial_estados:p.historial_estados||[],fecha_bautismo:p.fechaBau||'',fecha_nacimiento:p.fechaNac||'',fecha_ingreso:p.fechaIng||'',fecha_bautismo_espiritu:p.fechaEsp||'',fecha_profesion_fe:p.fechaProf||'',fecha_dedicacion:p.fechaDed||''});
    });
  });
}
/* El estado del pastor (activo, pasivo...) vive en su ficha de miembro: se copia a la lista de pastores */
function pastorEstadosAplicar(entradas){
  let est=new Map();
  (entradas||[]).forEach(e=>{if(e.fila&&e.fila.es_pastor)est.set(e.fila.id,e.fila)});
  pastorsList.forEach(p=>{let f=est.get(p.id);if(f){p.estado_membresia=f.estado_membresia||'activo';p.estado_desde=f.estado_desde||'';p.historial_estados=Array.isArray(f.historial_estados)?f.historial_estados:[]}});
}
function vsVistaPastor(m){
  let row=(k,v)=>`<div class="info-row"><span>${k}</span><b>${reportEsc(v||'—')}</b></div>`,hist=(Array.isArray(m.historial_estados)?m.historial_estados.slice():[]).reverse();
  return `<div class="eyebrow-line" style="margin:14px 0 6px">${m.pastorSinIglesia?L('DATOS DE MEMBRESÍA','MEMBERSHIP DATA'):L('PASTOR DE LA IGLESIA','CHURCH PASTOR')}</div>${row(L('Título','Title'),m.title)}${row(L('Estado','Status'),vsEstadoNombre(m.estado_membresia||'activo')+(m.estado_desde?' · '+L('desde','since')+' '+vsFecha(m.estado_desde):''))}${row(t('civil'),m.civil)}${row(L('Asociación','Association'),m.assoc?assocLabel(m.assoc):'')}${row(L('Fecha de ingreso','Membership date'),m.fecha_ingreso?vsFecha(m.fecha_ingreso):'')}${row(L('Fecha de bautismo','Baptism date'),m.fecha_bautismo?vsFecha(m.fecha_bautismo):'')}${row(L('Fecha de nacimiento','Date of birth'),m.fecha_nacimiento?vsFecha(m.fecha_nacimiento):'')}${hist.length?`<div class="vs-hist-title">${L('Historial de estados','Status history')}</div><ul class="vs-hist">${hist.map(h=>`<li><span class="${vsEstadoClase(h.estado)}">${vsEstadoNombre(h.estado)}</span><small>${vsFecha(h.fecha)}</small></li>`).join('')}</ul>`:''}<p class="muted" style="font-size:12px">${L('Es miembro de todas las iglesias que pastorea. Sus datos se editan en Pastores. En el informe general se cuenta una sola vez'+(m.cuentaGeneral?' (en esta iglesia).':'.'),'He is a member of every church he pastors. His data is edited under Pastors. The general report counts him once'+(m.cuentaGeneral?' (in this church).':'.'))}</p>`;
}
/* Selector de iglesia en la barra superior (el del menú lateral sigue funcionando) */
function churchElegir(name){
  if(role!=='pastor'||!pastorChurches().some(c=>c[0]===name)||name===HOME_CHURCH)return;
  HOME_CHURCH=name;filter='';selectedCourseId=null;
  let sb=document.getElementById('sidebar');if(sb)sb.classList.remove('open');
  renderNav();renderPage();notify(`${L('Iglesia activa','Active church')}: ${name}`);
}
function churchTopPintar(){
  let top=document.querySelector('.top-actions');if(!top)return;
  let sel=document.getElementById('churchTop'),lista=(role==='pastor'&&session)?pastorChurches():[];
  if(lista.length<2){if(sel)sel.remove();return}
  if(!sel){
    top.insertAdjacentHTML('afterbegin','<select id="churchTop" class="church-top"></select>');
    sel=document.getElementById('churchTop');sel.setAttribute('aria-label',L('Iglesia activa','Active church'));
    sel.onchange=()=>churchElegir(sel.value);
  }
  sel.innerHTML=lista.map(c=>`<option value="${reportEsc(c[0])}" ${c[0]===HOME_CHURCH?'selected':''}>${reportEsc(c[0])}</option>`).join('');
}
let baseRenderNavTop=renderNav;
renderNav=function(){baseRenderNavTop.apply(this,arguments);churchTopPintar()};

/* ===================== 2c-5: paneles con datos reales ===================== */
/* Totales del circuito (presbítero, secretario, informes generales): cada persona una sola vez.
   El pastor con varias iglesias solo cuenta en la iglesia donde cuenta (cuentaGeneral). */
function circuitMembers(){return members.filter(m=>!m.virtualPastor||m.cuentaGeneral)}

/* ===================== Cuentas reales: datos propios, sin ejemplos ===================== */
/* La demostración (sin sesión) conserva sus datos de ejemplo. Una cuenta real empieza vacía y guarda lo que va
   ingresando en su propio espacio del celular; al cerrar sesión se conserva y vuelve la demostración tal como estaba. */
const REAL_VACIAS={members:()=>[],miembrosPerdidos:()=>[],movimientos:()=>[],financeLedgers:()=>({}),financeClosures:()=>({}),itaicCourses:()=>[],itaicPayments:()=>[],itaicEnrollmentRequests:()=>[],subjectTeachers:()=>[],courseAssessments:()=>({}),circuitState:()=>({seen:[]}),itaicCampuses:()=>[]};
const REAL_VARS=Object.keys(REAL_VACIAS).concat(['itaicSubjects','itaicSettings','localAgeRanges']);
let realActivo=null,demoEstadoSnap=null;
function realAplicar(n,val){
  let cur=eval(n);
  if(Array.isArray(cur)){cur.length=0;(val||[]).forEach(x=>cur.push(x))}
  else{Object.keys(cur).forEach(k=>delete cur[k]);Object.assign(cur,val||{})}
}
function realEstadoGuardar(){
  if(!realActivo)return;
  try{
    let o={};REAL_VARS.forEach(n=>{if(n==='members'||n==='miembrosPerdidos'||n==='movimientos')return;o[n]=eval(n)});
    localStorage.setItem('aic-real-'+realActivo,JSON.stringify({v:1,data:o}));
  }catch(e){}
}
function realEstadoEntrar(){
  if(!session||!session.perfil)return;
  if(realActivo===session.perfil.id)return;
  if(realActivo)realEstadoSalir();
  persistBlocked=true;
  try{
    demoEstadoSnap={};REAL_VARS.forEach(n=>{demoEstadoSnap[n]=JSON.parse(JSON.stringify(eval(n)))});
    let saved=null;try{saved=JSON.parse(localStorage.getItem('aic-real-'+session.perfil.id)).data}catch(e){}
    REAL_VARS.forEach(n=>{
      if(saved&&n in saved)realAplicar(n,saved[n]);
      else if(REAL_VACIAS[n])realAplicar(n,REAL_VACIAS[n]());
    });
    realActivo=session.perfil.id;
  }finally{persistBlocked=false}
}
function realEstadoSalir(){
  if(!realActivo||!demoEstadoSnap)return;
  persistBlocked=true;
  try{
    realEstadoGuardar();
    REAL_VARS.forEach(n=>realAplicar(n,demoEstadoSnap[n]));
  }finally{persistBlocked=false}
  realActivo=null;demoEstadoSnap=null;
}

/* ===================== Un pastor sin iglesias asignadas no puede registrar datos ===================== */
function pastorSinIglesia(){return !!session&&role==='pastor'&&!HOME_CHURCH}
function avisoSinIglesia(){
  return `<section class="panel" style="text-align:center;padding:32px 20px"><h2>${L('Aún no tienes iglesias asignadas','You have no churches assigned yet')}</h2><p class="muted" style="max-width:420px;margin:10px auto 18px">${L('El presbítero debe asignarte una iglesia desde Iglesias. Mientras tanto no puedes registrar miembros ni finanzas. Cuando te la asigne, aparecerá aquí automáticamente.','The presbyter must assign you a church from Churches. Until then you cannot record members or finances. When assigned, it will appear here automatically.')}</p><button type="button" class="primary" id="sinIglSync">${L('Revisar ahora','Check now')}</button></section>`;
}
let baseRenderPageSinIgl=renderPage;
renderPage=function(){
  baseRenderPageSinIgl.apply(this,arguments);
  if(!pastorSinIglesia())return;
  let c=document.getElementById('content');if(!c)return;
  c.innerHTML=avisoSinIglesia();
  let b=document.getElementById('sinIglSync');if(b)b.onclick=()=>{syncAhora()};
};
let baseOpenModalSinIgl=openModal;
openModal=function(type){
  if(pastorSinIglesia()){notify(L('No tienes iglesias asignadas. Pídele al presbítero que te asigne una.','You have no churches assigned. Ask the presbyter to assign one.'));return}
  return baseOpenModalSinIgl.apply(this,arguments);
};

/* ===================== 2d-1: Miembros conectados (copia local + cola de cambios) ===================== */
/* Con una cuenta real, members y miembrosPerdidos se arman desde la copia local de la tabla miembros
   (más las filas virtuales del pastor). Registrar y editar lo hace solo el pastor de la iglesia. */
async function syncLeerEntradas(tabla){
  try{await syncAbrir(session.perfil.id)}catch(e){return []}
  let a=await syncOp('datos','readonly',o=>o.index('tabla').getAll(tabla));
  return a.map(x=>({id:x.id,fila:x.fila,local:!!x.local}));
}
function miembroDesdeFilaBase(f,iglesia,local){
  let edad=f.fecha_nacimiento?pastorEdad(f.fecha_nacimiento):(f.edad_aprox==null?'':f.edad_aprox);
  return {id:f.cedula,dbId:f.id,name:f.nombre,age:edad,sex:f.sexo,civil:f.estado_civil,baptized:!!f.bautizado,assoc:f.asociacion,church:iglesia,title:f.titulo||'',studies:Array.isArray(f.estudios)?f.estudios:[],
    estado_membresia:f.estado_membresia||'activo',estado_desde:f.estado_desde||'',historial_estados:Array.isArray(f.historial_estados)?f.historial_estados:[],
    fecha_ingreso:f.fecha_ingreso||'',fecha_nacimiento:f.fecha_nacimiento||'',edad_aprox:f.edad_aprox==null?'':f.edad_aprox,fecha_bautismo:f.fecha_bautismo||'',fecha_bautismo_espiritu:f.fecha_bautismo_espiritu||'',fecha_profesion_fe:f.fecha_profesion_fe||'',fecha_dedicacion:f.fecha_dedicacion||'',
    tipo_ingreso:f.tipo_ingreso||'',autorizacion_datos:!!f.autorizacion_datos,autorizacion_fecha:f.autorizacion_fecha||'',autorizacion_acudiente:f.autorizacion_acudiente||'',
    fecha_baja:f.fecha_baja||'',motivo_baja:f.motivo_baja||'',baja_nota:f.baja_nota||'',mision_destino:f.baja_destino||'',pendiente:!!local};
}
function miembroDesdeFilaPastor(f,iglesia,local){
  let m=miembroDesdeFilaBase(f,iglesia,local);
  /* El pastor es un miembro más (misma fila en la base). Se marca como pastor para que la lista lo etiquete y no se edite, traslade ni dé de baja como un miembro común */
  if(f.es_pastor){m.esReal=true;m.virtualPastor=true;m.cuentaGeneral=true;m.pastorId=f.id;m.cedula=f.cedula;m.rawName=f.nombre;m.name=composeName(f.titulo,f.nombre)}
  return m;
}
function miembrosRealesArmar(entradas,iglesias){
  let nom=new Map(iglesias.map(f=>[f.id,f.nombre])),conIglesia=new Set(iglesias.filter(i=>!i.eliminado_en&&i.pastor_id).map(i=>i.pastor_id));
  members.length=0;miembrosPerdidos.length=0;
  entradas.filter(e=>!e.fila.eliminado_en&&nom.has(e.fila.iglesia_id)).map(e=>{let m=miembroDesdeFilaPastor(e.fila,nom.get(e.fila.iglesia_id),e.local);if(m.esReal&&!conIglesia.has(m.pastorId))m.pastorSinIglesia=true;return m})
    .sort((a,b)=>String(a.name).localeCompare(String(b.name),'es'))
    .forEach(m=>{if(m.fecha_baja)miembrosPerdidos.push(m);else members.push(m)});
}
const MIEMBRO_INGRESOS=[['conversion','Conversión (nuevo creyente)','Conversion (new believer)'],['traslado_otra_mision','Traslado de otra misión','Transfer from another mission'],['inicial','Ya era miembro (registro inicial)','Already a member (initial record)']];
let baseOpenModalMiem=openModal;
openModal=function(type){
  if(type==='member'&&session){
    if(role!=='pastor'){notify(L('Solo el pastor de la iglesia registra miembros.','Only the church pastor registers members.'));return}
    if(pastorSinIglesia()){notify(L('No tienes iglesias asignadas. Pídele al presbítero que te asigne una.','You have no churches assigned. Ask the presbyter to assign one.'));return}
    miembroDialogo();return;
  }
  return baseOpenModalMiem.apply(this,arguments);
};
let baseEditMemberMiem=editMember;
editMember=function(id){
  if(session){
    let m=members.find(x=>x.id===id&&!x.virtualPastor);
    if(m&&role==='pastor'&&m.church===HOME_CHURCH)miembroDialogo(m.dbId);
    return;
  }
  return baseEditMemberMiem.apply(this,arguments);
};
async function miembroDialogo(dbId){
  if(!session||role!=='pastor'||pastorSinIglesia())return;
  await syncAbrir(session.perfil.id);
  let m=dbId?members.find(x=>x.dbId===dbId):null;
  if(dbId&&(!m||m.church!==HOME_CHURCH))return;
  let ext=churchExtra.get(HOME_CHURCH);if(!ext)return;
  let nuevo=!m,d=m||{},hoy=vsHoy(),v=x=>reportEsc(x==null?'':x);
  $('#modalRoot').innerHTML=`<div class="modal-backdrop"><form class="modal" id="modalForm"><h2>${nuevo?t('addMember'):L('Datos del miembro','Member data')}</h2><p>${reportEsc(HOME_CHURCH)}</p>
    <div class="modal-grid">${titleField(d.title||'',false)}<div class="field"><label>${t('name')} *</label><input name="nombre" maxlength="120" value="${v(d.name)}"></div><div class="field"><label>${t('document')} *</label><input name="cedula" maxlength="20" value="${v(d.id)}"></div>
    <div class="field"><label>${t('sex')} *</label><select name="sexo"><option value="">${L('Selecciona','Select')}</option><option value="Femenino" ${d.sex==='Femenino'?'selected':''}>${L('Femenino','Female')}</option><option value="Masculino" ${d.sex==='Masculino'?'selected':''}>${L('Masculino','Male')}</option></select></div>
    <div class="field"><label>${t('civil')} *</label><select name="civil"><option value="">${L('Selecciona','Select')}</option>${['Soltero','Casado','Unión libre','No aplica'].map(x=>`<option ${d.civil===x?'selected':''}>${x}</option>`).join('')}</select></div>
    <div class="field"><label>${L('Asociación','Association')} *</label><select name="assoc"><option value="">${L('Selecciona','Select')}</option>${assocList().map(a=>`<option value="${a[0]}" ${d.assoc===a[0]?'selected':''}>${a[0]} · ${a[1]}</option>`).join('')}</select></div>
    <div class="field"><label>${L('Fecha de nacimiento','Date of birth')}</label><input type="date" name="nacimiento" max="${hoy}" min="1900-01-01" value="${v(d.fecha_nacimiento)}"></div>
    <div class="field"><label>${L('Edad aproximada (si no sabes la fecha)','Approximate age (if the date is unknown)')}</label><input type="number" name="edad" min="0" max="120" value="${v(d.fecha_nacimiento?'':d.edad_aprox)}"></div>
    <div class="field"><label>${t('baptism')}</label><select name="baptized"><option value="false" ${d.baptized?'':'selected'}>${t('no')}</option><option value="true" ${d.baptized?'selected':''}>${t('yes')}</option></select></div></div>
    ${nuevo?`<div class="field"><label>${L('¿Cómo ingresó? *','How did he/she join? *')}</label><select name="ingreso"><option value="">${L('Selecciona','Select')}</option>${MIEMBRO_INGRESOS.map(x=>`<option value="${x[0]}">${L(x[1],x[2])}</option>`).join('')}</select><small class="muted">${L('Cuenta en el informe anual: conversión o traslado de otra misión. “Ya era miembro” no suma como ingreso del año.','Counts in the annual report: conversion or transfer from another mission. “Already a member” does not count as a joining this year.')}</small></div>`:`<p class="muted" style="font-size:12px">${L('Forma de ingreso','How he/she joined')}: ${reportEsc((MIEMBRO_INGRESOS.find(x=>x[0]===d.tipo_ingreso)||['','—','—'])[L(1,2)]||'—')}</p>`}
    ${vsCampos(d,nuevo)}${studiesField(d.studies)}
    ${nuevo?`<div class="aviso-auth"><label class="aviso-check"><input type="checkbox" name="autorizacion_datos" value="true"> ${AVISO_AUTORIZACION()}</label><div class="field" id="acudField" hidden><label>${L('Nombre del padre, madre o acudiente','Name of parent or guardian')}</label><input name="autorizacion_acudiente" maxlength="120"></div><button type="button" class="secondary aviso-link" id="avisoVer">${L('Ver aviso de privacidad','View privacy notice')}</button></div>`:''}
    <div class="modal-actions"><button type="button" class="secondary" id="cancelModal">${t('cancel')}</button><button class="primary">${t('save')}</button></div></form></div>`;
  $('#cancelModal').onclick=()=>{$('#modalRoot').innerHTML=''};
  let form=$('#modalForm');vsConectar(form);
  const q=n=>{let e=form.querySelector('[name='+n+']');return e?String(e.value||'').trim():''};
  const edadActual=()=>q('nacimiento')?pastorEdad(q('nacimiento')):(q('edad')!==''?Number(q('edad')):'');
  if(nuevo){
    let acud=form.querySelector('#acudField'),upd=()=>{let e=edadActual();acud.hidden=!(e!==''&&e<18)};
    ['nacimiento','edad'].forEach(n=>form.querySelector('[name='+n+']').addEventListener('input',upd));upd();
    form.querySelector('#avisoVer').onclick=()=>showAviso({});
  }
  form.onsubmit=async e=>{
    e.preventDefault();
    let nombre=q('nombre'),cedula=cleanId(q('cedula')),sexo=q('sexo'),civil=q('civil'),assoc=q('assoc'),nac=q('nacimiento'),edad=q('edad');
    if(!nombre){notify(L('Escribe el nombre.','Enter the name.'));return}
    if(!cedula||!/^[A-Za-z0-9]+$/.test(cedula)){notify(L('Escribe el documento (solo letras y números, sin puntos).','Enter the ID (letters and numbers only).'));return}
    if(!sexo||!civil||!assoc){notify(L('Completa sexo, estado civil y asociación.','Complete sex, marital status and association.'));return}
    if(!nac&&edad===''){notify(L('Indica la fecha de nacimiento o la edad aproximada.','Enter the date of birth or the approximate age.'));return}
    if(nac&&(nac>hoy||nac<'1900-01-01')){notify(L('La fecha de nacimiento no es válida.','The date of birth is not valid.'));return}
    if(!nac&&(Number(edad)<0||Number(edad)>120)){notify(L('La edad debe estar entre 0 y 120.','Age must be between 0 and 120.'));return}
    if(!vsValidar(form))return;
    if(pastorsList.some(x=>String(x.idNumber).toLowerCase()===cedula.toLowerCase())||members.some(x=>x.virtualPastor&&String(x.cedula).toLowerCase()===cedula.toLowerCase())){notify(L('Esa cédula pertenece a un pastor. Los pastores ya son miembros de sus iglesias.','That ID number belongs to a pastor. Pastors are already members of their churches.'));return}
    let otros=members.concat(miembrosPerdidos).filter(x=>x.dbId!==(m&&m.dbId));
    if(otros.some(x=>String(x.id).toLowerCase()===cedula.toLowerCase())){notify(L('Esa cédula ya está registrada.','That ID number is already registered.'));return}
    if(await cedulaRegistradaNube(cedula,m&&m.dbId)===true){notify(L('Esa cédula ya está registrada en el circuito.','That ID number is already registered in the circuit.'));return}
    let ingreso=nuevo?q('ingreso'):d.tipo_ingreso;
    if(nuevo&&!ingreso){notify(L('Indica cómo ingresó el miembro.','Indicate how the member joined.'));return}
    let fIng=q('vs_ingreso');
    if(nuevo&&ingreso!=='inicial'&&!fIng){notify(L('Indica la fecha de ingreso.','Enter the joining date.'));return}
    let menor=(nac?pastorEdad(nac):Number(edad))<18,acudiente=nuevo?q('autorizacion_acudiente'):'';
    if(nuevo){
      let chk=form.querySelector('[name=autorizacion_datos]');
      if(!chk.checked){notify(L('Marca la autorización de tratamiento de datos.','Check the data processing authorization.'));return}
      if(menor&&!acudiente){notify(L('Escribe el nombre del acudiente que autoriza.','Enter the name of the guardian who authorizes.'));return}
    }
    let bau=q('baptized')==='true';
    let datos={cedula,nombre,sexo,estado_civil:civil,asociacion:assoc,titulo:q('title')||null,fecha_nacimiento:nac||null,edad_aprox:nac?null:Number(edad),bautizado:bau,fecha_bautismo:bau?(q('vs_bautismo_agua')||null):null,
      fecha_ingreso:fIng||null,fecha_bautismo_espiritu:q('vs_bautismo_espiritu')||null,fecha_profesion_fe:q('vs_profesion')||null,fecha_dedicacion:q('vs_dedicacion')||null,estudios:readStudies(form)};
    let est=q('vs_estado')||'activo';
    $('#modalRoot').innerHTML='';
    try{
      if(nuevo){
        Object.assign(datos,{iglesia_id:ext.id,estado_membresia:est,tipo_ingreso:ingreso==='inicial'?null:ingreso,autorizacion_datos:true,autorizacion_fecha:hoy,autorizacion_acudiente:menor?acudiente:null});
        await syncEncolar({tipo:'insert',tabla:'miembros',datos});
      }else{
        if(est!==(d.estado_membresia||'activo')){datos.estado_membresia=est;datos.estado_desde=q('vs_estado_fecha')||hoy}
        await syncEncolar({tipo:'update',tabla:'miembros',id:d.dbId,datos});
      }
    }catch(err){notify(L('No se pudo guardar: ','Could not save: ')+((err&&err.message)||err));return}
    notify(nuevo?t('memberAdded'):L('Miembro actualizado ✓','Member updated ✓'));
    await churchRealActualizar(true);renderPage();
    if(!syncSinRed())syncAhora();
  };
}
/* Aviso cuando la base rechaza un cambio, para que no pase desapercibido */
let syncRechazosAvisados=0;
let baseSyncAhoraRechazo=syncAhora;
syncAhora=async function(){
  let r=await baseSyncAhoraRechazo.apply(this,arguments);
  if(session&&!syncEstado.enCurso){
    if(syncEstado.rechazados>syncRechazosAvisados)notify(L('Un cambio fue rechazado por la base. Toca el indicador de sincronización para verlo.','A change was rejected by the database. Tap the sync indicator to see it.'));
    syncRechazosAvisados=syncEstado.rechazados;
  }
  return r;
};
