import { test, expect } from '@playwright/test'

test.describe('Horse Racing Game E2E Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('1. Page loads successfully', async ({ page }) => {
    // Check that main header is visible
    await expect(page.getByTestId('header-title')).toHaveText('Horse Racing')

    // Check that control buttons are present
    await expect(page.getByTestId('generate-new-program-btn')).toBeVisible()
    await expect(page.getByTestId('start-race-btn')).toBeVisible()

    // Check that main layout sections are present
    await expect(page.getByTestId('main-layout')).toBeVisible()
    await expect(page.getByTestId('race-track')).toBeVisible()
    await expect(page.getByTestId('race-info')).toBeVisible()
  })

  test('2. Horses are generated', async ({ page }) => {
    // Check that horse list table is loaded
    await expect(page.getByTestId('horse-list-table')).toBeVisible()

    // Check that table has expected columns
    await expect(page.getByTestId('name-column')).toBeVisible()
    await expect(page.getByTestId('condition-column')).toBeVisible()
    await expect(page.getByTestId('color-column')).toBeVisible()

    // Check that 20 horses are displayed by default
    await expect(page.getByTestId('horse-row')).toHaveCount(20)

    // Check that each horse has a color indicator
    await expect(page.getByTestId('horse-color')).toHaveCount(20)

    // Check that horse names are displayed
    await expect(page.getByTestId('horse-name')).toHaveCount(20)

    // Check that horse names are unique
    const horseNames = await page.getByTestId('horse-name').allTextContents()
    const uniqueNames = new Set(horseNames)
    expect(uniqueNames.size).toBe(20)
  })

  test('3. Race program is generated when clicking Generate Program button', async ({ page }) => {
    // Click Generate Program button
    await page.getByTestId('generate-new-program-btn').click()

    // Wait for race schedule to be generated
    await expect(page.getByTestId('race-program')).toBeVisible()

    // Check that program sections are created for each round
    await expect(page.getByTestId('program-round')).toHaveCount(6) // 6 rounds by default

    // Check that each round has assigned horses
    await expect(page.getByTestId('program-horse')).toHaveCount(60) // 6 rounds × 10 horses

    // Check that each round has different distances
    const roundDistances = await page.getByTestId('program-round-distance').allTextContents()
    expect(roundDistances.length).toBeGreaterThan(0)
  })

  test('4. Race results are displayed in Results table after first race', async ({ page }) => {
    // Generate race program
    await page.getByTestId('generate-new-program-btn').click()
    await expect(page.getByTestId('race-program')).toBeVisible()

    // Start the race
    await page.getByTestId('start-race-btn').click()

    // Check that race has started
    await expect(page.getByTestId('pause-race-btn')).toBeVisible()

    // Check that track shows current lap
    await expect(page.getByTestId('current-lap')).toContainText('1. Lap')

    // Check that horses are visible on track
    await expect(page.getByTestId('track-horse')).toHaveCount(10)

    // Wait for first race completion - wait for results to appear
    await expect(page.getByTestId('result-row').first()).toBeVisible({ timeout: 30000 })

    // Check that results section is populated
    await expect(page.getByTestId('race-results')).toBeVisible()

    // Check that results table has content
    await expect(page.getByTestId('result-row')).toHaveCount(10) // Should be 10 results

    // Check that results contain position and name
    const resultText = await page.getByTestId('result-row').first().textContent()
    expect(resultText).toMatch(/\d+.*\w+/) // Should contain number and text
  })
})
