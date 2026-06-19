let javaCorrect = 0
let jqCorrect = 0
$(".complete").hide()
$(".span_first").click(function(){
    $(".section_item_second").text("используется для обозначения переменных. Это позволяет задавать и использовать значения в процессе работы с JSON-данными.")

})
$(".span_selector").click(function(){
    $(".section_item_second").text("используется для обозначения переменных. Это позволяет задавать и использовать значения в процессе работы с JSON-данными.")

})
$(".span_second").click(function(){
    $(".section_item_second").text("используется для обозначения переменных. Это позволяет задавать и использовать значения в процессе работы с JSON-данными.")

})
$("#hide").click(function(){
    $(".section_img").hide(1000)
})
$("#show").click(function(){
    $(".section_img").show(1000)
})
$("#toggle").click(function(){
    $(".section_img").toggle(1000)
})
$("#slideDown").click(function(){
    $(".section_img").slideDown(1000)
})
$("#slideUp").click(function(){
    $(".section_img").slideUp(1000)
})
$("#slideToggle").click(function(){
    $(".section_img").slideToggle(1000)
})
$("#fadeIn").click(function(){
    $(".section_img").fadeIn(1000)
})
$("#fadeOut").click(function(){
    $(".section_img").fadeOut(1000)
})
$("#fadeToggle").click(function(){
    $(".section_img").fadeToggle(1000)
})
$(".button_car").click(function car(){
$(".img_car").animate({left:"-150px"},500, car)
.animate({left:"150px"},500,car)
})
$(".button_sun").click(function sun(){
$(".img_sun").animate({top:"-50px"},500,)
})

$("#one").click(function(){
let method = $("#method_name").val()
let description = $("#input_description").val()
let block = $("<div class='aside_item_first_info'><h3>"+method+"</h3><p>"+description+"</p></div>")
$(".aside_item_first").append(block)
})

$(".images").sortable({
    update:function(){
        let order = $(this).sortable("toArray");
          let screen = ["img2","img3","img1","img4"]
          
          if(order.join()==screen.join()){

            $(".complete").show()
          }
    }

})
$("li").draggable({
revent:"invalid"
})
$("#java_drop").droppable(
{

    accept:".java_li",
    over:function(){
        $(".java").css("border","2px dashed #1877F2");

    },
    out: function(){
        $(".java").css("border","none")

    },
    drop:function(event, ui){
        $(".java").css("background","lightgreen")
        
        if(ui.draggable.hasClass("java_li")){
            javaCorrect++
            ui.draggable.draggable("disable")
        }
        if(javaCorrect==5){
            alert("da")
        }

    }

}

)
$("#jq_drod").droppable(
{

    accept:".jq_li",
    over:function(){
        $(".JQ").css("border","2px dashed #1877F2");

    },
    out: function(){
        $(".JQ").css("border","none")

    },
    drop:function(event, ui){
        $(".JQ").css("background","lightgreen")
        
        if(ui.draggable.hasClass("jq_li")){
            jqCorrect++
            ui.draggable.draggable("disable")
        }
        if(jqCorrect==6){
            alert("da")
        }

    }

}

)
$(".accordion").accordion({
    collapsible:true,
    icons: { "header": " ui-icon-arrow-1-s", "activeHeader": "ui-icon-minus" }
})
$(".dark-light").click(function(){
    $("*").toggleClass("active")

})
