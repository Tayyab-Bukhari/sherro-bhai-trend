#import <React/RCTViewManager.h>
#import <UIKit/UIKit.h>

// A frosted-glass layer: whatever is behind it shows out of focus.
@interface SherroBlurView : UIVisualEffectView
@property (nonatomic, assign) BOOL dark;
@end

@implementation SherroBlurView

- (instancetype)init
{
  if ((self = [super initWithEffect:nil])) {
    self.dark = NO;
  }
  return self;
}

- (void)setDark:(BOOL)dark
{
  _dark = dark;
  UIBlurEffectStyle style = dark ? UIBlurEffectStyleSystemUltraThinMaterialDark
                                 : UIBlurEffectStyleSystemUltraThinMaterialLight;
  self.effect = [UIBlurEffect effectWithStyle:style];
}

@end

@interface SherroBlurViewManager : RCTViewManager
@end

@implementation SherroBlurViewManager

RCT_EXPORT_MODULE()

- (UIView *)view
{
  return [SherroBlurView new];
}

RCT_EXPORT_VIEW_PROPERTY(dark, BOOL)

@end
