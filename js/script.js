$(document).ready(function() {
  $('#fullpage').fullpage({
    anchors: ['main', 'section1'],
    navigation: true,
    navigationPosition: 'right',

    afterLoad: function(anchorLink, index) {
      if (anchorLink === 'main') {
        $('.section.active video')[0].play();
      }

      // 도착한 섹션 안의 fade-up-img에 is-active 클래스 추가 (등장 애니메이션 실행)
      $('.section.active').find('.fade-up-img').addClass('is-active');
    },

    onLeave: function(index, nextIndex, direction) {
      // 떠나는 섹션의 fade-up-img는 is-active 제거 (다시 방문 시 애니메이션 재실행)
      $('.section.active').find('.fade-up-img').removeClass('is-active');
    }
  });
});