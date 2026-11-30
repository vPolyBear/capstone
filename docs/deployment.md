
## Preflight Test Results

== PASSED ==
setup: 33s   smoke: 1s   total: 34s


## Deployment Note

- Dr.Litman: "It should be able to be installed on an iPhone or at least demo'd in the simulator. It does not have to be live on the App Store"

Current Way to Demonstrate:
- The Stress Manager app runs on Expo Go with is installed on an iPhone. This allows me to present my app easiest without needing to put it on the App Store, though everything is essientally prepare in order to publish it to the App Store, see below for the remaining the steps on how to deploy it to production.

Configure EAS:
```bash
npm install -g eas-cli
eas build:configure
```
- Enroll in and create an Apple Developer Account at apple.com for the Apple Developer Program
- Then open App Store Connect and create a new app listing for the Stress Manager app
- Then configure the production build and the iOS signing.

Production Build:
```bash
eas build --platform ios --profile production
```
Submit the build for Apple's review:
```bash
as submit --platform ios
```