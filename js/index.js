$(function(){
  // menu_wrpa 등장
  $(".menu_icon").click(function(){
    $('.menu_wrap').animate({'top':0},400);
  });
// $('선택자').animate({'속성명':'속성값'},속도)
$('.close_icon').click(function(){
  $('.menu_wrap').animate({'top':'-100%'},400);
});

  // qucik_menu
  $('.quick_menu li a').click(function(){
    // 모든 메뉴의 selected 클래스 제거
    $('.quick_menu li a').removeClass('selected');
    // 클릭한 메뉴에만 클래스 적용
    $(this).addClass('selected');
  });

  // gnd
  $('#gnb > ul > li').click(function(){
    // 클릭한 submenu가 숨김상태면 if 실행문 실행
    if( !$(this).children('ul').is(':visible') ){
      $('.submenu').slideUp();
      $('#gnb > ul > li i').attr('class','fas fa-plus')
    }
    $(this).children('ul').slideDown();
    $(this).find('i').attr('class','fas fa-minus');
  });


  // top_btn
  // 초기 설정 | 맨 위에 있을 때는 안보임
  $('.top_btn').hide();
  // 이벤트 => scroll()
  $(window).scroll(function(){
    let sc_num = $(this).scrollTop();
    let h_num = $(this).height();
    // console.log(sc_num, h_num);

    if( sc_num > h_num / 2 ){
      $('.top_btn').fadeIn();
    }else{
      $('.top_btn').fadeOut();
    }
  });


});