# FlatList Tutorial - React Native Expo 📱

An educational example project demonstrating the usage of FlatList in React Native with Expo Router. This app displays a list of months and shows the number of days in each month when tapped.

## What You'll Learn

This tutorial demonstrates:
- How to use FlatList for efficient list rendering
- Stack navigation with Expo Router
- Custom header styling and configuration
- Passing parameters between routes
- Styling list items with custom components
- Handling user interactions with TouchableOpacity
- Using Expo Vector Icons

## Project Overview

### Features
- **Month List**: A scrollable list of all 12 months displayed using FlatList
- **Interactive Items**: Each month item is tappable and navigates to a detail page
- **Dynamic Content**: Displays the correct number of days for each month (including leap year calculation for February)
- **Custom Styling**: Attractive card-style list items with icons

## Get Started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

3. Open the app in:
   - [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
   - [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
   - [Expo Go](https://expo.dev/go)

## Understanding FlatList

### What is FlatList?

FlatList is a core React Native component for rendering efficient scrolling lists. Unlike mapping over an array with `.map()`, FlatList only renders items that are currently visible on screen, making it much more performant for large datasets.

### Key Components in This Example

#### 1. FlatList Setup ([app/index.tsx](app/index.tsx))

```tsx
<FlatList
    data={data}
    renderItem={({item}) => <MonthItem month={item}/>}
    keyExtractor={(item, index) => index.toString()}
/>
```

**Essential Props:**
- `data`: Array of items to render (our months array)
- `renderItem`: Function that returns a component for each item
- `keyExtractor`: Provides unique keys for each item (required for performance)

#### 2. Stack Navigation Setup ([app/_layout.tsx](app/_layout.tsx))

```tsx
<Stack
    screenOptions={{
        headerStyle: {backgroundColor: '#6200EE'},
        headerTintColor: '#FFFFFF',
        headerTitleStyle: {fontWeight: 'bold'},
    }}>
    <Stack.Screen
        name="index"
        options={{
            title: " Home",
            headerLeft: (props) => (
                <Ionicons name="calendar" size={24} color="white" 
                          style={{marginLeft: 15}}/>
            )
        }}
    />
    <Stack.Screen name="page2" options={{title: "Page 2"}}/>
</Stack>
```

Navigation features:
- **Stack Navigator**: Provides native-like navigation with header
- **Global Styling**: Purple header (`#6200EE`) applied to all screens
- **Custom Header Icon**: Calendar icon displayed in the home screen header
- **Screen Configuration**: Individual screen options for titles and customization

### 3. Custom List Item Component

```tsx
const MonthItem = ({month}: { month: string }) => (
    <TouchableOpacity style={styles.listItem}
        onPress={() => router.push(`/page2?m=${month}`)}>
        <Text style={{fontSize: 24, margin: 10}}>{month}</Text>
        <Ionicons name="chevron-forward" size={24} color="black" />
    </TouchableOpacity>
);
```

This component:
- Uses `TouchableOpacity` for tap interactions
- Navigates to a detail page using `expo-router`
- Passes the month name as a query parameter
- Displays a chevron icon indicating it's tappable

#### 4. Navigation & Parameters ([app/page2.tsx](app/page2.tsx))

```tsx
const params = useLocalSearchParams()
const month = params.m as string
```

The detail page:
- Receives the month name from the route parameters
- Calculates the number of days (including leap year logic)
- Displays the information in a styled layout

## FlatList vs ScrollView + Map

**Why FlatList?**

❌ **Don't do this for large lists:**
```tsx
<ScrollView>
    {data.map(item => <MonthItem month={item} />)}
</ScrollView>
```

✅ **Use FlatList instead:**
```tsx
<FlatList
    data={data}
    renderItem={({item}) => <MonthItem month={item}/>}
/>
```

**Benefits:**
- **Performance**: Only renders visible items (windowing/virtualization)
- **Memory Efficient**: Recycles off-screen components
- **Built-in Optimizations**: Automatic handling of scrolling and rendering
- **Large Lists**: Can handle thousands of items smoothly

## Project Structure

```
app/
├── _layout.tsx    # Stack navigation configuration with custom headers
├── index.tsx      # Main screen with FlatList of months
└── page2.tsx      # Detail screen showing days in selected month
```

### File Breakdown

**[app/_layout.tsx](app/_layout.tsx)**
- Configures Stack navigation for the app
- Sets global header styling (purple theme)
- Defines screen-specific options (icons, titles)
- Manages navigation hierarchy

**[app/index.tsx](app/index.tsx)**
- Implements FlatList to display 12 months
- Creates custom MonthItem component
- Handles navigation to detail page
- Demonstrates proper FlatList props usage

**[app/page2.tsx](app/page2.tsx)**
- Receives month parameter from navigation
- Calculates days in month (with leap year logic)
- Displays result in centered layout
- Shows parameter handling with `useLocalSearchParams`

## Key Concepts Demonstrated

### 1. FlatList Rendering
- Efficient list rendering with the `data`, `renderItem`, and `keyExtractor` props
- Component extraction for cleaner code
- Virtualization for performance optimization

### 2. Stack Navigation
- Expo Router Stack navigator setup
- Global screen options with `screenOptions`
- Individual screen customization with `options`
- Custom header components (icons, colors, fonts)

### 3. Navigation & Routing
- File-based routing with Expo Router
- Passing parameters via query strings (`?m=${month}`)
- Receiving parameters with `useLocalSearchParams` hook
- Programmatic navigation with `useRouter`

### 4. User Interaction
- `TouchableOpacity` for handling taps
- Navigation on press events
- Visual feedback with styling
- Accessible touch targets

### 5. Styling & Theming
- Flexbox layouts for responsive design
- Custom styled list items with borders and colors
- Consistent header theming across screens
- Material Design color palette (#6200EE)

## Common FlatList Props to Explore

Try enhancing this example with these additional props:

- `ItemSeparatorComponent`: Add separators between items
- `ListHeaderComponent`: Add a header to the list
- `ListFooterComponent`: Add a footer to the list
- `onRefresh` & `refreshing`: Pull-to-refresh functionality
- `onEndReached`: Load more items when scrolling to the end
- `numColumns`: Create a grid layout
- `horizontal`: Make the list scroll horizontally

## Exercises for Students

### Beginner Level
1. **Change the header color**: Modify the header background color in `_layout.tsx`
2. **Add a custom icon**: Replace the calendar icon with a different Ionicons icon
3. **Style the list items**: Change colors, borders, or spacing in the MonthItem component
4. **Update page2 title**: Make the detail screen title dynamic (show the month name)

### Intermediate Level
5. **Add ListHeaderComponent**: Display a title or search bar at the top of the list
6. **Implement ItemSeparatorComponent**: Add custom separators between list items
7. **Create a grid layout**: Use `numColumns={2}` for a 2-column grid of months
8. **Add a search filter**: Filter months by name using TextInput
9. **Implement pull-to-refresh**: Add `onRefresh` and `refreshing` props

### Advanced Level
10. **Add seasonal colors**: Color-code months by season
11. **Implement favorites**: Add ability to mark/unmark favorite months
12. **Create a modal**: Show month details in a modal instead of navigation
13. **Add animations**: Use Animated API for list item transitions
14. **Expand data structure**: Create objects with more month information (season, holidays, etc.)
- [Virtualized Lists](https://reactnative.dev/docs/virtualizedlist) - Understanding virtualization

### Expo Router & Navigation
- [Expo Router Documentation](https://docs.expo.dev/router/introduction/) - File-based routing
- [Stack Navigator](https://docs.expo.dev/router/advanced/stack/) - Stack navigation patterns
- [Navigation Options](https://docs.expo.dev/router/advanced/stack/#screen-options) - Customizing headers and screens
- [Passing Parameters](https://docs.expo.dev/router/reference/hooks/#uselocalSearchparams) - Route parameters guide

### Expo Resources
- [Expo Vector Icons](https://docs.expo.dev/guides/icons/) - Icon library (Ionicons used in this project)
- [Expo Documentation](https://docs.expo.dev/) - Complete Expo guides
- [TypeScript with Expo](https://docs.expo.dev/guides/typescript/) - Type safety in Expo apps

### React Native Basics
- [Core Components](https://reactnative.dev/docs/components-and-apis) - TouchableOpacity, View, Text
- [Using TypeScript](https://reactnative.dev/docs/typescript) - Type safety in React Native
- [Styling](https://reactnative.dev/docs/style) - StyleSheet API and flexbox

## [Technical Stack mentation](https://docs.expo.dev/router/introduction/) - File-based routing
- [Expo Vector Icons](https://docs.expo.dev/guides/icons/) - Icon library used in this project
- [Expo Documentation](https://docs.expo.dev/) - Complete Expo guides

### React Native Basics
- [Core Components](https://reactnative.dev/docs/components-and-apis) - TouchableOpacity, View, Text
- [Technical Stack]

- **Framework**: React Native with Expo
- **Navigation**: Expo Router (file-based routing)
- **Language**: TypeScript
- **Icons**: @expo/vector-icons (Ionicons)
- **Layout**: Stack Navigator

## Resources

### Official Documentation
- [React Native Documentation](https://reactnative.dev/) - Core React Native guides
- [Expo Documentation](https://docs.expo.dev/) - Expo platform documentation
- [Expo Router Guide](https://docs.expo.dev/router/introduction/) - Navigatio list
3. **Implement pull-to-refresh**: Add refresh functionality
4. **Create a grid layout**: Use `numColumns={2}` for a 2-column grid
5. **Add more data**: Expand to show additional information for each month

## Resources

- [React Native Documentation](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [Expo Router Guide](https://docs.expo.dev/router/introduction/)
- [FlatList API Reference](https://reactnative.dev/docs/flatlist)
