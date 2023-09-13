$(function(){ 
	$("#mainheader").load("header.html");
	$("#mainfooter").load("footer.html");
	$("#tsidemenu").load("tsidemenu.html");
	$('.datatable').DataTable();
		
	$(".datepicker").datepicker({
      dateFormat: "d-M-yy"
    });	
	 
	$('.single-select-field').select2({
		theme: "bootstrap-5",
		width: $(this).data('width') ? $(this).data('width') : $(this).hasClass('w-100') ? '100%' : 'style',
		placeholder: $(this).data('placeholder'),
		allowClear: true,
	});
	$('.single-select-optgroup-field').select2({
		theme: "bootstrap-5",
		width: $(this).data('width') ? $(this).data('width') : $(this).hasClass('w-100') ? '100%' : 'style',
		placeholder: $(this).data('placeholder'),
		allowClear: true,
	});
});