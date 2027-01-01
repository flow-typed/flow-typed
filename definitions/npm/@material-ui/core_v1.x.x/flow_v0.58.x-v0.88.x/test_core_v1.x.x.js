// @flow
import React from "react";

// Direct module import.
import AppBar from "@material-ui/core/AppBar";

// Import via index.js
import Button from "@material-ui/core/Button";

import Typography from "@material-ui/core/Typography";
import withStyles from "@material-ui/core/styles/withStyles";
import withTheme from "@material-ui/core/styles/withTheme";
import withMobileDialog from "@material-ui/core/withMobileDialog";
import withWidth from "@material-ui/core/withWidth";
import CircularProgress from "@material-ui/core/CircularProgress";
import Collapse from "@material-ui/core/Collapse";
import Fade from "@material-ui/core/Fade";
import Grow from "@material-ui/core/Grow";
import Slide from "@material-ui/core/Slide";
import Zoom from "@material-ui/core/Zoom";

import { createMuiTheme } from "@material-ui/core";

import type {
  Theme,
  WithStyles,
  WithTheme,
} from "@material-ui/core";

// $FlowExpectedError invalid color value.
let appBar = <AppBar color="black" />;

let button1 = <Button>Click me!</Button>;

// $FlowExpectedError invalid property value.
let button2 = <Button disableRipple={3} />;

// $FlowExpectedError invalid variant
let typography1 = <Typography variant="wrong" />;
let typography2 = <Typography variant="headline" />;

const styles = {
  root: {
    color: '#000',
  },
}

// withStyles - required prop
class TestComponent extends React.Component<{
  ...$Exact<WithStyles>,
  requiredProp: string
}> {
  render() {
    const root = this.props.classes.root
    return null;
  }
}
const StyledTestComponent = withStyles(styles)(TestComponent);

function renderStyledTestComponentWithError () {
  return (
    // $FlowExpectedError is missing required prop
    <StyledTestComponent />
  )
}

function renderStyledTestComponent () {
  return (
    // doesn't require the props "classes" or "innerRef", but does require "requiredProp"
    <StyledTestComponent requiredProp='test' />
  )
}

// withStyles x2 HOC
const DoubleStyledComponent = withStyles(styles)(StyledTestComponent);
function renderDoubleStyledComponent () {
  return (
    // doesn't require the props "classes" or "innerRef", but still requires "requiredProp"
    <DoubleStyledComponent requiredProp='test' />
  )
}

// withStyles + withTheme
class TestComponentWithTheme extends React.Component<{
  ...$Exact<WithStyles>,
  ...$Exact<WithTheme>,
}> {}

const StyledWithThemeTestComponent = withTheme()(withStyles(styles)(TestComponentWithTheme));

function renderStyledWithThemeTestComponent () {
  return (
    // doesn't require "classes", "theme" or "innerRef"
    <StyledWithThemeTestComponent />
  )
}

// withStyles + withTheme - required prop
class TestComponentWithThemeAndRequiredProp extends React.Component<{
  ...$Exact<WithStyles>,
  ...$Exact<WithTheme>,
  requiredProp: boolean,
}> {}

const StyledWithThemeAndRequiredPropTestComponent = withTheme()(withStyles(styles)(TestComponentWithThemeAndRequiredProp));

function renderStyledWithThemeAndRequiredPropTestComponent () {
  return (
    // $FlowExpectedError missing required prop "requiredProp"
    <StyledWithThemeAndRequiredPropTestComponent />
  )
}

// withStyles - default prop
class TestComponentWithDefaultProps extends React.Component<{
  ...$Exact<WithStyles>,
  value: string,
}> {
  static defaultProps = {
    value: 'value'
  }
}

const DefaultPropsStyledComponent = withStyles(styles)(TestComponentWithDefaultProps);

function renderTestComponentWithDefaultProps () {
  return (
    // doesn't require the prop "value"
    <DefaultPropsStyledComponent />
  )
}

function renderTestComponentWithSpecifiedDefaultProps () {
  return (
    // allows us to specify a different value for the (otherwise default) prop "value"
    <DefaultPropsStyledComponent value='anotherValue'/>
  )
}

// test CircularProgress props "color" and "variant"
let circularProgress1 = <CircularProgress color="secondary" variant="static" />;

// $FlowExpectedError "black" is not a valid value for the prop "color"
let circularProgress2 = <CircularProgress color="black" />;

// test Theme, Breakpoints and Spacing definitions
const useExistingThemeProps = (theme: Theme) => ({
  root: {
    margin: `${theme.spacing.unit}px auto`,

    [theme.breakpoints.up('md')]: {
      margin: `${2 * theme.spacing.unit}px auto`,
    }
  }
});

// test that our Theme definition forbids access to non-existent properties
const useNonExistentThemeProps = (theme: Theme) => ({
  root: {
    // $FlowExpectedError no property 'wigglywoo' in Theme
    margin: `${theme.wigglywoo}px auto`,
  }
});

