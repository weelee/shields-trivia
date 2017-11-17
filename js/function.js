(function($){

  $.fn.clickSetQuestion = function () {
    var trigger = this;
    var modal = $(trigger).attr ('data-target');
    var question = $(trigger).attr ('data-question');

    $(trigger).on ("click.setQ", function (clickevent) {
      if ($(trigger).hasClass ("answered"))
      { 
        clickevent.preventDefault (); 
        return false; 
      }

      var mq = $(modal).find (".container-question");
      $(mq).html (question);
      $(modal).data ('qcard', trigger);
    });

    $(trigger).addClass ("-setq-wired-");
  };

  function _apply_setq ()
  {
    $('.-js-setq').not (".-setq-wired-").each (function (index, item) {
      $(item).clickSetQuestion ();
    });
  }

  $(document).on ("ready", function () {
    _apply_setq ();
  });


  $.fn.btnUndoClick = function () {
    var btn = this;
    var card = $(btn).parents (".card");

    $(btn).on ("click.undoAnswer", function (clickevent) {
      clickevent.preventDefault ();
      clickevent.stopPropagation ();
      $(card).removeClass ("answered");
    });
  };


  function _apply_undo_btn ()
  {
    $(".-js-btn-undo").not (".-btn-undo-wired-").each (function (index, item) {
      $(item).btnUndoClick ();
    });
  }

  $(document).on ("ready", function () {
    _apply_undo_btn ();
  });

  $.fn.clickAnswerButton = function () {
    var btn = this;
    var modal = $(btn).parents (".modal");

    function checkdone ()
    {
      setTimeout (function () {
        var remaining = $(document).find (".card").not (".answered").length;
        console.log (remaining);
        if (remaining == 0)
        {
          $('#modal-done').modal ("show");
        }
      }, 999);
    }

    $(btn).on ("click.answerBtn", function (clickevent) {
      var card = $(modal).data ('qcard');
      $(card).addClass ("answered");
      checkdone ();
    });

    $(btn).addClass ("-btn-answer-wired-");
  };

  function _apply_clickanswer ()
  {
    $('.-js-btn-answer').not (".-btn-answer-wired-").each (function (index, item) {
      $(item).clickAnswerButton ();
    });
  }

  $(document).on ("ready", function () {
    _apply_clickanswer ();
  });

})(jQuery);
