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
  
  const transactions: Expense[] = [
    {
      id: 0,
      amount: -23,
      description: 'Ocarina Of Time',
      expense_date: '2026-12-14',
      category: {
        id: 3,
        name: 'Hobbies'
      }
    },
    {
      id: 1,
      amount: -7.5,
      description: 'Sensations',
      expense_date: '2026-12-15',
      category: {
        id: 0,
        name: 'Food'
      }
    },
    {
      id: 2,
      amount: -6.23,
      description: 'Uber',
      expense_date: '2026-12-11',
      category: {
        id: 1,
        name: 'Transport'
      }
    },
    {
      id: 3,
      amount: -30,
      description: 'New shoes',
      expense_date: '2026-12-17',
      category: {
        id: 2,
        name: 'Shopping'
      }
    },
    {
      id: 4,
      amount: -80,
      description: 'HMRC',
      expense_date: '2026-12-19',
      category: {
        id: 4,
        name: 'Other'
      }
    },
    {
      id: 5,
      amount: 50,
      description: 'Work',
      expense_date: '2026-12-01',
      category: {
        id: 5,
        name: 'Income'
      }
    },

    
    {
      id: 6,
      amount: -23,
      description: 'Ocarina Of Time',
      expense_date: '2026-11-14',
      category: {
        id: 3,
        name: 'Hobbies'
      }
    },
    {
      id: 7,
      amount: -7.5,
      description: 'Sensations',
      expense_date: '2026-11-15',
      category: {
        id: 0,
        name: 'Food'
      }
    },
    {
      id: 8,
      amount: -6.23,
      description: 'Uber',
      expense_date: '2026-11-11',
      category: {
        id: 1,
        name: 'Transport'
      }
    },
    {
      id: 9,
      amount: -30,
      description: 'New shoes',
      expense_date: '2026-11-17',
      category: {
        id: 2,
        name: 'Shopping'
      }
    },
    {
      id: 10,
      amount: -80,
      description: 'HMRC',
      expense_date: '2026-11-19',
      category: {
        id: 4,
        name: 'Other'
      }
    },
    {
      id: 11,
      amount: 210,
      description: 'Work',
      expense_date: '2026-11-01',
      category: {
        id: 5,
        name: 'Income'
      }
    },
    
  ]

  const [selected_filter, set_selected_filter] = useState<string>('All')

  const [search_query, set_search_query] = useState<string>('')
  const [is_search_active, set_is_search_active] = useState<boolean>(false)

  // handles the filtering of transactions
  const filtered_results = useMemo<Expense[]>(() => {
    const q = search_query.trim().toLowerCase();

    return transactions.filter((expense) => {
      // 1. Filter by type (All / Income / Expenses)
      if (selected_filter === 'Income' && expense.amount <= 0) return false;
      if (selected_filter === 'Expenses' && expense.amount >= 0) return false;

      // 2. Filter by search query (matches description or category name)
      if (q) {
        const inDescription = expense.description?.toLowerCase().includes(q);
        const inCategory = expense.category.name?.toLowerCase().includes(q);
        if (!inDescription && !inCategory) return false;
      }

      return true;
    });
  }, [transactions, search_query, selected_filter]);
  
  const filterBtns: string[] = ['All', 'Income', 'Expenses']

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

  const toggle_search = (): void => {
    set_is_search_active((prev) => !prev);
    set_search_query('');
  }

  const handle_search_change = (query: string): void => {
    set_search_query(query)
  }

  const handle_filter_change = (option: string): void => {
    set_selected_filter(option)
  }

  const sections = useMemo(
    () => groupByMonth(filtered_results)
  , [filtered_results])

  return (
    <SafeWrapper>
      
      <View
        className={`absolute top-0 left-0 ${is_search_active ? 'h-60' : 'h-44'} bg-blue w-[28rem] z-10`}
      >
      </View>

      {/* title and search btn */}
      <View
        className='z-20 flex flex-row items-center justify-between w-full h-auto'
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
        className={`${is_search_active ? 'flex' : 'hidden'} relative z-20 flex w-full h-auto`}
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
          onChangeText={(text: string) => handle_search_change(text)}
        />

      </View>

      {/* filter btns */}
      <View
        className='z-20 flex w-full h-auto pt-1'
      >
        <FlatList
          data={filterBtns}
          keyExtractor={(item) => item.toString()}
          renderItem={({ item }) => (
            <Pressable
              className={`w-auto p-2 px-4 pb-1 rounded-full ${item === selected_filter ? 'bg-lightBlue' : 'bg-white/70'}`}
              onPress={() => handle_filter_change(item)}
            >
              <Text
                className={`${item === selected_filter ? 'text-blue' : 'text-dark'} font-poppins-regular`}
              >
                {item}
              </Text>
            </Pressable>
          )}
          horizontal
          contentContainerClassName='flex flex-row w-auto h-auto gap-2'
        />
      </View>

      <SectionList // transaction cards
        sections={sections}
        keyExtractor={(item, index) => `${item.id}-${item.expense_date}-${index}`}
        // stickySectionHeadersEnabled={true} 
        renderSectionHeader={({ section: {title} }) => (
          <Text
            className='py-3 pt-8 text-xl font-poppins-medium text-dark'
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
        ListEmptyComponent={
          <View
            className='flex flex-col items-center justify-center w-full h-full gap-3'
          >
            
            <DynamicIcon
              name='Ghost'
              size={80}
              strokeWidth={1.2}
              color={'#767ABC'}
            />

            <View
              className='flex flex-col w-auto h-auto gap-1'
            >
              <Text
                className='text-2xl font-poppins-semibold text-dark'
              >
                No Transactions
              </Text>
              <Text>
                You currently have no tasks, press the button to start adding tasks
              </Text>

              <View>
                <TouchableOpacity>
                  <DynamicIcon
                    name='Plus'
                    
                  />
                </TouchableOpacity>
              </View>

            </View>

          </View>
        }
      />

    </SafeWrapper>
  )
}

export default transactions