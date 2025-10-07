"use strict";

/******************************************************************************
 * js/main.js — App startup logic
 */

let storyList;    // must be global
let currentUser;  // global reference to logged-in user

// Cache jQuery selectors for performance
const $body = $("body");

const $storiesLoadingMsg = $("#stories-loading-msg");
const $allStoriesList = $("#all-stories-list");

const $loginForm = $("#login-form");
const $signupForm = $("#signup-form");

const $navLogin = $("#nav-login");
const $navUserProfile = $("#nav-user-profile");

$(function() {
  $navLogOut.on("click", logout);
});

const $navLogOut = $("#nav-logout");

/** Hide all major page components. */
function hidePageComponents() {
  const components = [
    $allStoriesList,
    $loginForm,
    $signupForm,
  ];
  components.forEach(c => c.hide());
}

/** Kick off the app. */
async function start() {
  console.debug("start");

  // "Remember logged-in user" and log in, if credentials in localStorage
  await checkForRememberedUser();

  // Load & show stories
  await getAndShowStoriesOnStart();

  // If we got a logged-in user, update the UI
  if (currentUser) updateUIOnUserLogin();
}

/** Start the app once the DOM is fully loaded. */
console.warn("HEY STUDENT: This program sends many debug messages to" +
  " the console. If you don't see the message 'start' below this, you're not" +
  " seeing those helpful debug messages. In your browser console, click on" +
  " menu 'Default Levels' and add Verbose");

$(start);
