import '@rescui/typography/lib/font-jb-sans-auto.css';

import 'highlight.js/styles/github.css';

import {ThemeProvider} from '@rescui/ui-contexts';

import {HeaderSection} from './header-section';
import {LatestFromKotlinSection} from './latest-from-kotlin-section';
import {WhyKotlinSection} from './why-kotlin-section';
import {UsageSection} from './usage-section';
import {StartSection} from './start-section';
import {SiteHeader} from '../../components/global-header';
import {SiteFooter} from '../../components/global-footer';

import './index.scss';
import '../../styles/grid.scss';
import '../../components/layout/index.scss';

function OverviewPageContent() {
    return <>
        <SiteHeader/>
        <div className="overview-page">
            <HeaderSection/>
            <LatestFromKotlinSection/>
            <WhyKotlinSection/>
            <UsageSection/>
            <StartSection/>
        </div>
        <SiteFooter/>
    </>;
}

export const OverviewPage = () => (
    <ThemeProvider theme="dark">
        <OverviewPageContent/>
    </ThemeProvider>
);
