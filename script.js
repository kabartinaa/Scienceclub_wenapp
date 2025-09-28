function showMainDiv() {
    document.getElementById('main-div').style.display = 'flex';
}
function showActivityDetail(activity) {
    document.querySelectorAll('.activity-detail').forEach(function(detail) {
        detail.style.display='none';
        
    });
    document.getElementById('activity-detail-' + activity).style.display = 'block';
}

function showSection(sectionId) {

    ['homepage', 'aboutpage', 'whoisthisfor', 'activitiesandevents', 'get-involved'].forEach(function(id) {
        var el = document.getElementById(id);
        if (el) el.style.display = 'none';
    });
    // Show the selected section
    var selected = document.getElementById(sectionId);
    if (selected) selected.style.display = 'block';
}

function openGoogleForm() {
    window.open('https://docs.google.com/forms/d/e/1FAIpQLScsSfrb_FLd_4tbxZ6vrwFWjVauz936l6QEuZL3q1m9ntycrg/viewform?usp=dialog', '_blank');
}