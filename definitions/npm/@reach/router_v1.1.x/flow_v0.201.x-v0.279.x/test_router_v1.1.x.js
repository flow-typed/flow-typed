// @flow
import * as React from 'react';

import {
  Router,
  Link,
  Redirect,
  Match,
  navigate,
  Location,
  LocationProvider,
  ServerLocation,
  createHistory,
  createMemorySource,
  isRedirect,
  redirectTo,
  type MatchProps,
  type LinkProps,
} from '@reach/router';

import type { DefaultRouteProps, RouteProps } from '@reach/router';

import { it, describe } from 'flow-typed-test';

describe('@reach/router', () => {
  describe('Router', () => {
    it('works', () => {
      <Router basepath="/" primary={true}>
        <div />
      </Router>;
    });

    it('raises error', () => {
      // $FlowExpectedError[incompatible-type] - basepath must be a string
      <Router basepath={{}} />;
      // $FlowExpectedError[incompatible-type] - primary must be a boolean
      <Router primary={{}} />;
      // $FlowExpectedError[incompatible-type] - children must be a React$Node
      <Router>{Array}</Router>;
    });
  });

  describe('DefaultRoute', () => {
    const DefaultRoute = (props: DefaultRouteProps) => <div>{props.children}</div>;

    it('works', () => {
      <DefaultRoute default />;
      <DefaultRoute default>
        <div />
      </DefaultRoute>;
    });

    it('raises error', () => {
      // $FlowExpectedError[incompatible-type] - default must be a boolean
      <DefaultRoute default={{}} />;
      // $FlowExpectedError[incompatible-type] - children must be a React$Node
      <DefaultRoute default>{Array}</DefaultRoute>;
    });
  });

  describe('Route', () => {
    const Route = (props: RouteProps) => <div>{props.children}</div>;

    it('works', () => {
      <Route path="/" />;
      <Route path="invoice/:invoiceId" />;
      <Route path="admin/*" />;
      <Route path="" custom />;
      <Route path="/">
        <div />
      </Route>;
    });

    it('raises error', () => {
      // $FlowExpectedError[incompatible-type] - path must be a string
      <Route path={{}} />;
      // $FlowExpectedError[incompatible-type] - children must be a React$Node
      <Route path="/">{Array}</Route>;
    });
  });

  describe('Link', () => {
    it('works', () => {
      <Link to="/" replace>
        <div />
      </Link>;
      <Link to="/" state={{ from: 'home' }}>
        Home
      </Link>;
    });

    it('accepts the props of an anchor', () => {
      <Link
        to="/"
        className="link"
        style={{ color: 'red' }}
        target="_blank"
        rel="noopener"
        tabIndex={0}
        aria-label="Home"
        data-id="home"
        onClick={() => {}}
      >
        Home
      </Link>;
    });

    it('accepts a ref to the anchor', () => {
      <Link to="/" innerRef={React.createRef<React.ElementRef<'a'>>()}>
        Home
      </Link>;
      <Link to="/" innerRef={(anchor: React.ElementRef<'a'> | null) => {}}>
        Home
      </Link>;
      <Link to="/" innerRef={null}>
        Home
      </Link>;
    });

    it('accepts a forwarded ref', () => {
      React.forwardRef<{ to: string, ... }, React.ElementRef<'a'>>(
        (props, ref) => (
          <Link to={props.to} innerRef={ref}>
            Home
          </Link>
        )
      );
    });

    it('can be wrapped', () => {
      const NavLink = (props: LinkProps<mixed>) => (
        <Link {...props} className="nav" />
      );

      <NavLink to="/">Home</NavLink>;
    });

    it('accepts getProps', () => {
      const getProps = (props: {
        isCurrent: boolean,
        isPartiallyCurrent: boolean,
        href: string,
        ...
      }) => ({ className: props.isCurrent ? 'current' : props.href });

      <Link to="/" getProps={getProps}>
        Home
      </Link>;
    });

    it('raises error', () => {
      // $FlowExpectedError[incompatible-type] - children must be a React$Node
      <Link to="/">{Array}</Link>;
      // $FlowExpectedError[prop-missing] - children is required
      <Link to="/" />;
      // $FlowExpectedError[incompatible-type] - to must be a string
      <Link to={{}}>Home</Link>;
      // $FlowExpectedError[incompatible-type] - href isn't available
      <Link href="/">Home</Link>;
      // $FlowExpectedError[incompatible-type] - replace must be a boolean
      <Link replace="yes">Home</Link>;
      // $FlowExpectedError[incompatible-type] - getProps must be a function
      <Link getProps="current">Home</Link>;
      // $FlowExpectedError[incompatible-type] - innerRef must be a ref
      <Link innerRef={1}>Home</Link>;
    });
  });

  describe('Redirect', () => {
    it('works', () => {
      <Redirect from="aboutus" to="about-us" />;
      <Redirect from="users/:userId" to="profile/:userId" />;
      <Redirect to="/" noThrow />;
      <Redirect to="/state" state={{srcUrl: '/'}} />;
    });

    it('raises error', () => {
      // $FlowExpectedError[incompatible-type] - from must be a string
      <Redirect from={{}} to="/" />;
      // $FlowExpectedError[incompatible-type] - to must be a string
      <Redirect to={{}} />;
      // $FlowExpectedError[incompatible-type] - noThrow must be a boolean
      <Redirect to="/" noThrow="" />;
    });
  });

  describe('Match', () => {
    it('works', () => {
      <Match path="/">
        {(props: { +match: null | { +uri: string, ... }, ... }) =>
          props.match ? <div>{props.match.uri}</div> : <div>Uncool</div>
        }
      </Match>;
    });

    it('raises error', () => {
      // $FlowExpectedError[prop-missing] - path is required
      <Match>{() => null}</Match>;
      // $FlowExpectedError[incompatible-type] - children must be a function
      <Match path="/">{'text'}</Match>;
    });

    describe('generic magic', () => {
      type Params = {
        articleId: string,
        commentId: string,
        ...
      };

      /*
      In the future (https://github.com/facebook/flow/issues/7672) we can use this syntax:

      <Match<Params>>
        {props => {
          if (props.match) {
            (props.match.articleId: string);
          }
        }}
      </Match>;

      But now you need to create a wrapper with a type definition:

      */
      const MatchItem = (props: MatchProps<Params>) => Match<Params>(props);

      it('should define more pure type for match prop', () => {
        <MatchItem path="/:articleId/:commentId">
          {props => {
            if (props.match) {
              (props.match.articleId: string);
              (props.match.commentId: string);

              // $FlowExpectedError[prop-missing] - `match` is exact type
              props.match.abc;
              // $FlowExpectedError[incompatible-cast] - `articleId` prop must be string
              (props.match.articleId: boolean);

              return <div>Cool</div>;
            }

            return <div>Uncool</div>;
          }}
        </MatchItem>;
      });
    });
  });

  describe('navigate', () => {
    it('works', () => {
      navigate('/');
      navigate('/', { state: {}, redirect: true });
    });

    it('raises error', () => {
      // $FlowExpectedError[incompatible-call] - first param must be a string
      navigate({});
    });
  });

  describe('Location', () => {
    it('works', () => {
      <Location>{props => <div />}</Location>;
    });

    it('raises error', () => {
      // $FlowExpectedError[incompatible-type] - children must be a function
      <Location>{'text'}</Location>;
    });
  });

  describe('LocationProvider', () => {
    it('works', () => {
      const history = createHistory(createMemorySource('/'));

      <LocationProvider history={history}>
        <div>Alright, we've established some location context</div>
      </LocationProvider>;
    });

    it('accepts a ref to the instance', () => {
      const history = createHistory(createMemorySource('/'));

      <LocationProvider
        history={history}
        ref={React.createRef<LocationProvider>()}
      >
        <div />
      </LocationProvider>;
    });

    it('raises error', () => {
      // $FlowExpectedError[prop-missing] - history must be an instance of History
      <LocationProvider history={{}}>
        <div>Alright, we've established some location context</div>
      </LocationProvider>;
    });
  });

  describe('ServerLocation', () => {
    it('works', () => {
      <ServerLocation url="/groups/123">
        <div />
      </ServerLocation>;
    });

    it('raises error', () => {
      // $FlowExpectedError[incompatible-type] - url must be a string
      <ServerLocation url={{}}>
        <div />
      </ServerLocation>;
    });
  });

  describe('createHistory', () => {
    it('works', () => {
      createHistory(createMemorySource('/'));
    });

    it('raises error', () => {
      // $FlowExpectedError[prop-missing] - first param must implements HistorySource
      createHistory({});
    });
  });

  describe('createMemorySource', () => {
    it('works', () => {
      createMemorySource('/starting/url');
    });

    it('accepts listeners that annotate the event', () => {
      const source = createMemorySource('/');
      const listener = (event: { ... }) => {};

      source.addEventListener('popstate', listener);
      source.removeEventListener('popstate', listener);
    });

    it('raises error', () => {
      // $FlowExpectedError[incompatible-call] - first param must be a string
      createMemorySource({});
    });
  });

  describe('isRedirect', () => {
    it('works', () => {
      isRedirect({});
    });
  });

  describe('redirectTo', () => {
    it('works', () => {
      redirectTo('/');
    });

    it('raises error', () => {
      // $FlowExpectedError[incompatible-call] - first param must be a string
      redirectTo({});
    });
  });
});