// withStyles test valid options
const withStylesValidOptions = () => (
  withStyles({}, {
    classNamePrefix: 'somePrefix', // Option inherited from the cssinjs/jss project
    flip: true, // material-ui specific options
  })(TestComponent)
)

// withStyles test invalid options
const withStylesInvalidOptions = () => (
  // $FlowExpectedError no property 'wigglywoo' in WithStylesOptions
  withStyles({}, {
    wigglywoo: 42,
  })(TestComponent)
)

// createMuiTheme test valid options - custom breakpoints and palette
const customTheme = () => (
  createMuiTheme({
    breakpoints: {
      keys: ['sm', 'md', 'lg'],
      values: {
        sm: 0,
        md: 800,
        lg: 1200
      }
    },
    palette: {
      type: 'dark',
      primary: {main: '#0707f8'},
      tonalOffset: 0.15,
    },
    typography: {
      useNextVariants: true
    }
  })
)

// createMuiTheme test theme custom variables
// https://material-ui.com/customization/themes/#custom-variables
const customThemeVariables = () => (
  createMuiTheme({
    status: {
      danger: 'someValue'
    }
  })
)

// createMuiTheme test adding custom palette colors and augmenting them
const customPaletteColors = () => {
  const theme = createMuiTheme({
    palette: {
      ourCustomColor: {
        main: '#ce1100',
      }
    }
  });

  theme.palette.augmentColor(theme.palette.ourCustomColor);
}

// createMuiTheme test invalid palette color
const invalidPaletteColors = () => (
  createMuiTheme({
    palette: {
      // $FlowExpectedError no property 'realdark' on SimplePaletteColorOptions
      primary: {
        main: '#cecece',
        realDark: '#000000',
      }
    }
  })
)

// createMuiTheme test invalid nested options
const createMuiCustomThemeInvalidNestedOptions = () => (
  createMuiTheme({
    // $FlowExpectedError no property 'wigglywoo' in BreakpointsOptions
    breakpoints: {
      wigglywoo: 42,
    },
    // $FlowExpectedError no property 'wigglywoo' in MixinsOptions
    mixins: {
      wigglywoo: 42,
    },
    palette: {
      // $FlowExpectedError no property 'realdark' on SimplePaletteColorOptions
      primary: {
        main: '#cecece',
        realDark: '#000000',
      }
    },
    // $FlowExpectedError no property 'wigglywoo' in SpacingOptions
    spacing: {
      wigglywoo: 42,
    },
  })
)

// createMuiTheme test without any options
const createMuiCustomThemeWithoutAnyOptions = () => (
  createMuiTheme()
)

// ****** TEST withMobileDialog ********
class WithMobileComponent extends React.Component<{
  fullScreen: boolean,
  requiredProp: string
}> {
  render() {
    return null;
  }
}

const ResponsiveComponent = withMobileDialog()(WithMobileComponent)
function renderResponsiveComponent () {
  return (
    <ResponsiveComponent requiredProp='it works' />
  )
}

function renderResponsiveComponentWithError () {
  return (
    // $FlowExpectedError is missing required prop
    <ResponsiveComponent />
  )
}

// it should support chained with other HOC
// test with typical use case: withStyles
const ChainedWithMobileComponent = withStyles({})(ResponsiveComponent);
function renderChainedWithMobileComponent () {
  return (
    [
      // doesn't require the prop "fullScreen"
      <ChainedWithMobileComponent requiredProp='test' />,
      // $FlowExpectedError - but still requires other defined props
      <ChainedWithMobileComponent />
    ]
  )
}

// ****** TEST transitions ********
// "in" is optional, as a parent TransitionGroup can supply it
const transitionsWithoutIn = [
  <Collapse><div /></Collapse>,
  <Fade><div /></Fade>,
  <Grow><div /></Grow>,
  <Slide direction="up"><div /></Slide>,
  <Zoom><div /></Zoom>,
];
const transitionWithIn = <Fade in={true}><div /></Fade>;
// $FlowExpectedError "in" must be a boolean
const transitionWithInvalidIn = <Fade in="yes"><div /></Fade>;

// ****** TEST withWidth ********
class WithWidthComponent extends React.Component<{
  width: "xs" | "sm" | "md" | "lg" | "xl",
  requiredProp: string
}> {
  render() {
    return null;
  }
}

const ComponentWithWidth = withWidth()(WithWidthComponent);
function renderComponentWithWidth () {
  return (
    [
      // doesn't require the prop "width"
      <ComponentWithWidth requiredProp='test' />,
      // $FlowExpectedError - but still requires other defined props
      <ComponentWithWidth />
    ]
  )
}

// it should support being chained with other HOCs
const ChainedWithWidthComponent = withStyles({})(withWidth({ noSSR: true })(WithWidthComponent));
function renderChainedWithWidthComponent () {
  return (
    [
      <ChainedWithWidthComponent requiredProp='test' />,
      // $FlowExpectedError is missing required prop
      <ChainedWithWidthComponent />
    ]
  )
}
