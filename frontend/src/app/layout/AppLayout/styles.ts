import styled from 'styled-components'

export const PageLayout = styled.div`
  display: grid;
  grid-template-columns: 256px 1fr;
  min-height: 100vh;
`

export const ContentLayout = styled.main`
  background: #f3f6fb;
  padding: 24px;
`

export const MainContent = styled.section`
  max-width: 1120px;
  width: 100%;
  margin: 0 auto;
`
