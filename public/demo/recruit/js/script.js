// JavaScript Document



// 共通設定
/* ===================================================================

 * ハンバーガーメニュー用

=================================================================== */
// 三メニュー
$('#nav_toggle').on('click', function () {
  $('#nav_toggle,#nav_sp').toggleClass('show');
});

// アコーディオン
$(function(){
$("#dropdown_sp div").on("click", function() {
  $(this).toggleClass('open');
  $(this).next().slideToggle(200);
});
});

/* ===================================================================

 * ハンバーガーメニュー用

=================================================================== */

// ページトップへ移動ボタン
$(function(){
    $(window).scroll(function(){
        if ($(this).scrollTop() > 600) {
            $('#pageTop').fadeIn();
        } else {
            $('#pageTop').fadeOut();
        }
    });
    $('#pageTop').click(function(){
        $('html, body').animate({scrollTop:0}, 'slow');
        return false;
    });
});

/* ===================================================================

 * スムーススクロール　ページないリンクの動き

=================================================================== */
$(function(){
    $('a[href^="#"]').click(function(){
      var speed = 500;
      var href= $(this).attr("href");
      var target = $(href == "#" || href == "" ? 'html' : href);
      var position = target.offset().top;
      $("html, body").animate({scrollTop:position}, speed, "swing");
      return false;
    });
  });













