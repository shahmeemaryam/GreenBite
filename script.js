// reusable function to show notifications
function showNotification(message, type = "info") {
      // Check if a notification with the same message already exists
    const existing = Array.from(document.querySelectorAll(".notification"))
                          .find(n => n.textContent === message);
    if (existing) return; // do not create a duplicate

    // create a div element
    const notification = document.createElement("div");
    notification.className = `notification ${type}`;
    notification.textContent = message;

    // add notification to body
    document.body.appendChild(notification);

    // remove after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 2000);
}
