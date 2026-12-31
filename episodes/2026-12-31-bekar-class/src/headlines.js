// Flat kinetic type. One phrase on screen at a time. Each unit: [text, colours|0, time of the spoken word (s in shot)].
const Y=['yellow','ink'],R=['red','paper'],I=['ink','yellow'],P=['paper','ink'],GR=['green','yellow'];
export const HEAD={
'01-hook':[{u:[['কতদিন',0,.8],['বেকার?',R,1.2]],color:'ink',size:1.25,out:3.3},{u:[['বাপের',0,4.55],['ব্যাংক ব্যালেন্স',GR,4.9]],color:'ink',size:1,fx:'stamp'}],
'04-crowd':[{u:[['লাখ লাখ',I,.5]],y:3.1,size:1.3,fx:'stamp'}],
'05a-truth':[{u:[['আরেকটা',0,1.8],['সত্য',Y,2.3]]}],
'05-support':[{u:[['অর্থনৈতিক সাপোর্ট',Y,8.15]],size:.95}],
'06-library':[{u:[['৩ বছর',Y,3.6]]}],
'08-roof':[{u:[['ছাদটা',0,.75],['নাই?',R,1.25]],fx:'stamp'}],
'09b-medicine':[{u:[['বাপের',0,.6],['ওষুধ',R,1.45]]}],
'10-delivery':[{u:[['কালকেই',Y,.2]],fx:'whip'}],
'13-facade':[{u:[['বড়লোকি ভাবসাব',I,1.7]],size:1}],
'17-mourning':[{u:[['নীরব শোক',P,.75]],fx:'rise'}],
'19-blame':[{u:[['‘অলস!’',R,6.25]],size:1.25,fx:'stamp'}],
'21-invest':[{u:[['ইনভেস্টমেন্ট',Y,5.3]]}],
'23-shoulder':[{u:[['মানসম্মান',I,7.2]],fx:'stamp'}],
'25-dome':[{u:[['একঘরে',R,5.15]],fx:'stamp'}],
'26-question':[{u:[['ভুয়া?',I,2.15]],fx:'stamp'}],
'29b-tea':[{u:[['চুপ',Y,.3]],size:1.3,fx:'rise'}],
'29c-ghost':[{u:[['অপ্রয়োজনীয়',I,1.35]],fx:'rise'}],
'31b-bricks':[{u:[['উপায় নাই',R,3.0]]}],
'32-mirror':[{u:[['পারবো?',Y,.3]]}],
'33-answer':[{u:[['আপনিও',R,1.65],['জানেন',0,2.0]],fx:'rise'}],
'35-chair':[{u:[['ক্লাসের চেয়ার',Y,2.25]]}],
};
export const TUNE={'01-hook':{zoom:1.3},'08-roof':{zoom:1},'09-bills':{zoom:1},'10-delivery':{zoom:1},'11-jobs':{zoom:1},'14-ladder':{zoom:1},'20-shadow':{zoom:1},'22-ticket':{zoom:1},'28-phonecall':{zoom:1},'29-adda':{zoom:1},'30b-market':{zoom:1},'34-certdrop':{zoom:1},'31-no':{zoom:1},'21-invest':{zoom:1},'07-pillars':{zoom:1}};
