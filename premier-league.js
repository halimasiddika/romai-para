(function(){
var teams=[['বাতিঘর','29336_74_wre8.png'],['নোঙর','29337_75_nnvi.png'],['আলোকবর্তিকা','29338_76_8ap7.png'],['স্বর্ণলতা','29339_77_i3zf.png'],['মায়াদ্বীপ','29340_78_wzdj.png']];
var cards=teams.map(function(t){return '<figure style="margin:0;background:#fff;border:1px solid #e5e0d5;border-radius:14px;overflow:hidden;text-align:center"><div style="aspect-ratio:6/5;overflow:hidden"><img src="'+t[1]+'" alt="টিম '+t[0]+' লোগো" loading="lazy" style="width:100%;display:block;transform:translateY(-27.5%)"></div><figcaption style="padding:10px;font-weight:700">টিম '+t[0]+'</figcaption></figure>';}).join('');
function vid(s,t){return '<div class="vwrap"><video class="pl-video" src="'+s+'" controls muted loop playsinline preload="metadata" style="width:100%;height:100%;object-fit:cover;background:#000" aria-label="'+t+'"></video></div>';}
var fb='https://www.facebook.com/share/v/1EM1S8d1wA/';
var h='<h3 class="sec">প্রিমিয়ার লিগের পাঁচ টিম</h3><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px">'+cards+'</div>';
h+='<h3 class="sec">আয়োজক কমিটি</h3><figure style="margin:0"><img src="29323_79_p84d.jpg" alt="আয়োজক কমিটি ২০২৪" loading="lazy" style="width:100%;border-radius:14px;display:block"></figure>';
h+='<h3 class="sec">প্রিমিয়ার লিগ — ১ম প্রয়াস</h3><h4>উদ্বোধনী অনুষ্ঠান</h4>'+vid('6d58b86321777827154271c5604c22bceb4b4ca2bf9c35eb359ca1a36a9f6834.mp4','উদ্বোধনী অনুষ্ঠান');
h+='<h4>টিম বাতিঘর</h4>'+vid('80cba778aecf967e44f0656140527472a0bb030213d6696d09cdcdf9aee098ce.mp4','টিম বাতিঘর');
h+='<h4>টিম নোঙর</h4>'+vid('ee42b3873823ff7eb6336e37670096c7324c9be1811f484483875fdb18d3da6b.mp4','টিম নোঙর');
h+='<h4>কাওয়ালি সন্ধ্যা</h4><div class="vwrap"><iframe src="https://www.facebook.com/plugins/video.php?href='+encodeURIComponent(fb)+'&show_text=false&mute=1" style="border:none;overflow:hidden" scrolling="no" frameborder="0" allowfullscreen allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" title="কাওয়ালি সন্ধ্যা"></iframe></div><p><a href="'+fb+'" target="_blank" rel="noopener">ফেসবুকে খুলুন</a></p>';
h+='<h3 class="sec">প্রিমিয়ার লিগ — ২য় প্রয়াস</h3><h4>উদ্বোধনী অনুষ্ঠান</h4><ul><li>প্রধান অতিথি: আ ন ম শহিদ উদ্দিন ছোটন, চেয়ারম্যান, বড়ঘোপ ইউনিয়ন পরিষদ।</li><li>বিশেষ অতিথি: আরমান হোসেন, ভারপ্রাপ্ত কর্মকর্তা, কুতুবদিয়া থানা।</li><li>সভাপতি: কিশোয়ার হোসেন, স্বাস্থ্য পরিদর্শক, কুতুবদিয়া উপজেলা।</li><li>উদ্বোধনী বক্তা: আবরার কাউছার আকিব।</li><li>পাঁচ টিম: বাতিঘর, নোঙর, আলোকবর্তিকা, স্বর্ণলতা, মায়াদ্বীপ।</li></ul>';
h+='<div class="gallery"><figure><img src="29342_80_lqdh.jpg" alt="২য় প্রয়াস উদ্বোধনী অনুষ্ঠান" loading="lazy"></figure><figure><img src="29343_81_iu38.jpg" alt="২য় প্রয়াস উদ্বোধনী অনুষ্ঠান" loading="lazy"></figure><figure><img src="29344_82_cso0.jpg" alt="২য় প্রয়াস উদ্বোধনী অনুষ্ঠান" loading="lazy"></figure><figure><img src="29326_83_3e2b.jpg" alt="২য় প্রয়াস উদ্বোধনী অনুষ্ঠান" loading="lazy"></figure></div>';
var box=document.createElement('div');box.innerHTML=h;
var target=null;document.querySelectorAll('h3.sec').forEach(function(x){if(x.textContent.indexOf('ভিডিও দেখুন')>-1)target=x;});
if(target)target.parentNode.insertBefore(box,target);else document.body.appendChild(box);
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.muted=true;var p=e.target.play();if(p)p.catch(function(){});}else e.target.pause();});},{threshold:0.4});
box.querySelectorAll('video.pl-video').forEach(function(v){io.observe(v);});
})();
var st=document.createElement('style');st.textContent='.vwrap{max-width:560px;margin:0 auto 18px}.vwrap video{height:auto!important;border-radius:14px}.vwrap iframe{display:none}';document.head.appendChild(st);
var st2=document.createElement('style');st2.textContent='iframe[title="কাওয়ালি সন্ধ্যা"]{display:none}';document.head.appendChild(st2);
