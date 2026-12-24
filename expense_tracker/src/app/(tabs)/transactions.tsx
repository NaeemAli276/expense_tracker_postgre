import { View, Text, TouchableOpacity, FlatList, Pressable, SectionList, TextInput } from 'react-native'
import React, { useMemo, useState } from 'react'
import SafeWrapper from '@/components/ui/SafeWrapper'
import DynamicIcon from '@/components/ui/DynamicIcon'
import { Expense } from '../../constants/types' 
import TransactionCard from '@/components/features/TransactionCard'

type Section = {
  title: string
  data: Expense[]
}

const transactions = () => {
  
  const [selected_filter, set_selected_filter] = useState<string>('All')

  const [search_query, set_search_query] = useState<string>('')
  const [is_search_active, set_is_search_active] = useState<boolean>(false)

  const filterBtns: string[] = ['All', 'Income', 'Expenses']

  const transactions: Expense[] = [
    {
      id: 0,
      amount: 23,
      description: 'Ocarina Of Time',
      expense_date: '2026-12-14',
      category: {
        id: 3,
        name: 'Hobbies'
      }
    },
    {
      id: 1,
      amount: 7.5,
      description: 'Sensations',
      expense_date: '2026-12-15',
      category: {
        id: 0,
        name: 'Food'
      }
    },
    {
      id: 2,
      amount: 6.23,
      description: 'Uber',
      expense_date: '2026-12-11',
      category: {
        id: 1,
        name: 'Transport'
      }
    },
    {
      id: 3,
      amount: 30,
      description: 'New shoes',
      expense_date: '2026-12-17',
      category: {
        id: 2,
        name: 'Shopping'
      }
    },
    {
      id: 4,
      amount: 80,
      description: 'HMRC',
      expense_date: '2026-12-19',
      category: {
        id: 4,
        name: 'Other'
      }
    },

    
    {
      id: 0,
      amount: 23,
      description: 'Ocarina Of Time',
      expense_date: '2026-11-14',
      category: {
        id: 3,
        name: 'Hobbies'
      }
    },
    {
      id: 1,
      amount: 7.5,
      description: 'Sensations',
      expense_date: '2026-11-15',
      category: {
        id: 0,
        name: 'Food'
      }
    },
    {
      id: 2,
      amount: 6.23,
      description: 'Uber',
      expense_date: '2026-11-11',
      category: {
        id: 1,
        name: 'Transport'
      }
    },
    {
      id: 3,
      amount: 30,
      description: 'New shoes',
      expense_date: '2026-11-17',
      category: {
        id: 2,
        name: 'Shopping'
      }
    },
    {
      id: 4,
      amount: 80,
      description: 'HMRC',
      expense_date: '2026-11-19',
      category: {
        id: 4,
        name: 'Other'
      }
    },
    
  ]

  const groupByMonth = (transactions: Expense[]): Section[] => {
    // Sort newest first so both sections and items are ordered properly
    const sorted = [...transactions].sort((a, b) =>
      b.expense_date.localeCompare(a.expense_date)
    );

    const grouped: Record<string, Expense[]> = {};

    for (const item of sorted) {
      // Parse YYYY-MM-DD safely without timezone shifting
      const [year, month] = item.expense_date.split('-').map(Number);
      const date = new Date(year, month - 1, 1);

      const monthLabel = date.toLocaleString('en-GB', {
        month: 'long',
        year: 'numeric',
      }); // e.g. "December 2026"

      if (!grouped[monthLabel]) {
        grouped[monthLabel] = [];
      }
      grouped[monthLabel].push(item);
    }

    return Object.entries(grouped).map(([title, data]) => ({
      title,
      data,
    }));
  };

  const sections = groupByMonth(transactions)

  const toggle_search = (): void => {
    
    if (is_search_active) {
      set_is_search_active(false)
      set_search_query('')      
    }
    else {
      set_is_search_active(true)
    }

  }

  return (
    <SafeWrapper>
      
      <View
        className={`absolute top-0 left-0 ${is_search_active ? 'h-60' : 'h-44'} bg-blue w-[28rem]`}
      >
      </View>

      {/* title and search btn */}
      <View
        className='flex flex-row items-center justify-between w-full h-auto'
      >

        <Text
          className='text-2xl text-white font-poppins-semibold'
        >
          Transactions
        </Text>

        {/* toggle search btn */}
        <TouchableOpacity
          className='p-1 '
          onPress={() => toggle_search()}
        >
          {
            is_search_active
            ? <DynamicIcon
                size={24}
                name='X'
                color={'#fff'}
                strokeWidth={1.5}
              /> 
            : <DynamicIcon
                size={24}
                name='Search'
                color={'#fff'}
                strokeWidth={1.5}
              /> 
          }
        </TouchableOpacity>

      </View>

      {/* Search bar */}
      <View
        className={`${is_search_active ? 'flex' : 'hidden'} relative z-10 flex w-full h-auto`}
      >
        <View
          className='absolute top-2.5 left-3'
        >
          <DynamicIcon
            size={24}
            name='Search'
            color={'#fff'}
            strokeWidth={1.5}
          />
        </View> 
        <TextInput
          className='pb-2.5 pl-12 text-white rounded-md font-poppins-regular bg-white/50'
          placeholder='Search...'
          value={search_query}
          onChangeText={(text: string) => set_search_query(text)}
        />

      </View>

      {/* filter btns list */}
      <FlatList
        data={filterBtns}
        keyExtractor={(item) => item.toString()}
        renderItem={({ item }) => (
          <Pressable
            className={`p-1.5 pb-1  px-4 rounded-full shadow shadow-dark ${selected_filter === item ? 'bg-white' : 'bg-white/60'}`}
            onPress={() => set_selected_filter(item)}
          >
            <Text
              className={`font-poppins-regular ${selected_filter === item ? 'text-blue' : 'text-dark'}`}
            >
              {item}
            </Text>
          </Pressable>
        )}
        contentContainerClassName='flex flex-row items-center gap-2 h-auto py-2 mb-2'
      />

      {
        is_search_active
        ? <View
            className='flex'
          >
          
          </View>
        : <SectionList // transaction cards
            sections={sections}
            keyExtractor={(item, index) => `${item.id}-${item.expense_date}-${index}`}
            // stickySectionHeadersEnabled={true} 
            renderSectionHeader={({ section: {title} }) => (
              <Text
                className='py-3 pt-5 text-xl font-poppins-medium text-dark'
              >
                {title}
              </Text>
            )}
            renderItem={({ item, index, section }) => {
              
              const isFirst = index === 0
              const isLast = index === section.data.length -1

              return (
                <TransactionCard
                  id={item.id}
                  amount={item.amount}
                  description={item.description}
                  expense_date={item.expense_date}
                  category={item.category}
                  isFirst={isFirst}
                  isLast={isLast}
                  inTransactionScreen={true}
                />
              )
            }}
            contentContainerClassName='flex flex-col pb-32 rounded-md'
            showsVerticalScrollIndicator={false}
          />
      }

    </SafeWrapper>
  )
}

export default transactions