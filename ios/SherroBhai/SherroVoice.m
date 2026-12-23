#import <AVFoundation/AVFoundation.h>
#import <React/RCTBridgeModule.h>

/** Plays the bundled dialogue clips, one at a time. */
@interface SherroVoice : NSObject <RCTBridgeModule, AVAudioPlayerDelegate>
@end

@implementation SherroVoice {
  AVAudioPlayer *_player;
  RCTPromiseResolveBlock _pending;
}

RCT_EXPORT_MODULE();

+ (BOOL)requiresMainQueueSetup
{
  return NO;
}

- (dispatch_queue_t)methodQueue
{
  return dispatch_get_main_queue();
}

/** Resolves when the clip ends or is cut off. */
RCT_EXPORT_METHOD(play:(NSString *)name
                  resolve:(RCTPromiseResolveBlock)resolve
                  reject:(RCTPromiseRejectBlock)reject)
{
  [self finish];
  NSURL *url = [[NSBundle mainBundle] URLForResource:name withExtension:@"mp3"];
  _player = url ? [[AVAudioPlayer alloc] initWithContentsOfURL:url error:nil] : nil;
  // "playback" is heard even when the ringer switch is on silent.
  [[AVAudioSession sharedInstance] setCategory:AVAudioSessionCategoryPlayback error:nil];
  _player.delegate = self;
  if (![_player play]) {
    _player = nil;
    reject(@"play", [@"Could not play " stringByAppendingString:name], nil);
    return;
  }
  _pending = resolve;
}

RCT_EXPORT_METHOD(stop)
{
  [self finish];
}

- (void)finish
{
  [_player stop];
  _player = nil;
  if (_pending) {
    _pending(nil);
    _pending = nil;
  }
}

- (void)audioPlayerDidFinishPlaying:(AVAudioPlayer *)player successfully:(BOOL)flag
{
  [self finish];
}

@end
