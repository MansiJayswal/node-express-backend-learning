// Scenario:
// You have a YouTube channel (this is the Subject).
// Viewers can subscribe to your channel (they are the Observers).
// When you upload a new video, all subscribed viewers get notified.

// This is exactly what the Observer Pattern does:
// The subject (YouTube channel) keeps a list of its observers (subscribed viewers).
// When the subject’s state changes (new video is uploaded), it notifies all observers.

// SUBJECT: YouTube Channel
class YouTubeChannel {
  private subscribers: ((videoTitle: string) => void)[] = [];
  constructor() {
    this.subscribers = []; // list of observers
  }

  // Subscribe to the channel
  subscribe(observer: (videoTitle: string) => void) {
    this.subscribers.push(observer);
  }

  // Unsubscribe from the channel
  unsubscribe(observer: (videoTitle: string) => void) {
    this.subscribers = this.subscribers.filter((sub) => sub !== observer);
  }

  // Notify all subscribers of a new video
  notify(videoTitle: string) {
    console.log('New video uploaded:', videoTitle);
    //so observer is a function that takes a videoTitle as a parameter and returns void
    this.subscribers.forEach((observer) => observer(videoTitle));
  }
}

// OBSERVER functions (Subscribers)- also called callback functions
//They're passed into the subject (in our case, the YouTubeChannel) and are called whenever the subject notifies its observers.

const viewer1 = (video: string) => console.log('Viewer 1 watched:', video);
const viewer2 = (video: string) => console.log('Viewer 2 watched:', video);

// Create the YouTube channel (subject)
const myChannel = new YouTubeChannel();

// Subscribers join
myChannel.subscribe(viewer1);
myChannel.subscribe(viewer2);

// New video uploaded
myChannel.notify('JavaScript Observer Pattern Tutorial');

// Output:
// New video uploaded: JavaScript Observer Pattern Tutorial
// Viewer 1 watched: JavaScript Observer Pattern Tutorial
// Viewer 2 watched: JavaScript Observer Pattern Tutorial

//Explanation:
// 1. The YouTubeChannel class has a private subscribers array that holds the list of observers.
// 2. The subscribe method adds an observer to the subscribers array.
// 3. The unsubscribe method removes an observer from the subscribers array.
// 4. The notify method notifies all observers of a new video.
// 5. The viewer1 and viewer2 functions are the observers.
// 6. The myChannel object is the subject.
// 7. The notify method is called when a new video is uploaded.
// 8. The subscribers array is updated and the notify method is called for each observer.
